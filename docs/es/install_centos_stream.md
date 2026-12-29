# Creación del entorno en Linux (pasos detallados)
Estos son los pasos para instalar Exment en un servidor Linux. Se avanza paso a paso, comprobando cada uno.  
Si está acostumbrado a los comandos de Linux, también puede usar los [pasos resumidos](/es/install_linux).  
Se empieza por la instalación del servidor web y se crea todo desde cero.

El flujo general es el siguiente.

1. (Si hace falta) Preparar MySQL y Redis
2. Instalar PHP, Apache y composer en el servidor web
3. Colocar los archivos de Exment y configurar los permisos
4. Hacer la instalación inicial de Exment en el navegador
5. Configurar la programación de tareas (cron)

<figure class="dg" data-dg="linux_shape" role="group" aria-label="Cómo queda en Linux">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Navegador</b><small>PC o móvil de cada usuario</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-blue"><div class="dg-title"><i class="dg-i i-server"></i>Servidor Linux</div>
<div class="dg-node c-blue main"><i class="dg-i i-globe"></i><div class="dg-t"><b>Apache y PHP</b><small>Desde fuera solo se ve «public»</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-violet"><i class="dg-i i-folder"></i><div class="dg-t"><b>Exment</b><small>/var/www/exment</small><small>Los adjuntos también están aquí</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>Base de datos</b><small>MySQL. Puede estar en otro servidor</small></div></div>
</div>
</div>
<figcaption>Exment se usa desde el navegador a través del servidor web. Los datos van a la base de datos y los archivos, a la carpeta de Exment</figcaption>
</figure>

<!-- mv:server_linux -->
**Ver en vídeo (82 segundos)**  
Todo el proceso, desde un servidor Linux vacío hasta el primer inicio de sesión.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/server_linux_en.webp" width="1280" height="720" aria-label="Creación del entorno en Linux" style="max-width:100%;height:auto"><source src="/media/howto/server_linux_x.mp4" type="video/mp4"><track kind="captions" srclang="es" label="Español" src="/docs/media/howto/server_linux_es.vtt" default></video>

<small>Voz: inglés, Kokoro (voz sintética), con subtítulos en español. Los datos y nombres son ficticios.</small>
<!-- /mv:server_linux -->

## Entorno
Los pasos de esta página se han preparado con el entorno siguiente.  
- CentOS Stream
- Apache 2.4
- PHP 8.3.x
- MySQL 8

## Puntos de atención

- Según su entorno y sus versiones, puede que no se pueda configurar tal como dice este procedimiento. Le pedimos su comprensión.

- En esta página solo se escriben los pasos para que Exment funcione en Linux.  
No se escriben conocimientos generales de informática, como SSH, la creación de la base de datos o los comandos de Linux. Le pedimos su comprensión.  

- **Este procedimiento supone que se ejecuta con una cuenta de administrador. Si lo ejecuta un usuario que no es administrador, ponga "sudo" al principio de los comandos**.

- Si aparece un error en la instalación, vea [Solución de problemas](/es/troubleshooting).


## Pasos de instalación en Linux

### MySQL (opcional)
Hágalo solo si lo necesita. Son los pasos para instalar MySQL cuando el servidor MySQL se crea aparte.  
※Si usa un servicio externo, como AWS RDS, no hacen falta los pasos del lado del servidor MySQL.  
※Los pasos se han movido a la página [Pasos de instalación de MySQL](/es/install_mysql).

### Redis (opcional)
※Los pasos se han movido a la página [Cambiar el driver de sesión y de caché](/es/additional_session_cache_driver).

### Servidor web
Siga los pasos en este orden. Después de cada paso, compruebe que no aparece ningún error.

#### 1. Actualizar los paquetes e instalar las herramientas necesarias

~~~ bash
dnf -y upgrade
dnf install -y wget firewalld unzip git
~~~

#### 2. Instalar PHP 8.3

- Añada el repositorio Remi, que ofrece PHP 8.3, y EPEL, que hace falta para usarlo.

~~~ bash
dnf install epel-release -y
dnf install https://rpms.remirepo.net/enterprise/remi-release-9.rpm -y
dnf install dnf-utils -y
~~~

- Cambie a PHP 8.3.

~~~ bash
dnf module reset php -y
dnf module enable php:remi-8.3 -y
~~~

- Compruebe el cambio. Si en la lista remi-8.3 tiene [e], está bien.

~~~ bash
dnf module list php
~~~

- Instale PHP y las bibliotecas relacionadas.

~~~ bash
dnf install php php-cli php-common php-mbstring php-mysqli php-dom php-gd php-zip php-sodium php-process -y
~~~

