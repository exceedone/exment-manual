# Paquetes
Un paquete es una función de Exment que añade de una vez las tablas, columnas, formularios, vistas, paneles, menús, notificaciones y grupos de roles que se usan en un trabajo (el paquete de ventas desde Exment 7.3; los demás, desde la 8.0). Se añade cuando lo pone en "Usar" en "Configuración de administración" → "[Gestión de funciones](/es/feature)".  
Esta página es para los administradores del sistema que añaden, actualizan y deshacen los paquetes. Para las aplicaciones de trabajo (plugins oficiales) que funcionan sobre los paquetes, vea [Lista de plugins oficiales y paquetes](/es/plugin_official).

> **Con la versión actual, Exment 7.3, el único paquete que se puede añadir desde la "Gestión de funciones" es el de ventas.** Añada los paquetes de activos, RR. HH. y solicitudes desde la [pantalla de plantillas](/es/template) (elija "Paquete de activos", "Paquete de RR. HH." o "Paquete de solicitudes"). Añadirlos desde la "Gestión de funciones", [Actualizar el paquete], deshacer la última actualización y las pantallas de resumen, como "Resumen de activos", están disponibles desde la 8.0.

## Lista de paquetes
| Nombre en la Gestión de funciones | Qué añade | Aplicaciones de trabajo que funcionan sobre él |
| --- | --- | --- |
| [Ventas (CRM / SFA)](/es/feature_sales) | Clientes, contactos, oportunidades, presupuestos, pedidos, albaranes, facturas, cobros, actividades y el panel de ventas | [Ventas (ExmentCRM)](/es/plugin_crm), [Documentos comerciales (ExmentSales)](/es/plugin_sales) |
| [Activos](/es/pack_asset) | Activos, préstamos, inventarios, solicitudes y mantenimiento | [Gestión de activos](/es/plugin_assets), [Servicios generales](/es/plugin_ga) |
| [RR. HH.](/es/pack_hr) | Lista de personal, trámites de altas y bajas, tareas | [RR. HH.](/es/plugin_hr) |
| [Solicitudes y aprobaciones](/es/pack_request) | Solicitudes de aprobación (ringi), reembolsos de gastos, viajes de trabajo, pagos y permisos | [Solicitudes y aprobaciones](/es/plugin_requests) |

Además de los paquetes, Exment tiene pantallas que suman y muestran las tablas de los paquetes ("Previsión de ventas", "Resumen de activos", "Resumen de personal", "Resumen de gastos", "Resumen de servicios generales", "Plazos y totales de contratos"). Estas también se ponen en "Usar" en la Gestión de funciones.

## Flujo de trabajo
```
Administrador del sistema: pone el paquete en "Usar" en la Gestión de funciones y guarda
  → solo se añade lo que falta (tablas, vistas, paneles, menús, notificaciones, grupos de roles)
  → añade a los usuarios al grupo de roles del paquete (ejemplo: "Ventas")
  → si hace falta, instala la aplicación de trabajo (plugin oficial) que funciona sobre él
Al actualizar Exment: si aparece "Actualizar el paquete" en la Gestión de funciones, comprueba lo que se añade y lo pulsa
  → si no encaja bien, "Deshacer la última actualización"
```

## Añadir
1. Abra "Configuración de administración" → "Gestión de funciones".
2. Ponga en "Usar" la fila del paquete que quiere usar y guarde.
3. Cuando aparezca "Se añadieron las tablas, vistas, el panel, el menú y demás de «...». Añada a los usuarios a su grupo de roles.", añada a los usuarios al grupo de roles del paquete en "Configuración de administración" → "Grupo de roles".

- Por muchas veces que lo añada, solo se añade lo que falta. Si ya hay una tabla, columna, formulario, vista, panel, menú o grupo de roles con el mismo nombre, se queda como está (también se queda lo que cambió el sitio).
- A los grupos de roles que ya existían solo se les añaden los permisos de las tablas recién creadas. Los demás permisos no cambian.
- No se añaden datos (datos de ejemplo).
- En una instalación nueva, también puede elegirlo en "Usar desde el principio" en la pantalla de [configuración inicial](/es/quickstart).

## Dejar de usar
Aunque ponga un paquete en "No usar" en la Gestión de funciones, no se borra nada. Las tablas y los datos se quedan. Si quiere quitarlo del menú, use "Configuración de administración" → "Menú"; si no quiere que lo vean, decídalo con los permisos de los grupos de roles.

## Actualizar
Al actualizar Exment, puede que se hayan añadido tablas o columnas a un paquete.

1. En la fila del paquete de la Gestión de funciones aparece "Al paquete le faltan tablas o columnas" y lo que se va a añadir (tabla "...", columna ... de "..."). También aparece la versión del paquete (la versión instalada en este sitio).
2. Compruebe lo que se va a añadir y pulse [Actualizar el paquete].
3. Solo se añaden las tablas y columnas que faltan. Las tablas, columnas, formularios y vistas que ya hay no cambian. Una columna añadida se pone al final del formulario de su tabla.

## Deshacer

![La fila de un paquete en la Gestión de funciones](../ja/img/pack/pack_feature.png)
Si la actualización le causa problemas, pulse [Deshacer la última actualización] en la fila del paquete.

- De lo que añadió la última actualización, se borran las columnas y tablas que no tienen datos. Las que tienen datos se quedan, y sus nombres aparecen como "Conservados porque tienen datos".
- Lo que se deshizo no se vuelve a crear solo en la siguiente actualización de Exment. Si lo quiere otra vez, pulse [Actualizar el paquete].
- La versión del paquete también vuelve una atrás.

## Preguntas frecuentes
| Problema | Dónde mirar |
| --- | --- |
| Aparece "No se pudo añadir" | Póngalo otra vez en "Usar" y guarde. Si sigue pasando, mire los registros ("Configuración de administración" → "Gestión de registros") |
| Aparece "Falta parte de lo que añade" | Al guardar, se añade lo que falta (una tabla o el panel) |
| Las tablas del paquete no aparecen en el menú | ¿Añadió a los usuarios al grupo de roles del paquete? |
| Le preocupa que las columnas o vistas que cambió vuelvan a como estaban | Añadir y actualizar solo añaden lo que falta. Lo que ya hay no cambia |
| Quiere dejar de usar un paquete | Póngalo en "No usar". Los datos se quedan. Si también quiere borrar los datos, borre las tablas (no se puede deshacer) |

## Temas relacionados
- [Gestión de funciones](/es/feature)
- [Lista de plugins oficiales y paquetes](/es/plugin_official)
- [Plantilla](/es/template)
