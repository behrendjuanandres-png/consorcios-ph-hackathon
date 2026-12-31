# Administrador de Consorcios PH · Hackathon

**Autores:** Juan Andres Behrend Caceres, Laila Otero, Francisco SanJuan y Mariel Barrameda.

Aplicación independiente en español, con datos DEMO revisados de Los Tilos y Río Sur. No requiere servicios externos, credenciales, cuentas ni conexión bancaria. No se accedió al Site para esta actualización. Los datos son locales a cada navegador, archivo/origen y equipo; enviar la aplicación no sincroniza cambios entre compañeros.

## Abrir sin instalar nada

Abrir **Administrador-Consorcios-PH-DEMO.html** con un navegador moderno (Chrome, Edge o Firefox). Es un archivo único con interfaz, estilos, lógica y datos incorporados. No necesita Node, servidor ni Internet. El archivo se genera desde los módulos de este proyecto; no hay otra implementación contable.

El navegador guarda cambios en su almacenamiento local, no dentro del HTML. Conservar el archivo en la misma ubicación y exportar respaldos JSON. El tratamiento del almacenamiento de archivos `file:` depende del navegador; si está bloqueado, la app avisa al intentar guardar y rechaza esa modificación. Abrir en otro navegador, cambiar el nombre/ruta o usar modo privado puede dar un almacenamiento diferente o efímero. La app no escribe sobre otros archivos locales.

## Ejecutar el código fuente

Requiere Node.js 20+; no hay que instalar paquetes. Desde esta carpeta:

```text
node server.mjs
```

Abrir la dirección que imprime el servidor. Escucha únicamente en `127.0.0.1`. Parte de 4173 y busca hasta veinte puertos consecutivos si están ocupados. Para elegir un puerto concreto:

```text
node server.mjs --port 4180
```

También admite la variable `PORT`; un puerto explícito ocupado produce un error claro. `--port 0` permite al sistema elegir uno libre. En Windows, `Iniciar.cmd` mantiene la ventana abierta y admite `Iniciar.cmd --port 4180`. Detener con Ctrl+C. Cambiar el puerto cambia el origen y, por tanto, el almacenamiento del navegador.

## Datos incluidos y evidencia monetaria

Una administración marcada demo=true, 50 unidades, siete períodos por edificio (junio a diciembre de 2026), 70 gastos, 28 asignaciones de fondos, 14 cierres y 318 pagos. La demo usa **UYU y centavos**, sin cambiar ningún entero almacenado. Para Los Tilos lo confirma la evidencia de la vista original aportada por el usuario: gastos $115.150,00, total $128.850,00, pagado $88.210,71 y cartera $108.208,23. Para Río Sur es un **supuesto común del mismo caso DEMO**, coherente con idéntico esquema y escala de datos; no se verificó su moneda por separado en la vista original. La app muestra esta distinción en el aviso de cada edificio. No se volvió a acceder al Site. Cambiar moneda en Configuración no convierte valores.

Los pesos se normalizaron exactamente de suma 1.000.000 a 1.000 milésimas, conservando tres decimales. Los cierres importados permanecen fijos y no se recalculan. No hay fecha de cierre ni caja inicial en el respaldo; tampoco presupuestos, movimientos bancarios, asambleas ni tareas. Esos datos no se inventaron. Ver `MIGRACION.md` para conciliación y diferencias de semántica.

## Flujos

1. Seleccionar administración, edificio y período. La demo abre diciembre de 2026.
2. Revisar unidades, gastos y fondos. Las unidades se protegen cuando hay cierres o pagos; los gastos que afecten cierres no se modifican. Para probar altas, usar otro edificio o enero de 2027.
3. Agregar gastos únicos o recurrentes, revisar Liquidación y confirmar cierre. Las participaciones deben sumar 1000. Se usa reparto de mayores restos y desempate por orden de unidad; el total siempre conserva la unidad mínima (centavo en UYU/USD, entero fuente en PENDIENTE). No se reabren cierres desde la interfaz.
4. Registrar cobros por unidad y período. La conciliación vincula créditos con pagos del mismo importe y período, sin reutilizar pagos. No se realizan transacciones.
5. Añadir presupuestos, asambleas y tareas. La proyección cubre doce meses sin inflación y solo extiende gastos marcados recurrentes; la demo importada no tiene recurrencia declarada.
6. Respaldar desde Configuración. La restauración valida antes de reemplazar todos los edificios; requiere confirmación. El JSON suministrado del original tiene otro esquema: la restauración de la app usa su propio respaldo o `demo-verificada.json`.

