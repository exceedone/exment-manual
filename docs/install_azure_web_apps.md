# (For advanced users, beta version) Environment construction with Azure Web Apps
These are the steps to put Exment on Azure App Service (Web Apps) on Linux, with Azure Database for MySQL.

> **We tried these steps to the end on a real Azure subscription.**
> - Date and size: December 30, 2026; Exment 7.3.23; App Service (Linux, PHP 8.3) on Basic B1; Azure Database for MySQL Flexible Server 8.4 on B1ms
> - What worked: installation, opening the screens, the task schedule, backup and restore, and the update
> - Not tried: pricing plans larger than B1, more than one instance of the web app, Azure Blob Storage, Redis, and a virtual network (VNet)
>
> On Basic B1, commands take time to start (step 7). For production, also consider installing Exment on a virtual machine (Linux) with [Environment construction using Linux](/install_linux), or using [Docker](/install_docker).

The overall flow is as follows.

1. Create MySQL
2. Create the web app
3. Make `public` the document root
4. Set up PHP
5. Put Exment on the web app
6. Install
7. Set up the task schedule (WebJobs)
8. Decide where files and sessions go (when you scale out)

<figure class="dg" data-dg="azure_shape" role="group" aria-label="The finished setup on Azure">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Browser</b><small>PC or phone of each user</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-amber"><div class="dg-title"><i class="dg-i i-cloud"></i>Azure</div>
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-server"></i>App Service (web app)</div>
<div class="dg-node c-blue h main"><i class="dg-i i-window"></i><div class="dg-t"><b>Exment</b><small>Runs on nginx and PHP</small></div></div>
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-i i-file"></i><div class="dg-t"><b>/home folder</b><small>Holds Exment and attachments</small><small>Kept after a restart</small></div></div>
<div class="dg-node c-violet"><i class="dg-i i-clock"></i><div class="dg-t"><b>Task schedule</b><small>Set WebJobs to call it every minute</small></div></div>
</div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-i i-data"></i><div class="dg-t"><b>Database</b><small>Azure Database for MySQL</small></div></div>
</div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">Exment runs in the web app, and data goes into MySQL on Azure. Changes made outside /home are lost when the app restarts</figcaption>
</figure>

## Configuration
This page builds the following configuration.

- Azure App Service (Linux)
    - Runtime: PHP 8.3 (the [requirements](/server?id=operating-environment) of Exment 7.3 are PHP 8.2 or later; 8.3 is recommended)
    - Web server: nginx (included in the PHP environment of App Service)
    - Pricing plan: Basic or higher (to use "Always on")
- Azure Database for MySQL - Flexible Server
    - MySQL 8.4 (8.0 can also be used, but Azure standard support for it ends on 2027-01-31)
- Only when needed
    - Azure Blob Storage (where attachments and other files are kept)
    - Azure Managed Redis (where sessions and cache are kept, when you run more than one instance of the web app)

In App Service, only the folders under `/home` are kept (they are not lost when the app restarts, and they are shared by all instances). Put Exment in `/home/site/wwwroot`. Changes made in any other place are lost when the app restarts.

## Notes

