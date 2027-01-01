# Server settings
This page puts together the settings of the web server and the database that you prepare before installing Exment.  
It is for the infrastructure staff who prepare the server. Follow the steps that fit your environment.

On this page you do the following four things.

1. Prepare a web server ("[Web server](#web-server)" below)
2. Install composer ("[Introduced composer](#introduced-composer)" below)
3. Prepare a database ("[Database](#database)" below)
4. Install the Exment application ("[Installing the application](#installing-the-application)" below)

**First, choose the page for your environment from the table in "[Web server](#web-server)" below.** The page for each environment has the steps up to installing Exment. Follow that page to the end.  
See "Introduced composer" and the sections below it on this page when you need them. On Linux and AWS, see "[Database](#database)" first and prepare an empty database.

<figure class="dg" data-dg="server_order" role="group" aria-label="The order to get the server ready">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-server"></i><div class="dg-t"><b>Web server</b><small>Apache, nginx or IIS, and PHP</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-box"></i><div class="dg-t"><b>composer</b><small>A tool that installs the parts of Exment</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-data"></i><div class="dg-t"><b>Database</b><small>Make an empty one for Exment</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet h main"><i class="dg-n corner">4</i><i class="dg-i i-download"></i><div class="dg-t"><b>Install Exment</b><small>Easy or manual installation</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">5</i><i class="dg-i i-check"></i><div class="dg-t"><b>Check it</b><small>See “Check system requirements”</small></div></div>
</div>
<div class="dg-foot box">If you use “Easy install (rental server)”, you do not need step 2.</div>
<figcaption>Prepare the web server, composer and the database in this order, install Exment, then check that it works</figcaption>
</figure>

The required versions of PHP and the database are in "[Operating environment](#operating-environment)" below.

- <span class="red bold">Note: we do not accept individual inquiries about the installation steps or about building a server. If you need individual help, please use the paid support.</span>
- We do not have manuals for environments that are not in the list below. Thank you for your understanding.

<!-- mv:server_choice -->
**Watch the video (71 seconds)**  
How to choose where to install Exment, and what to prepare in which order.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/server_choice_en.webp" width="1280" height="720" aria-label="Choose a server and get it ready" style="max-width:100%;height:auto"><source src="/media/howto/server_choice_en.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="en" label="English" src="/docs/media/howto/server_choice_en.vtt?v=b1"></video>

<small>Voice: Kokoro (synthetic voice). Data and names on the screens are fictional.</small>
<!-- /mv:server_choice -->

## Web server

<figure class="dg" data-dg="server_where" role="group" aria-label="A diagram to choose where to install Exment">
<div class="dg-row">
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-flag"></i>Just try it first</div>
<div class="dg-node c-teal"><i class="dg-i i-window"></i><div class="dg-t"><b>Your own computer</b><span class="dg-chips"><span>Uses commands</span></span><small>For development and testing</small><small>You need: Windows or Mac, XAMPP</small></div></div>
<div class="dg-node c-teal"><i class="dg-i i-box"></i><div class="dg-t"><b>Docker</b><span class="dg-chips"><span>Uses commands</span></span><small>To run it in containers</small><small>You need: Docker</small></div></div>
</div>
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-globe"></i>Go online with less work</div>
<div class="dg-node c-blue"><i class="dg-i i-upload"></i><div class="dg-t"><b>Rental server</b><span class="dg-chips"><span>Can be done on the screen</span></span><small>To share it without building a server</small><small>You need: a plan with the right PHP and database versions</small></div></div>
</div>
</div>
<div class="dg-row">
<div class="dg-group c-violet"><div class="dg-title"><i class="dg-i i-server"></i>Use your own server</div>
<div class="dg-node c-violet"><i class="dg-i i-terminal"></i><div class="dg-t"><b>Linux</b><span class="dg-chips"><span>Uses commands</span></span><small>For people who can manage Linux</small><small>You need: a server, administrator rights</small></div></div>
<div class="dg-node c-violet"><i class="dg-i i-server"></i><div class="dg-t"><b>Windows Server</b><span class="dg-chips"><span>Uses commands</span></span><small>For people used to Windows servers</small><small>You need: IIS, administrator rights</small></div></div>
</div>
<div class="dg-group c-amber"><div class="dg-title"><i class="dg-i i-cloud"></i>Use the cloud</div>
<div class="dg-node c-amber"><i class="dg-i i-server"></i><div class="dg-t"><b>AWS (one server)</b><span class="dg-chips"><span>Uses commands</span></span><small>To start with a simple setup</small><small>You need: an AWS account</small></div></div>
<div class="dg-node c-amber"><i class="dg-i i-share"></i><div class="dg-t"><b>AWS (redundant)</b><span class="dg-chips"><span>For advanced users</span></span><small>To keep working if one server stops</small><small>You need: an AWS account and network skills</small></div></div>
<div class="dg-node c-amber"><i class="dg-i i-cloud"></i><div class="dg-t"><b>Azure</b><span class="dg-chips"><span>For advanced users</span></span><small>For people who use Azure</small><small>You need: an Azure subscription</small></div></div>
</div>
</div>
<figcaption>Choose by what you want to do.<br>The steps are just below</figcaption>
</figure>

