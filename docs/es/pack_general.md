# Paquete de servicios generales
> **Este paquete todavía no se ha publicado.** No se puede usar con la versión actual, Exment 7.3.

Un paquete para gestionar las reservas de salas de reuniones, coches de empresa y equipos, los plazos de trámites y renovaciones, y el calendario de inspecciones de edificios e instalaciones. Se añade cuando pone "Servicios generales" en "Usar" en "Configuración de administración" → "Gestión de funciones". Para saber cómo añadirlo, actualizarlo y deshacerlo, vea [Paquetes](/es/pack).

## Lo que añade
| Tabla | Contenido |
| --- | --- |
| Salas y equipos (general_resource) | Nombre, tipo, ubicación, aforo / cantidad, reservable, nota |
| Reservas (general_booking) | Sala / equipo, motivo, inicio, fin, reservado por, nota |
| Trámites y renovaciones (general_filing) | Título, tipo, presentar a (organismo o contraparte), vencimiento, estado, responsable, documentos, nota |
| Calendario de inspecciones (general_inspection) | Asunto, objeto (instalación, equipo), responsable, periodicidad, próxima inspección, última inspección, proveedor, nota |

Notificaciones:
- Se avisa 30 días antes del vencimiento de un trámite o renovación.
- Se avisa 7 días antes de la fecha de inspección.

## Para qué empresas
- Empresas que gestionan las reservas de salas de reuniones y coches de empresa en papel o en una pizarra.
- Empresas que no quieren dejar pasar los plazos que llegan unas cuantas veces al año, como los trámites ante organismos públicos, la renovación de licencias y permisos, y las inspecciones de los equipos contra incendios y eléctricos, aunque cambie el responsable.

## Flujo de trabajo
```
Servicios generales: registrar salas y equipos → Personal: reservarlos (inicio, fin)
Servicios generales: registrar trámites y renovaciones (vencimiento, a quién se presenta, documentos) → aviso 30 días antes → al presentarlo, poner el estado en "Presentado / hecho"
Servicios generales: registrar el calendario de inspecciones (periodicidad, próxima inspección) → aviso 7 días antes → al terminar, escribir la última inspección y la siguiente fecha
```

## Primeros ajustes
1. Añada a las personas de servicios generales al grupo de roles "Servicios generales" y al personal a "Personal". Servicios generales ve todo; el personal ve solo las reservas y aquello de lo que es responsable.
2. Registre las salas y los equipos. En los que no se pueden reservar, quite "Reservable".
3. Registre los trámites y renovaciones, y el calendario de inspecciones.

## Pantalla de resumen y aplicaciones de trabajo

![Resumen de servicios generales](../ja/img/pack/general_board.png)
- **Resumen de servicios generales** (Exment, el mismo nombre en la Gestión de funciones): en una sola pantalla, las reservas de hoy y de los próximos días, las salas y equipos en uso ahora, los trámites y renovaciones con el plazo cerca o pasado, y las inspecciones cercanas o pasadas. El personal ve solo las reservas; servicios generales también ve los trámites.
- **[Servicios generales](/es/plugin_ga)** (plugin oficial): muestra en un solo inicio los plazos de contratos, inspecciones y mantenimiento de activos.

## Preguntas frecuentes
| Problema | Dónde mirar |
| --- | --- |
| No llega el aviso del plazo | ¿Está funcionando la [programación de tareas](/es/additional_task_schedule)? ¿Están escritos el vencimiento y la próxima inspección? |
| El personal no puede ver los trámites | El personal solo ve aquello de lo que es responsable. Añada a "Servicios generales" a las personas que deben ver todo |

## Temas relacionados
- [Paquetes](/es/pack)
- [Servicios generales (plugin oficial)](/es/plugin_ga)