- Depending on your environment and versions, you may not be able to set things up exactly as written here. Thank you for your understanding.
- This page describes only the steps to run Exment on Azure App Service. It does not explain general IT knowledge such as using Azure, SSH, or databases. Thank you for your understanding.
- In the commands, replace `<resource-group-name>` and `<app-name>` with the names of your resource group and web app. Run the `az` commands in [Azure Cloud Shell](https://shell.azure.com) or a similar place.
- If an error occurs during the installation, see [Troubleshooting](/troubleshooting) and "[When something goes wrong](/install_azure_web_apps?id=when-something-goes-wrong)" on this page.
- These steps are based on Microsoft's [Tutorial: PHP app with MySQL and Redis](https://learn.microsoft.com/en-us/azure/app-service/tutorial-php-mysql-app) and [Configure a PHP app](https://learn.microsoft.com/en-us/azure/app-service/configure-language-php?pivots=platform-linux).

## Steps

### 1. Create MySQL
In the Azure portal, create an "Azure Database for MySQL flexible server".

- Version: 8.4
- Compute + storage: any (to start small, for example Burstable B1ms)
- Admin user name and password: set your own
- Networking: one of the following
    - **Public access**: turn on "Allow public access from any Azure service within Azure to this server". Note: this setting allows all connections from Azure, including connections from the subscriptions of other customers. Be sure to set a password that is hard to guess. To limit the connections further, turn this setting off, and after you create the web app, add only the outbound IP addresses of the web app to the firewall rules.
    - **Private access (VNet integration)**: MySQL is placed inside a virtual network. The web app also needs "VNet integration" with the same virtual network.

Note: if you select "MySQL - Flexible Server" on the "Database" tab of the screen that creates the web app, you can also create the web app, a virtual network, and MySQL (private) together (this is the way in Microsoft's tutorial).

By default, Azure Database for MySQL accepts only encrypted connections (TLS 1.2) (`require_secure_transport = ON`). Keep this setting.

#### Database and user for Exment
Connect to MySQL and create an **empty** database for Exment and a user that can use it. To connect from your own PC, first add the IP address of your PC to the firewall rules, then connect as follows (the certificate file is [DigiCert Global Root G2](https://cacerts.digicert.com/DigiCertGlobalRootG2.crt.pem)).

~~~
mysql -h (server name).mysql.database.azure.com -u (admin user name) -p --ssl-mode=REQUIRED --ssl-ca=DigiCertGlobalRootG2.crt.pem
~~~

~~~sql
CREATE DATABASE exment_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'exment_user'@'%' IDENTIFIED BY '(password)';
GRANT ALL PRIVILEGES ON exment_database.* TO 'exment_user'@'%';
~~~

Note: if MySQL can be reached only from inside the virtual network of the web app, you can also connect from the SSH session of step 6.

### 2. Create the web app
In the Azure portal, select "App Service" → "Create" → "Web App", and create it with the following settings.

- Publish: Code
- Runtime stack: PHP 8.3
- Operating system: Linux
- Region: any (the same region as MySQL)
- Pricing plan: Basic or higher  
Note: in our check on Basic B1, a screen mostly opened in 2 to 3 seconds and sometimes in 4 to 8 seconds, and a `php artisan` command took about 30 seconds just to start. The times change with how busy the service is. We have not checked the speed of plans larger than B1.  
Note: on a new subscription, the pricing plans you can select may be limited (see "[When something goes wrong](/install_azure_web_apps?id=when-something-goes-wrong)").

After creating it, open "Settings" → "Configuration" → "General settings" of the web app and set the following.

- Always on: On  
Note: if it stays Off (the default), the app is unloaded after 20 minutes without requests, and the task schedule of step 7 does not run. Always on is available in the Basic pricing plan and higher.
- HTTPS Only: On

To set it with the Azure CLI, use the following command.

~~~
az webapp config set --resource-group <resource-group-name> --name <app-name> --always-on true
~~~

### 3. Make `public` the document root
Exment (Laravel) uses the `public` folder as the entrance of the web site. The PHP environment of App Service runs on nginx, and by default its entrance is `/home/site/wwwroot`.  
If you edit the nginx configuration file (`/etc/nginx/sites-available/default`) directly, it goes back to the original when the app restarts. So keep a configuration file in the Exment folder, and copy it every time the app starts.

**(1) In the root folder of Exment, create a file named `default`.**  
The following content is Microsoft's sample ([default of laravel-tasks](https://github.com/Azure-Samples/laravel-tasks/blob/main/default)) with the size of files that can be uploaded (`client_max_body_size`) added. By default, nginx does not accept files larger than 1MB. To upload files up to the recommended value of Exment (10MB), set it a little larger than the file, because the request also carries the other form values. In our check, with `10M` a file of exactly 10MB (10,485,760 bytes) was refused with "413", and with `20M` it was accepted. Use the same value for `post_max_size` in step 4.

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

Note: save this file with LF line endings (with the CRLF line endings of Windows, it may not work).

**(2) Set the startup command.**  
In "Settings" → "Configuration" → "Stack settings" of the web app, enter the following command in "Startup Command" and save.

~~~
cp /home/site/wwwroot/default /etc/nginx/sites-available/default && service nginx reload
~~~

To set it with the Azure CLI, use the following command.

~~~
az webapp config set --resource-group <resource-group-name> --name <app-name> --startup-file "cp /home/site/wwwroot/default /etc/nginx/sites-available/default && service nginx reload"
~~~

You put the `default` file on the web app together with Exment in step 5.

### 4. Set up PHP

#### Extensions
The PHP 8.3 environment of App Service already includes the extensions that Exment needs (gd (with FreeType), mbstring, intl, zip, bcmath, pdo_mysql, sodium, opcache, and others).  
You can check the installed extensions by running `php -m` in the SSH session of step 6.

#### php.ini values
Change the php.ini values to match the [recommended settings](/server?id=recommended-settings) of Exment. Put an .ini file in `/home/site/ini`, and set PHP to read that folder.

**(1) Add the app setting `PHP_INI_SCAN_DIR`.**  
Run the following command (you can also add it in "Settings" → "Environment variables" → "App settings" in the portal).

~~~
az webapp config appsettings set --resource-group <resource-group-name> --name <app-name> --settings PHP_INI_SCAN_DIR="/usr/local/etc/php/conf.d:/home/site/ini"
~~~

Note: `/usr/local/etc/php/conf.d` is the original configuration folder. Do not remove it; add `/home/site/ini` after it, separated by `:`. If you remove the original folder, nginx returns 404.

**(2) Create the .ini file in SSH.**  
Open SSH with "Development Tools" → "SSH" → "Go" of the web app, and run the following commands. The file is written with `echo`.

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

**(3) Restart the web app** ("Restart" in "Overview").

### 5. Put Exment on the web app
Put the Exment files on App Service. Here, you make the Exment folder on your own PC, zip it, and deploy it.

#### (1) Make the Exment folder on your PC
Install PHP 8.3 and composer on your PC, and make the Exment folder with the steps of [Manual installation](/quickstart_manual).  
Note: use the same PHP version as App Service (8.3).

~~~
composer create-project "laravel/laravel=12.*" exment
cd exment
composer config audit.ignore PKSA-2q83-1815-s24b
~~~

- `composer config audit.ignore PKSA-2q83-1815-s24b` is needed with Composer 2.9 or later. The security check of dependencies in Composer 2.9 or later blocks the old PDF library that Exment uses (tecnickcom/tcpdf 6) because of the advisory `PKSA-2q83-1815-s24b`, and the later `composer require exceedone/exment` stops with an error. The advisory is about loading files from the internet into a PDF; Exment does not use that feature. This command skips only this one advisory. It is no longer needed once Exment moves to the new PDF library.

Then open `.env` and change the following values. The other values (language, time zone, and so on) are the same as in ".env change" of [Manual installation](/quickstart_manual). **Change `.env` before the following `composer require`.**

~~~
APP_URL=https://(web app name).azurewebsites.net

DB_CONNECTION=mysql
DB_HOST=(server name).mysql.database.azure.com
DB_PORT=3306
DB_DATABASE=exment_database
DB_USERNAME=exment_user
DB_PASSWORD=(password)
# Certificate to connect to Azure Database for MySQL with an encrypted connection (included in App Service)
MYSQL_ATTR_SSL_CA=/etc/ssl/certs/ca-certificates.crt

APP_TIMEZONE=Asia/Tokyo
APP_LOCALE=ja

SESSION_DRIVER=file
CACHE_STORE=file
QUEUE_CONNECTION=sync

# In App Service, HTTPS is received by the load balancer, and requests reach the web app by HTTP
ADMIN_HTTPS=true
ADMIN_USE_APP_URL=true
ADMIN_TRUST_PROXY_IPS=*
~~~

- For the meaning of `ADMIN_HTTPS` and the others, see [Settings when using a reverse proxy](/additional_reverse_proxy).
- `MYSQL_ATTR_SSL_CA` is a setting read by `config/database.php` of Laravel 12. Your PC may not have this file, so do not run the database processing of Exment on your PC.

Then install Exment.

~~~
composer config --no-plugins allow-plugins.kylekatarnls/update-helper true
composer require exceedone/exment=^7.0 -W
php artisan vendor:publish --provider="Exceedone\Exment\ExmentServiceProvider"
php artisan passport:keys
~~~

Note: in our check, when the PC could not connect to the MySQL of Azure, `php artisan` commands on the PC (such as `package:discover` at the end of `composer require`) sometimes stopped for several minutes. In that case, run the command with `DB_HOST=127.0.0.1` in front of it (for example `DB_HOST=127.0.0.1 php artisan passport:keys`). This changes the value only for that command, not in `.env`.

Finally, put the `default` file of step 3 in this folder (the same place as `artisan`).

#### (2) Put the .env values in app settings (optional)
If you do not want to put secrets such as passwords in the zip, you can put the `.env` values in the "App settings" of the web app instead. App settings are passed to PHP as environment variables, and they are encrypted when stored. When an environment variable with the same name exists, Laravel uses it instead of `.env`.

~~~
az webapp config appsettings set --resource-group <resource-group-name> --name <app-name> --settings DB_PASSWORD="(password)"
~~~

- When you change app settings, the web app restarts.
- **APP_KEY** is the key used to encrypt data. It is put in `.env` by `composer create-project`. To put it in app settings, copy the value of `.env` as it is. If it is empty, use a value made with `php artisan key:generate --show` on your PC. **If you change APP_KEY after the installation, encrypted data can no longer be read.**
- We have not checked whether the task schedule of step 7 can read the values of app settings. At first, we recommend writing them in `.env`.

#### (3) Zip and deploy
Zip the **contents** of the Exment folder (not the folder itself: when you open the zip, `artisan` and `public` should be at the top). On Windows, run the following commands in WSL, Git Bash, or similar.

~~~
cd exment
zip -r ../exment.zip .
~~~

Deploy it to App Service with the following command. The contents are extracted to `/home/site/wwwroot`, and the web app restarts.

~~~
az webapp deploy --resource-group <resource-group-name> --name <app-name> --src-path ../exment.zip
~~~

- By default, zip deployment does not run a build (`composer install`). In the steps above, `vendor` is in the zip, so this is fine (if you set the app setting `SCM_DO_BUILD_DURING_DEPLOYMENT=true`, `composer install` runs during deployment).
- The size limit of the zip is 2,048 MB.
- **After you change a setting or restart the web app, wait 2 to 3 minutes before you deploy.** A deployment in the middle of a restart can fail with a 502 error.
- **When "504" or "GatewayTimeout" appears, do not start the deployment again right away.** On Basic B1, the command timed out after about 4 minutes, but the deployment went on and succeeded in about 6 minutes. Check that it has finished with the following command, or with "Logs" in "Deployment Center" of the portal.

~~~
az webapp log deployment list --resource-group <resource-group-name> --name <app-name>
~~~

- Other ways of deployment, such as GitHub Actions, are also fine.

Note: you can also use the zip for [Easy installation](/quickstart_easy) (`https://exment.net/downloads/en/exment.zip`). When you extract it, an `exment` folder is made. Go on in this order.

1. Put the `default` file of step 3 in the `exment` folder.
2. Open `.env` in the `exment` folder with an editor, and set the same values as in "(1) Make the Exment folder on your PC" above (`APP_URL`, `DB_…`, `MYSQL_ATTR_SSL_CA`, `ADMIN_…`). If a line with the same name is already there, change that line. For a line that is not there, first add a line break at the end of the file, and then write it on a new line.
3. Zip the **contents** of the `exment` folder, and deploy it.

If you deploy it without changing `.env`, the URLs of the screens become `http`, and the design of the screens may break.

### 6. Install
Open SSH with "Development Tools" → "SSH" → "Go" of the web app, and run the following commands.

~~~
cd /home/site/wwwroot
php artisan exment:install
~~~

When the installation is finished, open `https://(web app name).azurewebsites.net/admin` in the browser and do the [initial settings](/first_setting). If it does not open with `/admin`, open it without.

![The "Exment Install" screen that opens after the installation](img/install/azure_initialize.webp)

When the initial settings are finished and you log in, the dashboard opens.

![The dashboard after logging in](img/install/azure_home.webp)

- If you used the zip for easy installation, you can also install from the browser instead of the SSH commands above: open the URL of the web app (with `/admin` at the end) and follow the screen ([Easy installation](/quickstart_easy)).
- "Save" of the initial settings took about 40 seconds on Basic B1. Wait until it finishes, without closing the screen.
- Of the files you change in SSH, only those under `/home` are kept.
- If a permission error (Permission denied) appears, run `php artisan exment:setup-dir` in SSH ([File permission settings](/server?id=file-permission-settings)).
- In `/home` of App Service, the permissions of files cannot be changed. For this reason, "Permissions of the important files" and "Logs and personal data" in the [Security Check](/security_check) stay at "Please fix". Let only the people who need it open SSH and "Advanced Tools (Kudu)".

"Permissions of the important files" is shown as follows (the screen when we tried it on December 30).

!["Permissions of the important files" in the Security Check](img/install/azure_security.webp)

### 7. Set up the task schedule (WebJobs)
Notifications, automatic backups, and other features of Exment need `php artisan schedule:run` to run every minute ([Task schedule](/additional_task_schedule)).  
App Service (Linux) has no cron, so use **WebJobs** of App Service (scripts that run at set times).

**(1) Add an app setting.** To use WebJobs on Linux, set `WEBSITE_SKIP_RUNNING_KUDUAGENT` to `false`.

~~~
az webapp config appsettings set --resource-group <resource-group-name> --name <app-name> --settings WEBSITE_SKIP_RUNNING_KUDUAGENT=false
~~~

**(2) On your PC, make the following 2 files.** Use LF line endings for both.

`run.sh`

~~~
#!/bin/bash
cd /home/site/wwwroot
php artisan schedule:run
~~~

`settings.job` (runs at second 0 of every minute. The CRON of WebJobs has "seconds" at the beginning)

~~~
{
    "schedule": "0 * * * * *"
}
~~~

**(3) Zip the 2 files.** `run.sh` and `settings.job` should be at the top of the zip. Give `run.sh` the execute permission.

~~~
chmod +x run.sh
zip exment-schedule.zip run.sh settings.job
~~~

**(4) Add the WebJob.** In "Settings" → "WebJobs" → "Add" of the web app, enter the following.

- Name: any (for example: exment-schedule)
- File Upload: the zip you made
- Type: Triggered
- Triggers: Scheduled
- CRON Expression: `0 * * * * *`

**(5) Check that it runs.** In the "Logs" of the WebJob, check that it runs every minute. On the Exment side, add `EXMENT_DEBUG_MODE_SCHEDULE=true` to `.env`, set `LOG_LEVEL` to `debug`, and run `php artisan config:clear`; then a log is written to `storage/logs/laravel.log` every minute ("Log output" in [Task schedule](/additional_task_schedule)). After checking, remove the line you added, put `LOG_LEVEL` back to its value before, and run `php artisan config:clear` again (`php artisan config:cache` if you use the cache of the settings). If you add the line with `echo` in SSH, first check that the last line of `.env` ends with a line break (after the installation it may not; then the new value is joined to the last line).

Notes on this way:

- **Always on is required** (step 2). If it is Off, the app is unloaded after 20 minutes without requests, and the WebJob does not run either. Always on is available in the Basic pricing plan and higher.
- A scheduled WebJob runs on only one of the instances, even when the web app runs on several instances (the same task does not run twice).
- When the deployment is connected to source control such as GitHub, you cannot add a WebJob from the portal. In that case, put `run.sh` and `settings.job` in `App_Data/jobs/triggered/exment-schedule/` of the Exment folder and deploy them together.
- Result of our check (Basic B1): most runs finished in 30 seconds to 1 minute, and most of the time the task ran every minute. During heavy work such as a deployment or a restore, a run took about 4 minutes or was aborted. When the service is busy, it may run only every 3 to 4 minutes. Check with (5) above how often it runs on your plan. **If it must run every minute, run `php artisan schedule:run` from cron on a small Linux virtual machine or with Docker.** In that case, files such as attachments kept in `/home` of App Service cannot be read from the other server, so they need to be kept in Azure Blob Storage (step 8).

### 8. Files and sessions (when you scale out)

#### Files
By default, attachments, backups, templates, and plugins are saved under `storage` of the Exment folder (`/home/site/wwwroot/storage`). `/home` is kept when the app restarts and is shared when the web app runs on several instances, so you can use it as it is.  
To keep them in Azure Blob Storage, set it up with the "Azure Blob" steps of [Change the file save place](/additional_file_saveplace).

#### Sessions and cache
When the web app runs on one instance, `SESSION_DRIVER=file` and `CACHE_STORE=file` are fine.  
When you run the web app on several instances (scale out), we recommend keeping sessions and cache in Redis. On Azure, use Azure Managed Redis. For the settings, see "Web server side" of [Change the session and cache driver](/additional_session_cache_driver).

- The PHP environment of App Service includes the Redis extension (phpredis).
- Azure Managed Redis is connected with an encrypted connection (TLS). In Microsoft's tutorial, the port is 10000, and `'scheme' => 'tls',` is added to the Redis connection in `config/database.php`. For Exment, add it to both `default` (used by sessions) and `cache` (used by the cache).

~~~php
        'default' => [
            'scheme' => 'tls',
            'url' => env('REDIS_URL'),
            'host' => env('REDIS_HOST', '127.0.0.1'),
            // (the rest stays as it is)
~~~

### Backup
The PHP environment of App Service includes the `mysql` and `mysqldump` commands (the MariaDB 10.11 client, as of December 2026). In our check, a backup with `php artisan exment:backup` and a restore with `php artisan exment:restore` against MySQL 8.4 both finished without errors (with almost no data: about 2 minutes for the backup and about 4 minutes for the restore). See [Backup](/backup).  
In addition, for the database, use the automatic backups of Azure Database for MySQL (taken every day by default and kept for 7 days; you can change it to 1 to 35 days; you can restore to any point in time). Save attachments and other files by copying `/home/site/wwwroot/storage` separately, or keep them in Azure Blob Storage.

### Update

<figure class="dg" data-dg="azure_update" role="group" aria-label="The flow of updating Exment on Azure">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-n corner">1</i><i class="dg-i i-zip"></i><div class="dg-t"><b>Take a backup</b><small>Also save .env and storage on the server</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-box"></i><div class="dg-t"><b>Prepare the zip of the new Exment</b><small>Leave .env and storage out of the zip</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-upload"></i><div class="dg-t"><b>Deploy the zip to Azure</b><small>If “504” appears, do not retry right away. Check whether it has finished</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">4</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>Run the command in SSH</b><small>php artisan exment:update --force</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-n corner">5</i><i class="dg-i i-check"></i><div class="dg-t"><b>Check</b><small>Is the version the new one?</small><small>Do the screens open?</small></div></div>
</div>
<div class="dg-foot box" style="word-break:keep-all;overflow-wrap:anywhere">If .env and storage are not in the zip, the ones on the server stay as they are.</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">Take a backup first, deploy the zip, and run the command last</figcaption>
</figure>

To update Exment, go on in this order. For details, see also [Update](/update).

1. On the server, make a [backup](/backup). Also save the `.env` and the `storage` folder of the server on your PC.
2. Run `composer update` in the folder on your PC.
3. Zip the contents of the folder on your PC. **Do not put `.env` and the `storage` folder in the zip.** When they are not in the zip, the `.env` and the attachments on the server stay as they are.

~~~
zip -r ../exment-update.zip . -x ".env" "storage/*"
~~~

4. Deploy this zip with the same command as (3) of step 5.
5. Run the following commands in SSH.

~~~
cd /home/site/wwwroot
php artisan exment:update --force
~~~

Note: files that were only in the previous version stay on the server.

## When something goes wrong
For logs, open "Monitoring" → "App Service logs" of the web app, set "Application logging" to File System, and then you can see them in "Log stream". The logs of Exment are also written to `/home/site/wwwroot/storage/logs/laravel.log`.

| Symptom | What to check |
| --- | --- |
| The default page of App Service or 404 appears instead of the Exment screen | Whether the startup command of step 3 is saved, whether `/home/site/wwwroot/default` exists, and whether `default` has LF line endings. Check the startup logs in the log stream |
| "413 Request Entity Too Large" appears | `client_max_body_size` in `default`, and `upload_max_filesize` and `post_max_size` of step 4 |
| After adding `PHP_INI_SCAN_DIR`, everything returns 404 | Whether the value keeps the original folder, separated by `:`, as in `/usr/local/etc/php/conf.d:/home/site/ini` |
| The php.ini values do not change | Whether the .ini file is in `/home/site/ini`, and whether you restarted the web app. SSH does not get the app settings, so `php -i` in SSH does not read `/home/site/ini`. Check with `PHP_INI_SCAN_DIR=/usr/local/etc/php/conf.d:/home/site/ini php -i` |
| "Connections using insecure transport are prohibited" appears | Whether `MYSQL_ATTR_SSL_CA=/etc/ssl/certs/ca-certificates.crt` is in `.env` or app settings |
| An "additional quota" error appears when you select a pricing plan | The number you can use on that subscription (the quota) is 0. Request an increase for App Service in "Quotas" of the portal, or select another pricing plan or region |
| The deployment command ends with "502" or "504" | (3) of step 5. Do not start it again right away; check the result in the deployment logs |
| Cannot connect to the database (timeout) | The network settings of MySQL (access allowed from Azure services, or VNet integration). Firewall changes can take about 5 minutes to take effect |
| The URLs on the screen become http, the design of the screens breaks, or you are sent back after logging in | Whether `APP_URL` is https, and `ADMIN_HTTPS`, `ADMIN_USE_APP_URL`, `ADMIN_TRUST_PROXY_IPS` ([Reverse proxy](/additional_reverse_proxy)) |
| An error such as "No application encryption key has been specified." | Whether `APP_KEY` is in `.env` or app settings |
| Notifications or automatic backups do not run | Whether Always on is On, whether `WEBSITE_SKIP_RUNNING_KUDUAGENT=false`, the WebJob logs, and the log of `EXMENT_DEBUG_MODE_SCHEDULE=true` and `LOG_LEVEL=debug` (step 7) |
| Backup fails | The log in `storage/app/backup-runs`. For the database, you can also use the automatic backups of Azure Database for MySQL ("Backup" above) |
| Files you changed in SSH went back after a restart | Files outside `/home` are not kept. Put settings under `/home`, and copy what is needed at every start with the startup command |
| 404 for `GET /robots933456.txt` appears in the log | App Service uses it to check that the app is running. It is not a problem |
