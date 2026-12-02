const config=require('../config.json');
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='GET')return res.status(405).json({error:'method'});
 const checks={}, mappings={};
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
 const matches=s.split(/\r?\n/).filter(line=>new RegExp(pattern).test(line));
 if(matches.length!==1)throw Error('host');
 const address=matches[0].match(/(?:[0-9]{1,3}\.){3}[0-9]{1,3}/)?.[0];
 if(!address||address.split('.').some(n=>Number(n)>255))throw Error('host');
 (mappings[f]??={})[host]=address;
 }
 }
 checks[f]='ok';
 }catch{checks[f]='error';}
 }));
 if(checks['host.txt']==='ok'&&checks['ios.txt']==='ok'&&Object.keys(mappings['host.txt']).some(k=>mappings['host.txt'][k]!==mappings['ios.txt'][k])){checks['host.txt']='error';checks['ios.txt']='error';}
 const ok=Object.values(checks).every(x=>x==='ok');
 return res.status(ok?200:503).json({status:ok?'ok':'degraded',checks});
};