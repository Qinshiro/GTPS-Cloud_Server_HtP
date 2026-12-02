const crypto=require('node:crypto');
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST')return res.status(405).json({error:'method'});
 const secret=process.env.CRON_SECRET;if(!secret)return res.status(503).json({error:'configuration'});
 const a=Buffer.from(req.headers.authorization||''),b=Buffer.from('Bearer '+secret);
 if(a.length!==b.length||!crypto.timingSafeEqual(a,b))return res.status(401).json({error:'unauthorized'});
 try{const w=await fetch(process.env.DISCORD_STATUS_WEBHOOK_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({allowed_mentions:{parse:[]},embeds:[{title:'AshGTPS — Webhook test',description:'Manual test; not a server incident.',color:5793266,timestamp:new Date().toISOString()}]}),signal:AbortSignal.timeout(5000)});return res.status(w.ok?200:503).json({success:w.ok});}catch{return res.status(503).json({success:false});}
};