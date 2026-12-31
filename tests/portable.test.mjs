import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {demo,KEY,validate} from '../model.js';

test('fuente, HTML autónomo y web estática solicitan no traducir',async()=>{
 for(const path of ['../index.html','../../Administrador-Consorcios-PH-DEMO.html','../web/index.html']){
  const html=await readFile(new URL(path,import.meta.url),'utf8');
  assert.match(html,/<html\b[^>]*\blang="es"[^>]*\btranslate="no"/);
  assert.match(html,/<meta\b[^>]*name="google"[^>]*content="notranslate"/);
 }
});

test('HTML único inicia sin módulos/red; pagos, cierre, conciliación, respaldo y recarga',async()=>{
 const html=await readFile(new URL('../../Administrador-Consorcios-PH-DEMO.html',import.meta.url),'utf8');
 assert(!/<script[^>]+src=|<link[^>]+href=|type="module"/.test(html));
 const script=html.match(/<script>([\s\S]*)<\/script>/)[1];assert(!/\bfetch\s*\(|https:\/\//.test(script));
 const store=new Map(),downloads=[],elements=new Map(),events={};let file='',formValues={};
 const get=s=>{if(!elements.has(s))elements.set(s,{value:s==='#period'?'2026-12':'',innerHTML:'',textContent:''});return elements.get(s)};
 const sandbox={structuredClone,crypto:globalThis.crypto,Blob,Intl,console,setTimeout:()=>{},confirm:()=>true,prompt:()=> '1',URL:{createObjectURL:blob=>{downloads.push(blob);return 'blob:demo'},revokeObjectURL(){}},localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},FormData:class{constructor(){return new Map(Object.entries(formValues))}},document:{querySelector:get,addEventListener:(name,fn)=>events[name]=fn,createElement:tag=>{const el={click:()=>{if(tag==='input'){el.files=[{text:async()=>file}];el.onchange()}}};return el}}};
 const context=vm.createContext(sandbox);vm.runInContext(script,context);
 assert.match(get('#view').innerHTML,/Gastos del mes<\/span><strong>[^<]*115\.150,00/);assert.match(get('#view').innerHTML,/128\.850,00/);assert.match(get('.banner').textContent,/confirmados para Los Tilos/);
 get('#building').onchange({target:{value:'demo-edificio-2'}});assert.match(get('#view').innerHTML,/193\.275,00/);assert.match(get('.banner').textContent,/supuesto común/);get('#building').onchange({target:{value:'demo-edificio-1'}});
 const navigate=page=>{const button={dataset:{page},closest:()=>button};get('#nav').onclick({target:button})};
 const submit=(name,data)=>{formValues=data;events.submit({preventDefault(){},target:{dataset:{form:name}}})};
 const click=(action,id='')=>events.click({target:{closest:()=>({dataset:{action,id}})}});
 for(const page of ['Unidades','Gastos y fondos','Liquidación','Presupuesto y caja','Proyección','Cobranzas','Conciliación bancaria','Asambleas y tareas','Configuración']){navigate(page);assert(!get('#view').innerHTML.includes('NaN'))}
 const button={dataset:{page:'Asambleas y tareas'}};
 get('#nav').onclick({target:{dataset:{},closest:selector=>{assert.equal(selector,'button[data-page]');return button}}});
 assert.equal(get('#title').textContent,'Asambleas y tareas');
 get('#period').value='2027-01';get('#period').onchange();
 submit('expense',{name:'Gasto QA DEMO',amount:'10.01',period:'2027-01',category:'Gastos',recurring:'false'});
 await click('close');let s=JSON.parse(store.get(KEY));assert.equal(s.buildings[0].closings['2027-01'].rows.reduce((n,r)=>n+r.cents,0),1001);
 submit('payment',{unitId:s.buildings[0].units[0].id,amount:'10.01',date:'2027-01-15'});
 submit('movement',{date:'2027-01-15',reference:'Referencia QA DEMO',amount:'10.01'});
 s=JSON.parse(store.get(KEY));await click('link',s.buildings[0].movements[0].id);s=JSON.parse(store.get(KEY));assert(s.buildings[0].movements[0].paymentId);
 submit('movement',{date:'2027-01-15',reference:'Referencia QA DEMO',amount:'10.01'});assert.equal(JSON.parse(store.get(KEY)).buildings[0].movements.length,1);
 await click('backup');file=await downloads.at(-1).text();const backup=JSON.parse(file);validate(backup);
 submit('task',{kind:'Tarea',name:'Tarea QA DEMO',owner:'Responsable DEMO',due:'2027-01-20'});assert.equal(JSON.parse(store.get(KEY)).buildings[0].tasks.length,1);
 await click('restore');assert.deepEqual(JSON.parse(store.get(KEY)),backup);
 file='{"version":9}';await click('restore');assert.deepEqual(JSON.parse(store.get(KEY)),backup);assert.match(get('#notice').textContent,/inválido/);
 get('#period').value='2026-12';vm.runInContext(script,context);assert.match(get('#view').innerHTML,/128\.850,00/);assert.equal(JSON.parse(store.get(KEY)).buildings[0].payments.length,126);
 // Datos base no mutados por el ciclo de pruebas.
 assert.equal(demo().buildings[0].payments.length,125);
});
