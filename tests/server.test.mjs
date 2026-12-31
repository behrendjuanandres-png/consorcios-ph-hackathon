import {test} from 'node:test';
import assert from 'node:assert/strict';
import {startServer} from '../server.mjs';
test('HTTP local y puerto configurable; conflicto obtiene siguiente puerto',async()=>{
 const a=await startServer(0,false);let b;
 try{
  const port=a.address().port,url='http://127.0.0.1:'+port;
  const response=await fetch(url);assert.equal(response.status,200);assert.match(await response.text(),/Consorcios PH/);
  assert.equal((await fetch(url+'/package.json')).status,404);
  assert.equal((await fetch(url+'/demo-data.js')).status,200);
  b=await startServer(port,true);assert.notEqual(b.address().port,port);
  await assert.rejects(()=>startServer(port,false),/EADDRINUSE/);
  await assert.rejects(()=>startServer(-1),/Puerto inválido/);
 }finally{await new Promise(resolve=>a.close(resolve));if(b)await new Promise(resolve=>b.close(resolve))}
});
