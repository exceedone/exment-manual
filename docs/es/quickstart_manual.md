# Pasos de la instalación (instalación manual)
Estos son los pasos para instalar Exment a mano, comando por comando.  
※ Si no sabe cuál elegir, recomendamos la [instalación sencilla](/es/quickstart_easy) desde el zip. No necesita composer.  
※ Esta página describe la instalación de Exment v7.0.0 o posterior. En Exment v6.x o anterior (Laravel10.X, con laravel-admin como biblioteca de la pantalla de administración), la versión de Laravel y los paquetes que se instalan son distintos. Para ver las diferencias entre v6.x y v7.0.0, consulte [Pasos de actualización v7.0.0](/update/v7_0_0) (inglés).  

## Resumen de la instalación
1. **Preparar el servidor** (servidor web y base de datos)
2. **Crear el proyecto de Laravel**
3. **Cambiar `.env`** (base de datos, idioma, zona horaria, etc.)
4. **Instalar Exment**
5. **Ejecutar los comandos**
6. **Hacer la configuración inicial**

<span class="red bold">El cambio de `.env` del paso 3 debe hacerse siempre antes del paso 4.</span>

<figure class="dg" data-dg="manual_order" role="group" aria-label="Orden de la instalación manual">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-server"></i><div class="dg-t"><b>Preparar el servidor</b><small>Servidor web y base de datos</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>Crear el proyecto de Laravel</b><small>Con el comando composer</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-pencil"></i><div class="dg-t"><b>Cambiar .env</b><small>Base de datos, idioma, zona horaria</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet h"><i class="dg-n corner">4</i><i class="dg-i i-download"></i><div class="dg-t"><b>Instalar Exment</b><small>composer require</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">5</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>Ejecutar los comandos</b><small>php artisan exment:install y otros</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">6</i><i class="dg-i i-check"></i><div class="dg-t"><b>Hacer la configuración inicial</b><small>En el navegador</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Hacer el paso 4 después del 3</b><span class="dg-chips"><span>Correcto</span></span><small>Primero ponga en .env la base de datos que usa y después instale Exment</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>Hacer el paso 4 antes del 3</b><span class="dg-chips"><span>Evitar</span></span><small>La base de datos sigue en el valor inicial, sqlite, y se muestra un error</small></div></div>
</div>
<figcaption>Es fácil confundir el orden de los pasos 3 y 4. Cambie siempre .env antes de instalar Exment</figcaption>
</figure>

## Notas
- Si aparece un error durante la instalación, consulte [Solución de problemas](/es/troubleshooting).
- ※ Lo sentimos mucho, pero por ahora no atendemos consultas individuales sobre los pasos de instalación ni sobre el montaje del servidor. Si desea atención individual, solicite el soporte de pago.  

## Preparación del servidor
Si todavía no tiene servidor, prepare un servidor web y un servidor de base de datos.  
Para saber cómo hacerlo, consulte [esta página](/es/server).


## Configuración de la aplicación Exment
Cuando el servidor esté listo, configure la aplicación Exment.

### Instalación de Laravel (creación del proyecto)
- Ejecute el siguiente comando en la línea de comandos.  
※ En este manual, la carpeta del proyecto creado se llama «directorio raíz».  
※ Por ahora, Exment solo es compatible con la versión 12.X de Laravel. No lo instale con ninguna otra versión.  

~~~
composer create-project "laravel/laravel=12.*" (nombre del proyecto)
cd (nombre del proyecto)
composer config audit.ignore PKSA-2q83-1815-s24b
~~~

- `composer config audit.ignore PKSA-2q83-1815-s24b` hace falta con Composer 2.9 o posterior. La comprobación de seguridad de dependencias de Composer 2.9 o posterior bloquea, por el aviso `PKSA-2q83-1815-s24b`, la biblioteca PDF antigua que usa Exment (tecnickcom/tcpdf 6), y el `composer require exceedone/exment` posterior se detiene con un error. El aviso trata de cargar archivos de internet en un PDF; Exment no usa esa función. Este comando excluye de la comprobación solo este aviso. Dejará de ser necesario cuando Exment pase a la nueva biblioteca PDF.


### Cambio de .env

Abra ".env" y añada o cambie el contenido de abajo.

- <span class="red bold">Cambie .env antes del paso siguiente, «Instalación de Exment».</span> En la configuración inicial de Laravel12, la base de datos es «sqlite». Si instala Exment antes del cambio, se muestra un error.
- <span class="red bold">Compruebe en especial los siguientes valores.</span>

