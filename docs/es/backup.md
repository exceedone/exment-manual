# Copia de seguridad y restauración
Aquí se explica cómo hacer la "copia de seguridad", que guarda los datos de Exment, y la "restauración", que vuelve al estado anterior con los datos guardados.

| Lo que quiere hacer | Dónde mirar |
|---|---|
| Hacer una copia de seguridad ahora mismo | Hacer una copia de seguridad manual |
| Hacer copias de seguridad automáticas a una hora fija, por ejemplo cada día | Hacer copias de seguridad automáticas |
| Volver al estado de una copia de seguridad | Restaurar |
| Hacerlo con comandos | (Para usuarios avanzados) Copia de seguridad con comandos y (Para usuarios avanzados) Restauración con comandos |

<!-- mv:backup -->
**Ver en vídeo (59 segundos)**  
Cómo hacer una copia de seguridad, comprobarla y automatizarla.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/backup_en.webp" width="1280" height="720" aria-label="Copia de seguridad y restauración" style="max-width:100%;height:auto"><source src="/media/howto/backup_x.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="es" label="Español" src="/docs/media/howto/backup_es.vtt?v=b1" default></video>

<small>Voz: inglés, Kokoro (voz sintética), con subtítulos en español. Los datos y nombres son ficticios.</small>
<!-- /mv:backup -->

## Resumen
La copia de seguridad y la restauración se usan, por ejemplo, en estos casos.

- Hacer una copia de seguridad antes de una actualización grande de datos y volver atrás si algo sale mal.
- Hacer una copia de seguridad cada día para estar preparado ante fallos inesperados.
- Migrar todos los datos del entorno actual a otro entorno. (Antes de hacerlo, compruebe siempre que funciona.)

Lo que se guarda en la copia de seguridad es lo siguiente.
- Base de datos
- Archivos de plugins
- Archivos adjuntos
- Archivos de registro
- Archivos de configuración

![La base de datos y los archivos se reúnen en un zip. Descárguelo y guárdelo también en otro lugar. La restauración se hace desde el zip](img/backup/fig-backup.webp)

El zip de la copia de seguridad se guarda en `storage/app/backup/list` del servidor. Descárguelo y guárdelo también en otro lugar, por si falla el servidor. Para restaurar, elija el zip en la lista o súbalo.

## Atención
- Al migrar a otro entorno, según el entorno, puede que no termine bien.  
En especial, al migrar a otro sistema operativo (Windows o Linux), a otro tipo de base de datos (MySQL o MariaDB) o a otra versión de la base de datos, puede que no termine bien por distintos motivos.  
Haga siempre una comprobación previa.

- Como comprobación previa, recomendamos sobre todo lo siguiente.
    - Hacer la migración primero en un entorno de desarrollo o similar.
    - Probar la migración cuando solo se han creado las definiciones de las tablas.
    - Usar el mismo tipo y la misma versión de base de datos.

- <span class="red">Ahora, en SQLServer no se admiten la copia de seguridad ni la restauración automáticas.  </span>
Haga la copia de seguridad y la restauración a mano con los pasos de [Copia de seguridad y restauración (SQL Server)](/es/backup_sqlserver).

- Si usa el [Archivo de datos], sus archivos (la carpeta `storage/app/data_archive`) no entran en esta copia de seguridad. Copie la carpeta entera por separado. Si se guardan en "Donde van las copias de seguridad (S3, ...)", es la carpeta `data_archive` de ese lugar.

## Pantalla
- En el menú de la izquierda, elija "Configuración de administración > Copia de seguridad".  
O bien abra la siguiente URL.  
http(s)://(URL de Exment)/backup  
Así se muestra la pantalla de copias de seguridad.
![Pantalla de copias de seguridad](../img/backup/backup1.png)

