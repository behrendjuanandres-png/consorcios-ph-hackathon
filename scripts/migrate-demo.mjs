import {readFile,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
// Adaptación de DATOS exclusivamente. Ningún código o identificador de cuenta se importa.
const assert=(v,message)=>{if(!v)throw Error(message)};
const keys=(o,allowed,path)=>{assert(o&&typeof o==='object'&&!Array.isArray(o),'Objeto inválido: '+path);assert(Object.keys(o).every(k=>allowed.includes(k)),'Atributo no revisado: '+path)};
const integer=v=>assert(Number.isSafeInteger(v)&&v>=0,'Importe/peso inválido');
const generic={name:/^(Administración de ejemplo|Edificio Los Tilos|Edificio Río Sur)$/,type:/^(Residencial|Apartamento)$/,owner:/^Titular ([1-9]|[12]\d|30)$/,code:/^[1-8]0[1-4]$/,category:/^(Personal|Servicios|Mantenimiento|Seguros|Administración)$/,description:/^(Limpieza y personal|Agua y electricidad|Ascensor y mantenimiento|Seguro del edificio|Honorarios de administración)$/,reference:/^Pago de ejemplo$/};
export function migrate(source){
 keys(source,['version','admins'],'raíz');assert(source.version===1&&source.admins?.length===1,'Se esperaba una administración demo');
 const a=source.admins[0];keys(a,['id','name','demo','buildings'],'administración');assert(a.demo===true,'Administración sin demo=true');assert(a.buildings?.length===2,'Se esperaban dos edificios');
 const excluded=[],strings=[];
 function reviewed(value,kind,path){assert(typeof value==='string','Texto inválido: '+path);strings.push({kind,path});if(!generic[kind]?.test(value)){excluded.push({path,reason:'Texto fuera del vocabulario ficticio revisado; valor omitido'});return null}return value}
 const adminName=reviewed(a.name,'name','administración/nombre');assert(adminName,'Nombre de administración no verificado');
 const state={version:1,currencyEvidenceVersion:1,admins:[{id:'demo-admin-1',name:adminName,demo:true}],buildings:[]};const reconciliation=[];
 for(const [bi,raw]of a.buildings.entries()){
  keys(raw,['id','name','type','units','settings','months'],'edificio');
  const name=reviewed(raw.name,'name',`edificio-${bi+1}/nombre`);assert(name,'Edificio no verificado');const expected=name==='Edificio Los Tilos'?20:30;assert(raw.units?.length===expected,'Cantidad de unidades inesperada');
  const bid=`demo-edificio-${bi+1}`,map=new Map();
  const currencyBasis={currency:'UYU',divisor:100,status:name==='Edificio Los Tilos'?'confirmado':'supuesto',evidence:name==='Edificio Los Tilos'?'Vista original verificada por el usuario: Proyección rotula UYU y Resumen coincide con enteros / 100.':'Mismo caso DEMO y esquema de importes que Los Tilos; UYU es un supuesto común, sin verificación visual independiente.'};
  const b={id:bid,adminId:'demo-admin-1',name,type:reviewed(raw.type,'type',bid+'/tipo'),currency:'UYU',currencyBasis,opening:null,units:[],expenses:[],payments:[],closings:{},budgets:{},movements:[],excluded:[],tasks:[],sourceSettings:{},importedDemo:true};
  for(const [i,u]of raw.units.entries()){
   keys(u,['id','code','type','owner','mills'],'unidad');integer(u.mills);assert(!map.has(u.id),'Unidad repetida');const uid=`${bid}-unidad-${i+1}`;map.set(u.id,uid);
   const code=reviewed(u.code,'code',uid+'/código');assert(code,'Código no verificado');
   b.units.push({id:uid,name:code,owner:reviewed(u.owner,'owner',uid+'/titular')??'Titular omitido por revisión',weight:u.mills/1000,type:reviewed(u.type,'type',uid+'/tipo')??'Sin tipo'});
  }
  assert(raw.units.reduce((s,u)=>s+u.mills,0)===1000000,'Los pesos no suman 1000000');
  keys(raw.settings,['window','delay','minimum'],'settings');for(const[k,v]of Object.entries(raw.settings)){integer(v);b.sourceSettings[k]=v}
  const periods=Object.keys(raw.months).sort();assert(periods.length===7,'Se esperaban siete períodos');
  for(const period of periods){
   assert(/^2026-(0[6-9]|1[0-2])$/.test(period),'Período no revisado');const m=raw.months[period];keys(m,['expenses','contingency','reserve','closed','payments'],'mes');integer(m.contingency);integer(m.reserve);
   for(const [i,e]of m.expenses.entries()){
    keys(e,['id','category','description','amount'],'gasto');integer(e.amount);const description=reviewed(e.description,'description',`${bid}/${period}/gasto-${i+1}`),category=reviewed(e.category,'category',`${bid}/${period}/categoría-${i+1}`);
    // Los importes se conservan aunque la descripción requiera anonimización.
    b.expenses.push({id:`${bid}-${period}-gasto-${i+1}`,name:description??'Concepto omitido por revisión',sourceCategory:category??'Categoría omitida',cents:e.amount,period,category:'Gastos',recurring:false});
   }
   for(const [field,category]of [['contingency','Contingencias'],['reserve','Reserva']])b.expenses.push({id:`${bid}-${period}-${field}`,name:category+' · respaldo DEMO',cents:m[field],period,category,recurring:false});
   const c=m.closed;assert(c,'Cierre ausente');keys(c,['expenses','contingency','reserve','total','lines'],'cierre');for(const field of ['expenses','contingency','reserve','total'])integer(c[field]);
   assert(c.lines.length===b.units.length,'Líneas de cierre incompletas');const seen=new Set();
   const rows=c.lines.map((r,i)=>{
    keys(r,['id','code','type','owner','mills','expense','contingency','reserve','total'],'línea cierre');assert(map.has(r.id)&&!seen.has(r.id),'Unidad de cierre desconocida/repetida');seen.add(r.id);
    for(const field of ['expense','contingency','reserve','total','mills'])integer(r[field]);
    const u=raw.units.find(u=>u.id===r.id);assert(r.mills===u.mills&&r.code===u.code,'Cierre con peso o código diferente');
    reviewed(r.owner,'owner',`${bid}/${period}/cierre-${i+1}/titular`);reviewed(r.type,'type',`${bid}/${period}/cierre-${i+1}/tipo`);
    assert(r.expense+r.contingency+r.reserve===r.total,'Componentes de cuota no concilian');
    return {unitId:map.get(r.id),cents:r.total,expense:r.expense,contingency:r.contingency,reserve:r.reserve};
   });
   const expense=m.expenses.reduce((s,e)=>s+e.amount,0);
   for(const[component,key]of [['expense','expenses'],['contingency','contingency'],['reserve','reserve'],['cents','total']])assert(rows.reduce((s,r)=>s+r[component],0)===c[key],'Cierre no concilia: '+key);
   assert(expense===c.expenses&&m.contingency===c.contingency&&m.reserve===c.reserve&&expense+m.contingency+m.reserve===c.total,'Mes y cierre no concilian');
   b.closings[period]={rows,date:null,imported:true,totals:{expenses:c.expenses,contingency:c.contingency,reserve:c.reserve,total:c.total}};
   let paymentCount=0,paid=0;
   for(const[uid,payments]of Object.entries(m.payments)){
    assert(map.has(uid)&&Array.isArray(payments),'Pagos sin unidad');
    for(const z of payments){keys(z,['id','date','amount','reference'],'pago');integer(z.amount);assert(/^\d{4}-\d{2}-\d{2}$/.test(z.date),'Fecha inválida');paymentCount++;paid+=z.amount;
     b.payments.push({id:`${bid}-${period}-pago-${paymentCount}`,unitId:map.get(uid),period,date:z.date,cents:z.amount,reference:reviewed(z.reference,'reference',`${bid}/${period}/pago-${paymentCount}`)??'Referencia omitida por revisión'});
    }
   }
   reconciliation.push({building:name,period,units:b.units.length,sourceWeight:1000000,destinationWeight:1000,sourceExpenses:m.expenses.length,destinationExpenses:m.expenses.length+2,expenses:expense,contingency:m.contingency,reserve:m.reserve,closed:c.total,paymentCount,paid,balance:c.total-paid,difference:0});
  }
  state.buildings.push(b);
 }
 assert(new Set(state.buildings.map(b=>b.name)).size===2,'Edificio duplicado');
 return {state,report:{demo:true,reviewedTextOccurrences:strings.length,excluded,originalIdsRemoved:true,currency:'UYU',scale:'Enteros en centavos; se conservan sin conversión',currencyEvidence:state.buildings.map(b=>({building:b.name,...b.currencyBasis})),missing:['Fechas de cierre','Caja inicial','Recurrencia de gastos','Presupuestos','Movimientos, vínculos y exclusiones de conciliación','Asambleas y tareas'],inactiveSettings:['window','delay','minimum'],reconciliation}};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const input=process.argv[2];assert(input,'Uso: node scripts/migrate-demo.mjs ARCHIVO.json');
 const {state,report}=migrate(JSON.parse((await readFile(input,'utf8')).replace(/^\uFEFF/,'')));
 await writeFile(new URL('../demo-data.js',import.meta.url),'// Datos DEMO revisados. Identificadores locales, sin metadatos de cuentas.\nexport const VERIFIED_DEMO = '+JSON.stringify(state,null,2)+';\n');
 await writeFile(new URL('../migration-report.json',import.meta.url),JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify({buildings:state.buildings.length,units:state.buildings.reduce((s,b)=>s+b.units.length,0),payments:state.buildings.reduce((s,b)=>s+b.payments.length,0),excluded:report.excluded.length}));
}
