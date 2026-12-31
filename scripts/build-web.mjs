import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {validate,demo} from '../model.js';
const root=new URL('../',import.meta.url),out=new URL('../../',import.meta.url);
// Empaquetador deliberadamente limitado al subconjunto de módulos usado aquí.
// Falla ante sintaxis no soportada; no mantiene una segunda lógica de negocio.
const done=new Map(),visiting=new Set();
async function bundle(name){
 if(done.has(name))return;
 if(visiting.has(name))throw Error('Dependencia circular: '+name);visiting.add(name);
 let code=await readFile(new URL(name,root),'utf8');
 const imports=[...code.matchAll(/^import\s*\{([^}]+)\}\s*from\s*'\.\/([^']+)';?\s*$/gm)];
 for(const m of imports)await bundle(m[2]);
 code=code.replace(/^import\s*\{([^}]+)\}\s*from\s*'\.\/([^']+)';?\s*$/gm,(_,names,dep)=>`const {${names}}=__modules[${JSON.stringify(dep)}];`);
 const exports=[...code.matchAll(/\bexport\s+(?:function|const)\s+(\w+)/g)].map(m=>m[1]);
 code=code.replace(/\bexport\s+(?=function|const)/g,'');
 if(/^\s*(?:import|export)\s/m.test(code))throw Error('Sintaxis de módulo no soportada: '+name);
 done.set(name,`__modules[${JSON.stringify(name)}]=(()=>{\n${code}\nreturn {${exports.join(',')}};\n})();`);visiting.delete(name);
}
validate(demo());await bundle('app.js');
const script='// GENERADO desde los módulos locales. No editar.\n(()=>{\n"use strict";\nconst __modules=Object.create(null);\n'+[...done.values()].join('\n')+'\n})();\n';
const html=await readFile(new URL('index.html',root),'utf8'),css=await readFile(new URL('style.css',root),'utf8');
if(!html.includes('<script type="module" src="app.js"></script>'))throw Error('Plantilla HTML no reconocida');
const portable=html.replace('<link rel="stylesheet" href="style.css">','<style>'+css.replace(/<\/style/gi,'<\\/style')+'</style>').replace('<script type="module" src="app.js"></script>','<script>'+script.replace(/<\/script/gi,'<\\/script')+'</script>');
await writeFile(new URL('Administrador-Consorcios-PH-DEMO.html',out),portable);
const web=new URL('web/',root);await mkdir(web,{recursive:true});
await writeFile(new URL('index.html',web),html.replace('<script type="module" src="app.js"></script>','<script defer src="app.bundle.js"></script>'));
await writeFile(new URL('app.bundle.js',web),script);await writeFile(new URL('style.css',web),css);
await writeFile(new URL('demo-verificada.json',out),JSON.stringify(demo(),null,2)+'\n');
console.log('Generados HTML único, web estática y respaldo DEMO verificado.');