> ※La URL corresponde a la configuración estándar, sin "/admin" (sitios instalados de nuevo con la v7.2.1 o posterior). Si `ADMIN_ROUTE_PREFIX` del archivo `.env` tiene un valor (en los sitios instalados con una versión anterior es "admin"), añada ese valor después de la URL del sitio (ejemplo: `http(s)://(URL de Exment)/admin/backup`). Para más detalles, vea [Cambiar o quitar el "admin" de la URL](/es/additional_prefix).

## Copia de seguridad
Hay 2 formas de hacer la copia de seguridad: "manual" y "automática".

### Hacer una copia de seguridad manual
Estos son los pasos para hacer una copia de seguridad a mano cuando quiera.

- Haga clic en el botón [Copia de seguridad], arriba a la derecha de la página.  
![Pantalla de copias de seguridad](../img/backup/backup2.png)  

- Se muestra un cuadro de diálogo de confirmación. Haga clic en [Confirmar] y espere.  
**※La copia de seguridad tarda mucho. Espere sin hacer nada.**
![Pantalla de copias de seguridad](../img/backup/backup3.png)  

- Al terminar, se muestra un mensaje.  
En la lista de copias de seguridad aparece un archivo cuya fecha de creación es la del momento en que se ejecutó.
![Pantalla de copias de seguridad](../img/backup/backup4.png)  
![Pantalla de copias de seguridad](../img/backup/backup5.png)  

- El archivo de copia de seguridad creado se puede descargar.  
Haga clic en el enlace [Descargar] de la fila de la copia de seguridad.  
![Pantalla de copias de seguridad](../img/backup/backup6.png)  

- El nombre del archivo de la copia de seguridad creada se puede cambiar.  
Haga clic en el enlace [Editar nombre de archivo] de la fila de la copia de seguridad.  
※No se pueden poner nombres con katakana de ancho medio ni con símbolos.
![Pantalla de copias de seguridad](../img/backup/backup9.png)  
- Después de escribir el nombre del archivo, haga clic en el botón [Enviar].
![Pantalla de copias de seguridad](../img/backup/backup10.png)  

- Al terminar, se muestra un mensaje y cambia el nombre del archivo en la lista de copias de seguridad.
![Pantalla de copias de seguridad](../img/backup/backup11.png)  

![Pantalla de copias de seguridad](../img/backup/backup12.png)  

### Hacer copias de seguridad automáticas
Se pueden hacer copias de seguridad automáticas a una hora fija.  
Si hace copias de seguridad de forma periódica, puede recuperar los datos también cuando, por ejemplo, se actualizan con un error grande.  
**※Antes hay que hacer la configuración de la [programación de tareas](/es/additional_task_schedule).**

Como ejemplo, se explica cómo configurar una copia de seguridad "a las 3 de la noche", "cada día", guardando "7 generaciones de copias de seguridad".  

- En "Configuración de copias de seguridad", ponga "Copia de seguridad automática" en "YES".
![Pantalla de copias de seguridad](../img/backup/backup7.png)  

- Cambie los ajustes de las opciones.
![Pantalla de copias de seguridad](../img/backup/backup8.png)  

- Después, haga clic en el botón [Guardar], en la parte de abajo de la página.  

<h3 id="backup_command"><a href="#/es/backup?id=backup_command" data-id="backup_command" class="anchor"><span>(Para usuarios avanzados) Copia de seguridad con comandos</span></a></h3>

La copia de seguridad también se puede hacer con un comando. Ejecute el siguiente comando en el directorio raíz del proyecto.

~~~
php artisan exment:backup
~~~

- Si no indica "--target=", se hace la copia de seguridad de todo (base de datos, archivos de plugins, archivos adjuntos, archivos de registro y archivos de configuración).
- Para limitar lo que se guarda, indique en "--target=" las siguientes claves separadas por comas.
    - database: Base de datos
    - plugin: Archivos de plugins
    - attachment: Archivos adjuntos
    - log: Archivos de registro
    - config: Archivos de configuración

~~~
# Ejemplo: hacer la copia de seguridad solo de la base de datos y de los archivos adjuntos
php artisan exment:backup --target=database,attachment
~~~


