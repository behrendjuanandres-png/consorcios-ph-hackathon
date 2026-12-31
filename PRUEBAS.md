# Verificación de la versión Hackathon

## Resultado automatizado

`node scripts/build-web.mjs` y `node --test tests/*.test.mjs`: **14 pruebas aprobadas, 0 fallidas**.

- Reparto de 10.000 importes con suma exacta y desempate determinista; participaciones con tres decimales de Río Sur, sin truncamiento.
- Aislamiento de edificios y períodos, recurrencia explícita, cierre único y saldos.
- Persistencia con almacenamiento simulado; respaldo/restauración JSON sin pérdida y rechazo de estructuras o valores inválidos.
- Duplicados bancarios, exclusión de períodos y validación de fecha real, igualdad de importe y período, y vínculo único.
- CSV con comas, comillas y saltos de línea; doce meses cruzando el año.
- Moneda: valores de Resumen Los Tilos coincidentes con la evidencia de UI (Gastos excluye fondos), Río Sur marcado como supuesto, actualización de estados anteriores PENDIENTE sin alterar importes y respeto de elecciones explícitas posteriores.
- Datos DEMO: 50 unidades, 318 pagos, 14 cierres y sus componentes cotejados contra el informe de migración.
- Adaptador: rechazo de campos nuevos y exclusión de textos fuera del vocabulario ficticio autorizado, sin copiar el texto omitido.
- Renderizado de los diez módulos y creación de administración con persistencia.
- Regresión de traducción: clic sobre SPAN dentro de FONT dentro del botón de Asambleas y tareas; se navega por el data-page del botón aunque el texto del hijo sea «Ensambles y tareas». Un clic sin botón no cambia de módulo. También se comprueba el evento hijo en el HTML autónomo generado.
- Fuente, HTML autónomo y web estática incluyen lang=es, translate=no y meta google=notranslate.
- Ejecución del JavaScript generado dentro del HTML autónomo, sin importaciones de módulos ni solicitudes de red: nuevo gasto, cierre exacto, pago, movimiento, vínculo manual, duplicado, respaldo, cambio y restauración, rechazo de JSON inválido y recarga del estado. La prueba usa documento, descargas y almacenamiento simulados; no sustituye un navegador real.
- Servidor HTTP real en puerto efímero: respuesta 200, archivos privados fuera de la lista 404, puerto configurable, rechazo de puerto inválido, selección de otro puerto al existir conflicto y error cuando un puerto explícito está ocupado.

Además se ejecutó `node scripts/verify-migration.mjs ARCHIVO.json` contra el archivo local proporcionado: **50 pesos, 350 cuotas (con componentes) y 318 pagos exactos**, con conceptos, categorías, importes, fechas y referencias preservados. Ningún identificador UUID original aparece en el resultado.

## Reproducibilidad e higiene del paquete

Se generaron dos veces los entregables a partir de las mismas fuentes y se compararon los SHA-256. Coinciden. Se inspeccionaron las entradas de ambos ZIP: el paquete de código incluye solo la lista declarada y el estático contiene exactamente tres archivos web. No incluyen el respaldo original, rutas privadas, UUID originales, directorios de cuentas, archivos de credenciales ni dependencias instaladas. El manifiesto adjunto permite repetir la comprobación.

## Límite de la revisión interactiva

Chrome no pudo conectar con el servidor del entorno por tiempo de espera, aunque la prueba HTTP automática funcionó. La apertura automatizada de `file:` fue bloqueada por la política de seguridad del navegador; no se eludió esa restricción. Por ello, no se acredita una prueba visual real, de teclado/móvil, de descarga/carga nativa ni de persistencia real de archivos `file:` en Chrome. El CSS incluye ajustes para pantallas pequeñas, pero falta esa validación visual.

Para comprobar manualmente: abrir el HTML autónomo, revisar ambos edificios y los totales de diciembre que figuran en `MIGRACION.md`, registrar un pago DEMO, recargar, respaldar y restaurar; probar enero de 2027 con un gasto nuevo y cierre, e importar dos veces un movimiento. Confirmar también el diseño en una ventana de 390 px. Utilizar siempre información ficticia en esta versión.

## Corrección de navegación ante traducción

Las pruebas nuevas reprodujeron el fallo antes de cambiar el código: el clic en el hijo no navegaba, tanto en la fuente como en el HTML generado, y faltaban las marcas de no traducción. Tras corregir la delegación con closest y reconstruir, pasan las 14 pruebas. Son eventos y documentos simulados; no se afirma haber probado Chrome Translate en una sesión real. No se publicó esta corrección ni se enviaron archivos; la sincronización de GitHub Pages queda a cargo del solicitante.
