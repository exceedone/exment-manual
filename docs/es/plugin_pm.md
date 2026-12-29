# Gestión de proyectos (plugin oficial)

"Gestión de proyectos" es un **plugin oficial** de Exment, creado, probado y mantenido por Kajitori.  
Permite gestionar proyectos y tickets (incidencias) sobre las tablas de Exment. Es gratuito.  
Esta página es para los administradores del sistema que instalan y configuran Gestión de proyectos, y para las personas que llevan los proyectos. Si es la primera vez, lea en este orden: [Instalación](?id=instalación) → [Primeros ajustes](#primeros-ajustes) → [Cómo se usa](?id=cómo-se-usa).

- Código fuente y explicación: [exceedone/exment-plugins (project-management)](https://github.com/exceedone/exment-plugins/tree/main/project-management)
- Licencia: GPL-3.0 (la misma que Exment)
- Página de presentación: [Gestión de proyectos (exment.net)](https://exment.net/project-management/)
- Nombre que aparece en la lista de plugins: Exment Plugin PM（プロジェクト管理）. El nombre del zip y el nombre interno es `ExmentPM` (`PmPortal` hasta 1.2.0, `ExmentPluginPM` en 1.3.0).

![Panel de Gestión de proyectos](../img/plugin_pm/pm_dashboard.png)

## Qué permite hacer

| Función | Contenido |
| --- | --- |
| Proyectos | Cada proyecto reúne sus incidencias, su tablero, su diagrama de Gantt, su Wiki y sus archivos. Hay 3 tipos de miembros: administradores, miembros y lectores (se usan los grupos de roles de Exment). |
| Incidencias | Lista (filtros y filtros rápidos), árbol de incidencias principales y secundarias, edición directa en la lista, actualización masiva y archivos adjuntos. El cuerpo se escribe en Markdown y también se pueden pegar imágenes. Después de guardar, la lista y los detalles se vuelven a dibujar en el momento, sin recargar toda la página (desde 1.6.5). Las incidencias principales y secundarias pueden llegar a 5 niveles (desde 1.7.18 / requiere Exment 7.2.6). |
| Roles de una incidencia | Además del responsable, se pueden indicar el responsable secundario, el administrador y el revisor, y la dificultad (fácil, normal, difícil). En los detalles de la incidencia también aparece quien la abrió. El responsable secundario, el administrador y el revisor reciben los avisos de actualización igual que el responsable (desde 1.6.0). |
| Hitos | Gestión de las incidencias por hito y gráfico de trabajo pendiente (burndown). |
| Tablero y diagrama de Gantt | Muestra las incidencias en un tablero por estado o en un diagrama de Gantt. |
| Wiki y archivos | Los documentos del proyecto se comparten con la Wiki y con archivos. En la pestaña "Archivos" se puede usar un espacio de trabajo del servidor de archivos de Exment (desde 1.7.18 / requiere Exment 7.2.6). |
| Word, Excel y PowerPoint | Con "Ver" en los archivos de las incidencias, los comentarios, la Wiki y el proyecto, se abren dentro de la pantalla sin descargarlos. Quien puede editar también puede editarlos y guardarlos ahí mismo (desde 1.7.0 y 1.7.1. Hacen falta [Groupware](https://github.com/exceedone/exment-plugins/tree/main/groupware) 0.4.0 o posterior y un navegador que admita WebGPU). Si no está instalado, se descargan como hasta ahora. |
| Comentarios | Se pueden escribir comentarios en las incidencias. Se puede indicar a qué usuarios avisar (mención) o pedir una comprobación (revisión). |
| Leído / no leído | Se ve quién ha leído una incidencia. Las incidencias que usted todavía no ha visto aparecen con color en la lista. |
| Notificaciones | Avisos con la campana de la pantalla, y correo al registrar una incidencia o un comentario o con el botón "Notificar por correo electrónico" (el correo se envía con la configuración de correo de Exment). Cada persona puede recibir las notificaciones por correo, por Teams o por ambos (desde 1.7.18 / requiere Exment 7.2.6). |
| Configuración | Desde ⚙ Configuración se hacen la configuración del portal y la actualización de la estructura de datos. Los administradores del sistema pueden usar "Migración de datos": exporta los proyectos a un ZIP con sus comentarios, su historial de cambios y sus archivos adjuntos, y los importa en otro Exment (primero solo se comprueba y después se escribe). En las incidencias importadas también aparecen la clave, la URL y el autor de la incidencia de origen, y los atributos personalizados (desde 1.5.0). |

## Para qué empresas y equipos es adecuado
- Equipos que reparten incidencias (tickets) entre varias personas, como el desarrollo de sistemas internos, la producción web o los proyectos de implantación.
- Empresas que quieren reunir en Exment las listas de incidencias de Backlog, Redmine o Excel (desde Backlog se pueden importar).
- Empresas que quieren ver y sumar los datos de las incidencias en el mismo lugar que otras tablas de Exment (clientes, oportunidades, activos, etc.).

## Flujo de trabajo
```
Administrador del sistema: instalar en Gestión de funciones → configuración inicial → añadir a los usuarios a los grupos de roles
Administrador del proyecto: crear el proyecto → añadir miembros → preparar estados, tipos e hitos
Miembros: crear incidencias → hacerse responsable y avanzar en el tablero → comentarios y peticiones de revisión → cerrar
Todos: recibir avisos por la campana y el correo → ver el avance en el diagrama de Gantt y el burndown
```

## Requisitos
- Exment 7.0 o superior (PHP 8.2 o superior)
- Para usar la función de avisar por correo, hace falta la configuración del envío de correo de Exment ([Configuración del envío de correo](/es/mailsend_setting)). Si solo se usan los avisos de la campana, no hace falta ninguna configuración.
- Las pantallas se muestran en el idioma del usuario de Exment (japonés, inglés, alemán, español, coreano, vietnamita y chino simplificado).
- El navegador guarda durante 1 año los scripts y estilos de las pantallas, que son archivos de `public/exment-pm/` (el plugin escribe `.htaccess` y `web.config`). Apache necesita mod_headers o mod_expires (Ubuntu: `sudo a2enmod headers && sudo systemctl reload apache2`). En nginx, añada `location /exment-pm/ { expires 1y; }` a la configuración del servidor.

## Instalación
Nota: desde Exment v7.2.1, Gestión de proyectos llega junto con Exment. No hace falta descargar ni cargar nada: pulse "Usar (instalar)" en "Plugins oficiales gratuitos" de "Configuración de administración" → "Gestión de funciones". Después, pase a "[3. Configuración inicial](/es/plugin_pm?id=_3-configuración-inicial)". Justo después de instalarlo desde Gestión de funciones, todavía no hay "Gestión de proyectos" en el menú de la izquierda (aparece después de la configuración inicial). Para más detalles, vea [Plugins oficiales](/es/plugin_official).


### 1. Descarga
Descargue el zip más reciente desde [Releases](https://github.com/exceedone/exment-plugins/releases) de GitHub. No lo descomprima.

- La versión más reciente es `ExmentPM-(versión).zip`, dentro de "ExmentPM-v(versión)" en [Releases](https://github.com/exceedone/exment-plugins/releases).

Nota: no use el botón verde "Code → Download ZIP". Es el zip de todo el repositorio y Exment no puede leerlo.

Nota: si usa Exment SaaS (`*.exments.com`), no hace falta descargar nada. Vea [En Exment SaaS](/es/plugin_pm?id=en-exment-saas).

### 2. Carga
- Inicie sesión en Exment como administrador del sistema.
- Abra "Configuración de administración" → "Plugin", elija el zip descargado en "Carga de plugins" y pulse "Subir". Para más detalles, consulte [Plugin](/es/plugin).

![Carga de plugins](../img/plugin_pm/pm_upload.png)

- Si "ExmentPM" aparece en la lista de abajo, la carga ha terminado. En este momento todavía no existen ni las tablas ni los menús.

### 3. Configuración inicial
- Como administrador del sistema, abra `/plugins/exment_pm` (en un sitio cuya URL lleva "/admin", `/admin/plugins/exment_pm`).
- Aparece la pantalla "Configuración inicial". Compruebe la lista de tablas que se van a crear y pulse "Crear tablas".

![Configuración inicial](../img/plugin_pm/pm_setup.png)

- Si ya existe una tabla con el mismo nombre, aparece en rojo. Si escribe un "Prefijo del nombre de tabla" (ejemplo: `pm2_`), las tablas se crean con otro nombre. Los nombres que se ven en la pantalla no cambian.
- Al terminar, se abre el panel de Gestión de proyectos. En el menú de la izquierda se añade una entrada "Gestión de proyectos" (desde 1.4.1). Normalmente se abre desde ahí.
- En la configuración inicial también se crea lo siguiente.
    - Grupos de roles: Grupo de administradores de proyectos, Grupo de miembros de proyectos y Grupo de lectores de proyectos
    - Notificación: Notificación de creación/actualización de incidencias (campana)
    - Prioridades (Urgente, Alta, Normal, Baja) y resoluciones (Corregida, No se corregirá, No válida, Duplicada, No se puede reproducir, En espera)

Nota: la configuración inicial solo la puede hacer el administrador del sistema.  
Nota: no se crean proyectos ni incidencias de ejemplo.

## Primeros ajustes

La primera vez que se usa, configure en este orden.

1. Añadir a las personas que lo usan a los grupos de roles
2. Crear un proyecto
3. Añadir miembros al proyecto
4. Ajustar los estados, los tipos, etc. al proyecto (también se pueden usar tal cual)
5. Comprobar las notificaciones

### 1. Añadir a las personas que lo usan a los grupos de roles
Las personas que usan Gestión de proyectos tienen que estar en alguno de sus grupos de roles. A quien no está, no le aparece "Gestión de proyectos" en el menú y, al abrirlo, ve un mensaje de que no tiene permiso. Los administradores del sistema pueden usarlo sin estar en ningún grupo.

En "Configuración de administración" → "Grupo de roles", añada usuarios u organizaciones a los grupos siguientes, creados en la configuración inicial. Para más detalles, vea [Grupos de roles](/es/role_group).

| Grupo de roles | Nombre (alfanumérico) | Qué permite hacer |
| --- | --- | --- |
| Grupo de administradores de proyectos | `pm_admin_group` | Puede ver y modificar todos los proyectos e incidencias. También puede modificar las listas de estados, tipos, prioridades, etc. |
| Grupo de miembros de proyectos | `pm_member_group` | Puede añadir y editar incidencias en los proyectos en los que participa. |
| Grupo de lectores de proyectos | `pm_viewer_group` | Solo puede ver los proyectos en los que participa. |

![Grupos de roles](../img/plugin_pm/pm_role_group.png)

Nota: con solo añadir a alguien a un grupo de roles, no ve los proyectos. Haga también "3. Añadir miembros al proyecto".

### 2. Crear un proyecto
- En el panel de Gestión de proyectos, pulse "＋Agregar proyecto". También está en el menú "Proyectos" de la parte superior de la pantalla.
- Escriba "Nombre del proyecto" y "Clave del proyecto", y pulse "Crear".
    - La clave del proyecto se pone delante del número de las incidencias (ejemplo: con `WEB`, `WEB-1`). Empieza por una letra mayúscula, solo admite letras mayúsculas, números y `_`, y tiene 32 caracteres como máximo.
    - Si elige un "Proyecto principal", los proyectos se pueden organizar en niveles.

![Añadir un proyecto](../img/plugin_pm/pm_project_add.png)

- Al crearlo, se abre la pestaña "Configuración" de ese proyecto. Quien lo crea pasa a ser el jefe de proyecto (el responsable).

Nota: pueden crear proyectos las personas que pueden añadir datos a la tabla de proyectos (administradores del sistema, grupo de administradores de proyectos, etc.).

### 3. Añadir miembros al proyecto
En la pestaña "Configuración" del proyecto → "Participantes", decida quién participa y pulse "Guardar".

| Campo | Contenido |
| --- | --- |
| Jefe de proyecto | Es el responsable del proyecto. Puede añadir y editar incidencias y cambiar la configuración del proyecto. |
| Miembros (edición) | Pueden añadir y editar incidencias. |
| Miembros lectores (solo lectura) | Solo pueden ver. |
| Organizaciones miembro (edición) / Organizaciones lectoras (lectura) | Si se añade una organización (equipo), todas las personas de esa organización participan con el mismo permiso. |

![Participantes](../img/plugin_pm/pm_members.png)

- Las personas quitadas de la lista ya no pueden abrir ese proyecto (incluidas sus incidencias y su Wiki) desde el momento en que se guarda.
- Los administradores del sistema y las personas del grupo de administradores de proyectos pueden abrir todos los proyectos aunque no estén en esta lista.
- Pueden cambiar la configuración del proyecto el jefe de proyecto y las personas del grupo de administradores de proyectos (y los administradores del sistema).

### 4. Listas de estados, tipos, etc. (maestros)
Las listas de opciones que se eligen en las incidencias se pueden usar tal cual. Se pueden ajustar al proyecto los nombres, los colores y el orden.

| Lista | Se decide | Dónde se cambia | Valores iniciales |
| --- | --- | --- | --- |
| Estado | Por proyecto | "Configuración" → "Estados" del proyecto | Abierta, En curso, En revisión, Resuelta, Cerrada |
| Tipo de incidencia | Por proyecto | "Configuración" → "Tipos de incidencia" del proyecto | Tarea, Error, Solicitud, Mejora, Otro |
| Categoría | Por proyecto | "Configuración" → "Categorías" del proyecto | (ninguno) |
| Hito | Por proyecto | "Configuración" → "Hitos" del proyecto | (ninguno) |
| Prioridad | Común a todos los proyectos | ⚙ Configuración de Gestión de proyectos → "Opciones de incidencias" | Urgente, Alta, Normal, Baja |
| Resolución | Común a todos los proyectos | ⚙ Configuración de Gestión de proyectos → "Opciones de incidencias" | Corregida, No se corregirá, No válida, Duplicada, No se puede reproducir, En espera |

- Si marca "Cuenta como cerrada" en un estado, las incidencias de ese estado cuentan como "cerradas" en el burndown y al decidir si están vencidas.
- Las filas que están en uso no se pueden eliminar.

![Lista de estados](../img/plugin_pm/pm_status.png)

**⚙ Configuración de Gestión de proyectos** se abre desde "⚙ Configuración", arriba a la derecha de la pantalla de Gestión de proyectos. Es la pantalla de la configuración común a todos los proyectos y solo la pueden abrir los administradores del sistema (a los demás no les aparece "⚙ Configuración").

![Configuración de Gestión de proyectos](../img/plugin_pm/pm_settings.png)

### 5. Notificaciones
Hay 2 tipos de notificación: la campana de arriba a la derecha de la pantalla y el correo.

**Campana (llega sin hacer nada)**
- Cuando una incidencia se registra o se actualiza, o recibe un comentario, llega al responsable, a las personas de "Usuarios a notificar" y a quien creó la incidencia. No llega a la persona que hizo el cambio.
- También llega a las personas elegidas en "Usuarios a notificar" al escribir un comentario y a quienes siguen la incidencia ("Seguir").
- Si en un comentario escribe `@` seguido del nombre de un miembro, llega a esa persona (mención).
- Si marca "Solicitar revisión", a las personas elegidas les llega un aviso con "[Solicitud de revisión]". Cuando la otra persona pulsa "Revisado", llega a quien escribió el comentario.
- No llega a las personas que no tienen permiso para ver la incidencia.

![Comentario y personas a las que avisar](../img/plugin_pm/pm_comment.png)

![Avisos de la campana](../img/plugin_pm/pm_bell.png)

**Correo (se elige al enviar)**  
El correo no se envía automáticamente. Se envía de una de estas dos formas.
- Marque "Notificar también por correo electrónico" al registrar una incidencia o un comentario. A las personas que reciben la campana se les envía el mismo contenido también por correo.
- En la pantalla de la incidencia, con "…Más" → "Notificar por correo electrónico", elija a quién enviarlo y pulse "Enviar". Solo se envía a las personas que tienen permiso para ver la incidencia. Lleva un extracto del cuerpo y el enlace a la incidencia.

![Avisar por correo](../img/plugin_pm/pm_mail.png)

- El correo se envía con la configuración del envío de correo de Exment. Haga antes la [configuración del envío de correo](/es/mailsend_setting).
- Si un usuario no tiene dirección de correo electrónico, no se le envía.
- La notificación de campana "Notificación de creación/actualización de incidencias" se puede ver en la pantalla de [configuración de notificaciones](/es/notify) de Exment.

### 6. Integración con IA y Git (solo si se usan)
Las dos están desactivadas al principio. Gestión de proyectos se usa con normalidad sin ellas.

**Autocompletado con IA**  
En la pantalla de la incidencia aparece el botón "Autocompletar con AI". Al pulsarlo, la IA rellena "Tipo de incidencia", "Categoría" y "Prioridad" si están vacíos. Antes de guardar, una persona puede comprobarlos y corregirlos.
- La IA usa TypeSafe (un servicio externo). El asunto y los detalles de la incidencia se envían a los servidores de TypeSafe. Las direcciones de correo electrónico y los números de teléfono se ocultan antes de enviar.
- El administrador del sistema escribe la clave de API en "Autocompletado con AI (TypeSafe)", en la pantalla de configuración de "Configuración de administración" → "Plugin" → "Exment Plugin PM" (si existe la variable de entorno `TYPESAFE_KEY` del servidor, se usa esa).
- En "Configuración" → "Autocompletado con AI" del proyecto, marque "Usar el autocompletado con AI" y guarde. Con "Probar la conexión" se puede comprobar si conecta.
- Si activa "Autocompletar también el responsable", también se rellena el responsable si está vacío. El responsable no lo elige la IA, sino una regla (el responsable predeterminado de la categoría y, si no lo hay, el miembro con menos incidencias sin cerrar).

![Autocompletado con IA (configuración del proyecto)](../img/plugin_pm/pm_ai.png)

![Autocompletado con IA (configuración del plugin)](../img/plugin_pm/pm_ai_plugin.png)

**Repositorio Git**  
Para cada proyecto se pide la creación de un repositorio Git (Gitea o Forgejo) y se deja listo para usar.
- El administrador del servidor configura el destino de conexión del servidor Git en las variables de entorno del servidor (`PMPORTAL_GIT_PROVIDER`, `PMPORTAL_GIT_API_URL`, `PMPORTAL_GIT_API_TOKEN`, etc.). No se puede configurar desde la pantalla.
- En "Configuración" → "Repositorio Git" del proyecto, pulse "Habilitar Git"; el jefe de proyecto escribe el "Nombre del repositorio" y pulsa "Solicitar repositorio". Si el servidor Git no está configurado, se queda en "Pendiente".
- Cuando el repositorio está creado, cada persona pulsa "Emitir contraseña de clonación HTTP" y recibe su contraseña. La contraseña se muestra una sola vez.

![Repositorio Git](../img/plugin_pm/pm_git.png)

## Cómo se usa
Esta sección describe las pantallas de 1.7.18. Al abrir un proyecto, aparecen las pestañas "Inicio", "Tablero", "Incidencias", "Diagrama de Gantt", "Burndown", "Wiki", "Archivos" y "Configuración". La Wiki, los archivos, los gráficos (diagrama de Gantt y burndown) y las incidencias principales y secundarias se pueden desactivar en "Configuración" → "Funciones habilitadas" del proyecto. Al desactivarlos solo se oculta la pestaña; los datos no se eliminan.

### Incidencias
**La lista (pestaña "Incidencias")**
- La fila de arriba filtra por estado ("Todos", "Sin cerrar" y cada estado del proyecto, con su número).
- Los filtros rápidos de debajo reducen la lista a Vencidas, Hoy, Mañana, Creadas por mí, Siguiendo, No leídas y Pendientes de revisión.
- También se puede filtrar por palabra clave, responsable, tipo, hito, categoría, leídas o no leídas, prioridad y mis incidencias. Con "Guardar filtros", la lista se abre la próxima vez con las mismas condiciones. En "Filtros guardados" también se pueden guardar con un nombre.
- "CSV" descarga todas las incidencias filtradas.
- Si selecciona filas, puede cambiarlas a la vez ("Actualización masiva"). También se puede editar directamente en la lista.
- Las incidencias cerradas hace 30 días o más se ocultan de la lista (archivado). Con "Mostrar" aparecen.

**Crear una incidencia**
- Se crea desde "Agregar incidencia", arriba. La clave de la incidencia es la clave del proyecto y un número (por ejemplo, `WEB-1`).

**Cuerpo, comentarios y archivos adjuntos**
- El cuerpo y los comentarios se escriben con las "Reglas de formato" del proyecto (Markdown o Notación de Backlog. Al principio es Markdown). Hay botones para títulos, negrita, listas, listas de comprobación, tablas, enlaces, etc., y "Vista previa".
- Una imagen pegada con `Ctrl+V` se adjunta tal cual. Los archivos se adjuntan arrastrándolos o con "Adjuntar archivo".
- Los comentarios se escriben desde "Agregar comentario", en la parte de abajo de la pantalla de la incidencia. Junto con el comentario, también se puede cambiar el "Estado", debajo del cuadro del comentario. Al abrir "Cambiar también otros campos" se pueden cambiar otros campos. `Ctrl+Enter` lo registra.
- Con `@` se elige un miembro, con `#` una incidencia y con `~` un archivo adjunto.
- Los comentarios y el historial de cambios se pueden cambiar a "Solo comentarios".

**Leído y no leído**
- Las incidencias que no ha leído aparecen como no leídas (en negrita) en la lista. Al abrir una incidencia, queda como leída. Con clic derecho en una fila, la marca como leída o no leída a mano. En la incidencia se ve quién la ha leído.
- Desde 1.7.18: una incidencia que abrió desde la lista sigue leída al volver a la lista. Lo que marcó usted (abrir, o marcar a mano) se mantiene durante un minuto aunque se actualice la lista. Después vuelve a valer la respuesta del servidor.

### Incidencias principales y secundarias
- En la edición de la incidencia, pulse "Establecer incidencia principal" y busque por clave o asunto. También se puede crear desde "Agregar incidencia secundaria" en la pantalla de la incidencia.
- En la pantalla de la incidencia principal aparece el cuadro "Incidencias secundarias", con cuántas están cerradas. El "Árbol" de la lista también las muestra como principales y secundarias.
- La incidencia principal tiene que ser del mismo proyecto.
- Las incidencias principales y secundarias pueden llegar a **5 niveles** (una incidencia, su hija, la hija de esa…) (desde 1.7.18 / requiere Exment 7.2.6). Antes solo había un nivel.
- El número de niveles se puede cambiar en la configuración del plugin: "Incidencias" → "Niveles de incidencias", de 2 a 10. El valor inicial es 5.
- Una incidencia solo no puede ser principal en estos 2 casos: si crearía un bucle (ponerla bajo una de sus propias hijas) y si esa incidencia (o la más profunda por debajo de ella) quedaría por debajo del número de niveles. El mensaje indica cuál de los dos es. En la pantalla para elegir la incidencia principal solo aparecen las que se pueden elegir.
- Una incidencia con hijas también se puede mover bajo otra incidencia del mismo proyecto. Sus hijas van con ella (solo si caben en el número de niveles). Moverla a otro proyecto sigue sin poderse, como hasta ahora.
- Si reduce el número de niveles, las incidencias que ya son más profundas se quedan como están. Solo se comprueba al poner una incidencia principal nueva.
- El "Árbol" de la lista muestra todos los niveles (sangría, abrir y cerrar). Una incidencia con hijas muestra "Progreso de las hijas" N % junto a su propio porcentaje de progreso: la media del progreso de las incidencias de debajo que no tienen hijas (una cerrada cuenta como 100 %). Solo se muestra; no se guarda.
- El diagrama de Gantt muestra los niveles más profundos con sangría con Exment 7.2.6. El tablero no cambia (la tarjeta muestra su incidencia principal).
- Una incidencia con hijas no se puede eliminar ni mover a otro proyecto. Quite antes la incidencia principal de las hijas.
- Si se desactiva "Incidencias principales y secundarias" en el proyecto, no se puede indicar la incidencia principal.

### Tablero, diagrama de Gantt, hitos y burndown
- **Tablero**: las incidencias en una columna por estado. Al arrastrar una tarjeta, cambia el estado. Las columnas salen de la lista de estados del proyecto. Usa la [vista kanban](/es/view_kanban) de Exment.
- **Diagrama de Gantt**: una barra desde la fecha de inicio hasta la fecha de vencimiento. El color es el estado y el avance es el porcentaje de progreso; se agrupa por hito. Usa la [vista de diagrama de Gantt](/es/view_gantt) de Exment.
- El tablero y el diagrama de Gantt usan las vistas de incidencias que crea la configuración inicial ("Kanban (por estado)" y "Diagrama de Gantt"). Si se elimina la vista, la pestaña explica cómo crearla.
- **Hitos**: se crean en "Configuración" → "Hitos" del proyecto y se ponen en las incidencias. En "Inicio" aparecen los días que quedan para cada hito.
- **Burndown**: al elegir un hito, se muestra el número de incidencias pendientes con una línea del plan, una línea real y una previsión. También se muestra si con el ritmo actual se llega al vencimiento. No aparece si ninguna incidencia tiene ese hito. Se cuentan como cerradas las incidencias en un estado con "Cuenta como cerrada".

### Notificaciones
- Para las reglas de la campana y del correo, vea "5. Notificaciones" más arriba. La campana llega sin hacer nada; el correo se envía con "Notificar también por correo electrónico" o "Notificar por correo electrónico".
- **También por correo o Teams (para cada persona)** (desde 1.7.18; Teams requiere Exment 7.2.6): cada persona elige en "Avisos", en la barra superior del portal, si recibe los avisos de las incidencias (incidencia nueva, cambio, comentario), además de la campana, por correo, por Teams o por ambos. Para quien todavía no ha elegido, vale el ajuste del plugin "Forma de recibir por defecto" (al principio, solo la campana).
- El correo y el mensaje de Teams tienen el mismo aspecto: el título con la clave de la incidencia en negrita (Se actualizó una incidencia (KEY)), el enlace a la incidencia, el asunto y lo que cambió en una lista numerada. El correo es HTML (con parte de texto) o texto, según la configuración de correo de Exment. "Notificar también por correo electrónico" sigue enviando correo a todas las personas que reciben la campana, como hasta ahora. El formato es el mismo.
- Para Teams hace falta Exment 7.2.6 o posterior. Active "Notificaciones de Teams (chat personal)" en [Gestión de funciones](/es/feature) y escriba la dirección del flujo de trabajo de Teams en la configuración del sistema (vea "[Notificar al chat personal de Teams](/es/notify_teams)"). Con un Exment anterior, solo hay correo.

### Archivos y Wiki
- **Archivos**: los archivos adjuntos de las incidencias, la Wiki y el proyecto en una sola lista (nombre, actualizado por, fecha de actualización, ubicación). Los archivos que se arrastran aquí se guardan como archivos adjuntos del proyecto.
- **Espacio de trabajo del servidor de archivos** (desde 1.7.18 / requiere Exment 7.2.6): en la pestaña "Archivos" se puede usar, en lugar de la lista de adjuntos, el espacio de trabajo del proyecto. Es el [servidor de archivos](/es/file_server) de Exment (carpetas, subida, enlaces para compartir, versiones, búsqueda, copiar enlace, abrir en Office). No se usa hasta que un administrador del sistema lo activa en "Archivos de la gestión de proyectos (servidor de archivos)" de [Gestión de funciones](/es/feature). Hace falta que el servidor de archivos se pueda usar.
- El administrador del proyecto, en "Configuración" → "Servidor de archivos" del proyecto, crea un espacio de trabajo o elige uno que él gestiona. Hay uno por proyecto. En un sitio donde solo los administradores del sistema pueden crear espacios de trabajo, el administrador del sistema lo crea y da al administrador del proyecto el permiso de gestión, y el administrador del proyecto lo elige.
- Los permisos del nivel superior siguen al proyecto: los administradores, gestión; los miembros y las organizaciones miembro, edición; los lectores y las organizaciones lectoras, lectura. Se vuelven a poner cada vez que cambian las personas del proyecto. También se pueden volver a poner con el botón "Volver a ajustar los permisos al proyecto". Los permisos puestos aparte en una carpeta del servidor de archivos se mantienen.
- La pestaña muestra la pantalla del servidor de archivos tal cual. Con "Abrir en el servidor de archivos" se abre en grande. Los adjuntos de las incidencias, la Wiki y el proyecto siguen apareciendo debajo, como hasta ahora; no se mueven. Aunque quite la vinculación, el espacio de trabajo y los archivos no se eliminan.
- Los archivos de Word, Excel y PowerPoint se abren con "Ver" si está instalado [Groupware](https://github.com/exceedone/exment-plugins/tree/main/groupware) (vea la tabla de "Qué permite hacer").
- **Wiki**: las páginas del proyecto se crean con "Agregar". Una página con página madre aparece debajo de ella, en forma de árbol, en la lista de la izquierda. Tienen "Editar", "Historial" y "Archivos adjuntos", y también se les pueden poner etiquetas.

### Importar desde Backlog (ExmentPMBacklog)
Otro plugin, "Exment Plugin PM Backlog 連携" (`ExmentPMBacklog`), importa cada cierto intervalo las incidencias, los comentarios, los adjuntos, la Wiki, los archivos compartidos y las solicitudes de extracción (pull requests) de un proyecto de Backlog en un proyecto de Gestión de proyectos. Backlog es el original, y va en un solo sentido, de Backlog a Exment. Para la configuración, la dirección de la sincronización, el intervalo, qué pasa con lo eliminado y cómo detenerla, vea [Importación de Backlog](/es/plugin_pm_backlog).

## Actualización
- Descargue el zip de la versión nueva y cárguelo con los mismos pasos que en la instalación. El plugin se sustituye y los datos se conservan.
- Como administrador del sistema, abra "⚙ Configuración" de Gestión de proyectos y mire "Actualización de la estructura de datos". Cuando hace falta una actualización, solo a los administradores les aparece "Hay una actualización de la estructura de datos disponible" en la parte superior de la pantalla (desde 1.6.4). Al pulsarlo, se abre la pantalla de configuración.
    - Si dice "La estructura ya está actualizada.", no hay que hacer nada.
    - Si dice "Es necesario actualizar la estructura de datos.", haga una copia de seguridad de la base de datos y después pulse "Ejecutar actualización". Esta actualización no se puede deshacer.

![Actualización de la estructura de datos](../img/plugin_pm/pm_upgrade.png)

- Si lo instaló desde "Gestión de funciones" en Exment v7.2.1 o posterior, cuando hay una versión nueva aparece un aviso en "Gestión de funciones". Se actualiza con "Actualizar a esta versión" y, si no funciona bien, se puede volver atrás con "Volver a la versión anterior (○○)" ([Lista de plugins oficiales y paquetes](/es/plugin_official)). Después de ejecutar la actualización de la estructura de datos, la estructura no vuelve atrás.

Nota: en Exment SaaS, vea también [En Exment SaaS](/es/plugin_pm?id=en-exment-saas).

### Al pasar a 1.4.0 (si tiene instalado PmPortal o ExmentPluginPM)
En 1.4.0, el nombre interno cambió a `ExmentPM` y la dirección, a `/plugins/exment_pm`. En un Exment que ya tiene instalado PmPortal (hasta 1.2.0) o ExmentPluginPM (1.3.0), si se carga el zip tal cual, se detiene con el mensaje de que el UUID existe pero el nombre del plugin no es correcto. Haga una sola vez los pasos de ["Migración a ExmentPM" del README](https://github.com/exceedone/exment-plugins/blob/main/project-management/README.md#moving-to-exmentpm-from-pmportal-or-exmentpluginpm--exmentpm-への移行). Los enlaces y los marcadores a la dirección antigua (`/plugins/pm_portal/...`) dejan de poder abrirse.

Nota: en Exment SaaS lo hace todo el operador del servicio, así que los usuarios no tienen que hacer nada.

Nota: desde v1.2.0, la función de migración de datos está dentro de este plugin. Si con una versión anterior había instalado aparte el plugin de migración de datos, puede eliminarlo en "Configuración de administración" → "Plugin" después de actualizar.

## Migración desde otro Exment
Un proyecto se puede pasar a otro Exment con sus incidencias, su Wiki, sus comentarios, su historial de cambios y sus archivos adjuntos.  
Se usa "Migración de datos" de "⚙ Configuración de Gestión de proyectos", tanto en el origen como en el destino. **Solo los administradores del sistema** pueden usarla.

![Migración de datos](../img/plugin_pm/pm_migrate.png)

### Antes de empezar
- Instale este plugin tanto en el origen como en el destino y termine la configuración inicial. Si es posible, use la misma versión en los dos.
- En el destino, las tablas de proyectos, incidencias, Wiki, hitos, categorías, etc. deben estar **vacías** (porque los números se conservan tal cual). Está pensado para pasar los datos a un Exment recién preparado.
- Cree antes los usuarios en el destino.
- Solo se admiten las bases de datos MySQL y MariaDB.
- Haga una copia de seguridad de la base de datos del destino.

### 1. Exportación (se ejecuta en el origen)
- Marque los proyectos que quiere pasar. En los proyectos con padre e hijos, elija también el padre.
- Al pulsar "Exportar ZIP", se descarga `pm-migrate-fecha-hora.zip`.
- Las contraseñas de Git y los registros de la IA no se exportan.

### 2. Importación (se ejecuta en el destino)
1. En "Archivo de migración (ZIP)", elija el ZIP exportado.
2. En "Correspondencia de usuarios", escriba en qué usuario del destino se convierte cada usuario del origen. Una persona por línea, con la forma `código de usuario antiguo=código de usuario nuevo`. La línea `*=código de usuario` se usa para todas las personas no escritas.
    ```
    yamada=t.yamada
    sato=h.sato
    *=admin
    ```
    Aquí se sustituyen el responsable, los miembros, quien escribió los comentarios, quien hizo los cambios del historial, etc. Si escribe un código de usuario que no existe en el destino, se produce un error.
3. En "Datos maestros (estados, tipos de incidencia, prioridades, resoluciones)", elija qué se hace cuando en el destino hay filas con otro contenido.
    - Detenerse si en el destino hay filas con otro contenido (valor inicial)
    - Eliminar las filas del destino y sustituirlas por el contenido del origen
4. Pulse "Solo comprobar (sin escribir)". Aparecen el número de datos que se van a escribir y los errores y avisos.
5. Si no hay problemas, marque "He hecho una copia de seguridad de la base de datos de destino y he confirmado…" y pulse "Ejecutar (escribir datos)".
    - Si hay errores, no se escribe.
    - Si falla a mitad, se cancela todo.

Nota: los `@nombre de usuario` escritos dentro de los comentarios no se reescriben.  
Nota: los permisos de las organizaciones no se pasan. Compruebe "Participantes" del proyecto en el destino.

## En Exment SaaS
En Exment SaaS (`*.exments.com`) no hace falta descargar ni cargar el zip.

1. El administrador del sistema del inquilino pulsa "Usar (instalar)" en Gestión de proyectos, dentro de "Plugins oficiales gratuitos" de "Configuración de administración" → "[Gestión de funciones](/es/feature)". La instalación y la configuración inicial (crear las tablas) se hacen automáticamente.
2. Abra "Gestión de proyectos" en el menú de la izquierda (`/plugins/exment_pm`). Lo demás es igual que en [Primeros ajustes](/es/plugin_pm?id=primeros-ajustes).

- La dirección es `https://(nombre del inquilino).exments.com/plugins/exment_pm` (no lleva `/admin`).
- El paso a una versión nueva lo hace el operador del servicio. Al hacerlo, el operador también actualiza la estructura de datos, así que el administrador del inquilino no tiene que pulsar "Ejecutar actualización".

## Preguntas frecuentes y puntos donde es fácil tropezar

### "Gestión de proyectos" no aparece en el menú o aparece que no tiene permiso
Ese usuario no está en ningún grupo de roles de Gestión de proyectos. El administrador del sistema debe añadirlo, en "Configuración de administración" → "Grupo de roles", al grupo de administradores de proyectos, al grupo de miembros de proyectos o al grupo de lectores de proyectos ([Añadir a las personas que lo usan a los grupos de roles](/es/plugin_pm?id=_1-añadir-a-las-personas-que-lo-usan-a-los-grupos-de-roles)).

### La pantalla se abre, pero no aparece el proyecto
El usuario no está en "Participantes" de ese proyecto. El jefe de proyecto o el administrador del sistema debe añadirlo en "Configuración" → "Participantes" y guardar.

### Hay dos "Gestión de proyectos" en el menú
Al instalar por primera vez una versión hasta 1.4.0, también se creaba una carpeta "Gestión de proyectos" para abrir las tablas internas (proyectos, incidencias, hitos y categorías). Si actualiza a 1.4.1 y pulsa "Actualización de la estructura de datos", esa carpeta y los menús creados por el plugin se quitan (los menús añadidos por el administrador se conservan). Las pantallas de las tablas y los datos se conservan tal cual.

### No se encuentra "⚙ Configuración"
"⚙ Configuración" (la configuración de Gestión de proyectos) solo aparece a los administradores del sistema. La configuración de cada proyecto se hace en la pestaña "Configuración" del proyecto.

### Después de actualizar, la pantalla se ve mal o no aparecen las funciones nuevas
Compruebe "⚙ Configuración" → "Actualización de la estructura de datos". Si aparece "Es necesario actualizar la estructura de datos.", haga una copia de seguridad y después pulse "Ejecutar actualización". Desde 1.6.4, cuando hace falta una actualización, solo a los administradores les aparece "Hay una actualización de la estructura de datos disponible" en la parte superior de la pantalla.

### El correo no llega
- El correo no se envía automáticamente. Marque "Notificar también por correo electrónico" o envíelo con "Notificar por correo electrónico".
- Compruebe que la [configuración del envío de correo](/es/mailsend_setting) de Exment esté hecha y que el usuario destinatario tenga dirección de correo electrónico.

### En la configuración inicial, las tablas aparecen en rojo
Ya existen tablas con el mismo nombre. Escriba un "Prefijo del nombre de tabla" y créelas con otro nombre.

### Al pasar a 1.4.0, los enlaces anteriores no se abren
En 1.4.0, la dirección cambió de `/plugins/pm_portal` a `/plugins/exment_pm` (en un sitio cuya URL lleva "/admin", de `/admin/plugins/pm_portal` a `/admin/plugins/exment_pm`). Los enlaces y los marcadores a la dirección antigua dan "404 not found". El menú, la campana y los correos que se envían a partir de ahora ya usan la dirección nueva. Los enlaces escritos en el cuerpo de las incidencias, en los comentarios y en la Wiki se pueden reescribir con `tools/rewrite-old-links.php` del [README](https://github.com/exceedone/exment-plugins/blob/main/project-management/README.md).

### El nombre del plugin es distinto (PmPortal, ExmentPluginPM)
Es el mismo plugin. El nombre cambió así: PmPortal (hasta 1.2.0) → ExmentPluginPM (1.3.0) → ExmentPM (desde 1.4.0). Para pasar a 1.4.0 un Exment que lo tiene instalado con el nombre antiguo, vea [Al pasar a 1.4.0](/es/plugin_pm?id=al-pasar-a-1-4-0-si-tiene-instalado-pmportal-o-exmentpluginpm).

## Temas relacionados
- [Plugin](/es/plugin)
- [Grupos de roles](/es/role_group)
- [Configuración del envío de correo](/es/mailsend_setting)
- [Notificación](/es/notify)
- [README (GitHub)](https://github.com/exceedone/exment-plugins/blob/main/project-management/README.md)

## Página siguiente
[Mesa de soporte](/es/plugin_support_desk)
