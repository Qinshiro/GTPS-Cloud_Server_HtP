const config = require('../config.json');
const num = v => Number.isFinite(v) && v >= 0 ? v : null;
async function fetchJSON(url) {
  const r = await fetch(url, {signal: AbortSignal.timeout(5000), headers:{Accept:'application/json'}});
  if (!r.ok) throw Error('upstream');
  return r.json();
}
module.exports = async (req,res) => {
  if(req.method !== 'GET'){res.setHeader('Allow','GET');return res.status(405).json({error:'method_not_allowed'});}
  const timings={};async function timed(name,url){const start=Date.now();try{return await fetchJSON(url)}finally{timings[name]=Date.now()-start}}
  const [p,g] = await Promise.allSettled([timed('public',config.links.serverStatusApi),timed('lua',config.links.gameStatusApi)]);
  const d=p.status==='fulfilled'?p.value:null, m=g.status==='fulfilled'?g.value:null;
  const validPublic=d?.id!=null && String(d.id)===String(config.server.id) && [0,1].includes(d?.state?.server_status);
  const validGame=m?.success===true && m.status==='online' && String(m.serverId)===String(config.server.id);
  const publicStatus=validPublic?(d.state.server_status===1?'online':'offline'):'unknown';
  const status=publicStatus==='unknown'?(validGame?'online':'unknown'):publicStatus==='offline'?(validGame?'unknown':'offline'):'online';
  const health=publicStatus==='offline'&&validGame?'inconsistent':status==='offline'?'offline':status==='unknown'?'unknown':validGame?(publicStatus==='online'?'operational':'online'):'degraded';
  const s=validPublic?d.state:{};
  res.setHeader('Cache-Control',status==='unknown'?'no-store':'public, s-maxage=15');
  return res.status(status==='unknown'&&health!=='inconsistent'?503:200).json({
    server:config.server.name,serverId:config.server.id,status,health,publicStatus,
    luaConnected:validGame,playersOnline:(validGame&&m.metricsAvailable?.players===true?num(m.players?.online):null)??num(s.players_online),
    maxPlayers:validPublic?num(d.tier_info?.max_players_online):null,
    activeWorlds:(validGame&&m.metricsAvailable?.worlds===true?num(m.worlds?.active):null)??num(s.active_worlds),
    apiReady:typeof s.api_ready==='boolean'?s.api_ready:null,statusChangedAt:num(s.server_status_changed),
    monitorUptimeSeconds:validGame?num(m.monitorUptimeSeconds):null,
    monitorStartedAt:validGame?num(m.monitorStartedAt):null,
    observedPeak:validGame?num(m.players?.observedPeak):null,
    monitorVersion:validGame&&typeof m.monitorVersion==='string'?m.monitorVersion:null,
    responseTimeMs:timings,checkedAt:Math.floor(Date.now()/1000)
  });
};