// Olympus Protocol cron runner - plain Node, no dependencies.
// node cron/cron.js          -> run scheduler (checks every 30s)
// node cron/cron.js --once   -> run every enabled job once and exit
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const cfg=JSON.parse(fs.readFileSync(path.join(root,'config/cron.config.json'),'utf8'));
const dbPath=path.join(root,'database/db.json');
function runJob(job){
  const db=JSON.parse(fs.readFileSync(dbPath,'utf8'));
  const now=new Date().toISOString();
  if(job.id==='market')db.world.marketTick++;
  if(job.id==='city')db.world.cityTick++;
  if(job.id==='rifts')db.world.rifts=[{tier:1+Math.floor(Math.random()*12),openedAt:now}];
  db.cronLog.push({job:job.id,ranAt:now,result:'ok'});
  if(db.cronLog.length>500)db.cronLog=db.cronLog.slice(-500);
  fs.writeFileSync(dbPath,JSON.stringify(db,null,2));
  console.log(now,job.id,'ok');
}
function matches(expr,d){
  const [mi,h,dom,mo,dow]=expr.split(' ');
  const ok=(f,v)=>f==='*'||(f.startsWith('*/')?v%+f.slice(2)===0:+f===v);
  return ok(mi,d.getMinutes())&&ok(h,d.getHours())&&ok(dom,d.getDate())&&ok(mo,d.getMonth()+1)&&ok(dow,d.getDay());
}
if(process.argv.includes('--once')){cfg.jobs.filter(j=>j.enabled).forEach(runJob);process.exit(0);}
let last='';
setInterval(()=>{const d=new Date(),key=d.toISOString().slice(0,16);if(key===last)return;last=key;cfg.jobs.filter(j=>j.enabled&&matches(j.expr,d)).forEach(runJob);},30000);
console.log('Olympus Protocol cron running:',cfg.jobs.filter(j=>j.enabled).length,'jobs');
