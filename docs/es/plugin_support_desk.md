# Mesa de soporte (plugin oficial)
"Mesa de soporte" es un **plugin oficial** de Exment para el soporte de TI y la mesa de ayuda. Gestiona con "tickets" las solicitudes de los clientes (correo, formulario de recepción, teléfono) y los problemas encontrados por la monitorización o los registros de errores, y **comparte el avance con el cliente sin iniciar sesión**. Es gratuito.  
Esta página es para los administradores del sistema que instalan y configuran Mesa de soporte, y para los agentes que atienden los tickets cada día.

- Código fuente y explicación: [exceedone/exment-plugins (support-desk)](https://github.com/exceedone/exment-plugins/tree/main/support-desk)
- Licencia: GPL-3.0 (la misma que Exment)
- Nombre que aparece en la lista de plugins: Exment Plugin Support Desk（サポートデスク）. El nombre interno es `ExmentSupportDesk` y la URL es `/plugins/exment_support_desk`.

![Bandeja de entrada del agente](../ja/img/plugin_support_desk/sd_desk.png)

## Qué permite hacer
| Ámbito | Qué permite hacer |
| --- | --- |
| Pantalla del agente | Una **bandeja de entrada** propia (3 columnas: tipos de bandeja con su número de tickets, lista de tickets, y conversación y campos). Al cambiar de ticket no se recarga la página. Atajos de teclado (`J`/`K` arriba y abajo, `R` responder, `N` nota interna, `Ctrl+Enter` enviar, `A` me lo asigno, `E` resolver, `?` lista), guardado automático de borradores, modo oscuro y vista para teléfono |
| Recepción | **Correo** (se recibe por IMAP cada 5 minutos; admite ISO-2022-JP, Shift_JIS y archivos adjuntos), **formulario de recepción** (sin iniciar sesión; primero se proponen las FAQ), **teléfono y visitas** (los registra el agente), **monitorización y registros de errores** (API; el mismo error se agrupa en 1 ticket y se cuentan las veces), **vencimientos de los activos de TI** (se abre un ticket automáticamente cuando se acerca el vencimiento del mantenimiento, las licencias, los dominios o los certificados) |
| Conversación | Las respuestas llegan al cliente por correo y, si el cliente responde a ese correo, su respuesta entra en el mismo ticket. La parte citada se quita automáticamente. Las **notas internas** no las ve el cliente. Junto al cuadro de respuesta aparecen las **plantillas** y las **propuestas de la base de conocimiento** |
| Evitar la atención duplicada | Si otro agente está escribiendo una respuesta en el mismo ticket, se ve en la pantalla |
| Compartir con el cliente | **Enlaces sin inicio de sesión** (solo se ve ese ticket; caducidad y revocación; registro de aperturas). Para los tickets importantes, **código de verificación** (6 dígitos por correo). Los clientes que inician sesión usan el **portal de clientes** (el administrador de una empresa ve todos los tickets de su empresa) |
| SLA | Objetivos de primera respuesta y de resolución por cliente y por prioridad. **Se calculan teniendo en cuenta el horario laboral y los festivos** y **se detienen mientras se espera la respuesta del cliente**. Cuando el plazo se acerca o se supera, se avisa al agente |
| Automatización | Asignación automática al responsable de cada tipo o al agente con menos tickets en curso. Recordatorio mientras se espera respuesta → resolución automática → cierre automático. Al resolver, se pregunta al cliente su satisfacción (5 niveles) |
| Base de conocimiento (FAQ) | Los artículos publicados aparecen en la página de FAQ para los clientes y en el formulario de recepción. Desde un ticket se puede crear el borrador de un artículo con un clic |
| Activos de TI | Se registran los PC, los servidores, las licencias, etc. del cliente y se enlazan con los tickets |
| Informes | Recepción, resolución, porcentaje de cumplimiento del SLA, tiempo hasta la primera respuesta, satisfacción, etc. **Comparación entre las horas de trabajo y las horas contratadas por cliente** (para el informe mensual), CSV |
| Búsqueda | Coincidencia parcial en el asunto, el cuerpo, la conversación, el correo y el número. Los espacios significan AND; en las etiquetas se puede elegir AND u OR |
| Personalización | Todo son tablas de Exment, así que los campos, las pantallas, las listas, los flujos de trabajo y la API se pueden cambiar en las pantallas de Exment. También incluye un tablero (kanban) de tickets |

## Para qué empresas y equipos es adecuado
- Departamentos de sistemas internos o empresas que se ocupan de la TI de sus clientes (MSP, empresas de mantenimiento) que quieren recibir consultas, solicitudes e incidentes en una sola ventanilla.
- Lugares donde las solicitudes que llegan por correo se pierden, no se sabe quién respondió o cuesta contar al cliente cómo va su solicitud.
- Lugares que quieren ver las alertas de la monitorización (Zabbix, Mackerel, etc.) y los activos de TI del cliente (PC, servidores, licencias) junto con los tickets.

## Flujo de trabajo
```
Cliente: hace una solicitud por correo, formulario de recepción o teléfono (las alertas de monitorización también se reciben automáticamente)
  → ticket nuevo en la bandeja de entrada (el tipo, el cliente, el SLA y el responsable se deciden automáticamente)
Agente: responde / escribe una nota interna → espera la respuesta del cliente (el reloj del SLA se detiene)
  → lo resuelve → se pregunta al cliente su satisfacción → al cabo de un tiempo se cierra automáticamente
Cliente: ve el avance cuando quiere, con el enlace sin inicio de sesión o en el portal de clientes
Administrador: ve en los informes la recepción, la resolución, el cumplimiento del SLA y las horas de trabajo por cliente
```

## Requisitos
- Exment 7.2 o superior (PHP 8.2 o superior; Mesa de soporte 1.3.5 o superior). No hacen falta extensiones de PHP adicionales.
- Para recibir correo hace falta un buzón de recepción (IMAP). El envío usa la [configuración del envío de correo](/es/mailsend_setting) de Exment.
- Los procesos automáticos (recepción de correo, SLA, espera de respuesta, cierre y vencimientos de los activos) se ejecutan cada 5 minutos. Configure la [programación de tareas](/es/additional_task_schedule).
- Las pantallas están en japonés, inglés, alemán, español, coreano, vietnamita y chino simplificado, según el idioma de Exment de cada usuario (inglés desde la 1.2.0; los demás desde la 1.3.0).

## Instalación
1. Instale el plugin. Desde Exment v7.2.1 se hace desde "Gestión de funciones"; en versiones anteriores, cargando el zip. Vea [Lista de plugins oficiales y paquetes](/es/plugin_official).
2. En Exment v7.2.1 o posterior, active "Mesa de soporte: panel del agente" en "Configuración de administración" → "[Gestión de funciones](/es/feature)" (mientras está desactivado, tampoco se puede abrir la pantalla de instalación). Para la pantalla del agente se pueden elegir los grupos de roles que pueden usarla. Si va a usar la ventanilla del cliente (`/support`), la recepción de correo y la apertura de tickets desde la monitorización, active también "Mesa de soporte: portal de clientes" (solo funciona cuando la pantalla del agente está activada).
   - En un sitio recién instalado, las dos están desactivadas al principio. En los sitios que ya usaban Mesa de soporte antes de que existiera Gestión de funciones, las dos siguen activadas.
   - Si pone la pantalla del agente en "no usar", también desaparece "Mesa de soporte" del menú. Las tablas (tickets, etc.) se conservan como datos y se pueden abrir como tablas normales de Exment con la URL (`/data/sd_ticket`, etc.) o desde "Configuración de administración" → "Tabla personalizada". Si quiere mostrarlas en el menú, añada las tablas en "Configuración de administración" → "Menú". Si no quiere que se vean, quite los permisos de las tablas en los grupos de roles.
3. Abra "Mesa de soporte" en el menú (o `/plugins/exment_support_desk`) y pulse "Instalar". Se crean las tablas, los menús, los permisos, los SLA, los tipos, las plantillas e incluso ejemplos de FAQ.
   - En el menú de la izquierda solo hay una entrada, "Mesa de soporte" (al abrirla, aparece la bandeja de entrada). La tabla de tickets, la base de conocimiento, los clientes, los contactos, los activos de TI y las plantillas se abren desde el menú de la parte superior de la bandeja de entrada; todas las tablas (también los tipos de ticket y los SLA) se abren desde "Tablas y permisos" de "Configuración".
   - La carpeta "ITサポート" de las versiones hasta 1.0.6 (la bandeja de entrada y 8 tablas) se reúne en una sola entrada la primera vez que se abre la bandeja de entrada después de actualizar a 1.0.7. Los menús añadidos por el administrador se conservan.
4. En "Configuración", escriba el buzón de recepción (IMAP) y la dirección de la ventanilla, guarde y pulse "Probar la conexión IMAP". Si va a usar la recepción de correo, escriba también "Comprobación del remitente" y "Nombre del servidor de recepción" (el primer nombre de Authentication-Results de los correos recibidos). Hasta que lo escriba, los tickets que llegan por correo se marcan como "posible suplantación".
5. Añada a los agentes al grupo de roles "サポートデスク 担当者". Añada a los clientes que inician sesión a "サポートデスク お客様" y enlácelos con "Usuario de Exment" de "Contactos de clientes".
6. Indique a los clientes la URL de la ventanilla (`https://su-exment/support`).

## Cómo se usa

### La bandeja de entrada
Abra "Mesa de soporte" en el menú para ver la bandeja de entrada. La pantalla tiene 3 columnas.

| Columna | Contenido |
| --- | --- |
| Izquierda | Los tipos de bandeja con su número de tickets: Pendientes, Míos, Sin asignar, El cliente respondió, SLA en riesgo / incumplido, Esperando al cliente, En espera, Monitorización, Error, Resueltos, Cerrados, Todos. Debajo aparecen si la recepción de correo está activada o desactivada y la hora en que se ejecutó por última vez el proceso automático |
| Centro | La lista de tickets. Se puede buscar por asunto, cuerpo, conversación, correo y número. Se puede filtrar (estado, prioridad, responsable, cliente, tipo y etiquetas) y elegir el orden (vencimiento más cercano, prioridad, más recientes, más antiguos o última actualización). Si selecciona varios tickets, puede cambiar a la vez el estado, la prioridad o el responsable |
| Derecha | La conversación del ticket seleccionado y el cuadro de respuesta. A su derecha: los campos (estado, prioridad, responsable, tipo, cliente, etiquetas, "Mostrar al cliente", "Código de verificación para abrir"), el SLA, el cliente, el enlace del cliente, la base de conocimiento, los archivos, los tickets del mismo cliente y la fusión de tickets |

| Tecla | Acción |
| --- | --- |
| `J` / `K` | Ticket siguiente / anterior |
| `/` | Buscar |
| `R` | Responder al cliente |
| `N` | Nota interna |
| `Ctrl` + `Enter` | Enviar |
| `A` | Asignármelo |
| `E` | Resolver |
| `\` | Mostrar u ocultar la columna derecha |
| `?` | Lista de atajos |
| `Esc` | Cerrar o salir del campo de texto |

Las llamadas, las visitas y los problemas encontrados dentro de la empresa se registran desde "Tickets" en el menú de arriba (si elige "Correo de confirmación", se envían al cliente el número del ticket y el enlace).

### El flujo de los tickets
Hay 6 estados:

Nuevo → Abierto → Esperando al cliente / En espera (interno) → Resuelto → Cerrado

<svg class="flow" viewBox="0 0 760 170" role="img" aria-label="Flujo de los estados de un ticket">
<title>De Nuevo a Abierto. De Abierto pasa a Esperando al cliente o En espera, y vuelve a Abierto. De Abierto a Resuelto, y de Resuelto a Cerrado a los 7 días. Si el cliente escribe, vuelve a Abierto</title>
<defs><marker id="sd1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="20" width="120" height="60" rx="8"/><text x="70" y="44">Nuevo</text><text class="sub" x="70" y="64">Correo, formulario</text>
<rect class="box main" x="180" y="20" width="130" height="60" rx="8"/><text x="245" y="44">Abierto</text><text class="sub" x="245" y="64">El agente responde</text>
<rect class="box" x="180" y="110" width="130" height="50" rx="8"/><text x="245" y="130">Esperando, en espera</text><text class="sub" x="245" y="148">Aviso a 3 días, resuelto a 7</text>
<rect class="box" x="370" y="20" width="130" height="60" rx="8"/><text x="435" y="44">Resuelto</text><text class="sub" x="435" y="64">Pregunta satisfacción</text>
<rect class="box" x="560" y="20" width="130" height="60" rx="8"/><text x="625" y="44">Cerrado</text><text class="sub" x="625" y="64">7 días tras resolver</text>
<path class="line" marker-end="url(#sd1)" d="M130 50H178"/>
<path class="line" marker-end="url(#sd1)" d="M225 80V108"/>
<path class="line" marker-end="url(#sd1)" d="M265 108V82"/>
<path class="line" marker-end="url(#sd1)" d="M310 50H368"/>
<path class="line" marker-end="url(#sd1)" d="M500 50H558"/>
<path class="line" marker-end="url(#sd1)" d="M435 20V8H245V18"/>
<text class="sub" x="340" y="14">Si el cliente escribe, vuelve a Abierto</text>
</svg>

- Los tickets que llegan por correo o por el formulario de recepción empiezan como "Nuevo". Cuando el agente responde al cliente, pasan a "Abierto". Los tickets que registra un agente empiezan como "Abierto".
- Con "Estado después de enviar" del cuadro de respuesta, el estado cambia al enviar (por ejemplo, "Esperando al cliente" después de hacer una pregunta al cliente).
- Si el cliente escribe en un ticket que está en "Esperando al cliente", "Resuelto" o "Cerrado", vuelve a "Abierto". Si escribe más de 14 días después del cierre, se crea un ticket nuevo que hace referencia al anterior.
- Si el cliente no responde a un ticket en "Esperando al cliente", se le envía un correo de recordatorio 3 días después de la última respuesta, y el ticket pasa a "Resuelto" a los 7 días.
- Un ticket también se puede pasar a "Resuelto" con la tecla `E`, con el estado de la columna derecha o con "Está solucionado" en la página del enlace del cliente. Al resolverlo, se pregunta al cliente su satisfacción (5 niveles).
- 7 días después de "Resuelto", el ticket pasa a "Cerrado".
- Los números de días se cambian en "Automatización" de "Configuración" (con 0 no se avanza automáticamente).

### Respuestas y notas internas

![Conversación del ticket (lo que escribe el cliente, nota interna y respuesta)](../ja/img/plugin_support_desk/sd_ticket.png)
- Lo que se envía con "Respuesta al cliente" del cuadro de respuesta llega al cliente por correo. Delante del asunto se pone el número del ticket (por ejemplo, `[SUP-00012]`) y se incluye el enlace del avance. También se puede añadir CC.
- Las "Nota interna" no las ve el cliente. Tampoco se envía correo.
- En cada respuesta se puede escribir el tiempo de trabajo (minutos). Se suma por cliente y se compara con las horas contratadas.
- Cuando el cliente responde al correo tal cual, la respuesta entra en el mismo ticket, que se encuentra por el número del asunto o por el correo al que responde (Message-ID). La parte citada se quita. Los correos que no son de quien hizo la solicitud, de alguien en CC o de alguien de la misma empresa no entran en el mismo ticket.
- Si otro agente está escribiendo una respuesta en el mismo ticket, se ve en la pantalla.

### Asignación
- Elija a la persona en "Responsable" de la columna derecha. Con la tecla `A`, usted pasa a ser el responsable. Si envía una respuesta o una nota interna en un ticket sin responsable, quien la envía pasa a ser el responsable.
- Para la asignación automática, elija en "Cómo se elige el responsable" de "Configuración":
    - "Primer responsable" de cada tipo (valor inicial): la persona indicada en cada tipo de ticket.
    - Si el tipo no lo decide, la persona con menos tickets en curso: dentro del grupo de roles "サポートデスク 担当者", el agente con menos tickets sin terminar.
    - No elegir automáticamente

### Plazos (SLA)
- Cada ticket tiene "Vencimiento de la primera respuesta" y "Vencimiento de la resolución". Los objetivos se fijan en la tabla "SLA", por prioridad (Urgente, Alta, Normal, Baja): la primera respuesta en minutos y la resolución en horas.
- Si el cliente no tiene SLA, se usa el SLA marcado con "Usar como predeterminado". La instalación crea "標準" (estándar, se cuenta solo el horario laboral) y "プレミアム（24 時間）" (premium, 24 horas).
- Un SLA con "Contar solo en horario laboral" se calcula con los días laborables, las horas y los festivos de "Horario laboral (reloj del SLA)" de "Configuración". Los festivos de Japón de este año y del siguiente se añaden en la instalación. Añada a mano los de fin de año y otros.
- Mientras el ticket está en "Esperando al cliente", el reloj se detiene, y el plazo de resolución se alarga el mismo tiempo que estuvo detenido.
- Cuando queda poco tiempo (menos de una cuarta parte del total o menos de 30 minutos) y cuando se supera el plazo, se avisa al responsable con la campana y por correo. Si no hay responsable, se avisa a todos los agentes.

### Plantillas y base de conocimiento
- Si elige en "Plantillas…" del cuadro de respuesta, el texto entra en el cuerpo. `{name}` (el nombre del cliente), `{ticket_no}`, `{subject}` y `{link}` se sustituyen por los valores del ticket. Si la plantilla tiene un estado, también cambia "Estado después de enviar". Las plantillas se añaden desde "Plantillas" en el menú de arriba.
- En "Base de conocimiento" de la columna derecha aparecen los artículos que coinciden con el asunto. También se puede buscar. Al pulsar un artículo, entra en la respuesta: el título y el enlace si es un artículo publicado, y el cuerpo en los demás casos.
- Con "Crear un artículo de conocimiento a partir de este ticket" se crea el borrador de un artículo.

### El lado del cliente
La ventanilla del cliente es `https://su-exment/support` (cuando están activados tanto "Mesa de soporte: portal de clientes" como "Usar" de "Portal de clientes (sin inicio de sesión)" en "Configuración").

| URL | Contenido |
| --- | --- |
| `/support` | La página principal de la ventanilla. Se puede buscar en las FAQ, hacer una solicitud y ver las propias solicitudes |
| `/support/request` | El formulario de recepción (sin iniciar sesión). Son obligatorios el nombre, la dirección de correo, el asunto y el contenido. Hasta 5 archivos (10MB cada uno) |
| `/support/faq` | La base de conocimiento publicada (FAQ) |
| `/support/mine` | Ver las propias solicitudes. Al escribir una dirección de correo, llega por correo un enlace a la lista de solicitudes (vale 7 días) |
| `/support/t/…` | La página de un ticket. Se abre desde el enlace del correo |

- En la página del ticket se ve hasta dónde ha avanzado (recibido, en curso, resuelto, cerrado) y la conversación (las notas internas no aparecen). El cliente puede enviar respuestas y archivos, y también pulsar "Está solucionado".
- El enlace deja de abrirse 30 días después de cerrar el ticket ("Caducidad del enlace" de "Configuración").
- Un ticket con "Código de verificación para abrir" activado en la columna derecha solo se abre después de escribir el código de 6 dígitos que llega a la dirección de correo registrada.
- Cuando un cliente que inicia sesión (grupo de roles "サポートデスク お客様") abre "Mesa de soporte", aparece la lista de sus solicitudes (`/plugins/exment_support_desk/my`). A los contactos del cliente que son "Administrador del cliente" les aparecen todas las solicitudes de la empresa.

### Recepción por correo
- En "Recibir correo (IMAP)" de "Configuración", active "Recibir" y escriba el servidor IMAP, el puerto, el cifrado (SSL/TLS o STARTTLS), el nombre de usuario, la contraseña y la carpeta. La contraseña se guarda cifrada.
- El correo se recibe cada 5 minutos (hasta 50 correos cada vez). También se puede recibir a mano con "Recibir ahora". Se importan los correos no leídos y se marcan como leídos.
- Se pueden importar los correos en ISO-2022-JP y Shift_JIS y los archivos adjuntos (hasta 20 por correo).
- Un correo nuevo se convierte en un ticket "Nuevo", y se envía al cliente el correo de confirmación (número del ticket y enlace). Del asunto se quitan "Re:" y similares. Si el cuerpo contiene palabras como 「至急」「緊急」「止まって」 (urgente, emergencia, se ha detenido), la prioridad pasa a "Alta".
- Si la dirección del remitente es un contacto registrado, el ticket es de ese cliente. Si no, es del cliente cuyos "Dominios de correo" coinciden con el dominio de la dirección, y se crea el contacto. Para los correos de remitentes desconocidos, en "Remitentes desconocidos" se elige entre crear el ticket (sin cliente) o no importarlos.
- Para el tratamiento de las respuestas por correo y de los correos con sospecha de suplantación, vea "Respuestas y notas internas" más arriba y "Reglas de seguridad" más abajo.

## Abrir tickets desde la monitorización y los registros de errores
Crea tickets a partir de los avisos de Zabbix, Mackerel, Prometheus Alertmanager y Azure Monitor, y de los registros de errores de las aplicaciones (desde 1.1.0). El mismo problema se agrupa en 1 ticket y se cuentan las veces; también se puede cerrar con el aviso de recuperación.

```
La herramienta de monitorización envía una alerta
  → /support/intake/alert (se recibe con la clave del emisor)
  → si hay un ticket abierto del mismo problema, se cuenta y se deja una nota / si no, ticket nuevo (al principio no se muestra al cliente)
  → se enlaza el activo de TI por el nombre de host o la dirección IP (el cliente del activo pasa a ser el cliente del ticket)
  → con el aviso de recuperación, nota "Recuperado" (según la configuración, se resuelve o se cierra)
```

La URL de envío es una sola: `https://su-exment/support/intake/alert`. Solo funciona cuando "Mesa de soporte: panel del agente" y "Mesa de soporte: portal de clientes" están los dos activados en Gestión de funciones (si no, devuelve 404).

### 1. Crear un emisor

![Emisores en "Tickets de monitorización y registros de errores" de la configuración](../ja/img/plugin_support_desk/sd_source.png)
1. En "Emisores (una clave por herramienta de monitorización)" de "Configuración" → "Tickets de monitorización y registros de errores" de Mesa de soporte, elija la herramienta de monitorización, escriba un nombre y pulse [Añadir emisor].
2. "Clave" y "Secreto de firma" se muestran una sola vez. Anótelos. Mesa de soporte solo guarda el hash. Si los pierde, pulse [Crear una clave nueva].
3. Decida la configuración del emisor, póngalo en "Usar" y guarde. Un emisor recién creado está en "Sin usar".

| Configuración | Contenido | Valor inicial |
| --- | --- | --- |
| Usar | Si se reciben avisos con esta clave | Sin usar |
| Avisos de recuperación | Solo escribir "Recuperado" / escribirlo y pasar a "Resuelto" / escribirlo y pasar a "Cerrado" | Solo escribir |
| Intermitencia | Si vuelve a ocurrir dentro de estos minutos después de resolver o cerrar, se vuelve a abrir el mismo ticket en lugar de crear uno nuevo (etiqueta "ばたつき", intermitencia). Con 0 no se hace | 30 minutos |
| Activos de TI | Buscar el activo de TI por el nombre de host o la dirección IP y enlazarlo con el ticket | Enlazar |
| Firma | No recibir avisos sin firma (solo genérico y Zabbix) | También se reciben sin firma |
| IP del emisor | Solo se reciben de las direcciones o rangos escritos (por ejemplo, `192.0.2.0/24`). Vacío: desde cualquier lugar | Vacío |

- La clave se puede enviar de 4 formas: el encabezado `X-SD-Key`, `Authorization: Bearer`, la autenticación Basic de la URL (`https://sd:clave@su-exment/support/intake/alert`) y `?key=` en la URL. Si la pone en la URL, puede quedar en los registros de acceso, así que limite también la IP del emisor.
- Al eliminar un emisor, su clave deja de servir en el momento. Los tickets creados se conservan.
- El mismo problema se agrupa en 1 ticket, y se escribe una nota la 2.ª, la 10.ª, la 100.ª y la 1000.ª vez.

### 2. Zabbix (6.0 o posterior)
1. En "Alerts" → "Media types" → "Create media type" de Zabbix, elija el tipo "Webhook" y pegue en el script el contenido de `support-desk/tools/zabbix/exment-support-desk-webhook.js` del plugin.
2. En los parámetros, ponga `sd_url` (la URL de arriba), `sd_key` (la clave), `sd_secret` (el secreto de firma; vacío si no lo usa) y `{EVENT.VALUE}`, `{EVENT.ID}`, `{TRIGGER.ID}`, `{ALERT.SUBJECT}`, `{ALERT.MESSAGE}`, `{HOST.HOST}`, `{HOST.IP}`, `{EVENT.SEVERITY}`, `{EVENT.NSEVERITY}`, `{EVENT.TAGS}`, `{EVENT.OPDATA}`, etc. (la lista de nombres está en la [explicación del plugin](https://github.com/exceedone/exment-plugins/tree/main/support-desk#2-zabbix60-以降)). Si el cliente ya está decidido, ponga el código del cliente en `customer`.
3. Si activa "Process tags", los problemas de Zabbix reciben la etiqueta `sd_ticket` (el número del ticket).
4. Cree en las plantillas de mensajes "Problem" y "Problem recovery", y envíelos con "Operations" y "Recovery operations" de la acción.

Qué se considera el mismo problema: el ID del disparador (trigger).

### 3. Mackerel
1. En "Channels" → "Notification groups" de Mackerel, cree un canal Webhook.
2. En la URL, escriba `https://sd:clave@su-exment/support/intake/alert` (autenticación Basic) o `…/support/intake/alert?key=clave`. Los Webhook de Mackerel no llevan firma, así que es más seguro escribir en la IP del emisor las direcciones de origen de Mackerel.
3. El contenido que se notifica es "Alerts". Los demás avisos, como las pruebas, se reciben pero no hacen nada.

Qué se considera el mismo problema: el host (cuando no hay host, como en la monitorización externa, el tipo de alerta) y el nombre de la monitorización. Los avisos con `status` `ok` o con `isOpen` `false` se consideran recuperaciones.

### 4. Prometheus Alertmanager
```yaml
receivers:
  - name: exment-support-desk
    webhook_configs:
      - url: https://su-exment/support/intake/alert
        send_resolved: true
        http_config:
          authorization:
            type: Bearer
            credentials: clave
```
Las alertas que llegan en un aviso (hasta 50) se tratan una por una. Lo que se considera el mismo problema es el `fingerprint` de la alerta. El host se lee de las etiquetas `instance` (sin el puerto), `host`, `hostname` y `nodename`; el asunto, de la anotación `summary` (si no está, `alertname`); la importancia, de la etiqueta `severity`; y el cliente, de la etiqueta `customer`.

### 5. Azure Monitor
1. Añada una acción Webhook al "Action group". La URI es `https://su-exment/support/intake/alert?key=clave`. Ponga "Enable the common alert schema" en "Yes".
2. Use ese grupo de acciones en la regla de alertas.

Qué se considera el mismo problema: la regla de alertas y el recurso afectado. Los avisos con `monitorCondition` `Resolved` se consideran recuperaciones. La importancia es Sev0 → Urgente, Sev1 → Alta, Sev2 → Normal, Sev3 y Sev4 → Baja.

### 6. Genérico (JSON) y registros de aplicaciones
~~~sh
curl -X POST https://su-exment/support/intake/alert \
  -H "X-SD-Key: clave" \
  -H "Content-Type: application/json" \
  -d '{"title":"Disk full on web01","source":"web01.example.co.jp","severity":"error","detail":"/var 98%"}'
~~~

| Campo | Significado |
| --- | --- |
| `title` (obligatorio) | Asunto (también se acepta `message`) |
| `source` | Origen (nombre de host, URL). Si el dominio coincide con los "Dominios de correo" de un cliente, el ticket es de ese cliente. También se usa para buscar el activo de TI |
| `ip` | Dirección IP (busca el activo de TI) |
| `severity` | critical, error, warning, info, etc. Pasa a ser la prioridad |
| `status` | Con `resolved`, `ok`, `recovered`, etc. se considera recuperación |
| `fingerprint` | Marca para agrupar el mismo problema (si no se indica, se crea a partir del origen y del asunto sin los números) |
| `detail` | Cuerpo |
| `customer` | Código del cliente |
| `url` | URL de la pantalla de monitorización (solo http y https) |

### 7. Firma (genérico y Zabbix)
Si activa "Firma" en el emisor, no se reciben los avisos que no tienen estos 2 encabezados, los que no coinciden y los de más de 5 minutos antes o después.
- `X-SD-Timestamp`: la hora del envío (segundos en tiempo UNIX)
- `X-SD-Signature`: `sha256=` y el hexadecimal del HMAC-SHA256 de "hora + `.` + cuerpo" con el secreto de firma

### 8. Enlazar con los activos de TI
Si el "nombre" de un activo de TI es igual al nombre de host o a su primera parte (`web01` de `web01.example.co.jp`), o si en "ubicación y dirección IP" está escrita la dirección IP o el nombre de host como una palabra, ese activo se enlaza con el ticket.

### La clave compartida anterior
La clave única de las versiones hasta 1.0.9 ("Clave compartida (el método antiguo)" de la configuración) se usa para la recepción de correo `/support/intake/mail`. Se puede hacer POST desde un mecanismo que envía el correo original tal cual, como un pipe de Postfix. En los sitios que ya la usaban, las alertas se siguen recibiendo como hasta ahora (sin los comportamientos nuevos, como la recuperación). Se puede detener con "No aceptar alertas con la clave compartida". En los sitios recién instalados, no se reciben desde el principio.

## Importar los activos de TI desde las herramientas de monitorización (Sincronización de datos)

![Conexión de Sincronización de datos (Mackerel → activos de TI)](../ja/img/plugin_support_desk/sd_asset_sync.png)
Con la "Sincronización de datos" de Exment 7.3 o posterior, se pueden importar los hosts de Mackerel y Zabbix como activos de TI (desde 1.1.0. En Exment 7.2 no aparece).

### Qué se sincroniza y en qué dirección
| Herramienta | Dirección | Qué se importa | Campos del activo de TI |
| --- | --- | --- | --- |
| Mackerel | Mackerel → Exment | Hosts (también servicios y roles) | Solo lo que sabe la herramienta: nombre, dirección IP, sistema operativo, modelo, número de serie, estado de la sincronización, etc. |
| Zabbix | Zabbix → Exment | Hosts (también grupos de hosts) | Lo mismo |

No se cambian los campos que escriben las personas, como el cliente, el usuario o las notas. No se escribe nada de Exment a la herramienta.

### Configuración
1. En "Configuración de administración" → "Gestión de funciones", active "Sincronización de datos".
2. En la pantalla de Sincronización de datos, cree una "Conexión". Mackerel necesita una clave de API; Zabbix, la URL y un token de API. En los dos casos basta con permiso de solo lectura (cree la clave en la pantalla de administración de la herramienta; su valor no se escribe en el manual).
3. Cree una "Asignación" y elija como destino la tabla de activos de TI.
4. Primero, compruebe con "Ejecución de prueba" con qué activos se enlaza, y después póngala en "Usar".

### Cómo se enlaza, conflictos y eliminaciones
- La configuración inicial "solo enlaza" con los activos de TI que ya existen. El orden de búsqueda es: el activo enlazado antes → número de serie → número de gestión → nombre (FQDN o su primera parte) → dirección IP.
- Si coinciden 2 o más activos, no se enlaza y se escribe en el resultado de la sincronización. Corríjalo a mano.
- Si elige "crear activos de TI nuevos", se crean activos para los hosts que no coinciden con ninguno. El cliente se puede decidir con una tabla "grupo = código del cliente" (en Zabbix, el grupo de hosts; en Mackerel, el servicio).
- Los activos de los hosts que desaparecen de la herramienta (también los desactivados en Zabbix y los retirados en Mackerel) no se eliminan: se marcan con "Estado de la sincronización: Retirado".

### Intervalo, ejecución a mano, cómo detenerla y registros
- La sincronización se ejecuta cada 5 minutos, según las reglas de Sincronización de datos (hace falta la [programación de tareas](/es/additional_task_schedule)). Para ejecutarla en el momento, pulse [Sincronizar ahora] en la pantalla de Sincronización de datos.
- Para detenerla, ponga esa asignación en "no usar". Para detener todo, desactive "Sincronización de datos" en Gestión de funciones. Los activos importados se conservan.
- El resultado (número de importados, activos no enlazados, errores) se ve en el historial de ejecuciones de la pantalla de Sincronización de datos.

## Reglas de seguridad
- El enlace del cliente es una cadena larga que no se puede adivinar, y en la base de datos solo se guarda su hash. Con el enlace solo se ve ese ticket (no aparecen las notas internas, los demás clientes ni las direcciones de correo de los agentes).
- El código de verificación vale 10 minutos, admite hasta 5 intentos y solo se puede usar una vez. Por cada enlace, el código se envía hasta 5 veces por hora y se admiten hasta 10 errores al día (si se supera, el código de ese enlace no se puede usar hasta el día siguiente).
- Aunque el asunto lleve el número del ticket, los correos que no son de quien hizo la solicitud, de alguien en CC o de alguien de la misma empresa no entran en ese ticket.
- El valor inicial (recomendado) de la comprobación del remitente es "confiar solo en los correos que superan la comprobación del servidor de recepción (DMARC, o DKIM o SPF alineados con el dominio de From)". Los correos que no se pueden comprobar se aceptan como "posible suplantación": no se añaden las direcciones de Cc ni se crea el contacto. Si es una respuesta a un ticket existente, se convierte en una nota interna que el cliente no ve (etiqueta "要確認", por comprobar). En la configuración también se puede cambiar a "sospechar solo de los correos que no superan la comprobación".
- El formulario de recepción no muestra el enlace en la pantalla de recepción completada: lo envía por correo a la dirección escrita. Hasta que se abre ese enlace, el ticket lleva la etiqueta "メール未確認" (correo sin confirmar) y no se crea el contacto.
- No se importan las respuestas automáticas, los rebotes ni los correos enviados desde la propia dirección.
- El enlace de satisfacción no guarda la respuesta solo por abrirlo.
- La pantalla del agente solo la pueden usar los usuarios con el permiso de editar todos los datos de la tabla de tickets (el grupo de roles "サポートデスク 担当者", por ejemplo). Con el permiso de editar solo los datos asignados no se puede usar.

### Sobre las páginas sin inicio de sesión
Por seguridad, Exment no permite crear páginas sin inicio de sesión desde el `config.json` de un plugin. Una mesa de ayuda necesita una entrada para los clientes sin cuenta, así que este plugin registra por sí mismo las páginas `/support/...` cuando Exment se inicia. La idea es la misma que la de los formularios públicos de Exment: solo se muestra lo que se abre con el valor secreto de la URL.

## Problemas frecuentes
| Síntoma | Qué comprobar |
| --- | --- |
| No se abre la pantalla de instalación o no aparece en el menú | Si "Mesa de soporte: panel del agente" está activado en Gestión de funciones. Si su grupo de roles está elegido |
| Los correos no se convierten en tickets | Si "Recibir" está activado en "Configuración". Si "Probar la conexión IMAP" funciona. Si la [programación de tareas](/es/additional_task_schedule) está en marcha (la recepción es cada 5 minutos) |
| Los tickets que llegan por correo se marcan como "posible suplantación" | Si ha escrito "Comprobación del remitente" y "Nombre del servidor de recepción" en "Configuración" |
| No se abre `/support` | Si están activados tanto "Mesa de soporte: portal de clientes" como "Usar" de "Portal de clientes (sin inicio de sesión)" en "Configuración" |
| Un agente no puede usar la bandeja de entrada | Si lo ha añadido al grupo de roles "サポートデスク 担当者". Si tiene el permiso de editar todos los datos de la tabla de tickets |
| El plazo del SLA es más tarde de lo esperado | Un SLA con "Contar solo en horario laboral" se calcula con el horario laboral y los festivos. Mientras está en "Esperando al cliente", el reloj se detiene |
| El cliente no puede abrir el enlace | Si han pasado 30 días desde el cierre ("Caducidad del enlace" de "Configuración"). Si es un ticket que necesita código de verificación |

## Temas relacionados
- [Plugins oficiales](/es/plugin_official)
- [Plugin](/es/plugin)
- [README (GitHub)](https://github.com/exceedone/exment-plugins/blob/main/support-desk/README.md)

## Página siguiente
[Groupware](/es/plugin_groupware)
