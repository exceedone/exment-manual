# Paquete de servicios generales y resumen de servicios generales
El paquete de servicios generales es un conjunto de tablas para gestionar la reserva de salas y equipos, y los plazos como la renovación de licencias y seguros y los trámites ante organismos públicos. En la pantalla "Resumen de servicios generales" verá en una sola pantalla las reservas de hoy y los trámites que vencen pronto.

Nota: Esta función se puede usar en Exment v8.0.0 o posterior. Ambas están desactivadas al principio. En "[Gestión de funciones](/es/feature)", ponga "Servicios generales" (el paquete) y "Resumen de servicios generales" (la pantalla) en "Usar".

## Paquete de servicios generales
Cuando pone "Servicios generales" en "Usar" en la gestión de funciones, se añade lo siguiente. Si deja de usarlo, las tablas y los datos no se borran.

| Elemento | Contenido |
|---|---|
| Salas y equipos | Salas de reuniones, coches de empresa y equipos que se pueden reservar. Tipo, lugar, capacidad y si se puede reservar |
| Reservas | Sala o equipo, motivo, fecha y hora de inicio y de fin, quien reservó |
| Trámites y renovaciones | Renovación de licencias, renovación de seguros, trámites ante organismos públicos, inspecciones, renovación de contratos, etc. Presentar a, vencimiento, estado, responsable, documentos |
| Calendario de inspecciones | Inspecciones de instalaciones, equipos, vehículos, etc. Objeto, responsable, periodicidad (mensual, cada 3 meses, cada 6 meses, anual, una vez), próxima fecha de inspección, última fecha de inspección, proveedor. Se comparte con el responsable |
| Menú | "Servicios generales" |
| Notificaciones | 30 días antes del vencimiento de un trámite o renovación, al responsable y a quien lo creó. 7 días antes de la fecha de una inspección, al responsable |
| Grupos de roles | "Servicios generales": ve, crea y edita todo. "Personal": ve las salas y equipos y todas las reservas, crea reservas y edita sus propias reservas. Ve solo las inspecciones de las que es responsable. No ve los trámites y renovaciones |

## Resumen de servicios generales
Pulse [Resumen de servicios generales] en la pantalla de la lista de reservas, de trámites y renovaciones o de salas y equipos (la URL es `/general_board`).

![La pantalla del resumen de servicios generales](../ja/img/general_app/general_app1.png)

| Panel | Contenido |
|---|---|
| Cantidades | Reservas de hoy, en uso ahora (con el número de salas y equipos reservables), trámites y renovaciones que vencen en 30 días, trámites y renovaciones vencidos |
| Trámites y renovaciones | De los que no están presentados ni terminados, los que vencen en 60 días y los vencidos (en rojo) |
| Inspecciones | Las que tienen la próxima fecha de inspección en 60 días y las que ya pasaron (en rojo). También se muestran el objeto, la periodicidad, el responsable y el proveedor |
| Reservas | Las reservas desde hoy hasta 7 días después, por orden de hora. Las que están en uso ahora se marcan |

- Solo se muestran los datos que puede leer quien mira. A una persona de "Personal" se le muestran las reservas y las inspecciones de las que es responsable; no se le muestra el panel de trámites y renovaciones.
