import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {demo,validate,save,load,KEY,upgradeCurrency} from '../model.js';
import {shares,allocate,balance} from '../accounting.js';
import {migrate} from '../scripts/migrate-demo.mjs';
test('DEMO revisada: cantidades, pesos y totales concilian con informe',async()=>{
 const s=validate(demo()),r=JSON.parse(await readFile(new URL('../migration-report.json',import.meta.url)));
 assert.equal(s.admins.length,1);assert.equal(s.admins[0].demo,true);assert.deepEqual(s.buildings.map(b=>b.units.length),[20,30]);
 assert.equal(r.excluded.length,0);assert.equal(s.buildings.reduce((n,b)=>n+b.payments.length,0),318);
 for(const b of s.buildings){
  assert.equal(b.currency,'UYU');assert.equal(b.opening,null);assert.equal(b.units.reduce((n,u)=>n+shares(u.weight),0),1000000);
  assert.equal(Object.keys(b.closings).length,7);assert.equal(b.expenses.length,49);assert.equal(b.movements.length,0);assert.equal(Object.keys(b.budgets).length,0);
  for(const row of r.reconciliation.filter(z=>z.building===b.name)){
   const es=b.expenses.filter(e=>e.period===row.period),ps=b.payments.filter(p=>p.period===row.period),c=b.closings[row.period];
   assert.equal(es.filter(e=>e.category==='Gastos').reduce((n,e)=>n+e.cents,0),row.expenses);
   assert.equal(es.reduce((n,e)=>n+e.cents,0),row.closed);assert.equal(c.rows.reduce((n,e)=>n+e.cents,0),row.closed);
   assert.equal(ps.length,row.paymentCount);assert.equal(ps.reduce((n,e)=>n+e.cents,0),row.paid);assert.equal(c.date,null);
  }
 }
 const rio=s.buildings[1];for(let n=0;n<10000;n+=13)assert.equal(allocate(n,rio.units).reduce((s,r)=>s+r.cents,0),n);
 assert.equal(shares(rio.units[0].weight),27334);assert.throws(()=>shares(33.3333));
 const copy=demo();copy.buildings[0].payments[0].cents++;assert.notEqual(copy.buildings[0].payments[0].cents,demo().buildings[0].payments[0].cents);
 const m=new Map(),storage={getItem:k=>m.get(k),setItem:(k,v)=>m.set(k,v)};save(s,storage);assert.deepEqual(load(storage),s);assert(m.has(KEY));
 const before=balance(s.buildings[1],s.buildings[1].units[0].id);s.buildings[0].payments.push({...s.buildings[0].payments[0],id:'qa-isolation',cents:1});assert.equal(balance(s.buildings[1],s.buildings[1].units[0].id),before);
});
test('adaptador excluye texto no revisado y rechaza atributos nuevos',()=>{
 // Fixture de estructura reconstruida solo desde los datos ya saneados; sin respaldo original.
 const d=demo(),source={version:1,admins:[{id:'a',name:d.admins[0].name,demo:true,buildings:d.buildings.map(b=>({id:b.id,name:b.name,type:b.type,settings:b.sourceSettings,units:b.units.map(u=>({id:u.id,code:u.name,type:u.type,owner:u.owner,mills:shares(u.weight)})),months:Object.fromEntries(Object.entries(b.closings).map(([p,c])=>[p,{expenses:b.expenses.filter(e=>e.period===p&&e.category==='Gastos').map(e=>({id:e.id,category:e.sourceCategory,description:e.name,amount:e.cents})),contingency:c.totals.contingency,reserve:c.totals.reserve,closed:{...c.totals,lines:c.rows.map(r=>{const u=b.units.find(u=>u.id===r.unitId);return {id:u.id,code:u.name,type:u.type,owner:u.owner,mills:shares(u.weight),expense:r.expense,contingency:r.contingency,reserve:r.reserve,total:r.cents}})},payments:Object.fromEntries(b.units.map(u=>[u.id,b.payments.filter(z=>z.period===p&&z.unitId===u.id).map(z=>({id:z.id,date:z.date,amount:z.cents,reference:z.reference}))]))}]))}))}]};
 assert.deepEqual(migrate(source).state,d);
 source.admins[0].buildings[0].units[0].owner='Texto de prueba no autorizado';const result=migrate(source);assert.equal(result.report.excluded.length,1);assert(!JSON.stringify(result.state).includes('Texto de prueba no autorizado'));
 source.admins[0].buildings[0].campoNuevo='valor';assert.throws(()=>migrate(source),/Atributo no revisado/);
});
test('validación rechaza fechas inexistentes y conciliaciones inconsistentes',()=>{
 const s=demo(),b=s.buildings[0];b.payments[0].date='2026-02-30';assert.throws(()=>validate(s));b.payments[0].date='2026-06-15';b.movements.push({id:'qa-mov',date:'2026-06-15',period:'2026-06',reference:'DEMO',cents:1,paymentId:b.payments[0].id});assert.throws(()=>validate(s));
});

test('evidencia monetaria y actualización del almacenamiento previo sin alterar importes',()=>{
 const s=demo();assert.equal(s.buildings[0].currencyBasis.status,'confirmado');assert.equal(s.buildings[1].currencyBasis.status,'supuesto');
 for(const [period,c] of Object.entries(s.buildings[0].closings)){const rio=s.buildings[1].closings[period];for(const k of ['expenses','contingency','reserve','total'])assert.equal(rio.totals[k],c.totals[k]*1.5)}
 const b=s.buildings[0];assert.equal(b.closings['2026-12'].totals.contingency/100,4500);assert.equal(b.closings['2026-12'].totals.reserve/100,9200);assert.equal(b.closings['2026-12'].totals.expenses/100,115150);assert.equal(b.closings['2026-12'].totals.total/100,128850);assert.equal(b.payments.filter(p=>p.period==='2026-12').reduce((n,p)=>n+p.cents,0)/100,88210.71);assert.equal(b.units.reduce((n,u)=>n+balance(b,u.id),0)/100,108208.23);
 const old=demo();delete old.currencyEvidenceVersion;old.buildings.forEach(b=>{b.currency='PENDIENTE';delete b.currencyBasis});const amounts=old.buildings.map(b=>JSON.stringify([b.expenses,b.payments,b.closings]));upgradeCurrency(old);validate(old);assert(old.buildings.every(b=>b.currency==='UYU'));assert.deepEqual(old.buildings.map(b=>JSON.stringify([b.expenses,b.payments,b.closings])),amounts);
 old.buildings[1].currency='USD';assert.equal(upgradeCurrency(old).buildings[1].currency,'USD');
});
