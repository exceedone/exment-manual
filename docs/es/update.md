# Actualización
Estos son los pasos para pasar Exment a una versión nueva.  
Para ver qué cambió en cada versión, consulte las [Notas de la versión](/release_note) (inglés).

<!-- mv:update -->
**Ver en vídeo (69 segundos)**  
El orden de una actualización: primero la copia; al final, comprobar la versión y los registros.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/update_en.webp" width="1280" height="720" aria-label="Actualización" style="max-width:100%;height:auto"><source src="/media/howto/update_x.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="es" label="Español" src="/docs/media/howto/update_es.vtt?v=b1" default></video>

<small>Voz: inglés, Kokoro (voz sintética), con subtítulos en español. Los datos y nombres son ficticios.</small>
<!-- /mv:update -->

## Pasos de la actualización
1. **Comprobar la versión actual**
2. **Hacer una copia de seguridad**
3. **Actualizar** (los pasos cambian según la versión actual)
4. **Comprobar después de actualizar** (también las versiones nuevas de los plugins oficiales incluidos)

## 1. Comprobar la versión actual
- Verla en la pantalla: «Configuración del sistema» → «Información de la versión del sistema» → «Versión actual»
- Verla en un archivo: `version` de `exceedone/exment` en `composer.lock`

## 2. Hacer una copia de seguridad
Antes de actualizar, haga una copia de seguridad de los datos. Para más detalles, consulte [Copia de seguridad](/es/backup).

- Inicie sesión en Exment como administrador y abra «Configuración de administración» → «Copia de seguridad» en el menú de la izquierda.
- Pulse el botón [Copia de seguridad], arriba a la derecha. Se hace una copia de seguridad de los datos y de los archivos adjuntos.
- Pulse el archivo de la copia de seguridad creada y descárguelo.
- Abra el zip descargado y mire el tamaño de los archivos cuyo nombre termina en `.sql`. Si alguno tiene 0 bytes, la copia no está completa: haga otra antes de actualizar. Para más detalles, consulte [cómo comprobar una copia](/es/backup?id=check_backup_db).
- Anote el número de registros de las tablas principales para compararlo después de actualizar.
- Copie también `composer.json` y `composer.lock` fuera de la carpeta de Exment. Los necesita para [volver a la versión anterior a la actualización](/es/update?id=go-back).

※ Si usa el «script de actualización» de más abajo, el script hace la copia de seguridad automáticamente.

※ Si hace usted mismo el volcado de un servidor MySQL con `mysqldump`, lea antes [Si usa mysqldump por su cuenta](/es/backup?id=mysqldump-mysql).

## 3. Actualizar
### Qué procedimiento usar
Depende de la versión actual y de la versión a la que quiere subir.

| Versión actual | Qué hacer |
|---|---|
| **v7.x** (pasar a una más nueva dentro de v7) | Se sube con la «[Actualización normal](/es/update?id=Actualización-normal)» de más abajo. <span class="red bold">Pero de v7.2.x a v7.3.0 o superior: consulte [Actualización a v7.3](/es/update/v7_3_0)</span> (según el composer.json, solo con `composer update` puede quedarse en v7.2) |
| **v6.x o inferior** | Antes hacen falta los pasos de «[Al subir desde una versión antigua](/es/update?id=Al-subir-desde-una-versión-antigua)», más abajo |

- Al subir de v7.0.x a v7.1.0 o superior, <span class="red bold">el diseño de pantalla cambia a «Moderno».</span> Para volver al aspecto anterior, elija «Clásico» en el Diseño de pantalla de la [Configuración del sistema](/es/system_setting).

### Actualización normal
Hay 3 métodos. En todos se hace lo mismo (copia de seguridad → obtener el programa nuevo → actualizar la base de datos).

