const config=require('../config.json');
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='GET')return res.status(405).json({error:'method'});
 const checks={};
 await Promise.all(['config.json','host.txt','ios.txt'].map(async f=>{
 try{
 const url=new URL('/'+f,config.server.domain);
 const r=await fetch(url,{signal:AbortSignal.timeout(5000),redirect:'error'});
 if(!r.ok)throw Error('http');
 const s=await r.text();
 if(f==='config.json'){const d=JSON.parse(s);if(d.server?.id!==config.server.id)throw Error('config');}
 else {
 const sep=f==='host.txt'?'\\s+':'\\s*=\\s*';
 for(const host of ['www.growtopia1.com','www.growtopia2.com']){
 const name=host.replace(/\./g,'\\.');
 const ip='(?:[0-9]{1,3}\\.){3}[0-9]{1,3}';
 const pattern=f==='host.txt'?'^\\s*'+ip+sep+name+'\\s*$':'^\\s*'+name+sep+ip+'\\s*$';
 if(!s.split(/\r?\n/).some(line=>new RegExp(pattern).test(line)))throw Error('host');
 }
 }
 checks[f]='ok';
 }catch{checks[f]='error';}
 }));
 const ok=Object.values(checks).every(x=>x==='ok');
 return res.status(ok?200:503).json({status:ok?'ok':'degraded',checks});
};