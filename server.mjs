import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath,pathToFileURL} from 'node:url';
const allowed=new Set(['index.html','style.css','app.js','model.js','accounting.js','demo-data.js','app.bundle.js']);
export function createServer(){return http.createServer(async(req,res)=>{
 try{
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname),name=pathname==='/'?'index.html':pathname.slice(1);
  if(!['GET','HEAD'].includes(req.method)||!allowed.has(name))throw Error();
  const content=await readFile(new URL('./'+name,import.meta.url));
  res.setHeader('Content-Type',name.endsWith('.html')?'text/html; charset=utf-8':name.endsWith('.css')?'text/css; charset=utf-8':'text/javascript; charset=utf-8');
  res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');
  res.end(req.method==='HEAD'?undefined:content);
 }catch{res.writeHead(404);res.end('No encontrado')}
})}
export async function startServer(port=4173,fallback=true){
 if(!Number.isInteger(port)||port<0||port>65535)throw Error('Puerto inválido (1–65535; 0 selecciona uno libre)');
 for(let attempt=0;attempt<(fallback?20:1);attempt++){
  const server=createServer();
  try{await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(port+attempt,'127.0.0.1',resolve)});return server}
  catch(e){server.close();if(e.code!=='EADDRINUSE'||!fallback||port+attempt>=65535)throw e}
 }
 throw Error('No hay puerto libre en el rango de veinte puertos; indique --port PUERTO');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const idx=process.argv.indexOf('--port');const custom=idx>=0||process.env.PORT!==undefined;
 const port=idx>=0?Number(process.argv[idx+1]):process.env.PORT!==undefined?Number(process.env.PORT):4173;
 try{const server=await startServer(port,!custom);console.log('Abrir http://127.0.0.1:'+server.address().port);process.on('SIGINT',()=>server.close(()=>process.exit()))}
 catch(e){console.error('No se pudo iniciar: '+e.message);process.exitCode=1}
}
