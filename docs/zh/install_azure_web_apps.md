# (面向高级用户、测试版)用 Azure Web Apps 搭建环境
本页说明在 Azure App Service（Web Apps）的 Linux 和 Azure Database for MySQL 上安装 Exment 的步骤。

> **我们在实际的 Azure 上从头到尾试过这些步骤。**
> - 测试日期和规格：2026 年 12 月 30 日，Exment 7.3.23，App Service（Linux、PHP 8.3）的 Basic B1，Azure Database for MySQL 灵活服务器 8.4 的 B1ms
> - 已正常运行：安装、画面显示、任务计划、备份与还原、更新
> - 尚未测试：比 B1 更大的定价计划、将 Web 应用扩展为多台、Azure Blob Storage、Redis、虚拟网络（VNet）
>
> 在 Basic B1 上，命令启动需要一些时间（步骤 7）。用于生产环境时，也请考虑按照[用 Linux 搭建环境](/zh/install_linux)安装到虚拟机（Linux），或使用 [Docker](/zh/install_docker)。

整体流程如下。

1. 创建 MySQL
2. 创建 Web 应用
3. 将 `public` 设为文档根目录
4. 设置 PHP
5. 放置 Exment
6. 安装
7. 设置任务计划（WebJobs）
8. 决定文件和会话的保存位置（横向扩展时）

<figure class="dg" data-dg="azure_shape" role="group" aria-label="在 Azure 上完成后的结构">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>浏览器</b><small>使用者的电脑、手机</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-amber"><div class="dg-title"><i class="dg-i i-cloud"></i>Azure</div>
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-server"></i>App Service（Web 应用）</div>
<div class="dg-node c-blue h main"><i class="dg-i i-window"></i><div class="dg-t"><b>Exment</b><small>通过 nginx 和 PHP 运行</small></div></div>
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-i i-file"></i><div class="dg-t"><b>/home 文件夹</b><small>存放 Exment 和附件</small><small>重启后仍会保留</small></div></div>
<div class="dg-node c-violet"><i class="dg-i i-clock"></i><div class="dg-t"><b>任务计划</b><small>设置 WebJobs，<span style="white-space:nowrap">每分钟调用一次</span></small></div></div>
</div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-i i-data"></i><div class="dg-t"><b>数据库</b><small>Azure Database for MySQL</small></div></div>
</div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">Exment 在 Web 应用中运行，<wbr>数据存入 Azure 的 MySQL。<wbr>在 /home 以外所做的更改，<wbr>重启后会消失</figcaption>
</figure>

※本页中 Azure 门户的项目名称以英文表示。门户使用中文时，菜单名称会有所不同。

## 结构
本页按以下结构搭建。

- Azure App Service（Linux）
    - 运行时：PHP 8.3（Exment 7.3 的[运行环境](/zh/server?id=运行环境)为 PHP 8.2 以上，推荐 8.3）
    - Web 服务器：nginx（已包含在 App Service 的 PHP 环境中）
    - 定价计划：Basic 以上（为了使用“Always on”）
- Azure Database for MySQL - 灵活服务器
    - MySQL 8.4（也可以使用 8.0，但 Azure 的标准支持到 2027-01-31 为止）
- 仅在需要时
    - Azure Blob Storage（保存附件等文件）
    - Azure Managed Redis（保存会话和缓存。Web 应用扩展为多台时使用）

在 App Service 中，只有 `/home` 下的文件夹会保留（重启后不会消失，并由多台实例共享）。请将 Exment 放在 `/home/site/wwwroot`。在其他位置所做的更改会在重启后消失。

## 注意事项

