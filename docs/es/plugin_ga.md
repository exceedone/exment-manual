# Servicios generales (Exment Plugin GA)
Un plugin oficial que permite ver en un solo inicio los plazos de contratos y documentos, el calendario de inspecciones y los plazos de mantenimiento de activos. Si están instalados Gestión de activos, Mesa de soporte o Groupware, también muestra la entrada a ellos. Los datos se quedan en tablas normales de Exment. Es gratuito.

- Código fuente y explicación: [exceedone/exment-plugins (ga)](https://github.com/exceedone/exment-plugins/tree/main/ga)
- Nombre: Exment Plugin GA（総務）. El nombre interno es `ExmentGA`.
- Está en desarrollo (0.1.0).

## Qué permite hacer
| Pantalla | Qué permite hacer |
| --- | --- |
| Inicio | Muestra los contratos y documentos cuyo fin llega en 90 días (sin los terminados), las inspecciones previstas en 30 días y los mantenimientos de activos en 30 días, primero los vencidos, con los días que faltan o los días de retraso |
| Mosaicos de cifras | El número de lo que tiene el plazo cerca y de lo vencido |
| Entradas | Entradas a cada tabla y a Gestión de activos, Mesa de soporte y Groupware |

Todas las listas muestran solo las filas que esa persona puede ver.

## Para qué empresas
- Empresas donde las personas de servicios generales quieren comprobar cada mañana, en una sola pantalla, los plazos de contratos, trámites, inspecciones y mantenimiento de activos.

## Flujo de trabajo
```
Cada mañana: abrir el inicio de servicios generales → resolver de arriba abajo lo vencido y lo cercano
  → los contratos se actualizan en las pantallas del paquete de contratos, las inspecciones y los trámites en las del paquete de servicios generales, y el mantenimiento en las del paquete de activos
```

## Requisitos
- Exment 7.3.0 o superior (PHP 8.2 o superior)
- Los contratos y documentos son tablas del [paquete de gestión de contratos](/es/pack_contract), el calendario de inspecciones del [paquete de servicios generales](/es/pack_general) (los dos en Exment 7.4), y el mantenimiento de activos del [paquete de gestión de activos](/es/pack_asset). En Exment 7.3, solo muestra las tablas que hay (el mantenimiento de activos, por ejemplo).

## Instalación y primeros ajustes
Nota: está en preparación para su publicación. Cuando se publique, se podrá instalar como los demás plugins oficiales, desde "Plugins oficiales gratuitos (incluidos con Exment)" de la "Gestión de funciones" y desde [Releases de GitHub](https://github.com/exceedone/exment-plugins/releases) ([Lista de plugins oficiales y paquetes](/es/plugin_official)).

1. En la Gestión de funciones, ponga en "Usar" los paquetes que va a usar (contratos, servicios generales, activos) ([Paquetes](/es/pack)). Añada a las personas de servicios generales al grupo de roles "Servicios generales" y a los empleados a "Personal". Servicios generales ve todo; el personal ve solo aquello de lo que es responsable.
2. Instale el plugin y active "App de administración general" en "Configuración de administración" → "Gestión de funciones" (al principio está desactivada).
3. Cuando un administrador abre el inicio de la aplicación, aparecen los grupos de roles del paquete que aún no tienen permiso y el botón [Dar el permiso a estos grupos de roles] (solo para administradores). Al pulsarlo y confirmarlo, las personas de esos grupos de roles pueden usar la aplicación, y queda en el registro de operaciones. Para cambiarlo después, use la pantalla de grupos de roles. Solo con abrirla, los permisos no cambian.

![Botón de permisos](../img/plugin_apps/requests_r5-access-button.png)

## Cómo se usa
1. Abra "Administración general" en el menú de la izquierda.
2. En los mosaicos de arriba del inicio, mire el número de lo vencido y de lo cercano.
3. Al pulsar una fila de la lista, se abre la pantalla de ese contrato, inspección o activo. Cuando termine, actualice ahí el estado o la siguiente fecha.

![Inicio](../img/plugin_apps/ga_home-ga.png)

## Actualizar y deshacer
- Las versiones nuevas se actualizan desde el aviso de la Gestión de funciones ([Lista de plugins oficiales y paquetes](/es/plugin_official)).
- Si pasa a una versión de Exment que añade tablas o columnas a los paquetes, añádalas con [Actualizar el paquete] en la Gestión de funciones ([Paquetes](/es/pack)).

## Preguntas frecuentes
| Problema | Dónde mirar |
| --- | --- |
| No aparecen los contratos ni las inspecciones | ¿Instaló el paquete de contratos y el paquete de servicios generales en Exment 7.4? En Exment 7.3 solo aparece el mantenimiento de activos |
| No aparece el mantenimiento de activos | ¿Tiene la tabla de activos la columna "Próximo mantenimiento"? |
| Los empleados no pueden abrir la aplicación | ¿Pulsó [Dar el permiso a estos grupos de roles] en el inicio? |

## Temas relacionados
- [Paquete de gestión de contratos](/es/pack_contract)
- [Paquete de servicios generales](/es/pack_general)
- [Paquete de gestión de activos](/es/pack_asset)
