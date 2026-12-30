# (Para usuarios avanzados, versión beta) Creación del entorno en AWS: configuración redundante
Estos son los pasos para instalar Exment en Amazon Linux 2023 de AWS.  
Se empieza por la instalación del servidor web y se crea todo desde cero.  
Este procedimiento es para **una configuración con el servidor web redundante (varios servidores)**.  
※Para la configuración sencilla con 1 servidor, vea [Creación del entorno en AWS: configuración simple](/es/install_aws_single).

El flujo general es el siguiente.

1. Crear la red (VPC, subredes, puerta de enlace de Internet, tabla de rutas, grupos de seguridad)
2. Crear los lugares de almacenamiento (AWS S3, MySQL, Redis)
3. Crear EC2 e instalar Exment en el servidor web A
4. Crear el servidor web B a partir de la AMI del servidor web A
5. Crear el balanceador de carga (Amazon Elastic Load Balancing)
6. En los dos servidores web, A y B, hacer la configuración para usar el balanceador de carga

<figure class="dg" data-dg="aws_shape" role="group" aria-label="Cómo queda en AWS con redundancia">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Navegador</b><small>PC o móvil de cada usuario</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-gray h"><i class="dg-i i-share"></i><div class="dg-t"><b>Balanceador de carga</b><small>Reparte los accesos entre dos servidores</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>Servidor web A</b><small>Exment</small></div></div>
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>Servidor web B</b><small>Se crea copiando A, con el mismo Exment</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>Base de datos</b><small>Amazon RDS</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-file"></i><div class="dg-t"><b>Archivos</b><small>Amazon S3</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-clock"></i><div class="dg-t"><b>Estado de la sesión</b><small>Amazon ElastiCache (Redis)</small></div></div>
</div>
<div class="dg-foot box">Para los trabajos, se entra en los servidores web a través de un servidor bastión.</div>
<figcaption>Los dos servidores web usan la misma base de datos, los mismos archivos y el mismo estado de sesión, para poder seguir con uno si el otro se para</figcaption>
</figure>

<figure class="dg" data-dg="aws_order" role="group" aria-label="Orden para crear la configuración redundante en AWS y dónde se edita .env">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-share"></i><div class="dg-t"><b>Crear la red</b><small>VPC, subredes, tablas de rutas, grupos de seguridad</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">2</i><i class="dg-i i-data"></i><div class="dg-t"><b>Crear los lugares de almacenamiento</b><small>Archivos: Amazon S3</small><small>Base de datos: Amazon RDS</small><small>Estado de la sesión: ElastiCache (Redis)</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-server"></i><div class="dg-t"><b>Crear el servidor web A</b><small>Escribir en .env los valores de S3 y Redis</small><small>Instalar Exment en el navegador</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">4</i><i class="dg-i i-box"></i><div class="dg-t"><b>Copiar A para crear B</b><small>Se crea con la AMI (imagen) de A</small><small>.env también es igual que en A</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-gray h"><i class="dg-n corner">5</i><i class="dg-i i-share"></i><div class="dg-t"><b>Crear el balanceador de carga</b><small>Registrar A y B</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h main"><i class="dg-n corner">6</i><i class="dg-i i-gear"></i><div class="dg-t"><b>Añadir a .env los valores del balanceador</b><small>Los mismos valores en A y B</small></div></div>
</div>
<figcaption>.env se edita en los pasos 3 y 6: en el 3 solo en A, y en el 6 en A y en B</figcaption>
</figure>

## Entorno
Los pasos de esta página se han preparado con la estructura siguiente.
- VPC
- Subredes
    - Pública A
    - Pública B
- Tabla de rutas
- Puerta de enlace de Internet
- Grupos de seguridad
- Amazon S3
- Amazon RDS
    - MySQL 8.4.x
- Amazon ElastiCache
    - Redis OSS 7.1
- Amazon Linux 2023-A
    - La AMI más reciente de Amazon Linux 2023
    - Apache 2.4.x
    - PHP 8.3.x (php-fpm)
- Amazon Linux 2023-B
    - La AMI más reciente de Amazon Linux 2023
    - Apache 2.4.x
    - PHP 8.3.x (php-fpm)
- Amazon Linux 2023-bastión
    - La AMI más reciente de Amazon Linux 2023
- Amazon Elastic Load Balancing
    - Application Load Balancer


## Puntos de atención

- Según su entorno y sus versiones, puede que no se pueda configurar tal como dice este procedimiento. Le pedimos su comprensión.

