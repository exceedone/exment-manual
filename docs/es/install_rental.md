# Montaje del entorno en un servidor de alquiler
Estos son los pasos para instalar Exment en un servidor de alquiler. Es una opción para crear y usar un entorno de forma sencilla.  
Se explican los pasos para Xserver y para Sakura Internet.

> Para instalar sin SSH, subiendo un solo archivo, consulte [Instalación fácil (servidor de alquiler)](/es/install_rental_easy).

| Su servidor | Dónde mirar |
|---|---|
| Xserver | [En Xserver](/es/install_rental?id=En-Xserver) |
| Sakura Internet | [En Sakura Internet](/es/install_rental?id=En-Sakura-Internet) |

En los dos casos, el proceso general es el mismo.

1. Crear el MySQL (la base de datos) para Exment
2. Conectarse al servidor por SSH e instalar composer
3. Instalar Exment en una carpeta que no se publica en la web
4. Publicar en la web solo la carpeta «public» de Exment
5. Hacer la [instalación de los datos iniciales](/es/quickstart_easy?id=instalación-de-los-datos-iniciales) en el navegador
6. Configurar la programación de tareas (cron)

<figure class="dg" data-dg="rental_shape" role="group" aria-label="Cómo queda en un servidor de alquiler">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Navegador</b><small>PC o móvil de cada usuario</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-blue"><div class="dg-title"><i class="dg-i i-server"></i>Servidor de alquiler</div>
<div class="dg-node c-green main"><i class="dg-i i-globe"></i><div class="dg-t"><b>Carpeta pública</b><small>public_html o dentro de www</small><small>Solo muestra «public» de Exment</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-red"><i class="dg-i i-lock"></i><div class="dg-t"><b>Carpeta no pública</b><small>Exment, los ajustes y los adjuntos</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>Base de datos</b><small>Se crea en el panel del servidor</small></div></div>
</div>
</div>
<figcaption>Desde internet solo se ve la carpeta «public». Los ajustes con contraseñas quedan en una carpeta que no es pública</figcaption>
</figure>

## Notas para el montaje en un servidor de alquiler
- Exment necesita el siguiente entorno.
    1. PHP 8.2 a 8.4
    1. MySQL 8.0 o superior (recomendado: 8.4)  
    o MariaDB 10.11 o superior  
  <span class="red">En especial, la versión de MySQL de algunos servidores de alquiler no cumple los requisitos.  
  Compruebe antes si su servidor de alquiler los cumple.</span>

- En un servidor de alquiler, la carpeta que se publica en la web está fijada (/home/username/www, /public_html, etc.).  
<span class="red bold big">No coloque directamente en esa carpeta la carpeta donde ha instalado Exment. Los archivos que contienen los valores de la base de datos, la contraseña del correo, etc. quedarían expuestos al público, y eso causaría una fuga de información muy grave.</span>  
Los pasos de esta página publican en la web solo la carpeta que debe publicarse. Publique siguiendo estos pasos.

- En un servidor de alquiler, después de conectarse por SSH, primero se instala composer y luego se instala Exment.

- Según el entorno del servidor de alquiler o las versiones del servidor, puede que con los pasos de esta página no se pueda configurar bien.

- Esta página solo describe los pasos para hacer funcionar Exment en un servidor de alquiler.  
No explica conocimientos generales de informática, como SSH, la creación de bases de datos o los comandos de Linux. Téngalo en cuenta.

## Pasos de instalación en un servidor de alquiler

### En Xserver
※ El funcionamiento se ha comprobado con el plan X10.

**(1) Crear el MySQL**

Cree antes una base de datos MySQL **vacía** para Exment. En «MySQL設定» del panel del servidor, cree una base de datos y un usuario, y dé al usuario acceso a la base de datos.

Anote estos cuatro datos. Los introducirá en la pantalla de instalación, en el paso (6).

| Qué anotar | Ejemplo |
|---|---|
| Host | El nombre que aparece en «MySQL設定» |
| Nombre de la base de datos | El nombre de la base de datos creada |
| Nombre de usuario | El nombre del usuario creado |
| Contraseña | La que eligió al crear el usuario |

**(2) Poner en los comandos la misma versión de PHP que en el panel de administración**

En Xserver, la versión de PHP que se configura en el panel de administración y la versión de PHP que se usa al ejecutar comandos por SSH pueden ser distintas.  
Por eso se configura la versión de PHP que usan los comandos.

1. En el panel de administración de Xserver, haga clic en «PHP Ver.切替» (cambio de versión de PHP).  
Después, elija el dominio.  
![Configuración de Xserver](../img/install/install_xserver2.png)  
![Configuración de Xserver](../img/install/install_xserver3.png)  