Las acciones y los cambios se guardan automáticamente tras validación. Una operación inválida restaura el estado previo. Se usa una clave nueva `consorcios-ph-hackathon-v2`: no se sobreescribe la demo previa ni datos del Site original. Los estados de esta demo guardados antes de la corrección monetaria se actualizan al cargar o restaurar: PENDIENTE pasa a UYU sin alterar cargos, pagos ni importes. Las elecciones explícitas posteriores se respetan. No editar simultáneamente desde varias pestañas.

## CSV y JSON

CSV UTF-8 separado por comas, comillas dobles para texto y encabezados exactos:

- Unidades: `name,owner,weight`. Milésimas con máximo tres decimales.
- Gastos: `name,amount,period,category,recurring`. Categorías Gastos/Reserva/Contingencias, recurrencia true/false, período AAAA-MM.
- Movimientos: `date,reference,amount`. Fecha AAAA-MM-DD y créditos positivos. Duplicado = misma fecha, referencia e importe dentro del edificio. Una exclusión afecta importaciones posteriores; no borra movimientos ya cargados.

En PENDIENTE, `amount` contiene enteros fuente. En UYU/USD, contiene importes con punto decimal y se convierte a centavos. La exportación utiliza la misma convención. Las importaciones agregan registros; el JSON permite conservar toda la información, incluidos componentes importados y metadatos de migración no personales. Pagos también se exportan a CSV.

## Reconstrucción reproducible

```text
node scripts/build-web.mjs
node --test tests/*.test.mjs
python scripts/package.py
```

El último paso requiere Python 3, sin paquetes adicionales. Genera en la carpeta superior:

- `Administrador-Consorcios-PH-DEMO.html`: aplicación autónoma.
- `Administrador-Consorcios-PH-codigo.zip`: fuentes completas, demo saneada, documentación y pruebas.
- `Administrador-Consorcios-PH-estatico.zip`: únicamente index.html, style.css y app.bundle.js, listos para un alojamiento estático. No se publicó.
- `demo-verificada.json`: respaldo del modelo nuevo.
- `entregables-manifiesto.json`: tamaños y SHA-256 para verificar integridad.

Los ZIP tienen orden, permisos y fechas fijas. Con las mismas fuentes y herramientas se obtienen los mismos bytes. El empaquetado usa listas explícitas y no lee el respaldo original, credenciales, historial del navegador ni carpetas de cuentas. No incorpora rutas privadas ni archivos temporales.

## Arquitectura y límites

`model.js` valida y persiste; `accounting.js` calcula; `app.js`, `index.html` y `style.css` presentan la interfaz; `demo-data.js` contiene solo datos DEMO saneados. `scripts/migrate-demo.mjs` adapta datos revisados, `scripts/build-web.mjs` agrupa los mismos módulos y `tests/` cubre los flujos. `migration-report.json` contiene la conciliación auditable.

La navegación y los indicadores siguen la descripción del sitio; diseño y código son nuevos. No están verificadas la equivalencia visual exacta ni las fórmulas internas del original. Los parámetros window/delay/minimum se conservan como referencia inactiva; no se infieren intereses o provisiones especiales.

La caja es un flujo previsto de gastos y asignaciones de reserva, no un registro de egresos bancarios pagados ni contabilidad de doble partida. La cartera proviene de cargos cerrados y pagos, sin deuda inicial inventada. No hay autenticación, sincronización, auditoría inmutable ni cuentas bancarias reales. La conciliación admite créditos, no débitos o formatos específicos de bancos. Los datos se pueden alterar manualmente en el navegador: esta versión está destinada a demostración y revisión del Hackathon.

Ver `PRUEBAS.md` para resultados y límites de la prueba de navegador.

## Navegación y traducción automática

La interfaz solicita mantenerse en español mediante lang=es, translate=no y la meta google=notranslate. La navegación resuelve el botón más cercano al elemento pulsado, por lo que sigue funcionando si un traductor agrega elementos dentro del texto del botón. Estas marcas no impiden una traducción que el navegador decida forzar. La corrección se comprueba en las pruebas de regresión y se propaga al HTML autónomo y al paquete estático desde la misma fuente.