| Elemento | Descripción |
|---|---|
| DB_CONNECTION | El valor cambia según la base de datos que use: MySQL, MariaDB o SQL Server |
| Prefijo de los nombres de las tablas (DB_PREFIX) | No se puede usar. Déjelo vacío, también `prefix` en `config/database.php` |
| APP_TIMEZONE, APP_LOCALE | Son el idioma y la zona horaria. Escriba los valores antes de la instalación |
| APP_ENV, APP_DEBUG | En un sitio de uso real (producción), ponga `APP_ENV=production` y `APP_DEBUG=false`. Con `APP_DEBUG=true`, cuando hay un error se muestran sus detalles en la pantalla |
| SESSION_DRIVER, CACHE_STORE, QUEUE_CONNECTION | Son la configuración de la sesión, la caché y la cola. Cámbielos a los valores de abajo (el motivo está justo debajo) |

- En Laravel12, el valor inicial de la sesión, la caché y la cola es «database». Si lo deja así, aparece un error al abrir la pantalla antes de la instalación. Además, las notificaciones, como el envío de correo, se quedan en la cola y no se ejecutan.
- Para que funcione igual que en v6.x o anterior (Laravel10), cámbielos a los valores de abajo. Si quiere usar la cola, consulte [Ejecución diferida de las notificaciones](/es/additional_queue).
- El ejemplo siguiente es para MySQL. Cambie `APP_URL` y los valores que empiezan por `DB_` según su entorno. Si en `.env` ya hay una línea con el mismo nombre, cambie esa línea (si empieza por `#`, quite el `#`).

~~~
# A partir de aquí, ajustes obligatorios --------------------
#Configuración básica
APP_URL=http://XXXX.com #URL con la que se accede al sitio. No hace falta "admin"

# Configuración de un sitio de producción. No se muestran en la pantalla los detalles de los errores
APP_ENV=production
APP_DEBUG=false

# Cambio de los valores de la base de datos
# Escriba una sola línea DB_CONNECTION.
# mysql para MySQL, mariadb para MariaDB, sqlsrv para SQL Server
DB_CONNECTION=mysql

DB_HOST=127.0.0.1 #Nombre del host de la base de datos
DB_PORT=3306 #Número de puerto de la base de datos (el valor predeterminado de SQL Server es 1433)
DB_DATABASE=homestead #Nombre de la base de datos para Exment
DB_USERNAME=homestead #Nombre de usuario de la base de datos para Exment
DB_PASSWORD=secret #Contraseña de la base de datos para Exment

# Configuración del idioma japonés y de la hora de Japón. Copie y pegue
APP_TIMEZONE=Asia/Tokyo
APP_LOCALE=ja

# Configuración de la sesión, la caché y la cola. Se cambia el valor inicial de Laravel12 (database)
SESSION_DRIVER=file
CACHE_STORE=file
QUEUE_CONNECTION=sync


# A partir de aquí, ajustes opcionales --------------------

# Si la comunicación es por https, quite el "# " del principio de la línea siguiente
# ADMIN_HTTPS=true

# Coste de cálculo (número de rondas) del hash de las contraseñas (bcrypt). Es opcional; el valor predeterminado es 12.
# OWASP recomienda 10 o más. Configúrelo solo si quiere cambiar el valor predeterminado.
# Las contraseñas con hash de otro coste se vuelven a calcular automáticamente la próxima vez que el usuario inicia sesión.
# https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
BCRYPT_ROUNDS=12
~~~


### Instalación de Exment
- Ejecute los siguientes comandos en el directorio raíz.  
※ La biblioteca de la pantalla de administración «exceedone/exment-admin-core» se instala automáticamente como dependencia de Exment. No hace falta instalarla aparte.

~~~
composer config --no-plugins allow-plugins.kylekatarnls/update-helper true
composer require exceedone/exment=^7.0 -W

# Si quiere indicar la versión de Exment, ejecute esto en su lugar. Ejemplo: v7.0.0
composer require exceedone/exment=7.0.0 -W
~~~


### Ejecución de comandos
- Ejecute los siguientes comandos.

~~~
php artisan vendor:publish --provider="Exceedone\Exment\ExmentServiceProvider"
php artisan passport:keys
php artisan exment:install
~~~

## Fin de la configuración
Cuando termine la instalación, haga a continuación la [configuración inicial](/es/first_setting).  


## Otras configuraciones adicionales
Con lo hecho hasta aquí ya puede empezar a usar Exment. Pero, para usar algunas funciones, puede hacer falta una configuración adicional.  
Consulte el siguiente enlace.  
- [Configuración adicional](/es/quickstart_more)



[←Volver al resumen de la instalación](/es/quickstart)
