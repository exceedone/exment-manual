# Montaje del entorno con XAMPP (Mac)
Estos son los pasos para crear, con XAMPP, un entorno donde funcione Exment en un Mac.  
XAMPP es un programa que instala PHP, Apache y MySQL de una vez. Lo recomendamos para crear desde cero un entorno de desarrollo.

## Notas
- **Use la instalación con XAMPP solo para desarrollo y pruebas. Le recomendamos no usarla como entorno de producción.** 

## Pasos de la instalación
Siga este orden.

1. Instalar XAMPP y poner en marcha Apache y MySQL
2. Hacer que se pueda usar el comando mysql (variables de entorno)
3. Crear la base de datos
4. Crear la URL para Exment (configuración del subdominio)
5. Instalar Exment

<figure class="dg" data-dg="xm_flow" role="group" aria-label="Orden para montar el entorno con XAMPP">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-download"></i><div class="dg-t"><b>Instalar XAMPP</b><small>Iniciar Apache y MySQL</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>Configurar el comando mysql</b><small>Añadirlo a ~/.zprofile</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-data"></i><div class="dg-t"><b>Crear la base de datos</b><small>En la pantalla de phpMyAdmin</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h main"><i class="dg-n corner">4</i><i class="dg-i i-link"></i><div class="dg-t"><b>Configurar la URL de Exment</b><small>Configuración del subdominio</small><small>Se abre en http://exment.localapp</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">5</i><i class="dg-i i-box"></i><div class="dg-t"><b>Instalar Exment</b><small>Tipo de base de datos: MariaDB</small></div></div>
</div>
<figcaption>XAMPP sirve para probar Exment en un Mac. No lo use en producción</figcaption>
</figure>

