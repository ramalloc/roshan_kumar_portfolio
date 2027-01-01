import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { join, resolve, extname, sep } from 'node:path';
const root=resolve('out');
if(!existsSync(join(root,'index.html'))){console.error('Run npm run build before npm run preview.');process.exit(1);}
const types={'.webp':'image/webp','.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.xml':'application/xml','.txt':'text/plain; charset=utf-8','.woff':'font/woff','.png':'image/png','.pdf':'application/pdf','.ico':'image/x-icon'};
const server=createServer((req,res)=>{
 try {
   const requested=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
   let file=resolve(root,'.'+requested);
   if(file!==root&&!file.startsWith(root+sep)){res.writeHead(403);res.end();return;}
   if(existsSync(file)&&statSync(file).isDirectory())file=join(file,'index.html');
   if(!existsSync(file)||!statSync(file).isFile()){file=join(root,'404.html');res.statusCode=404;}
   res.setHeader('Content-Type',types[extname(file)]||'application/octet-stream');
   if(req.method==='HEAD'){res.end();return;}
   createReadStream(file).pipe(res);
 }catch{res.writeHead(400);res.end('Bad request');}
});
server.listen(Number(process.env.PORT||3000),'0.0.0.0',()=>console.log('Portfolio preview ready at http://localhost:'+(process.env.PORT||3000)));
