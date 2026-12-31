import {test} from 'node:test';
import assert from 'node:assert/strict';

function element(tagName,dataset={},parent=null){return {tagName,dataset,parent,closest(selector){assert.equal(selector,'button[data-page]');for(let node=this;node;node=node.parent)if(node.tagName==='BUTTON'&&node.dataset.page)return node;return null}}}
async function setup(suffix){
 const elements=new Map();
 const get=s=>{if(!elements.has(s))elements.set(s,{value:s==='#period'?'2026-12':'',innerHTML:'',textContent:''});return elements.get(s)};
 const events={};globalThis.document={querySelector:get,addEventListener:(name,fn)=>events[name]=fn};
 const store=new Map();globalThis.localStorage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};
 await import('../app.js?test='+suffix);return {get,events,store};
}

test('los diez módulos renderizan y la creación persiste',async()=>{
 const {get,events,store}=await setup('modules');assert.match(get('#view').innerHTML,/Mayores saldos/);
 for(const page of ['Unidades','Gastos y fondos','Liquidación','Presupuesto y caja','Proyección','Cobranzas','Conciliación bancaria','Asambleas y tareas','Configuración']){
  get('#nav').onclick({target:element('BUTTON',{page})});
  assert.ok(get('#view').innerHTML.length>100,page);assert.ok(!get('#view').innerHTML.includes('NaN'),page);
 }
 const original=globalThis.FormData;globalThis.FormData=class{constructor(){return new Map([['name','Administración QA DEMO']])}};
 try{events.submit({target:{dataset:{form:'admin'}},preventDefault(){}})}finally{globalThis.FormData=original}
 assert.match([...store.values()][0],/Administración QA DEMO/);assert.equal(get('#notice').textContent,'Guardado localmente.');assert.match(get('#building').innerHTML,/Edificio nuevo/);
});

test('navegación responde al evento de un hijo envuelto por el traductor',async()=>{
 const {get}=await setup('translated-child');
 const button=element('BUTTON',{page:'Asambleas y tareas'});
 const font=element('FONT',{},button),child=element('SPAN',{},font);child.textContent='Ensambles y tareas';
 get('#nav').onclick({target:child});
 assert.equal(get('#title').textContent,'Asambleas y tareas');assert.match(get('#view').innerHTML,/Agenda del edificio/);
 get('#nav').onclick({target:element('SPAN',{},element('NAV'))});
 assert.equal(get('#title').textContent,'Asambleas y tareas');
});
