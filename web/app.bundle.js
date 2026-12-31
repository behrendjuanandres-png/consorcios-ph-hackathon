// GENERADO desde los módulos locales. No editar.
(()=>{
"use strict";
const __modules=Object.create(null);
__modules["demo-data.js"]=(()=>{
// Datos DEMO revisados. Identificadores locales, sin metadatos de cuentas.
const VERIFIED_DEMO = {
  "version": 1,
  "admins": [
    {
      "id": "demo-admin-1",
      "name": "Administración de ejemplo",
      "demo": true
    }
  ],
  "buildings": [
    {
      "id": "demo-edificio-1",
      "adminId": "demo-admin-1",
      "name": "Edificio Los Tilos",
      "type": "Residencial",
      "currency": "UYU",
      "opening": null,
      "units": [
        {
          "id": "demo-edificio-1-unidad-1",
          "name": "101",
          "owner": "Titular 1",
          "weight": 44,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-1-unidad-2",
          "name": "102",
          "owner": "Titular 2",
          "weight": 56,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-1-unidad-3",
          "name": "103",
          "owner": "Titular 3",
          "weight": 44,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-1-unidad-4",
          "name": "104",
          "owner": "Titular 4",
          "weight": 56,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-1-unidad-5",
          "name": "201",
          "owner": "Titular 5",
          "weight": 44,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-1-unidad-6",
          "name": "202",
          "owner": "Titular 6",
          "weight": 56,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-1-unidad-7",
          "name": "203",
          "owner": "Titular 7",
          "weight": 44,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-1-unidad-8",
          "name": "204",
          "owner": "Titular 8",
          "weight": 56,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-1-unidad-9",
          "name": "301",
          "owner": "Titular 9",
          "weight": 44,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-1-unidad-10",
          "name": "302",
          "owner": "Titular 10",
          "weight": 56,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-1-unidad-11",
          "name": "303",
          "owner": "Titular 11",
          "weight": 44,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-1-unidad-12",
          "name": "304",
          "owner": "Titular 12",
          "weight": 56,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-1-unidad-13",
          "name": "401",
          "owner": "Titular 13",
          "weight": 44,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-1-unidad-14",
          "name": "402",
          "owner": "Titular 14",
          "weight": 56,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-1-unidad-15",
          "name": "403",
          "owner": "Titular 15",
          "weight": 44,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-1-unidad-16",
          "name": "404",
          "owner": "Titular 16",
          "weight": 56,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-1-unidad-17",
          "name": "501",
          "owner": "Titular 17",
          "weight": 44,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-1-unidad-18",
          "name": "502",
          "owner": "Titular 18",
          "weight": 56,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-1-unidad-19",
          "name": "503",
          "owner": "Titular 19",
          "weight": 44,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-1-unidad-20",
          "name": "504",
          "owner": "Titular 20",
          "weight": 56,
          "type": "Apartamento"
        }
      ],
      "expenses": [
        {
          "id": "demo-edificio-1-2026-06-gasto-1",
          "name": "Limpieza y personal",
          "sourceCategory": "Personal",
          "cents": 4650000,
          "period": "2026-06",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-06-gasto-2",
          "name": "Agua y electricidad",
          "sourceCategory": "Servicios",
          "cents": 2630000,
          "period": "2026-06",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-06-gasto-3",
          "name": "Ascensor y mantenimiento",
          "sourceCategory": "Mantenimiento",
          "cents": 1815000,
          "period": "2026-06",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-06-gasto-4",
          "name": "Seguro del edificio",
          "sourceCategory": "Seguros",
          "cents": 1080000,
          "period": "2026-06",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-06-gasto-5",
          "name": "Honorarios de administración",
          "sourceCategory": "Administración",
          "cents": 1340000,
          "period": "2026-06",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-06-contingency",
          "name": "Contingencias · respaldo DEMO",
          "cents": 450000,
          "period": "2026-06",
          "category": "Contingencias",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-06-reserve",
          "name": "Reserva · respaldo DEMO",
          "cents": 920000,
          "period": "2026-06",
          "category": "Reserva",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-07-gasto-1",
          "name": "Limpieza y personal",
          "sourceCategory": "Personal",
          "cents": 4650000,
          "period": "2026-07",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-07-gasto-2",
          "name": "Agua y electricidad",
          "sourceCategory": "Servicios",
          "cents": 2630000,
          "period": "2026-07",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-07-gasto-3",
          "name": "Ascensor y mantenimiento",
          "sourceCategory": "Mantenimiento",
          "cents": 1815000,
          "period": "2026-07",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-07-gasto-4",
          "name": "Seguro del edificio",
          "sourceCategory": "Seguros",
          "cents": 1080000,
          "period": "2026-07",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-07-gasto-5",
          "name": "Honorarios de administración",
          "sourceCategory": "Administración",
          "cents": 1340000,
          "period": "2026-07",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-07-contingency",
          "name": "Contingencias · respaldo DEMO",
          "cents": 450000,
          "period": "2026-07",
          "category": "Contingencias",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-07-reserve",
          "name": "Reserva · respaldo DEMO",
          "cents": 920000,
          "period": "2026-07",
          "category": "Reserva",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-08-gasto-1",
          "name": "Limpieza y personal",
          "sourceCategory": "Personal",
          "cents": 4650000,
          "period": "2026-08",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-08-gasto-2",
          "name": "Agua y electricidad",
          "sourceCategory": "Servicios",
          "cents": 2630000,
          "period": "2026-08",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-08-gasto-3",
          "name": "Ascensor y mantenimiento",
          "sourceCategory": "Mantenimiento",
          "cents": 1815000,
          "period": "2026-08",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-08-gasto-4",
          "name": "Seguro del edificio",
          "sourceCategory": "Seguros",
          "cents": 1080000,
          "period": "2026-08",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-08-gasto-5",
          "name": "Honorarios de administración",
          "sourceCategory": "Administración",
          "cents": 1340000,
          "period": "2026-08",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-08-contingency",
          "name": "Contingencias · respaldo DEMO",
          "cents": 450000,
          "period": "2026-08",
          "category": "Contingencias",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-08-reserve",
          "name": "Reserva · respaldo DEMO",
          "cents": 920000,
          "period": "2026-08",
          "category": "Reserva",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-09-gasto-1",
          "name": "Limpieza y personal",
          "sourceCategory": "Personal",
          "cents": 4650000,
          "period": "2026-09",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-09-gasto-2",
          "name": "Agua y electricidad",
          "sourceCategory": "Servicios",
          "cents": 2630000,
          "period": "2026-09",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-09-gasto-3",
          "name": "Ascensor y mantenimiento",
          "sourceCategory": "Mantenimiento",
          "cents": 1815000,
          "period": "2026-09",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-09-gasto-4",
          "name": "Seguro del edificio",
          "sourceCategory": "Seguros",
          "cents": 1080000,
          "period": "2026-09",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-09-gasto-5",
          "name": "Honorarios de administración",
          "sourceCategory": "Administración",
          "cents": 1340000,
          "period": "2026-09",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-09-contingency",
          "name": "Contingencias · respaldo DEMO",
          "cents": 450000,
          "period": "2026-09",
          "category": "Contingencias",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-09-reserve",
          "name": "Reserva · respaldo DEMO",
          "cents": 920000,
          "period": "2026-09",
          "category": "Reserva",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-10-gasto-1",
          "name": "Limpieza y personal",
          "sourceCategory": "Personal",
          "cents": 4650000,
          "period": "2026-10",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-10-gasto-2",
          "name": "Agua y electricidad",
          "sourceCategory": "Servicios",
          "cents": 2630000,
          "period": "2026-10",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-10-gasto-3",
          "name": "Ascensor y mantenimiento",
          "sourceCategory": "Mantenimiento",
          "cents": 1815000,
          "period": "2026-10",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-10-gasto-4",
          "name": "Seguro del edificio",
          "sourceCategory": "Seguros",
          "cents": 1080000,
          "period": "2026-10",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-10-gasto-5",
          "name": "Honorarios de administración",
          "sourceCategory": "Administración",
          "cents": 1340000,
          "period": "2026-10",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-10-contingency",
          "name": "Contingencias · respaldo DEMO",
          "cents": 450000,
          "period": "2026-10",
          "category": "Contingencias",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-10-reserve",
          "name": "Reserva · respaldo DEMO",
          "cents": 920000,
          "period": "2026-10",
          "category": "Reserva",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-11-gasto-1",
          "name": "Limpieza y personal",
          "sourceCategory": "Personal",
          "cents": 4650000,
          "period": "2026-11",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-11-gasto-2",
          "name": "Agua y electricidad",
          "sourceCategory": "Servicios",
          "cents": 2630000,
          "period": "2026-11",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-11-gasto-3",
          "name": "Ascensor y mantenimiento",
          "sourceCategory": "Mantenimiento",
          "cents": 1815000,
          "period": "2026-11",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-11-gasto-4",
          "name": "Seguro del edificio",
          "sourceCategory": "Seguros",
          "cents": 1080000,
          "period": "2026-11",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-11-gasto-5",
          "name": "Honorarios de administración",
          "sourceCategory": "Administración",
          "cents": 1340000,
          "period": "2026-11",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-11-contingency",
          "name": "Contingencias · respaldo DEMO",
          "cents": 450000,
          "period": "2026-11",
          "category": "Contingencias",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-11-reserve",
          "name": "Reserva · respaldo DEMO",
          "cents": 920000,
          "period": "2026-11",
          "category": "Reserva",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-12-gasto-1",
          "name": "Limpieza y personal",
          "sourceCategory": "Personal",
          "cents": 4650000,
          "period": "2026-12",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-12-gasto-2",
          "name": "Agua y electricidad",
          "sourceCategory": "Servicios",
          "cents": 2630000,
          "period": "2026-12",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-12-gasto-3",
          "name": "Ascensor y mantenimiento",
          "sourceCategory": "Mantenimiento",
          "cents": 1815000,
          "period": "2026-12",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-12-gasto-4",
          "name": "Seguro del edificio",
          "sourceCategory": "Seguros",
          "cents": 1080000,
          "period": "2026-12",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-12-gasto-5",
          "name": "Honorarios de administración",
          "sourceCategory": "Administración",
          "cents": 1340000,
          "period": "2026-12",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-12-contingency",
          "name": "Contingencias · respaldo DEMO",
          "cents": 450000,
          "period": "2026-12",
          "category": "Contingencias",
          "recurring": false
        },
        {
          "id": "demo-edificio-1-2026-12-reserve",
          "name": "Reserva · respaldo DEMO",
          "cents": 920000,
          "period": "2026-12",
          "category": "Reserva",
          "recurring": false
        }
      ],
      "payments": [
        {
          "id": "demo-edificio-1-2026-06-pago-1",
          "unitId": "demo-edificio-1-unidad-1",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-06-pago-2",
          "unitId": "demo-edificio-1-unidad-2",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-06-pago-3",
          "unitId": "demo-edificio-1-unidad-3",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-06-pago-4",
          "unitId": "demo-edificio-1-unidad-5",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-06-pago-5",
          "unitId": "demo-edificio-1-unidad-6",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-06-pago-6",
          "unitId": "demo-edificio-1-unidad-8",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-06-pago-7",
          "unitId": "demo-edificio-1-unidad-9",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-06-pago-8",
          "unitId": "demo-edificio-1-unidad-10",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-06-pago-9",
          "unitId": "demo-edificio-1-unidad-11",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 368511,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-06-pago-10",
          "unitId": "demo-edificio-1-unidad-12",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-06-pago-11",
          "unitId": "demo-edificio-1-unidad-13",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-06-pago-12",
          "unitId": "demo-edificio-1-unidad-14",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-06-pago-13",
          "unitId": "demo-edificio-1-unidad-15",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-06-pago-14",
          "unitId": "demo-edificio-1-unidad-16",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-06-pago-15",
          "unitId": "demo-edificio-1-unidad-17",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-06-pago-16",
          "unitId": "demo-edificio-1-unidad-18",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-06-pago-17",
          "unitId": "demo-edificio-1-unidad-19",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-06-pago-18",
          "unitId": "demo-edificio-1-unidad-20",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-07-pago-1",
          "unitId": "demo-edificio-1-unidad-1",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-07-pago-2",
          "unitId": "demo-edificio-1-unidad-2",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-07-pago-3",
          "unitId": "demo-edificio-1-unidad-3",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-07-pago-4",
          "unitId": "demo-edificio-1-unidad-4",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-07-pago-5",
          "unitId": "demo-edificio-1-unidad-5",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-07-pago-6",
          "unitId": "demo-edificio-1-unidad-6",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-07-pago-7",
          "unitId": "demo-edificio-1-unidad-8",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-07-pago-8",
          "unitId": "demo-edificio-1-unidad-9",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-07-pago-9",
          "unitId": "demo-edificio-1-unidad-10",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-07-pago-10",
          "unitId": "demo-edificio-1-unidad-11",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 368511,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-07-pago-11",
          "unitId": "demo-edificio-1-unidad-12",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-07-pago-12",
          "unitId": "demo-edificio-1-unidad-13",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-07-pago-13",
          "unitId": "demo-edificio-1-unidad-14",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-07-pago-14",
          "unitId": "demo-edificio-1-unidad-15",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-07-pago-15",
          "unitId": "demo-edificio-1-unidad-16",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-07-pago-16",
          "unitId": "demo-edificio-1-unidad-17",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-07-pago-17",
          "unitId": "demo-edificio-1-unidad-18",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-07-pago-18",
          "unitId": "demo-edificio-1-unidad-19",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-07-pago-19",
          "unitId": "demo-edificio-1-unidad-20",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-08-pago-1",
          "unitId": "demo-edificio-1-unidad-1",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-08-pago-2",
          "unitId": "demo-edificio-1-unidad-2",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-08-pago-3",
          "unitId": "demo-edificio-1-unidad-3",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-08-pago-4",
          "unitId": "demo-edificio-1-unidad-5",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-08-pago-5",
          "unitId": "demo-edificio-1-unidad-6",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-08-pago-6",
          "unitId": "demo-edificio-1-unidad-8",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-08-pago-7",
          "unitId": "demo-edificio-1-unidad-9",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-08-pago-8",
          "unitId": "demo-edificio-1-unidad-10",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-08-pago-9",
          "unitId": "demo-edificio-1-unidad-11",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 368511,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-08-pago-10",
          "unitId": "demo-edificio-1-unidad-12",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-08-pago-11",
          "unitId": "demo-edificio-1-unidad-13",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-08-pago-12",
          "unitId": "demo-edificio-1-unidad-14",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-08-pago-13",
          "unitId": "demo-edificio-1-unidad-15",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-08-pago-14",
          "unitId": "demo-edificio-1-unidad-16",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-08-pago-15",
          "unitId": "demo-edificio-1-unidad-17",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-08-pago-16",
          "unitId": "demo-edificio-1-unidad-18",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-08-pago-17",
          "unitId": "demo-edificio-1-unidad-19",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-08-pago-18",
          "unitId": "demo-edificio-1-unidad-20",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-09-pago-1",
          "unitId": "demo-edificio-1-unidad-1",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-09-pago-2",
          "unitId": "demo-edificio-1-unidad-2",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-09-pago-3",
          "unitId": "demo-edificio-1-unidad-3",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-09-pago-4",
          "unitId": "demo-edificio-1-unidad-4",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-09-pago-5",
          "unitId": "demo-edificio-1-unidad-5",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-09-pago-6",
          "unitId": "demo-edificio-1-unidad-6",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-09-pago-7",
          "unitId": "demo-edificio-1-unidad-8",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-09-pago-8",
          "unitId": "demo-edificio-1-unidad-9",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-09-pago-9",
          "unitId": "demo-edificio-1-unidad-10",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-09-pago-10",
          "unitId": "demo-edificio-1-unidad-11",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 368511,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-09-pago-11",
          "unitId": "demo-edificio-1-unidad-12",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-09-pago-12",
          "unitId": "demo-edificio-1-unidad-13",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-09-pago-13",
          "unitId": "demo-edificio-1-unidad-14",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-09-pago-14",
          "unitId": "demo-edificio-1-unidad-15",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-09-pago-15",
          "unitId": "demo-edificio-1-unidad-16",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-09-pago-16",
          "unitId": "demo-edificio-1-unidad-17",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-09-pago-17",
          "unitId": "demo-edificio-1-unidad-18",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-09-pago-18",
          "unitId": "demo-edificio-1-unidad-19",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-09-pago-19",
          "unitId": "demo-edificio-1-unidad-20",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-10-pago-1",
          "unitId": "demo-edificio-1-unidad-1",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-10-pago-2",
          "unitId": "demo-edificio-1-unidad-2",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-10-pago-3",
          "unitId": "demo-edificio-1-unidad-3",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-10-pago-4",
          "unitId": "demo-edificio-1-unidad-5",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-10-pago-5",
          "unitId": "demo-edificio-1-unidad-6",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-10-pago-6",
          "unitId": "demo-edificio-1-unidad-8",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-10-pago-7",
          "unitId": "demo-edificio-1-unidad-9",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-10-pago-8",
          "unitId": "demo-edificio-1-unidad-10",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-10-pago-9",
          "unitId": "demo-edificio-1-unidad-11",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 368511,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-10-pago-10",
          "unitId": "demo-edificio-1-unidad-12",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-10-pago-11",
          "unitId": "demo-edificio-1-unidad-13",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-10-pago-12",
          "unitId": "demo-edificio-1-unidad-14",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-10-pago-13",
          "unitId": "demo-edificio-1-unidad-15",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-10-pago-14",
          "unitId": "demo-edificio-1-unidad-16",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-10-pago-15",
          "unitId": "demo-edificio-1-unidad-17",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-10-pago-16",
          "unitId": "demo-edificio-1-unidad-18",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-10-pago-17",
          "unitId": "demo-edificio-1-unidad-19",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-10-pago-18",
          "unitId": "demo-edificio-1-unidad-20",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-11-pago-1",
          "unitId": "demo-edificio-1-unidad-1",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-11-pago-2",
          "unitId": "demo-edificio-1-unidad-2",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-11-pago-3",
          "unitId": "demo-edificio-1-unidad-3",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-11-pago-4",
          "unitId": "demo-edificio-1-unidad-4",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-11-pago-5",
          "unitId": "demo-edificio-1-unidad-5",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-11-pago-6",
          "unitId": "demo-edificio-1-unidad-6",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-11-pago-7",
          "unitId": "demo-edificio-1-unidad-8",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-11-pago-8",
          "unitId": "demo-edificio-1-unidad-9",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-11-pago-9",
          "unitId": "demo-edificio-1-unidad-10",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-11-pago-10",
          "unitId": "demo-edificio-1-unidad-11",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 368511,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-11-pago-11",
          "unitId": "demo-edificio-1-unidad-12",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-11-pago-12",
          "unitId": "demo-edificio-1-unidad-13",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-11-pago-13",
          "unitId": "demo-edificio-1-unidad-14",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-11-pago-14",
          "unitId": "demo-edificio-1-unidad-15",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-11-pago-15",
          "unitId": "demo-edificio-1-unidad-16",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-11-pago-16",
          "unitId": "demo-edificio-1-unidad-17",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-11-pago-17",
          "unitId": "demo-edificio-1-unidad-18",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-11-pago-18",
          "unitId": "demo-edificio-1-unidad-19",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-11-pago-19",
          "unitId": "demo-edificio-1-unidad-20",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-12-pago-1",
          "unitId": "demo-edificio-1-unidad-1",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-12-pago-2",
          "unitId": "demo-edificio-1-unidad-2",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-12-pago-3",
          "unitId": "demo-edificio-1-unidad-3",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-12-pago-4",
          "unitId": "demo-edificio-1-unidad-6",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-12-pago-5",
          "unitId": "demo-edificio-1-unidad-8",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-12-pago-6",
          "unitId": "demo-edificio-1-unidad-9",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-12-pago-7",
          "unitId": "demo-edificio-1-unidad-11",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 368511,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-12-pago-8",
          "unitId": "demo-edificio-1-unidad-12",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-12-pago-9",
          "unitId": "demo-edificio-1-unidad-13",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-12-pago-10",
          "unitId": "demo-edificio-1-unidad-14",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-12-pago-11",
          "unitId": "demo-edificio-1-unidad-16",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-12-pago-12",
          "unitId": "demo-edificio-1-unidad-17",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-12-pago-13",
          "unitId": "demo-edificio-1-unidad-18",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 721560,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-1-2026-12-pago-14",
          "unitId": "demo-edificio-1-unidad-19",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 566940,
          "reference": "Pago de ejemplo"
        }
      ],
      "closings": {
        "2026-06": {
          "rows": [
            {
              "unitId": "demo-edificio-1-unidad-1",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-2",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-3",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-4",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-5",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-6",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-7",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-8",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-9",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-10",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-11",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-12",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-13",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-14",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-15",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-16",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-17",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-18",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-19",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-20",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            }
          ],
          "date": null,
          "imported": true,
          "totals": {
            "expenses": 11515000,
            "contingency": 450000,
            "reserve": 920000,
            "total": 12885000
          }
        },
        "2026-07": {
          "rows": [
            {
              "unitId": "demo-edificio-1-unidad-1",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-2",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-3",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-4",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-5",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-6",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-7",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-8",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-9",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-10",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-11",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-12",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-13",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-14",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-15",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-16",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-17",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-18",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-19",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-20",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            }
          ],
          "date": null,
          "imported": true,
          "totals": {
            "expenses": 11515000,
            "contingency": 450000,
            "reserve": 920000,
            "total": 12885000
          }
        },
        "2026-08": {
          "rows": [
            {
              "unitId": "demo-edificio-1-unidad-1",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-2",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-3",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-4",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-5",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-6",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-7",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-8",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-9",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-10",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-11",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-12",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-13",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-14",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-15",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-16",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-17",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-18",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-19",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-20",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            }
          ],
          "date": null,
          "imported": true,
          "totals": {
            "expenses": 11515000,
            "contingency": 450000,
            "reserve": 920000,
            "total": 12885000
          }
        },
        "2026-09": {
          "rows": [
            {
              "unitId": "demo-edificio-1-unidad-1",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-2",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-3",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-4",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-5",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-6",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-7",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-8",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-9",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-10",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-11",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-12",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-13",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-14",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-15",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-16",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-17",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-18",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-19",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-20",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            }
          ],
          "date": null,
          "imported": true,
          "totals": {
            "expenses": 11515000,
            "contingency": 450000,
            "reserve": 920000,
            "total": 12885000
          }
        },
        "2026-10": {
          "rows": [
            {
              "unitId": "demo-edificio-1-unidad-1",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-2",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-3",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-4",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-5",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-6",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-7",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-8",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-9",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-10",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-11",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-12",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-13",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-14",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-15",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-16",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-17",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-18",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-19",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-20",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            }
          ],
          "date": null,
          "imported": true,
          "totals": {
            "expenses": 11515000,
            "contingency": 450000,
            "reserve": 920000,
            "total": 12885000
          }
        },
        "2026-11": {
          "rows": [
            {
              "unitId": "demo-edificio-1-unidad-1",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-2",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-3",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-4",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-5",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-6",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-7",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-8",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-9",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-10",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-11",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-12",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-13",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-14",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-15",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-16",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-17",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-18",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-19",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-20",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            }
          ],
          "date": null,
          "imported": true,
          "totals": {
            "expenses": 11515000,
            "contingency": 450000,
            "reserve": 920000,
            "total": 12885000
          }
        },
        "2026-12": {
          "rows": [
            {
              "unitId": "demo-edificio-1-unidad-1",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-2",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-3",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-4",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-5",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-6",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-7",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-8",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-9",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-10",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-11",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-12",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-13",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-14",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-15",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-16",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-17",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-18",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            },
            {
              "unitId": "demo-edificio-1-unidad-19",
              "cents": 566940,
              "expense": 506660,
              "contingency": 19800,
              "reserve": 40480
            },
            {
              "unitId": "demo-edificio-1-unidad-20",
              "cents": 721560,
              "expense": 644840,
              "contingency": 25200,
              "reserve": 51520
            }
          ],
          "date": null,
          "imported": true,
          "totals": {
            "expenses": 11515000,
            "contingency": 450000,
            "reserve": 920000,
            "total": 12885000
          }
        }
      },
      "budgets": {},
      "movements": [],
      "excluded": [],
      "tasks": [],
      "sourceSettings": {
        "window": 12,
        "delay": 2,
        "minimum": 3
      },
      "importedDemo": true,
      "currencyBasis": {
        "currency": "UYU",
        "divisor": 100,
        "status": "confirmado",
        "evidence": "Vista original verificada por el usuario: Proyección rotula UYU y Resumen coincide con enteros / 100."
      }
    },
    {
      "id": "demo-edificio-2",
      "adminId": "demo-admin-1",
      "name": "Edificio Río Sur",
      "type": "Residencial",
      "currency": "UYU",
      "opening": null,
      "units": [
        {
          "id": "demo-edificio-2-unidad-1",
          "name": "101",
          "owner": "Titular 1",
          "weight": 27.334,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-2",
          "name": "102",
          "owner": "Titular 2",
          "weight": 39.334,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-3",
          "name": "103",
          "owner": "Titular 3",
          "weight": 27.334,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-4",
          "name": "104",
          "owner": "Titular 4",
          "weight": 39.334,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-5",
          "name": "201",
          "owner": "Titular 5",
          "weight": 27.334,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-6",
          "name": "202",
          "owner": "Titular 6",
          "weight": 39.334,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-7",
          "name": "203",
          "owner": "Titular 7",
          "weight": 27.334,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-8",
          "name": "204",
          "owner": "Titular 8",
          "weight": 39.334,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-9",
          "name": "301",
          "owner": "Titular 9",
          "weight": 27.334,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-10",
          "name": "302",
          "owner": "Titular 10",
          "weight": 39.334,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-11",
          "name": "303",
          "owner": "Titular 11",
          "weight": 27.333,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-12",
          "name": "304",
          "owner": "Titular 12",
          "weight": 39.333,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-13",
          "name": "401",
          "owner": "Titular 13",
          "weight": 27.333,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-14",
          "name": "402",
          "owner": "Titular 14",
          "weight": 39.333,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-15",
          "name": "403",
          "owner": "Titular 15",
          "weight": 27.333,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-16",
          "name": "404",
          "owner": "Titular 16",
          "weight": 39.333,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-17",
          "name": "501",
          "owner": "Titular 17",
          "weight": 27.333,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-18",
          "name": "502",
          "owner": "Titular 18",
          "weight": 39.333,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-19",
          "name": "503",
          "owner": "Titular 19",
          "weight": 27.333,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-20",
          "name": "504",
          "owner": "Titular 20",
          "weight": 39.333,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-21",
          "name": "601",
          "owner": "Titular 21",
          "weight": 27.333,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-22",
          "name": "602",
          "owner": "Titular 22",
          "weight": 39.333,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-23",
          "name": "603",
          "owner": "Titular 23",
          "weight": 27.333,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-24",
          "name": "604",
          "owner": "Titular 24",
          "weight": 39.333,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-25",
          "name": "701",
          "owner": "Titular 25",
          "weight": 27.333,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-26",
          "name": "702",
          "owner": "Titular 26",
          "weight": 39.333,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-27",
          "name": "703",
          "owner": "Titular 27",
          "weight": 27.333,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-28",
          "name": "704",
          "owner": "Titular 28",
          "weight": 39.333,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-29",
          "name": "801",
          "owner": "Titular 29",
          "weight": 27.333,
          "type": "Apartamento"
        },
        {
          "id": "demo-edificio-2-unidad-30",
          "name": "802",
          "owner": "Titular 30",
          "weight": 39.333,
          "type": "Apartamento"
        }
      ],
      "expenses": [
        {
          "id": "demo-edificio-2-2026-06-gasto-1",
          "name": "Limpieza y personal",
          "sourceCategory": "Personal",
          "cents": 6975000,
          "period": "2026-06",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-06-gasto-2",
          "name": "Agua y electricidad",
          "sourceCategory": "Servicios",
          "cents": 3945000,
          "period": "2026-06",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-06-gasto-3",
          "name": "Ascensor y mantenimiento",
          "sourceCategory": "Mantenimiento",
          "cents": 2722500,
          "period": "2026-06",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-06-gasto-4",
          "name": "Seguro del edificio",
          "sourceCategory": "Seguros",
          "cents": 1620000,
          "period": "2026-06",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-06-gasto-5",
          "name": "Honorarios de administración",
          "sourceCategory": "Administración",
          "cents": 2010000,
          "period": "2026-06",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-06-contingency",
          "name": "Contingencias · respaldo DEMO",
          "cents": 675000,
          "period": "2026-06",
          "category": "Contingencias",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-06-reserve",
          "name": "Reserva · respaldo DEMO",
          "cents": 1380000,
          "period": "2026-06",
          "category": "Reserva",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-07-gasto-1",
          "name": "Limpieza y personal",
          "sourceCategory": "Personal",
          "cents": 6975000,
          "period": "2026-07",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-07-gasto-2",
          "name": "Agua y electricidad",
          "sourceCategory": "Servicios",
          "cents": 3945000,
          "period": "2026-07",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-07-gasto-3",
          "name": "Ascensor y mantenimiento",
          "sourceCategory": "Mantenimiento",
          "cents": 2722500,
          "period": "2026-07",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-07-gasto-4",
          "name": "Seguro del edificio",
          "sourceCategory": "Seguros",
          "cents": 1620000,
          "period": "2026-07",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-07-gasto-5",
          "name": "Honorarios de administración",
          "sourceCategory": "Administración",
          "cents": 2010000,
          "period": "2026-07",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-07-contingency",
          "name": "Contingencias · respaldo DEMO",
          "cents": 675000,
          "period": "2026-07",
          "category": "Contingencias",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-07-reserve",
          "name": "Reserva · respaldo DEMO",
          "cents": 1380000,
          "period": "2026-07",
          "category": "Reserva",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-08-gasto-1",
          "name": "Limpieza y personal",
          "sourceCategory": "Personal",
          "cents": 6975000,
          "period": "2026-08",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-08-gasto-2",
          "name": "Agua y electricidad",
          "sourceCategory": "Servicios",
          "cents": 3945000,
          "period": "2026-08",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-08-gasto-3",
          "name": "Ascensor y mantenimiento",
          "sourceCategory": "Mantenimiento",
          "cents": 2722500,
          "period": "2026-08",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-08-gasto-4",
          "name": "Seguro del edificio",
          "sourceCategory": "Seguros",
          "cents": 1620000,
          "period": "2026-08",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-08-gasto-5",
          "name": "Honorarios de administración",
          "sourceCategory": "Administración",
          "cents": 2010000,
          "period": "2026-08",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-08-contingency",
          "name": "Contingencias · respaldo DEMO",
          "cents": 675000,
          "period": "2026-08",
          "category": "Contingencias",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-08-reserve",
          "name": "Reserva · respaldo DEMO",
          "cents": 1380000,
          "period": "2026-08",
          "category": "Reserva",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-09-gasto-1",
          "name": "Limpieza y personal",
          "sourceCategory": "Personal",
          "cents": 6975000,
          "period": "2026-09",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-09-gasto-2",
          "name": "Agua y electricidad",
          "sourceCategory": "Servicios",
          "cents": 3945000,
          "period": "2026-09",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-09-gasto-3",
          "name": "Ascensor y mantenimiento",
          "sourceCategory": "Mantenimiento",
          "cents": 2722500,
          "period": "2026-09",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-09-gasto-4",
          "name": "Seguro del edificio",
          "sourceCategory": "Seguros",
          "cents": 1620000,
          "period": "2026-09",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-09-gasto-5",
          "name": "Honorarios de administración",
          "sourceCategory": "Administración",
          "cents": 2010000,
          "period": "2026-09",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-09-contingency",
          "name": "Contingencias · respaldo DEMO",
          "cents": 675000,
          "period": "2026-09",
          "category": "Contingencias",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-09-reserve",
          "name": "Reserva · respaldo DEMO",
          "cents": 1380000,
          "period": "2026-09",
          "category": "Reserva",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-10-gasto-1",
          "name": "Limpieza y personal",
          "sourceCategory": "Personal",
          "cents": 6975000,
          "period": "2026-10",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-10-gasto-2",
          "name": "Agua y electricidad",
          "sourceCategory": "Servicios",
          "cents": 3945000,
          "period": "2026-10",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-10-gasto-3",
          "name": "Ascensor y mantenimiento",
          "sourceCategory": "Mantenimiento",
          "cents": 2722500,
          "period": "2026-10",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-10-gasto-4",
          "name": "Seguro del edificio",
          "sourceCategory": "Seguros",
          "cents": 1620000,
          "period": "2026-10",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-10-gasto-5",
          "name": "Honorarios de administración",
          "sourceCategory": "Administración",
          "cents": 2010000,
          "period": "2026-10",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-10-contingency",
          "name": "Contingencias · respaldo DEMO",
          "cents": 675000,
          "period": "2026-10",
          "category": "Contingencias",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-10-reserve",
          "name": "Reserva · respaldo DEMO",
          "cents": 1380000,
          "period": "2026-10",
          "category": "Reserva",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-11-gasto-1",
          "name": "Limpieza y personal",
          "sourceCategory": "Personal",
          "cents": 6975000,
          "period": "2026-11",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-11-gasto-2",
          "name": "Agua y electricidad",
          "sourceCategory": "Servicios",
          "cents": 3945000,
          "period": "2026-11",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-11-gasto-3",
          "name": "Ascensor y mantenimiento",
          "sourceCategory": "Mantenimiento",
          "cents": 2722500,
          "period": "2026-11",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-11-gasto-4",
          "name": "Seguro del edificio",
          "sourceCategory": "Seguros",
          "cents": 1620000,
          "period": "2026-11",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-11-gasto-5",
          "name": "Honorarios de administración",
          "sourceCategory": "Administración",
          "cents": 2010000,
          "period": "2026-11",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-11-contingency",
          "name": "Contingencias · respaldo DEMO",
          "cents": 675000,
          "period": "2026-11",
          "category": "Contingencias",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-11-reserve",
          "name": "Reserva · respaldo DEMO",
          "cents": 1380000,
          "period": "2026-11",
          "category": "Reserva",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-12-gasto-1",
          "name": "Limpieza y personal",
          "sourceCategory": "Personal",
          "cents": 6975000,
          "period": "2026-12",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-12-gasto-2",
          "name": "Agua y electricidad",
          "sourceCategory": "Servicios",
          "cents": 3945000,
          "period": "2026-12",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-12-gasto-3",
          "name": "Ascensor y mantenimiento",
          "sourceCategory": "Mantenimiento",
          "cents": 2722500,
          "period": "2026-12",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-12-gasto-4",
          "name": "Seguro del edificio",
          "sourceCategory": "Seguros",
          "cents": 1620000,
          "period": "2026-12",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-12-gasto-5",
          "name": "Honorarios de administración",
          "sourceCategory": "Administración",
          "cents": 2010000,
          "period": "2026-12",
          "category": "Gastos",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-12-contingency",
          "name": "Contingencias · respaldo DEMO",
          "cents": 675000,
          "period": "2026-12",
          "category": "Contingencias",
          "recurring": false
        },
        {
          "id": "demo-edificio-2-2026-12-reserve",
          "name": "Reserva · respaldo DEMO",
          "cents": 1380000,
          "period": "2026-12",
          "category": "Reserva",
          "recurring": false
        }
      ],
      "payments": [
        {
          "id": "demo-edificio-2-2026-06-pago-1",
          "unitId": "demo-edificio-2-unidad-1",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-2",
          "unitId": "demo-edificio-2-unidad-2",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-3",
          "unitId": "demo-edificio-2-unidad-3",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-4",
          "unitId": "demo-edificio-2-unidad-5",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-5",
          "unitId": "demo-edificio-2-unidad-6",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-6",
          "unitId": "demo-edificio-2-unidad-8",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-7",
          "unitId": "demo-edificio-2-unidad-9",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-8",
          "unitId": "demo-edificio-2-unidad-10",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-9",
          "unitId": "demo-edificio-2-unidad-11",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 343381,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-10",
          "unitId": "demo-edificio-2-unidad-12",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-11",
          "unitId": "demo-edificio-2-unidad-13",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-12",
          "unitId": "demo-edificio-2-unidad-14",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-13",
          "unitId": "demo-edificio-2-unidad-15",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-14",
          "unitId": "demo-edificio-2-unidad-16",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-15",
          "unitId": "demo-edificio-2-unidad-17",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-16",
          "unitId": "demo-edificio-2-unidad-18",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-17",
          "unitId": "demo-edificio-2-unidad-19",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-18",
          "unitId": "demo-edificio-2-unidad-20",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-19",
          "unitId": "demo-edificio-2-unidad-21",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-20",
          "unitId": "demo-edificio-2-unidad-22",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-21",
          "unitId": "demo-edificio-2-unidad-23",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-22",
          "unitId": "demo-edificio-2-unidad-24",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-23",
          "unitId": "demo-edificio-2-unidad-25",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-24",
          "unitId": "demo-edificio-2-unidad-26",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-25",
          "unitId": "demo-edificio-2-unidad-27",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-26",
          "unitId": "demo-edificio-2-unidad-28",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-27",
          "unitId": "demo-edificio-2-unidad-29",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-06-pago-28",
          "unitId": "demo-edificio-2-unidad-30",
          "period": "2026-06",
          "date": "2026-06-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-1",
          "unitId": "demo-edificio-2-unidad-1",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-2",
          "unitId": "demo-edificio-2-unidad-2",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-3",
          "unitId": "demo-edificio-2-unidad-3",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-4",
          "unitId": "demo-edificio-2-unidad-4",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-5",
          "unitId": "demo-edificio-2-unidad-5",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-6",
          "unitId": "demo-edificio-2-unidad-6",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-7",
          "unitId": "demo-edificio-2-unidad-8",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-8",
          "unitId": "demo-edificio-2-unidad-9",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-9",
          "unitId": "demo-edificio-2-unidad-10",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-10",
          "unitId": "demo-edificio-2-unidad-11",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 343381,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-11",
          "unitId": "demo-edificio-2-unidad-12",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-12",
          "unitId": "demo-edificio-2-unidad-13",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-13",
          "unitId": "demo-edificio-2-unidad-14",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-14",
          "unitId": "demo-edificio-2-unidad-15",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-15",
          "unitId": "demo-edificio-2-unidad-16",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-16",
          "unitId": "demo-edificio-2-unidad-17",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-17",
          "unitId": "demo-edificio-2-unidad-18",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-18",
          "unitId": "demo-edificio-2-unidad-19",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-19",
          "unitId": "demo-edificio-2-unidad-20",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-20",
          "unitId": "demo-edificio-2-unidad-21",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-21",
          "unitId": "demo-edificio-2-unidad-22",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-22",
          "unitId": "demo-edificio-2-unidad-23",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-23",
          "unitId": "demo-edificio-2-unidad-24",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-24",
          "unitId": "demo-edificio-2-unidad-25",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-25",
          "unitId": "demo-edificio-2-unidad-26",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-26",
          "unitId": "demo-edificio-2-unidad-27",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-27",
          "unitId": "demo-edificio-2-unidad-28",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-28",
          "unitId": "demo-edificio-2-unidad-29",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-07-pago-29",
          "unitId": "demo-edificio-2-unidad-30",
          "period": "2026-07",
          "date": "2026-07-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-1",
          "unitId": "demo-edificio-2-unidad-1",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-2",
          "unitId": "demo-edificio-2-unidad-2",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-3",
          "unitId": "demo-edificio-2-unidad-3",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-4",
          "unitId": "demo-edificio-2-unidad-5",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-5",
          "unitId": "demo-edificio-2-unidad-6",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-6",
          "unitId": "demo-edificio-2-unidad-8",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-7",
          "unitId": "demo-edificio-2-unidad-9",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-8",
          "unitId": "demo-edificio-2-unidad-10",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-9",
          "unitId": "demo-edificio-2-unidad-11",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 343381,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-10",
          "unitId": "demo-edificio-2-unidad-12",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-11",
          "unitId": "demo-edificio-2-unidad-13",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-12",
          "unitId": "demo-edificio-2-unidad-14",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-13",
          "unitId": "demo-edificio-2-unidad-15",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-14",
          "unitId": "demo-edificio-2-unidad-16",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-15",
          "unitId": "demo-edificio-2-unidad-17",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-16",
          "unitId": "demo-edificio-2-unidad-18",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-17",
          "unitId": "demo-edificio-2-unidad-19",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-18",
          "unitId": "demo-edificio-2-unidad-20",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-19",
          "unitId": "demo-edificio-2-unidad-21",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-20",
          "unitId": "demo-edificio-2-unidad-22",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-21",
          "unitId": "demo-edificio-2-unidad-23",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-22",
          "unitId": "demo-edificio-2-unidad-24",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-23",
          "unitId": "demo-edificio-2-unidad-25",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-24",
          "unitId": "demo-edificio-2-unidad-26",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-25",
          "unitId": "demo-edificio-2-unidad-27",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-26",
          "unitId": "demo-edificio-2-unidad-28",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-27",
          "unitId": "demo-edificio-2-unidad-29",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-08-pago-28",
          "unitId": "demo-edificio-2-unidad-30",
          "period": "2026-08",
          "date": "2026-08-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-1",
          "unitId": "demo-edificio-2-unidad-1",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-2",
          "unitId": "demo-edificio-2-unidad-2",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-3",
          "unitId": "demo-edificio-2-unidad-3",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-4",
          "unitId": "demo-edificio-2-unidad-4",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-5",
          "unitId": "demo-edificio-2-unidad-5",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-6",
          "unitId": "demo-edificio-2-unidad-6",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-7",
          "unitId": "demo-edificio-2-unidad-8",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-8",
          "unitId": "demo-edificio-2-unidad-9",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-9",
          "unitId": "demo-edificio-2-unidad-10",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-10",
          "unitId": "demo-edificio-2-unidad-11",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 343381,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-11",
          "unitId": "demo-edificio-2-unidad-12",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-12",
          "unitId": "demo-edificio-2-unidad-13",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-13",
          "unitId": "demo-edificio-2-unidad-14",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-14",
          "unitId": "demo-edificio-2-unidad-15",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-15",
          "unitId": "demo-edificio-2-unidad-16",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-16",
          "unitId": "demo-edificio-2-unidad-17",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-17",
          "unitId": "demo-edificio-2-unidad-18",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-18",
          "unitId": "demo-edificio-2-unidad-19",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-19",
          "unitId": "demo-edificio-2-unidad-20",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-20",
          "unitId": "demo-edificio-2-unidad-21",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-21",
          "unitId": "demo-edificio-2-unidad-22",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-22",
          "unitId": "demo-edificio-2-unidad-23",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-23",
          "unitId": "demo-edificio-2-unidad-24",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-24",
          "unitId": "demo-edificio-2-unidad-25",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-25",
          "unitId": "demo-edificio-2-unidad-26",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-26",
          "unitId": "demo-edificio-2-unidad-27",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-27",
          "unitId": "demo-edificio-2-unidad-28",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-28",
          "unitId": "demo-edificio-2-unidad-29",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-09-pago-29",
          "unitId": "demo-edificio-2-unidad-30",
          "period": "2026-09",
          "date": "2026-09-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-1",
          "unitId": "demo-edificio-2-unidad-1",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-2",
          "unitId": "demo-edificio-2-unidad-2",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-3",
          "unitId": "demo-edificio-2-unidad-3",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-4",
          "unitId": "demo-edificio-2-unidad-5",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-5",
          "unitId": "demo-edificio-2-unidad-6",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-6",
          "unitId": "demo-edificio-2-unidad-8",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-7",
          "unitId": "demo-edificio-2-unidad-9",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-8",
          "unitId": "demo-edificio-2-unidad-10",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-9",
          "unitId": "demo-edificio-2-unidad-11",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 343381,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-10",
          "unitId": "demo-edificio-2-unidad-12",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-11",
          "unitId": "demo-edificio-2-unidad-13",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-12",
          "unitId": "demo-edificio-2-unidad-14",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-13",
          "unitId": "demo-edificio-2-unidad-15",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-14",
          "unitId": "demo-edificio-2-unidad-16",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-15",
          "unitId": "demo-edificio-2-unidad-17",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-16",
          "unitId": "demo-edificio-2-unidad-18",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-17",
          "unitId": "demo-edificio-2-unidad-19",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-18",
          "unitId": "demo-edificio-2-unidad-20",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-19",
          "unitId": "demo-edificio-2-unidad-21",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-20",
          "unitId": "demo-edificio-2-unidad-22",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-21",
          "unitId": "demo-edificio-2-unidad-23",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-22",
          "unitId": "demo-edificio-2-unidad-24",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-23",
          "unitId": "demo-edificio-2-unidad-25",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-24",
          "unitId": "demo-edificio-2-unidad-26",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-25",
          "unitId": "demo-edificio-2-unidad-27",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-26",
          "unitId": "demo-edificio-2-unidad-28",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-27",
          "unitId": "demo-edificio-2-unidad-29",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-10-pago-28",
          "unitId": "demo-edificio-2-unidad-30",
          "period": "2026-10",
          "date": "2026-10-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-1",
          "unitId": "demo-edificio-2-unidad-1",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-2",
          "unitId": "demo-edificio-2-unidad-2",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-3",
          "unitId": "demo-edificio-2-unidad-3",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-4",
          "unitId": "demo-edificio-2-unidad-4",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-5",
          "unitId": "demo-edificio-2-unidad-5",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-6",
          "unitId": "demo-edificio-2-unidad-6",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-7",
          "unitId": "demo-edificio-2-unidad-8",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-8",
          "unitId": "demo-edificio-2-unidad-9",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-9",
          "unitId": "demo-edificio-2-unidad-10",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-10",
          "unitId": "demo-edificio-2-unidad-11",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 343381,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-11",
          "unitId": "demo-edificio-2-unidad-12",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-12",
          "unitId": "demo-edificio-2-unidad-13",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-13",
          "unitId": "demo-edificio-2-unidad-14",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-14",
          "unitId": "demo-edificio-2-unidad-15",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-15",
          "unitId": "demo-edificio-2-unidad-16",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-16",
          "unitId": "demo-edificio-2-unidad-17",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-17",
          "unitId": "demo-edificio-2-unidad-18",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-18",
          "unitId": "demo-edificio-2-unidad-19",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-19",
          "unitId": "demo-edificio-2-unidad-20",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-20",
          "unitId": "demo-edificio-2-unidad-21",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-21",
          "unitId": "demo-edificio-2-unidad-22",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-22",
          "unitId": "demo-edificio-2-unidad-23",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-23",
          "unitId": "demo-edificio-2-unidad-24",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-24",
          "unitId": "demo-edificio-2-unidad-25",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-25",
          "unitId": "demo-edificio-2-unidad-26",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-26",
          "unitId": "demo-edificio-2-unidad-27",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-27",
          "unitId": "demo-edificio-2-unidad-28",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-28",
          "unitId": "demo-edificio-2-unidad-29",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-11-pago-29",
          "unitId": "demo-edificio-2-unidad-30",
          "period": "2026-11",
          "date": "2026-11-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-12-pago-1",
          "unitId": "demo-edificio-2-unidad-1",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-12-pago-2",
          "unitId": "demo-edificio-2-unidad-2",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-12-pago-3",
          "unitId": "demo-edificio-2-unidad-3",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-12-pago-4",
          "unitId": "demo-edificio-2-unidad-6",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-12-pago-5",
          "unitId": "demo-edificio-2-unidad-8",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 760228,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-12-pago-6",
          "unitId": "demo-edificio-2-unidad-9",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 528298,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-12-pago-7",
          "unitId": "demo-edificio-2-unidad-11",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 343381,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-12-pago-8",
          "unitId": "demo-edificio-2-unidad-12",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-12-pago-9",
          "unitId": "demo-edificio-2-unidad-13",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-12-pago-10",
          "unitId": "demo-edificio-2-unidad-14",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-12-pago-11",
          "unitId": "demo-edificio-2-unidad-16",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-12-pago-12",
          "unitId": "demo-edificio-2-unidad-17",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-12-pago-13",
          "unitId": "demo-edificio-2-unidad-18",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 760209,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-12-pago-14",
          "unitId": "demo-edificio-2-unidad-19",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 528279,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-12-pago-15",
          "unitId": "demo-edificio-2-unidad-21",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-12-pago-16",
          "unitId": "demo-edificio-2-unidad-22",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-12-pago-17",
          "unitId": "demo-edificio-2-unidad-23",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-12-pago-18",
          "unitId": "demo-edificio-2-unidad-24",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-12-pago-19",
          "unitId": "demo-edificio-2-unidad-26",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-12-pago-20",
          "unitId": "demo-edificio-2-unidad-27",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-12-pago-21",
          "unitId": "demo-edificio-2-unidad-28",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 760208,
          "reference": "Pago de ejemplo"
        },
        {
          "id": "demo-edificio-2-2026-12-pago-22",
          "unitId": "demo-edificio-2-unidad-29",
          "period": "2026-12",
          "date": "2026-12-15",
          "cents": 528278,
          "reference": "Pago de ejemplo"
        }
      ],
      "closings": {
        "2026-06": {
          "rows": [
            {
              "unitId": "demo-edificio-2-unidad-1",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-2",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-3",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-4",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-5",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-6",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-7",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-8",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-9",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-10",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-11",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-12",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-13",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-14",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-15",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-16",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-17",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-18",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-19",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-20",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-21",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-22",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-23",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-24",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-25",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-26",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-27",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-28",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-29",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-30",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            }
          ],
          "date": null,
          "imported": true,
          "totals": {
            "expenses": 17272500,
            "contingency": 675000,
            "reserve": 1380000,
            "total": 19327500
          }
        },
        "2026-07": {
          "rows": [
            {
              "unitId": "demo-edificio-2-unidad-1",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-2",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-3",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-4",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-5",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-6",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-7",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-8",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-9",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-10",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-11",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-12",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-13",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-14",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-15",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-16",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-17",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-18",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-19",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-20",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-21",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-22",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-23",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-24",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-25",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-26",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-27",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-28",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-29",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-30",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            }
          ],
          "date": null,
          "imported": true,
          "totals": {
            "expenses": 17272500,
            "contingency": 675000,
            "reserve": 1380000,
            "total": 19327500
          }
        },
        "2026-08": {
          "rows": [
            {
              "unitId": "demo-edificio-2-unidad-1",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-2",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-3",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-4",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-5",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-6",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-7",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-8",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-9",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-10",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-11",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-12",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-13",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-14",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-15",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-16",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-17",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-18",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-19",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-20",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-21",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-22",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-23",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-24",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-25",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-26",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-27",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-28",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-29",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-30",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            }
          ],
          "date": null,
          "imported": true,
          "totals": {
            "expenses": 17272500,
            "contingency": 675000,
            "reserve": 1380000,
            "total": 19327500
          }
        },
        "2026-09": {
          "rows": [
            {
              "unitId": "demo-edificio-2-unidad-1",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-2",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-3",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-4",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-5",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-6",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-7",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-8",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-9",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-10",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-11",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-12",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-13",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-14",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-15",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-16",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-17",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-18",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-19",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-20",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-21",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-22",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-23",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-24",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-25",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-26",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-27",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-28",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-29",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-30",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            }
          ],
          "date": null,
          "imported": true,
          "totals": {
            "expenses": 17272500,
            "contingency": 675000,
            "reserve": 1380000,
            "total": 19327500
          }
        },
        "2026-10": {
          "rows": [
            {
              "unitId": "demo-edificio-2-unidad-1",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-2",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-3",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-4",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-5",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-6",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-7",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-8",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-9",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-10",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-11",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-12",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-13",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-14",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-15",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-16",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-17",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-18",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-19",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-20",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-21",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-22",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-23",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-24",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-25",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-26",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-27",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-28",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-29",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-30",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            }
          ],
          "date": null,
          "imported": true,
          "totals": {
            "expenses": 17272500,
            "contingency": 675000,
            "reserve": 1380000,
            "total": 19327500
          }
        },
        "2026-11": {
          "rows": [
            {
              "unitId": "demo-edificio-2-unidad-1",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-2",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-3",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-4",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-5",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-6",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-7",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-8",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-9",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-10",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-11",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-12",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-13",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-14",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-15",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-16",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-17",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-18",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-19",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-20",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-21",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-22",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-23",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-24",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-25",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-26",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-27",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-28",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-29",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-30",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            }
          ],
          "date": null,
          "imported": true,
          "totals": {
            "expenses": 17272500,
            "contingency": 675000,
            "reserve": 1380000,
            "total": 19327500
          }
        },
        "2026-12": {
          "rows": [
            {
              "unitId": "demo-edificio-2-unidad-1",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-2",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-3",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-4",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-5",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-6",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-7",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-8",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-9",
              "cents": 528298,
              "expense": 472127,
              "contingency": 18450,
              "reserve": 37721
            },
            {
              "unitId": "demo-edificio-2-unidad-10",
              "cents": 760228,
              "expense": 679397,
              "contingency": 26550,
              "reserve": 54281
            },
            {
              "unitId": "demo-edificio-2-unidad-11",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-12",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-13",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-14",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-15",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-16",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-17",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-18",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-19",
              "cents": 528279,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37720
            },
            {
              "unitId": "demo-edificio-2-unidad-20",
              "cents": 760209,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54280
            },
            {
              "unitId": "demo-edificio-2-unidad-21",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-22",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-23",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-24",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-25",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-26",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-27",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-28",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            },
            {
              "unitId": "demo-edificio-2-unidad-29",
              "cents": 528278,
              "expense": 472109,
              "contingency": 18450,
              "reserve": 37719
            },
            {
              "unitId": "demo-edificio-2-unidad-30",
              "cents": 760208,
              "expense": 679379,
              "contingency": 26550,
              "reserve": 54279
            }
          ],
          "date": null,
          "imported": true,
          "totals": {
            "expenses": 17272500,
            "contingency": 675000,
            "reserve": 1380000,
            "total": 19327500
          }
        }
      },
      "budgets": {},
      "movements": [],
      "excluded": [],
      "tasks": [],
      "sourceSettings": {
        "window": 12,
        "delay": 2,
        "minimum": 3
      },
      "importedDemo": true,
      "currencyBasis": {
        "currency": "UYU",
        "divisor": 100,
        "status": "supuesto",
        "evidence": "Mismo caso DEMO y esquema de importes que Los Tilos; UYU es un supuesto común, sin verificación visual independiente."
      }
    }
  ],
  "currencyEvidenceVersion": 1
};

return {VERIFIED_DEMO};
})();
__modules["accounting.js"]=(()=>{
function cents(value){const n=Number(value);if(!Number.isFinite(n)||n<0||n>1e10)throw Error('Importe inválido');return Math.round((n+Number.EPSILON)*100)}
function shares(weight){const n=Math.round(weight*1000);if(!Number.isFinite(weight)||weight<=0||weight>1000||Math.abs(weight*1000-n)>0.000001)throw Error('Milésimas inválidas: máximo tres decimales');return n}
function allocate(total,units){if(!Number.isSafeInteger(total)||total<0)throw Error('Total inválido');const weights=units.map(u=>shares(u.weight));if(!units.length||weights.reduce((s,w)=>s+w,0)!==1000000)throw Error('Las milésimas deben sumar 1000');const rows=units.map((u,i)=>{const product=BigInt(total)*BigInt(weights[i]);return {unitId:u.id,cents:Number(product/1000000n),rest:Number(product%1000000n),i}});let left=total-rows.reduce((s,r)=>s+r.cents,0);[...rows].sort((a,b)=>b.rest-a.rest||a.i-b.i).forEach(r=>{if(left-->0)r.cents++});return rows.map(({unitId,cents})=>({unitId,cents}));}
function expensesFor(b,p){return b.expenses.filter(e=>e.period===p||(e.recurring&&e.period<=p&&(!e.end||p<=e.end)))}
function calculate(b,p){return allocate(expensesFor(b,p).reduce((s,e)=>s+e.cents,0),b.units)}
function balance(b,id,p){return Object.entries(b.closings).filter(([k])=>!p||k<=p).reduce((s,[,c])=>s+(c.rows.find(r=>r.unitId===id)?.cents||0),0)-b.payments.filter(x=>x.unitId===id&&(!p||x.period<=p)).reduce((s,x)=>s+x.cents,0)}
function close(b,p){if(b.closings[p])throw Error('El período ya está cerrado');b.closings[p]={rows:calculate(b,p),date:new Date().toISOString()};return b.closings[p]}
function months(p,n=12){const [y,m]=p.split('-').map(Number);return Array.from({length:n},(_,i)=>{const d=new Date(Date.UTC(y,m-1+i));return d.toISOString().slice(0,7)})}
function importMovements(b,rows){let added=0,duplicates=0,excluded=0;for(const r of rows){if(b.excluded.includes(r.period)){excluded++;continue}const key=JSON.stringify([r.date,r.reference,r.cents]);if(b.movements.some(x=>JSON.stringify([x.date,x.reference,x.cents])===key)){duplicates++;continue}b.movements.push({...r,id:crypto.randomUUID(),paymentId:''});added++}return {added,duplicates,excluded}}

return {cents,shares,allocate,expensesFor,calculate,balance,close,months,importMovements};
})();
__modules["model.js"]=(()=>{
const {VERIFIED_DEMO}=__modules["demo-data.js"];
const {shares}=__modules["accounting.js"];
const KEY='consorcios-ph-hackathon-v2';
const id=()=>{if(globalThis.crypto?.randomUUID)return globalThis.crypto.randomUUID();const bytes=new Uint8Array(16);if(globalThis.crypto?.getRandomValues)globalThis.crypto.getRandomValues(bytes);else throw Error('Este navegador no ofrece generación local de identificadores');return Array.from(bytes,n=>n.toString(16).padStart(2,'0')).join('')};
function building(name,adminId){return {id:id(),name,adminId,currency:'UYU',opening:0,units:[],expenses:[],payments:[],closings:{},budgets:{},movements:[],excluded:[],tasks:[]}}
function demo(){return structuredClone(VERIFIED_DEMO)}
const validPeriod=x=>typeof x==='string'&&/^\d{4}-(0[1-9]|1[0-2])$/.test(x);
function validDate(x){if(typeof x!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(x))return false;const d=new Date(x+'T00:00:00Z');return !isNaN(d)&&d.toISOString().slice(0,10)===x}
function validate(s){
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
function storage(){try{return globalThis.localStorage}catch{throw Error('El navegador bloqueó el almacenamiento. Use respaldo JSON para conservar datos.')}}
function save(s,target=storage()){validate(s);target.setItem(KEY,JSON.stringify(s))}
function upgradeCurrency(s){
 if(s?.currencyEvidenceVersion!==undefined)return s;
 let upgraded=false;for(const b of s?.buildings||[]){const base=VERIFIED_DEMO.buildings.find(v=>v.id===b.id&&v.name===b.name);if(base&&b.importedDemo===true){if(b.currency==='PENDIENTE')b.currency='UYU';b.currencyBasis=structuredClone(base.currencyBasis);upgraded=true}}
 if(upgraded)s.currencyEvidenceVersion=1;return s;
}
function load(target=storage()){const raw=target.getItem(KEY);return raw?validate(upgradeCurrency(JSON.parse(raw))):demo()}
function csv(rows){return rows.map(r=>r.map(x=>'"'+String(x??'').replaceAll('"','""')+'"').join(',')).join('\r\n')}
function parseCSV(text){const rows=[];let row=[],cell='',quoted=false;for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){cell+='"';i++}else quoted=!quoted}else if(c===','&&!quoted){row.push(cell);cell=''}else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);if(row.some(Boolean))rows.push(row);row=[];cell=''}else cell+=c}if(quoted)throw Error('CSV con comillas sin cerrar');row.push(cell);if(row.some(Boolean))rows.push(row);return rows}

return {KEY,id,building,demo,validPeriod,validDate,validate,storage,save,upgradeCurrency,load,csv,parseCSV};
})();
__modules["app.js"]=(()=>{
const {demo,building,id,load,save,validate,upgradeCurrency,csv,parseCSV}=__modules["model.js"];
const {cents,shares,expensesFor,calculate,balance,close,months,importMovements}=__modules["accounting.js"];
let state;try{state=load()}catch(e){document.querySelector('#notice').textContent=e.message+' · Se muestra DEMO sin reemplazar el almacenamiento dañado.';state=demo()}
let adminId=state.admins[0].id,buildingId=state.buildings.find(b=>b.adminId===adminId)?.id,page='Resumen';
const pages=['Resumen','Unidades','Gastos y fondos','Liquidación','Presupuesto y caja','Proyección','Cobranzas','Conciliación bancaria','Asambleas y tareas','Configuración'];
const $=s=>document.querySelector(s),esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),b=()=>state.buildings.find(x=>x.id===buildingId),p=()=>$('#period').value;
const pending=()=>b().currency==='PENDIENTE';
const amountOut=n=>pending()?n:n/100;
const amountIn=n=>{if(pending()){const value=Number(n);if(!Number.isSafeInteger(value)||value<0||value>1e12)throw Error('Use enteros de la fuente hasta confirmar moneda y escala');return value}return cents(n)};
const money=n=>n===null?'Sin dato':pending()?new Intl.NumberFormat('es-UY').format(n)+' u. fuente':new Intl.NumberFormat('es-UY',{style:'currency',currency:b().currency}).format(n/100),sum=a=>a.reduce((s,x)=>s+x.cents,0);
const table=(headers,rows)=>`<div class="scroll"><table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.length?rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join(''):`<tr><td colspan="${headers.length}">Sin registros</td></tr>`}</tbody></table></div>`;
const panel=(title,html)=>`<div class="panel"><h3>${title}</h3>${html}</div>`,input=(name,title,type='text',value='',extra='')=>`<label>${title}${name==='amount'&&pending()?' (u. fuente enteras)':''}<input name="${name}" type="${type}" value="${esc(value)}" ${name==='amount'&&pending()?extra.replace('step="0.01"','step="1"').replace('min="0.01"','min="1"'):extra} ${name==='opening'?'':'required'}></label>`,select=(name,title,items)=>`<label>${title}<select name="${name}">${items.map(([v,t])=>`<option value="${esc(v)}">${esc(t)}</option>`).join('')}</select></label>`,btn=(text,action,arg='',cls='')=>`<button class="${cls}" data-action="${action}" data-id="${esc(arg)}">${text}</button>`,form=(action,fields,label='Guardar')=>`<form data-form="${action}">${fields}<button class="primary">${label}</button></form>`;
function download(name,text,type='application/json'){const u=URL.createObjectURL(new Blob([text],{type}));const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
function commit(fn){const snapshot=structuredClone(state),oldAdmin=adminId,oldBuilding=buildingId;try{fn();save(state);$('#notice').textContent='Guardado localmente.';render()}catch(e){state=snapshot;adminId=oldAdmin;buildingId=oldBuilding;$('#notice').textContent=e.message}}
function selectors(){$('#admin').innerHTML=state.admins.map(a=>`<option value="${a.id}">${esc(a.name)}</option>`).join('');$('#admin').value=adminId;$('#building').innerHTML=state.buildings.filter(x=>x.adminId===adminId).map(x=>`<option value="${x.id}">${esc(x.name)}</option>`).join('');$('#building').value=buildingId}
function preview(x,period){try{return calculate(x,period)}catch{return []}}
function render(){selectors();$('#title').textContent=page;$('#nav').innerHTML=pages.map((x,i)=>`<button data-page="${x}" class="${x===page?'active':''}">${String(i+1).padStart(2,'0')}　${x}</button>`).join('');const x=b(),period=p();if(!x)return;document.querySelector('.banner').textContent='DEMO · Información ficticia · Guardado únicamente en este navegador'+(pending()?' · Moneda y escala sin confirmar: se muestran enteros fuente.':x.currency==='UYU'&&x.currencyBasis?.status==='supuesto'?' · UYU y centavos: supuesto común del caso DEMO para Río Sur.':x.currency==='UYU'&&x.currencyBasis?.status==='confirmado'?' · UYU y centavos confirmados para Los Tilos.':'');const exp=expensesFor(x,period),closing=x.closings[period],payments=x.payments.filter(z=>z.period===period),total=sum(exp),weights=x.units.reduce((s,u)=>s+shares(u.weight),0)/1000;let html='';
if(page==='Resumen'){html=`<div class="cards">${[['Gastos del mes',sum(exp.filter(e=>e.category==='Gastos'))],['Total liquidado',closing?sum(closing.rows):0],['Cobrado del período',sum(payments)],['Cartera pendiente histórica',x.units.reduce((s,u)=>s+Math.max(0,balance(x,u.id)),0)]].map(([t,n])=>`<div class="card"><span>${t}</span><strong>${money(n)}</strong></div>`).join('')}</div><div class="grid">${panel('Composición del período',['Gastos','Contingencias','Reserva'].map(c=>{const n=sum(exp.filter(e=>e.category===c));return `<div>${c} <b style="float:right">${money(n)}</b><div class="bar"><div style="width:${total?n/total*100:0}%"></div></div></div>`}).join(''))}${panel('Control de administración',`<p>${x.units.length} unidades · <b>${weights}/1000 milésimas</b></p><p>Liquidación: <span class="pill">${closing?'Cerrada':'Borrador'}</span></p><p>Provisión del mes: ${money(total)}</p><p>Saldo inicial sin historial: ${money(x.opening)} (caja; no inferido)</p>`)}</div>${panel('Mayores saldos por unidad',table(['Unidad','Milésimas','Provisión mensual','Saldo histórico'],[...x.units].sort((a,b)=>balance(x,b.id)-balance(x,a.id)).map(u=>[esc(u.name),u.weight,money((closing?.rows||preview(x,period)).find(r=>r.unitId===u.id)?.cents??0),money(balance(x,u.id))])))}<p>Los saldos provienen de liquidaciones cerradas y pagos. La provisión es informativa hasta cerrar.</p>`}
if(page==='Unidades')html=panel('Unidades y participación',`<p>Suma: <b>${weights}/1000</b>. ${weights===1000?'Distribución válida.':'Complete 1000 antes de liquidar.'} Las unidades quedan protegidas al existir cierres o pagos.</p>${table(['Unidad','Titular DEMO','Milésimas',''],x.units.map(u=>[esc(u.name),esc(u.owner),u.weight,btn('Editar','editUnit',u.id)+btn('Eliminar','deleteUnit',u.id,'danger')]))}${form('unit',input('name','Unidad')+input('owner','Titular')+input('weight','Milésimas','number','', 'min="0.001" max="1000" step="0.001"'),'Agregar unidad')}`);
if(page==='Gastos y fondos')html=panel('Gastos y fondos separados',table(['Concepto','Inicio / período','Categoría','Importe','Recurrencia',''],x.expenses.map(e=>[esc(e.name),e.period,e.category,money(e.cents),e.recurring?'Mensual':'Único',btn('Eliminar','deleteExpense',e.id,'danger')]))+form('expense',input('name','Concepto')+input('amount','Importe','number','','min="0.01" step="0.01"')+input('period','Inicio / período','month',period)+select('category','Destino',[['Gastos','Gastos'],['Contingencias','Contingencias'],['Reserva','Reserva']])+select('recurring','Recurrencia',[['false','Único'],['true','Mensual']]))+'<p>Reserva y contingencias se registran por separado y se distribuyen en la liquidación. No se mezclan con el gasto operativo en los informes.</p>');
if(page==='Liquidación'){let rows;try{rows=closing?.rows||calculate(x,period)}catch(e){rows=[];html=`<p>${esc(e.message)}</p>`}html+=panel(`Liquidación ${period} · ${closing?'CERRADA':'BORRADOR'}`,table(['Unidad','Cuota exacta'],rows.map(r=>[esc(x.units.find(u=>u.id===r.unitId)?.name),money(r.cents)]))+`<p>Total distribuido: ${money(sum(rows))}. Los pagos se imputan al período seleccionado.</p>`+(closing?`<p>Cierre: ${closing.date?esc(closing.date):'No informada en el respaldo'}${closing.imported?' · Cuotas importadas conservadas, sin recálculo':''}. Para corregir, restaure un respaldo anterior conservado; no se reabren cierres.</p>`:btn('Revisar y cerrar período','close','','primary')))}
if(page==='Cobranzas')html=panel('Registrar pago DEMO',form('payment',select('unitId','Unidad',x.units.map(u=>[u.id,u.name]))+input('amount','Importe','number','','min="0.01" step="0.01"')+input('date','Fecha','date',new Date().toISOString().slice(0,10)))+table(['Unidad','Período','Fecha','Pago',''],x.payments.map(z=>[esc(x.units.find(u=>u.id===z.unitId)?.name),z.period,z.date,money(z.cents),btn('Anular','deletePayment',z.id,'danger')]))+table(['Unidad','Saldo hasta período','Saldo histórico'],x.units.map(u=>[esc(u.name),money(balance(x,u.id,period)),money(balance(x,u.id))])));
if(page==='Presupuesto y caja'){const reserve=sum(exp.filter(e=>e.category==='Reserva'));html=panel('Presupuesto mensual',form('budget',input('amount','Presupuesto','number',amountOut(x.budgets[period]||0),'min="0" step="0.01"'))+`<p>Presupuesto: ${Object.hasOwn(x.budgets,period)?money(x.budgets[period]):'Sin dato'} · Provisión: ${money(total)} · Diferencia: ${money((x.budgets[period]||0)-total)}</p>`)+panel('Flujo mensual de caja',table(['Concepto','Importe'],[['Saldo inicial configurado',money(x.opening)],['Cobros registrados del mes',money(sum(payments))],['Salidas previstas operativas y contingencias',money(total-reserve)],['Asignación prevista a reserva',money(reserve)],['Flujo neto previsto del mes',money(sum(payments)-total)],['Variación acumulada + caja inicial (si existe)',money((x.opening||0)+sum(x.payments.filter(z=>z.period<=period))-months('2000-01',Math.max(0,(Number(period.slice(0,4))-2000)*12+Number(period.slice(5)))).reduce((s,m)=>s+sum(expensesFor(x,m)),0))]]))+'<p>Si la caja inicial figura sin dato, el acumulado muestra solo la variación, no un saldo confirmado. Las salidas son previsiones de gastos, no egresos bancarios confirmados. La reserva es una asignación prevista; no representa una cuenta bancaria separada.</p>'}
if(page==='Proyección')html=panel('Proyección a 12 meses',table(['Mes','Operativo / contingencias','Reserva','Total previsto','Presupuesto'],months(period).map(m=>{const e=expensesFor(x,m),r=sum(e.filter(z=>z.category==='Reserva'));return [m,money(sum(e)-r),money(r),money(sum(e)),Object.hasOwn(x.budgets,m)?money(x.budgets[m]):'Sin dato']})))+'<p>Escenario sin inflación: repite gastos recurrentes desde su inicio. No supone cobros futuros.</p>';
if(page==='Conciliación bancaria')html=panel('Movimientos · conciliación manual',`<p>Importe créditos positivos en CSV: date,reference,amount. No se conecta con bancos. El vínculo requiere igual importe, un único pago y el mismo período.</p><div class="actions">${btn('Importar movimientos CSV','importBank')}${btn('Descargar plantilla CSV','bankTemplate')}${btn(x.excluded.includes(period)?'Permitir período':'Excluir período de importación','exclude')}</div><p>Períodos excluidos: ${esc(x.excluded.join(', ')||'ninguno')}</p>${form('movement',input('date','Fecha','date',period+'-01')+input('reference','Referencia')+input('amount','Crédito','number','','min="0.01" step="0.01"'))}${table(['Fecha','Referencia','Crédito','Estado',''],x.movements.map(m=>[m.date,esc(m.reference),money(m.cents),m.paymentId?'Conciliado':'Pendiente',m.paymentId?btn('Desvincular','unlink',m.id):btn('Vincular pago','link',m.id)]))}`);
if(page==='Asambleas y tareas')html=panel('Agenda del edificio',form('task',select('kind','Tipo',[['Tarea','Tarea'],['Asamblea','Asamblea']])+input('name','Asunto')+input('owner','Responsable')+input('due','Vencimiento','date',period+'-01'))+table(['Tipo','Asunto','Responsable','Vencimiento','Estado',''],x.tasks.map(t=>[t.kind,esc(t.name),esc(t.owner),t.due,t.status,btn('Cambiar estado','taskStatus',t.id)+btn('Eliminar','deleteTask',t.id)])));
if(page==='Configuración')html=panel('Administraciones y edificios',form('admin',input('name','Nueva administración'))+form('building',input('name','Nuevo edificio en esta administración'))+form('settings',select('currency','Moneda',[[x.currency,x.currency==='PENDIENTE'?'Sin confirmar':x.currency],...['UYU','USD','PENDIENTE'].filter(c=>c!==x.currency).map(c=>[c,c==='PENDIENTE'?'Sin confirmar':c])])+input('opening','Caja inicial sin historial (vacío = sin dato)','number',x.opening===null?'':amountOut(x.opening),'min="0" step="0.01"'))+'<p>Si elige UYU o USD, declara que los enteros almacenados son centavos de esa moneda. No hay conversión de valores. Use edificios separados para llevar monedas distintas.</p>')+panel('Respaldo y portabilidad',`<p>JSON incluye todas las administraciones y edificios. Restaurar reemplaza todos los datos tras validación y confirmación. Exporte antes de borrar datos del navegador.</p><div class="actions">${btn('Respaldar JSON','backup','','primary')}${btn('Restaurar JSON','restore')}${btn('Exportar unidades CSV','unitsCSV')}${btn('Importar unidades CSV','importUnits')}${btn('Exportar gastos CSV','expensesCSV')}${btn('Importar gastos CSV','importExpenses')}${btn('Exportar pagos CSV','paymentsCSV')}</div><p>Unidades CSV: name,owner,weight. Gastos CSV: name,amount,period,category,recurring. Las importaciones agregan registros; requieren el formato indicado. JSON permite transportar toda la información.</p>`);
$('#view').innerHTML=html;}
$('#admin').onchange=e=>{adminId=e.target.value;buildingId=state.buildings.find(x=>x.adminId===adminId).id;render()};$('#building').onchange=e=>{buildingId=e.target.value;render()};$('#period').onchange=()=>{if(p())render()};$('#nav').onclick=e=>{const button=e.target.closest('button[data-page]');if(button){page=button.dataset.page;render()}};
function protectedUnits(){if(Object.keys(b().closings).length||b().payments.length)throw Error('Las unidades están protegidas porque existen cierres o pagos')}
async function fileText(){return new Promise(resolve=>{const el=document.createElement('input');el.type='file';el.accept='.json,.csv';el.onchange=async()=>resolve(await el.files[0].text());el.click()})}
document.addEventListener('submit',e=>{if(!e.target.dataset.form)return;e.preventDefault();const d=Object.fromEntries(new FormData(e.target));commit(()=>{const x=b();switch(e.target.dataset.form){case'unit':protectedUnits();if(x.units.some(u=>u.name===d.name))throw Error('Unidad duplicada');x.units.push({id:id(),name:d.name,owner:d.owner,weight:Number(d.weight)});break;case'expense':if(Object.keys(x.closings).some(m=>d.recurring==='true'?m>=d.period:m===d.period))throw Error('El gasto afecta un período cerrado');x.expenses.push({id:id(),name:d.name,cents:amountIn(d.amount),period:d.period,category:d.category,recurring:d.recurring==='true'});break;case'payment':if(!x.units.length)throw Error('Agregue unidades');x.payments.push({id:id(),unitId:d.unitId,cents:amountIn(d.amount),period:p(),date:d.date});break;case'budget':x.budgets[p()]=amountIn(d.amount);break;case'movement':importMovements(x,[{date:d.date,period:d.date.slice(0,7),reference:d.reference,cents:amountIn(d.amount)}]);break;case'task':x.tasks.push({...d,id:id(),status:'Pendiente'});break;case'admin':{const a={id:id(),name:d.name};state.admins.push(a);const z=building('Edificio nuevo · DEMO',a.id);state.buildings.push(z);adminId=a.id;buildingId=z.id;break}case'building':{const z=building(d.name,adminId);state.buildings.push(z);buildingId=z.id;break}case'settings':if(d.currency!==x.currency&&(x.expenses.length||x.payments.length||Object.keys(x.closings).length)&&!confirm('Esto declarará una moneda y escala: UYU/USD interpreta cada entero como un centavo; Sin confirmar muestra enteros fuente. No convierte valores. ¿Confirmar esta interpretación?'))return;x.currency=d.currency;x.opening=d.opening===''?null:(d.currency==='PENDIENTE'?Number(d.opening):cents(d.opening));break}})});
document.addEventListener('click',async e=>{const target=e.target.closest('[data-action]');if(!target)return;const a=target.dataset.action,k=target.dataset.id,x=b();try{
if(a==='backup')return download('consorcios-respaldo.json',JSON.stringify(state,null,2));
if(a==='bankTemplate')return download('movimientos-demo.csv',csv([['date','reference','amount'],[p()+'-01','Referencia DEMO','100.00']]),'text/csv');
if(a==='unitsCSV')return download('unidades.csv',csv([['name','owner','weight'],...x.units.map(u=>[u.name,u.owner,u.weight])]),'text/csv');
if(a==='expensesCSV')return download('gastos.csv',csv([['name','amount','period','category','recurring'],...x.expenses.map(z=>[z.name,amountOut(z.cents),z.period,z.category,z.recurring])]),'text/csv');
if(a==='paymentsCSV')return download('pagos.csv',csv([['unit','period','date','amount'],...x.payments.map(z=>[x.units.find(u=>u.id===z.unitId)?.name,z.period,z.date,amountOut(z.cents)])]),'text/csv');
if(a==='restore'){const candidate=validate(upgradeCurrency(JSON.parse(await fileText())));if(confirm('¿Reemplazar TODOS los datos locales con este respaldo validado?')){commit(()=>{state=candidate;adminId=state.admins[0].id;buildingId=state.buildings.find(z=>z.adminId===adminId).id})}return}
if(a.startsWith('import')){const rows=parseCSV(await fileText()),headers=rows.shift();const expected=a==='importBank'?['date','reference','amount']:a==='importUnits'?['name','owner','weight']:['name','amount','period','category','recurring'];if(JSON.stringify(headers)!==JSON.stringify(expected))throw Error('Encabezado CSV incorrecto: '+expected.join(','));let result;commit(()=>{if(a==='importUnits'){protectedUnits();for(const r of rows){if(r.length!==3||x.units.some(u=>u.name===r[0]))throw Error('Fila inválida o unidad duplicada');x.units.push({id:id(),name:r[0],owner:r[1],weight:Number(r[2])})}}else if(a==='importExpenses'){for(const r of rows){if(r.length!==5||!['true','false'].includes(r[4]))throw Error('Fila de gasto inválida');if(Object.keys(x.closings).some(m=>r[4]==='true'?m>=r[2]:m===r[2]))throw Error('Importación afecta cierre');x.expenses.push({id:id(),name:r[0],cents:amountIn(r[1]),period:r[2],category:r[3],recurring:r[4]==='true'})}}else{result=importMovements(x,rows.map(r=>{if(r.length!==3)throw Error('Fila inválida');return {date:r[0],period:r[0].slice(0,7),reference:r[1],cents:amountIn(r[2])}}))}});if(result)$('#notice').textContent=`Importados: ${result.added}; duplicados: ${result.duplicates}; excluidos: ${result.excluded}`;return}
commit(()=>{switch(a){case'close':if(confirm('¿Cerrar '+p()+'? Las cuotas quedarán fijas y no se podrá reabrir desde la aplicación.'))close(x,p());break;case'deleteUnit':protectedUnits();x.units=x.units.filter(u=>u.id!==k);break;case'editUnit':{protectedUnits();const u=x.units.find(z=>z.id===k),name=prompt('Unidad',u.name);if(name===null)return;const owner=prompt('Titular',u.owner);if(owner===null)return;const weight=prompt('Milésimas',u.weight);if(weight===null)return;if(x.units.some(z=>z.id!==k&&z.name===name))throw Error('Unidad duplicada');Object.assign(u,{name,owner,weight:Number(weight)});break}case'deleteExpense':{const z=x.expenses.find(z=>z.id===k);if(Object.keys(x.closings).some(m=>z.recurring?m>=z.period:m===z.period))throw Error('El gasto afecta un cierre existente');x.expenses=x.expenses.filter(z=>z.id!==k);break}case'deletePayment':if(x.movements.some(z=>z.paymentId===k))throw Error('Desvincule la conciliación primero');if(confirm('¿Anular pago? Cambiará el saldo de la unidad.'))x.payments=x.payments.filter(z=>z.id!==k);break;case'exclude':x.excluded=x.excluded.includes(p())?x.excluded.filter(z=>z!==p()):[...x.excluded,p()];break;case'unlink':x.movements.find(z=>z.id===k).paymentId='';break;case'link':{const m=x.movements.find(z=>z.id===k),options=x.payments.filter(z=>z.cents===m.cents&&z.period===m.period&&!x.movements.some(v=>v.paymentId===z.id));if(!options.length)throw Error('No hay pagos sin conciliar con igual importe y período');const choice=prompt(options.map((z,i)=>`${i+1}: ${x.units.find(u=>u.id===z.unitId)?.name} · ${z.date} · ${money(z.cents)}`).join('\n')+'\nNúmero de pago:');if(choice===null)return;const z=options[Number(choice)-1];if(!z)throw Error('Selección inválida');m.paymentId=z.id;break}case'taskStatus':{const z=x.tasks.find(z=>z.id===k);z.status=({'Pendiente':'En curso','En curso':'Completada','Completada':'Pendiente'})[z.status];break}case'deleteTask':x.tasks=x.tasks.filter(z=>z.id!==k);break}})
}catch(err){$('#notice').textContent=err.message}});
render();


return {};
})();
})();
