# Previsión de ventas
Vea en una sola pantalla las oportunidades, los pedidos y las facturas del paquete de ventas. Reúne lo que el personal de ventas mira cada día: las oportunidades en curso, los pedidos de este mes, las facturas sin cobrar y lo que hay que hacer a continuación.

Nota: Esta función se puede usar en Exment v8.0.0 o posterior. Al principio está desactivada. En "[Gestión de funciones](/es/feature)", ponga "Previsión de ventas" en "Usar".  
Nota: Funciona en un sitio que usa "Ventas (CRM / SFA)" (el paquete de ventas) en la gestión de funciones.

## Cómo abrirlo
Pulse [Previsión de ventas] en la pantalla de la lista de pedidos o de facturas (la URL es `/sales_board`). Las oportunidades se abren primero en kanban, así que ábralo desde la lista de pedidos o de facturas.

## La pantalla
![La pantalla de la previsión de ventas](../ja/img/sales_app/sales_app1.png)

| Panel | Contenido |
|---|---|
| Cantidades | Las oportunidades en curso (número e importe previsto), el total de los pedidos de este mes, el total de las facturas sin cobrar, las facturas vencidas (número e importe) |
| Etapas de las oportunidades | La cantidad y el importe previsto de cada etapa (consulta, propuesta, presupuesto) en barras, y las ganadas este mes |
| Oportunidades con próxima acción en 7 días | Por la "fecha de la próxima acción" más cercana. Las fechas pasadas se muestran en rojo |
| Facturas vencidas | Por la fecha de vencimiento del pago más antigua. También se muestran los días de retraso |
| Pedidos | Los totales mensuales de los últimos 6 meses (barras) |

- Los pedidos se suman sin los cancelados.
- Las facturas sin cobrar son las que tienen el estado "Emitida", "Enviada", "Cobrada en parte" o "Vencida".
- Solo se cuentan los datos que puede leer quien mira (según los permisos de cada tabla). No se muestran los paneles de las tablas que no puede leer.
