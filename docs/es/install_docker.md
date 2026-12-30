# Creación del entorno con Docker
Estos son los pasos para hacer funcionar Exment con Docker (un mecanismo que ejecuta las aplicaciones en unos recipientes llamados «contenedores»).  
※Para información más detallada, vea [GitHub](https://github.com/exceedone/docker-exment).

El flujo general es el siguiente.

1. (Solo en un PC con Windows) Instalar WSL2 y Docker
2. Obtener los archivos de definición
3. Crear y preparar el entorno con los comandos que corresponden a la base de datos
4. Hacer la configuración inicial de Exment en el navegador

<figure class="dg" data-dg="docker_shape" role="group" aria-label="Cómo queda con Docker">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Navegador</b><small>PC o móvil de cada usuario</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-blue"><div class="dg-title"><i class="dg-i i-box"></i>Un ordenador o servidor con Docker</div>
<div class="dg-node c-blue"><i class="dg-i i-globe"></i><div class="dg-t"><b>nginx</b><small>Recibe los accesos</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-violet main"><i class="dg-i i-code"></i><div class="dg-t"><b>PHP y Exment</b><small>Crea las pantallas y procesa los datos</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>Base de datos</b><small>Elija uno de tres tipos</small></div></div>
</div>
</div>
<figcaption>En una sola máquina funcionan «contenedores», uno por función. El nombre de host de la configuración inicial es el del contenedor de la base de datos</figcaption>
</figure>

<!-- mv:server_docker -->
**Ver en vídeo (77 segundos)**  
Todo el proceso, desde preparar Docker hasta el primer inicio de sesión.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/server_docker_en.webp" width="1280" height="720" aria-label="Creación del entorno con Docker" style="max-width:100%;height:auto"><source src="/media/howto/server_docker_x.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="es" label="Español" src="/docs/media/howto/server_docker_es.vtt?v=b1" default></video>

<small>Voz: inglés, Kokoro (voz sintética), con subtítulos en español. Los datos y nombres son ficticios.</small>
<!-- /mv:server_docker -->

## Special thanks!
La imagen de Docker se ha hecho a partir del [repositorio docker de oreno4649](https://github.com/oreno4649/docker-exment). ¡Muchas gracias!

## Entorno
Los pasos de esta página se han preparado con el entorno siguiente.  
- nginx 1.30
- PHP 8.3 (por defecto; para PHP 8.4, ponga `EXMENT_DOCKER_PHP_VERSION=8.4` en `.env`)
- Debian 13 (trixie)
- MySQL 8.4 / MariaDB 10.11 / SQL Server 2022

## Puntos de atención

- Según su entorno y sus versiones, puede que no se pueda configurar tal como dice este procedimiento. Le pedimos su comprensión.

- En esta página solo se escriben los pasos para que Exment funcione en Docker.  
No se escriben conocimientos generales de informática, como SSH, la creación de la base de datos o los comandos de Docker. Le pedimos su comprensión.  

## Uso en un PC con Windows (WSL2)
En Windows, Docker se instala y funciona dentro del Ubuntu de WSL2 (un mecanismo que ejecuta Linux dentro de Windows). Son pasos para desarrollo y pruebas.

### 1. Instalar WSL2 y Ubuntu
- Abra PowerShell con «Ejecutar como administrador», ejecute lo siguiente y reinicie el PC.

```
wsl --install -d Ubuntu
```

- Después de reiniciar, abra «Ubuntu» desde el menú Inicio y decida el nombre de usuario y la contraseña de Linux.
- Ejecute `wsl -l -v` en PowerShell y compruebe que la «VERSION» de Ubuntu es «2».

> Si aparece un error que dice que la virtualización está desactivada, compruebe que la virtualización (Intel VT-x, AMD-V) está activada en la BIOS (UEFI).

### 2. Instalar Docker dentro de Ubuntu
- En la pantalla de Ubuntu, ejecute lo siguiente.

```bash
sudo apt-get update
sudo apt-get install -y docker.io docker-compose-v2 git make
sudo usermod -aG docker $USER
```

- Ejecute `wsl --shutdown` en PowerShell y vuelva a abrir Ubuntu.
- Ejecute `docker run --rm hello-world`. Si aparece «Hello from Docker!», ha terminado.

> Si Docker no se inicia, escriba lo siguiente en `/etc/wsl.conf`, vuelva a abrir Ubuntu después de `wsl --shutdown` y ejecute `sudo systemctl enable --now docker`.
> ```
> [boot]
> systemd=true
> ```

> También funciona con Docker Desktop for Windows. Docker Desktop es de pago para las empresas a partir de cierto tamaño (compruebe las condiciones de uso de Docker).

### 3. Hacer funcionar Exment
- Coloque los archivos dentro de Ubuntu (ejemplo: `~/exment`) y ejecute en la pantalla de Ubuntu los «Pasos de instalación con Docker» de abajo. Si los coloca en la unidad C (`/mnt/c/...`), funciona muy despacio.
- Abra http://localhost en el navegador de Windows.

### Atención
- Si WSL2 no se usa durante un rato, se detiene solo, y los contenedores de Docker también se detienen. Cuando vaya a usarlo, abra Ubuntu y ejecute `make mysql-up` (según la base de datos que use).
- Si otro programa usa el puerto 80 de Windows, cambie `EXMENT_DOCKER_HTTP_PORTS` en el `.env` de docker-exment a `8080` u otro valor. En ese caso se abre con http://localhost:8080 .

## Pasos de instalación con Docker

> ※Aquí se escriben los pasos para la estructura más básica: «servidor web» y «MySQL».  
También se pueden indicar más detalles, como «añadir redundancia y un balanceador de carga» o «añadir https».  
Para más detalles, vea el Readme de [docker-exment](https://github.com/exceedone/docker-exment).


### Obtener los archivos de definición
- Obtenga [docker-exment](https://github.com/exceedone/docker-exment) y, dentro de él, obtenga [exment-boilerplate](https://github.com/exceedone/exment-boilerplate). Deje el nombre de la carpeta como «exment-boilerplate».

```bash
git clone https://github.com/exceedone/docker-exment.git
cd docker-exment
git clone https://github.com/exceedone/exment-boilerplate.git
```

- Si no usa git, descargue los dos en zip y descomprímalos, cambie el nombre de la carpeta de exment-boilerplate a «exment-boilerplate» (al descomprimir se llama «exment-boilerplate-master») y colóquela dentro de la carpeta de docker-exment.
- Los comandos de abajo se ejecutan en la carpeta de docker-exment. Ejecute los de la base de datos que use.

### Crear e iniciar los contenedores
Ejecute los comandos de la fila de su base de datos en el orden «1. Crear», «2. Iniciar». Ejecute el segundo cuando haya terminado el primero.

| Base de datos | 1. Crear | 2. Iniciar |
| ---- | ---- | ---- |
| MySQL | `make mysql-init` | `make mysql-up` |
| MariaDB | `make mariadb-init` | `make mariadb-up` |
| SQL Server | `make sqlsrv-init` | `make sqlsrv-up` |

Ejemplo para MySQL:

```bash
make mysql-init
make mysql-up
```

- La primera vez, la creación tarda unos 5 a 10 minutos (depende de la conexión). Está terminada cuando al final aparece «Encryption keys generated successfully.».
- Justo después de crearlos, los contenedores ya están en marcha, así que el comando de inicio muestra «Running».
- Compruebe que se han iniciado. Está bien si el «STATUS» de los contenedores cuyo nombre empieza por `docker-exment` es «Up …».

```bash
docker ps
```

- **Cuando se reinicia el PC o el servidor, Exment no se inicia solo.** Ejecute el comando de «2. Iniciar» (por ejemplo `make mysql-up`) en la carpeta docker-exment. Los datos se conservan.

### Instalación de Exment
- Abra la URL siguiente e instale Exment. (※Si ha cambiado el puerto del servidor web, ábrala con ese puerto)  
http://localhost


- La información de la base de datos es la siguiente. (※Como puerto se usa el número de puerto de dentro del contenedor. Aunque haya cambiado el puerto en env, sigue siendo 3306)

| Campo | Valor |
| ---- | ---- |
| Tipo de base de datos | MySQL |
| Nombre de host | mysql |
| Puerto | 3306 |
| Base de datos | exment_database |
| Nombre de usuario | exment_user |
| Contraseña | secret |

El nombre de host es `mysql` (el nombre del contenedor de la base de datos), no `127.0.0.1` ni `localhost`.

- Para editar `exment-boilerplate/.env` hace falta `sudo` (por ejemplo `sudo vi exment-boilerplate/.env`), porque el comando de creación cambia el propietario de los archivos.
- Con la configuración inicial, los correos no llegan. Configúrelo siguiendo la página [Configuración del envío de correo](/es/mailsend_setting).
- En este entorno de Docker no funciona cron (el mecanismo que ejecuta tareas a horas fijas). Si usa las notificaciones y las copias de seguridad automáticas, prepare cron por separado ([Programación de tareas](/es/additional_task_schedule)).


## Pasos para conectarse al servidor
- Muestre la lista de contenedores con el comando siguiente.

```
docker ps
# Ejemplo de resultado
123412341234        docker-exment-php   "docker-php-entrypoi…"   8 minutes ago       Up 8 minutes        9000/tcp                             docker-exment-php-1
```

- En el resultado, copie el valor de «CONTAINER ID» de la imagen que dice «docker-exment-php». En el ejemplo de arriba es «123412341234».  

- Ejecute el comando siguiente.

```
docker exec -it (CONTAINER ID) /bin/bash
#Ejemplo
docker exec -it 123412341234 /bin/bash
```

- Con esto puede conectarse al servidor web donde funciona Exment.


## Cuando no funciona

| Qué se ve | Qué comprobar |
| ---- | ---- |
| Aparece «permission denied» y los comandos de docker no funcionan | Si cerró la sesión de Ubuntu (Linux) y lo volvió a abrir después de `sudo usermod -aG docker $USER` |
| Aparece «Cannot connect to the Docker daemon» | Si Docker está en marcha. Ejecute `sudo systemctl start docker` |
| Aparece «failed to bind host port 0.0.0.0:80/tcp» | Otro programa usa el puerto 80. Escriba `EXMENT_DOCKER_HTTP_PORTS=8080` en el `.env` de docker-exment, inicie otra vez y abra http://localhost:8080 |
| Funciona muy lento (Windows) | Si los archivos están en la unidad C (`/mnt/c/...`). Colóquelos dentro de Ubuntu (`~/`) |
| No se puede conectar con la base de datos | Si el nombre de host es el nombre del contenedor, por ejemplo `mysql`, y si el puerto es el número de dentro del contenedor |


## Otros
En esta imagen de Docker seguimos haciendo pruebas y añadiendo funciones.  
Para GitHub, vea [docker-exment](https://github.com/exceedone/docker-exment).
