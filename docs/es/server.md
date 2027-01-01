# Configuración del servidor
Esta página reúne los ajustes del servidor web y de la base de datos que hay que preparar antes de instalar Exment.  
Haga la configuración con los pasos que correspondan a su entorno.

En esta página se hacen estas 4 cosas.

1. Preparar el servidor web («Servidor web», más abajo)
2. Instalar composer («Instalación de composer», más abajo)
3. Preparar la base de datos («Base de datos», más abajo)
4. Instalar la aplicación Exment («Instalación de la aplicación», más abajo)

**Primero, elija la página de su entorno en la lista de «[Servidor web](/es/server?id=servidor-web)», más abajo.** La página de cada entorno contiene los pasos hasta la instalación de Exment. Siga esa página hasta el final.  
Los apartados de esta página a partir de «Instalación de composer» puede consultarlos cuando los necesite. En Linux y AWS, consulte antes «[Base de datos](/es/server?id=base-de-datos)» y prepare una base de datos vacía.

<figure class="dg" data-dg="server_order" role="group" aria-label="Orden para preparar el servidor">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-server"></i><div class="dg-t"><b>Servidor web</b><small>Apache, nginx o IIS, y PHP</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-box"></i><div class="dg-t"><b>composer</b><small>Herramienta que instala las piezas de Exment</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-data"></i><div class="dg-t"><b>Base de datos</b><small>Cree una vacía para Exment</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet h main"><i class="dg-n corner">4</i><i class="dg-i i-download"></i><div class="dg-t"><b>Instalar Exment</b><small>Instalación fácil o manual</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">5</i><i class="dg-i i-check"></i><div class="dg-t"><b>Comprobar</b><small>Vea «Comprobación de los requisitos del sistema»</small></div></div>
</div>
<div class="dg-foot box">Con la «Instalación fácil (servidor de alquiler)», el paso 2 no hace falta.</div>
<figcaption>Prepare el servidor web, composer y la base de datos en este orden, instale Exment y compruebe que funciona</figcaption>
</figure>

Las versiones necesarias de PHP y de la base de datos están en «Entorno de funcionamiento», más abajo.

- <span class="red bold">※No atendemos consultas individuales sobre los pasos de instalación ni sobre el montaje del servidor. Si necesita atención individual, use el soporte de pago.</span>  
- No tenemos manuales para los entornos que no están en la lista de abajo. Le pedimos su comprensión.

<!-- mv:server_choice -->
**Ver en vídeo (71 segundos)**  
Cómo elegir dónde instalar Exment y en qué orden prepararlo todo.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/server_choice_en.webp" width="1280" height="720" aria-label="Elegir y preparar el servidor" style="max-width:100%;height:auto"><source src="/media/howto/server_choice_x.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="es" label="Español" src="/docs/media/howto/server_choice_es.vtt?v=b1" default></video>

<small>Voz: inglés, Kokoro (voz sintética), con subtítulos en español. Los datos y nombres son ficticios.</small>
<!-- /mv:server_choice -->

## Servidor web

<figure class="dg" data-dg="server_where" role="group" aria-label="Diagrama para elegir dónde instalar Exment">
<div class="dg-row">
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-flag"></i>Primero, probarlo</div>
<div class="dg-node c-teal"><i class="dg-i i-window"></i><div class="dg-t"><b>Su propio ordenador</b><span class="dg-chips"><span>Con comandos</span></span><small>Para desarrollo y pruebas</small><small>Necesita: Windows o Mac, XAMPP</small></div></div>
<div class="dg-node c-teal"><i class="dg-i i-box"></i><div class="dg-t"><b>Docker</b><span class="dg-chips"><span>Con comandos</span></span><small>Para usarlo en contenedores</small><small>Necesita: Docker</small></div></div>
</div>
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-globe"></i>Publicarlo con poco trabajo</div>
<div class="dg-node c-blue"><i class="dg-i i-upload"></i><div class="dg-t"><b>Servidor de alquiler</b><span class="dg-chips"><span>También se puede desde la pantalla</span></span><small>Para usarlo en equipo sin montar un servidor</small><small>Necesita: un plan con las versiones adecuadas de PHP y base de datos</small></div></div>
</div>
</div>
<div class="dg-row">
<div class="dg-group c-violet"><div class="dg-title"><i class="dg-i i-server"></i>En su propio servidor</div>
<div class="dg-node c-violet"><i class="dg-i i-terminal"></i><div class="dg-t"><b>Linux</b><span class="dg-chips"><span>Con comandos</span></span><small>Para quien sabe administrar Linux</small><small>Necesita: un servidor y permisos de administrador</small></div></div>
<div class="dg-node c-violet"><i class="dg-i i-server"></i><div class="dg-t"><b>Windows Server</b><span class="dg-chips"><span>Con comandos</span></span><small>Para quien conoce los servidores Windows</small><small>Necesita: IIS y permisos de administrador</small></div></div>
</div>
<div class="dg-group c-amber"><div class="dg-title"><i class="dg-i i-cloud"></i>En la nube</div>
<div class="dg-node c-amber"><i class="dg-i i-server"></i><div class="dg-t"><b>AWS (un servidor)</b><span class="dg-chips"><span>Con comandos</span></span><small>Para empezar de forma sencilla</small><small>Necesita: una cuenta de AWS</small></div></div>
<div class="dg-node c-amber"><i class="dg-i i-share"></i><div class="dg-t"><b>AWS (redundante)</b><span class="dg-chips"><span>Para usuarios avanzados</span></span><small>Para seguir trabajando si se para un servidor</small><small>Necesita: una cuenta de AWS y conocimientos de redes</small></div></div>
<div class="dg-node c-amber"><i class="dg-i i-cloud"></i><div class="dg-t"><b>Azure</b><span class="dg-chips"><span>Para usuarios avanzados</span></span><small>Para quien ya usa Azure</small><small>Necesita: una suscripción de Azure</small></div></div>
</div>
</div>
<figcaption>Elija según lo que quiera hacer.<br>Los pasos están justo debajo</figcaption>
</figure>

