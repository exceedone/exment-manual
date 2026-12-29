# (Para usuarios avanzados, versión beta) Creación del entorno con Azure Web Apps
En esta página se explica cómo instalar Exment en Azure App Service (Web Apps) sobre Linux, con Azure Database for MySQL.

> **Hemos probado estos pasos hasta el final en una suscripción real de Azure.**
> - Fecha y tamaño: 30 de diciembre de 2026; Exment 7.3.23; App Service (Linux, PHP 8.3) en Basic B1; Azure Database for MySQL Flexible Server 8.4 en B1ms
> - Lo que funcionó: la instalación, la apertura de las pantallas, la programación de tareas, la copia de seguridad y la restauración, y la actualización
> - Lo que no hemos probado: planes de precios más grandes que B1, varias instancias de la aplicación web, Azure Blob Storage, Redis y una red virtual (VNet)
>
> En Basic B1, los comandos tardan en arrancar (paso 7). Para producción, considere también instalar Exment en una máquina virtual (Linux) con [Creación del entorno en Linux](/es/install_linux) o usar [Docker](/es/install_docker).

El procedimiento general es el siguiente.

1. Crear MySQL
2. Crear la aplicación web
3. Hacer que `public` sea la raíz de documentos
4. Configurar PHP
5. Colocar Exment en la aplicación web
6. Instalar
7. Configurar la programación de tareas (WebJobs)
8. Decidir dónde se guardan los archivos y las sesiones (al ampliar a varias instancias)

<figure class="dg" data-dg="azure_shape" role="group" aria-label="La configuración terminada en Azure">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Navegador</b><small>PC o móvil de cada usuario</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-amber"><div class="dg-title"><i class="dg-i i-cloud"></i>Azure</div>
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-server"></i>App Service (aplicación web)</div>
<div class="dg-node c-blue h main"><i class="dg-i i-window"></i><div class="dg-t"><b>Exment</b><small>Funciona con nginx y PHP</small></div></div>
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-i i-file"></i><div class="dg-t"><b>Carpeta /home</b><small>Contiene Exment y los archivos adjuntos</small><small>Se conserva tras reiniciar</small></div></div>
<div class="dg-node c-violet"><i class="dg-i i-clock"></i><div class="dg-t"><b>Programación de tareas</b><small>Configurar WebJobs para llamarla cada minuto</small></div></div>
</div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-i i-data"></i><div class="dg-t"><b>Base de datos</b><small>Azure Database for MySQL</small></div></div>
</div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">Exment funciona dentro de la aplicación web y los datos van a MySQL en Azure. Los cambios hechos fuera de /home se pierden al reiniciar</figcaption>
</figure>

※Los nombres del portal de Azure aparecen aquí en inglés. Si su portal está en español, los menús tienen otro nombre.

## Componentes
En esta página se crea lo siguiente.

- Azure App Service (Linux)
    - Entorno de ejecución: PHP 8.3 (el [entorno de funcionamiento](/es/server?id=Entorno-de-funcionamiento) de Exment 7.3 es PHP 8.2 o posterior; se recomienda 8.3)
    - Servidor web: nginx (incluido en el entorno PHP de App Service)
    - Plan de precios: Basic o superior (para usar "Always on")
- Azure Database for MySQL - Flexible Server
    - MySQL 8.4 (también se puede usar 8.0, pero su soporte estándar en Azure termina el 31-01-2027)
- Solo si hace falta
    - Azure Blob Storage (lugar para los archivos adjuntos y otros archivos)
    - Azure Managed Redis (lugar para las sesiones y la caché, cuando la aplicación web usa varias instancias)

En App Service solo se conservan las carpetas que están en `/home` (no se pierden al reiniciar y todas las instancias las comparten). Coloque Exment en `/home/site/wwwroot`. Los cambios hechos en otros lugares se pierden al reiniciar.

## Puntos de atención

