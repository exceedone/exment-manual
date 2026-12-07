# Importación de Backlog (ExmentPMBacklog, plugin oficial)
Este plugin importa cada cierto intervalo las incidencias, los comentarios, los archivos adjuntos, la Wiki, los archivos compartidos y las solicitudes de extracción (pull requests) de un proyecto de Backlog en un proyecto de [Gestión de proyectos](/es/plugin_pm) (ExmentPM). Backlog es el original, y va en un solo sentido, de Backlog a Exment. También sirve para pasarse de Backlog a Exment. Es gratuito.

- Nombre: Exment Plugin PM Backlog 連携. El nombre interno es `ExmentPMBacklog` (0.2.2).
- Código fuente: [exceedone/exment-plugins (project-management/ExmentPMBacklog)](https://github.com/exceedone/exment-plugins/tree/main/project-management/ExmentPMBacklog)

## Para qué empresas es adecuado
- Empresas que quieren pasarse de Backlog a Gestión de proyectos de Exment. Empresas que quieren usar los dos durante un tiempo e ir llevando el trabajo a Exment.

## Qué se sincroniza y en qué dirección
| Backlog | Dirección | Exment (Gestión de proyectos) | Condición |
| --- | --- | --- | --- |
| Incidencias (asunto, detalles, estado, tipo, prioridad, categoría, hito, responsable, fecha de inicio, fecha de vencimiento, horas previstas y reales, resolución, incidencia principal) | → | Incidencias | |
| Atributos personalizados | → | Atributos personalizados de la incidencia (el campo con el mismo nombre) | Esquema 31 o posterior de ExmentPM |
| Comentarios | → | Comentarios | |
| Archivos adjuntos (hasta 20MB) | → | Adjuntos de la incidencia. Los `![image][nombre]` del cuerpo se reescriben para que apunten a ese adjunto | |
| Wiki | → | Wiki del proyecto (los nombres "madre/hija" pasan a páginas madre e hija) | "Wiki" del proyecto activado |
| Archivos compartidos (hasta 20MB) | → | Carpeta "Backlog" de los archivos del proyecto (lo que cambia, como versión nueva) | "Archivos" del proyecto activado |
| Solicitudes de extracción de Git | → | Páginas bajo "Git: nombre del repositorio" de la Wiki (no se guardan las diferencias) | "Wiki" del proyecto activado |

- No se escribe nada de Exment a Backlog. Lo que corrija en Exment se sobrescribe con el contenido de Backlog en la siguiente importación.
- La fecha de creación, la fecha de actualización y el autor son los de Backlog. El autor de Backlog y otros datos también se guardan en "Migrado desde" de la incidencia.
- La importación no envía notificaciones (tampoco avisa de las @ de los comentarios).
- Los repositorios Git (el código) no se importan. En la pantalla de la conexión aparecen los comandos para pasarlos a otro servicio de Git (`git clone --mirror`, `git push --mirror`) y un campo para escribir a dónde se pasaron.

## Requisitos
- Gestión de proyectos (ExmentPM) 1.7.7 o posterior
- Para ejecutarlo a horas fijas hace falta la [programación de tareas](/es/additional_task_schedule) (`php artisan schedule:run` cada minuto). Aunque no esté en marcha, se pueden usar [今すぐ同期] (sincronizar ahora) y el comando.
- Que el servidor pueda conectar por https con el espacio de Backlog

## Configuración
1. Instale el plugin ([Lista de plugins oficiales y paquetes](/es/plugin_official)). Se crean las tablas del plugin `pmbl_connections`, `pmbl_links` y `pmbl_runs`.
2. Abra 「Backlog 連携」 (integración con Backlog, `/plugins/exment_pm_backlog`) y pulse [つながりを追加] (añadir una conexión). Escriba la URL del espacio de Backlog, la clave de API, la clave del proyecto, el proyecto de Exment donde se importa y el intervalo (al principio 30 minutos; 5 minutos o más).
3. En 「割り付け」 (correspondencia), haga coincidir los estados, los tipos, las prioridades, las categorías, los hitos, las resoluciones y los usuarios de Backlog con los de Exment. También puede usar [読み直して、足りない状態・種別・カテゴリー・マイルストーンを作る] (volver a leer y crear los estados, tipos, categorías e hitos que faltan). Los usuarios se hacen coincidir por la dirección de correo; los que no coinciden se eligen en la pantalla.
4. Pruebe con [今すぐ同期] (sincronizar ahora; hasta 100 cada vez) y, si está bien, active 「決まった間隔で自動に取り込む」 (importar automáticamente cada cierto intervalo).

En Exment 7.3.0 o posterior, con [データ同期に移す] (pasar a la sincronización de datos) de la lista de conexiones, puede pasar las conexiones a la [Sincronización de datos](/es/sync) de Exment (una sola vez). Las conexiones pasadas las ejecuta la sincronización de datos a horas fijas.

Si usaba la herramienta de sincronización anterior (backlog_sync), puede heredar state.json y mapping.json desde la pantalla de configuración. Las incidencias, los comentarios y los adjuntos ya importados no se duplican.

## Intervalo y ejecución a mano
- Solo se toman las incidencias que cambiaron desde la vez anterior. Hasta 300 cada vez ([今すぐ同期] hasta 100); el resto sigue la vez siguiente.
- Una misma conexión solo se ejecuta una vez a la vez (el bloqueo se quita a los 60 minutos). Si los fallos continúan, el intervalo se alarga (como máximo, 1 día).
- También se puede ejecutar con un comando.

```
php artisan exment:batch --name=ExmentPMBacklog                                  # las conexiones a las que les toca
php artisan exment:batch --name=ExmentPMBacklog --param1=<id de la conexión> --param2=<número>   # esa conexión, ahora
```

## Conflictos y eliminaciones
- Backlog es el original. Las incidencias, la Wiki y los archivos corregidos en Exment se sobrescriben con el contenido de Backlog cuando cambian en Backlog.
- Si el responsable no existe en Exment o no es miembro del proyecto, el campo se deja vacío y el nombre se guarda en "Responsables en el origen de la migración".
- Si no se puede enlazar la incidencia principal, por ejemplo en un proyecto que no usa incidencias secundarias, se importa sin incidencia principal y se deja anotado en el registro.
- Una vez al día, se comparan todos los números de incidencia de Backlog.
  - Las incidencias eliminadas en Backlog no se eliminan de Exment: se marcan y se deja un comentario.
  - Las incidencias movidas a otro proyecto también se mueven en Exment en la siguiente sincronización, si ese proyecto también tiene conexión. Si no la tiene, solo se marcan y se deja un comentario.
- Los archivos compartidos y las solicitudes de extracción que desaparecen en Backlog se conservan en Exment.

## Cómo detenerlo y registros
- Para detenerlo, desactive 「決まった間隔で自動に取り込む」 (importar automáticamente cada cierto intervalo) de la conexión. Las incidencias importadas se conservan.
- Se guarda el registro de las últimas 200 ejecuciones, que aparece en la pantalla de configuración. Un fallo en una incidencia solo afecta a esa incidencia, que se vuelve a tomar la vez siguiente.
- Cuando la sincronización empieza a fallar y cuando vuelve a funcionar, se avisa a los administradores del sistema con la campana (no se avisa en cada fallo).

## Claves y permisos
- La pantalla 「Backlog 連携」 solo la pueden usar los administradores del sistema.
- Hace falta una clave de API de Backlog (su dueño tiene que poder ver el proyecto). La clave se guarda cifrada y no aparece en la pantalla, los registros, los logs ni los avisos.

## Preguntas frecuentes
| Problema | Dónde mirar |
| --- | --- |
| No se importa automáticamente | Si 「決まった間隔で自動に取り込む」 está activado. Si la [programación de tareas](/es/additional_task_schedule) está en marcha |
| El responsable queda vacío | Si en Exment hay un usuario con la misma dirección de correo que el usuario de Backlog. Si es miembro del proyecto. El nombre se guarda en "Responsables en el origen de la migración" |
| No llegan la Wiki ni los archivos compartidos | Si "Wiki" y "Archivos" están activados en la configuración del proyecto de Exment |
| Lo corregido en Exment vuelve atrás | Es porque Backlog es el original. Corrija en Exment cuando haya terminado el cambio y haya detenido la importación |

## Temas relacionados
- [Gestión de proyectos](/es/plugin_pm)
- [Sincronización de datos](/es/sync)