- 根据您的环境和版本，可能无法完全按照本步骤进行设置。敬请谅解。
- 本页只说明让 Exment 在 Azure App Service 上运行的步骤，不说明 Azure 的操作、SSH、数据库等一般的 IT 知识。敬请谅解。
- 请将命令中的 `<resource-group-name>` 和 `<app-name>` 替换为您的资源组名称和 Web 应用名称。`az` 命令可在 [Azure Cloud Shell](https://shell.azure.com) 等处执行。
- 安装过程中出现错误时，请参阅[故障排除](/zh/troubleshooting)和本页的“[遇到问题时](/zh/install_azure_web_apps?id=遇到问题时)”。
- 这些步骤以 Microsoft 的 [Tutorial: PHP app with MySQL and Redis](https://learn.microsoft.com/en-us/azure/app-service/tutorial-php-mysql-app) 和 [Configure a PHP app](https://learn.microsoft.com/en-us/azure/app-service/configure-language-php?pivots=platform-linux) 为基础。

## 步骤

### 1. 创建 MySQL
在 Azure 门户中创建“Azure Database for MySQL flexible server”。

- 版本：8.4
- Compute + storage：任意（从小规模开始时，例如 Burstable B1ms）
- 管理员的用户名和密码：任意
- 网络：以下二者之一
    - **Public access**：打开“Allow public access from any Azure service within Azure to this server”。※此设置允许来自 Azure 的所有连接，包括其他客户的订阅。请务必设置难以猜测的密码。若要进一步限制连接来源，请关闭此设置，并在创建 Web 应用之后，只将 Web 应用的出站 IP 地址添加到防火墙规则中。
    - **Private access（VNet integration）**：将 MySQL 放在虚拟网络中。Web 应用也需要对同一虚拟网络进行“VNet integration”。

※在创建 Web 应用的画面的“Database”选项卡中选择“MySQL - Flexible Server”，也可以一并创建 Web 应用、虚拟网络和 MySQL（专用）（这是 Microsoft 教程中的方法）。

Azure Database for MySQL 默认只接受加密连接（TLS 1.2）（`require_secure_transport = ON`）。请保持此设置不变。

#### Exment 用的数据库和用户
连接到 MySQL，创建 Exment 用的**空**数据库，以及可以使用该数据库的用户。从自己的电脑连接时，请先将电脑的 IP 地址添加到防火墙规则，然后按如下方式连接（证书文件是 [DigiCert Global Root G2](https://cacerts.digicert.com/DigiCertGlobalRootG2.crt.pem)）。

~~~
mysql -h (服务器名称).mysql.database.azure.com -u (管理员用户名) -p --ssl-mode=REQUIRED --ssl-ca=DigiCertGlobalRootG2.crt.pem
~~~

~~~sql
CREATE DATABASE exment_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'exment_user'@'%' IDENTIFIED BY '(密码)';
GRANT ALL PRIVILEGES ON exment_database.* TO 'exment_user'@'%';
~~~

※MySQL 只在与 Web 应用相同的虚拟网络中时，也可以从步骤 6 的 SSH 连接。

### 2. 创建 Web 应用
在 Azure 门户中选择“App Service”→“Create”→“Web App”，按以下设置创建。

- Publish：Code
- Runtime stack：PHP 8.3
- Operating system：Linux
- Region：任意（与 MySQL 使用同一区域）
- Pricing plan（定价计划）：Basic 以上  
※在 Basic B1 上测试时，画面大多在 2～3 秒内打开，有时需要 4～8 秒；`php artisan` 命令仅启动就需要约 30 秒。所需时间会随当时的负载情况而变化。比 B1 更大的定价计划的速度尚未确认。  
※新的订阅中，可选的定价计划有时会受到限制（请参阅“[遇到问题时](/zh/install_azure_web_apps?id=遇到问题时)”）。

创建之后，在 Web 应用的“Settings”→“Configuration”→“General settings”中进行以下设置。

- Always on：On  
※保持 Off（默认）时，20 分钟没有访问应用就会停止，步骤 7 的任务计划也不会运行。Always on 可在 Basic 以上的定价计划中使用。
- HTTPS Only：On

用 Azure CLI 设置时，使用以下命令。

~~~
az webapp config set --resource-group <resource-group-name> --name <app-name> --always-on true
~~~

### 3. 将 `public` 设为文档根目录
Exment（Laravel）以 `public` 文件夹作为网站入口。App Service 的 PHP 环境使用 nginx 运行，初始设置中的入口是 `/home/site/wwwroot`。  
即使直接修改 nginx 的配置文件（`/etc/nginx/sites-available/default`），重启后也会恢复原样。因此，请将配置文件放在 Exment 的文件夹中，并在每次启动时复制。

**(1) 在 Exment 的根文件夹中创建名为 `default` 的文件。**  
以下内容是在 Microsoft 的示例（[laravel-tasks 的 default](https://github.com/Azure-Samples/laravel-tasks/blob/main/default)）中添加了可上传文件的大小（`client_max_body_size`）。nginx 默认不接受大于 1MB 的文件。要上传不超过 Exment 推荐值（10MB）的文件，请设置得比文件稍大一些（因为发送的数据中还包含其他输入值）。测试时，设为 `10M` 时，正好 10MB（10,485,760 字节）的文件因“413”被拒绝，设为 `20M` 时则被接受。步骤 4 的 `post_max_size` 也请设为相同的值。

~~~
server {
    listen 8080;
    listen [::]:8080;
    root /home/site/wwwroot/public;
    index  index.php index.html index.htm;
    server_name  example.com www.example.com;
    port_in_redirect off;
    client_max_body_size 20M;

    location / {
        index  index.php index.html index.htm hostingstart.html;
        try_files $uri $uri/ /index.php?$args;
    }

    location = /50x.html {
        root   /html/;
    }

    # Disable .git directory
    location ~ /\.git {
        deny all;
        access_log off;
        log_not_found off;
    }

    location ~ [^/]\.php(/|$) {
        fastcgi_split_path_info ^(.+?\.php)(|/.*)$;
        fastcgi_pass 127.0.0.1:9000;
        include fastcgi_params;
        fastcgi_param HTTP_PROXY "";
        fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
        fastcgi_param PATH_INFO $fastcgi_path_info;
        fastcgi_param QUERY_STRING $query_string;
        fastcgi_intercept_errors on;
        fastcgi_connect_timeout         300;
        fastcgi_send_timeout           3600;
        fastcgi_read_timeout           3600;
        fastcgi_buffer_size 128k;
        fastcgi_buffers 4 256k;
        fastcgi_busy_buffers_size 256k;
        fastcgi_temp_file_write_size 256k;
    }
}
~~~

※请以 LF 换行符保存此文件（若为 Windows 的 CRLF，可能无法正常运行）。

**(2) 设置启动命令。**  
在 Web 应用的“Settings”→“Configuration”→“Stack settings”的“Startup command”中输入以下命令并保存。

~~~
cp /home/site/wwwroot/default /etc/nginx/sites-available/default && service nginx reload
~~~

用 Azure CLI 设置时，使用以下命令。

~~~
az webapp config set --resource-group <resource-group-name> --name <app-name> --startup-file "cp /home/site/wwwroot/default /etc/nginx/sites-available/default && service nginx reload"
~~~

`default` 文件在步骤 5 中与 Exment 一起放置。

### 4. 设置 PHP

#### 扩展
App Service 的 PHP 8.3 环境中已包含 Exment 所需的扩展（gd（含 FreeType）、mbstring、intl、zip、bcmath、pdo_mysql、sodium、opcache 等）。  
可在步骤 6 的 SSH 中执行 `php -m` 确认已有的扩展。

#### php.ini 的设置值
请按照 Exment 的[推荐设置](/zh/server?id=推荐设置)更改 php.ini 的值。在 `/home/site/ini` 中放置 .ini 文件，并设置为读取该文件夹。

**(1) 添加应用设置 `PHP_INI_SCAN_DIR`。**  
执行以下命令（也可以在门户的“Settings”→“Environment variables”→“App settings”中添加）。

~~~
az webapp config appsettings set --resource-group <resource-group-name> --name <app-name> --settings PHP_INI_SCAN_DIR="/usr/local/etc/php/conf.d:/home/site/ini"
~~~

※`/usr/local/etc/php/conf.d` 是原有的配置文件夹。请不要删除，而是用 `:` 分隔后添加 `/home/site/ini`。删除原有文件夹后，nginx 会返回 404。

**(2) 在 SSH 中创建 .ini 文件。**  
通过 Web 应用的“Development Tools”→“SSH”→“Go”打开 SSH，执行以下命令。文件用 `echo` 写入。

~~~
cd /home/site
mkdir ini
echo "memory_limit = 512M" >> ini/exment.ini
echo "max_input_vars = 10000" >> ini/exment.ini
echo "upload_max_filesize = 10M" >> ini/exment.ini
echo "post_max_size = 20M" >> ini/exment.ini
echo "max_file_uploads = 100" >> ini/exment.ini
echo "max_execution_time = 180" >> ini/exment.ini
~~~

**(3) 重启 Web 应用**（“Overview”中的“Restart”）。

### 5. 放置 Exment
将 Exment 的文件放到 App Service 上。这里说明在自己的电脑上创建 Exment 文件夹、打包为 zip 并部署的方法。

#### (1) 在电脑上创建 Exment 的文件夹
在电脑上安装 PHP 8.3 和 composer，按照[手动安装](/zh/quickstart_manual)的步骤创建 Exment 的文件夹。  
※请使用与 App Service 相同的 PHP 版本（8.3）。

~~~
composer create-project "laravel/laravel=12.*" exment
cd exment
composer config audit.ignore PKSA-2q83-1815-s24b
~~~

- `composer config audit.ignore PKSA-2q83-1815-s24b` 在 Composer 2.9 以上时需要。Composer 2.9 以上会因依赖包的安全检查（`PKSA-2q83-1815-s24b`）而不安装 Exment 使用的旧 PDF 库（tecnickcom/tcpdf 6），之后的 `composer require exceedone/exment` 会因错误而停止。这是在 PDF 中读取互联网上文件的功能的问题，Exment 不使用该功能。此命令只将这一项从检查中排除。Exment 改用新的 PDF 库之后就不再需要。

接着打开 `.env`，更改以下值。其他值（语言、时区等）与[手动安装](/zh/quickstart_manual)的“更改 .env”相同。**请在执行下面的 `composer require` 之前更改 `.env`。**

~~~
APP_URL=https://(Web 应用名称).azurewebsites.net

DB_CONNECTION=mysql
DB_HOST=(服务器名称).mysql.database.azure.com
DB_PORT=3306
DB_DATABASE=exment_database
DB_USERNAME=exment_user
DB_PASSWORD=(密码)
# 用加密连接访问 Azure Database for MySQL 的证书（已包含在 App Service 中）
MYSQL_ATTR_SSL_CA=/etc/ssl/certs/ca-certificates.crt

APP_TIMEZONE=Asia/Tokyo
APP_LOCALE=ja

SESSION_DRIVER=file
CACHE_STORE=file
QUEUE_CONNECTION=sync

# 在 App Service 中，由负载均衡器接收 HTTPS，再以 HTTP 传到 Web 应用
ADMIN_HTTPS=true
ADMIN_USE_APP_URL=true
ADMIN_TRUST_PROXY_IPS=*
~~~

- `ADMIN_HTTPS` 等的含义请参阅[采用反向代理时的设置](/zh/additional_reverse_proxy)。
- `MYSQL_ATTR_SSL_CA` 是由 Laravel 12 的 `config/database.php` 读取的设置。您的电脑上可能没有此文件，因此请不要在电脑上运行 Exment 的数据库处理。

接着安装 Exment。

~~~
composer config --no-plugins allow-plugins.kylekatarnls/update-helper true
composer require exceedone/exment=^7.0 -W
php artisan vendor:publish --provider="Exceedone\Exment\ExmentServiceProvider"
php artisan passport:keys
~~~

※测试时，若电脑无法连接 Azure 的 MySQL，电脑上的 `php artisan` 命令（例如 `composer require` 最后的 `package:discover`）有时会停住几分钟。此时，请在命令前加上 `DB_HOST=127.0.0.1` 再执行（例：`DB_HOST=127.0.0.1 php artisan passport:keys`）。该值只在这条命令执行期间改变，`.env` 不会改变。

最后，将步骤 3 的 `default` 文件放入此文件夹（与 `artisan` 相同的位置）。

#### (2) 将 .env 的值设为应用设置（可选）
不想把密码等机密信息放入 zip 时，也可以将 `.env` 的值放入 Web 应用的“App settings”。应用设置会作为环境变量传给 PHP，并在保存时加密。存在同名的环境变量时，Laravel 会优先使用环境变量，而不是 `.env`。

~~~
az webapp config appsettings set --resource-group <resource-group-name> --name <app-name> --settings DB_PASSWORD="(密码)"
~~~

- 更改应用设置后，Web 应用会重启。
- **APP_KEY** 是用于加密数据的密钥，执行 `composer create-project` 时会写入 `.env`。放入应用设置时，请原样复制 `.env` 中的值。为空时，请使用在电脑上执行 `php artisan key:generate --show` 生成的值。**安装之后更改 APP_KEY，将无法读取已加密的数据。**
- 尚未确认步骤 7 的任务计划能否读取应用设置的值。建议一开始先写在 `.env` 中。

#### (3) 打包为 zip 并部署
将 Exment 文件夹的**内容**打包为 zip（不包含文件夹本身。打开 zip 时，最上层应能看到 `artisan` 和 `public`）。在 Windows 上，请用 WSL 或 Git Bash 等执行以下命令。

~~~
cd exment
zip -r ../exment.zip .
~~~

用以下命令部署到 App Service。内容会解压到 `/home/site/wwwroot`，Web 应用会重启。

~~~
az webapp deploy --resource-group <resource-group-name> --name <app-name> --src-path ../exment.zip
~~~

- zip 部署默认不执行构建（`composer install`）。按上述步骤，`vendor` 也已包含在 zip 中，因此保持原样即可（将应用设置设为 `SCM_DO_BUILD_DURING_DEPLOYMENT=true` 时，部署时会执行 `composer install`）。
- zip 的大小上限为 2,048 MB。
- **更改设置或重启之后，请等待 2～3 分钟再部署。** 在重启过程中部署，可能会因 502 错误而失败。
- **即使出现“504”或“GatewayTimeout”，也请不要立即重新执行。** 在 Basic B1 上，命令约 4 分钟后超时，但部署仍在继续，并在约 6 分钟后成功。请用以下命令，或在门户的“Deployment Center”的“Logs”中确认是否已完成。

~~~
az webapp log deployment list --resource-group <resource-group-name> --name <app-name>
~~~

- 也可以使用 GitHub Actions 等其他部署方法。

※也可以使用[简易安装](/zh/quickstart_easy)用的 zip（`https://exment.net/downloads/en/exment.zip`）。解压后会生成 `exment` 文件夹，请按以下顺序进行。

1. 将步骤 3 的 `default` 放入 `exment` 文件夹。
2. 用编辑器打开 `exment` 文件夹中的 `.env`，改为与上述“(1) 在电脑上创建 Exment 的文件夹”相同的值（`APP_URL`、`DB_…`、`MYSQL_ATTR_SSL_CA`、`ADMIN_…`）。已有同名的行时，请更改该行。没有的行，请先在文件末尾换行，再添加到新的一行。
3. 将 `exment` 文件夹的**内容**打包为 zip 并部署。

如果不更改 `.env` 就部署，画面的 URL 会变成 `http`，画面的样式可能会错乱。

### 6. 安装
通过 Web 应用的“Development Tools”→“SSH”→“Go”打开 SSH，执行以下命令。

~~~
cd /home/site/wwwroot
php artisan exment:install
~~~

安装完成后，在浏览器中打开 `https://(Web 应用名称).azurewebsites.net/admin`，进行[初始设置](/zh/first_setting)。用 `/admin` 无法打开时，请去掉后再打开。

![安装后打开的初始设置画面（英文）](../img/install/azure_initialize.webp)

完成初始设置并登录后，会打开仪表板。本页的图片为英文画面。

![登录后的仪表板（英文）](../img/install/azure_home.webp)

- 使用简易安装用的 zip 时，除了上述 SSH 命令之外，也可以在浏览器中打开 Web 应用的 URL（末尾加上 `/admin`），按照画面提示安装（[简易安装](/zh/quickstart_easy)）。
- 初始设置的“保存”在 Basic B1 上需要约 40 秒。完成之前请不要关闭画面。
- 在 SSH 中更改的文件，只有 `/home` 下的会保留。
- 出现权限错误（Permission denied）时，请在 SSH 中执行 `php artisan exment:setup-dir`（[文件权限设置](/zh/server?id=文件权限设置)）。
- 在 App Service 的 `/home` 中无法更改文件的权限。因此，[安全检查](/zh/security_check)中的“重要文件的权限”和“日志与个人信息”会一直显示“请修复”。请只让有需要的人打开 SSH 和“Advanced Tools（Kudu）”。

“重要文件的权限”会显示如下（12 月 30 日测试时的画面）。

![安全检查中的“重要文件的权限”（英文）](../img/install/azure_security.webp)

### 7. 设置任务计划（WebJobs）
Exment 的通知、自动备份等功能需要设置为每分钟执行 `php artisan schedule:run`（[任务计划](/zh/additional_task_schedule)）。  
App Service（Linux）没有 cron，因此使用 App Service 的 **WebJobs**（在规定时间运行的脚本）。

**(1) 添加应用设置。** 在 Linux 上使用 WebJobs 时，请将 `WEBSITE_SKIP_RUNNING_KUDUAGENT` 设为 `false`。

~~~
az webapp config appsettings set --resource-group <resource-group-name> --name <app-name> --settings WEBSITE_SKIP_RUNNING_KUDUAGENT=false
~~~

**(2) 在电脑上创建以下 2 个文件。** 两个文件都使用 LF 换行符。

`run.sh`

~~~
#!/bin/bash
cd /home/site/wwwroot
php artisan schedule:run
~~~

`settings.job`（在每分钟的 0 秒运行。WebJobs 的 CRON 以“秒”开头）

~~~
{
    "schedule": "0 * * * * *"
}
~~~

**(3) 将 2 个文件打包为 zip。** `run.sh` 和 `settings.job` 应位于 zip 的最上层。请为 `run.sh` 添加执行权限。

~~~
chmod +x run.sh
zip exment-schedule.zip run.sh settings.job
~~~

**(4) 添加 WebJob。** 在 Web 应用的“Settings”→“WebJobs”→“Add”中按如下方式输入。

- Name：任意（例：exment-schedule）
- File Upload：创建的 zip
- Type：Triggered
- Triggers：Scheduled
- CRON Expression：`0 * * * * *`

**(5) 确认是否正在运行。** 在 WebJob 的“Logs”中确认是否每分钟运行。在 Exment 一侧，向 `.env` 添加 `EXMENT_DEBUG_MODE_SCHEDULE=true`，将 `LOG_LEVEL` 设为 `debug`，并执行 `php artisan config:clear`，`storage/logs/laravel.log` 中就会每分钟输出日志（[任务计划](/zh/additional_task_schedule)的“输出日志”）。确认结束后，请删除添加的行，将 `LOG_LEVEL` 恢复为原来的值，然后再次执行 `php artisan config:clear`（使用设置缓存时，执行 `php artisan config:cache`）。在 SSH 中用 `echo` 添加时，请先确认 `.env` 的最后一行是否以换行结束（安装之后有时没有换行，直接添加会与最后一行连在一起）。

此方法的注意事项如下。

- **需要 Always on**（步骤 2）。为 Off 时，20 分钟没有访问应用就会停止，WebJob 也不会运行。Always on 可在 Basic 以上的定价计划中使用。
- 按计划运行的 WebJob，即使 Web 应用扩展为多台，也只在其中 1 台上运行（同一处理不会运行两次）。
- 部署与 GitHub 等源代码管理相连时，无法从门户添加 WebJob。此时，请将 `run.sh` 和 `settings.job` 放在 Exment 文件夹的 `App_Data/jobs/triggered/exment-schedule/` 中一起部署。
- 测试结果（Basic B1）：每次处理大多在 30 秒～1 分钟内完成，绝大部分时间每分钟运行一次。在部署、还原等繁重处理期间，有时一次需要约 4 分钟，有时会中途停止。根据负载情况，也可能每 3～4 分钟才运行一次。请通过上述 (5) 确认在您的计划中的间隔。**如果必须每分钟运行，请在小型 Linux 虚拟机或 Docker 上用 cron 执行 `php artisan schedule:run`。** 此时，若将附件等放在 App Service 的 `/home` 中，其他服务器将无法读取，因此需要放在步骤 8 的 Azure Blob Storage 中。

### 8. 文件和会话（横向扩展时）

#### 文件
附件、备份、模板和插件默认保存在 Exment 文件夹的 `storage` 下（`/home/site/wwwroot/storage`）。`/home` 重启后不会消失，Web 应用扩展为多台时也会共享，因此可以直接使用。  
想放在 Azure Blob Storage 时，请按照[更改文件的保存位置](/zh/additional_file_saveplace)的“Azure Blob”步骤设置。

#### 会话和缓存
Web 应用为 1 台时，保持 `SESSION_DRIVER=file` 和 `CACHE_STORE=file` 即可。  
将 Web 应用扩展为多台时，建议将会话和缓存放在 Redis 中。在 Azure 上使用 Azure Managed Redis。设置方法请参阅[更改会话和缓存的驱动](/zh/additional_session_cache_driver)的“Web 服务器一侧”。

- App Service 的 PHP 环境中已包含 Redis 扩展（phpredis）。
- Azure Managed Redis 使用加密连接（TLS）。在 Microsoft 的教程中，端口为 10000，并在 `config/database.php` 的 Redis 连接中添加 `'scheme' => 'tls',`。在 Exment 中，请同时添加到会话使用的 `default` 和缓存使用的 `cache`。

~~~php
        'default' => [
            'scheme' => 'tls',
            'url' => env('REDIS_URL'),
            'host' => env('REDIS_HOST', '127.0.0.1'),
            // （以下保持不变）
~~~

### 备份
App Service 的 PHP 环境中包含 `mysql` 和 `mysqldump` 命令（截至 2026 年 12 月为 MariaDB 10.11 的客户端）。测试时，对 MySQL 8.4 执行 `php artisan exment:backup` 的备份和 `php artisan exment:restore` 的还原，都没有出现错误（在几乎没有数据的状态下，备份约 2 分钟，还原约 4 分钟）。请参阅[备份](/zh/backup)。  
此外，数据库还请使用 Azure Database for MySQL 的自动备份（默认每天备份并保留 7 天，可更改为 1～35 天，可还原到任意时间点）。附件等文件，请另行保存 `/home/site/wwwroot/storage`，或放在 Azure Blob Storage 中。

### 更新

<figure class="dg" data-dg="azure_update" role="group" aria-label="更新 Azure 上的 Exment 的流程">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-n corner">1</i><i class="dg-i i-zip"></i><div class="dg-t"><b>进行备份</b><small>同时保存服务器上的 .env 和 storage</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-box"></i><div class="dg-t"><b>准备新版 Exment 的 zip</b><small>zip 中不要放入 .env 和 storage</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-upload"></i><div class="dg-t"><b>将 zip 部署到 Azure</b><small>出现“504”时不要马上重试，<span style="white-space:nowrap">先确认是否已完成</span></small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">4</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>通过 SSH 执行命令</b><small>php artisan exment:update --force</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-n corner">5</i><i class="dg-i i-check"></i><div class="dg-t"><b>确认</b><small>版本是否为新版本</small><small>页面能否打开</small></div></div>
</div>
<div class="dg-foot box" style="word-break:keep-all;overflow-wrap:anywhere">zip 中不放入 .env 和 storage 时，<wbr>服务器上的这两项会保持不变。</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">先进行备份，<wbr>再部署 zip，<wbr>最后执行命令</figcaption>
</figure>

更新 Exment 时，请按以下顺序进行。详细内容也请参阅[更新](/zh/update)。

1. 在服务器上进行[备份](/zh/backup)。服务器的 `.env` 和 `storage` 文件夹也请保存到电脑上。
2. 在电脑的文件夹中执行 `composer update`。
3. 将电脑上文件夹的内容打包为 zip。**此时，不要将 `.env` 和 `storage` 文件夹放入 zip。** 不放入的话，服务器上的 `.env` 和附件会保持原样。

~~~
zip -r ../exment-update.zip . -x ".env" "storage/*"
~~~

4. 用与步骤 5 的 (3) 相同的命令部署此 zip。
5. 在 SSH 中执行以下命令。

~~~
cd /home/site/wwwroot
php artisan exment:update --force
~~~

※只存在于旧版本中的文件会留在服务器上。

## 遇到问题时
在 Web 应用的“Monitoring”→“App Service logs”中将“Application logging”设为 File System，即可在“Log stream”中查看日志。Exment 的日志也会输出到 `/home/site/wwwroot/storage/logs/laravel.log`。

| 症状 | 确认事项 |
| --- | --- |
| 出现的不是 Exment 的画面，而是 App Service 的初始页面或 404 | 步骤 3 的启动命令是否已保存，是否存在 `/home/site/wwwroot/default`，`default` 的换行符是否为 LF。请在 Log stream 中确认启动日志 |
| 出现“413 Request Entity Too Large” | `default` 中的 `client_max_body_size`，以及步骤 4 的 `upload_max_filesize` 和 `post_max_size` |
| 添加 `PHP_INI_SCAN_DIR` 后全部变成 404 | 值是否像 `/usr/local/etc/php/conf.d:/home/site/ini` 这样，用 `:` 分隔并保留了原有文件夹 |
| php.ini 的值没有改变 | `/home/site/ini` 中是否有 .ini，是否已重启 Web 应用。应用设置不会传给 SSH，因此 SSH 中的 `php -i` 不会读取 `/home/site/ini`。请用 `PHP_INI_SCAN_DIR=/usr/local/etc/php/conf.d:/home/site/ini php -i` 确认 |
| 出现“Connections using insecure transport are prohibited” | `.env` 或应用设置中是否有 `MYSQL_ATTR_SSL_CA=/etc/ssl/certs/ca-certificates.crt` |
| 选择定价计划时出现“additional quota”（配额不足）错误 | 该订阅可使用的数量（配额）为 0。请在门户的“Quotas”中申请增加 App Service 的配额，或选择其他定价计划或区域 |
| 部署命令以“502”或“504”结束 | 步骤 5 的 (3)。请不要立即重新执行，先在部署日志中确认结果 |
| 无法连接数据库（超时） | MySQL 的网络设置（允许来自 Azure 服务的访问，或 VNet integration）。防火墙的更改可能需要约 5 分钟才会生效 |
| 画面的 URL 变成 http、画面样式错乱、登录后又返回登录画面 | `APP_URL` 是否为 https，以及 `ADMIN_HTTPS`、`ADMIN_USE_APP_URL`、`ADMIN_TRUST_PROXY_IPS`（[反向代理](/zh/additional_reverse_proxy)） |
| 出现“No application encryption key has been specified.”等错误 | `.env` 或应用设置中是否有 `APP_KEY` |
| 通知或自动备份没有运行 | Always on 是否为 On，是否为 `WEBSITE_SKIP_RUNNING_KUDUAGENT=false`，WebJob 的日志，以及 `EXMENT_DEBUG_MODE_SCHEDULE=true` 和 `LOG_LEVEL=debug` 的日志（步骤 7） |
| 备份失败 | `storage/app/backup-runs` 中的日志。数据库也可以使用 Azure Database for MySQL 的自动备份（上述“备份”） |
| 在 SSH 中更改的文件重启后恢复原样 | `/home` 以外的文件不会保留。请将设置放在 `/home` 下，每次启动时使用的内容用启动命令复制 |
| 日志中出现 `GET /robots933456.txt` 的 404 | 这是 App Service 用来确认应用是否正在运行的，没有问题 |
