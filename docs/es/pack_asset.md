# Paquete de gestión de activos
Un paquete para gestionar los activos de la empresa, como PC, mesas y máquinas, y sus préstamos, inventarios, solicitudes y mantenimiento (añadirlo desde la "Gestión de funciones" está disponible desde la 8.0). Se añade cuando pone "Activos" en "Usar" en "Configuración de administración" → "Gestión de funciones". Para saber cómo añadirlo, actualizarlo y deshacerlo, vea [Paquetes](/es/pack).

> **Con la versión actual, Exment 7.3, elija "Paquete de activos" en la [pantalla de plantillas](/es/template) para añadirlo.** Añadirlo desde la "Gestión de funciones" y la pantalla "Resumen de activos" están disponibles desde la 8.0. El paquete de la 7.3 puede tener menos columnas que la tabla de esta página.

## Lo que añade
| Tabla | Contenido |
| --- | --- |
| Activos (asset_item) | N.º de activo, nombre, categoría, ubicación, departamento responsable, usuario, fecha de compra, precio de compra, estado, foto, nota, fin de garantía, próximo mantenimiento |
| Solicitudes de activos (asset_request) | Asunto, tipo, activo, importe, fecha deseada, motivo |
| Inventario (asset_stocktake) | Inventario (nombre), fecha, personal (responsable), nota |
| Líneas de inventario (asset_stocktake_detail) | Activo, resultado, encontrado en, nota |
| Préstamos (asset_lending) | Activo, prestatario, prestado el, vencimiento (fecha prevista de devolución), devuelto el, nota |

Notificaciones:
- Los préstamos que pasaron la fecha prevista de devolución se avisan al día siguiente.
- Se avisa de la solicitud, la aprobación y la devolución de las solicitudes de activos.

## Para qué empresas
- Empresas que llevan la lista de activos en Excel y quieren ver en cualquier momento quién usa qué y dónde está.
- Empresas que quieren reducir los préstamos que no se devuelven (PC, proyectores, coches de empresa, etc.).
- Empresas que quieren hacer el inventario de una o dos veces al año en la pantalla (QR) y no en papel.

## Flujo de trabajo
```
Registrar un activo (también su foto, el fin de garantía y el próximo mantenimiento)
  → prestarlo (prestatario, fecha prevista de devolución) → devolverlo (fecha de devolución) / si se pasa, aviso al día siguiente
  → para conseguir un activo nuevo, "Solicitud de activo" → aprobación
  → crear un inventario → en sus líneas, marcar cada activo como "estaba, no estaba, en otro lugar"
```

## Primeros ajustes
1. Añada a los usuarios al grupo de roles del paquete ("Configuración de administración" → "Grupo de roles").
2. Cambie las opciones de categoría, ubicación y departamento responsable para que encajen con su empresa (en la configuración de las columnas de la tabla).
3. Si ya tiene una lista de activos, [impórtela](/es/data_import_export) en la tabla de activos.

## Pantalla de resumen y aplicaciones de trabajo

![Resumen de activos](../ja/img/pack/asset_board.png)
- **Resumen de activos** (Exment, "Resumen de activos" en la Gestión de funciones): en una sola pantalla, los activos y su estado, lo prestado y las devoluciones con retraso, los fines de garantía y mantenimientos que se acercan, y el número y el importe por categoría. Solo cuenta las filas que esa persona puede ver.
- **[Gestión de activos](/es/plugin_assets)** (plugin oficial): pantallas de préstamo y devolución, inventario (QR) y plazos de mantenimiento.
- **[Servicios generales](/es/plugin_ga)** (plugin oficial): muestra los plazos de mantenimiento en su inicio, junto con los contratos y las inspecciones.

## Preguntas frecuentes
| Problema | Dónde mirar |
| --- | --- |
| No llega el aviso de devolución con retraso | ¿Está funcionando la [programación de tareas](/es/additional_task_schedule)? (Los avisos se envían con el proceso diario) |
| ¿Se borrará con una actualización una columna que añadió usted? | La actualización del paquete solo añade las tablas y columnas que faltan. Lo que ya hay no cambia |

## Temas relacionados
- [Paquetes](/es/pack)
- [Lista de plugins oficiales y paquetes](/es/plugin_official)
