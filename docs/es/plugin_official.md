# Lista de plugins oficiales y paquetes
Los plugins oficiales son plugins gratuitos de Exment creados, probados y mantenidos por Kajitori. El código fuente de todos ellos es público ([exceedone/exment-plugins](https://github.com/exceedone/exment-plugins), GPL-3.0).  
Un paquete es un conjunto de tablas, vistas y paneles de trabajo que viene con Exment. Se añade cuando lo activa en "Gestión de funciones". Muchos plugins oficiales son aplicaciones de trabajo que funcionan sobre un paquete.  
Esta página es para los administradores del sistema que eligen, instalan y actualizan los plugins oficiales y los paquetes.

> **Con la versión actual, Exment 7.3, el único paquete que se puede añadir desde la "Gestión de funciones" es el de ventas.** Para los demás paquetes, vea el principio de la página [Paquetes](/es/pack). Los paquetes de contratos y de servicios generales están disponibles desde la 8.0.

## Cómo elegir
Elija según el trabajo que quiere hacer. Para un plugin de aplicación de trabajo, añada primero su paquete (está escrito en "Primeros pasos" del plugin).

```
Decida el trabajo que quiere hacer
  → Añada el paquete ("Usar" en "Gestión de funciones": tablas, vistas, panel)
  → Instale el plugin de la aplicación de trabajo (las pantallas de trabajo sobre el paquete)
  → Para conectar con un servicio externo, instale un plugin de sincronización o integración
```

## Aplicaciones de trabajo
| Plugin | Qué permite hacer | Paquete que usa | Versión | Precio |
| --- | --- | --- | --- | --- |
| [Gestión de proyectos](/es/plugin_pm) (ExmentPM) | Proyectos e incidencias (tickets), tablero, diagrama de Gantt, Wiki, archivos e importación desde Backlog | Ninguno (crea sus propias tablas) | 1.15 | Gratis |
| [Mesa de soporte](/es/plugin_support_desk) (ExmentSupportDesk) | Mesa para soporte de TI y consultas. Recepción por correo, avance compartido sin iniciar sesión, portal de clientes, SLA, conocimiento y recepción de alertas de monitorización | Ninguno (crea sus propias tablas) | 1.3 | Gratis |
| [Groupware](/es/plugin_groupware) (ExmentGroupware) | Correo web, abrir y editar archivos de Office en el navegador, chat (llamadas) y enlace con calendarios (ICS, Google, Microsoft 365) | Ninguno | 0.6 | Gratis |
| [Herramienta SNS](/es/plugin_sns) (ExmentSns) | Mensajes a los clientes mediante sus cuentas de redes sociales (hoy, la cuenta oficial de LINE; Meta, X y Google, próximamente): amigos, etiquetas, plantillas, un mensaje a un amigo, difusiones acotadas por etiquetas, mensajes por pasos, baja, registros, panel | Ninguno (crea sus propias tablas) | En preparación para su publicación (Exment 7.3.3 o posterior) | Gratis |
| [Ventas](/es/plugin_crm) (ExmentCRM) | Inicio, embudo de ventas, detalle de oportunidades, visitas y seguimientos de hoy, presupuesto y real | Paquete de ventas | En preparación para su publicación | Gratis |
| [Documentos comerciales](/es/plugin_sales) (ExmentSales) | Crear presupuestos, confirmaciones de pedido, albaranes, facturas y recibos: se introduce a la izquierda y se ve la página A4 a la derecha | Paquete de ventas | En preparación para su publicación | Gratis |
| [Gestión de activos](/es/plugin_assets) | Cifras de activos, préstamo y devolución, inventario (QR) y fechas de mantenimiento | Paquete de activos | En preparación para su publicación | Gratis |
| [Solicitudes y aprobaciones](/es/plugin_requests) (ExmentRequests) | Estado de sus solicitudes, bandeja de aprobaciones (el flujo de trabajo de Exment) y totales de gastos | Paquete de solicitudes | En preparación para su publicación (Exment 7.3.0 o posterior) | Gratis |
| [RR. HH.](/es/plugin_hr) (ExmentHR) | Directorio con campos limitados, página del empleado (los campos personales solo para el propio empleado, su superior y RR. HH.), cifras y trámites de RR. HH. | Paquete de RR. HH. | En preparación para su publicación (Exment 7.3.0 o posterior) | Gratis |
| [Servicios generales](/es/plugin_ga) (ExmentGA) | Una página de inicio con los plazos de contratos, documentos, inspecciones y mantenimiento de activos | Paquete de contratos, paquete de servicios generales, paquete de activos | En preparación para su publicación (Exment 7.3.0 o posterior) | Gratis |

## Paquetes (Exment)
| Paquete | Qué añade | Aplicaciones de trabajo que lo usan | Página |
| --- | --- | --- | --- |
| Paquete de ventas | Clientes, oportunidades, presupuestos, pedidos, entregas, facturas, cobros y actividades | Ventas, Documentos comerciales | [Ventas (CRM / SFA)](/es/feature_sales) |
| Paquete de activos | Activos, préstamos, inventario y mantenimiento | Gestión de activos, Servicios generales | [Paquete de gestión de activos](/es/pack_asset) |
| Paquete de RR. HH. | Directorio de empleados, trámites de altas y bajas, tareas | RR. HH. | [Paquete de RR. HH.](/es/pack_hr) |
| Paquete de solicitudes | Solicitudes de aprobación, gastos, viajes de trabajo, pagos y vacaciones | Solicitudes y aprobaciones | [Paquete de solicitudes y aprobaciones](/es/pack_request) |

Para saber cómo añadir, actualizar y deshacer un paquete, vea [Paquetes](/es/pack).

## Sincronización e integración
| Plugin o función | Dirección | Qué permite hacer | Página |
| --- | --- | --- | --- |
| Sincronización de datos (Exment 7.3) | Ambas | Un mecanismo común para conectar un servicio externo y una tabla con un conector (cada 5 minutos, ejecución de prueba, espera de confirmación) | [Sincronización de datos](/es/sync) |
| Enlace con kintone (ExmentKintone) | kintone → Exment | Importa los registros de una aplicación de kintone en una tabla de Exment | [Enlace con kintone](/es/plugin_kintone) |
| Importación de Misoca (ExmentMisoca) | Ambas | Lleva los clientes, artículos, presupuestos, facturas y albaranes de Misoca al paquete de ventas. Envía de Exment a Misoca | [Importación de Misoca](/es/plugin_misoca) |
| freee (ExmentFreee) | Ambas | Intercambia clientes y artículos con freee Contabilidad, envía las facturas como operaciones de venta e importa el estado de los cobros | [freee](/es/plugin_freee) |
| Importación de Backlog (ExmentPMBacklog de Gestión de proyectos) | Backlog → Exment | Lleva incidencias, comentarios, adjuntos, Wiki y archivos compartidos a Gestión de proyectos | [Importación de Backlog](/es/plugin_pm_backlog) |
| Alertas de monitorización y sincronización de activos (Mesa de soporte) | Monitorización → Exment | Las alertas de Zabbix, Mackerel y otros como tickets, y los hosts como activos de TI | [Mesa de soporte](/es/plugin_support_desk) |
| Usuarios y organizaciones (Exment) | Exterior → Exment | Con LDAP, Active Directory, OAuth (Microsoft 365 / Entra ID, Google) o SAML, crea o actualiza el usuario al iniciar sesión (no hay sincronización de organizaciones ni sincronización a horas fijas) | [Configuración de autenticación SSO](/es/login_sso) |

## Apariencia y herramientas
| Plugin | Qué permite hacer | Versión | Página |
| --- | --- | --- | --- |
| Tema corporativo (ExmentThemeCorporate) | Una apariencia para sitios de empresa y portales internos (azul oscuro, menú izquierdo azul marino, pantalla de inicio de sesión de 2 columnas) | En preparación para su publicación | [Tema corporativo](/es/plugin_theme_corporate) |
| Descarga masiva de adjuntos (ExmentAttachmentExport) | Desde la lista de datos, reúne los adjuntos en una carpeta por cada dato, todo en un solo zip | En preparación para su publicación | [Descarga masiva de adjuntos](/es/plugin_attachment_export) |

Las versiones son las publicadas cuando se escribió esta página (diciembre de 2026). Puede comprobar la versión instalada ahora en "Configuración de administración" → "[Plugin](/es/plugin)".

## Cómo instalarlos
### Exment v7.2.1 o posterior
1. Abra "Configuración de administración" → "Gestión de funciones".
2. En el apartado "Plugins oficiales gratuitos (incluidos con Exment)", pulse [Usar (instalar)] en el plugin que quiere usar.
3. Pulse OK en la pantalla de confirmación y el plugin se instala. Algunos plugins necesitan después la configuración inicial en su pantalla (vea la página de cada plugin, como [Gestión de proyectos](/es/plugin_pm)).
4. La configuración se hace en la pantalla "[Plugin](/es/plugin)" (después de pulsar "Usar", el plugin también aparece en esa pantalla).

Los plugins oficiales llegan junto con Exment. Se instalan cuando el administrador del sistema pulsa "Usar (instalar)" en el apartado "[Plugins oficiales gratuitos (incluidos con Exment)](/es/feature)" de "Configuración de administración" → "Gestión de funciones". Hasta que se pulsa, no se instalan ni se cargan.

- Exment 7.2.1 incluye Gestión de proyectos (ExmentPM) 1.7.15, Mesa de soporte (ExmentITSupport) 1.0.9 y Groupware (ExmentGroupware) 0.4.7 (paquete exceedone/exment-plugins-release 7.2.14).
- Los plugins incluidos se instalan después de comprobar la firma de Exceed One.
- Cuando hay una versión nueva, solo se avisa. Se actualiza con "Actualizar a esta versión" y se puede volver atrás con "Volver a la versión anterior (○○)".
- Cuando hay una versión nueva con una corrección de seguridad, se avisa al administrador del sistema. Para más detalles, vea [Gestión de funciones](/es/feature).
- Groupware crea "Correo" en el menú de la izquierda al instalarlo.
- Para pasar a una versión nueva sin esperar a la actualización de Exment, descargue el zip y el .json del mismo nombre (la información de la versión) desde el lugar donde se publica, y pulse [Comprobar e instalar] en "Instalar una versión descargada" del mismo apartado. Se comprueba la firma antes de instalar y se conserva la versión anterior. Si lo carga en la pantalla "Plugin", no se comprueba la firma ni se conserva la versión anterior.
- Actualizar Exment trae las versiones incluidas nuevas, pero los plugins en uso no se cambian solos ([Las actualizaciones y los plugins oficiales incluidos](/es/update)).

### Versiones anteriores de Exment
Descargue el zip desde [Releases](https://github.com/exceedone/exment-plugins/releases) de GitHub y cárguelo en "Configuración de administración" → "[Plugin](/es/plugin)". No lo descomprima (no use el botón verde "Code → Download ZIP").

### Exment SaaS
También en Exment SaaS (`*.exments.com`), cuando el administrador del sistema del inquilino pulsa "Usar" en "Gestión de funciones", la instalación y la configuración inicial se hacen automáticamente. El paso a una versión nueva lo hace el operador del servicio, que en ese momento también actualiza la estructura de datos y lo demás.

## Problemas frecuentes
| Problema | Dónde mirar |
| --- | --- |
| No aparece el apartado "Plugins oficiales gratuitos" | Compruebe que Exment es v7.2.1 o posterior. En versiones anteriores, cargue el zip |
| Aparece "Está firmado con una clave que no es de confianza" o "La firma no es correcta." | Vuelva a descargar el zip y el .json, los dos de la misma versión, desde el lugar donde se publican |
| Aparece "No es más reciente que la versión instalada" | Para volver a la versión anterior, use "Volver a la versión anterior (○○)" |
| Está instalado, pero no aparece en el menú o no se abre | Compruebe que ha añadido a los usuarios a grupos de roles ("Primeros pasos" en la página de cada plugin) |
| Aparece "No se puede usar con las versiones de Exment o PHP de este sitio." | [Actualice](/es/update) Exment y después instálelo |

## Temas relacionados
- [Plugin](/es/plugin)
- [Gestión de funciones](/es/feature)

## Página siguiente
[Gestión de proyectos](/es/plugin_pm)
