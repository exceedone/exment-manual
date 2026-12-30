# Pasos de instalación de MySQL
Estos son los pasos para instalar y configurar MySQL para usarlo con Exment.  
※Los pasos pueden ser distintos según el sistema operativo, la versión, el momento de la instalación, etc.  

Según su servidor, vea una de estas dos partes.

| Servidor | Dónde mirar |
| ---- | ---- |
| Windows | «Configuración de MySQL (Windows)», más abajo |
| Linux | «Configuración de MySQL (Linux)», más abajo (los pasos se dividen según si ya existe MySQL5.7 o no) |


## Configuración de MySQL (Windows)


- Recomendado: antes de actualizar, haga una [copia de seguridad de la base de datos](https://dev.mysql.com/doc/refman/8.4/en/mysqldump-sql-format.html).

- Si quiere seguir usando los datos de MySQL 5.7, antes de detener MySQL lea «Si existe MySQL5.7» en «Configuración de MySQL (Linux)», más abajo. Una 8.4 recién instalada no contiene los datos de la 5.7.

- (Si MySQL está en marcha) Abra el símbolo del sistema como administrador y detenga MySQL.  
En la «barra de búsqueda», a la derecha del botón Inicio, escriba «Símbolo del sistema».  
Haga clic con el botón derecho en «Símbolo del sistema», que aparece arriba, en «Mejor coincidencia».  
En el menú que aparece, elija «Ejecutar como administrador».
![Pantalla de instalación de MySQL](../img/xampp/mysql_cmd1.png)   

~~~
net stop mysql57
net stop mysql80
~~~

- Abra el sitio siguiente y descargue MySQL.  
※MySQL Installer solo existe para la serie MySQL 8.0. Para MySQL 8.1 o posterior (incluida la 8.4), descargue MySQL Server en MSI o en ZIP.  
[MySQL Community Server Downloads](https://downloads.mysql.com/archives/community/)  

- En Select Version elija «8.4.X» y, como sistema operativo, elija Windows (x86, 64-bit).  
![Pantalla de instalación de MySQL](../img/xampp/mysql18.png)

- Descargue uno de los siguientes.
	- MSI Installer
![Pantalla de instalación de MySQL](../img/xampp/mysql19.png)

- Ejecute el archivo MSI descargado e instale siguiendo las indicaciones de la pantalla (el asistente).
	- En la pantalla Welcome, haga clic en «Next».

	- Acepte el License Agreement y haga clic en «Next».

	- En Setup Type elija «Complete».

		![Pantalla de instalación de MySQL](../img/xampp/mysql21.png)
	- Haga clic en «Install».

	- Cuando termine la instalación, compruebe que «Run MySQL Configurator» esté marcado y haga clic en «Finish».

- Cuando termina la instalación del MSI, se abre automáticamente MySQL Server Configurator.
	- En «Welcome to the MySQL Server Configurator», haga clic en «Next».

- En Data Directory, deje el valor inicial y haga clic en «Next».

- Type and Networking:
	- Config Type: Development Computer
	- Connectivity: TCP/IP (el puerto por defecto es 3306)
	- Haga clic en «Next».

		![Pantalla de instalación de MySQL](../img/xampp/mysql33.png)

- Accounts and Roles: decida la contraseña del usuario root y haga clic en «Next».

	![Pantalla de instalación de MySQL](../img/xampp/mysql34.png)

- Windows Service: decida el nombre del servicio (ejemplo: MySQL84) y haga clic en «Next».

	![Pantalla de instalación de MySQL](../img/xampp/mysql35.png)

- En Server File Permissions, deje el valor inicial y haga clic en «Next».

- Sáltese Sample Databases y haga clic en «Next».

- En Apply Configuration, haga clic en «Execute» y, cuando termine, haga clic en «Next» y «Finish».

	![Pantalla de instalación de MySQL](../img/xampp/mysql38.png)

- Corrija my.ini. (C:\ProgramData\MySQL\MySQL Server 8.4\my.ini)

~~~
# Añada lo siguiente al final

local-infile=1
~~~

- Reinicie MySQL. (El nombre del servicio depende del entorno)

~~~
net stop MySQL84
net start MySQL84
~~~

### Añadir la variable de entorno 

- En el Explorador, haga clic con el botón derecho en «Este equipo» y haga clic en «Propiedades».
![Variable de entorno de MySQL](../img/xampp/mysql_command1.png)

- Haga clic en «Configuración avanzada del sistema».
![Variable de entorno de MySQL](../img/xampp/mysql_command2.png)

- Haga clic en «Variables de entorno».  
![Variable de entorno de MySQL](../img/xampp/mysql_command3.png)

- Haga clic en «Path», en «Variables de usuario», y haga clic en «Editar».  
![Variable de entorno de MySQL](../img/xampp/mysql_command4.png)


- Si existe la línea «C:\Program Files\MySQL\MySQL Server 5.7\bin», bórrela.
![Variable de entorno de MySQL](../img/xampp/mysql_command_env1.png)

- Haga clic en «Nuevo» y añada la línea siguiente.  
 «C:\Program Files\MySQL\MySQL Server 8.4\bin»   
![Variable de entorno de MySQL](../img/xampp/mysql_command_env4.png)

- Cuando lo haya escrito, cierre con «Aceptar» todos los cuadros de diálogo abiertos.  


## Configuración de MySQL (Linux)
Estos son los pasos para instalar MySQL en Linux.  
※Si hace falta, ponga sudo al principio de los comandos.  
※Si instala en CentOS8, RHEL8 o similares, use el comando dnf en lugar de yum.

Los pasos son distintos según si MySQL5.7 ya está instalado o no.

| Estado actual | Dónde mirar |
| ---- | ---- |
| MySQL5.7 está instalado | «Si existe MySQL5.7 (actualizar de MySQL5.7 a MySQL8.4)» |
| MySQL5.7 no está instalado | «Si no existe MySQL5.7 (instalación nueva de MySQL8.4)» |

<figure class="dg" data-dg="mysql_choose" role="group" aria-label="Cómo elegir el método para instalar MySQL (Linux)">
<div class="dg-row">
<div class="dg-group wide c-gray"><div class="dg-title"><i class="dg-i i-data"></i>MySQL 5.7 está instalado</div>
<div class="dg-node c-green main"><i class="dg-i i-share"></i><div class="dg-t"><b>Puede preparar un servidor nuevo</b><span class="dg-chips"><span>Recomendado</span></span><small>Método A: pasar los datos</small><small>El servidor antiguo queda como está</small></div></div>
<div class="dg-node c-amber"><i class="dg-i i-update"></i><div class="dg-t"><b>Solo tiene un servidor</b><small>Método B: actualizar el propio servidor</small><small>En el orden 5.7 → 8.0 → 8.4. No se puede saltar la 8.0</small></div></div>
</div>
<div class="dg-group c-gray"><div class="dg-title"><i class="dg-i i-server"></i>MySQL 5.7 no está instalado</div>
<div class="dg-node c-blue main"><i class="dg-i i-download"></i><div class="dg-t"><b>Instalarlo desde cero</b><small>Vaya a la instalación nueva de MySQL 8.4</small></div></div>
</div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Hacer primero una copia de seguridad</b><span class="dg-chips"><span>Correcto</span></span><small>Un volcado de la base de datos y toda la carpeta de Exment</small><small>Compruebe que los archivos no están vacíos</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>Instalar la 8.4 directamente conservando los datos de la 5.7</b><span class="dg-chips"><span>Evitar</span></span><small>MySQL no arranca</small></div></div>
</div>
<figcaption>Elija según el estado actual y el número de servidores que puede usar. Si tiene datos de la 5.7, haga primero una copia de seguridad</figcaption>
</figure>

### Si existe MySQL5.7 (actualizar de MySQL5.7 a MySQL8.4)
**No instale la 8.4 directamente conservando los datos de MySQL 5.7: MySQL no arranca.** Para seguir usando los datos de la 5.7, páselos con uno de los dos métodos de abajo.

- <span class="red bold">Antes de empezar, haga un volcado de la base de datos y una copia de toda la carpeta de Exment.</span> Compruebe con sus propios ojos que los archivos existen y no están vacíos.
- **Para volver atrás:** con el método A de abajo, basta con poner otra vez en `DB_HOST` de `.env` el servidor antiguo. Conserve el servidor antiguo un tiempo. Lo que se introdujo después del cambio no está en el servidor antiguo.
- <span class="red bold">Considere que los datos usados con la versión nueva no pueden volver a la antigua.</span> El fabricante no admite pasar de MySQL 8.x a 5.7 ([manual de MySQL](https://dev.mysql.com/doc/refman/8.4/en/downgrading.html), inglés). Si actualizó el propio servidor (método B), la única vuelta atrás es reconstruirlo desde la copia.

#### Método A (recomendado): preparar un servidor nuevo y pasar los datos
El servidor antiguo no se toca, por lo que es el método más seguro. El nuevo puede ser otro puerto de la misma máquina u otro servidor. En los ejemplos la base de datos es `exment_database` y el usuario `exment_user`; cámbielos por los del `.env` de su sitio.

<figure class="dg" data-dg="mysql_move" role="group" aria-label="Vista general del método A">
<div class="dg-row">
<div class="dg-node c-gray"><i class="dg-i i-data"></i><div class="dg-t"><b>Servidor antiguo</b><small>MySQL 5.7</small><small>Consérvelo un tiempo</small></div></div>
<div class="dg-arrow"><span>Hacer el volcado<em>mysqldump</em></span></div>
<div class="dg-node c-teal"><i class="dg-i i-file"></i><div class="dg-t"><b>exment.sql</b><small>Compruebe que la última línea es «Dump completed on …»</small></div></div>
<div class="dg-arrow"><span>Cargar el volcado<em>mysql</em></span></div>
<div class="dg-node c-blue main"><i class="dg-i i-data"></i><div class="dg-t"><b>Servidor nuevo</b><small>MySQL 8.4</small><small>Cree antes una base de datos vacía y el usuario</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet h main"><i class="dg-i i-gear"></i><div class="dg-t"><b>.env de Exment</b><small>Cambiar DB_HOST al servidor nuevo</small></div></div>
</div>
<div class="dg-foot box">Para volver atrás, ponga otra vez en DB_HOST el servidor antiguo. Lo que se introdujo después del cambio no está en el servidor antiguo.</div>
<figcaption>El servidor antiguo no se toca: los datos se copian al nuevo. Al final se cambia la conexión de Exment</figcaption>
</figure>

1. **Prepare el servidor nuevo.** Para instalar el servidor nuevo, consulte más abajo «Si no existe MySQL5.7 (instalación nueva de MySQL8.4)». Ejecute esto en los dos servidores y compruebe que **la zona horaria es la misma**. Si es distinta, las fechas y horas de creación y actualización se muestran desplazadas después del cambio.

   ~~~
   SELECT @@system_time_zone, @@global.time_zone, NOW();
   ~~~

2. Ponga Exment en modo de mantenimiento y detenga cron y los workers de la cola.

   ~~~
   php artisan down --render="errors::503"
   ~~~

3. Haga el volcado del servidor antiguo. **No omita `--default-character-set=utf8mb4`.** Sin esa opción, MySQL 5.7 convierte los emojis y similares en «?».

   **Para un servidor MySQL, use el `mysqldump` de MySQL.** Si `mysqldump --version` muestra «MariaDB», el volcado no se puede cargar en MySQL ([detalles](/es/backup?id=mysqldump-mysql)).

   ~~~
   mysqldump -h (servidor antiguo) -u root -p --single-transaction --routines --triggers --hex-blob --default-character-set=utf8mb4 --result-file=exment.sql exment_database
   ~~~

   **Si hace el volcado de un servidor MariaDB**, añada también `--skip-add-locks`. En 10.11.17 a 10.11.19 y 11.4.11 a 11.4.13, añada además `--skip-disable-keys` ([detalles](/es/backup?id=mysqldump-mariadb)).

   <span class="red bold">Si el servidor nuevo está en el mismo equipo con otro puerto, añada `-h 127.0.0.1 -P (puerto)` a todos los comandos.</span> Si no, puede cargar el volcado en el servidor antiguo.

4. Cree en el servidor nuevo una base de datos vacía y el usuario.

   ~~~
   CREATE DATABASE exment_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   CREATE USER 'exment_user'@'%' IDENTIFIED BY '(contraseña)';
   GRANT ALL ON exment_database.* TO 'exment_user'@'%';
   ~~~

5. Cargue el volcado. Use el `mysql` que viene con el servidor nuevo.

   ~~~
   mysql -h (servidor nuevo) -u root -p --default-character-set=utf8mb4 exment_database < exment.sql
   ~~~

6. Cambie `DB_HOST` en `.env` (y `DB_PORT` si el puerto es distinto) al servidor nuevo.

   ~~~
   DB_HOST=(servidor nuevo)
   ~~~

7. «Connected» significa que la conexión funciona. Termine el modo de mantenimiento y compruebe enseguida que puede iniciar sesión, que las listas muestran el mismo número de datos y las mismas fechas y horas que antes, y que puede guardar un dato. Si todo está bien, inicie cron y los workers.

   ~~~
   php artisan config:clear
   php artisan exment:check-connection
   php artisan up
   ~~~

- Compruebe que la última línea del volcado es «-- Dump completed on ...».
- Si aparece «you need (at least one of) the PROCESS privilege(s)», añada `--no-tablespaces` a `mysqldump`.
- Ponga `local_infile=1` en el servidor nuevo para que funcione la restauración de Exment.
- El volcado contiene también contraseñas y otros secretos. Al terminar, guárdelo en un lugar seguro o elimínelo.

#### Método B: actualizar el propio servidor
Para cuando solo tiene un servidor. <span class="red bold">Si se detiene a medias, solo se puede reconstruir desde la copia de seguridad.</span> Los pasos están en el manual del fabricante.

- **Desde MySQL 5.7, pase primero a la 8.0 y después a la 8.4.** No se puede saltar la 8.0 ([manual de MySQL](https://dev.mysql.com/doc/refman/8.4/en/upgrade-paths.html), inglés). Cuando pusimos la 8.4 sobre la carpeta de datos de la 5.7, MySQL no arrancó. Los pasos de la 5.7 a la 8.0 están [aquí](https://dev.mysql.com/doc/refman/8.0/en/upgrading.html) (inglés).
- **Antes de pasar a la 8.4, cambie en la 8.0 el método de contraseña de los usuarios.** Los usuarios creados en la 5.7 conservan el método antiguo (`mysql_native_password`), que la 8.4 no carga al principio. Sin el cambio, ni Exment ni root pueden iniciar sesión. Cambie todos los usuarios cuyo `plugin` en `mysql.user` sea `mysql_native_password`, también `root` (deje `mysql.session` y `mysql.sys` como están).

  ~~~
  SELECT user, host, plugin FROM mysql.user;
  ALTER USER 'exment_user'@'%' IDENTIFIED WITH caching_sha2_password BY '(contraseña)';
  ALTER USER 'root'@'localhost' IDENTIFIED WITH caching_sha2_password BY '(contraseña)';
  ~~~

### Si no existe MySQL5.7 (instalación nueva de MySQL8.4)
- Instale MySQL8.4 e inícielo.
<div style="margin-left: 2em;">※El rpm es distinto según la versión del sistema operativo.</div>
<div style="margin-left: 2em;">Por ejemplo, en AlmaLinux9.5, si aparece</div><br>

~~~
[root@localhost ~]# uname -a
Linux localhost.localdomain 5.14.0-503.11.1.el9_5.x86_64 #1 SMP PREEMPT_DYNAMIC Tue Nov 12 09:26:13 EST 2024 x86_64 x86_64 x86_64 GNU/Linux
~~~
<div style="margin-left: 2em;">entonces</div><br>

~~~
sudo rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
~~~
<div style="margin-left: 2em;">es el comando.</div><br>

~~~
# Con CENTOSSTREAM

rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023
dnf clean packages
dnf update -y

# Instalar mysql-community-server e iniciarlo
dnf install mysql-community-server -y
systemctl start mysqld
systemctl enable mysqld
~~~


~~~
# Con CENTOS 8
sudo rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el8-2.noarch.rpm
sudo rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023

# Ejecute esto para comprobar si existe mysql-community-server
sudo yum search mysql-community-server

# Si el comando de arriba muestra un mensaje de que no existe, como «Error: Unable to find a match: mysql-community-server», ejecute antes el comando siguiente
sudo yum -y module disable mysql

# Instalar mysql-community-server e iniciarlo
sudo yum -y install mysql-community-server
sudo systemctl enable mysqld.service
sudo systemctl start mysqld
~~~



- Compruebe la contraseña inicial de MySQL.

~~~
cat /var/log/mysqld.log | grep -i 'temporary password'

#Se escribe un registro como el siguiente; compruebe la contraseña
2025-03-25T04:35:28.567119Z 6 [Note] [MY-010454] [Server] A temporary password is generated for root@localhost: et5k>Y.b0eJ.
~~~

- (Opcional) Desactive la política de contraseñas.

~~~
vi /etc/my.cnf

#Añada el validate_password siguiente
[mysqld]
validate_password=OFF
~~~


- Reinicie MySQL.

~~~
sudo systemctl restart mysqld
~~~

- Haga la configuración inicial de MySQL. Ejecute el comando siguiente.

~~~
mysql_secure_installation

Enter password for user root: (escriba la contraseña copiada antes)

New password: (escriba la contraseña nueva)
Re-enter new password: (escriba la contraseña nueva)

Change the password for root? : n

Remove anonymous users? : y #Eliminar las cuentas de usuario anónimo
Disallow root login remotely? : y # Eliminar las cuentas root accesibles desde fuera de localhost
Remove test database and access to it? : y # Eliminar la base de datos test
Reload privilege tables now? : y #Volver a cargar las tablas de privilegios
~~~

- Inicie sesión en MySQL. Cuando se le pida la contraseña, escriba la que ha definido antes.

~~~
mysql -u root -p
~~~
- Corrija my.cnf.

~~~
vi /etc/my.cnf

# Añada lo siguiente al final

local-infile=1
~~~

- Reinicie MySQL.

~~~
sudo systemctl restart mysqld
~~~

- Cree la base de datos y el usuario para Exment. Ejecute una de las dos opciones siguientes, según el servidor donde se instale Exment.  
※Aquí, la base de datos se llama «exment_database» y el usuario, «exment_user».

**Si Exment y MySQL están en el mismo servidor**

~~~
CREATE DATABASE exment_database;
CREATE USER 'exment_user'@'localhost' IDENTIFIED BY '(contraseña para exment_user)';
GRANT ALL ON exment_database.* TO 'exment_user'@'localhost';
FLUSH PRIVILEGES;
~~~

Con esto, MySQL está listo. La configuración del cortafuegos que sigue no es necesaria.

**Si Exment está en otro servidor**  
※Aquí, la dirección IP de origen (el servidor de Exment) es «192.168.137.%».

~~~
CREATE DATABASE exment_database;
CREATE USER 'exment_user'@'192.168.137.%' IDENTIFIED BY '(contraseña para exment_user)';
GRANT ALL ON exment_database.* TO 'exment_user'@'192.168.137.%';
FLUSH PRIVILEGES;
~~~

- **(Solo si Exment está en otro servidor)** En la configuración del cortafuegos, permita el acceso a MySQL solo desde la dirección IP de origen.  
※Aquí, la dirección IP de origen es «192.168.137.%».

~~~
firewall-cmd --permanent --new-zone=from_webserver
firewall-cmd --reload
firewall-cmd --permanent --zone=from_webserver --add-source="192.168.137.0/24"
firewall-cmd --permanent --zone=from_webserver --add-port=3306/tcp
firewall-cmd --zone=from_webserver --add-service=mysql
firewall-cmd --reload
~~~