Prepare el servidor web con uno de estos procedimientos.  
※Si va a crear desde cero un entorno de desarrollo con PHP, Apache y MySQL, le recomendamos XAMPP.  

- [Montaje con XAMPP (entorno de desarrollo y pruebas) Windows](/es/install_xampp)  
→Si primero quiere probar a instalar Exment en su propio ordenador (versión para Windows)

- [Montaje con XAMPP (entorno de desarrollo y pruebas) Mac](/es/install_xampp_mac)  
→Si primero quiere probar a instalar Exment en su propio ordenador (versión para Mac)

- [Montaje en un servidor de alquiler](/es/install_rental)  
→Si quiere publicar Exment y usarlo fácilmente también con otros miembros o desde un smartphone

- [Montaje en Linux (pasos detallados)](/es/install_centos_stream)  
→Si quiere instalar Exment en Linux  
 ※Si está acostumbrado a los comandos de Linux, vea los [pasos resumidos](/es/install_linux)

- [Montaje en IIS](/es/install_iis)  
→Los pasos para instalar Exment en IIS

- [Montaje en AWS: configuración simple](/es/install_aws_single)  
→Los pasos para instalar Exment en AWS con una configuración simple (un solo servidor)

- [Montaje en AWS: redundancia](/es/install_aws)  
→Los pasos para instalar Exment en AWS con una configuración redundante
- [Montaje con Azure Web Apps](/es/install_azure_web_apps)  
→Los pasos para instalar Exment en Azure (para usuarios avanzados)

- [Montaje con Docker](/es/install_docker)  
→Los pasos para ejecutar Exment con Docker



### Configuración de los permisos de archivos

Dentro de la carpeta del proyecto de Exment, las siguientes carpetas y archivos necesitan permiso de escritura para el usuario que ejecuta el servidor web (apache, www-data, etc.).  

| Tipo | Nombre del archivo o carpeta | Función que lo necesita |
| ---- | ---- | ---- |
| Carpeta | storage | Todas las funciones |
| Carpeta | bootstrap/cache | Todas las funciones |
| Archivo | .env | Instalación fácil, restauración |
| Carpeta | config | Instalación fácil, restauración |
| Carpeta | app | Instalación fácil |
| Carpeta | public | Instalación fácil |
| Carpeta | resources | Instalación fácil |

- Los permisos para la instalación fácil solo hacen falta durante la instalación. Si quiere unos permisos más estrictos, quite el permiso de escritura de las carpetas después de la instalación fácil.

#### Creación automática de las carpetas iniciales
- La estructura de carpetas que hace falta al principio también se puede crear automáticamente con el siguiente comando.  
    - --user=(nombre del usuario. Si no se indica, se pide después de ejecutar)
    - --group=(nombre del grupo. Si no se indica, se pide después de ejecutar)
    - --easy=(1 si va a instalar Exment con la instalación fácil. El valor por defecto es 0)
    - --easy_clear=(1 si quiere devolver los permisos de las carpetas a los adecuados después de la instalación fácil. El valor por defecto es 0)

