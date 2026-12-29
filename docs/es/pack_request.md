# Paquete de solicitudes y aprobaciones
Un paquete para gestionar las solicitudes de aprobación (ringi), reembolsos de gastos, viajes de trabajo, pagos y permisos, y su aprobación (añadirlo desde la "Gestión de funciones" está disponible desde la 8.0). Se añade cuando pone "Solicitudes y aprobaciones" en "Usar" en "Configuración de administración" → "Gestión de funciones". Para saber cómo añadirlo, actualizarlo y deshacerlo, vea [Paquetes](/es/pack).

> **Con la versión actual, Exment 7.3, elija "Paquete de solicitudes" en la [pantalla de plantillas](/es/template) para añadirlo.** Añadirlo desde la "Gestión de funciones" y la pantalla "Resumen de gastos" están disponibles desde la 8.0. El paquete de la 7.3 puede tener menos columnas que la tabla de esta página.

## Lo que añade
| Tabla | Contenido |
| --- | --- |
| Solicitud de aprobación (ringi) (request_ringi) | Asunto, importe, fecha deseada, detalles y motivo, archivos adjuntos |
| Reembolso de gastos (request_expense) | Asunto, fecha de solicitud, total, nota, departamento |
| Línea de gasto (request_expense_detail) | Fecha, concepto, pagado a, importe, recibo (hija de un reembolso de gastos) |
| Solicitud de viaje de trabajo (request_trip) | Destino, propósito, fecha de inicio, fecha de fin, transporte, costo estimado, nota |
| Solicitud de pago (request_payment) | Pagar a, importe, fecha de vencimiento, factura, detalles |
| Solicitud de permiso (request_leave) | Tipo de permiso, fecha de inicio, fecha de fin, días, motivo |

Grupos de roles: "Solicitantes", "Aprobadores".  
Flujo de trabajo: "Solicitudes y aprobaciones (estándar)" (enviada → aprobada / devuelta).  
Notificaciones: se avisa de las solicitudes, las aprobaciones y las devoluciones.

## Para qué empresas
- Empresas que hacen circular en papel o en Excel los documentos de aprobación (ringi), las hojas de gastos y las solicitudes de permiso, y no saben dónde están parados ahora.
- Empresas que quieren guardar el registro de las aprobaciones y los recibos y facturas adjuntos para poder buscarlos después.

## Flujo de trabajo
```
Solicitante: crear una solicitud (ringi, reembolso de gastos y sus líneas, viaje de trabajo, pago, permiso) → enviarla (enviada)
Aprobador: recibir el aviso → leerla y aprobarla / devolverla
  → si se devuelve, el solicitante la corrige y la vuelve a enviar
Contabilidad / servicios generales: ver los reembolsos de gastos y las solicitudes de pago aprobados y procesarlos
```

## Primeros ajustes
1. Añada a las personas que hacen solicitudes al grupo de roles "Solicitantes" y a las que aprueban a "Aprobadores".
2. Para adaptar los aprobadores y los pasos a su empresa, cambie "Solicitudes y aprobaciones (estándar)" en "Configuración de administración" → "[Flujo de trabajo](/es/workflow_setting)".
3. Cambie las opciones de los conceptos de gasto y de los tipos de permiso para que encajen con su empresa.

## Pantalla de resumen y aplicaciones de trabajo
- **Resumen de gastos** (Exment, "Resumen de gastos" en la Gestión de funciones): en una sola pantalla, los reembolsos de gastos de este mes y su importe, lo que espera aprobación, y los importes de este mes por departamento y por concepto. Los solicitantes ven lo suyo; los aprobadores ven todo.
- **[Solicitudes y aprobaciones](/es/plugin_requests)** (plugin oficial): en un solo inicio, el estado de sus solicitudes, la bandeja de aprobación y los totales de gastos.

## Preguntas frecuentes
| Problema | Dónde mirar |
| --- | --- |
| Los aprobadores no reciben el aviso | ¿Están los aprobadores en el grupo de roles "Aprobadores"? La configuración de los aprobadores en el flujo de trabajo |
| No aparece el botón de solicitud | ¿Está la persona que hace solicitudes en el grupo de roles "Solicitantes"? |

## Temas relacionados
- [Paquetes](/es/pack)
- [Solicitudes y aprobaciones (plugin oficial)](/es/plugin_requests)
- [Flujo de trabajo](/es/workflow_setting)