Prepare a web server by one of the following steps.

| When | Steps |
| --- | --- |
| You first want to try it on your own computer (Windows) | [XAMPP construction (development / verification environment) Windows](/install_xampp) |
| You first want to try it on your own computer (Mac) | [XAMPP construction (development / verification environment) Mac](/install_xampp_mac) |
| You want to publish it and use it easily from other members and from smartphones | [Rental server construction](/install_rental) (without SSH: [Easy install (rental server)](/install_rental_easy)) |
| You want to install it on Linux | [Build on Linux (detailed steps)](/install_centos_stream). If you are used to Linux commands: [short steps](/install_linux) |
| You want to install it on IIS of Windows | [Build on IIS](/install_iis) |
| You want it on AWS with one server | [Build on AWS - single server](/install_aws_single) |
| You want it on AWS so that it keeps running when a server stops (redundancy) | [Build on AWS - redundant](/install_aws) / [(For advanced users) Redundancy](/redundant) |
| You want to install it on Azure (for advanced users) | [Build on Azure Web Apps](/install_azure_web_apps) |
| You want to run it with Docker | [Build with Docker](/install_docker) |

Note: when you build an environment with PHP, Apache and MySQL from scratch for development, we recommend XAMPP.

### File permission settings
Of the Exment project folders, the following folders and files need write permission for the user that runs the web server (apache, www-data, etc.).

| Type | File / folder name | Features that need it |
| ---- | ---- | ---- |
| Folder | storage | All features |
| Folder | bootstrap/cache | All features |
| File | .env | Easy installation, restore |
| Folder | config | Easy installation, restore |
| Folder | app | Easy installation |
| Folder | public | Easy installation |
| Folder | resources | Easy installation |

- The permissions for the easy installation are needed only at the time of the installation. If you want stricter permissions, remove the write permission of the folders after the easy installation.
- `.env` and the config cache (`bootstrap/cache/config.php`) hold secrets such as the database password. Make them unreadable for the other users of the server, for example 640 (the [security check](/security_check) checks it).

#### Automatic generation of initial folders
The folder structure and the permissions needed at first can also be made with the following command.

- `--user=`: the user name. If you leave it out, you are asked for it after you run the command
- `--group=`: the group name. If you leave it out, you are asked for it after you run the command
- `--easy=`: 1 when you install Exment with the easy installation. The default is 0
- `--easy_clear=`: 1 to return the folder permissions to the proper ones after the easy installation. The default is 0

```
php artisan exment:setup-dir {--user=} {--group=} {--easy=0} {--easy_clear=0}

# For the manual installation
php artisan exment:setup-dir --user=apache --group=apache
# For the easy installation
php artisan exment:setup-dir --easy=1 --user=apache --group=apache
# To return the folder permissions to the original ones after the easy installation is finished
php artisan exment:setup-dir --easy_clear=1 --user=apache --group=apache
```
Note: `apache` is an example. Change it to the user name and the group name that run your web server.

## Introduced composer
To use Exment, composer must be installed on the web server. composer is used to install the packages that Exment needs and to update Exment.  
See the following pages for how to install it.