### Pasos de instalación de XAMPP
1. Descargue XAMPP desde el siguiente sitio.  
[Descarga de XAMPP](https://www.apachefriends.org/jp/download.html)  

2. Dentro de «XAMPP para OS X», elija y descargue una versión con «PHP8.3» o «PHP8.4». **No elija «PHP8.5» ni superior: Exment 7.3 no se puede instalar en ella** (funciona con PHP 8.2 a 8.4).  

![Pantalla de instalación de XAMPP](../img/xampp_mac/xampp_mac1.png)

3. Siga con la instalación de XAMPP.  
![Pantalla de instalación de XAMPP](../img/xampp_mac/xampp_mac2.png)

4. En la pantalla para elegir los componentes de XAMPP, marque los dos y pulse Next.  
![Pantalla de instalación de XAMPP](../img/xampp_mac/xampp_mac3.png)

5. Siga las pantallas pulsando Next hasta terminar la instalación.

6. Cuando termina la instalación, en XAMPP (Otros) de LaunchPad hay una aplicación llamada manager-osx. Desde ahí puede iniciar XAMPP.  
![Pantalla de instalación de XAMPP](../img/xampp_mac/xampp_mac4.png)

7. Cuando haya iniciado XAMPP, haga clic en Manage Servers.  
![Pantalla de instalación de XAMPP](../img/xampp_mac/xampp_mac5.png)

8. Haga clic en el botón Start de MySQL y de Apache para que Status pase a Running.  
![Pantalla de instalación de XAMPP](../img/xampp_mac/xampp_mac6.png)


#### 【Nota】
- Cuando reinicie el sistema operativo, tiene que iniciar otra vez el panel de control de XAMPP y volver a poner en marcha Apache.  
![Pantalla de instalación de XAMPP](../img/xampp_mac/xampp_mac8.png)

### Añadir la variable de entorno
Para ejecutar mysql desde el terminal, añada la ruta (Path) al archivo de configuración del terminal.  
A partir de macOS Catalina (10.15), el shell predeterminado es zsh, por lo que el archivo de configuración es ~/.zprofile. Si usa bash, añada la misma línea a ~/.bash_profile.

1. Abra ~/.zprofile con el siguiente comando.

~~~
vi ~/.zprofile
~~~

2. En la pantalla que se abre, pulse la tecla i para pasar al modo de inserción (abajo a la izquierda aparece INSERT). Después, escriba el Path como sigue.

~~~
export PATH="/Applications/XAMPP/xamppfiles/bin:$PATH"
~~~
![Pantalla de instalación de XAMPP](../img/xampp_mac/mysql_mac1.png)

3. Para guardar y cerrar, pulse la tecla Esc y después escriba :wq.  
![Pantalla de instalación de XAMPP](../img/xampp_mac/mysql_mac2.png)

4. Por último, cargue ~/.zprofile con el siguiente comando para que el Path quede activo.

~~~
source ~/.zprofile
~~~

#### Crear la base de datos
1. Después de iniciar el panel de control de XAMPP, abra la siguiente URL en el navegador web para entrar en phpMyadmin.

http://localhost/phpmyadmin/index.php  


2. Haga clic en «Nueva» en el menú de la izquierda.  
![Variable de entorno de MySQL](../img/xampp_mac/phpmyadmin1.png)

3. En la fila «Crear base de datos», escriba con caracteres alfanuméricos el nombre de base de datos que quiera y haga clic en «Crear».  
![Variable de entorno de MySQL](../img/xampp_mac/phpmyadmin2.png)

Con esto, la base de datos está creada.

### Configuración del subdominio
Con la configuración normal, si coloca los archivos del proyecto de Exment en la carpeta "/Applications/XAMPP/htdocs", puede usar Exment.  
Pero así hay problemas graves. Por ejemplo, al abrir la URL [http://localhost/exment/.env](http://localhost/exment/.env), se muestra en pantalla el archivo de configuración, que contiene la información de la base de datos.  
Por eso recomendamos encarecidamente una configuración que evita este problema. Configúrela con los siguientes pasos.

<figure class="dg" data-dg="xm_folder" role="group" aria-label="Dónde colocar la carpeta de Exment">
<div class="dg-row">
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-check"></i>Correcto</div>
<div class="dg-node c-green main"><i class="dg-i i-folder"></i><div class="dg-t"><b>/Applications/XAMPP/<wbr>local/exment</b><small>Solo se publica la carpeta public que contiene</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-lock"></i><div class="dg-t"><b>El archivo de configuración no se ve en el navegador</b><small>Se abre en http://exment.localapp</small></div></div>
</div>
<div class="dg-group c-red"><div class="dg-title"><i class="dg-i i-warn"></i>Evitar</div>
<div class="dg-node c-red"><i class="dg-i i-folder"></i><div class="dg-t"><b>/Applications/XAMPP/<wbr>htdocs/exment</b><small>Se publica todo el contenido de la carpeta</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-red"><i class="dg-i i-warn"></i><div class="dg-t"><b>El archivo de configuración se ve en el navegador</b><small>Contiene los datos de la base de datos (.env)</small></div></div>
</div>
</div>
<figcaption>Coloque Exment fuera de htdocs y publique solo la carpeta public</figcaption>
</figure>

1. Cree la carpeta «local» en la carpeta «/Applications/XAMPP».  
![Pantalla de instalación de XAMPP](../img/xampp_mac/xampp_mac9.png)

2. Abra "/Applications/XAMPP/xamppfiles/etc/extra/httpd-xampp.conf".

3. Añada lo siguiente al final del archivo. **※ Hace falta «/public» al final de DocumentRoot**  

~~~
<VirtualHost *:80>
    DocumentRoot "/Applications/XAMPP/xamppfiles/htdocs"
    ServerName localhost
</VirtualHost>

<VirtualHost *:80>
  DocumentRoot "/Applications/XAMPP/local/exment/public"
  ServerName exment.localapp
</VirtualHost>

<Directory "/Applications/XAMPP/local/exment/public">
  Allow from all
  AllowOverride All
  Require all granted
</Directory>  
~~~

4. Abra "/Applications/XAMPP/xamppfiles/etc/httpd.conf" y busque en el texto las siguientes líneas.

~~~
User daemon
Group daemon
</IfModule>
~~~

Cambie esas líneas como sigue.

~~~
User (nombre del usuario con el que inicia sesión en el Mac)
Group daemon
</IfModule>
~~~


5. Edite "/etc/hosts".  
Escriba el siguiente comando en el terminal.  
※ Se le pedirá la contraseña. Escriba la contraseña del usuario con el que ha iniciado sesión

~~~
sudo vi /etc/hosts
~~~

Añada las siguientes líneas al archivo hosts.

~~~
127.0.0.1       localhost
127.0.0.1       exment.localapp
~~~

6. Reinicie Apache en el panel de control de XAMPP.  
![Pantalla de instalación de XAMPP](../img/xampp_mac/xampp_mac8.png)

### Instalación de Exment
Instale Exment siguiendo los [Pasos de la instalación](/es/quickstart) de Exment.  
Normalmente, Exment se instala dentro de la carpeta "/Applications/XAMPP/local".  
Aquí se supone que se ha instalado dentro de la carpeta "/Applications/XAMPP/local/exment".  

- Durante la instalación hay una pantalla para escribir la configuración de la base de datos. Escriba lo siguiente.
    - Tipo de base de datos: MariaDB
    - Nombre de host: 127.0.0.1
    - Puerto: 3306
    - Base de datos: (el nombre de la base de datos creada arriba)
    - Nombre de usuario: root
    - Contraseña: (vacío)

