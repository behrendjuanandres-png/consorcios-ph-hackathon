import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {demo,validate} from '../model.js';
const source=JSON.parse((await readFile(process.argv[2],'utf8')).replace(/^\uFEFF/,''));
const target=validate(demo());let payments=0,rows=0;
assert.equal(source.admins[0].demo,true);
for(const raw of source.admins[0].buildings){
 const b=target.buildings.find(b=>b.name===raw.name);assert(b);assert.equal(b.units.length,raw.units.length);
 const map=new Map();raw.units.forEach((u,i)=>{const v=b.units[i];map.set(u.id,v.id);assert.equal(v.weight*1000,u.mills);assert.equal(v.name,u.code);assert.equal(v.owner,u.owner)});
 assert.deepEqual(Object.keys(b.closings).sort(),Object.keys(raw.months).sort());
 for(const[p,m]of Object.entries(raw.months)){
  const es=b.expenses.filter(e=>e.period===p);assert.equal(es.length,m.expenses.length+2);
  m.expenses.forEach((e,i)=>{assert.equal(es[i].cents,e.amount);assert.equal(es[i].name,e.description);assert.equal(es[i].sourceCategory,e.category)});
  assert.equal(es.find(e=>e.category==='Reserva').cents,m.reserve);assert.equal(es.find(e=>e.category==='Contingencias').cents,m.contingency);
  for(const r of m.closed.lines){const v=b.closings[p].rows.find(v=>v.unitId===map.get(r.id));assert(v);assert.equal(v.cents,r.total);assert.equal(v.expense,r.expense);assert.equal(v.contingency,r.contingency);assert.equal(v.reserve,r.reserve);rows++}
  for(const[uid,ps]of Object.entries(m.payments)){
   const vs=b.payments.filter(v=>v.unitId===map.get(uid)&&v.period===p);assert.equal(vs.length,ps.length);
   ps.forEach((z,i)=>{assert.equal(vs[i].cents,z.amount);assert.equal(vs[i].date,z.date);assert.equal(vs[i].reference,z.reference);payments++})
  }
 }
 assert.deepEqual(b.sourceSettings,raw.settings);
}
const json=JSON.stringify(target);const originalIds=[];
function collect(v){if(Array.isArray(v))v.forEach(collect);else if(v&&typeof v==='object')for(const[k,x]of Object.entries(v)){if(k==='id')originalIds.push(x);collect(x)}}collect(source);
assert(originalIds.every(id=>!json.includes(id)));
console.log(`Verificación independiente: 50 pesos, ${rows} cuotas y ${payments} pagos exactos. Identificadores originales excluidos.`);
