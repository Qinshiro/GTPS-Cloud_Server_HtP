const crypto=require('node:crypto');
const config=require('../config.json');
const statusHandler=require('./status');
async function redis(...args){
 const r=await fetch(process.env.UPSTASH_REDIS_REST_URL,{method:'POST',headers:{Authorization:'Bearer '+process.env.UPSTASH_REDIS_REST_TOKEN,'Content-Type':'application/json'},body:JSON.stringify(args),signal:AbortSignal.timeout(5000)});
 const d=await r.json();if(!r.ok||d.error)throw Error('redis');return d.result;
}
const key='ashgtps:1475:monitor:';
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='GET')return res.status(405).json({error:'method'});
 const secret=process.env.CRON_SECRET;
 if(!secret)return res.status(503).json({error:'configuration'});
 const a=Buffer.from(req.headers.authorization||''),b=Buffer.from('Bearer '+secret);
 if(a.length!==b.length||!crypto.timingSafeEqual(a,b))return res.status(401).json({error:'unauthorized'});
 if(!process.env.UPSTASH_REDIS_REST_URL||!process.env.UPSTASH_REDIS_REST_TOKEN||!process.env.DISCORD_STATUS_WEBHOOK_URL)return res.status(503).json({error:'configuration'});
 const lock=crypto.randomUUID();let acquired=false;
 try{
 acquired=(await redis('SET',key+'lock',lock,'NX','EX',60))==='OK';
 if(!acquired)return res.status(200).json({skipped:true});
 let current;
 const mock={setHeader(){},status(){return this},json(d){current=d}};
 await statusHandler({method:'GET'},mock);
 const now=Date.now(),raw=await redis('GET',key+'state'),prev=raw?JSON.parse(raw):null;
 const health=current.health;
 if(!['operational','online','offline','degraded','unknown','inconsistent'].includes(health))throw Error('status');
 const confirmed=['offline','online','operational','degraded'].includes(health);
 const state=confirmed?(health==='offline'?'offline':health==='degraded'?'degraded':'online'):null;
 const next={...(prev||{}),checkedAt:now,health};
 next.outbox=Array.isArray(prev?.outbox)?prev.outbox.slice():[];
 const maintenance=config.maintenance?.enabled===true;
 if((prev?.maintenance??false)!==maintenance){next.outbox.push({id:crypto.randomUUID(),payload:{allowed_mentions:{parse:[]},embeds:[{title:'AshGTPS — Maintenance '+(maintenance?'started':'ended'),color:16705372,timestamp:new Date(now).toISOString()}]}});}
 next.maintenance=maintenance;
 if(!prev?.startupQueued){next.startupQueued=true;next.outbox.push({id:crypto.randomUUID(),payload:{allowed_mentions:{parse:[]},embeds:[{title:'AshGTPS — Monitoring system started',description:'Background monitoring is active. Current health: '+health,color:5793266,timestamp:new Date(now).toISOString()}]}});}
 const minute=Math.floor(now/60000),hour=Math.floor(minute/60);
 const buckets=Array.isArray(prev?.buckets)?prev.buckets.filter(x=>x[0]>hour-720):[];
 if(prev?.lastSampleMinute!==minute){
   let bucket=buckets.find(x=>x[0]===hour);
   if(!bucket){bucket=[hour,0,0,0];buckets.push(bucket);}
   bucket[health==='offline'?2:['operational','online','degraded'].includes(health)?1:3]++;
   next.lastSampleMinute=minute;
 }
 if(Number.isFinite(current.playersOnline)){
 let b=buckets.find(x=>x[0]===hour);if(b)b[4]=Math.max(b[4]??0,current.playersOnline);
 }
 next.buckets=buckets;
 next.responseTimeMs=current.responseTimeMs;
 if(current.monitorStartedAt!=null){
   if(prev?.monitorStartedAt!=null&&prev.monitorStartedAt!==current.monitorStartedAt){
 next.lastMonitorReloadAt=now;
 next.pendingReload={at:now,startedAt:current.monitorStartedAt};
 }
   next.monitorStartedAt=current.monitorStartedAt;
 }
 if(prev?.lastSampleMinute===minute){/* Do not advance confirmation on duplicate runs. */}
 else if(state){
 next.candidate=state;next.count=prev?.candidate===state&&prev.lastSampleMinute===minute?prev.count:prev?.candidate===state&&prev.lastSampleMinute===minute-1?(prev.count||0)+1:1;
 if(!prev?.stable){next.stable=state;if(state==='offline')next.offlineSince=now;}
 else if(next.count>=3&&state!==prev.stable){
 const downtime=state!=='offline'&&prev.offlineSince?Math.floor((now-prev.offlineSince)/1000):null;
 const payload={allowed_mentions:{parse:[]},embeds:[{title:'AshGTPS — '+state.toUpperCase(),color:state==='offline'?15548997:state==='degraded'?16705372:5763719,description:'Previous status: '+prev.stable+(downtime!==null?'\nObserved downtime: '+downtime+' seconds':''),fields:[{name:'Players',value:String(current.playersOnline??'Unknown'),inline:true},{name:'Active worlds',value:String(current.activeWorlds??'Unknown'),inline:true}],footer:{text:'AshGTPS • Confirmed by 3 checks'},timestamp:new Date(now).toISOString(),url:config.server.domain+'/status'}]};
 next.outbox.push({id:crypto.randomUUID(),payload});
 next.incidents=[{at:now,from:prev.stable,to:state,downtimeSeconds:downtime},...(prev.incidents||[])].slice(0,100);
 next.stable=state;if(state==='offline'&&!prev.offlineSince)next.offlineSince=now;if(state!=='offline')delete next.offlineSince;
 }
 }else{next.candidate=null;next.count=0;}
 if(next.pendingReload){
 next.outbox.push({id:crypto.randomUUID(),payload:{allowed_mentions:{parse:[]},embeds:[{title:'AshGTPS — Lua monitor reloaded',description:'Monitor start timestamp changed; this is not proof of a server restart.',color:5793266,timestamp:new Date(next.pendingReload.at).toISOString()}]}});
 delete next.pendingReload;
 }
 if(next.outbox.length>100){const dropped=next.outbox.length-100;next.outbox.splice(1,dropped);next.droppedEvents=(next.droppedEvents||0)+dropped;console.warn('[monitor] outbox capacity reached');}
 // Persist events before delivery so failed Discord requests do not lose monitoring samples.
 await redis('SET',key+'state',JSON.stringify(next));
 if(next.outbox.length){
 const event=next.outbox[0];
 if(!event.retryAt||event.retryAt<=now){
 try{
 const w=await fetch(process.env.DISCORD_STATUS_WEBHOOK_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(event.payload),signal:AbortSignal.timeout(5000)});
 if(w.ok)next.outbox.shift();
 else{event.attempts=(event.attempts||0)+1;event.retryAt=now+Math.max(60000,Math.min(3600000,Number(w.headers.get('retry-after')||0)*1000||60000*2**Math.min(event.attempts,6)));}
 }catch{event.attempts=(event.attempts||0)+1;event.retryAt=now+Math.min(3600000,60000*2**Math.min(event.attempts,6));}
 await redis('SET',key+'state',JSON.stringify(next));
 }
 }

 return res.status(200).json({success:true,health,stable:next.stable||null,pendingNotifications:next.outbox.length,droppedNotifications:next.droppedEvents||0});
 }catch(e){console.warn('[monitor] failed', ['redis','webhook','status'].includes(e?.message)?e.message:'request_or_processing');return res.status(503).json({error:'monitor_failed'});}
 finally{if(acquired)try{await redis('EVAL',"if redis.call('GET',KEYS[1]) == ARGV[1] then return redis.call('DEL',KEYS[1]) else return 0 end",1,key+'lock',lock)}catch{}}
};