<a id="check-backup-db"></a>

<h3 id="check_backup_db"><a href="#/es/backup?id=check_backup_db" data-id="check_backup_db" class="anchor"><span>Comprobar que una copia de seguridad contiene la base de datos</span></a></h3>

En las versiones hasta 6.2.19, en 7.0 y 7.1, y hasta 7.2.8, con algunas combinaciones del cliente mysqldump y el servidor de base de datos, una copia de seguridad podía guardarse sin la base de datos aunque se mostraba como correcta (los archivos `.sql` tienen 0 bytes). Por ejemplo: las herramientas cliente de MariaDB desde 11.4 con un servidor MySQL 8 que usa su certificado autofirmado, o con un servidor MariaDB sin TLS. Lo mismo ocurre siempre que mysqldump falla. **Al restaurar una copia así, en 6.2, 7.0, 7.1 y hasta 7.2.8 quedan vacías tablas como las de los usuarios y la configuración, sin ningún error.**

- Abra el zip de la copia y mire el tamaño de los archivos `.sql` del primer nivel. **Si alguno tiene 0 bytes o menos de 1 KB (solo la cabecera), la base de datos no está completa en esa copia. No la restaure.**
- Abra también `table_definition.sql` con un editor de texto y compruebe que la última línea empieza por `-- Dump completed`. Si no, el volcado se detuvo a mitad: no restaure esa copia.
- Actualice a 6.2.20 o superior en 6.2, o a 7.2.9 o superior en 7.2, haga una nueva copia y compruébela de la misma manera. En 7.0 y 7.1, compruebe cada copia que haga.
- Desde v7.2.9, la copia falla con el motivo y una pista cuando mysqldump falla o escribe un archivo vacío. La restauración comprueba todos los archivos y la conexión antes de cambiar la base de datos y, si una comprobación falla, se detiene con un mensaje que dice que no se restauró nada y que la base de datos no cambió. Una copia automática fallida se registra en el log. Restaurar un zip de copia vacío (0 bytes) se detiene de la misma manera (antes decía que todo era correcto pero no restauraba nada). Sin embargo, un archivo que no tiene 0 bytes pero está cortado no siempre se rechaza, tampoco desde v7.2.9. Compruebe las copias hechas con versiones anteriores como se indica arriba antes de restaurarlas.
- También desde la 6.2.24, la 7.0.10 y la 7.1.7, la restauración se detiene antes de cambiar la base de datos si un archivo `.sql` está vacío o si detecta que un `.sql` con los datos de las tablas está cortado. Puede no detectar que `table_definition.sql` está cortado: mire su última línea como se indica arriba.
- En las copias automáticas, en las versiones hasta 6.2.19, en 7.0 y 7.1, y hasta 7.2.8, una ejecución fallida también cuenta entre las copias que se conservan. Si fallan varias seguidas, se borran las copias correctas, empezando por las más antiguas. Compruebe de vez en cuando también los zip de las copias automáticas.
- Compruebe que hay espacio libre donde se guardan las copias y compare el tamaño del zip con el del día anterior. Si de repente es menor, mire su contenido.
- Desde 6.2.21, 7.2.10 y 7.3.0, las vistas de la base de datos no están en la copia. Las vistas de Exment se crean de nuevo al restaurar. Si ha creado vistas propias, guarde aparte una copia de ellas.

<a id="backup-db-rights"></a>

#### Permisos que necesita el usuario de la base de datos para la copia
Un usuario creado con `GRANT ALL PRIVILEGES`, como en los pasos de [Servidor](/es/server), tiene suficientes permisos. Si los limita, además de `SELECT` hace falta `LOCK TABLES`; las versiones hasta 6.2.20, 7.0.9, 7.1.6 y 7.2.9 también vuelcan las vistas y necesitan además `SHOW VIEW`. Sin ellos, `mysqldump` falla.