- Compruebe la versión. Si aparece «PHP 8.3.…», este paso está terminado.

~~~ bash
php -v
~~~

#### 3. Instalar Apache e iniciarlo
Con la segunda línea, Apache también se inicia solo cuando se reinicia el servidor.

~~~ bash
dnf install httpd -y
systemctl enable httpd.service
systemctl start httpd.service
~~~

#### 4. Permitir el acceso web en el cortafuegos
※Cambie la configuración según la seguridad que necesite.

~~~ bash
systemctl start firewalld
systemctl enable firewalld
firewall-cmd --add-service=http --zone=public --permanent
firewall-cmd --add-service=https --zone=public --permanent
systemctl reload firewalld
~~~

#### 5. Instalar composer

~~~ bash
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
mv composer.phar /usr/local/bin/composer
~~~

- Vuelva a poner la etiqueta de SELinux, para que Apache también pueda ejecutar composer.

~~~ bash
restorecon /usr/local/bin/composer
~~~

- Haga que PHP (php-fpm) encuentre composer. Abra el archivo de configuración, quite el `;` del principio de la línea `;env[PATH] = /usr/local/bin:/usr/bin:/bin` y guarde.

~~~ bash
vi /etc/php-fpm.d/www.conf
~~~

- Compruébelo. Si aparece la versión, por ejemplo «Composer version 2.…», este paso está terminado.

~~~ bash
sudo -u apache /usr/local/bin/composer --version
~~~

※Ejecute composer como un usuario normal o como apache, no como root. Como root pregunta «Continue as root/super user [yes]?» y se queda esperando la respuesta.

#### 6. Cambiar los valores de PHP
Cree un archivo de configuración con los valores recomendados para Exment (vea «Ajustes recomendados» en [Configuración del servidor](/es/server?id=Ajustes-recomendados)).  
Corrija también este archivo si cambia la cantidad de memoria, el tiempo de espera, etc., como se explica en [Cambiar los valores de PHP](/es/additional_php_ini).

~~~ bash
tee /etc/php.d/99-exment.ini <<'EOF'
memory_limit = 512M
max_input_vars = 10000
upload_max_filesize = 10M
post_max_size = 10M
max_file_uploads = 100
max_execution_time = 180
EOF
~~~

#### 7. Publicar solo la carpeta «public» de Exment
Cree un archivo de configuración de Apache. <span class="red bold">En la web se publica solo la carpeta `public` de Exment.</span> Si publica la carpeta `exment`, el archivo de configuración con las contraseñas (.env) se puede leer desde fuera.

~~~ bash
tee /etc/httpd/conf.d/exment.conf <<'EOF'
<VirtualHost *:80>
  DocumentRoot /var/www/exment/public
  <Directory /var/www/exment/public>
    AllowOverride All
    Require all granted
  </Directory>
</VirtualHost>
EOF
~~~

#### 8. (Recomendado) Añadir el usuario de inicio de sesión al grupo apache
Así el usuario de inicio de sesión puede editar los archivos de la carpeta exment. El grupo tiene efecto después de volver a conectarse por SSH.  
※Sustituya `(usuario de inicio de sesión)` por su nombre de usuario.

~~~ bash
usermod -aG apache (usuario de inicio de sesión)
~~~

#### 9. (Solo si la base de datos está en otro servidor) Instalar el comando mysql
Exment usa los comandos `mysql` y `mysqldump`, por ejemplo para las copias de seguridad. Si instala MySQL en el mismo servidor, este paso no hace falta.

- Añada el repositorio de MySQL.

~~~ bash
rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023
dnf clean packages
dnf update -y
~~~

- Compruebe que se encuentra `mysql-community-client`.

~~~ bash
dnf search mysql-community-client
~~~

- Instálelo.

~~~ bash
dnf -y install mysql-community-client
~~~

Si aparece «Error: Unable to find a match: mysql-community-client», ejecute el comando siguiente y vuelva a instalar.

~~~ bash
dnf -y module disable mysql
~~~

#### 10. Colocar los archivos de Exment
Descargue la última versión de Exment y descomprímala.  
※Estos son los pasos de la instalación fácil. Para la instalación manual, coloque los archivos siguiendo la página [Instalación manual](/es/quickstart_manual).

~~~ bash
cd /var/www
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip -f
cd exment
~~~

#### 11. Configurar los permisos de los archivos

- Cambie el propietario de la carpeta al usuario que ejecuta Apache (apache).

~~~ bash
chmod 0775 /var/www/exment
chown -R apache:apache /var/www/exment
~~~

