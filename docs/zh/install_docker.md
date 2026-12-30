# 用 Docker 搭建环境
这是用 Docker（让应用在叫做“容器”的盒子里运行的机制）运行 Exment 的步骤。  
※更详细的信息请看 [GitHub](https://github.com/exceedone/docker-exment)。

大致流程如下。

1. （只限 Windows 电脑）安装 WSL2 和 Docker
2. 获取定义文件
3. 用与数据库对应的命令，搭建并设置环境
4. 用浏览器进行 Exment 的初始设置

<figure class="dg" data-dg="docker_shape" role="group" aria-label="用 Docker 运行时的完成结构">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>浏览器</b><small>使用者的电脑、手机</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-blue"><div class="dg-title"><i class="dg-i i-box"></i>装有 Docker 的电脑或服务器</div>
<div class="dg-node c-blue"><i class="dg-i i-globe"></i><div class="dg-t"><b>nginx</b><small>接收访问</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-violet main"><i class="dg-i i-code"></i><div class="dg-t"><b>PHP 和 Exment</b><small>生成画面并进行处理</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>数据库</b><small>从 3 种中选 1 种</small></div></div>
</div>
</div>
<figcaption>一台机器里运行着按作用划分的“容器”。初始设置中填写的主机名，就是数据库容器的名称</figcaption>
</figure>

<!-- mv:server_docker -->
**观看视频（77秒）**  
了解从准备 Docker 到首次登录 Exment 的全部流程。

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/server_docker_en.webp" width="1280" height="720" aria-label="用 Docker 搭建环境" style="max-width:100%;height:auto"><source src="/media/howto/server_docker_x.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="zh" label="简体中文" src="/docs/media/howto/server_docker_zh.vtt?v=b1" default></video>

<small>语音：英语，Kokoro（合成语音），附中文字幕。画面中的数据和名称均为虚构。</small>
<!-- /mv:server_docker -->

## Special thanks!
Docker 镜像是以 [oreno4649 先生的 docker 仓库](https://github.com/oreno4649/docker-exment)为基础制作的。非常感谢！

## 环境
本页的步骤是在下面的环境中编写的。  
- nginx 1.30
- PHP 8.3（默认值。使用 PHP 8.4 时，在 `.env` 中设置 `EXMENT_DOCKER_PHP_VERSION=8.4`）
- Debian 13（trixie）
- MySQL 8.4 / MariaDB 10.11 / SQL Server 2022

## 注意事项

- 根据您使用的环境和版本，有时不能按本步骤设置。敬请谅解。

- 本页只写了让 Exment 在 Docker 上运行的步骤。  
SSH、创建数据库、Docker 的命令等一般的 IT 知识没有写。敬请谅解。  

## 在 Windows 电脑上使用时（WSL2）
在 Windows 上，把 Docker 安装在 WSL2（在 Windows 里运行 Linux 的机制）的 Ubuntu 中来运行。这是开发和验证用的步骤。

### 1. 安装 WSL2 和 Ubuntu
- 用“以管理员身份运行”打开 PowerShell，执行下面的命令，然后重新启动电脑。

```
wsl --install -d Ubuntu
```

- 重新启动后，从开始菜单打开“Ubuntu”，决定 Linux 的用户名和密码。
- 在 PowerShell 中执行 `wsl -l -v`，确认 Ubuntu 的“VERSION”是“2”。

> 出现虚拟化无效的错误时，请确认 BIOS（UEFI）的虚拟化设置（Intel VT-x、AMD-V）是否已启用。

### 2. 在 Ubuntu 中安装 Docker
- 在 Ubuntu 的窗口中执行下面的命令。

```bash
sudo apt-get update
sudo apt-get install -y docker.io docker-compose-v2 git make
sudo usermod -aG docker $USER
```

- 在 PowerShell 中执行 `wsl --shutdown`，然后重新打开 Ubuntu。
- 执行 `docker run --rm hello-world`，显示“Hello from Docker!”就完成了。

> Docker 不能启动时，请在 `/etc/wsl.conf` 中写入下面的内容，执行 `wsl --shutdown` 后重新打开 Ubuntu，再执行 `sudo systemctl enable --now docker`。
> ```
> [boot]
> systemd=true
> ```

> 用 Docker Desktop for Windows 也可以运行。Docker Desktop 在一定规模以上的企业中使用是收费的（请确认 Docker 公司的使用条款）。

### 3. 运行 Exment
- 文件放在 Ubuntu 里（例: `~/exment`），在 Ubuntu 的窗口中执行下面的“用 Docker 安装的步骤”。放在 C 盘（`/mnt/c/...`）的话，运行会非常慢。
- 用 Windows 的浏览器打开 http://localhost 。

### 注意
- WSL2 一段时间不用就会自动停止，Docker 的容器也会停止。使用时，请打开 Ubuntu，执行 `make mysql-up`（按您使用的数据库选择）。
- Windows 的 80 端口被其他软件占用时，请把 docker-exment 的 `.env` 中的 `EXMENT_DOCKER_HTTP_PORTS` 改为 `8080` 等。这时用 http://localhost:8080 打开。

## 用 Docker 安装的步骤

> ※这里写的是采用最基本的“Web 服务器”“MySQL”结构的步骤。  
此外，也可以做“添加冗余结构和负载均衡器”“添加 https”等细致的指定。  
详细内容请看 [docker-exment](https://github.com/exceedone/docker-exment) 的 Readme。


### 获取定义文件
- 获取 [docker-exment](https://github.com/exceedone/docker-exment)，再在其中获取 [exment-boilerplate](https://github.com/exceedone/exment-boilerplate)。文件夹名请保持“exment-boilerplate”。

```bash
git clone https://github.com/exceedone/docker-exment.git
cd docker-exment
git clone https://github.com/exceedone/exment-boilerplate.git
```

- 不使用 git 时，把两者都用 zip 下载并解压，把 exment-boilerplate 的文件夹名改为“exment-boilerplate”（解压后会是“exment-boilerplate-master”），放到 docker-exment 的文件夹里。
- 下面的命令在 docker-exment 的文件夹中执行。请执行您使用的数据库对应的命令。

### 创建并启动容器
请在您使用的数据库所在的行中，按“1. 创建”“2. 启动”的顺序执行命令。第 1 条命令结束后，再执行第 2 条。

| 数据库 | 1. 创建 | 2. 启动 |
| ---- | ---- | ---- |
| MySQL | `make mysql-init` | `make mysql-up` |
| MariaDB | `make mariadb-init` | `make mariadb-up` |
| SQL Server | `make sqlsrv-init` | `make sqlsrv-up` |

MySQL 的示例：

```bash
make mysql-init
make mysql-up
```

- 首次创建大约需要 5 到 10 分钟（因网速而异）。最后显示“Encryption keys generated successfully.”即完成。
- 刚创建完时，容器已经在运行，所以启动命令会显示“Running”。
- 确认已启动。名称以 `docker-exment` 开头的容器的“STATUS”为“Up …”即完成。

```bash
docker ps
```

- <span class="red bold">电脑或服务器重启后，Exment 不会自动启动。</span>请在 docker-exment 文件夹中执行“2. 启动”的命令（例如 `make mysql-up`）。数据会保留。

### 安装 Exment
- 请打开下面的 URL，安装 Exment。(※更改了 Web 服务器的端口时，请用那个端口打开)  
http://localhost


- 数据库的信息如下。(※端口使用容器内的端口号。即使在 env 中改了端口，也仍然是 3306)

| 项目 | 设置值 |
| ---- | ---- |
| 数据库类型 | MySQL |
| 主机名 | mysql |
| 端口 | 3306 |
| 数据库名 | exment_database |
| 用户名 | exment_user |
| 密码 | secret |

主机名是 `mysql`（数据库容器的名称），而不是 `127.0.0.1` 或 `localhost`。

- 编辑 `exment-boilerplate/.env` 时需要 `sudo`（例如 `sudo vi exment-boilerplate/.env`），因为创建命令会更改文件的所有者。
- 保持最初的设置时，邮件无法送达。请参照[邮件发送设置](/zh/mailsend_setting)页面进行设置。
- 在这个 Docker 环境中，cron（在指定时间运行处理的机制）不会运行。使用通知和自动备份时，请另外准备 cron（[任务计划](/zh/additional_task_schedule)）。


## 连接服务器的步骤
- 用下面的命令显示容器的列表。

```
docker ps
# 结果示例
123412341234        docker-exment-php   "docker-php-entrypoi…"   8 minutes ago       Up 8 minutes        9000/tcp                             docker-exment-php-1
```

- 在结果中，复制镜像为“docker-exment-php”的那一行的“CONTAINER ID”的值。上面的例子中是“123412341234”。  

- 执行下面的命令。

```
docker exec -it (CONTAINER ID) /bin/bash
#例
docker exec -it 123412341234 /bin/bash
```

- 这样就可以连接到运行着 Exment 的 Web 服务器。


## 无法正常运行时

| 状态 | 要确认的内容 |
| ---- | ---- |
| 显示“permission denied”，docker 命令无法运行 | 执行 `sudo usermod -aG docker $USER` 后，是否退出 Ubuntu（Linux）并重新打开 |
| 显示“Cannot connect to the Docker daemon” | Docker 是否在运行。执行 `sudo systemctl start docker` |
| 显示“failed to bind host port 0.0.0.0:80/tcp” | 其他软件正在使用 80 端口。请在 docker-exment 的 `.env` 中写入 `EXMENT_DOCKER_HTTP_PORTS=8080`，重新启动后打开 http://localhost:8080 |
| 运行非常慢（Windows） | 是否把文件放在了 C 盘（`/mnt/c/...`）。请改放到 Ubuntu 内（`~/`） |
| 无法连接数据库 | 主机名是否为 `mysql` 等容器的名称，端口是否为容器内的编号 |


## 其他
这个 Docker 镜像现在仍在继续验证和添加功能。  
GitHub 请看 [docker-exment](https://github.com/exceedone/docker-exment)。