2. En «PHPバージョン切替» (cambio de versión de PHP) está escrita la versión actual. Anótela.  
![Configuración de Xserver](../img/install/install_xserver4.png)  

3. Conéctese a Xserver por SSH.

4. Busque con el siguiente comando los PHP instalados en Xserver.  
Copie del resultado la ruta del PHP de la versión que ha anotado. En el ejemplo siguiente, sustituya `8.3.x` por el número que aparezca realmente.

~~~ bash
find /opt/php-*/bin -type f -name 'php'

## /opt/php-8.3.x/bin/php ←en este ejemplo, esta
~~~

5. Cree una carpeta y cree un enlace simbólico a PHP (algo parecido a un atajo que apunta a un archivo que está en otro lugar).

~~~
mkdir -p $HOME/bin
ln -s /opt/php-8.3.x/bin/php $HOME/bin/php
~~~

6. Añada una línea al archivo .bashrc para incluir este PHP en la ruta.

~~~ bash
## Solo si el archivo no termina con un salto de línea: añadirlo primero
[ -z "$(tail -c1 ~/.bashrc)" ] || echo >> ~/.bashrc

## Añadir una línea al final del archivo
echo 'export PATH=$HOME/bin:$PATH' >> ~/.bashrc

## Aplicar el cambio
source ~/.bashrc
~~~

7. Compruebe la versión de PHP. Si es la versión escrita en el panel de administración, está bien.

~~~ bash
php --version
~~~

**(3) Instalar composer**

~~~ bash
cd ~
curl -sS https://getcomposer.org/installer | php -- --install-dir=$HOME/bin/
## Cambiar el nombre
mv $HOME/bin/composer.phar $HOME/bin/composer
## Comprobar
composer --version
# Si aparece la versión, como «Composer version 2.…», ha terminado
~~~

**(4) Instalar Exment**

<span class="red bold big">No instale nunca directamente en la carpeta «$HOME/(nombre del dominio)/public_html». Los archivos que contienen los valores de la base de datos, la contraseña del correo, etc. quedarían expuestos al público, y eso causaría una fuga de información muy grave.</span>  
Aquí se crea la carpeta «$HOME/(nombre del dominio)/laravel» y se instala Exment dentro de ella.

~~~ bash
cd ~/(nombre del dominio)
mkdir laravel
cd laravel
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip
~~~

**(5) Publicar solo la carpeta public**

Convierta «$HOME/(nombre del dominio)/public_html» en un enlace simbólico a la carpeta «$HOME/(nombre del dominio)/laravel/exment/public» que acaba de crear.  
Así, el núcleo de Laravel y los valores de configuración quedan fuera de la carpeta que se publica en la web, y solo la carpeta public de laravel está en public_html.

<span class="red bold">Si ya hay un sitio web publicado en este dominio, sus páginas dejarán de mostrarse.</span> Compruebe antes el contenido de «public_html» y guarde los archivos que necesite. Los comandos siguientes no eliminan el «public_html» actual: lo conservan con el nombre «public_html_old».

~~~ bash
## Conservar el public_html actual con otro nombre
mv $HOME/(nombre del dominio)/public_html $HOME/(nombre del dominio)/public_html_old
ln -s $HOME/(nombre del dominio)/laravel/exment/public $HOME/(nombre del dominio)/public_html
~~~

Para volver a las páginas anteriores, ejecute los comandos siguientes. La primera línea solo elimina el enlace; los archivos de Exment se conservan.

~~~ bash
unlink $HOME/(nombre del dominio)/public_html
mv $HOME/(nombre del dominio)/public_html_old $HOME/(nombre del dominio)/public_html
~~~

**(6) Continuar con la instalación**

Con esto ya está todo listo para abrir Exment.  
Abra el sitio en el navegador y siga los pasos de [«Instalación de los datos iniciales» de la instalación fácil](/es/quickstart_easy?id=instalación-de-los-datos-iniciales).  
<span class="red bold">Elija «MariaDB» como base de datos.</span> Las bases de datos de Xserver son MariaDB; con «MySQL» se detiene con «Su base de datos es MariaDB, pero ha seleccionado MySQL...».  
※ En la primera instalación, abra la URL del sitio con «/admin» al final. Si no se abre con «/admin», ábrala sin él. La URL después de la instalación la decide «Valor que se antepone a las URL» de la pantalla de instalación (sin «/admin» si está vacío).  


**(7) Configurar la programación de tareas (cron)**

Sin cron no funcionan las notificaciones ni las copias de seguridad automáticas. Configúrelo siempre después de la instalación.

