# Creación del entorno en AWS: configuración simple
Estos son los pasos para instalar Exment en Amazon Linux 2023 de AWS.  
Empiezan por la instalación del servidor web y lo preparan todo desde cero.  
Este procedimiento es para **una configuración sencilla, con 1 servidor web**.  
※Para la configuración de AWS con redundancia (varios servidores web), vea [Creación del entorno en AWS: configuración redundante](/es/install_aws).

<figure class="dg" data-dg="aws_single_shape" role="group" aria-label="Cómo queda en AWS con un servidor">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Navegador</b><small>PC o móvil de cada usuario</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-amber"><div class="dg-title"><i class="dg-i i-cloud"></i>AWS</div>
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>Un servidor web (EC2)</b><small>Apache, PHP, Exment</small><small>Los adjuntos también están en este servidor</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>Base de datos</b><small>Otro servidor, como Amazon RDS</small></div></div>
</div>
</div>
<figcaption>Hay un solo servidor web. Si se para, Exment también se para. Para reducir las paradas, vea la página de la configuración redundante</figcaption>
</figure>

<figure class="dg" data-dg="aws_single_flow" role="group" aria-label="Pasos para instalar Exment en AWS">
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-n corner">1</i><i class="dg-i i-cloud"></i><div class="dg-t"><b>Crear los servidores</b><small>Servidor web (EC2)</small><small>Base de datos (como Amazon RDS)</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h main"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>Instalar lo necesario</b><small>Apache, PHP, Composer</small><small>Colocar los archivos de Exment</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet"><i class="dg-n corner">3</i><i class="dg-i i-window"></i><div class="dg-t"><b>Hacer la configuración inicial</b><small>Abrir /admin en el navegador</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-n corner">4</i><i class="dg-i i-check"></i><div class="dg-t"><b>Se abre el panel</b><small>En el servidor, restaurar los permisos de los archivos</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal"><i class="dg-n corner">5</i><i class="dg-i i-shield"></i><div class="dg-t"><b>Copia de seguridad y comprobación</b><small>Hacer una copia de seguridad</small><small>Ver las pantallas «Comprobación de seguridad» y «Optimización»</small></div></div>
</div>
<div class="dg-foot box">La configuración de HTTPS, correo y tareas periódicas (cron) no está incluida en estos pasos.</div>
<figcaption>Los pasos 1 y 2 se hacen en las pantallas de AWS y con comandos. Desde el paso 3 se usa sobre todo el navegador</figcaption>
</figure>

## Entorno
Los pasos de esta página se han comprobado en el entorno siguiente.
- Amazon Linux 2023
    - La AMI más reciente de Amazon Linux 2023 (64 bits (x86))
    - Tipo de instancia: cualquiera (ejemplo: t3.micro)
- Apache 2.4.x
- PHP 8.3.x (php-fpm)
- MySQL 8.4.x (en otro servidor, como Amazon RDS)


## Puntos de atención

- Según su entorno y sus versiones, es posible que no pueda configurarlo exactamente como se indica aquí. Le rogamos su comprensión.

- En esta página solo se explican los pasos para que Exment funcione en Linux.  
No se explican los conocimientos generales de informática, como SSH, la creación de la base de datos o los comandos de Linux. Le rogamos su comprensión.

- Si se produce un error durante la instalación, vea [Solución de problemas](/es/troubleshooting).

