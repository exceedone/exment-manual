# Server settings
This page puts together the settings of the web server and the database that you prepare before installing Exment.  
It is for the infrastructure staff who prepare the server. Follow the steps that fit your environment.

On this page you do the following four things.

1. Prepare a web server ("[Web server](#web-server)" below)
2. Install composer ("[Introduced composer](#introduced-composer)" below)
3. Prepare a database ("[Database](#database)" below)
4. Install the Exment application ("[Installing the application](#installing-the-application)" below)

The required versions of PHP and the database are in "[Operating environment](#operating-environment)" below.

- <span class="red bold">Note: we do not accept individual inquiries about the installation steps or about building a server. If you need individual help, please use the paid support.</span>
- We do not have manuals for environments that are not in the list below. Thank you for your understanding.

## Web server
Prepare a web server by one of the following steps.

| When | Steps |
| --- | --- |
| You first want to try it on your own computer (Windows) | [XAMPP construction (development / verification environment) Windows](/install_xampp) |
| You first want to try it on your own computer (Mac) | [XAMPP construction (development / verification environment) Mac](/install_xampp_mac) |
| You want to publish it and use it easily from other members and from smartphones | [Rental server construction](/install_rental) (without SSH: [Easy install (rental server)](/install_rental_easy)) |
| You want to install it on Linux (CentOS Stream and so on) | [Build on Linux](/install_centos_stream) (if you built it on CentOS 8, see [here](/install_linux)) |
| You want to install it on IIS of Windows | [Build on IIS](/install_iis) |
| You want it on AWS with one server | [Build on AWS - single server](/install_aws_single) |
| You want it on AWS so that it keeps running when a server stops (redundancy) | [Build on AWS - redundant](/install_aws) / [(For advanced users) Redundancy](/redundant) |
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
php artisan exment:setup-dir
# For the easy installation
php artisan exment:setup-dir --easy=1
# To return the folder permissions to the original ones after the easy installation is finished
php artisan exment:setup-dir --easy_clear=1
```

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

## Installing the application
When the environment is ready, install the Exment application by one of the following two ways.

| Way | What it is | Steps |
| --- | --- | --- |
| **Easy installation** | You install by following the guidance shown on the web screen | [Easy installation](/quickstart_easy) |
| **Manual installation** | You install by hand, with commands | [Manual installation](/quickstart_manual) |

## Operating environment
### server
- PHP 8.2 or higher (`^8.2.0`). Exment 7.0.0 needs PHP 8.2 or higher, to match the requirements of Laravel 12.
    - <span class="red bold">The security support of PHP 8.2 ends on December 31, 2026.</span> Please update to PHP 8.3 or higher (8.4 recommended). Exment 7.3.x has been checked on PHP 8.3 and 8.4. 7.3.x cannot be installed on PHP 8.5.
    - After updating PHP, run `composer install` in the Exment folder and check that the screens open.
    - A future major version is planned to need PHP 8.3 or higher. When you prepare a new server, choose PHP 8.3 or higher.
- Laravel 12.X (from Exment 7.0.0, the Laravel version changed to 12.X)
- Note: Exment v6.x uses PHP 8.2 and Laravel 10.X.
- Database: one of the following
    - MySQL 8.0 or higher
    - MariaDB 10.11 or higher
    - SQL Server 13.0.0 or higher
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
