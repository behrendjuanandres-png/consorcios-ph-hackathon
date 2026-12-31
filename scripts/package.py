"""Construye los entregables con listas explícitas, fechas fijas y orden estable."""
from pathlib import Path
import hashlib,json,subprocess,zipfile

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT.parent
FILES=['package.json','server.mjs','Iniciar.cmd','index.html','style.css','app.js','model.js','accounting.js','demo-data.js','migration-report.json','README.md','AUTORES.md','MIGRACION.md','PRUEBAS.md','scripts/build-web.mjs','scripts/package.py','scripts/migrate-demo.mjs','scripts/verify-migration.mjs','tests/core.test.mjs','tests/ui.test.mjs','tests/demo.test.mjs','tests/server.test.mjs','tests/portable.test.mjs','tests/fixtures.mjs']

def archive(target,files):
    with zipfile.ZipFile(target,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=9) as z:
        for name,data in sorted(files):
            entry=zipfile.ZipInfo(name,(2026,12,31,0,0,0))
            entry.compress_type=zipfile.ZIP_DEFLATED
            entry.create_system=3
            entry.external_attr=0o100644<<16
            z.writestr(entry,data,compresslevel=9)

def main():
    subprocess.run(['node','scripts/build-web.mjs'],cwd=ROOT,check=True)
    source=[('Administrador-de-Consorcios-PH/'+name,(ROOT/name).read_bytes()) for name in FILES]
    archive(OUT/'Administrador-Consorcios-PH-codigo.zip',source)
    archive(OUT/'Administrador-Consorcios-PH-estatico.zip',[(name,(ROOT/'web'/name).read_bytes()) for name in ['index.html','style.css','app.bundle.js']])
    names=['Administrador-Consorcios-PH-DEMO.html','Administrador-Consorcios-PH-codigo.zip','Administrador-Consorcios-PH-estatico.zip','demo-verificada.json']
    manifest={name:{'bytes':(OUT/name).stat().st_size,'sha256':hashlib.sha256((OUT/name).read_bytes()).hexdigest()} for name in names}
    (OUT/'entregables-manifiesto.json').write_text(json.dumps(manifest,indent=2)+'\n',encoding='utf8')
    print('Paquetes creados. Repetir con las mismas fuentes produce los mismos bytes.')

if __name__=='__main__':main()