En Xserver, el PHP de la web (el elegido en «PHP Ver.切替» del panel de administración) y el PHP que se ejecuta al escribir `php` por SSH o en cron <span class="red bold">son distintos</span>.

- Al escribir `php` por SSH, se ejecuta `~/bin/php` (el PHP enlazado arriba). Si no lo ha enlazado, se ejecuta el PHP estándar del servidor (puede ser una versión antigua).
- cron no lee `~/.bashrc`. Con solo `php` se ejecuta el PHP estándar del servidor (8.0, por ejemplo) y Exment no funciona.

Por eso, ejecute los comandos de artisan y cron con **el PHP de la misma versión que el panel de administración, con la ruta completa**.

- Ejemplo (con PHP 8.3): `/usr/bin/php8.3`, o el `/opt/php-8.3.x/bin/php` encontrado con el `find` de arriba
- Si cambia la versión de PHP en el panel de administración, cambie también a la misma versión el enlace `~/bin/php` y la ruta de cron.

La [Programación de tareas](/es/additional_task_schedule) se configura en «Cron設定» (configuración de Cron) del panel de administración de Xserver, como sigue (cambie `(ID del servidor)` y `(nombre del dominio)` por los suyos).

~~~
* * * * * cd /home/(ID del servidor)/(nombre del dominio)/laravel/exment && nice -n 15 /usr/bin/php8.3 artisan schedule:run >> /dev/null 2>&1
~~~

Para la cola ([Ejecución diferida de las notificaciones](/es/additional_queue)), en un servidor de alquiler no se puede tener un worker siempre en marcha. Deje `QUEUE_CONNECTION` de `.env` en `sync` (el valor de la instalación). Si lo cambia a `database`, haga que cron procese cada minuto los trabajos acumulados.

~~~
* * * * * cd /home/(ID del servidor)/(nombre del dominio)/laravel/exment && nice -n 15 /usr/bin/php8.3 artisan queue:work --stop-when-empty --max-time=50 >> /dev/null 2>&1
~~~


#### Qué hacer al subir la versión de PHP
Para cambiar la versión de PHP, siga estos pasos.

- Durante el cambio de versión no se puede acceder a Exment.
- El ejemplo de abajo muestra el cambio de PHP 8.2 a PHP 8.3.
- Los pasos pueden ser distintos según el entorno, el momento en que se instaló, la versión y la forma de instalación.

1. En el panel de administración de Xserver, haga clic en «PHP Ver.切替» (cambio de versión de PHP).  
Después, elija el dominio.

2. En «PHPバージョン切替» (cambio de versión de PHP), cambie a la versión nueva y haga clic en «変更» (cambiar).  
![Configuración de Xserver](../img/install/install_xserver6.png)  

3. Conéctese a Xserver por SSH.

4. Compruebe la versión actual de PHP con el siguiente comando.  
(En este momento se muestra la versión antigua.)

~~~ 
php --version
~~~

5. Busque la ruta de la versión elegida en «PHPバージョン切替» (cambio de versión de PHP).

~~~ bash
find /opt/php-*/bin -type f -name 'php'

## /opt/php-8.3.x/bin/php  ←en este ejemplo, esta
~~~

6. Haga que el enlace simbólico a PHP apunte a la ruta encontrada.

~~~
ln -sfn /opt/php-8.3.x/bin/php $HOME/bin/php
~~~

7. Compruebe la versión de PHP. Si es la versión nueva, ha terminado. Cambie también a la versión nueva la ruta de PHP escrita en cron.

~~~ 
php --version
~~~

### En Sakura Internet
※ El funcionamiento se ha comprobado con el plan estándar.  
※ En Sakura Internet, la ejecución de «composer» puede terminar a medias.  
Por eso se ejecuta con «nice -n 20» delante, como «nice -n 20 composer».  
※Hasta Exment 7.3, añada también `--ignore-platform-req=ext-sodium` al ejecutar `composer update`, `composer install` o `composer require` en la carpeta de Exment (ejemplo: `nice -n 20 composer update --ignore-platform-req=ext-sodium`), porque el PHP del alojamiento de Sakura no tiene la extensión sodium.  

**(1) Crear el MySQL**

Cree antes una base de datos MySQL **vacía** para Exment. En el panel de control, abra las bases de datos y añada una (juego de caracteres utf8mb4).

Anote estos cuatro datos. Los introducirá en la pantalla de instalación, en el paso (7).

| Qué anotar | Ejemplo |
|---|---|
| Host | El `mysqlNNN.db.sakura.ne.jp` que aparece en la lista |
| Nombre de la base de datos | El nombre de la base de datos creada |
| Nombre de usuario | El nombre de su cuenta |
| Contraseña | La que eligió al crear la base de datos |

