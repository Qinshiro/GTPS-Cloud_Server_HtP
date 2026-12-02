const config=require('../config.json');
module.exports=async(req,res)=>{
 if(req.method!=='GET')return res.status(405).json({error:'method'});
 try{
 const r=await fetch(process.env.UPSTASH_REDIS_REST_URL,{method:'POST',headers:{Authorization:'Bearer '+process.env.UPSTASH_REDIS_REST_TOKEN,'Content-Type':'application/json'},body:JSON.stringify(['GET','ashgtps:1475:monitor:state']),signal:AbortSignal.timeout(5000)});
 const d=await r.json();if(!r.ok||d.error)throw Error();
 const s=d.result?JSON.parse(d.result):{},hour=Math.floor(Date.now()/3600000);
 const buckets=(s.buckets||[]).filter(x=>x[0]>hour-720);
 const periods=[24,168,720].map(hours=>{const counts=buckets.filter(x=>x[0]>hour-hours).reduce((a,x)=>[a[0]+x[1],a[1]+x[2],a[2]+x[3]],[0,0,0]);const peaks=buckets.filter(x=>x[0]>hour-hours&&Number.isFinite(x[4])).map(x=>x[4]);return {hours,peakPlayers:peaks.length?Math.max(...peaks):null,online:counts[0],offline:counts[1],unknown:counts[2],uptime:counts[0]+counts[1]?100*counts[0]/(counts[0]+counts[1]):null};});
 res.setHeader('Cache-Control','public, s-maxage=60');return res.status(200).json({periods,buckets,maintenance:config.maintenance?.enabled===true?{enabled:true,message:config.maintenance.message}:{enabled:false},responseTimeMs:s.responseTimeMs??null,incidents:Array.isArray(s.incidents)?s.incidents:[],schedulerStale:!s.checkedAt||Date.now()-s.checkedAt>180000,lastMonitorReloadAt:s.lastMonitorReloadAt??null,checkedAt:s.checkedAt??null});
 }catch{res.setHeader('Cache-Control','no-store');return res.status(503).json({error:'history_unavailable'});}
};