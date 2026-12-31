import {VERIFIED_DEMO} from './demo-data.js';
import {shares} from './accounting.js';
export const KEY='consorcios-ph-hackathon-v2';
export const id=()=>{if(globalThis.crypto?.randomUUID)return globalThis.crypto.randomUUID();const bytes=new Uint8Array(16);if(globalThis.crypto?.getRandomValues)globalThis.crypto.getRandomValues(bytes);else throw Error('Este navegador no ofrece generación local de identificadores');return Array.from(bytes,n=>n.toString(16).padStart(2,'0')).join('')};
export function building(name,adminId){return {id:id(),name,adminId,currency:'UYU',opening:0,units:[],expenses:[],payments:[],closings:{},budgets:{},movements:[],excluded:[],tasks:[]}}
export function demo(){return structuredClone(VERIFIED_DEMO)}
export const validPeriod=x=>typeof x==='string'&&/^\d{4}-(0[1-9]|1[0-2])$/.test(x);
export function validDate(x){if(typeof x!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(x))return false;const d=new Date(x+'T00:00:00Z');return !isNaN(d)&&d.toISOString().slice(0,10)===x}
export function validate(s){
 const fail=()=>{throw Error('Respaldo inválido: estructura o valores incorrectos')};
 const object=x=>{if(!x||typeof x!=='object'||Array.isArray(x))fail()};
 const str=x=>{if(typeof x!=='string'||!x.trim()||x.length>500)fail()};
 const money=x=>{if(!Number.isSafeInteger(x)||x<0||x>1e12)fail()};
 object(s);if(s.version!==1||!Array.isArray(s.admins)||!s.admins.length||!Array.isArray(s.buildings)||!s.buildings.length)fail();
 const ids=new Set(),checkId=x=>{str(x);if(ids.has(x))fail();ids.add(x)};
 for(const a of s.admins){object(a);checkId(a.id);str(a.name);if(!s.buildings.some(b=>b.adminId===a.id))fail()}
 for(const b of s.buildings){
  object(b);checkId(b.id);str(b.name);if(!s.admins.some(a=>a.id===b.adminId)||!['UYU','USD','PENDIENTE'].includes(b.currency))fail();if(b.opening!==null)money(b.opening);
  for(const key of ['units','expenses','payments','movements','excluded','tasks'])if(!Array.isArray(b[key]))fail();
  const unitIds=new Set(),names=new Set();
  for(const u of b.units){object(u);checkId(u.id);str(u.name);str(u.owner);shares(u.weight);if(names.has(u.name))fail();names.add(u.name);unitIds.add(u.id)}
  for(const e of b.expenses){object(e);checkId(e.id);str(e.name);money(e.cents);if(!validPeriod(e.period)||typeof e.recurring!=='boolean'||!['Gastos','Reserva','Contingencias'].includes(e.category)||e.end&&(!validPeriod(e.end)||e.end<e.period))fail()}
  for(const p of b.payments){object(p);checkId(p.id);money(p.cents);if(!validPeriod(p.period)||!validDate(p.date)||!unitIds.has(p.unitId))fail()}
  object(b.closings);object(b.budgets);
  for(const [p,c]of Object.entries(b.closings)){
   object(c);if(!validPeriod(p)||!Array.isArray(c.rows)||c.rows.length!==b.units.length||!c.rows.length)fail();
   if(c.date!==null&&(typeof c.date!=='string'||isNaN(Date.parse(c.date))))fail();
   const seen=new Set();for(const r of c.rows){object(r);money(r.cents);if(!unitIds.has(r.unitId)||seen.has(r.unitId))fail();seen.add(r.unitId);if(r.expense!==undefined){for(const k of ['expense','contingency','reserve'])money(r[k]);if(r.expense+r.contingency+r.reserve!==r.cents)fail()}}
   if(c.totals){object(c.totals);for(const k of ['expenses','contingency','reserve','total'])money(c.totals[k]);if(c.rows.reduce((s,r)=>s+r.cents,0)!==c.totals.total||c.totals.expenses+c.totals.contingency+c.totals.reserve!==c.totals.total)fail();for(const[k,v]of [['expense','expenses'],['contingency','contingency'],['reserve','reserve']])if(c.rows.reduce((s,r)=>s+(r[k]??0),0)!==c.totals[v])fail()}
  }
  for(const[p,v]of Object.entries(b.budgets)){if(!validPeriod(p))fail();money(v)}
  b.excluded.forEach(p=>{if(!validPeriod(p))fail()});
  const linked=new Set();for(const m of b.movements){object(m);checkId(m.id);money(m.cents);str(m.reference);if(!validDate(m.date)||m.period!==m.date.slice(0,7))fail();if(m.paymentId){const p=b.payments.find(p=>p.id===m.paymentId);if(!p||p.cents!==m.cents||p.period!==m.period||linked.has(m.paymentId))fail();linked.add(m.paymentId)}}
  for(const t of b.tasks){object(t);checkId(t.id);str(t.name);str(t.owner);if(!['Pendiente','En curso','Completada'].includes(t.status)||!['Tarea','Asamblea'].includes(t.kind)||!validDate(t.due))fail()}
 }
 return s;
}
export function storage(){try{return globalThis.localStorage}catch{throw Error('El navegador bloqueó el almacenamiento. Use respaldo JSON para conservar datos.')}}
export function save(s,target=storage()){validate(s);target.setItem(KEY,JSON.stringify(s))}
export function upgradeCurrency(s){
 if(s?.currencyEvidenceVersion!==undefined)return s;
 let upgraded=false;for(const b of s?.buildings||[]){const base=VERIFIED_DEMO.buildings.find(v=>v.id===b.id&&v.name===b.name);if(base&&b.importedDemo===true){if(b.currency==='PENDIENTE')b.currency='UYU';b.currencyBasis=structuredClone(base.currencyBasis);upgraded=true}}
 if(upgraded)s.currencyEvidenceVersion=1;return s;
}
export function load(target=storage()){const raw=target.getItem(KEY);return raw?validate(upgradeCurrency(JSON.parse(raw))):demo()}
export function csv(rows){return rows.map(r=>r.map(x=>'"'+String(x??'').replaceAll('"','""')+'"').join(',')).join('\r\n')}
export function parseCSV(text){const rows=[];let row=[],cell='',quoted=false;for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){cell+='"';i++}else quoted=!quoted}else if(c===','&&!quoted){row.push(cell);cell=''}else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);if(row.some(Boolean))rows.push(row);row=[];cell=''}else cell+=c}if(quoted)throw Error('CSV con comillas sin cerrar');row.push(cell);if(row.some(Boolean))rows.push(row);return rows}
