# Paquete de gestión de contratos
> **Este paquete todavía no se ha publicado.** No se puede usar con la versión actual, Exment 7.3.

Un paquete para gestionar los contratos de la empresa (contratos con socios comerciales, arrendamientos, mantenimiento, licencias de software, etc.) y sus modificaciones y anexos. Se añade cuando pone "Contratos" en "Usar" en "Configuración de administración" → "Gestión de funciones". Para saber cómo añadirlo, actualizarlo y deshacerlo, vea [Paquetes](/es/pack).

## Lo que añade
| Tabla | Contenido |
| --- | --- |
| Contratos (legal_contract) | N.º de contrato, título, contraparte, tipo, fecha de inicio, fecha de fin, renovación automática, preaviso (días antes del fin), importe, responsable, departamento, estado, documento del contrato, nota |
| Modificaciones de contratos (legal_contract_revision) | Tipo, fecha, contenido, documento |

Vistas: lista, contratos que terminan pronto (90 días), kanban por estado.

Notificaciones:
- Se avisa de que se acerca la fecha de fin de un contrato 90 días y 30 días antes.
- Se avisa de la aprobación de un contrato (solicitud, revisión, decisión, devolución).

## Para qué empresas
- Empresas cuyos contratos están repartidos entre papel, carpetas compartidas y correo, y que no saben cuál termina cuándo.
- Empresas que no quieren dejar pasar el plazo de preaviso de los contratos con renovación automática.

## Flujo de trabajo
```
Registrar un contrato (fecha de fin, renovación automática, plazo de preaviso, el PDF del contrato)
  → aprobación (solicitud → revisión → decisión)
  → aviso 90 días y 30 días antes de la fecha de fin → decidir si se sigue o se termina
  → las modificaciones y anexos se van añadiendo en "Modificaciones de contratos"
```

## Primeros ajustes
1. Añada a los usuarios al grupo de roles del paquete.
2. Cambie las opciones del tipo y del estado del contrato para que encajen con su empresa.
3. Si ya tiene una lista de contratos, [impórtela](/es/data_import_export) en la tabla de contratos. Los PDF de los contratos se adjuntan después a cada contrato.

## Pantalla de resumen y aplicaciones de trabajo

![Plazos y totales de contratos](../ja/img/pack/contract_board.png)
- **Plazos y totales de contratos** (Exment, el mismo nombre en la Gestión de funciones): en una sola pantalla, los contratos vigentes, los que terminan pronto, aquellos cuyo plazo de preaviso se acerca, y sus importes. Solo cuenta las filas que esa persona puede ver.
- **[Servicios generales](/es/plugin_ga)** (plugin oficial): muestra los plazos de los contratos en su inicio, junto con las inspecciones y el mantenimiento de activos.

## Preguntas frecuentes
| Problema | Dónde mirar |
| --- | --- |
| No llega el aviso del plazo | ¿Está funcionando la [programación de tareas](/es/additional_task_schedule)? ¿Está escrita la fecha de fin? |
| Teme olvidarse de rescindir un contrato con renovación automática | Si escribe "Preaviso (días antes del fin)", aparece en la pantalla de resumen entre los que tienen el plazo cerca |

## Temas relacionados
- [Paquetes](/es/pack)
- [Lista de plugins oficiales y paquetes](/es/plugin_official)