- Dé permisos a las carpetas en las que escribe Exment. Ejecute **solo uno** de los dos comandos, según el tipo de instalación.  
Se le preguntan el nombre de usuario y el nombre del grupo. Ya aparece `[apache]`, así que pulse Intro dos veces.

~~~ bash
# Para la instalación fácil
php artisan exment:setup-dir --easy=1
~~~

~~~ bash
# Para la instalación manual
php artisan exment:setup-dir
~~~

- Reinicie Apache y PHP (php-fpm).

~~~ bash
systemctl restart php-fpm httpd
~~~

#### 12. Añadir la configuración de SELinux
SELinux es una función de seguridad de Linux que limita dónde puede escribir y a dónde puede conectarse Apache. <span class="red bold">No hace falta desactivarlo.</span> Añada solo los permisos que Exment necesita.  
※Si `getenforce` responde «Disabled», este paso no hace falta.

- Instale los comandos que se usan para la configuración.

~~~ bash
dnf install -y policycoreutils-python-utils
~~~

- Permita escribir en las dos carpetas en las que Exment escribe siempre. Hace falta para guardar los registros, los archivos adjuntos, los plugins, etc.

~~~ bash
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/storage(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/bootstrap/cache(/.*)?"
~~~

- (Solo para la instalación fácil) Permita escribir en los lugares que se usan solo durante la instalación. En el paso 14 se quita este permiso.

~~~ bash
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/\.env"
~~~

- Aplique a los archivos la configuración hecha hasta aquí.

~~~ bash
restorecon -R /var/www/exment
~~~

- Permita la conexión con la base de datos. También hace falta cuando la base de datos está en el mismo servidor.

~~~ bash
setsebool -P httpd_can_network_connect_db on
~~~

- (Solo si hace falta) Si usa funciones que se conectan al exterior por https, como los webhooks o las novedades de Exment en la página principal, permita también las conexiones al exterior.

~~~ bash
setsebool -P httpd_can_network_connect on
~~~

#### 13. Hacer la instalación inicial en el navegador
Abra `http://(dirección IP del servidor)/admin` en el navegador de su PC. Cuando aparezca la pantalla de instalación, siga los pasos de la [instalación fácil](/es/quickstart_easy). Si no se abre con `/admin`, ábrala sin él.

#### 14. (Solo para la instalación fácil) Volver a los permisos normales
Cuando termine la instalación inicial, ejecute los comandos siguientes. Quitan los permisos que solo hacen falta durante la instalación.  
Aquí también se le preguntan el nombre de usuario y el nombre del grupo. Pulse Intro dos veces.

~~~ bash
cd /var/www/exment
php artisan exment:setup-dir --easy_clear=1
~~~

Quite también los permisos de SELinux que solo hacen falta durante la instalación.

~~~ bash
semanage fcontext -d "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -d "/var/www/exment/\.env"
restorecon -R /var/www/exment
~~~

※Antes de restaurar una copia de seguridad desde la pantalla, añada otra vez los permisos de «los lugares que se usan solo durante la instalación» del paso 12.

#### 15. Configurar los permisos del archivo de configuración
Haga que otras personas no puedan leer el archivo de configuración (`.env`).

~~~ bash
chmod 640 /var/www/exment/.env
~~~

#### 16. Configurar la programación de tareas (cron)
Las notificaciones y las copias de seguridad automáticas no funcionan si no se configura cron. Configúrelo siguiendo la página [Programación de tareas](/es/additional_task_schedule).

## Cuando no funciona

| Qué se ve | Qué comprobar |
| --- | --- |
| No hay respuesta al abrirlo en el navegador | La configuración del cortafuegos del paso 4. En un servidor en la nube, permita el puerto 80 también en la configuración de la nube (por ejemplo, el grupo de seguridad de AWS) |
| Aparece la página de prueba de Apache en lugar de Exment | El contenido del archivo de configuración del paso 7, y si ejecutó `systemctl restart httpd` después de crearlo |
| «Permission denied», o un error de que no se puede escribir en .env | Los permisos del paso 11 y la configuración de SELinux del paso 12 |
| Aparece «No se pudo confirmar la instalación de Composer.» | `restorecon` del paso 5 y el ajuste `env[PATH]` de www.conf. Después de corregirlos, ejecute `systemctl restart php-fpm` |
| La versión que muestra `php -v` no es 8.3 | Empiece otra vez desde «Cambie a PHP 8.3» en el paso 2 |
| No se puede conectar con la base de datos | El nombre del host, el puerto y los permisos del usuario, y el ajuste `setsebool` del paso 12. Si la base de datos es MariaDB, seleccione «MariaDB» como tipo |

Para otros errores, vea [Solución de problemas](/es/troubleshooting).
