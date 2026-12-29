// node tools/render.js <episode dir> <lang> <worker> <workers> [t1,t2,... = preview stills]
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const [,,ep,lang,w,n,list]=process.argv,root=path.join(__dirname,'..'),out=path.join(root,ep,'frames');fs.mkdirSync(out,{recursive:true});
const srv=http.createServer((q,r)=>fs.readFile(path.join(root,decodeURI(q.url.split('?')[0])),(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':{'.js':'text/javascript','.html':'text/html','.json':'application/json'}[path.extname(q.url.split('?')[0])]||'application/octet-stream'});r.end(d)})).listen(0,'127.0.0.1',async()=>{
 const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage();let bad=0;
 p.on('pageerror',e=>{bad=1;console.error('ERR',e.message)});
 await p.goto(`http://127.0.0.1:${srv.address().port}/engine/index.html?ep=${ep}&lang=${lang}`);
 try{await p.waitForFunction('window.ready',null,{timeout:30000})}catch(e){console.error('scene did not load');process.exit(1)}
 const L=list?list.split(',').map(Number):[...Array(Math.floor(await p.evaluate('duration')*30)).keys()].map(i=>i/30);
 for(let i=0;i<L.length;i++)if(i%n==w){const d=await p.evaluate(t=>frame(t),L[i]);fs.writeFileSync(path.join(out,(list?'p':'')+String(i).padStart(4,'0')+'.jpg'),Buffer.from(d.split(',')[1],'base64'))}
 await b.close();srv.close();process.exit(bad)});