Como administrador de la base de datos, concédalos así. Cambie los nombres de la base de datos, del usuario y del host (después de `@`: `localhost`, `%`, etc.) por los que usa su sitio. `SELECT CURRENT_USER();`, ejecutado con el usuario del sitio, muestra el usuario y el host. `Can't find any matching row in the user table` o `You are not allowed to create a user with GRANT` significa que ese nombre no es correcto.

~~~sql
GRANT SELECT, LOCK TABLES, SHOW VIEW ON exment_database.* TO 'exment_user'@'localhost';
~~~

<a id="mysqldump-mysql"></a>

#### Si usa mysqldump por su cuenta (servidor MySQL)
Si se usa el `mysqldump` de MariaDB con un servidor MySQL, el volcado termina sin error, pero **no se puede cargar en MySQL**: cuando hay una columna con índice de búsqueda, la carga se detiene con `ERROR 3105`.

- Para un servidor MySQL, use el **`mysqldump` de MySQL** o la **copia de seguridad de Exment** (`php artisan exment:backup`). Una copia hecha con Exment v7.2.9 o posterior se puede restaurar con cualquiera de los dos clientes.
- Si `mysqldump --version` muestra «MariaDB», es el de MariaDB. En algunos sistemas, como Debian, el `mysqldump` que se instala es el de MariaDB.
- El `mysqldump` de la imagen PHP de docker-exment también es el de MariaDB. Haga el volcado de un servidor MySQL con el `mysqldump` del contenedor de MySQL.
- No afecta a los sitios cuyo servidor de base de datos es MariaDB.

Un volcado que ya tiene se reconoce por sus dos primeras líneas: si en la primera o la segunda pone «MariaDB dump», es de MariaDB; si la primera es «-- MySQL dump …», es de MySQL. Compruebe también que la última línea sea «-- Dump completed on …».

~~~
head -2 exment.sql
~~~

En un sitio que usa MySQL con docker-exment, haga el volcado así en la carpeta de docker-exment. Ejecútelo en una terminal de Linux (en Windows: dentro de WSL).

~~~
# hacer el volcado
docker compose -f docker-compose.mysql.yml exec -T mysql sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysqldump -uroot --single-transaction --routines --triggers --hex-blob --default-character-set=utf8mb4 "$MYSQL_DATABASE"' > exment.sql

# restaurarlo (los datos actuales se sobrescriben y se pierden)
docker compose -f docker-compose.mysql.yml exec -T mysql sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysql -uroot --default-character-set=utf8mb4 "$MYSQL_DATABASE"' < exment.sql
~~~

Las tablas añadidas después del volcado se quedan al restaurarlo.

<a id="mysqldump-mariadb"></a>

#### Si usa mysqldump por su cuenta (servidor MariaDB)
Al cargar en un servidor MariaDB el volcado de una tabla con muchas filas, el uso de CPU de la base de datos puede seguir alto incluso después de terminar la carga. En MariaDB 10.6, la base de datos también puede agotar la memoria y detenerse. Ocurre con tablas que tienen una columna con índice de búsqueda. Es un comportamiento de MariaDB, no un error de Exment.

- **Añada `--skip-add-locks`** al hacer el volcado. En nuestras pruebas con MariaDB 10.6, 10.11 y 11.4 no ocurrió con esta opción.
- Si no existe `mysqldump`, use `mariadb-dump`. Las opciones son las mismas.
- No ocurrió con la copia de seguridad y la restauración de Exment (comprobado en MariaDB 10.6 y 10.11).
- Para un servidor MySQL no hace falta esta opción.

~~~
mysqldump -h (servidor) -u root -p --single-transaction --routines --triggers --hex-blob --default-character-set=utf8mb4 --skip-add-locks --result-file=exment.sql exment_database
~~~

Si ya tiene un volcado, omita al cargarlo las líneas que bloquean las tablas. Ejecute esto en una terminal de Linux. El archivo no cambia y los datos cargados son los mismos (comprobado en MariaDB 10.6, 10.11 y 11.4).

