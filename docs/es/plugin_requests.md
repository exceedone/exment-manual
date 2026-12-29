# Solicitudes y aprobaciones (Exment Plugin Requests)
Un plugin oficial que, sobre las tablas del paquete de solicitudes (solicitudes de aprobación, reembolsos de gastos, viajes de trabajo, pagos y permisos) tal como están, permite ver en una sola aplicación el estado de sus solicitudes, la bandeja de aprobación y los totales de gastos. Las aprobaciones siguen siendo el flujo de trabajo de Exment; la aplicación no tiene un flujo de aprobación propio.

- Código fuente y explicación: [exceedone/exment-plugins (requests)](https://github.com/exceedone/exment-plugins/tree/main/requests)
- Nombre: Exment Plugin Requests (Solicitudes y aprobaciones). El nombre interno es `ExmentRequests`.

## Qué permite hacer
| Pantalla | Qué permite hacer |
| --- | --- |
| Inicio | Botones de nuevas solicitudes, el número de lo que espera aprobación y de sus solicitudes por estado, el total de sus reembolsos de gastos de este mes y del mes pasado, la bandeja de aprobación (las 10 primeras) y sus solicitudes |
| Bandeja de aprobación | La lista de las solicitudes que usted puede aprobar o devolver ahora |

## Para qué empresas
- Empresas donde tanto quien solicita como quien aprueba quiere ver en una sola pantalla "qué tengo que hacer".
- Empresas que quieren ver el total de gastos de este mes y del mes pasado: los solicitantes, lo suyo; los aprobadores, todo.

## Flujo de trabajo
```
Solicitante: [Nuevas solicitudes] en el inicio → escribir en la pantalla de la solicitud y enviarla → ver el estado en el inicio (enviada, devuelta, aprobada)
Aprobador: bandeja de aprobación del inicio → [Abrir] → aprobar / devolver con el botón del flujo de trabajo de la pantalla de datos
```

## Requisitos
- Exment 7.3.0 o superior (PHP 8.2 o superior)
- [Paquete de solicitudes y aprobaciones](/es/pack_request) ("Solicitudes y aprobaciones" en la Gestión de funciones)

## Instalación
Nota: está en preparación para su publicación (0.1.0). Cuando se publique, se podrá instalar como los demás plugins oficiales, desde "Plugins oficiales gratuitos (incluidos con Exment)" de la "Gestión de funciones" y desde [Releases de GitHub](https://github.com/exceedone/exment-plugins/releases) ([Lista de plugins oficiales y paquetes](/es/plugin_official)).

1. En "Configuración de administración" → "Gestión de funciones", ponga "Solicitudes y aprobaciones" en "Usar" para añadir el [paquete de solicitudes y aprobaciones](/es/pack_request). Añada a las personas que hacen solicitudes al grupo de roles "Solicitantes" y a las que aprueban a "Aprobadores". Con la versión actual, Exment 7.3, añádalo eligiendo "Paquete de solicitudes" en la [pantalla de plantillas](/es/template) (desde la "Gestión de funciones" está disponible desde la 8.0).
2. Instale el plugin y active "App de solicitudes" en Configuración de administración → "Gestión de funciones" (al principio está desactivada).
3. Cuando un administrador abre el inicio de la aplicación, aparecen los grupos de roles del paquete que aún no tienen permiso y el botón "Dar el permiso a estos grupos de roles" (solo para administradores). Al pulsarlo y confirmarlo, las personas de esos grupos de roles pueden usar la aplicación, y queda en el registro de operaciones. Para cambiarlo después, use la pantalla de grupos de roles. Solo con abrirla, los permisos no cambian.

![Botón de permisos](../img/plugin_apps/requests_r5-access-button.png)

## Inicio
Muestra los botones de nuevas solicitudes, el número de lo que espera aprobación (que le toca a usted), el número de sus solicitudes enviadas, devueltas y aprobadas, y el total de sus reembolsos de gastos de este mes y del mes pasado. A quien puede ver más reembolsos de gastos que los suyos (los aprobadores, por ejemplo) también se le muestra el total de todos los reembolsos de gastos que puede ver. Todas las cifras solo cuentan las filas que esa persona tiene permiso para ver.

![Inicio](../img/plugin_apps/requests_r1-home-approver.png)

## Bandeja de aprobación
La lista de las solicitudes que usted puede aprobar o devolver ahora. Muestra la misma lista que el icono de flujo de trabajo de la cabecera de Exment, limitada a las tablas del paquete de solicitudes. Las solicitudes que no tiene permiso para ver no aparecen.

![Bandeja de aprobación](../img/plugin_apps/requests_r2-inbox.png)

Con "Abrir" se abre la pantalla de datos de Exment. La aprobación y la devolución se hacen con el botón del flujo de trabajo de esa pantalla.

![Botón del flujo de trabajo](../img/plugin_apps/requests_r3-core-workflow.png)

## Actualizar y deshacer
- Las versiones nuevas se actualizan desde el aviso de la Gestión de funciones ([Lista de plugins oficiales y paquetes](/es/plugin_official)).
- Si pasa a una versión de Exment que añade tablas o columnas al paquete de solicitudes y aprobaciones, añádalas con [Actualizar el paquete] en la Gestión de funciones ([Paquetes](/es/pack)). [Actualizar el paquete] está disponible desde la 8.0.

## Preguntas frecuentes
| Problema | Dónde mirar |
| --- | --- |
| La bandeja de aprobación está vacía | Solo aparecen las solicitudes que usted puede aprobar o devolver ahora. Compruebe la configuración de los aprobadores del flujo de trabajo y el estado de la solicitud |
| El total de gastos es menor de lo que esperaba | Todas las cifras solo cuentan las filas que esa persona tiene permiso para ver |
| La aplicación no tiene los botones de aprobar y devolver | La aprobación y la devolución se hacen con el botón del flujo de trabajo de la pantalla de datos que se abre con [Abrir] |

## Temas relacionados
- [Paquete de solicitudes y aprobaciones](/es/pack_request)
- [Paquetes](/es/pack)
- [Configuración del flujo de trabajo](/es/workflow_setting)