```
php artisan exment:setup-dir {--user=} {--group=} {--easy=0} {--easy_clear=0}

# Para la instalación manual
php artisan exment:setup-dir --user=apache --group=apache
# Para la instalación fácil
php artisan exment:setup-dir --easy=1 --user=apache --group=apache
# Para devolver los permisos de las carpetas a los originales después de la instalación fácil
php artisan exment:setup-dir --easy_clear=1 --user=apache --group=apache
```
※`apache` es un ejemplo. Cámbielo por el nombre de usuario y el nombre del grupo con los que funciona su servidor web.



## Instalación de composer
Para usar Exment hay que instalar composer en el servidor web. composer se usa para instalar los paquetes que necesita Exment y para actualizar Exment.  
Para ver cómo instalarlo, consulte estas páginas.  
- [Sitio oficial](https://getcomposer.org/download/)
- [Sitio explicativo para Windows](https://weblabo.oscasierra.net/php-composer-windows-install/) (japonés)
- [Sitio explicativo para Linux](https://weblabo.oscasierra.net/php-composer-centos-install/) (japonés)
- [Sitio explicativo para Mac](https://weblabo.oscasierra.net/php-composer-macos-homebrew-install/) (japonés)


## Base de datos
La base de datos de Exment tiene que ser una de estas.

- MySQL 8.0 o superior
- MariaDB 10.11 o superior
- SQL Server 13.0.0 o superior (por ahora no admite la copia de seguridad ni la restauración automáticas)

En MySQL y MariaDB, `local_infile` debe estar en ON en el servidor (`local_infile=1` en `[mysqld]` de my.cnf, o `SET GLOBAL local_infile=1;`). La restauración carga los datos de las tablas personalizadas con `LOAD DATA LOCAL INFILE`; en MySQL 8 está en OFF de forma predeterminada, y entonces la restauración se detiene antes de cambiar la base de datos. Exment activa por sí mismo el lado del cliente (la opción de PDO `PDO::MYSQL_ATTR_LOCAL_INFILE`). Consulte [MySQL](/es/install_mysql) y [Copia de seguridad](/es/backup).

### Preparación del entorno de la base de datos
- Si todavía no tiene un servidor de base de datos, prepárelo antes.  
Para ver los pasos, consulte estas páginas.  
※Si ya lo tiene preparado, no hace falta.  

    - [MySQL](/es/install_mysql)
    - [SQL Server](/es/install_sqlserver)

### Creación de la base de datos

- En la base de datos que use, cree una base de datos para Exment.  


## Instalación de la aplicación
Cuando el entorno esté preparado, instale la aplicación Exment con uno de estos dos procedimientos.

1. **Instalación fácil**  
→Es la forma de instalar siguiendo las indicaciones que aparecen en la pantalla web. Para ver los pasos, consulte [Instalación fácil](/es/quickstart_easy).

1. **Instalación manual**  
→Es la forma de instalar a mano, con comandos. Para ver los pasos, consulte [Instalación manual](/es/quickstart_manual).


## Entorno de funcionamiento
### Servidor
- PHP 8.2 o superior (`^8.2.0`). Desde Exment 7.0.0 hace falta PHP 8.2 o superior, según los requisitos de Laravel 12.
    - <span class="red bold">El soporte de seguridad de PHP 8.2 terminó el 31 de diciembre de 2026.</span> Actualice a PHP 8.3 o superior (se recomienda 8.4). Exment 7.3.x está comprobado con PHP 8.3 y 8.4. La 7.3.x no se puede instalar con PHP 8.5.
    - Después de actualizar PHP, ejecute `composer install` en la carpeta de Exment y compruebe que se muestran las pantallas.
    - Está previsto que una futura versión principal necesite PHP 8.3 o superior. Si prepara un servidor nuevo, elija PHP 8.3 o superior.
- Laravel12.X (desde Exment7.0.0, la versión de Laravel pasó a ser 12.X)
- ※En Exment v6.x, es PHP 8.2 y Laravel10.X.
- Base de datos: una de las siguientes
    - MySQL 8.0 o superior (el soporte de MySQL 8.0 terminó en abril de 2026; para un servidor nuevo, se recomienda MySQL 8.4)
    - MariaDB 10.11 o superior
    - SQL Server 13.0.0 o superior (SQL Server 2016 o superior; el soporte extendido de SQL Server 2016 terminó el 14 de julio de 2026, así que para un servidor nuevo se recomienda una versión más reciente)
- La extensión gd de PHP (con FreeType; tiene que poder usarse `imagettftext`): se usa para el PDF de las etiquetas de códigos de barras bidimensionales. Si falta, hay un error al crear el PDF de las etiquetas. Para ver cómo comprobarla e instalarla, consulte [Configuración de códigos de barras bidimensionales](/es/2d_barcode).

### Navegadores comprobados
- Google Chrome
- Microsoft Edge


### Ajustes recomendados

| Elemento | Valor recomendado | Nombre en php.ini |
| --- | --- | --- |
| Memoria máxima permitida de PHP | 512MB o más | `memory_limit` |
| Número máximo de parámetros POST a la vez | 10000 o más | `max_input_vars` |
| Tamaño máximo de carga de archivos | 10MB (al menos 5MB) | `upload_max_filesize`, `post_max_size` |
| Número de archivos que se pueden enviar al guardar una vez | 100 (el valor inicial de PHP es 20) | `max_file_uploads` |
| Tiempo de espera | 180 segundos | `max_execution_time` |

Para ver cómo cambiarlos, consulte [Cambio de los valores de configuración de PHP](/es/additional_php_ini).


## Comprobación de los requisitos del sistema

Puede comprobar, en la pantalla o con un comando, si el servidor cumple los requisitos de Exment y si los valores de configuración son suficientes.  

![Pantalla de instalación: configuración](../img/quickstart/setting_windows4.png)  


### Cómo comprobarlo
Puede comprobarlo de una de estas formas.

- La pantalla de instalación de la [instalación fácil](/es/quickstart_easy)
- La [pantalla de configuración del sistema](/es/system_setting), después de instalar
- Un comando («Ejecutar con un comando», más abajo)

### Detalle de los elementos que se comprueban

#### Límite de uso de memoria
Es el límite de memoria que se puede usar para ejecutar PHP.    
Para ver cómo cambiarlo, consulte [Cambio de los valores de configuración de PHP](/es/additional_php_ini).

#### Número máximo de parámetros POST a la vez
Es el límite del número de parámetros POST que PHP puede recibir de una vez. Algunas pantallas envían muchos elementos al guardar, así que le recomendamos cambiar este límite.  
Para ver cómo cambiarlo, consulte [Cambio de los valores de configuración de PHP](/es/additional_php_ini).

#### Límite de tamaño de carga de archivos
Es el límite del tamaño de los archivos que se pueden subir. El tamaño necesario depende de los archivos que quiera gestionar.  
Para ver cómo cambiarlo, consulte [Cambio de los valores de configuración de PHP](/es/additional_php_ini).

#### Tiempo de espera
Son los segundos que se espera un proceso antes de darlo por agotado. Si es corto, los procesos largos, como la copia de seguridad o la importación, pueden superar este tiempo.  
Para ver cómo cambiarlo, consulte [Cambio de los valores de configuración de PHP](/es/additional_php_ini).

#### Permisos de archivos
Comprueba si existen los permisos de archivos necesarios para que Exment funcione.  
Para más detalles, consulte [Configuración de los permisos de archivos](/es/server?id=Configuración-de-los-permisos-de-archivos), más arriba.


#### Instalación de Composer
Comprueba si Composer, que se usa para actualizar Exment, está instalado en el servidor web.  
※A veces aparece un aviso aunque composer esté instalado. La causa puede ser que el usuario que ejecuta el servidor web no tenga la ruta de composer en el PATH, que le falten permisos, etc.  
Si composer está bien instalado y el usuario que realmente hace la actualización puede ejecutarlo, ignore este aviso.  
※Para añadir composer al PATH, pruebe lo que se explica en «Cómo añadir composer al PATH» de [Solución de problemas](/es/troubleshooting).



#### Copia de seguridad/Restauración
Comprueba si el servidor está configurado para hacer copias de seguridad y restauraciones.  
※Si hay un error, consulte «La copia de seguridad o la restauración fallan» en [Solución de problemas](/es/troubleshooting).  
※Si usa SQL Server, siempre aparece un aviso. Hay que hacer la copia de seguridad y la restauración a mano. Para ver los pasos, consulte [Copia de seguridad y restauración de SQL Server](/es/backup_sqlserver).


### Cómo se muestra el resultado
#### Correcto
Aparece una marca de verificación verde.

![Pantalla de instalación: configuración](../img/quickstart/setting_require1.png)  

Al pulsar la fila, aparece el detalle.

![Pantalla de instalación: configuración](../img/quickstart/setting_require2.png)  

#### Aviso
Aparece una marca de aviso amarilla. Es un elemento que se recomienda configurar o que tiene algún punto que cuidar al usarlo.

![Pantalla de instalación: configuración](../img/quickstart/setting_require3.png)  

#### Error
Aparece una cruz roja. Hay que cambiar la configuración.

![Pantalla de instalación: configuración](../img/quickstart/setting_require4.png)  


### Ejecutar con un comando

También puede comprobar los requisitos del sistema con el siguiente comando.

```
php artisan exment:checkrequire
```

[←Volver al resumen de la instalación](/es/quickstart)