- En esta página solo se escriben los pasos para que Exment funcione en Linux.  
No se escriben conocimientos generales de informática, como AWS, SSH, la creación de la base de datos o los comandos de Linux. Le pedimos su comprensión.

- **Este procedimiento supone que se ejecuta con una cuenta de administrador. Si lo ejecuta un usuario que no es administrador, ponga "sudo" al principio de los comandos**.

- Si aparece un error en la instalación, vea [Solución de problemas](/es/troubleshooting).

- Este procedimiento se ha hecho a partir del [tutorial de AWS](https://docs.aws.amazon.com/linux/al2023/ug/ec2-lamp-amazon-linux-2023.html).

## Pasos

### VPC
Cree la VPC con la configuración siguiente.

- Nombre : libre (ejemplo : exment-vpc)
- Bloque de CIDR IPv4 : XXX.XXX.0.0/16 (ejemplo : 172.31.0.0/16)
- Bloque de CIDR IPv6 : ninguno
- Tenencia : predeterminada
- Si la resolución de DNS y los nombres de host DNS están desactivados, cambie cada uno a «Habilitado»

### Subredes
Cree las subredes con la configuración siguiente.

#### Subred pública A
- Nombre : libre (ejemplo : exment-subnet-public1)
- VPC : la VPC creada arriba
- Zona de disponibilidad : ap-northeast-1a
- Bloque de CIDR IPv4 : XXX.XXX.1.0/24 (ejemplo : 172.31.1.0/24)

#### Subred pública B
- Nombre : libre (ejemplo : exment-subnet-public2)
- VPC : la VPC creada arriba
- Zona de disponibilidad : ap-northeast-1c
- Bloque de CIDR IPv4 : XXX.XXX.2.0/24 (ejemplo : 172.31.2.0/24)


### Puerta de enlace de Internet
- Nombre : libre (ejemplo : exment-igw)
- Después de crearla, asóciela a la VPC creada antes

### Tabla de rutas
- En la VPC creada antes ya se ha creado automáticamente una tabla de rutas.  
El Name se puede editar. (ejemplo : exment-rt)

- Seleccione esa tabla de rutas y, en «Rutas», en las pestañas de la parte inferior de la página, añada lo siguiente.
    - Destino : 0.0.0.0/0
    - Objetivo : Internet Gateway (la puerta de enlace de Internet creada arriba)

- En «Asociaciones de subredes», en las pestañas de la parte inferior de la página, añada la subred pública A y la subred pública B.


### Grupos de seguridad
Cree los grupos de seguridad con la configuración siguiente.

#### Grupo de seguridad-SSH
- Nombre : libre (ejemplo : exment-sg-ssh)
- Descripción : libre (ejemplo : exment-sg-ssh)
- VPC : la VPC creada arriba

■Después de crearlo, añada la regla de entrada
- Tipo : SSH
- Puerto : 22
- Origen : la dirección IP desde la que se conecta por SSH
- VPC : la VPC creada arriba

#### Grupo de seguridad-SSH privado
- Nombre : libre (ejemplo : exment-sg-ssh-private)
- Descripción : libre (ejemplo : exment-sg-ssh-private)
- VPC : la VPC creada arriba

■Después de crearlo, añada la regla de entrada
- Tipo : SSH
- Puerto : 22
- Origen :  (ID de grupo de «Grupo de seguridad-SSH»)
- VPC : la VPC creada arriba

#### Grupo de seguridad-Web
- Nombre : libre (ejemplo : exment-sg-web)
- Descripción : libre (ejemplo : exment-sg-web)

■Después de crearlo, añada la regla de entrada
- Tipo : HTTP
- Puerto : 80
- Origen : 0.0.0.0/0, ::/0

Si el agente de escucha del balanceador de carga es HTTPS, añada también esta regla.
- Tipo : HTTPS
- Puerto : 443
- Origen : 0.0.0.0/0, ::/0

#### Grupo de seguridad-MySQL
- Nombre : libre (ejemplo : exment-sg-mysql)
- Descripción : libre (ejemplo : exment-sg-mysql)

■Después de crearlo, añada la regla de entrada
- Tipo : MYSQL/Aurora
- Puerto : 3306
- Origen : (ID de grupo de «Grupo de seguridad-Web»)

#### Grupo de seguridad-Redis
- Nombre : libre (ejemplo : exment-sg-redis)
- Descripción : libre (ejemplo : exment-sg-redis)

■Después de crearlo, añada la regla de entrada
- Tipo : Regla TCP personalizada
- Puerto : 6379
- Origen : (ID de grupo de «Grupo de seguridad-Web»)


### AWS S3
- Cree los buckets de AWS S3 y el IAM.  
※Referencia: [¡Muy fácil! Pasos para usar S3 con Laravel](https://qiita.com/tiwu_official/items/ecb115a92ebfebf6a92f) (japonés)  
Haga «Crear el IAM para S3» y «Crear el bucket» de la URL de arriba.  
※Cree 4 tipos de bucket: «para archivos adjuntos», «para archivos de copia de seguridad», «para plugins» y «para plantillas».


### MySQL
> Aquí se escribe la configuración para crear MySQL con Amazon RDS. También se puede crear una instancia aparte, instalar MySQL en ella y conectarse desde cada servidor web.  
Para instalar MySQL en un servidor, vea [Pasos de instalación de MySQL](/es/install_mysql).

- Motor : MySQL
- Versión : 8.4.x
- Identificador de la instancia : libre (ejemplo : exment-db)
- Clase de instancia de base de datos : libre (ejemplo : db.t4g.micro)
- Nombre de usuario y contraseña : los que usted decida
- Virtual Private Cloud : la VPC creada antes
- Configuración adicional de conexión
    - Grupo de seguridad de VPC : Grupo de seguridad-MySQL
    - Zona de disponibilidad : sin indicar


### Redis
> Aquí se escribe la configuración para crear Redis con ElastiCache. También se puede crear una instancia aparte, instalar Redis en ella y conectarse desde cada servidor web.  
※La forma de instalar Redis en un servidor se ha movido a la página [Cambiar el driver de sesión y de caché](/es/additional_session_cache_driver).

- Motor del clúster : Redis OSS
- Nombre : libre (ejemplo : exment-redis)
- Compatibilidad de la versión del motor : 7.1
- Puerto : 6379
- Tipo de nodo : libre (ejemplo : cache.t4g.micro)
- Grupo de subredes : crear uno nuevo
    - Nombre : libre (ejemplo : exment-redis-subnet)
    - VPC : la VPC creada antes
    - Subredes : escriba toda la información
- Grupo de seguridad : Grupo de seguridad-Redis


### EC2
Se crean 2 tipos de instancia EC2. (El servidor bastión y 1 servidor web. El segundo servidor web se duplica después)  
El servidor bastión es el servidor al que se conecta primero para conectarse por SSH a los servidores web.

#### Servidor bastión
- AMI : AMI de Amazon Linux 2023 (64 bits (x86), la más reciente)
- Tamaño de la instancia : libre (ejemplo : t3.nano)
- Número de instancias : 1
- Red : la VPC creada antes
- Subred : libre
- Asignar automáticamente la IP pública : habilitado
- Etiqueta : clave-Name, valor-libre (ejemplo : exment-step)
- Grupo de seguridad : Grupo de seguridad-SSH

#### Servidor web
- AMI : AMI de Amazon Linux 2023 (64 bits (x86), la más reciente)
- Tamaño de la instancia : libre (ejemplo : t3.micro)
- Número de instancias : 1
- Red : la VPC creada antes
- Subred : subred pública A
- Asignar automáticamente la IP pública : habilitado
- Etiqueta : clave-Name, valor-libre (ejemplo : exment-web1)
- Grupo de seguridad : Grupo de seguridad-SSH privado, Grupo de seguridad-Web


### Servidor web-A

#### Conexión al servidor web-A
- Conéctese por SSH al **servidor bastión**.

- Envíe al servidor bastión la key necesaria para conectarse a la instancia EC2 (aquí se llama «exment_key.pem»).

- Ejecute el comando siguiente para cambiar los permisos de la clave SSH.

~~~
chmod 700 exment_key.pem
~~~

- Ejecute el comando siguiente para conectarse por SSH al servidor web A.

~~~
ssh -i ~/exment_key.pem ec2-user@(dirección IP privada del servidor web A)
~~~

#### Configuración del servidor web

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

- Para conectarse a Redis y a AWS S3, ejecute los comandos siguientes.

~~~
cd /var/www/exment
composer require league/flysystem-aws-s3-v3 ~3.0
composer require predis/predis
~~~

- Corrija el archivo .env.

~~~

# Cambio de valores que ya existen
CACHE_STORE=redis #Lugar donde se guarda la caché. Solo se usa el nombre que lee config/cache.php del sitio, así que escriba los dos
CACHE_DRIVER=redis
SESSION_DRIVER=redis #Para cambiar el lugar de la sesión. Cámbielo a redis
REDIS_CLIENT=predis #Se conecta a Redis con el «predis» instalado arriba
REDIS_HOST=127.0.0.1 #Nombre de host de redis
REDIS_PASSWORD=XXXXXX #Contraseña de redis; escríbala solo si la ha puesto
REDIS_PORT=6379 #Número de puerto de redis; escríbalo solo si no es 6379


# Valores nuevos que se añaden
EXMENT_DRIVER_EXMENT=s3
EXMENT_DRIVER_BACKUP=s3
EXMENT_DRIVER_TEMPLATE=s3
EXMENT_DRIVER_PLUGIN=s3
AWS_ACCESS_KEY_ID=(clave de acceso de S3)
AWS_SECRET_ACCESS_KEY=(clave de acceso secreta de S3)
AWS_DEFAULT_REGION=(región de S3. Ejemplo: ap-northeast-1)
AWS_BUCKET_EXMENT=(bucket de AWS S3 que se usa para los archivos adjuntos)
AWS_BUCKET_BACKUP=(bucket de AWS S3 que se usa para la copia de seguridad)
AWS_BUCKET_TEMPLATE=(bucket de AWS S3 que se usa para las plantillas)
AWS_BUCKET_PLUGIN=(bucket de AWS S3 que se usa para los plugins)
~~~

※No añada aquí los valores para el balanceador de carga. Añádalos en «[Otros](/es/install_aws?id=Otros)» después de crear el balanceador.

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
- Cuando actualice Exment, cuando actualice archivos PHP o cuando cambie valores de configuración, ejecute el comando siguiente.

~~~
sudo systemctl restart php-fpm
~~~


#### Configuración de la AMI del servidor web

Para casos como la redundancia del servidor web, se crea la AMI (la imagen del servidor) del servidor web.

- En el menú EC2 de AWS Console, haga clic en «Acciones» → «Imagen» → «Crear imagen».

- Escriba el nombre de la imagen y demás (ejemplo : exment-ami) y cree la imagen.

- Pasados unos minutos, la imagen recién creada aparece en «AMI», en el menú de la izquierda.


#### Crear el servidor web B a partir de la AMI
- En «AMI», en el menú de la izquierda, seleccione la imagen creada arriba y haga clic en el botón «Lanzar».

Cree el servidor web con la configuración siguiente.
  - Tamaño de la instancia : libre (ejemplo : t3.micro)
  - Número de instancias : 1
  - Red : la VPC creada antes
  - Subred : subred pública B
  - Asignar automáticamente la IP pública : habilitado
  - Etiqueta : clave-Name, valor-libre (ejemplo : exment-web2)
  - Grupo de seguridad : Grupo de seguridad-SSH privado, Grupo de seguridad-Web


### Amazon Elastic Load Balancing
- Tipo de balanceador de carga : Application Load Balancer
- Nombre : libre (ejemplo : exment-alb)
- Agente de escucha (listener) : HTTP o HTTPS
- VPC : la VPC creada
- Zonas de disponibilidad : seleccionar todas
- Grupo de seguridad : Grupo de seguridad-Web
- Grupo de destino : libre (ejemplo : exment-alb-tg)
- Instancias del grupo de destino : seleccione los 2 servidores web creados y añádalos a «Registrados»

Cuando termina la configuración, se puede acceder a los servidores web a través del DNS del balanceador de carga.


### Otros
Después de crear el balanceador de carga, haga la configuración para usarlo **en los dos servidores web, A y B**.

- Añada al archivo `.env` los valores de [Configuración cuando se usa un proxy inverso](/es/additional_reverse_proxy). Use los mismos valores en los dos servidores.  
Si el agente de escucha (listener) del balanceador usa HTTPS y la comunicación con los servidores web es HTTP, añada también `ADMIN_HTTPS=true`.
- Vuelva a crear la caché de configuración. Hasta que lo haga, los cambios de `.env` no tienen efecto.

~~~
cd /var/www/exment
sudo -u apache php artisan config:cache
~~~

- Reinicie php-fpm.

~~~
sudo systemctl restart php-fpm
~~~


## Qué hacer al actualizar la versión de PHP
Se ha movido a [«Qué hacer al actualizar la versión de PHP» de Creación del entorno en AWS: configuración simple](/es/install_aws_single).
