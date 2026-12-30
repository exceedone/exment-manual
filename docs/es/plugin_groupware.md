# Groupware (plugin oficial)
"Groupware" es un **plugin oficial** de groupware para Exment. Es gratuito.  
Esta página es para los administradores del sistema que instalan y configuran Groupware, y para los usuarios que usan el correo web, Office, el chat y el calendario. Ahora tiene estas funciones.

- **Correo web**: un programa de correo en el navegador, como Outlook o Gmail
- **Office**: ver y editar archivos de Word (.docx), Excel (.xlsx) y PowerPoint (.pptx) con un Office que funciona en el navegador ([ibisOffice](https://github.com/ibisjp/ibis-office), de ibis inc.)
- **Chat**: hablar en salas de grupo o de 2 personas. También llamadas de voz de hasta 4 personas (se activan en Gestión de funciones)
- **Calendario**: ver sus eventos y los de otras personas y organizaciones, y crear los suyos. También se pueden reservar salas y equipos (se activa en Gestión de funciones)
- **Vínculos de calendario**: exportar su calendario en ICS. Leer otros calendarios (URL de ICS, Google Calendar, el calendario de Microsoft 365)

- Código fuente y explicación: [exceedone/exment-plugins (groupware)](https://github.com/exceedone/exment-plugins/tree/main/groupware)
- Licencia: GPL-3.0 (la misma que Exment). ibisOffice es AGPL-3.0-only ([Licencia de ibisOffice](/es/plugin_groupware?id=licencia-de-ibisoffice)).
- Nombre que aparece en la lista de plugins: Exment Plugin Groupware. El nombre interno es `ExmentGroupware` y la URL es `/plugins/exment_groupware`.

<!-- Capturas de pantalla: correo web (img/plugin_groupware/gw_mail.png) y un archivo abierto en Office (img/plugin_groupware/gw_office.png). Se añadirán más adelante -->

## Correo web
Exment no tiene servidor de correo. Igual que Outlook, se conecta por **IMAP** (recepción) y **SMTP** (envío) al servidor de correo que la empresa usa ahora. Los correos se quedan en el servidor, así que se puede usar a la vez que Outlook o la aplicación de correo del teléfono. Los correos no se copian a Exment.

- Carpetas, lista (los más recientes primero, 50 por página), panel de lectura, búsqueda (asunto, remitente, destinatario y cuerpo; también en japonés), filtro de no leídos o marcados, marca, mover (también arrastrando a una carpeta), correo no deseado, eliminar a la papelera y creación de carpetas
- Nuevo, responder, responder a todos, reenviar (con los adjuntos), Cc/Bcc, adjuntos (hasta 25MB por correo), formato sencillo, firma y borradores. Se envía con `Ctrl+Enter`
- Un usuario puede usar varias cuentas. El número de no leídos de la bandeja de entrada se comprueba cada minuto.
- Los correos en japonés (ISO-2022-JP, Shift_JIS) también se muestran tal cual.

| Servicio | Inicio de sesión | Servidor |
| --- | --- | --- |
| Xserver | Contraseña (el nombre de usuario es la dirección de correo) | `sv****.xserver.jp`, IMAP 993 / SMTP 465 (SSL) |
| KAGOYA | Contraseña (el nombre de usuario es el nombre de la cuenta de correo) | IMAP `m***.kagoya.net` 993, SMTP `smtp.kagoya.net` 465 (SSL) |
| Microsoft 365 | Iniciar sesión con Microsoft (OAuth 2.0) | `outlook.office365.com` 993, `smtp.office365.com` 587 (STARTTLS) |
| Gmail y Google Workspace | Iniciar sesión con Google (OAuth 2.0), o contraseña de aplicación | `imap.gmail.com` 993, `smtp.gmail.com` 465 |
| Otros | Contraseña | Cualquier servidor IMAP y SMTP |

### Para usar Microsoft 365 o Google
El administrador del sistema registra la aplicación una vez y escribe sus datos en la configuración del plugin ("Configuración de administración" → "Plugin" → "Exment Plugin Groupware" → "Configuración"). En la pantalla de configuración aparece la URI de redirección que hay que usar al registrarla (`…/plugins/exment_groupware/mail/oauth/callback`).

- Microsoft: cree una aplicación web en "Registros de aplicaciones" de Azure portal. Hacen falta los permisos delegados `IMAP.AccessAsUser.All` y `SMTP.Send` de Office 365 Exchange Online, y `offline_access openid email profile`. Además, el administrador del inquilino debe haber permitido la autenticación SMTP (SMTP AUTH) de ese usuario.
- Google: cree un ID de cliente de OAuth (aplicación web) en Google Cloud console. El ámbito es `https://mail.google.com/`. Si es un Google Workspace de uso interno, con la aplicación en "Interna" no hace falta la revisión de Google.

### Cómo se usa
1. Abra "Correo" en el menú de la izquierda (o `/plugins/exment_groupware/mail`).
2. Pulse "Añadir una cuenta" y elija el servicio.
3. Con Xserver, KAGOYA y otros, escriba la contraseña. Con Microsoft 365 y Google, pulse "Iniciar sesión" e inicie sesión en la pantalla de cada uno.

### Seguridad
- Las contraseñas y los tokens se guardan cifrados con la clave de la aplicación (`APP_KEY`).
- En los correos HTML, el servidor quita las partes peligrosas y se muestran en un marco en el que no funcionan los scripts. Las imágenes externas no se cargan hasta que se pulsa "Mostrar imágenes".
- Solo se puede conectar a los puertos de correo de direcciones de Internet. Para conectarse a un servidor de correo de la red interna de la empresa, el administrador activa "Permitir servidores de correo de la red interna" en la configuración.

## Office
### Archivos de Archivos compartidos
Al mostrar un archivo de Word, Excel o PowerPoint en [Archivos compartidos](/es/file_server), aparece el botón "Abrir en Office".

- Al pulsarlo, el editor se abre en una pestaña nueva. Al **guardar**, se guarda como una versión nueva del archivo (las versiones anteriores quedan en el historial de versiones).
- Mientras está abierto para editar, el archivo queda **desprotegido** (check-out) y los demás usuarios no pueden cambiarlo. Al cerrar el editor, se protege (check-in). Los usuarios que solo tienen permiso para ver y los archivos que otro usuario tiene desprotegidos se abren en modo de solo lectura.
- Si otro usuario guardó mientras usted editaba, el guardado no se acepta, así que el contenido no se pierde por sobrescritura.
- Cuando el servidor no tiene LibreOffice, el editor se incrusta en modo de solo lectura en el apartado de vista previa de la pantalla del archivo. **No hace falta LibreOffice** (ibisOffice funciona dentro del navegador).
- Al pulsar el botón de cerrar (×), arriba a la derecha, se protege el archivo (check-in) y se sale del editor. La pestaña abierta con "Abrir en Office" se cierra; en los demás casos se vuelve a la pantalla del archivo (desde 0.4.4). En la vista previa no aparece el botón de cerrar.
- Un **archivo vacío** (0 bytes; por ejemplo, el creado en Windows con "Nuevo → Documento de Word") se abre como documento nuevo del tipo que indica la extensión (docx, xlsx o pptx). Al guardar, pasa a ser un documento real con ese nombre (desde 0.4.4; antes se abría como hoja de cálculo).

### Archivos adjuntos de los datos
Los archivos de Word, Excel y PowerPoint adjuntos a los datos también se pueden ver con el Office del navegador (las incidencias, la Wiki y los archivos de proyecto de Gestión de proyectos, por ejemplo). Funciona aunque no se use Archivos compartidos.

- Solo pueden verlos los usuarios que pueden descargar ese archivo.
- A los usuarios que pueden editar ese dato les aparece "Editar". Al guardar, el contenido del adjunto se actualiza y la URL no cambia. En el dato queda un comentario con el usuario que lo editó y un enlace al contenido anterior.
- En Exment v7.2.1 o posterior, el contenido anterior queda como "versión anterior" del adjunto ("versión n") ([Reemplazo y versiones anteriores](/es/data_details)). Se guardan hasta 10 por archivo adjunto (`EXMENT_DOCUMENT_VERSION_LIMIT`). Si se supera el límite, se eliminan empezando por las más antiguas, y al eliminar el adjunto se eliminan con él.
- En versiones anteriores de Exment, el contenido anterior queda como un archivo aparte y solo se puede abrir desde el enlace del comentario. Aunque se elimine el adjunto, ese archivo no se elimina.
- Solo se pueden editar los archivos adjuntos (los valores de las columnas de archivo quedan fuera). En los sitios donde `EXMENT_FILE_DELETE_USERONLY` es `true`, solo puede editarlos el usuario que subió el archivo. El tamaño que se puede guardar es de hasta 50MB (o el límite de subida de Exment, si es menor).

## Chat
Se habla en salas de grupo o de 2 personas. Al principio no se usa. Si activa **Chat** en "Configuración de administración" → "Gestión de funciones", se abre desde "Chat" en el menú.

### Para qué empresas es adecuado
- Empresas que quieren resolver la comunicación interna dentro de Exment, de forma más sencilla que el correo. Empresas que no quieren dejar sus datos en un servicio de chat externo.

### Qué permite hacer
- **Salas**: en una sala de grupo, quien la creó (el dueño) decide el nombre y los miembros. Cualquiera puede salir. Entre 2 personas hay una sola sala de 2.
- **Mensajes**: saltos de línea, `code`, **negrita** y enlaces. `@nombre` se ve destacado para esa persona, y en los grupos también se puede usar `@全員` (todos). Se envía con Ctrl+Enter.
- **Archivos**: adjuntar o pegar (hasta 10, de hasta 25 MB cada uno). Solo pueden abrirlos los miembros de esa sala.
- **Leído y no leído**: debajo de sus mensajes aparece "leído por n", y en la lista de salas aparece el número de no leídos.
- **Avisos**: suena la campana con los mensajes 1 a 1 y con los mensajes que llevan su nombre (o `@全員`). Si está Gestión de proyectos (ExmentPM), también se envían por correo o Teams según su configuración de "Avisos". Con "Desactivar notificaciones" se detienen los avisos de esa sala.
- **Tiempo de conservación**: el dueño de la sala decide cuánto tiempo se guardan los mensajes (de 30 días a 5 años, o siempre). Los antiguos, con sus archivos, los elimina el proceso por lotes del plugin cada 5 minutos.
- **Llamadas**: si activa **Llamadas** en Gestión de funciones, con [Llamada] de la sala se pueden hacer llamadas de voz de hasta 4 personas. También se puede compartir la cámara y la pantalla. Los navegadores se conectan directamente entre sí (WebRTC, cifrado) y no se graba. También se puede empezar una llamada desde un evento del calendario, en la sala de los asistentes de ese evento.

### Funcionamiento y permisos
- Los mensajes nuevos se comprueban cada 3 segundos mientras se mira la página y cada 30 segundos cuando está en otra pestaña, y se deja de comprobar tras 30 minutos sin actividad. No hace falta ningún servidor nuevo (también funciona en Exment SaaS).
- Solo los miembros pueden leer una sala.
- Los usuarios necesitan un grupo de roles con "acceso al plugin" de Groupware (sin él, aparece 403).

## Calendario
Permite crear sus eventos y ver los de otras personas dentro de Exment. También se pueden reservar salas y equipos. Al principio está desactivado. Active **Calendario** en "Configuración de administración" → "Gestión de funciones" y ábralo desde "Calendario" en el menú.

### Qué permite hacer el calendario
- **Vistas**: día, semana, mes y lista. "Personas" muestra los eventos de otras personas uno al lado del otro (hasta 20 personas). También se muestran los festivos de Japón.
- **Eventos**: título, fecha y hora (o todo el día), lugar, notas y asistentes (hasta 100).
- **Repetir**: cada día, días laborables, cada semana, cada mes o cada año. Al cambiar o eliminar, elija "Solo esta vez" o "Todas las repeticiones".
- **Respuestas**: los asistentes responden "Asistiré", "No asistiré" o "Quizás".
- **Recordatorio**: al empezar, o entre 5 minutos y 2 días antes, se avisa con la campana y por correo a quien creó el evento y a los asistentes (salvo a quienes respondieron "No asistiré"). Si está la gestión de proyectos (ExmentPM), se siguen los ajustes de avisos de cada persona en ella.
- **Tareas de la gestión de proyectos**: si está ExmentPM, se pueden mostrar en el calendario las fechas y los plazos de sus tareas.
- **Llamadas**: si las llamadas están activadas en Gestión de funciones, se puede iniciar una llamada desde un evento.

### Cómo se usa el calendario
1. Pulse "Nuevo evento" o un hueco libre del calendario.
2. Escriba el título y la hora y, si hace falta, elija asistentes, salas y un recordatorio.
3. Elija la "Visibilidad" y guarde.

Solo quien creó un evento puede cambiarlo o eliminarlo.

### Visibilidad
| Visibilidad | Quien lo creó y los asistentes | Las demás personas |
| --- | --- | --- |
| Todos | Ven todo | Ven todo |
| Organización | Ven todo | Los miembros de la organización elegida ven todo. Los demás, solo "Ocupado" |
| Solo los asistentes | Ven todo | Ven solo "Ocupado" |
| Mostrar solo como ocupado | Ven todo | Ven solo "Ocupado" |

Con "Ocupado" solo se ve la hora. No se ven el título, el lugar, las notas, los asistentes ni las salas.

### Reservar salas y equipos
1. Un administrador del sistema registra las salas y los equipos (nombre, tipo, capacidad y nota) en [Salas] → [Lista de salas y equipos] del calendario.
2. Al crear un evento, elija en "Salas y equipos" (hasta 10 por evento).
3. Pulse [Salas] para ver qué está libre y qué está reservado ese día.

- Si la hora se solapa con otro evento, se avisa antes de guardar. Después de comprobarlo, se puede guardar igualmente.
- Para no permitir reservas solapadas, ponga "Cuando se solapan salas o equipos" en "No permitir guardar" en la configuración del plugin.
- En los eventos que se repiten, se comprueban los solapamientos hasta un año después.
- Si una sala ya no se usa, desmarque "En uso (se puede reservar)" en la lista. Las reservas anteriores se conservan.

## Vínculos de calendario
Puede ver su calendario en otro programa de calendario (exportación) y leer otros calendarios en el calendario de Exment. Al principio no se usa. Si activa **Vínculos de calendario (ICS)** en "Configuración de administración" → "Gestión de funciones" (hace falta el calendario), aparece [Vínculos] en la barra de herramientas del calendario.

### Qué se sincroniza y en qué dirección
| Acción | Dirección | Contenido | Cuándo |
| --- | --- | --- | --- |
| Exportación en ICS | Exment → programa de calendario ("Desde URL" de Google Calendar, Outlook, iPhone, etc.) | Los eventos de esa persona y los eventos en los que participa. Desde 30 días antes hasta 365 días después. Las repeticiones se desglosan una por una | Cuando el programa lee la URL |
| Otros calendarios (URL de ICS) | Otro calendario → Exment | Eventos desde 30 días antes hasta 180 días después | Cada 15 minutos, [Leer ahora] |
| Google Calendar y el calendario de Microsoft 365 | Google, Microsoft → Exment | El calendario principal de esa cuenta (solo lectura) | Cada 15 minutos, [Leer ahora] |

- Los eventos leídos entran como de esa persona y no se pueden cambiar en Exment. No se escribe nada de Exment a otros calendarios.
- A las demás personas se les muestra, según la configuración de visibilidad del vínculo, solo "Ocupado" (configuración inicial) o también el asunto y el lugar.
- Con la URL de exportación solo se ve lo mismo que vería una persona sin iniciar sesión en el calendario de esa persona (los eventos de "Todos", con asunto y lugar; los demás, como "Ocupado", etc.).

### Configuración
1. En [Vínculos] → [Crear una dirección] del calendario, cree la URL de exportación (`https://(sitio)/gw-calendar/ics/(token).ics`) y regístrela en el programa de calendario.
2. Para leer otro calendario, en [Añadir un calendario] escriba el nombre, la URL de ICS y cómo se muestra a las demás personas (hasta 10 por persona).
3. Para leer los calendarios de Google o Microsoft, el administrador del sistema registra una aplicación en Google o Microsoft y escribe el ID de cliente y el secreto en la configuración del plugin ("Calendario: leer Google Calendar", etc.). Los usuarios inician sesión con [Conectar con Google] o [Conectar con Microsoft].

### Intervalo y ejecución a mano
- Los otros calendarios se leen cada 15 minutos, un poco escalonados (con el proceso por lotes del plugin `php artisan exment:batch --name=ExmentGroupware --param1=calendar`, y después de abrir la pantalla del calendario). Para leerlos en el momento, pulse [Leer ahora].
- De Google solo se lee lo que cambió.

### Conflictos y eliminaciones
- El otro calendario es el original. Los eventos eliminados en el otro calendario también desaparecen de Exment la siguiente vez que se lee.
- Si no se puede leer, se guarda el motivo en ese vínculo y se espera más antes de volver a leer (hasta 4 horas). Un calendario que no se puede leer no hace que la pantalla dé error.

### Cómo detenerlo y registros
- Para detener un calendario, elimine su vínculo en la pantalla [Vínculos]. Si ya no quiere que se conozca la URL de exportación, también se gestiona en la pantalla [Vínculos].
- Para detener todo, desactive "Vínculos de calendario (ICS)" en Gestión de funciones.
- Si se pudo leer o no, aparece en cada vínculo de la pantalla [Vínculos].

### Claves y permisos
- Las URL de los otros calendarios y los tokens de Google y Microsoft se guardan cifrados y no aparecen en la pantalla ni en los registros (en la pantalla solo aparece el nombre del host).
- Solo se piden los permisos `calendar.readonly` en Google y `Calendars.Read` y `offline_access` en Microsoft (solo lectura).
- Los otros calendarios solo se leen de los puertos 80, 443, 8080 y 8443 de direcciones de Internet. No se pasa por proxies HTTP.
- La URL de exportación puede no funcionar si hay caché de rutas (`php artisan route:cache`). Exment no usa la caché de rutas. Si existe, bórrela con `php artisan route:clear`.

## Gestión de funciones (Exment v7.2.1 o posterior)
- El correo web aparece en "Configuración de administración" → "[Gestión de funciones](/es/feature)" como "Correo" (`exment_groupware.mail`). El administrador del sistema elige si se usa o no y los grupos de roles que pueden usarlo.
- En los sitios que ya tenían instalado este plugin, sigue en "Usar" después de actualizar. **En los sitios donde se instala por primera vez, empieza en "no usar"**. Ponga "Correo" en "Usar" en Gestión de funciones (mientras está en "no usar", la pantalla de correo da 404).
- Office sigue la configuración de la función Archivos compartidos. Si Archivos compartidos está en "no usar", no se puede usar "Abrir en Office" de Archivos compartidos.
- El calendario aparece como "Calendario", y los vínculos con otros calendarios, como una función aparte. Las dos empiezan en "no usar".

## Requisitos
- Exment 7.2 o superior y PHP 8.2 o superior (Groupware 0.6.5 o superior).
- Para abrir los archivos de Archivos compartidos hace falta un Exment con Archivos compartidos (v7.2.1 o posterior). Si no lo hay, solo esa parte no funciona.
- Para instalar ibisOffice hacen falta la extensión `zip` de PHP y que se pueda escribir en `public/` del sitio (unos 125MB).
- Para usar Office hacen falta un navegador con WebGPU (Chrome, Edge o Safari 26 o posterior) y un sitio con HTTPS.
- No hacen falta LibreOffice ni Docker. También funciona en servidores de alquiler como XServer (el servidor solo entrega los archivos; Office funciona dentro del navegador).

## Instalación
1. Instale el plugin. Desde Exment v7.2.1 se hace desde "Gestión de funciones"; en versiones anteriores, cargando el zip. Para más detalles, vea [Plugins oficiales](/es/plugin_official).
2. Para usar Office, abra como administrador del sistema la pantalla del plugin (`/plugins/exment_groupware`) y pulse "Instalar ibisOffice 0.8.9". Se descarga la versión publicada de ibisOffice (unos 40MB; 125MB al descomprimir), se comprueba que coincide con el SHA-256 fijado y se coloca en `public/vendor/exment_groupware/ibisoffice/` del sitio.

Si hay varios servidores web o no se puede escribir en `public/`, publique en otro lugar la versión descomprimida. Después, escriba en "Ubicación de ibisOffice (URL)" de la configuración del plugin la URL de la carpeta donde está `index.html`.

### Configuración del servidor web
El editor es grande (el `.wasm` ocupa 92MB; unos 24MB con gzip). Si se envía comprimido y se deja en la caché del navegador, solo se descarga la primera vez. Si no lo configura, puede haber que esperar unos 10 segundos cada vez que se abre.

**Apache (también servidores de alquiler como XServer)**
- Desde 0.4.4, al instalar se crean copias `.gz` de los archivos grandes y `public/vendor/exment_groupware/ibisoffice/.htaccess`. El `.htaccess` define el tipo MIME de `.wasm`, una caché de 1 año y el envío de la copia `.gz` a los navegadores que aceptan gzip (si no hay copia, se comprime con `mod_deflate`).
- Todos los ajustes están dentro de `IfModule`, así que los ajustes de los módulos que no existen se ignoran. Por eso, compruebe solo que `.htaccess` está activo (`AllowOverride All`; también lo necesita el `.htaccess` de Exment).
- Si instaló ibisOffice con 0.4.3 o anterior, después de actualizar a 0.4.4 vuelva a instalarlo en la pantalla del plugin: así se crean las copias y el `.htaccess`.

**nginx**
nginx no lee `.htaccess`. Añada lo siguiente a la configuración del sitio y vuelva a cargar la configuración.

```nginx
# Dentro de server { } del sitio, antes de location /
location ^~ /vendor/exment_groupware/ibisoffice/ {
    gzip_static on;            # envía las copias .gz escritas al instalar
    gzip on;                   # lo que no tiene copia se comprime en el momento
    gzip_types application/wasm text/javascript application/javascript text/css application/json image/svg+xml;
    types { application/wasm wasm; }
    expires 1y;
    add_header Cache-Control "public, max-age=31536000, immutable" always;
    # Si se escribe add_header dentro de location, los de server { } se pierden, así que se escriben otra vez
    add_header X-Frame-Options SAMEORIGIN always;
    add_header X-Content-Type-Options nosniff always;
    add_header Referrer-Policy strict-origin-when-cross-origin always;
    try_files $uri =404;
}
```

**En cualquier servidor web**
- **X-Frame-Options debe ser `SAMEORIGIN`, no `DENY`.** El editor se muestra en un `iframe` del mismo sitio, así que con `DENY` el navegador se niega a mostrarlo (la pantalla se queda en blanco). Ponga también `'self'` en `frame-ancestors` de Content-Security-Policy.
- Los sitios que usan Content-Security-Policy necesitan `script-src 'self' 'wasm-unsafe-eval'`.
- No hacen falta las cabeceras COOP ni COEP.

## Licencia de ibisOffice
ibisOffice es un software de ibis inc. con doble licencia: AGPL-3.0-only y licencia comercial. Este plugin hace funcionar ibisOffice tal como se publica (sin modificarlo) en un marco aparte y no lo incluye en el plugin (se descarga de las versiones publicadas por ibis). En la pantalla del editor y en la pantalla del plugin se muestra "Powered by ibisOffice".

## Problemas frecuentes
| Síntoma | Qué comprobar |
| --- | --- |
| La pantalla de correo da 404 | Si "Correo" está en "Usar" en Gestión de funciones (en los sitios donde se instala por primera vez, empieza en "no usar") |
| No se puede iniciar sesión con Microsoft 365 o Google | Si la aplicación está registrada en la configuración del plugin. Si la URI de redirección coincide con la que aparece en la pantalla de configuración |
| No se puede enviar con Microsoft 365 | Si el administrador del inquilino ha permitido la autenticación SMTP (SMTP AUTH) de ese usuario |
| No se puede conectar al servidor de correo interno | Si "Permitir servidores de correo de la red interna" está activado en la configuración |
| "Abrir en Office" no aparece o no se abre | Si Archivos compartidos está en "Usar". Si ibisOffice está instalado. Si usa un sitio con HTTPS y un navegador con WebGPU |
| La pantalla del editor se queda en blanco | Si X-Frame-Options es `DENY` (póngalo en `SAMEORIGIN`). `frame-ancestors` y `script-src 'wasm-unsafe-eval'` de CSP |
| Hay que esperar unos 10 segundos cada vez que se abre | Active la compresión y la caché en la [configuración del servidor web](?id=configuración-del-servidor-web) |

## Temas relacionados
- [Plugins oficiales](/es/plugin_official)
- [Archivos compartidos](/es/file_server)
- [README (GitHub)](https://github.com/exceedone/exment-plugins/blob/main/groupware/README.md)

## Página siguiente
[Herramienta SNS](/es/plugin_sns)