~~~
# restaurarlo (los datos actuales se sobrescriben y se pierden)
sed -e '/^LOCK TABLES `.*` WRITE;$/d' -e '/^UNLOCK TABLES;$/d' exment.sql | mariadb -h (servidor) -u root -p --default-character-set=utf8mb4 exment_database
~~~

<a id="mariadb-dump-memory"></a>

**En MariaDB 10.11.17 a 10.11.19 y 11.4.11 a 11.4.13, al cargar un volcado la memoria de la base de datos puede crecer sin parar hasta que la base de datos se detiene.** Sigue creciendo incluso después de terminar la carga.

- Recomendamos **10.11.20 o posterior para 10.11, y 11.4.14 o posterior para 11.4**. En nuestras pruebas con 10.11.20 y 11.4.14 no ocurrió.
- Si tiene que cargar un volcado en una de las versiones anteriores, vuelva a hacer el volcado con `--skip-add-locks` y `--skip-disable-keys`. En nuestra prueba con 11.4.12 no ocurrió (ejecútelo en una terminal de Linux).

~~~
mariadb-dump --single-transaction --skip-add-locks --skip-disable-keys (nombre de la base de datos) > exment.sql
~~~

- Si ya ha ocurrido, al reiniciar la base de datos se detuvo el crecimiento (comprobado en 11.4.12). Haga una de las dos cosas anteriores antes de volver a cargar el mismo volcado.
- No ocurrió con la restauración mediante `php artisan exment:restore` (comprobado en 11.4.12).

#### Opciones para mysqldump y mysql
Si la configuración TLS del cliente y del servidor no coincide, puede añadir opciones en `.env` (desde v7.2.9).

~~~
# opciones que se añaden a mysqldump (copia de seguridad)
EXMENT_DB_DUMP_OPTIONS=--skip-ssl-verify-server-cert
# opciones que se añaden a mysql (restauración y la comprobación de la conexión antes)
EXMENT_DB_RESTORE_OPTIONS=--skip-ssl-verify-server-cert
~~~

- Cliente MariaDB: `--skip-ssl-verify-server-cert` (o `skip-ssl-verify-server-cert` en `[client]` de my.cnf)
- Cliente MySQL: `--ssl-mode=DISABLED`, o `--ssl-mode=VERIFY_CA --ssl-ca=...` con el archivo de la CA
- Después, ejecute `php artisan config:cache` ([Aplicar el cambio](/es/config?id=Aplicar-el-cambio)).

#### MySQL 8 con local_infile en OFF
En MySQL 8, `local_infile` está en OFF de forma predeterminada. Ahí, una restauración con v7.2.8 o anterior podía vaciar tablas a mitad del proceso: `LOAD DATA LOCAL INFILE` fallaba después de reemplazar las tablas. **En un servidor así, no restaure con v7.2.8 o anterior; actualice primero a v7.2.9.**

Desde la 6.2.24, la 7.0.10, la 7.1.7 y la 7.2.9, la restauración lo comprueba antes de cambiar la base de datos y, si falla, se detiene con una pista. Antes de restaurar, active `local_infile` en el servidor MySQL (escríbalo en el my.cnf del servidor como abajo y reinicie, o ejecute `SET GLOBAL local_infile=1;`).

~~~
[mysqld]
local_infile=1
~~~

- Exment (PHP) envía `LOAD DATA LOCAL INFILE` a la base de datos, para los datos de las tablas personalizadas. Se necesita `local_infile=ON` en el servidor de la base de datos y la opción `PDO::MYSQL_ATTR_LOCAL_INFILE` de la conexión de PHP. Exment activa la parte de PHP, así que ahí no hay que configurar nada. El comando mysql (para las definiciones de las tablas) no necesita `--local-infile`.