- Según su entorno y las versiones que use, puede que no todo se pueda configurar exactamente como se indica aquí. Gracias por su comprensión.
- Esta página solo describe los pasos para que Exment funcione en Azure App Service. No explica conocimientos generales de informática, como el manejo de Azure, SSH o las bases de datos. Gracias por su comprensión.
- En los comandos, cambie `<resource-group-name>` y `<app-name>` por los nombres de su grupo de recursos y de su aplicación web. Los comandos `az` se ejecutan, por ejemplo, en [Azure Cloud Shell](https://shell.azure.com).
- Si aparece un error durante la instalación, consulte [Solución de problemas](/es/troubleshooting) y "[Si algo no funciona](/es/install_azure_web_apps?id=Si-algo-no-funciona)" en esta página.
- Estos pasos se basan en las páginas de Microsoft [Tutorial: PHP app with MySQL and Redis](https://learn.microsoft.com/en-us/azure/app-service/tutorial-php-mysql-app) y [Configure a PHP app](https://learn.microsoft.com/en-us/azure/app-service/configure-language-php?pivots=platform-linux).

## Pasos

### 1. Crear MySQL
En el portal de Azure, cree un "Azure Database for MySQL flexible server".

- Versión: 8.4
- Compute + storage: a su elección (para empezar en pequeño, por ejemplo Burstable B1ms)
- Nombre de usuario y contraseña del administrador: los que usted decida
- Red: una de estas dos opciones
    - **Public access**: active "Allow public access from any Azure service within Azure to this server". ※Este ajuste permite todas las conexiones desde Azure, incluidas las de las suscripciones de otros clientes. Ponga siempre una contraseña difícil de adivinar. Si quiere limitar más las conexiones, desactive este ajuste y, después de crear la aplicación web, añada a las reglas del firewall solo las direcciones IP de salida de la aplicación web.
    - **Private access (VNet integration)**: MySQL queda dentro de una red virtual. La aplicación web también necesita la "VNet integration" con esa misma red virtual.

※Si en la pantalla de creación de la aplicación web elige "MySQL - Flexible Server" en la pestaña "Database", también puede crear a la vez la aplicación web, la red virtual y MySQL (privado). Es la forma del tutorial de Microsoft.

De forma predeterminada, Azure Database for MySQL solo acepta conexiones cifradas (TLS 1.2) (`require_secure_transport = ON`). Deje este ajuste como está.

#### Base de datos y usuario para Exment
Conéctese a MySQL y cree una base de datos **vacía** para Exment y un usuario que pueda usarla. Si se conecta desde su PC, añada primero su dirección IP a las reglas del firewall y conéctese así (el archivo del certificado es [DigiCert Global Root G2](https://cacerts.digicert.com/DigiCertGlobalRootG2.crt.pem)).

~~~
mysql -h (nombre del servidor).mysql.database.azure.com -u (usuario administrador) -p --ssl-mode=REQUIRED --ssl-ca=DigiCertGlobalRootG2.crt.pem
~~~

~~~sql
CREATE DATABASE exment_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'exment_user'@'%' IDENTIFIED BY '(contraseña)';
GRANT ALL PRIVILEGES ON exment_database.* TO 'exment_user'@'%';
~~~

※Si a MySQL solo se llega desde la red virtual de la aplicación web, también puede conectarse desde el SSH del paso 6.

### 2. Crear la aplicación web
En el portal de Azure, elija "App Service" → "Create" → "Web App" y créela con estos ajustes.

- Publish: Code
- Runtime stack: PHP 8.3
- Operating system: Linux
- Region: a su elección (la misma región que MySQL)
- Pricing plan (plan de precios): Basic o superior  
※En nuestra prueba con Basic B1, una pantalla se abría casi siempre en 2 o 3 segundos y a veces en 4 a 8 segundos, y un comando `php artisan` tardaba unos 30 segundos solo en arrancar. Los tiempos cambian según la carga del momento. No hemos comprobado la velocidad de los planes más grandes que B1.  
※En una suscripción nueva, los planes que se pueden elegir a veces están limitados (vea "[Si algo no funciona](/es/install_azure_web_apps?id=Si-algo-no-funciona)").

Después de crearla, abra "Settings" → "Configuration" → "General settings" de la aplicación web y ajuste lo siguiente.

- Always on: On  
※Si se deja en Off (valor predeterminado), la aplicación se detiene tras 20 minutos sin accesos y la programación de tareas del paso 7 no se ejecuta. "Always on" está disponible a partir del plan Basic.
- HTTPS Only: On

Con la CLI de Azure, use este comando.

~~~
az webapp config set --resource-group <resource-group-name> --name <app-name> --always-on true
~~~

### 3. Hacer que `public` sea la raíz de documentos
Exment (Laravel) usa la carpeta `public` como entrada del sitio web. El entorno PHP de App Service funciona con nginx y, de forma predeterminada, la entrada es `/home/site/wwwroot`.  
Si cambia directamente el archivo de configuración de nginx (`/etc/nginx/sites-available/default`), vuelve a su estado original al reiniciar. Por eso, guarde el archivo de configuración en la carpeta de Exment y haga que se copie en cada arranque.

**(1) Cree un archivo llamado `default` en la carpeta raíz de Exment.**  
El contenido siguiente es el ejemplo de Microsoft ([default de laravel-tasks](https://github.com/Azure-Samples/laravel-tasks/blob/main/default)), al que se ha añadido el tamaño de los archivos que se pueden subir (`client_max_body_size`). De forma predeterminada, nginx no acepta archivos de más de 1 MB. Para subir archivos hasta el valor recomendado de Exment (10 MB), ponga un valor algo mayor que el archivo, porque también se envían los demás datos del formulario. En nuestra prueba, con `10M` un archivo de exactamente 10 MB (10.485.760 bytes) se rechazó con "413", y con `20M` se aceptó. Ponga el mismo valor en `post_max_size` en el paso 4.

~~~
server {
    listen 8080;
    listen [::]:8080;
    root /home/site/wwwroot/public;
    index  index.php index.html index.htm;
    server_name  example.com www.example.com;
    port_in_redirect off;
    client_max_body_size 20M;

    location / {
        index  index.php index.html index.htm hostingstart.html;
        try_files $uri $uri/ /index.php?$args;
    }

    location = /50x.html {
        root   /html/;
    }

    # Disable .git directory
    location ~ /\.git {
        deny all;
        access_log off;
        log_not_found off;
    }

    location ~ [^/]\.php(/|$) {
        fastcgi_split_path_info ^(.+?\.php)(|/.*)$;
        fastcgi_pass 127.0.0.1:9000;
        include fastcgi_params;
        fastcgi_param HTTP_PROXY "";
        fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
        fastcgi_param PATH_INFO $fastcgi_path_info;
        fastcgi_param QUERY_STRING $query_string;
        fastcgi_intercept_errors on;
        fastcgi_connect_timeout         300;
        fastcgi_send_timeout           3600;
        fastcgi_read_timeout           3600;
        fastcgi_buffer_size 128k;
        fastcgi_buffers 4 256k;
        fastcgi_busy_buffers_size 256k;
        fastcgi_temp_file_write_size 256k;
    }
}
~~~

※Guarde este archivo con saltos de línea LF (con el CRLF de Windows puede que no funcione bien).

**(2) Configure el comando de inicio.**  
En la aplicación web, abra "Settings" → "Configuration" → "Stack settings", escriba el siguiente comando en "Startup command" y guarde.

~~~
cp /home/site/wwwroot/default /etc/nginx/sites-available/default && service nginx reload
~~~

Con la CLI de Azure, use este comando.

~~~
az webapp config set --resource-group <resource-group-name> --name <app-name> --startup-file "cp /home/site/wwwroot/default /etc/nginx/sites-available/default && service nginx reload"
~~~

El archivo `default` se coloca junto con Exment en el paso 5.

### 4. Configurar PHP

#### Extensiones
El entorno PHP 8.3 de App Service ya incluye las extensiones que necesita Exment (gd (con FreeType), mbstring, intl, zip, bcmath, pdo_mysql, sodium, opcache y otras).  
Puede ver las extensiones instaladas si ejecuta `php -m` en el SSH del paso 6.

#### Valores de php.ini
Cambie los valores de php.ini según los [ajustes recomendados](/es/server?id=Ajustes-recomendados) de Exment. Coloque un archivo .ini en `/home/site/ini` y haga que PHP lea esa carpeta.

**(1) Añada el ajuste de la aplicación `PHP_INI_SCAN_DIR`.**  
Ejecute el siguiente comando (también puede añadirlo en el portal, en "Settings" → "Environment variables" → "App settings").

~~~
az webapp config appsettings set --resource-group <resource-group-name> --name <app-name> --settings PHP_INI_SCAN_DIR="/usr/local/etc/php/conf.d:/home/site/ini"
~~~

※`/usr/local/etc/php/conf.d` es la carpeta de configuración original. No la quite; añada `/home/site/ini` detrás, separada con `:`. Si quita la carpeta original, nginx devuelve 404.

**(2) Cree el archivo .ini por SSH.**  
Abra SSH en la aplicación web con "Development Tools" → "SSH" → "Go" y ejecute los siguientes comandos. El archivo se escribe con `echo`.

~~~
cd /home/site
mkdir ini
echo "memory_limit = 512M" >> ini/exment.ini
echo "max_input_vars = 10000" >> ini/exment.ini
echo "upload_max_filesize = 10M" >> ini/exment.ini
echo "post_max_size = 20M" >> ini/exment.ini
echo "max_file_uploads = 100" >> ini/exment.ini
echo "max_execution_time = 180" >> ini/exment.ini
~~~

**(3) Reinicie la aplicación web** ("Restart" en "Overview").

### 5. Colocar Exment en la aplicación web
Coloque los archivos de Exment en App Service. Aquí se explica cómo crear la carpeta de Exment en su PC, comprimirla en un zip e implementarla.

#### (1) Crear la carpeta de Exment en su PC
Instale PHP 8.3 y composer en su PC y cree la carpeta de Exment con los pasos de la [instalación manual](/es/quickstart_manual).  
※Use la misma versión de PHP que App Service (8.3).

~~~
composer create-project "laravel/laravel=12.*" exment
cd exment
composer config audit.ignore PKSA-2q83-1815-s24b
~~~

- `composer config audit.ignore PKSA-2q83-1815-s24b` hace falta con Composer 2.9 o posterior. A partir de Composer 2.9, la comprobación de seguridad de las dependencias (`PKSA-2q83-1815-s24b`) no deja instalar la biblioteca de PDF antigua que usa Exment (tecnickcom/tcpdf 6), y el `composer require exceedone/exment` posterior se detiene con un error. El aviso trata de la carga de archivos de internet en un PDF, una función que Exment no usa. Este comando excluye de la comprobación solo ese aviso. Dejará de hacer falta cuando Exment pase a la nueva biblioteca de PDF.

A continuación, abra `.env` y cambie los siguientes valores. Los demás valores (idioma, zona horaria, etc.) son los mismos que en "Cambio de .env" de la [instalación manual](/es/quickstart_manual). **Cambie `.env` antes del siguiente `composer require`.**

~~~
APP_URL=https://(nombre de la aplicación web).azurewebsites.net

DB_CONNECTION=mysql
DB_HOST=(nombre del servidor).mysql.database.azure.com
DB_PORT=3306
DB_DATABASE=exment_database
DB_USERNAME=exment_user
DB_PASSWORD=(contraseña)
# Certificado para la conexión cifrada con Azure Database for MySQL (incluido en App Service)
MYSQL_ATTR_SSL_CA=/etc/ssl/certs/ca-certificates.crt

APP_TIMEZONE=Asia/Tokyo
APP_LOCALE=ja

SESSION_DRIVER=file
CACHE_STORE=file
QUEUE_CONNECTION=sync

# En App Service, el balanceador de carga recibe el HTTPS y las peticiones llegan a la aplicación web por HTTP
ADMIN_HTTPS=true
ADMIN_USE_APP_URL=true
ADMIN_TRUST_PROXY_IPS=*
~~~

- El significado de `ADMIN_HTTPS` y de los demás valores está en [Configuración cuando se usa un proxy inverso](/es/additional_reverse_proxy).
- `MYSQL_ATTR_SSL_CA` es un ajuste que lee `config/database.php` de Laravel 12. Puede que su PC no tenga ese archivo, así que no ejecute en él los procesos de Exment que usan la base de datos.

Después, instale Exment.

~~~
composer config --no-plugins allow-plugins.kylekatarnls/update-helper true
composer require exceedone/exment=^7.0 -W
php artisan vendor:publish --provider="Exceedone\Exment\ExmentServiceProvider"
php artisan passport:keys
~~~

※En nuestra prueba, cuando el PC no podía conectarse al MySQL de Azure, los comandos `php artisan` del PC (como `package:discover`, al final de `composer require`) a veces se quedaban parados varios minutos. En ese caso, ponga `DB_HOST=127.0.0.1` delante del comando (por ejemplo, `DB_HOST=127.0.0.1 php artisan passport:keys`). El valor solo cambia durante ese comando; `.env` no cambia.

Por último, coloque el archivo `default` del paso 3 en esta carpeta (en el mismo lugar que `artisan`).

#### (2) Poner los valores de .env en los ajustes de la aplicación (opcional)
Si no quiere incluir en el zip datos secretos como las contraseñas, puede poner los valores de `.env` en "App settings" de la aplicación web. Se pasan a PHP como variables de entorno y se guardan cifrados. Cuando existe una variable de entorno con el mismo nombre, Laravel la usa en lugar de `.env`.

~~~
az webapp config appsettings set --resource-group <resource-group-name> --name <app-name> --settings DB_PASSWORD="(contraseña)"
~~~

- Al cambiar los ajustes de la aplicación, la aplicación web se reinicia.
- **APP_KEY** es la clave con la que se cifran los datos. Se escribe en `.env` al ejecutar `composer create-project`. Si la pone en los ajustes de la aplicación, copie el valor de `.env` tal cual. Si está vacío, use un valor creado en su PC con `php artisan key:generate --show`. **Si cambia APP_KEY después de la instalación, los datos cifrados ya no se podrán leer.**
- No hemos comprobado si la programación de tareas del paso 7 puede leer los valores de los ajustes de la aplicación. Al principio, recomendamos escribirlos en `.env`.

#### (3) Comprimir en zip e implementar
Comprima en un zip el **contenido** de la carpeta de Exment (no la carpeta en sí: al abrir el zip, `artisan` y `public` deben verse en el primer nivel). En Windows, ejecute los siguientes comandos en WSL, Git Bash o similar.

~~~
cd exment
zip -r ../exment.zip .
~~~

Impleméntelo en App Service con el siguiente comando. El contenido se extrae en `/home/site/wwwroot` y la aplicación web se reinicia.

~~~
az webapp deploy --resource-group <resource-group-name> --name <app-name> --src-path ../exment.zip
~~~

- De forma predeterminada, la implementación con zip no ejecuta la compilación (`composer install`). Con los pasos anteriores, `vendor` ya está en el zip, así que no hay que cambiar nada (si pone el ajuste de la aplicación `SCM_DO_BUILD_DURING_DEPLOYMENT=true`, `composer install` se ejecuta durante la implementación).
- El tamaño máximo del zip es de 2.048 MB.
- **Justo después de cambiar un ajuste o de reiniciar, espere 2 o 3 minutos antes de implementar.** Durante un reinicio, la implementación puede fallar con un error 502.
- **Si aparece "504" o "GatewayTimeout", no vuelva a intentarlo enseguida.** En Basic B1, el comando agotó el tiempo de espera a los 4 minutos aproximadamente, pero la implementación continuó y terminó bien a los 6 minutos aproximadamente. Compruebe que ha terminado con el siguiente comando o en el portal, en "Logs" de "Deployment Center".

~~~
az webapp log deployment list --resource-group <resource-group-name> --name <app-name>
~~~

- También puede implementar de otra forma, por ejemplo con GitHub Actions.

※También puede usar el zip de la [instalación fácil](/es/quickstart_easy) (`https://exment.net/downloads/en/exment.zip`). Al extraerlo se crea la carpeta `exment`. Siga este orden.

1. Coloque el archivo `default` del paso 3 en la carpeta `exment`.
2. Abra con un editor el `.env` de la carpeta `exment` y ponga los mismos valores que en "(1) Crear la carpeta de Exment en su PC" (`APP_URL`, `DB_…`, `MYSQL_ATTR_SSL_CA`, `ADMIN_…`). Si ya hay una línea con el mismo nombre, cambie esa línea. Si no la hay, añada primero un salto de línea al final del archivo y escríbala en una línea nueva.
3. Comprima en un zip el **contenido** de la carpeta `exment` e impleméntelo.

Si implementa sin cambiar `.env`, las URL de las pantallas quedan en `http` y el diseño de las pantallas puede verse mal.

### 6. Instalar
Abra SSH en la aplicación web con "Development Tools" → "SSH" → "Go" y ejecute los siguientes comandos.

~~~
cd /home/site/wwwroot
php artisan exment:install
~~~

Cuando termine la instalación, abra `https://(nombre de la aplicación web).azurewebsites.net/admin` en el navegador y haga la [configuración inicial](/es/first_setting). Si no se abre con `/admin`, ábralo sin esa parte.

![La pantalla de la configuración inicial tras la instalación (en inglés)](../img/install/azure_initialize.webp)

Cuando termina la configuración inicial e inicia sesión, se abre el panel. Las imágenes de esta página muestran la pantalla en inglés.

![El panel después de iniciar sesión (en inglés)](../img/install/azure_home.webp)

- Si usó el zip de la instalación fácil, además de los comandos SSH anteriores, también puede abrir la URL de la aplicación web (con `/admin` al final) en el navegador e instalar siguiendo las indicaciones de la pantalla ([instalación fácil](/es/quickstart_easy)).
- "Guardar" en la configuración inicial tardó unos 40 segundos en Basic B1. Espere a que termine sin cerrar la pantalla.
- De los archivos que cambie por SSH, solo se conservan los que están en `/home`.
- Si aparece un error de permisos (Permission denied), ejecute `php artisan exment:setup-dir` por SSH ([Configuración de los permisos de archivos](/es/server?id=Configuración-de-los-permisos-de-archivos)).
- En `/home` de App Service no se pueden cambiar los permisos de los archivos. Por eso, "Permisos de los archivos importantes" y "Registros y datos personales" de la [comprobación de seguridad](/es/security_check) siguen en "Corríjalo". Permita abrir SSH y "Advanced Tools (Kudu)" solo a las personas que lo necesiten.

"Permisos de los archivos importantes" se muestra así (pantalla de nuestra prueba del 30 de diciembre).

!["Permisos de los archivos importantes" en la comprobación de seguridad (en inglés)](../img/install/azure_security.webp)

### 7. Configurar la programación de tareas (WebJobs)
Las notificaciones, las copias de seguridad automáticas y otras funciones de Exment necesitan que `php artisan schedule:run` se ejecute cada minuto ([Programación de tareas](/es/additional_task_schedule)).  
App Service (Linux) no tiene cron, así que se usan los **WebJobs** de App Service (scripts que se ejecutan a horas fijas).

**(1) Añada un ajuste de la aplicación.** Para usar WebJobs en Linux, ponga `WEBSITE_SKIP_RUNNING_KUDUAGENT` en `false`.

~~~
az webapp config appsettings set --resource-group <resource-group-name> --name <app-name> --settings WEBSITE_SKIP_RUNNING_KUDUAGENT=false
~~~

**(2) Cree en su PC los 2 archivos siguientes.** Use saltos de línea LF en ambos.

`run.sh`

~~~
#!/bin/bash
cd /home/site/wwwroot
php artisan schedule:run
~~~

`settings.job` (se ejecuta en el segundo 0 de cada minuto. El CRON de WebJobs empieza por los "segundos")

~~~
{
    "schedule": "0 * * * * *"
}
~~~

**(3) Comprima los 2 archivos en un zip.** `run.sh` y `settings.job` deben quedar en el primer nivel del zip. Dé permiso de ejecución a `run.sh`.

~~~
chmod +x run.sh
zip exment-schedule.zip run.sh settings.job
~~~

**(4) Añada el WebJob.** En la aplicación web, abra "Settings" → "WebJobs" → "Add" y escriba lo siguiente.

- Name: a su elección (por ejemplo, exment-schedule)
- File Upload: el zip que ha creado
- Type: Triggered
- Triggers: Scheduled
- CRON Expression: `0 * * * * *`

**(5) Compruebe que se ejecuta.** En "Logs" del WebJob, compruebe que se ejecuta cada minuto. En el lado de Exment, añada `EXMENT_DEBUG_MODE_SCHEDULE=true` a `.env`, ponga `LOG_LEVEL` en `debug` y ejecute `php artisan config:clear`; así se escribe un registro cada minuto en `storage/logs/laravel.log` ("Salida de registros" en [Programación de tareas](/es/additional_task_schedule)). Cuando termine la comprobación, borre la línea que añadió, devuelva `LOG_LEVEL` a su valor anterior y ejecute otra vez `php artisan config:clear` (`php artisan config:cache` si usa la caché de los ajustes). Si añade la línea por SSH con `echo`, compruebe antes que la última línea de `.env` termina con un salto de línea (después de la instalación puede faltar, y entonces la línea nueva quedaría unida a la última).

Puntos de atención de este método:

- **"Always on" es necesario** (paso 2). Si está en Off, la aplicación se detiene tras 20 minutos sin accesos y el WebJob tampoco se ejecuta. "Always on" está disponible a partir del plan Basic.
- Un WebJob programado se ejecuta solo en una de las instancias, aunque la aplicación web use varias (el mismo proceso no se ejecuta dos veces).
- Si la implementación está conectada a un control de código fuente como GitHub, no se puede añadir un WebJob desde el portal. En ese caso, coloque `run.sh` y `settings.job` en `App_Data/jobs/triggered/exment-schedule/` dentro de la carpeta de Exment e impleméntelos juntos.
- Resultado de nuestra prueba (Basic B1): la mayoría de las ejecuciones terminó en 30 segundos a 1 minuto, y casi todo el tiempo la tarea se ejecutó cada minuto. Durante procesos pesados, como una implementación o una restauración, una ejecución tardó unos 4 minutos o se canceló. Según la carga, también puede ejecutarse cada 3 o 4 minutos. Compruebe con (5) cada cuánto se ejecuta en su plan. **Si debe ejecutarse sin falta cada minuto, ejecute `php artisan schedule:run` con cron en una máquina virtual Linux pequeña o con Docker.** En ese caso, otro servidor no puede leer los archivos adjuntos guardados en `/home` de App Service, así que hay que guardarlos en Azure Blob Storage (paso 8).

### 8. Archivos y sesiones (al ampliar a varias instancias)

#### Archivos
De forma predeterminada, los archivos adjuntos, las copias de seguridad, las plantillas y los plugins se guardan en `storage`, dentro de la carpeta de Exment (`/home/site/wwwroot/storage`). `/home` se conserva al reiniciar y lo comparten todas las instancias, así que puede dejarlo como está.  
Si quiere guardarlos en Azure Blob Storage, siga los pasos de "Azure Blob" en [Cambiar el lugar donde se guardan los archivos](/es/additional_file_saveplace).

#### Sesiones y caché
Con una sola instancia, puede dejar `SESSION_DRIVER=file` y `CACHE_STORE=file`.  
Con varias instancias, recomendamos guardar las sesiones y la caché en Redis. En Azure se usa Azure Managed Redis. La configuración está en "Lado del servidor web" de [Cambiar el driver de sesión y de caché](/es/additional_session_cache_driver).

- El entorno PHP de App Service incluye la extensión de Redis (phpredis).
- La conexión con Azure Managed Redis va cifrada (TLS). En el tutorial de Microsoft, el puerto es 10000 y se añade `'scheme' => 'tls',` a la conexión de Redis en `config/database.php`. En Exment, añádalo tanto en `default` (lo usan las sesiones) como en `cache` (lo usa la caché).

~~~php
        'default' => [
            'scheme' => 'tls',
            'url' => env('REDIS_URL'),
            'host' => env('REDIS_HOST', '127.0.0.1'),
            // (el resto queda igual)
~~~

### Copia de seguridad
El entorno PHP de App Service incluye los comandos `mysql` y `mysqldump` (cliente de MariaDB 10.11, a diciembre de 2026). En nuestra prueba con MySQL 8.4, la copia de seguridad con `php artisan exment:backup` y la restauración con `php artisan exment:restore` terminaron sin errores (casi sin datos: unos 2 minutos la copia y unos 4 minutos la restauración). Vea [Copia de seguridad](/es/backup).  
Además, para la base de datos use las copias de seguridad automáticas de Azure Database for MySQL (de forma predeterminada se hacen cada día y se guardan 7 días; se puede cambiar entre 1 y 35 días, y se puede restaurar a cualquier momento). Para los archivos adjuntos y demás archivos, guarde aparte `/home/site/wwwroot/storage` o téngalos en Azure Blob Storage.

### Actualización

<figure class="dg" data-dg="azure_update" role="group" aria-label="Pasos para actualizar Exment en Azure">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-n corner">1</i><i class="dg-i i-zip"></i><div class="dg-t"><b>Hacer una copia de seguridad</b><small>Guardar también .env y storage del servidor</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-box"></i><div class="dg-t"><b>Preparar el zip del nuevo Exment</b><small>No incluir .env ni storage en el zip</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-upload"></i><div class="dg-t"><b>Desplegar el zip en Azure</b><small>Si aparece «504», no repetir enseguida: comprobar si ha terminado</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">4</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>Ejecutar el comando por SSH</b><small>php artisan exment:update --force</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-n corner">5</i><i class="dg-i i-check"></i><div class="dg-t"><b>Comprobar</b><small>¿La versión es la nueva?</small><small>¿Se abren las pantallas?</small></div></div>
</div>
<div class="dg-foot box" style="word-break:keep-all;overflow-wrap:anywhere">Si .env y storage no están en el zip, los del servidor se quedan como están.</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">Primero se hace la copia de seguridad, después se despliega el zip y al final se ejecuta el comando</figcaption>
</figure>

Para actualizar Exment, siga este orden. Los detalles están también en [Actualización](/es/update).

1. Haga una [copia de seguridad](/es/backup) en el servidor. Guarde también en su PC el `.env` y la carpeta `storage` del servidor.
2. Ejecute `composer update` en la carpeta de su PC.
3. Comprima en un zip el contenido de la carpeta de su PC. **No incluya en el zip `.env` ni la carpeta `storage`.** Así, el `.env` y los archivos adjuntos del servidor se quedan como están.

~~~
zip -r ../exment-update.zip . -x ".env" "storage/*"
~~~

4. Implemente este zip con el mismo comando que en (3) del paso 5.
5. Ejecute los siguientes comandos por SSH.

~~~
cd /home/site/wwwroot
php artisan exment:update --force
~~~

※Los archivos que solo existían en la versión anterior se quedan en el servidor.

## Si algo no funciona
Para ver los registros, abra "Monitoring" → "App Service logs" de la aplicación web y ponga "Application logging" en File System; después se ven en "Log stream". El registro de Exment también se escribe en `/home/site/wwwroot/storage/logs/laravel.log`.

| Síntoma | Qué comprobar |
| --- | --- |
| En lugar de Exment aparece la página predeterminada de App Service o un 404 | Si está guardado el comando de inicio del paso 3, si existe `/home/site/wwwroot/default` y si `default` tiene saltos de línea LF. Vea los registros de arranque en Log stream |
| Aparece "413 Request Entity Too Large" | `client_max_body_size` en `default`, y `upload_max_filesize` y `post_max_size` del paso 4 |
| Tras añadir `PHP_INI_SCAN_DIR`, todo devuelve 404 | Si el valor conserva la carpeta original separada con `:`, como en `/usr/local/etc/php/conf.d:/home/site/ini` |
| Los valores de php.ini no cambian | Si hay un .ini en `/home/site/ini` y si reinició la aplicación web. SSH no recibe los ajustes de la aplicación, por lo que `php -i` por SSH no lee `/home/site/ini`. Compruébelo con `PHP_INI_SCAN_DIR=/usr/local/etc/php/conf.d:/home/site/ini php -i` |
| Aparece "Connections using insecure transport are prohibited" | Si `MYSQL_ATTR_SSL_CA=/etc/ssl/certs/ca-certificates.crt` está en `.env` o en los ajustes de la aplicación |
| Al elegir el plan de precios aparece un error de "additional quota" (falta de cuota) | La cantidad que puede usar esa suscripción (cuota) es 0. Solicite un aumento para App Service en "Quotas" del portal, o elija otro plan u otra región |
| El comando de implementación termina con "502" o "504" | (3) del paso 5. No vuelva a intentarlo enseguida; compruebe el resultado en los registros de la implementación |
| No se conecta a la base de datos (tiempo agotado) | La configuración de red de MySQL (acceso permitido desde los servicios de Azure, o VNet integration). Los cambios del firewall pueden tardar unos 5 minutos en aplicarse |
| Las URL de las pantallas quedan en http, el diseño se ve mal, o tras iniciar sesión se vuelve a la pantalla de inicio de sesión | Si `APP_URL` es https, y `ADMIN_HTTPS`, `ADMIN_USE_APP_URL` y `ADMIN_TRUST_PROXY_IPS` ([Proxy inverso](/es/additional_reverse_proxy)) |
| Un error como "No application encryption key has been specified." | Si `APP_KEY` está en `.env` o en los ajustes de la aplicación |
| No funcionan las notificaciones o las copias de seguridad automáticas | Si "Always on" está en On, si `WEBSITE_SKIP_RUNNING_KUDUAGENT=false`, los registros del WebJob y el registro con `EXMENT_DEBUG_MODE_SCHEDULE=true` y `LOG_LEVEL=debug` (paso 7) |
| Falla la copia de seguridad | El registro de `storage/app/backup-runs`. Para la base de datos también puede usar las copias automáticas de Azure Database for MySQL ("Copia de seguridad", más arriba) |
| Los archivos cambiados por SSH volvieron a su estado original al reiniciar | Los archivos fuera de `/home` no se conservan. Guarde la configuración en `/home` y copie lo que haga falta en cada arranque con el comando de inicio |
| En el registro aparece un 404 de `GET /robots933456.txt` | App Service lo usa para comprobar que la aplicación funciona. No es un problema |
