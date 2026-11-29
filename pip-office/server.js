const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const routes = {'/':'index.html','/about':'about.html','/directory':'directory.html','/drawer':'drawer.html'};
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8'};
http.createServer((req,res)=>{
  const url = new URL(req.url,'http://localhost');
  let file = routes[url.pathname] || url.pathname.replace(/^\//,'');
  let status = 200;
  let target = path.join(root,file);
  if (!fs.existsSync(target) || !fs.statSync(target).isFile()) { target = path.join(root,'404.html'); status = 404; }
  res.writeHead(status,{'Content-Type':types[path.extname(target)] || 'text/plain; charset=utf-8','Cache-Control':'no-store'});
  fs.createReadStream(target).pipe(res);
}).listen(process.env.PORT || 4174,()=>console.log('Pip’s office at http://localhost:4174'));