**(2) Cambiar la carpeta que se publica**

1. En «ドメイン/SSL設定» (configuración de dominio/SSL) del menú de administración de Sakura Internet, elija el dominio que quiere cambiar.  
![Configuración de Sakura Internet](../img/install/install_rental1.png)  

2. En «マルチドメインの対象のフォルダ» (carpeta de destino del multidominio), cambie la carpeta indicada. Aquí se pone «/exment».  
![Configuración de Sakura Internet](../img/install/install_rental2.png)  

**(3) Conectarse por SSH y configurar el shell y el PATH**

1. Conéctese por SSH con su ID y su contraseña.

2. Cambie el shell.

~~~
which bash
#  /usr/local/bin/bash

chsh -s /usr/local/bin/bash
# Password:  ## Escriba la contraseña
# chsh: user information updated
~~~

3. Añada una línea a .bash_profile.

~~~ bash
## Solo si .bash_profile no existe: crearlo primero (para que .profile se siga leyendo)
[ -f ~/.bash_profile ] || echo '[ -f ~/.profile ] && . ~/.profile' > ~/.bash_profile

## Solo si el archivo no termina con un salto de línea: añadirlo primero
[ -z "$(tail -c1 ~/.bash_profile)" ] || echo >> ~/.bash_profile

## Añadir una línea al final del archivo
echo 'export PATH=$PATH:$HOME/bin:$HOME/usr/local/bin' >> ~/.bash_profile
~~~

4. Cierre la conexión SSH una vez y vuelva a conectarse por SSH.

**(4) Instalar composer**

~~~ bash
cd ~
mkdir -p usr/local/bin/
curl -sS https://getcomposer.org/installer | php -- --install-dir=usr/local/bin/
## Cambiar el nombre
mv usr/local/bin/composer.phar usr/local/bin/composer
## Comprobar
nice -n 20 composer --version
# Si aparece la versión, como «Composer version 2.…», ha terminado
~~~

**(5) Instalar Exment**

<span class="red bold big">No instale nunca directamente en la carpeta «$HOME/www/». Los archivos que contienen los valores de la base de datos, la contraseña del correo, etc. quedarían expuestos al público, y eso causaría una fuga de información muy grave.</span>  
Aquí se crea la carpeta «$HOME/laravel» y se instala Exment dentro de ella.

~~~ bash
cd ~
mkdir laravel
cd laravel
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip
~~~

**(6) Publicar solo la carpeta public**

Cree «$HOME/www/exment» como enlace simbólico a la carpeta «$HOME/laravel/exment/public» que acaba de crear.  
Así, el núcleo de Laravel y los valores de configuración quedan fuera de la carpeta que se publica en la web, y solo la carpeta public de laravel está dentro de la carpeta www.

~~~
ln -s $HOME/laravel/exment/public $HOME/www/exment
~~~

**(7) Continuar con la instalación**

Con esto ya está todo listo para abrir Exment.  
Abra el sitio en el navegador y siga los pasos de [«Instalación de los datos iniciales» de la instalación fácil](/es/quickstart_easy?id=instalación-de-los-datos-iniciales).  
※ En la primera instalación, abra la URL del sitio con «/admin» al final. Si no se abre con «/admin», ábrala sin él. La URL después de la instalación la decide «Valor que se antepone a las URL» de la pantalla de instalación (sin «/admin» si está vacío).  



**(8) Configurar la programación de tareas (cron)**

Sin cron no funcionan las notificaciones ni las copias de seguridad automáticas. Configúrelo según el ejemplo de «Sakura Internet» de la página [Programación de tareas](/es/additional_task_schedule).  
En Sakura Internet no se puede usar el comando `crontab` por SSH. Regístrelo en el panel de control, en «スクリプト» (scripts) → «CRON設定» (configuración de CRON).

#### Qué hacer al subir la versión de PHP
Para cambiar la versión de PHP, siga estos pasos.

- Durante el cambio de versión no se puede acceder a Exment.
- Los pasos pueden ser distintos según el entorno, el momento en que se instaló, la versión y la forma de instalación.

1. En el panel de administración de Sakura Internet, haga clic en «スクリプト設定» (configuración de scripts) → «言語のバージョン設定» (configuración de la versión del lenguaje).  
![Configuración de Sakura Internet](../img/install/install_sakura1.png)  

2. En «PHPのバージョン» (versión de PHP), cambie a la versión nueva y haga clic en «保存» (guardar).  
![Configuración de Sakura Internet](../img/install/install_sakura2.png)  

3. Conéctese a Sakura Internet por SSH.

4. Compruebe la versión de PHP. Si es la versión nueva, ha salido bien.

~~~ bash
php --version
~~~