- [Official site](https://getcomposer.org/download/)
- [Windows version commentary site](https://weblabo.oscasierra.net/php-composer-windows-install/)
- [Linux version commentary site](https://weblabo.oscasierra.net/php-composer-centos-install/)
- [Mac version commentary site](https://weblabo.oscasierra.net/php-composer-macos-homebrew-install/)

Note: with the [easy install for rental servers](/install_rental_easy), you do not need composer.

## Database
The database of Exment must be one of the following.

- MySQL 8.0 or higher
- MariaDB 10.11 or higher
- SQL Server 13.0.0 or higher (the automatic backup and restore on the screen do not support it; follow [Backup and restore of SQL Server](/backup_sqlserver))

For MySQL and MariaDB, `local_infile` must be ON on the server (`local_infile=1` under `[mysqld]` in my.cnf, or `SET GLOBAL local_infile=1;`). Restore loads the data of the custom tables with `LOAD DATA LOCAL INFILE`; it is OFF by default on MySQL 8, and then the restore stops before it changes the database. Exment turns on the client side (the PDO option `PDO::MYSQL_ATTR_LOCAL_INFILE`) itself. See [MySQL](/install_mysql) and [Backup](/backup).

### Database environment construction
If you have not prepared a database server yet, prepare it first (not needed if you already have one). See the following pages for the steps.

- [MySQL](/install_mysql)
- [SQL Server](/install_sqlserver)

### Create database
In the database you use, create an **empty** database for Exment and a user who can use it.  
You enter the host name, port, database name, user name and password you decided here in "Database Settings" on the installation screen.

Example (MySQL, MariaDB):

~~~sql
CREATE DATABASE exment_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'exment_user'@'localhost' IDENTIFIED BY '(password)';
GRANT ALL PRIVILEGES ON exment_database.* TO 'exment_user'@'localhost';
~~~

Note: when Exment and the database are on different servers, change `localhost` to the IP address of the Exment server.

## Installing the application
When the environment is ready, install the Exment application by one of the following two ways.

| Way | What it is | Steps |
| --- | --- | --- |
| **Easy installation** | You install by following the guidance shown on the web screen | [Easy installation](/quickstart_easy) |
| **Manual installation** | You install by hand, with commands | [Manual installation](/quickstart_manual) |

## Operating environment
### server
- PHP 8.2 or higher (`^8.2.0`). Exment 7.0.0 needs PHP 8.2 or higher, to match the requirements of Laravel 12.
    - <span class="red bold">The security support of PHP 8.2 ended on December 31, 2026.</span> Please update to PHP 8.3 or higher (8.4 recommended). Exment 7.3.x has been checked on PHP 8.3 and 8.4. 7.3.x cannot be installed on PHP 8.5.
    - After updating PHP, run `composer install` in the Exment folder and check that the screens open.
    - A future major version is planned to need PHP 8.3 or higher. When you prepare a new server, choose PHP 8.3 or higher.
- Laravel 12.X (from Exment 7.0.0, the Laravel version changed to 12.X)
- Note: Exment v6.x uses PHP 8.2 and Laravel 10.X.
- Database: one of the following
    - MySQL 8.0 or higher (support for MySQL 8.0 ended in April 2026; for a new server, we recommend MySQL 8.4)
    - MariaDB 10.11 or higher
    - SQL Server 13.0.0 or higher (SQL Server 2016 or higher; extended support for SQL Server 2016 ended on July 14, 2026, so for a new server we recommend a newer version)
- The gd extension of PHP (with FreeType; `imagettftext` must be usable): used for the PDF of 2D barcode labels. Without it, making the label PDF ends in an error. See [2D Barcode settings](/2d_barcode) for how to check and install it.
- The dom, xmlreader, xmlwriter, simplexml, iconv, curl and mbstring extensions of PHP: used by [file sharing in WebDAV](/file_server_webdav) (v7.3.3 or later). Exment already needed all of them for Excel files and PDF (nothing new to install).

### Operation check browser
- Google Chrome
- Microsoft Edge

### Recommended settings
| Item | Recommended | Name in php.ini |
| --- | --- | --- |
| Maximum PHP memory | 512MB or more | `memory_limit` |
| Maximum number of POST items at one time | 10000 or more | `max_input_vars` |
| Maximum file upload size | 10MB (5MB or more) | `upload_max_filesize`, `post_max_size` |
| Number of files in one save | 100 (PHP's default is 20) | `max_file_uploads` |
| Timeout | 180 seconds | `max_execution_time` |

See [Changing PHP settings](/additional_php_ini) for how to change them.

## Check system requirements
You can check on the screen or by a command whether the server meets the requirements of Exment and whether the setting values are enough.

![Install page: check of the system requirements](img/quickstart/setting_windows4.png)

### Confirmation method
You can check in one of the following ways.

- "Check System Requirements" on the installation screen of the [easy installation](/quickstart_easy)
- After the installation, the [Tuning](/tuning) page under "Settings: System" (system administrators only)
- A command ("[Execute from command](#execute-from-command)" below)

### Confirmation item details

#### PHP version
The PHP version that the installed packages need. Use the same version of PHP on the web and in commands (cron, `php artisan`). On rental servers, the `php` of commands is sometimes an older version.

#### Memory usage limit
The upper limit of the memory that can be used to run PHP (recommended: 512MB or more).  
See [Changing PHP settings](/additional_php_ini) for how to change it.

#### Maximum number of POST at one time
The upper limit of the number of POST parameters that PHP can receive at one time (recommended: 10000 or more). Some screens send many items when saving, so we recommend changing this limit.  
See [Changing PHP settings](/additional_php_ini) for how to change it.

#### File upload size limit
The upper limit of the size of a file that can be uploaded (recommended: 5MB or more). The size you need depends on the files you want to manage.  
See [Changing PHP settings](/additional_php_ini) for how to change it.

#### Timeout time
The number of seconds to wait for a process before it times out. If it is short, processes that take time, such as backup and import, can go over this time.  
See [Changing PHP settings](/additional_php_ini) for how to change it.

#### File permissions
Checks whether the file permissions needed to run Exment are there.  
See [File permission settings](#file-permission-settings) above for details.

#### Composer installation
Checks whether Composer, which is used to update Exment, is installed on the web server.  
Note: a warning can appear although composer is installed. The reasons are, for example, that the path of composer is not set for the user that runs the web server, or that the permissions are not enough.  
If composer is installed correctly and the user who actually updates can run it, ignore this warning.  
Note: to set the path of composer, try "To pass the composer path" in [Troubleshooting](/troubleshooting).

#### Backup / Restore
Checks whether the server is set up for backup and restore.  
Note: if you get an error, see "Backup and restore fail" in [Troubleshooting](/troubleshooting).  
Note: if you use SQL Server, this is always a warning. You need to back up and restore by hand. See [Backup and restore of SQL Server](/backup_sqlserver) for the steps.

### Result display
#### Normal
A green check appears.

![Installation screen_Settings](img/quickstart/setting_require1.png)

Press the row to see the details.

![Installation screen_Settings](img/quickstart/setting_require2.png)

#### Warning
A yellow warning mark appears. It is an item we recommend setting, or an item with a point to take care of when you use it. You can go on with the installation.

![Installation screen_Settings](img/quickstart/setting_require3.png)

#### Error
A red cross mark appears. You need to change the settings. While there is an error, you cannot go to the next screen of the installation.

![Installation screen_Settings](img/quickstart/setting_require4.png)

### Execute from command
You can also check the system requirements with the following command. The results of the settings for speed ([Tuning](/tuning)) follow under "== Tuning (optional) ==".

```
php artisan exment:checkrequire
```

## Common problems
| Problem | Where to look |
| --- | --- |
| The browser shows the content of `.env` or a list of files | Make the public folder (document root) of the web server the `public` folder of Exment |
| An error says a file cannot be written | [File permission settings](#file-permission-settings) above; `exment:setup-dir` fixes them |
| The PHP of commands and the PHP of the web are different versions | [PHP version](#php-version). On rental servers, run PHP with its full path |
| It cannot connect to the database | The host name, the port and the rights of the user. For MariaDB, choose "MariaDB" as the database type |

## Next
- [Easy installation](/quickstart_easy)
- [Manual installation](/quickstart_manual)
- [←Back to the installation overview](/quickstart)
