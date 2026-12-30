# Environment construction using Docker
These are the steps to run Exment with Docker (a system that runs applications in boxes called "containers").  
Note: for more detailed information, see [GitHub](https://github.com/exceedone/docker-exment).

The overall flow is as follows.

1. (Windows PCs only) Install WSL2 and Docker
2. Get the definition files
3. Build and set up the environment with the commands for your database
4. Do the initial settings of Exment in the browser

<figure class="dg" data-dg="docker_shape" role="group" aria-label="The finished setup with Docker">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Browser</b><small>PC or phone of each user</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-blue"><div class="dg-title"><i class="dg-i i-box"></i>A computer or server with Docker</div>
<div class="dg-node c-blue"><i class="dg-i i-globe"></i><div class="dg-t"><b>nginx</b><small>Receives the access</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-violet main"><i class="dg-i i-code"></i><div class="dg-t"><b>PHP and Exment</b><small>Builds the screens and does the work</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>Database</b><small>Choose one of three kinds</small></div></div>
</div>
</div>
<figcaption>On one machine, “containers” run, one for each job. The host name you enter in the initial setup is the name of the database container</figcaption>
</figure>

<!-- mv:server_docker -->
**Watch the video (77 seconds)**  
See the whole flow: from setting up Docker to your first login.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/server_docker_en.webp" width="1280" height="720" aria-label="Environment construction using Docker" style="max-width:100%;height:auto"><source src="/media/howto/server_docker_en.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="en" label="English" src="/docs/media/howto/server_docker_en.vtt?v=b1"></video>

<small>Voice: Kokoro (synthetic voice). Data and names on the screens are fictional.</small>
<!-- /mv:server_docker -->

## Special thanks!
The Docker image is made from the [docker repository by oreno4649](https://github.com/oreno4649/docker-exment). Thank you very much!

## Environment
The steps on this page were made with the following environment.  
- nginx 1.30
- PHP 8.3 (the default; set `EXMENT_DOCKER_PHP_VERSION=8.4` in `.env` for PHP 8.4)
- Debian 13 (trixie)
- MySQL 8.4 / MariaDB 10.11 / SQL Server 2022

## Important point

- Depending on your environment and versions, you may not be able to set up as written in these steps. Please understand.

- This page only describes the steps to run Exment with Docker.  
General IT knowledge such as SSH, creating a database and Docker commands is not written. Please understand.  

## Using a Windows PC (WSL2)
On Windows, install Docker in Ubuntu on WSL2 (a system that runs Linux inside Windows) and run Exment there. These steps are for development and testing.

### 1. Install WSL2 and Ubuntu
- Open PowerShell with "Run as administrator", run the following, and then restart the PC.

```
wsl --install -d Ubuntu
```

- After the restart, open "Ubuntu" from the Start menu and decide the Linux user name and password.
- Run `wsl -l -v` in PowerShell and check that the "VERSION" of Ubuntu is "2".

> If you get an error that virtualization is disabled, check that the virtualization setting (Intel VT-x, AMD-V) of the BIOS (UEFI) is enabled.

### 2. Install Docker in Ubuntu
- Run the following on the Ubuntu screen.

```bash
sudo apt-get update
sudo apt-get install -y docker.io docker-compose-v2 git make
sudo usermod -aG docker $USER
```

- Run `wsl --shutdown` in PowerShell, then open Ubuntu again.
- Run `docker run --rm hello-world`. If "Hello from Docker!" is shown, it is done.

> If Docker does not start, write the following in `/etc/wsl.conf`, run `wsl --shutdown`, open Ubuntu again, and then run `sudo systemctl enable --now docker`.
> ```
> [boot]
> systemd=true
> ```

> Docker Desktop for Windows also works. Docker Desktop is paid for use in companies above a certain size (check the terms of use of Docker, Inc.).

### 3. Run Exment
- Put the files inside Ubuntu (example: `~/exment`) and run the "Installation steps using Docker" below on the Ubuntu screen. If you put them on the C drive (`/mnt/c/...`), it runs very slowly.
- Open http://localhost in the browser on Windows.

### Notes
- WSL2 stops by itself when it is not used for a while, and the Docker containers stop too. When you use it, open Ubuntu and run `make mysql-up` (according to your database).
- If other software uses port 80 on Windows, change `EXMENT_DOCKER_HTTP_PORTS` in the `.env` of docker-exment to `8080` or the like. Then open it at http://localhost:8080.

## Installation steps using Docker

> Note: here we describe the steps for the most basic configuration, "web server" and "MySQL".  
Finer settings are also possible, such as "add a redundant configuration and a load balancer" and "add https".  
For details, see the Readme of [docker-exment](https://github.com/exceedone/docker-exment).


### Get definition file
- Get [docker-exment](https://github.com/exceedone/docker-exment), and get [exment-boilerplate](https://github.com/exceedone/exment-boilerplate) inside it. Keep the folder name "exment-boilerplate".

```bash
git clone https://github.com/exceedone/docker-exment.git
cd docker-exment
git clone https://github.com/exceedone/exment-boilerplate.git
```

- If you do not use git, download both as zip files and unzip them, rename the folder of exment-boilerplate to "exment-boilerplate" (it is "exment-boilerplate-master" after unzipping), and put it in the docker-exment folder.
- Run the commands below in the docker-exment folder. Run the ones for your database.

### Create and start the containers
Run the commands of the row of your database in the order "1. Create", "2. Start". Run the second one after the first one has finished.

| Database | 1. Create | 2. Start |
| ---- | ---- | ---- |
| MySQL | `make mysql-init` | `make mysql-up` |
| MariaDB | `make mariadb-init` | `make mariadb-up` |
| SQL Server | `make sqlsrv-init` | `make sqlsrv-up` |

Example for MySQL:

```bash
make mysql-init
make mysql-up
```

- Creating takes about 5 to 10 minutes the first time (it depends on your connection). It is done when "Encryption keys generated successfully." is shown at the end.
- Right after creating, the containers are already running, so the start command shows "Running".
- Check that they have started. It is OK if the "STATUS" of the containers whose names start with `docker-exment` is "Up …".

```bash
docker ps
```

- **When the PC or the server restarts, Exment does not start by itself.** Run the command of "2. Start" (for example `make mysql-up`) in the docker-exment folder. The data stays.

### Installing Exment
- Open the following URL and install Exment. (Note: if you changed the port of the web server, open it with that port)  
http://localhost


- The database information is as follows. (Note: the port is the port number inside the container. Even if you changed the port in env, it stays 3306)

| Item | Setting value |
| ---- | ---- |
| Database Type | MySQL |
| Host Name | mysql |
| Port | 3306 |
| Database | exment_database |
| User Name | exment_user |
| Password | secret |

The host name is `mysql` (the name of the database container), not `127.0.0.1` or `localhost`.

- To edit `exment-boilerplate/.env` you need `sudo` (for example `sudo vi exment-boilerplate/.env`), because the create command changes the owner of the files.
- Mail does not arrive with the first settings. Set it by following the [Email sending settings](/mailsend_setting) page.
- cron (the mechanism that runs jobs at set times) does not run in this Docker environment. To use notifications and automatic backups, prepare cron separately ([Task schedule](/additional_task_schedule)).


## Steps to connect to the server
- Show the list of containers with the following command.

```
docker ps
# Example result
123412341234        docker-exment-php   "docker-php-entrypoi…"   8 minutes ago       Up 8 minutes        9000/tcp                             docker-exment-php-1
```

- In the result, copy the value of "CONTAINER ID" of the image "docker-exment-php". In the example above, it is "123412341234".  

- Run the following command.

```
docker exec -it (CONTAINER ID) /bin/bash
#Example
docker exec -it 123412341234 /bin/bash
```

- Now you can connect to the web server where Exment is running.


## When it does not work

| What you see | What to check |
| ---- | ---- |
| "permission denied" is shown and the docker commands do not run | Whether you logged out of Ubuntu (Linux) and opened it again after `sudo usermod -aG docker $USER` |
| "Cannot connect to the Docker daemon" is shown | Whether Docker is running. Run `sudo systemctl start docker` |
| "failed to bind host port 0.0.0.0:80/tcp" is shown | Other software uses port 80. Write `EXMENT_DOCKER_HTTP_PORTS=8080` in the `.env` of docker-exment, start again, and open http://localhost:8080 |
| It runs very slowly (Windows) | Whether the files are on the C drive (`/mnt/c/...`). Put them inside Ubuntu (`~/`) |
| It cannot connect to the database | Whether the host name is the name of the container, such as `mysql`, and the port is the number inside the container |


## others
We are still testing this Docker image and adding features to it.  
For GitHub, see [docker-exment](https://github.com/exceedone/docker-exment).
