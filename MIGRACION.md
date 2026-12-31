# Migración de datos DEMO

Se examinó el archivo local proporcionado, sin acceder al Site ni modificar el respaldo. Se utilizó exclusivamente su contenido de datos; no se obtuvo código del original.

## Revisión de contenido

- Una administración con `demo=true`: Administración de ejemplo.
- Dos edificios: Edificio Los Tilos (20 unidades) y Edificio Río Sur (30 unidades).
- 1313 ocurrencias de texto revisadas contra vocabulario explícito: titulares numerados, códigos de unidad, tipos genéricos, cinco conceptos/categorías de gasto y «Pago de ejemplo».
- No se encontraron nombres de personas, correo, teléfono, domicilio, documento, cuenta bancaria, credenciales, tokens ni metadatos de una cuenta de usuario. No se identificaron registros reales que hubiera que excluir. El indicador demo y el contenido genérico sustentan la clasificación ficticia; no son una certificación de procedencia externa.
- Se excluyeron todos los identificadores UUID del respaldo y se asignaron identificadores deterministas locales. No se incluye el archivo original en los paquetes.
- El adaptador rechaza atributos no revisados y omite textos fuera del vocabulario, registrando la ubicación sin reproducir el valor. En este archivo hubo **0 exclusiones de contenido**.

## Equivalencia de datos

- **Importes:** cada entero se conserva exactamente y se interpreta como centavos de UYU. **Los Tilos: confirmado por evidencia de UI aportada por el usuario**: Proyección indica Gasto mensual base (UYU) 115150, Contingencias (UYU) 4500 y Mejoras (UYU) 9200; Resumen de diciembre indica gastos $115.150,00, liquidado $128.850,00, pagado $88.210,71 y cartera $108.208,23. Todos coinciden con los enteros del respaldo / 100. **Río Sur: supuesto común del mismo caso DEMO**, no confirmación visual independiente. Usa el mismo esquema, todos sus gastos y fondos son exactamente 1,5 veces los de Los Tilos y sus cierres/pagos concilian con la misma escala. Se aplica UYU de forma explícita con aviso visible de supuesto. La estructura del JSON por sí sola no demuestra la moneda. Esta corrección usa exclusivamente la evidencia comunicada; no se accedió de nuevo al Site.
- **Pesos:** `mills / 1000` produce milésimas con tres decimales. La suma fuente 1.000.000 equivale exactamente a 1.000 milésimas. El cálculo nuevo opera con participaciones enteras y BigInt, sin redondear pesos.
- **Gastos:** 70 registros, con concepto e importe preservados. Se conserva la categoría original en `sourceCategory`; la categoría contable nueva es Gastos. Cada mes aporta además una asignación de Contingencias y otra de Reserva: 28 registros adicionales separados, 98 filas en total. Son fotografías mensuales: no se infiere recurrencia futura.
- **Cierres:** 14 cierres y 350 cuotas importadas, con total y componentes por unidad conservados. No se recalculan. La fecha de cierre no figura en el respaldo: queda nula y se muestra «No informada». Los nuevos cierres usan el algoritmo propio; no se afirma que reproduzca el método interno del original.
- **Pagos:** 318, con unidad, período, fecha, importe y referencia conservados.
- **Edificio/unidad:** nombres, códigos, tipos y titulares genéricos conservados. Las fechas de pago van del 15/06/2026 al 15/12/2026.
- **Sin registros en el archivo:** presupuestos, caja inicial, movimientos bancarios, vínculos/exclusiones de conciliación, asambleas y tareas. Quedan vacíos o nulos; no se generaron ejemplos que aparenten provenir del respaldo.
- **Ajustes sin equivalencia verificada:** `window=12`, `delay=2`, `minimum=3`, por edificio, preservados en `sourceSettings` como referencia inactiva. No se aplican como tasas, intereses ni fórmulas inferidas.

## Conciliación por edificio y período

Todos los importes siguientes son **enteros de la fuente (centavos de UYU)**: confirmado para Los Tilos y supuesto documentado para Río Sur. Dividir por cien para leer pesos uruguayos. Las cantidades y sumas se compararon independientemente con el respaldo. La diferencia es cero en cada columna de importe y cada registro compatible.

| Edificio | Período | Gastos | Contingencias | Reserva | Cerrado | Pagos (n) | Pagado | Saldo neto | Diferencia |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Los Tilos | 2026-06 | 11.515.000 | 450.000 | 920.000 | 12.885.000 | 18 | 11.398.071 | 1.486.929 | 0 |
| Los Tilos | 2026-07 | 11.515.000 | 450.000 | 920.000 | 12.885.000 | 19 | 12.119.631 | 765.369 | 0 |
| Los Tilos | 2026-08 | 11.515.000 | 450.000 | 920.000 | 12.885.000 | 18 | 11.398.071 | 1.486.929 | 0 |
| Los Tilos | 2026-09 | 11.515.000 | 450.000 | 920.000 | 12.885.000 | 19 | 12.119.631 | 765.369 | 0 |
| Los Tilos | 2026-10 | 11.515.000 | 450.000 | 920.000 | 12.885.000 | 18 | 11.398.071 | 1.486.929 | 0 |
| Los Tilos | 2026-11 | 11.515.000 | 450.000 | 920.000 | 12.885.000 | 19 | 12.119.631 | 765.369 | 0 |
| Los Tilos | 2026-12 | 11.515.000 | 450.000 | 920.000 | 12.885.000 | 14 | 8.821.071 | 4.063.929 | 0 |
| Río Sur | 2026-06 | 17.272.500 | 675.000 | 1.380.000 | 19.327.500 | 28 | 17.854.076 | 1.473.424 | 0 |
| Río Sur | 2026-07 | 17.272.500 | 675.000 | 1.380.000 | 19.327.500 | 29 | 18.614.304 | 713.196 | 0 |
| Río Sur | 2026-08 | 17.272.500 | 675.000 | 1.380.000 | 19.327.500 | 28 | 17.854.076 | 1.473.424 | 0 |
| Río Sur | 2026-09 | 17.272.500 | 675.000 | 1.380.000 | 19.327.500 | 29 | 18.614.304 | 713.196 | 0 |
| Río Sur | 2026-10 | 17.272.500 | 675.000 | 1.380.000 | 19.327.500 | 28 | 17.854.076 | 1.473.424 | 0 |
| Río Sur | 2026-11 | 17.272.500 | 675.000 | 1.380.000 | 19.327.500 | 29 | 18.614.304 | 713.196 | 0 |
| Río Sur | 2026-12 | 17.272.500 | 675.000 | 1.380.000 | 19.327.500 | 22 | 13.988.576 | 5.338.924 | 0 |

| Total por edificio | Gastos | Contingencias | Reserva | Cerrado | Pagos (n) | Pagado | Saldo neto |
|---|---:|---:|---:|---:|---:|---:|---:|
| Edificio Los Tilos | 80.605.000 | 3.150.000 | 6.440.000 | 90.195.000 | 125 | 79.374.177 | 10.820.823 |
| Edificio Río Sur | 120.907.500 | 4.725.000 | 9.660.000 | 135.292.500 | 193 | 123.393.716 | 11.898.784 |

El saldo neto es la suma de cargos cerrados menos pagos, sin saldo inicial inventado. El resumen de cartera suma únicamente saldos positivos; puede diferir del neto si se registran créditos a favor.

El resultado verificable está también en `migration-report.json`. Para volver a comparar contra el archivo suministrado: `node scripts/verify-migration.mjs ARCHIVO.json`. La generación habitual de paquetes no necesita ni lee el respaldo original.