#### Si usa docker-exment
En la imagen PHP de docker-exment, `mysql` y `mysqldump` son el cliente de MariaDB. El docker-exment más reciente incluye en la imagen un archivo de configuración para que este cliente se conecte a MySQL y MariaDB del stack. Obtenga el docker-exment más reciente (`git pull`) y vuelva a construir la imagen PHP (por ejemplo `docker compose build php` y luego `docker compose up -d`). Consulte el [README de docker-exment](https://github.com/exceedone/docker-exment#the-mysql-and-mysqldump-clients-in-the-php-container).

## Restaurar
Hay 2 formas de restaurar (recuperar) los datos: "Elegir en la lista de copias de seguridad" y "Subir".  

<span class="red bold">Al restaurar, los datos actuales se reemplazan por los datos del momento de la copia de seguridad. Los datos introducidos o cambiados después de esa copia se pierden.</span>

Antes de restaurar, haga lo siguiente.

1. **Haga una copia de seguridad del estado actual.** Si algo sale mal, puede restaurar esta copia para volver al estado actual.  
En v7.3.0 o posterior, deje en YES la opción "Hacer una copia de los datos actuales (recomendado)" de la pantalla de restauración: antes de restaurar se hace una copia automáticamente (el nombre del archivo es "beforerestore" más la fecha y la hora). En versiones anteriores, haga primero una [copia de seguridad manual](/es/backup?id=Hacer-una-copia-de-seguridad-manual).
2. **Compruebe el nombre y la fecha del archivo que va a restaurar.**

### Atención al restaurar
- Si la versión de Exment con la que se hizo la copia de seguridad es distinta de la versión de Exment instalada ahora, después de restaurar hay que actualizar la base de datos.  
Ejemplo: 
    - Versión en el momento de la copia de seguridad: v1.1.6 
    - Versión actual: v1.2.0  
    →Hay que actualizar la base de datos  
    
En ese caso, después de restaurar, ejecute el siguiente comando.  

~~~
php artisan exment:update
~~~

- **Notificaciones en espera (sitio con un worker de cola):** antes de volver atrás, detenga el worker y vacíe la tabla `jobs`. Mire antes si quedan en ella notificaciones que deban enviarse. Si se quedan, el worker las ejecuta después de volver atrás y se envían los correos que esperaban.

    ~~~sql
    -- MySQL / MariaDB
    SELECT id, queue, FROM_UNIXTIME(created_at), LEFT(payload, 3000) FROM jobs;
    DELETE FROM jobs;
    ~~~

    `DELETE FROM jobs;` borra no solo las notificaciones, sino también las demás tareas en espera (una copia de seguridad, las actualizaciones del índice de búsqueda, etc.).

    La copia de seguridad también puede contener notificaciones que esperaban en ese momento: vuelva a mirar después de volver atrás, antes de iniciar el worker.

- Después de restaurar, la sesión se cierra automáticamente. Inicie sesión con el ID y la contraseña de un usuario que estaba en la copia de seguridad.  
- Después de restaurar, compruebe si el número de registros de las tablas principales y de los usuarios coincide con el del momento de la copia. Si el archivo de datos (`.tsv`) de una tabla creada en la pantalla o de los usuarios está cortado, pueden faltar registros y algunos usuarios pueden no poder iniciar sesión, aunque la restauración diga que ha terminado bien.

- Desde la v4.1.0, mientras se hace la restauración, el sistema está en modo de mantenimiento.  
Al terminar la restauración, el modo de mantenimiento se quita automáticamente. Si por algún motivo el modo de mantenimiento no se quita, quítelo con los pasos de [Quitar el modo de mantenimiento](/es/troubleshooting).


### Elegir en la lista de copias de seguridad
Es la forma de recuperar los datos eligiendo el archivo que se restaura en la lista de las copias de seguridad hechas antes.  

- En la lista de copias de seguridad, compruebe el nombre y la fecha del archivo que va a restaurar y haga clic en [Restaurar] en su fila.  
![Pantalla de copias de seguridad](../img/backup/restore1.png)  

- Se muestra una pantalla de confirmación. Asegúrese de que los datos actuales se pueden reemplazar y siga las indicaciones de la pantalla.  
En v7.3.0 o posterior se muestran "Qué se reemplaza" y "Hacer una copia de los datos actuales (recomendado)". Compruebe el contenido, escriba `restore me` en "Palabra clave" y envíe.
- Cuando empiece la restauración, espere.  
**※La restauración tarda mucho. Espere sin hacer nada.**
![Pantalla de copias de seguridad](../img/backup/restore2.png)  

- Si se muestra el mensaje de finalización, el entorno ha vuelto al momento de la copia de seguridad.  
Se pasa automáticamente a la página de inicio de sesión.  
![Pantalla de copias de seguridad](../img/backup/restore3.png)  

### Subir
Es la forma de recuperar los datos subiendo a Exment una copia de seguridad guardada en su equipo (local).  
**※Si el archivo que se sube es demasiado grande, puede que no termine bien.** En ese caso, vea [Si el archivo es demasiado grande para subirlo](/es/backup?id=Si-el-archivo-es-demasiado-grande-para-subirlo), más abajo.  

- Haga clic en el botón [Restaurar], arriba a la derecha de la página.  
![Pantalla de copias de seguridad](../img/backup/restore4.png)  

- Se muestra el cuadro de diálogo de subida de archivos. Elija el archivo de copia de seguridad descargado en su equipo. Compruebe el nombre y la fecha del archivo y haga clic en "Enviar".  
En v7.3.0 o posterior, antes de hacer clic en "Enviar", compruebe que "Hacer una copia de los datos actuales (recomendado)" está en YES y escriba `restore me` en "Palabra clave".  
![Pantalla de copias de seguridad](../img/backup/restore5.png)  

- Después de hacer clic en el botón "Enviar", espere.  
**※La restauración tarda mucho. Espere sin hacer nada.**

- Si se muestra el mensaje de finalización, el entorno ha vuelto al momento de la copia de seguridad.
![Pantalla de copias de seguridad](../img/backup/restore6.png)  



### Si el archivo es demasiado grande para subirlo
Al restaurar con "Subir", si el archivo de copia de seguridad es demasiado grande, la restauración puede fallar.  
En ese caso, haga la restauración con uno de los dos procedimientos siguientes.  


#### (1) Cambiar el límite de subida

- Cambie el tamaño máximo de subida con los pasos de [Cambio de los valores de configuración de PHP](/es/additional_php_ini).

#### (2) Colocar el archivo de copia de seguridad directamente en el servidor

- Coloque el archivo de copia de seguridad descargado en la siguiente ruta del servidor.  

~~~
(directorio raíz del proyecto)/storage/app/backup/list
~~~

- Vuelva a cargar la pantalla de copias de seguridad.  

- En la lista de copias de seguridad aparece el archivo de copia de seguridad que ha colocado. Haga la restauración con los pasos de "Elegir en la lista de copias de seguridad", explicados arriba.


### Si aparece un error en la pantalla de copias de seguridad o en los comandos
En la pantalla de copias de seguridad o en los comandos puede aparecer un mensaje como el siguiente.

![Pantalla de copias de seguridad](../img/backup/backup_error.png)  

Cuando sale este error, puede que el servidor no tenga la configuración necesaria para la copia de seguridad y la restauración.  
Consulte [Solución de problemas](/es/troubleshooting) y cambie la configuración del servidor.


### Si quiere inicializar los datos personalizados, etc. después de restaurar
Después de restaurar, puede limpiar los datos personalizados, etc. de Exment que estaban guardados y crear los datos desde cero.  
Para más detalles, vea [Limpieza de los datos personalizados](/es/refresh_data).


### Si usa SQL Server
Si usa SQLServer, ahora Exment no admite la copia de seguridad ni la restauración desde la pantalla. Hay que hacer el trabajo a mano.  
Para más detalles, vea [Copia de seguridad y restauración (SQL Server)](/es/backup_sqlserver).

<a id="restore-emoji-62"></a>

### Antes de restaurar en 6.2 (emojis y caracteres como 𠮷)
Hasta la 6.2.23, si los datos de las tablas personalizadas tienen emojis o caracteres como 𠮷, la restauración puede no devolverlos bien. En MySQL 8 se detiene con el error 1300 y las tablas personalizadas quedan vacías. En MariaDB estos caracteres pueden convertirse en «????» sin ningún error. Los datos de las tablas personalizadas en la propia copia son correctos. En la 7.0 o posterior no ocurre.

Corregido en la 6.2.24: con la 6.2.24 no hace falta la línea siguiente.

Si restaura en la 6.2.23 o anterior, ejecute una vez esta línea en la carpeta de Exment antes de restaurar.

Linux, Mac

~~~
sed -i.bak "s/CHARACTER SET 'UTF8'/CHARACTER SET 'utf8mb4'/" vendor/exceedone/exment/src/Database/MySqlConnection.php
~~~

Windows (en el **Símbolo del sistema**; no funciona en PowerShell)

~~~
php -r "$f='vendor/exceedone/exment/src/Database/MySqlConnection.php';$q=chr(39);file_put_contents($f,str_replace('CHARACTER SET '.$q.'UTF8'.$q,'CHARACTER SET '.$q.'utf8mb4'.$q,file_get_contents($f)));"
~~~

- Si la restauración se detuvo con el error 1300 y las tablas personalizadas quedaron vacías, la copia (zip) sigue ahí. Ejecute la línea de arriba y restaure de nuevo el mismo zip: los datos de las tablas personalizadas vuelven (comprobado con la 6.2 en MySQL 8.4).
- Los datos que ya se convirtieron en «????» no se recuperan. Si conserva el zip de la copia, ejecute la línea de arriba y restáurelo de nuevo. Los datos actuales se sustituyen por los de la copia.
- En las otras tablas (la configuración, etc.), estos caracteres pueden haberse perdido al crear la copia.



<h3 id="restore_command"><a href="#/es/backup?id=restore_command" data-id="restore_command" class="anchor"><span>(Para usuarios avanzados) Restauración con comandos</span></a></h3>

La restauración también se puede hacer con un comando.

- Coloque el archivo de copia de seguridad descargado en la siguiente ruta del servidor.  

~~~
(directorio raíz del proyecto)/storage/app/backup/list
~~~

- Ejecute el siguiente comando en el directorio raíz del proyecto.

~~~
php artisan exment:restore (nombre del archivo zip)
~~~

- Si omite el nombre del archivo zip, se muestra la lista de copias de seguridad. Elija el archivo que quiere restaurar.
- Antes de ejecutar se muestra un mensaje de confirmación. Para ejecutar sin mostrar el mensaje de confirmación, indique "--yes".

~~~
# Ejemplo: restaurar sin mostrar el mensaje de confirmación
php artisan exment:restore (nombre del archivo zip) --yes
~~~

<h3 id="change_backup_target"><a href="#/es/backup?id=change_backup_target" data-id="change_backup_target" class="anchor"><span>(Para usuarios avanzados) Cambiar el destino de las copias de seguridad</span></a></h3>

Normalmente, los archivos de copia de seguridad se guardan dentro del servidor web.  
También se pueden guardar en otro lugar. Si están en otro lugar, aunque el servidor web se averíe y no arranque, puede descargar de allí el archivo de copia de seguridad y recuperar Exment.

※Los pasos de configuración se han movido a [Cambiar el lugar de almacenamiento de archivos](/es/additional_file_saveplace).


### Puntos a tener en cuenta
- En algunos servidores no se puede cambiar el destino de las copias de seguridad.  
En especial, en los servidores de alquiler, **el proveedor puede limitar FTP y otros servicios con su configuración**. Téngalo en cuenta.