- Estos pasos se basan en el [tutorial de AWS](https://docs.aws.amazon.com/linux/al2023/ug/ec2-lamp-amazon-linux-2023.html).


## Pasos de instalación en Linux

### MySQL (opcional)
Hágalo solo si lo necesita. Son los pasos para instalar MySQL cuando el servidor MySQL se crea aparte.  
※Si usa un servicio externo, como AWS RDS, no hacen falta los pasos del lado del servidor MySQL.  
※Los pasos se han movido a la página [Pasos de instalación de MySQL](/es/install_mysql).

### Redis (opcional)
※Los pasos se han movido a la página [Cambiar el driver de sesión y de caché](/es/additional_session_cache_driver).


### Servidor web

- Ejecute los comandos siguientes para actualizar los paquetes e instalar el software necesario.

~~~
sudo dnf -y update
sudo dnf -y install httpd wget unzip mariadb1011-client-utils
sudo dnf -y install php8.3 php8.3-fpm php8.3-mysqlnd php8.3-pdo php8.3-gd php8.3-mbstring php8.3-xml php8.3-intl php8.3-zip php8.3-bcmath php8.3-opcache php8.3-sodium
~~~

※Se instala PHP 8.3 de acuerdo con el [entorno de funcionamiento](/es/server?id=entorno-de-funcionamiento) de Exment 7.3. `mariadb1011-client-utils` proporciona los comandos `mysql` y `mysqldump` (Exment los usa en las copias de seguridad). Estos comandos hacen falta aunque MySQL no se instale en el mismo servidor.

- Ejecute los comandos siguientes para iniciar php-fpm y Apache y hacer que se inicien automáticamente.  
En Amazon Linux 2023, Apache ejecuta PHP a través de php-fpm.

~~~
sudo systemctl start php-fpm httpd
sudo systemctl enable php-fpm httpd
~~~

- Cree un espacio de intercambio (swap: espacio del disco que se usa cuando falta memoria).

~~~
sudo dd if=/dev/zero of=/swapfile bs=1M count=1024
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
~~~

- Haga que el espacio de intercambio se use también después de reiniciar el servidor.

~~~
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
~~~

- Instale Composer.

~~~
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
sudo mv composer.phar /usr/local/bin/composer
~~~

- Haga que PHP (php-fpm) encuentre Composer. Abra el archivo de configuración, quite el `;` del principio de la línea `;env[PATH] = /usr/local/bin:/usr/bin:/bin`, guarde y reinicie php-fpm.

~~~
sudo vi /etc/php-fpm.d/www.conf
~~~

~~~
sudo systemctl restart php-fpm
~~~

- Cambie los valores de PHP a los recomendados para Exment (vea [Ajustes recomendados](/es/server?id=ajustes-recomendados)). Los valores de OPcache (hace que PHP funcione más rápido) también se ajustan a lo que recomienda la página [Optimización](/es/tuning). Los comandos siguientes crean un archivo de configuración y reinician php-fpm.  
Modifique también este archivo cuando cambie la cantidad de memoria, el tiempo de espera y los demás valores que se explican en [Cambiar los valores de PHP](/es/additional_php_ini).

~~~
sudo tee /etc/php.d/99-exment.ini <<'EOF'
memory_limit = 512M
max_input_vars = 10000
upload_max_filesize = 10M
post_max_size = 10M
max_file_uploads = 100
max_execution_time = 180
opcache.memory_consumption = 256
opcache.interned_strings_buffer = 16
opcache.max_accelerated_files = 20000
EOF
sudo systemctl restart php-fpm
~~~

- Modifique httpd.conf.

~~~
sudo vi /etc/httpd/conf/httpd.conf

# Añadir lo siguiente al final

<VirtualHost *:80>
  DocumentRoot /var/www/exment/public
  <Directory /var/www/exment/public>
    AllowOverride All
    Require all granted
  </Directory>
</VirtualHost>
~~~

- Reinicie Apache.

~~~
sudo systemctl restart httpd
~~~

- Configure los permisos de los archivos. Ejecute el comando siguiente.

~~~
# Añadir el usuario ec2-user al grupo apache
sudo usermod -a -G apache ec2-user
~~~

- Coloque Exment en el servidor. Descargue los archivos de la última versión de Exment y descomprímalos.  
※Estos son los pasos de la instalación fácil. Para la instalación manual, colóquelo siguiendo la página [Instalación manual](/es/quickstart_manual).

~~~
cd /var/www
sudo wget https://exment.net/downloads/en/exment.zip
sudo unzip exment.zip
sudo rm exment.zip -f
cd exment
~~~

- Configure los permisos de los archivos. Ejecute los comandos siguientes.

~~~
# Añadir los permisos mínimos
sudo chmod 0775 /var/www/exment
sudo chown -R ec2-user:apache /var/www/exment

# Ejecute el comando siguiente para dar permisos a las carpetas. Haga 1 o 2
# 1. Con la instalación fácil
sudo php artisan exment:setup-dir --easy=1
# 2. Con la instalación manual
sudo php artisan exment:setup-dir
~~~

※`exment:setup-dir` pregunta el nombre de usuario y el nombre de grupo. Si dentro de `[ ]` aparecen `ec2-user` y `apache`, pulse Intro 2 veces sin escribir nada.

- En el navegador de su propio PC, abra la dirección IP del servidor web que ha creado y complete la instalación inicial de Exment. La dirección es `http://(dirección IP del servidor)/admin`. Si no se abre con `/admin`, ábrala sin esa parte.  
※Cuando la comprobación de los requisitos del sistema solo muestra advertencias, al continuar aparece «Algunos elementos tienen advertencias. ¿Está seguro de que desea instalar?». Lea las advertencias y, si no hay problema, pulse OK para seguir.

- ※Si ha usado la instalación fácil, ejecute el comando siguiente cuando termine la instalación inicial. Retira los permisos que solo hacen falta durante la instalación.

~~~
cd /var/www/exment
sudo php artisan exment:setup-dir --easy_clear=1
~~~

- Cuando termine la instalación inicial, haga que otras personas no puedan leer el archivo de configuración (`.env`).

~~~
cd /var/www/exment
sudo chmod 640 .env
~~~


#### Servidor web: al cambiar la configuración
- Cuando actualice Exment, cuando actualice archivos PHP o cuando cambie valores de configuración, ejecute el comando siguiente. PHP funciona con php-fpm, por eso se reinicia php-fpm.

~~~
sudo systemctl restart php-fpm
~~~



## Qué hacer al actualizar la versión de PHP
Para cambiar la versión de PHP, actualícela con los pasos siguientes.  
※Durante la actualización no se puede acceder a Exment.  
※El ejemplo de abajo son los pasos para actualizar de PHP 8.2 a PHP 8.3 en Amazon Linux 2023. Con otras versiones los pasos son los mismos: cambie «8.2» y «8.3» en los comandos por sus versiones.  
※En Amazon Linux 2023, cada versión de PHP tiene sus propios paquetes (php8.2, php8.3, etc.). Solo se puede tener instalada una versión a la vez, así que quite la antigua antes de instalar la nueva.  
※Un servidor con Amazon Linux 2 no se puede pasar directamente a Amazon Linux 2023. Cree un servidor nuevo con Amazon Linux 2023, instale Exment con los pasos de esta página y pase después los datos con la [copia de seguridad](/es/backup).  
※La forma de actualizar puede ser distinta según el entorno, el momento de la instalación, la versión y el método de instalación.  

- Compruebe la versión actual de PHP y los paquetes de PHP instalados.

~~~
php -v
rpm -qa 'php*'
~~~

- Quite los paquetes instalados de PHP 8.2.  
※Los valores escritos en `/etc/php.d/99-exment.ini` se conservan.

~~~
sudo dnf -y remove 'php8.2*'
~~~

- Instale PHP 8.3 y las extensiones necesarias.

~~~
sudo dnf -y install php8.3 php8.3-fpm php8.3-mysqlnd php8.3-pdo php8.3-gd php8.3-mbstring php8.3-xml php8.3-intl php8.3-zip php8.3-bcmath php8.3-opcache php8.3-sodium
~~~

- Compruebe que la versión de PHP es 8.3.X.

~~~
php -v
~~~

- Ejecute los comandos siguientes. Al quitar php-fpm también se desactiva su inicio automático, así que actívelo de nuevo.

~~~
sudo systemctl enable php-fpm
sudo systemctl restart php-fpm
sudo systemctl restart httpd
~~~
