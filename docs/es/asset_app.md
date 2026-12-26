# Resumen de activos
Vea en una sola pantalla los activos y los préstamos del paquete de activos: el número y el estado de los activos, lo que está prestado y las devoluciones atrasadas, las garantías y los mantenimientos que vencen pronto, y la cantidad y el importe de compra por categoría.

Nota: Esta función se puede usar en Exment v8.0.0 o posterior. Al principio está desactivada. En "[Gestión de funciones](/es/feature)", ponga "Resumen de activos" en "Usar".  
Nota: Funciona en un sitio que tenga instalado el paquete de activos (plantilla).

## Cómo abrirlo
Pulse [Resumen de activos] en la pantalla de la lista de activos o de préstamos (la URL es `/asset_board`).

## La pantalla
![La pantalla del resumen de activos](../ja/img/asset_app/asset_app1.png)

| Panel | Contenido |
|---|---|
| Cantidades | Los activos (sin los dados de baja) y el total de su importe de compra, los prestados, las devoluciones atrasadas, y las garantías y mantenimientos que vencen en 60 días |
| Estados de los activos | La cantidad en uso, en almacén, prestados y en reparación |
| Garantías y mantenimiento | Los activos cuyo "Fin de garantía" o "Próximo mantenimiento" cae en los próximos 60 días, y los que ya pasaron. Los más cercanos primero; las fechas pasadas se muestran en rojo |
| Préstamos pasada la fecha de devolución | Por la fecha de devolución más antigua. También se muestran el prestatario, la fecha del préstamo y los días de retraso |
| Cantidad e importe de compra por categoría | La cantidad y el importe de compra de cada categoría, y su total |

- "Prestados" son los préstamos cuya fecha de devolución está vacía.
- Solo se cuentan los datos que puede leer quien mira (según los permisos de cada tabla). No se muestran los paneles de las tablas que no puede leer.
- Las columnas "Fin de garantía" y "Próximo mantenimiento" de los activos se añadieron en el paquete de activos de v8.0.0. Un sitio que instaló el paquete de activos antes no tiene estas columnas, así que no se muestra el panel de garantías y mantenimiento. Para usarlo, añada a la tabla de activos columnas de fecha con los mismos nombres de columna (`warranty_end` y `next_maintenance`).