| Método | Para quién es adecuado |
|---|---|
| **A. Script de actualización (recomendado)** | Quiere ejecutar un solo archivo en el servidor |
| **B. Hacerlo con comandos** | Quiere ejecutar cada paso usted mismo |
| **C. Actualización automática** | Quiere pasar a la versión nueva automáticamente, cada día ([Actualización automática](/es/update_auto)) |

**Sitios con v7.3.10 / v7.2.14 o anterior**: la primera vez puede hacer falta un paso aparte (con los pasos habituales, el sitio puede quedarse en la versión anterior sin mostrar ningún error, o `composer update` se detiene con Composer 2.9 o posterior). Consulte [Updating Exment](/update_vs_upgrade) (en inglés).

#### A. Script de actualización (recomendado)
**(1) Descargar el script (solo la primera vez)**

Colóquelo en la carpeta donde instaló Exment (el directorio raíz del proyecto).

| Servidor | Qué hacer |
|---|---|
| Windows | Descargue [ExmentUpdateWindows.bat](https://exment.net/downloads/cmd/ExmentUpdateWindows.bat) y colóquelo en la carpeta |
| Linux | Los comandos de abajo (`ExmentUpdateLinux.sh`) |
| Xserver | Los comandos de abajo (`ExmentUpdateLinuxXserver.sh`) |
| Sakura Internet | Los comandos de abajo (`ExmentUpdateLinuxSakura.sh`) |
| Mac | Descargue [ExmentUpdateLinux.sh](https://exment.net/downloads/cmd/ExmentUpdateLinux.sh), colóquelo en la carpeta y ejecute `chmod 775 ExmentUpdateLinux.sh` |

En Linux, Xserver y Sakura Internet, ejecute los siguientes comandos dentro de la carpeta (solo las 2 líneas de su servidor).

~~~
# Linux
wget https://exment.net/downloads/cmd/ExmentUpdateLinux.sh
chmod 775 ExmentUpdateLinux.sh

# Xserver
wget https://exment.net/downloads/cmd/ExmentUpdateLinuxXserver.sh
chmod 775 ExmentUpdateLinuxXserver.sh

# Sakura Internet
wget https://exment.net/downloads/cmd/ExmentUpdateLinuxSakura.sh
chmod 775 ExmentUpdateLinuxSakura.sh
~~~

※ Si usa un script descargado antes del 13 de abril de 2021, sustitúyalo por el nuevo.

**(2) Ejecutar el script**

Ejecútelo dentro de la carpeta.

~~~
# Linux y Mac
sh ExmentUpdateLinux.sh

# Xserver
sh ExmentUpdateLinuxXserver.sh

# Sakura Internet
sh ExmentUpdateLinuxSakura.sh

# Windows
ExmentUpdateWindows.bat
~~~

El script hace lo siguiente, en orden.

- Copia de seguridad de los datos
- Obtiene el programa nuevo y lo sustituye
- Actualiza la base de datos

**Comprobación de la copia de seguridad (scripts cuya línea 2 indica `v1.4.2` o superior):** antes de actualizar, el script mira dentro de la copia que acaba de hacer. Si los archivos de la base de datos están vacíos o cortados, o faltan tablas necesarias, se detiene antes de cambiar nada. El sitio sigue como estaba. No lee todos los archivos hasta el final, por lo que puede no notar que está cortado un archivo `.sql` distinto de los de las cinco tablas principales. Los puntos siguientes también se refieren a los scripts `v1.4.2` o superiores.

- En Windows, use solo un archivo cuya línea 2 indique `v1.4.2` o superior. Si todavía tiene el archivo `v1.4.0`, sustitúyalo por el nuevo.
- Si se ha detenido, no restaure esa copia. Corrija el motivo que se muestra (en el log, cuando se ejecuta automáticamente) y ejecute el script otra vez.
- A menudo al usuario de la base de datos le falta un permiso: consulte [los permisos necesarios y el comando que los concede](/es/backup?id=backup-db-rights).
- Si no puede conceder permisos (por ejemplo, en un alojamiento compartido), haga la copia de la base de datos de otra forma, como phpMyAdmin, y actualice con «B. Hacerlo con comandos», más abajo.
- Si las copias se guardan en S3, FTP o SFTP, el script no puede mirar dentro: muestra una línea sobre ello y sigue actualizando. Compruebe la copia usted mismo como se explica en [Comprobar que una copia tiene la base de datos](/es/backup?id=check_backup_db).
- Actualiza Exment 6.2, 7.0, 7.1, 7.2 y 7.3, cada uno dentro de su línea. Con otra versión (una versión de desarrollo, por ejemplo), o si no se conoce la versión, se detiene antes de actualizar.
- No se pueden hacer dos ejecuciones a la vez en la misma carpeta (scripts para Linux, Mac, Xserver y Sakura). Durante la ejecución hay una carpeta `exment-update.lock` en la carpeta de Exment, que se elimina al final. Si la ejecución terminó a la fuerza (por ejemplo, porque se detuvo el servidor), la carpeta se queda. Si tiene más de 12 horas, la siguiente ejecución lo indica en una línea y sigue con la actualización. Hasta entonces, el script solo muestra «Another run of this script is going on …». Para ejecutarlo enseguida, asegúrese de que no haya otra en marcha, ejecute `rm -r exment-update.lock` en la carpeta de Exment y vuelva a ejecutar el script. El script para Windows tampoco se ejecuta dos veces a la vez; tras un final forzado no queda nada que borrar.
- Si una actualización se cortó y Exment ya no arranca, ejecute el script otra vez: muestra lo que hay que hacer (los scripts para Linux, Xserver y Sakura vuelven a los paquetes anteriores; el de Windows instala de nuevo los paquetes nuevos). Hágalo y después ejecute el script una vez más. Un sitio que no tenía `composer.lock` no vuelve a la versión anterior; la siguiente ejecución termina la actualización.
- Si un `composer update` anterior se cortó y la versión de `composer.lock` es de otra línea que el Exment instalado, el script se detiene antes de actualizar y muestra cómo seguir. Hágalo y vuelva a ejecutar el script.
- No se puede usar en un sitio con SQL Server: la copia de seguridad de Exment no funciona allí, así que el script siempre se detiene antes de actualizar. Haga la [copia de seguridad de SQL Server](/es/backup_sqlserver) y actualice con «B. Hacerlo con comandos», más abajo.
- v1.4.2 aún no se ha probado en servidores reales de Xserver y Sakura Internet.
- Si la actualización de la base de datos se detuvo y no puede corregir la causa, consulte [Volver a la versión anterior a la actualización](/es/update?id=go-back).

#### B. Hacerlo con comandos
Antes, haga «2. Hacer una copia de seguridad», más arriba.  
Después, ejecute los siguientes comandos dentro de la carpeta.

~~~
cd (directorio raíz del proyecto)
composer update
php artisan exment:update
~~~

**Para actualizar sin salir de 7.2, 7.1 o 7.0, y para subir de 7.0 o 7.1 a 7.2**, ejecute estas cuatro líneas en lugar de los comandos de arriba (para subir a 7.2, deje `~7.2.0`; para seguir en 7.1 escriba `~7.1.0`; para seguir en 7.0, `~7.0.0`). Según el composer.json, `composer update` por sí solo sube el sitio a una línea más nueva, como 7.3.

~~~
composer require --no-update "exceedone/exment:~7.2.0"
composer config audit.ignore PKSA-2q83-1815-s24b
composer update
php artisan exment:update
~~~

- La segunda línea escribe la lista de nuevo: los números que usted haya puesto en config → audit → ignore desaparecen. Si tiene alguno, escríbalos todos en un solo comando, separados por espacios.
- Sitios cuyo composer.json aún contiene `aacotroneo/laravel-saml2`: use los comandos de las [notas de la versión](/release_note) (7.1 y 7.0, en inglés) o de [Updating Exment](/update_vs_upgrade) (7.2, en inglés).
- En un sitio de producción (APP_ENV=production) con Exment 7.1 o 7.0, `php artisan exment:update` pregunta «Are you sure you want to run this command?». La opción preseleccionada es No: pulse y, compruebe que aparece «● Yes» y pulse Intro. Si solo pulsa Intro, aparece «Command cancelled.» y la base de datos no se actualiza: en ese caso, ejecútelo de nuevo. Sin terminal (por ejemplo, con cron) no pregunta: aparece «Command cancelled.» y la base de datos no se actualiza (el código de salida es 0). En ese caso, ejecute a continuación `php artisan migrate --force`.

**Los sitios con 6.2** ejecutan estas tres líneas. No añada `-W` ni use `composer update` sin nombres de paquetes.

~~~
composer require --no-update "exceedone/exment:~6.2.24"
composer update exceedone/exment exceedone/laravel-admin
php artisan exment:update
~~~

- Sitios cuyo composer.json aún contiene `aacotroneo/laravel-saml2`: use los pasos para ellos en las [notas de la versión](/release_note) más reciente de 6.2 (en inglés).
- En un sitio de producción (APP_ENV=production) con Exment 6.2, `php artisan exment:update` pregunta «Are you sure you want to run this command?». La opción preseleccionada es No: pulse y, compruebe que aparece «● Yes» y pulse Intro. Si solo pulsa Intro, aparece «Command cancelled.» y la base de datos no se actualiza: en ese caso, ejecútelo de nuevo. Sin terminal (por ejemplo, con cron) no pregunta: aparece «Command cancelled.» y la base de datos no se actualiza (el código de salida es 0). En ese caso, ejecute a continuación `php artisan migrate --force`.

En todos los casos, compruebe dos cosas al final: que `php artisan migrate:status` no muestre nada Pending (la versión por sí sola no indica si la base de datos se actualizó) y la versión que muestra `composer show exceedone/exment`. Si no es la más nueva de su línea, consulte las [notas de la versión](/release_note) (en inglés).

- Justo después de salir una versión nueva, puede que todavía no se encuentre. En ese caso, espere de 10 a 20 minutos y ejecútelo otra vez.
- (Sitios con 7.0 a 7.3) Si `composer update` se detiene con «security advisories», mire config → audit → ignore en composer.json. Si no hay nada, ejecute `composer config audit.ignore PKSA-2q83-1815-s24b` y vuelva a actualizar. Si ya hay identificadores, añada este a la lista para que se conserven (el aviso es de tcpdf; los sitios del zip oficial lo tienen desde el principio). Si se detiene, el sitio sigue en la versión que tenía. Los sitios con 7.3.12 o posterior pueden ejecutar en su lugar `php artisan exment:update`, que lo corrige y actualiza.
- (Sitios con 7.2 o 7.3) Si se detiene con «security advisories» y nombra `robrichards/xmlseclibs`, ejecute `composer update exceedone/exment -o` y después `php artisan exment:update --no-composer`. Solo se actualiza Exment; los demás paquetes conservan su versión. Si se detiene, el sitio sigue en la versión que tenía. No añada este aviso a la lista de avisos ignorados. Con `--no-composer`, la pantalla muestra lo que hay que corregir y comandos para ejecutar a mano (`composer require …`, `composer update -W`); por ahora no los ejecute.
- En un sitio en producción (`APP_ENV=production`), antes de cambiar la base de datos aparece una pregunta de confirmación. Para ejecutarlo donde no hay pantalla (scripts, cron, CI), use `php artisan exment:update --force`. En 6.2, 7.0 y 7.1 no se puede usar `--force`: ejecute ahí `php artisan exment:update` y después `php artisan migrate --force`.

**En un servidor de alquiler (Xserver, etc.)**

- En Xserver, ejecute `composer update --ignore-platform-reqs` en lugar de `composer update`. Es porque Xserver no trae instalada de entrada la extensión Sodium de PHP (si necesita instalarla, pregunte al soporte de Xserver).
- En Sakura Internet, ejecute `nice -n 20 composer update --ignore-platform-req=ext-sodium` en lugar de `composer update`, porque el PHP del alojamiento de Sakura no tiene la extensión sodium. El script de actualización y la actualización automática también pueden detenerse por el mismo motivo. Si se detienen, actualice con los comandos de este apartado (B).
- El `php` que se usa por SSH puede ser de una versión distinta del PHP elegido en el panel de administración del servidor. Compruebe con `php --version` que es la misma versión. Si no lo es, enlace `~/bin/php` a esa versión o ejecútelo escribiendo la ruta completa, como `/usr/bin/php8.3 artisan exment:update` ([Servidor de alquiler](/es/install_rental)).

#### C. Actualización automática
Cada día comprueba si hay una versión nueva y, si la hay, ejecuta el script de actualización. Para ver cómo configurarla, consulte [Actualización automática](/es/update_auto).

- Con la actualización automática solo se sube dentro de lo que sube la «Actualización normal». **Los cambios de versión grandes, como de v6 a v7, no se suben.** Para más detalles, consulte «[Números de versión y hasta dónde se sube](/es/update?id=Números-de-versión-y-hasta-dónde-se-sube)», más abajo.

#### D. Reemplazar los archivos con el zip (cuando no se pueden usar los comandos de composer)
Sitios instalados con el zip: primero haga una copia de seguridad y luego siga estos pasos (el zip de la serie de su versión actual; para 6.2, el zip más reciente de 6.2; elija el archivo en la fila de su serie en la página de [descarga](https://exment.net/download/)).

<span class="red bold">No lo descomprima sobre la carpeta actual ni junto a ella (el `.env` del zip reemplazaría la configuración de la base de datos y la `APP_KEY`; la carpeta del zip se llama `exment`, así que descomprimirla al lado también sobrescribe la actual).</span>

1. Descomprima el zip en otra carpeta, como `/tmp`.
2. Ponga el sitio actual en mantenimiento:

    ```
    php artisan down --render="errors::503"
    ```

3. Borre `storage` en la carpeta nueva y copie en ella los actuales `storage`, `.env`, `app/Exment`, `app/Admin` (si existen) y los archivos de `public` y `config` que haya añadido o cambiado (con el mismo propietario y permisos). Vacíe `bootstrap/cache/*.php` de la carpeta nueva (conserve la carpeta).
4. Intercambie los nombres de las carpetas (por ejemplo: la carpeta actual a `exment_old`, la nueva a `exment`; conserve la carpeta antigua).
5. En la carpeta nueva ejecute lo siguiente; `up` solo cuando `migrate:status` no muestre nada Pending:

    ```
    php artisan exment:update
    php artisan migrate:status
    php artisan up
    ```

- Si vuelve a la carpeta antigua, ejecute también allí `php artisan up`.
- Los sitios con paquetes añadidos con composer (SAML, LDAP, S3...) se actualizan con los pasos de composer.

### Al subir desde una versión antigua
En los siguientes cambios de versión hay pasos manuales. No se suben con el script de actualización ni con la actualización automática.  
Compruebe todas las páginas de los cambios que hay entre su versión actual y la última versión.

| Cambio de versión | Página de los pasos |
|---|---|
| v3.x o inferior → v4.0.x | [Actualización a v4.0](/update/v4_0) (inglés) |
| v4.3.x o inferior → v4.4.x o superior | [Actualización a v4.4](/update/v4_4) (inglés) |
| v4.4.x o inferior → v5.0.0 o superior | [Actualización a v5.0](/update/v5_0_php8) (inglés) |
| v5.0.x o inferior → v6.0.0 o superior | [Actualización a v6.0](/update/v6_0_php8) (inglés) |
| <span class="red bold">v6.x o inferior → v7.0.0 o superior</span> | <span class="red bold">[Actualización a v7.0](/update/v7_0_0) (inglés)</span> (cambian la versión de Laravel y el espacio de nombres de la biblioteca de las pantallas de administración) |
| <span class="red bold">v7.2.x o inferior → v7.3.0 o superior</span> | <span class="red bold">[Actualización a v7.3](/es/update/v7_3_0)</span> (la biblioteca de las pantallas de administración pasa a 2.x: según el composer.json, solo con `composer update` puede quedarse en v7.2) |

- Para ver hasta cuándo se corrige cada versión, consulte [Periodo de soporte](/es/support_policy).

## 4. Comprobar después de actualizar
- Pulse **Ctrl+F5** (recarga forzada) en el navegador para volver a cargar la pantalla.
- En «Configuración del sistema» → «Información de la versión del sistema», compruebe que ya es la versión nueva.
- Compruebe si las tablas principales tienen el mismo número de registros que antes de actualizar.
- Abra algunos datos y compruebe que se ven los valores y los archivos adjuntos. Pruebe también una vez cada pantalla que usa a diario (listas, crear, guardar, imprimir documentos, etc.).
- Ejecute `php artisan migrate:status` en el servidor y compruebe que no hay nada «Pending». Si queda algo, ejecute otra vez `php artisan exment:update`.
- Si aparece un error, consulte [Solución de problemas](/es/troubleshooting).
- Después de actualizar, compruebe en «Gestión de funciones» las versiones nuevas de los plugins oficiales incluidos (vea «[Las actualizaciones y los plugins oficiales incluidos](/es/update?id=las-actualizaciones-y-los-plugins-oficiales-incluidos)» más abajo).

<a id="go-back"></a>

### Volver a la versión anterior a la actualización
Primero corrija el motivo que aparece en la pantalla o en el log y actualice otra vez. Solo si no es posible, vuelva a la versión anterior a la actualización como sigue (ejemplo para un sitio instalado con composer; en Windows haga lo mismo con el Explorador, por ejemplo).

<span class="red bold">Los datos introducidos o cambiados después de la copia se pierden.</span> Exporte antes lo que necesite.

**Antes de volver, mire la fecha y la hora de la copia.** Si el lote de actualización se detuvo dos veces seguidas, los pasos que aparecen en la pantalla usan la copia hecha antes de la primera actualización. Si el sitio se siguió usando después de la primera, los datos introducidos entre ambas se pierden. No borre la copia más reciente, hecha al comienzo de la segunda ejecución (en `storage/app/backup/list`). Si se introdujeron datos después de la primera, consulte al administrador del sitio o a la empresa que lo instaló antes de volver.

Necesita `composer.json` y `composer.lock` de antes de la actualización y el zip de la copia de antes de la actualización (en `storage/app/backup/list`). [Mire antes dentro del zip](/es/backup?id=check_backup_db). En un sitio donde un script `v1.4.2` o superior se detuvo al actualizar la base de datos, los dos archivos de antes están en la carpeta de Exment con los nombres `composer.json.before-update` y `composer.lock.before-update`.

1. Detenga cron, los workers de la cola y la actualización automática.
2. Ejecute estos comandos en la carpeta de Exment. **Primero vuelven los programas y después la base de datos** (al revés, la base de datos pasa otra vez a la forma nueva). Escriba el nombre del archivo zip sin `.zip`.

~~~
mv vendor vendor.failed
cp (carpeta con las copias)/composer.json composer.json
cp (carpeta con las copias)/composer.lock composer.lock
composer install --no-plugins
php artisan exment:restore (nombre del archivo zip) --yes
php artisan exment:update
~~~

- En Xserver, añada también `--ignore-platform-reqs` a `composer install`.
- En Sakura Internet, añada también `--ignore-platform-req=ext-sodium` a `composer install`.
- **Si vuelve a una versión de 6.2:** después de `composer install` y antes de restaurar, ejecute la línea de [Antes de restaurar en 6.2](/es/backup?id=restore-emoji-62).
- La última línea, `php artisan exment:update`: en un sitio en producción (APP_ENV=production) responda yes cuando pregunte. No la omita: quedarían archivos de las pantallas de la versión nueva y las páginas después de iniciar sesión pueden dar un error (500).
- Mientras vuelve atrás (desde `composer install` hasta el último `exment:update`), las páginas pueden dar un error (500). Se abren cuando se han ejecutado todas las líneas.
- Si después de volver atrás la página de inicio de sesión sigue dando un error (500), puede que queden archivos de las pantallas creados por la versión nueva. `php artisan view:clear` dice «cleared successfully» aunque no haya podido borrarlos. En Linux, si el usuario que escribe los comandos no es el del servidor web, ejecute `sudo -u www-data find storage/framework/views -maxdepth 1 -type f -name '*.php' -delete` en la carpeta de Exment (en lugar de `www-data` ponga el usuario de su servidor web; puede ser `apache` o `nginx`, por ejemplo). Solo se borran los archivos de las pantallas; se crean de nuevo al abrir el sitio.
- Si entre las líneas que muestra el script de actualización para volver atrás está `php artisan view:clear`, escriba también esa línea, aunque el `composer install` anterior haya terminado con un error. Después corrija la causa del error y escriba de nuevo la línea de `composer install` que aparece en la pantalla.
- Con un Composer antiguo (por ejemplo, 2.5), `composer install` puede detenerse con «TypeError». Ejecute la misma línea una vez más y continúe después con las líneas siguientes.
- Si la versión a la que vuelve es la 7.2.16 o posterior (7.2) o la 7.3.12 o posterior (7.3), escriba la última línea como `php artisan exment:update --no-composer`. Sin la opción, composer vuelve a actualizar a la versión nueva. Se comprobó con la línea 7.2, en Linux y Windows.
- En MySQL 8, si vuelve a 6.2, 7.0, 7.1 o a una versión hasta la 7.2.8, active `local_infile` en el servidor MySQL antes de restaurar ([Copia de seguridad](/es/backup)). Si está desactivado, pueden quedar tablas vacías.
- En los sitios con un worker de colas y `QUEUE_CONNECTION=database` en `.env`: detenga el worker antes de `exment:restore` y, después de restaurar y antes de iniciarlo de nuevo, ejecute `php artisan queue:clear database --queue=default --force`. Así no se envían por segunda vez los correos y webhooks que estaban en espera al hacer la copia. También se borran las demás tareas en espera y lo que aún no se había enviado.
- Compruebe que puede iniciar sesión y la versión con `composer show exceedone/exment`; después vuelva a iniciar lo que detuvo. La carpeta `vendor.failed` se puede borrar entonces.
- Sin la copia de `composer.lock`, `composer require` con el número de versión puede rechazarse en una versión antigua con avisos de seguridad. Si tiene una copia de toda la carpeta, vuelva a ella.
- Tras actualizar a otra línea (por ejemplo, de 7.2 a 7.3), consulte en la página de esa versión cómo volver atrás. No use `php artisan migrate:rollback`.

## Las actualizaciones y los plugins oficiales incluidos
Desde Exment v7.2.1, los plugins oficiales gratuitos (gestión de proyectos, mesa de soporte, Groupware) se incluyen con Exment (el paquete exceedone/exment-plugins-release).

`composer update` y `php artisan exment:update` (y también el lote de actualización y la actualización automática) traen los plugins incluidos nuevos junto con el nuevo Exment. **Pero los plugins que usa el sitio no se cambian solos.** Un plugin tiene datos y ajustes, así que un administrador del sistema decide cuándo cambiar.

Por eso, después de una actualización, un sitio tiene dos tipos:

| | Dónde | Cuándo cambia |
| --- | --- | --- |
| El plugin en uso | La carpeta de plugins del sitio y la base de datos | Cuando un administrador del sistema lo cambia en «Gestión de funciones» |
| El plugin incluido | Dentro del paquete de Exment (exceedone/exment-plugins-release) | Cuando se actualiza Exment |

### Cómo cambiar
1. Abra «[Gestión de funciones](/es/feature?id=plugins-oficiales-gratuitos-incluidos-con-exment)». Los plugins incluidos aparecen en «Plugins oficiales gratuitos (incluidos con Exment)».
2. Cuando hay una versión nueva, aparece «Está disponible la versión ○○.». Pulse «Actualizar a esta versión» para cambiar. Los ajustes, los menús y los permisos se conservan.
3. La versión anterior al cambio se conserva. Si algo no funciona, vuelva con «Volver a la versión anterior (○○)».

- Solo aparecen los plugins oficiales cuya firma de Exceed One se pudo comprobar.
- Cuando una versión nueva tiene una corrección de seguridad, se avisa una vez a los administradores del sistema: con un aviso en su inicio y en la campana (y por correo en los sitios que envían correo). Vea [Aviso de correcciones de seguridad](/es/feature?id=aviso-de-correcciones-de-seguridad).
- Un plugin para el que nunca se pulsó «Usar» no se instala con una actualización.
- En un sitio cuyo proveedor cambia las versiones (como Exment SaaS), no aparecen los botones; los cambia el proveedor.

### Cuándo llegan versiones nuevas incluidas
- Exment 7.2.x usa el paquete exceedone/exment-plugins-release en el rango `~7.2.0`. Así, `composer update` trae los plugins incluidos más recientes de 7.2.x **aunque Exment no tenga una versión nueva** (por ejemplo, ExmentPM 1.7.24 llega con el paquete 7.2.22).
- Cuando llegan, los plugins en uso no cambian. Solo cambian cuando un administrador del sistema pulsa «Actualizar a esta versión» en «Gestión de funciones».
- El zip que se descarga de exment.net contiene los plugins incluidos del día en que se creó. El zip solo se vuelve a crear para una versión nueva de Exment. Un sitio instalado desde el zip también recibe los plugins incluidos más nuevos en su siguiente `composer update`.
- Exment 7.3 recibe los mismos plugins incluidos que 7.2 (los plugins oficiales funcionan en ambos; Exment 7.3 usa el paquete en el rango `^7.2`).

## Números de versión y hasta dónde se sube
El número de versión de Exment es «mayor . menor . parche» (ejemplo: v7.1.0). La forma de actualizar cambia según qué número sube.

| Tipo | Ejemplo | Contenido | Forma de actualizar |
|---|---|---|---|
| Parche | v7.0.2 → v7.0.3 | Solo correcciones de errores y de vulnerabilidades | Se sube con la actualización normal |
| Menor | v7.0.x → v7.1.0 | Incluye funciones nuevas. Las pantallas pueden cambiar un poco | Se sube con la actualización normal. Antes de subir, consulte las [Notas de la versión](/release_note) (inglés) |
| Mayor | v6.x → v7.0 | Cambian mucho los requisitos de Laravel y PHP y la estructura del programa | **No se sube con la actualización normal**. Súbala con los pasos de «Al subir desde una versión antigua» |

### Por qué las versiones mayores no se suben automáticamente
- El script de actualización y la actualización automática usan `composer update`. `composer update` pasa a la versión más nueva dentro del rango escrito en `composer.json`.
- Por ejemplo, si está escrito `"exceedone/exment": "^7.0"`, llega hasta la última v7.x. No pasa a v8. Con `"^6.2"`, aunque haya salido v7, llega hasta la última v6.x.
- Si sigue usando v6 con la actualización automática en marcha, la actualización automática considera que «hay una versión más nueva (v7)» y ejecuta el script de actualización cada día (la versión sigue siendo la última v6.x). Valore si sube a v7 o si detiene la actualización automática mientras no suba.

## Otros
- Instalar una versión en desarrollo, volver a una versión anterior, sustituir temporalmente el programa: [Instalación de versiones en desarrollo y de versiones anteriores](/es/update_tmp)
