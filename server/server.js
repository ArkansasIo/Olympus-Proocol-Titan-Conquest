// Olympus Protocol backend - plain Node, no dependencies.
// Serves the client and a small JSON API: health, config, save/load slots, cron tick.
const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const cfg=JSON.parse(fs.readFileSync(path.join(root,'config/server.config.json'),'utf8'));
const gameCfg=JSON.parse(fs.readFileSync(path.join(root,'config/game.config.json'),'utf8'));
const dbPath=path.join(root,cfg.database);
const loadDb=()=>JSON.parse(fs.readFileSync(dbPath,'utf8'));
const saveDb=db=>fs.writeFileSync(dbPath,JSON.stringify(db,null,2));
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.md':'text/plain','.png':'image/png'};
function send(res,code,body,type='application/json'){res.writeHead(code,{'Content-Type':type,'Access-Control-Allow-Origin':'*'});res.end(typeof body==='string'||Buffer.isBuffer(body)?body:JSON.stringify(body));}
const server=http.createServer((req,res)=>{
  const url=new URL(req.url,'http://x');
  if(req.method==='OPTIONS'){send(res,204,'');return;}
  if(url.pathname==='/api/health')return send(res,200,{ok:true,game:gameCfg.game,version:gameCfg.version,build:gameCfg.build,onlineMode:gameCfg.onlineMode});
  if(url.pathname==='/api/config')return send(res,200,gameCfg);
  if(url.pathname==='/api/cron')return send(res,200,JSON.parse(fs.readFileSync(path.join(root,'config/cron.config.json'),'utf8')));
  const m=url.pathname.match(/^\/api\/save\/(\d)$/);
  if(m&&req.method==='GET'){const db=loadDb();return send(res,200,db.saves[m[1]]||null);}
  if(m&&req.method==='POST'){let b='';req.on('data',c=>b+=c);req.on('end',()=>{try{const db=loadDb();db.saves[m[1]]={savedAt:new Date().toISOString(),data:JSON.parse(b)};saveDb(db);send(res,200,{ok:true,slot:+m[1]});}catch(e){send(res,400,{ok:false,error:String(e)});}});return;}
  let file=url.pathname==='/'?'/client/index.html':url.pathname;
  if(!file.startsWith('/client/'))file='/client'+file;
  const full=path.normalize(path.join(root,file));
  if(!full.startsWith(root)||!fs.existsSync(full)||fs.statSync(full).isDirectory())return send(res,404,{ok:false,error:'not found'});
  send(res,200,fs.readFileSync(full),types[path.extname(full)]||'application/octet-stream');
});
if(require.main===module)server.listen(cfg.port,cfg.host,()=>console.log(gameCfg.game+' server http://'+cfg.host+':'+cfg.port));
module.exports=server;
