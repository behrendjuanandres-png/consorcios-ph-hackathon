@echo off
cd /d "%~dp0"
echo Administrador de Consorcios PH - DEMO
echo Abra la direccion que aparezca debajo en su navegador.
echo Si el puerto 4173 esta ocupado, se buscara otro disponible.
echo Para detener, presione Ctrl+C.
node server.mjs %*
pause
