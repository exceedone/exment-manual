# Creación del entorno en Linux (pasos resumidos)
Estos son los pasos para instalar Exment en un servidor Linux. Son pasos resumidos para quienes están acostumbrados a los comandos de Linux.  
Si es la primera vez, o si quiere comprobar cada paso, vea los [pasos detallados](/es/install_centos_stream).  
Se empieza por la instalación del servidor web y se crea todo desde cero.

El flujo general es el siguiente.

1. (Si hace falta) Preparar MySQL y Redis
2. Instalar PHP, Apache y composer en el servidor web
3. Colocar los archivos de Exment y configurar los permisos
4. Hacer la instalación inicial de Exment en el navegador

## Entorno
Los pasos de esta página se han comprobado en el entorno siguiente.  
- AlmaLinux 9.9, Rocky Linux 9.9 (compatibles con Red Hat Enterprise Linux 9)
- Apache 2.4.62
- PHP 8.3.x (repositorio Remi)
- MySQL 8.4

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
- Primero, actualice los paquetes actuales e instale las bibliotecas necesarias.  

~~~
dnf -y upgrade
dnf install -y wget firewalld unzip git
~~~


- Instale el paquete de configuración del repositorio Remi y el EPEL que hace falta para usarlo.

~~~
dnf install -y https://dl.fedoraproject.org/pub/epel/epel-release-latest-9.noarch.rpm  
dnf install -y https://rpms.remirepo.net/enterprise/remi-release-9.rpm
~~~

- Cambie el repositorio que usa el paquete php.

~~~
dnf module reset php -y
dnf module enable php:remi-8.3 -y
~~~

- Compruebe el paquete de PHP que se usa ahora y la lista de paquetes de PHP disponibles.  
Si remi-8.3 lleva [e], está bien.

~~~
dnf module list php
~~~

- Instale Apache, PHP y las bibliotecas relacionadas.

~~~
dnf install -y httpd php php-cli php-common php-fpm php-mbstring php-mysqlnd php-xml php-gd php-zip php-sodium php-intl php-bcmath php-opcache php-process
~~~

- Compruebe que la versión de PHP es la 8.3.  

~~~
php -v
~~~

- Inicie php-fpm y Apache, y configure el inicio automático.  
En RHEL 9 y sistemas compatibles, Apache ejecuta PHP a través de php-fpm.

~~~
systemctl enable php-fpm httpd
systemctl start php-fpm httpd
~~~

- Configure el cortafuegos.  
※Cambie la configuración según la seguridad que necesite.

~~~
systemctl start firewalld
systemctl enable firewalld
firewall-cmd --add-service=http --zone=public --permanent
firewall-cmd --add-service=https --zone=public --permanent
systemctl reload firewalld
~~~

- Instale composer.  

~~~
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
mv composer.phar /usr/local/bin/composer

# Volver a poner la etiqueta de SELinux
restorecon /usr/local/bin/composer
~~~

- Corrija php.ini según lo que necesite.  
En especial, corrija este archivo si va a cambiar la cantidad de memoria, el tiempo de espera, etc., como se explica en [Cambiar los valores de PHP](/es/additional_php_ini).

~~~
vi /etc/php.ini
~~~

- Corrija httpd.conf.

~~~
vi /etc/httpd/conf/httpd.conf

# Añada lo siguiente al final

<VirtualHost *:80>
  DocumentRoot /var/www/exment/public
  <Directory /var/www/exment/public>
    AllowOverride All
    Require all granted
  </Directory>
</VirtualHost>
~~~

- Reinicie php-fpm y Apache. También hay que reiniciar php-fpm cuando se cambia php.ini.

~~~
systemctl restart php-fpm httpd
~~~

- (Recomendado) Añada el usuario de inicio de sesión al grupo apache. Así, ese usuario puede editar libremente los archivos de la carpeta exment. El grupo se aplica después de volver a conectarse por SSH.  
※Sustituya `(usuario de inicio de sesión)` por su nombre de usuario.

~~~
usermod -aG apache (usuario de inicio de sesión)
~~~

- **(Solo si MySQL no se instala en el mismo servidor)**  
Aunque MySQL no se instale en el mismo servidor, hay que instalar el cliente de mysql para poder ejecutar el comando mysql.  
※Si MySQL se instala en el mismo servidor, sáltese este paso.

~~~
rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023

# Instalar mysql-community-client
dnf -y install mysql-community-client
~~~


- Coloque Exment en el servidor. Descargue los archivos de la última versión de Exment y descomprímalos.  
※Estos son los pasos de la instalación fácil. Para la instalación manual, colóquelo siguiendo la página [Instalación manual](/es/quickstart_manual).

~~~
cd /var/www
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip -f
cd exment
~~~

- Configure los permisos de los archivos. Ejecute los comandos siguientes.

~~~
# Añadir los permisos mínimos
chmod 0775 /var/www/exment
chown -R apache:apache /var/www/exment

# Ejecute el comando siguiente para dar a las carpetas los permisos de usuario y de grupo. Haga 1 o 2  
# ※Si faltan permisos, ejecútelo con permisos más altos, por ejemplo añadiendo sudo
# 1. Con la instalación fácil
php artisan exment:setup-dir --easy=1 --user=apache --group=apache
# 2. Con la instalación manual
php artisan exment:setup-dir --user=apache --group=apache
~~~

- Deje activado SELinux (una función de seguridad de Linux que limita dónde puede escribir y a dónde puede conectarse Apache) y añada los permisos que Exment necesita.  
※Si `getenforce` responde «Disabled», este paso no hace falta.

~~~
dnf install -y policycoreutils-python-utils

# Permitir escribir en las carpetas en las que Exment escribe siempre
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/storage(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/bootstrap/cache(/.*)?"

# Solo para la instalación fácil: permitir escribir en los lugares que se usan solo durante la instalación
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/\.env"

# Aplicar la configuración a los archivos
restorecon -R /var/www/exment

# Permitir la conexión con la base de datos (también hace falta si está en el mismo servidor)
setsebool -P httpd_can_network_connect_db on
~~~

- (Solo si hace falta) Si usa funciones que se conectan al exterior por https, como los webhooks o las novedades de Exment en la página principal, permita también las conexiones al exterior.

~~~
setsebool -P httpd_can_network_connect on
~~~

- En el navegador de su PC, abra la dirección IP del servidor web creado y termine la instalación inicial de Exment. La dirección es `http://(dirección IP del servidor)/admin`. Si no se abre con `/admin`, ábrala sin él.

- ※Si instaló con la instalación fácil, cuando termine la instalación inicial ejecute el comando siguiente. Devuelve a su estado los permisos que solo hacen falta durante la instalación.

~~~
cd /var/www/exment
php artisan exment:setup-dir --easy_clear=1 --user=apache --group=apache

# Quitar los permisos de SELinux que solo hacen falta durante la instalación
semanage fcontext -d "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -d "/var/www/exment/\.env"
restorecon -R /var/www/exment
~~~

※Si SELinux está en «Disabled», las líneas con `semanage` y `restorecon` no hacen falta.
※Antes de restaurar una copia de seguridad desde la pantalla, añada otra vez los permisos de «los lugares que se usan solo durante la instalación».

- Haga que otras personas no puedan leer el archivo de configuración (`.env`).

~~~
chmod 640 /var/www/exment/.env
~~~
