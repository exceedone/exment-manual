# Installation procedure (manual installation)
How to install Exment manually, one command at a time.  
※If you are not sure which to use, we recommend the [easy installation](/quickstart_easy) from the zip. It does not need composer.  
※This page describes the installation procedure for Exment v7.0.0 or later. In Exment v6.x or earlier (Laravel10.X, admin library laravel-admin), the Laravel version and the packages to install differ. For the differences between v6.x and v7.0.0, see [Update procedure v7.0.0](/update/v7_0_0).  

## Flow of the installation
1. **Prepare the server** (web server and database)
2. **Create a Laravel project**
3. **Change `.env`** (database, language, time zone and so on)
4. **Install Exment**
5. **Run the commands**
6. **Do the initial settings**

<span class="red bold">Be sure to change `.env` (3) before step 4.</span>

<figure class="dg" data-dg="manual_order" role="group" aria-label="Order of the manual installation">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-server"></i><div class="dg-t"><b>Prepare the server</b><small>Web server and database</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>Create a Laravel project</b><small>With the composer command</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-pencil"></i><div class="dg-t"><b>Change .env</b><small>Database, language, time zone</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet h"><i class="dg-n corner">4</i><i class="dg-i i-download"></i><div class="dg-t"><b>Install Exment</b><small>composer require</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">5</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>Run the commands</b><small>php artisan exment:install and others</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">6</i><i class="dg-i i-check"></i><div class="dg-t"><b>Do the initial settings</b><small>In the browser</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Do step 4 after step 3</b><span class="dg-chips"><span>Good</span></span><small>Set the database in .env to the one you use, and then install Exment</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>Do step 4 before step 3</b><span class="dg-chips"><span>Avoid</span></span><small>The database is still the default, sqlite, so an error is shown</small></div></div>
</div>
<figcaption>Steps 3 and 4 are easy to mix up. Always change .env before you install Exment</figcaption>
</figure>

## important point
- If an error occurs during installation, please refer to [Troubleshooting](/troubleshooting).
- ※We are very sorry, but at present we do not accept individual inquiries about the installation procedure or server construction. If you would like individual support, please request paid support.

## Server settings
If you have not built a server yet, prepare a web server and a database server.  
For how to build them, see [here](/server).


## Exment app settings
When the server is ready, set up the Exment app.

### Laravel installation (project creation)
- On the command line, run the following commands.  
※The folder of the created project is called the "root directory" in this manual.  
※Exment currently supports Laravel version 12.X only. Please do not install on any other version.  

~~~
composer create-project "laravel/laravel=12.*" (Project name)
cd (Project name)
composer config audit.ignore PKSA-2q83-1815-s24b
~~~

- `composer config audit.ignore PKSA-2q83-1815-s24b` is needed with Composer 2.9 or later. The security check of dependencies in Composer 2.9 or later blocks the old PDF library that Exment uses (tecnickcom/tcpdf 6) because of the advisory `PKSA-2q83-1815-s24b`, and the later `composer require exceedone/exment` stops with an error. The advisory is about loading files from the internet into a PDF; Exment does not use that feature. This command skips only this one advisory. It is no longer needed once Exment moves to the new PDF library.


### .env change

Open ".env" and add or change the contents below.

- <span class="red bold">Change .env before "Exment installation" below.</span> In the default settings of Laravel12, the database is "sqlite". If you install Exment before the change, an error is shown.
- <span class="red bold">In particular, check the following values.</span>

| Item | Description |
|---|---|
| DB_CONNECTION | The value differs depending on whether your database is MySQL, MariaDB or SQL Server |
| Prefix of the table names (DB_PREFIX) | Cannot be used. Leave it empty, also `prefix` in `config/database.php` |
| APP_TIMEZONE, APP_LOCALE | The language and the time zone. Set the values before the installation |
| APP_ENV, APP_DEBUG | On a site in actual use (production), set `APP_ENV=production` and `APP_DEBUG=false`. With `APP_DEBUG=true`, the details of errors are shown on the screen |
| SESSION_DRIVER, CACHE_STORE, QUEUE_CONNECTION | The session, cache and queue settings. Change them to the values below (see right below for the reason) |

- In Laravel12, the default value of the session, the cache and the queue is "database". With these defaults, opening the screen before the installation causes an error. Also, notifications such as sending e-mails stay in the queue and are not executed.
- To make it work in the same way as v6.x or earlier (Laravel10), change them to the values below. To use the queue, see [Delayed execution of notification processing](/additional_queue).
- The example below is for MySQL. Change `APP_URL` and the values that start with `DB_` to match your environment. If `.env` already has a line with the same name, change that line (if the line starts with `#`, remove the `#`).

~~~
# Required items below --------------------
# Basic settings
APP_URL=http://XXXX.com # URL to access the site. "admin" is not needed

# Settings for a production site. Details of errors are not shown on the screen
APP_ENV=production
APP_DEBUG=false

# Change the database settings
# Write only one DB_CONNECTION line.
# mysql for MySQL, mariadb for MariaDB, sqlsrv for SQL Server
DB_CONNECTION=mysql

DB_HOST=127.0.0.1 #Database host name
DB_PORT=3306 #Database port number (the default of SQL Server is 1433)
DB_DATABASE=homestead #Database name for Exment
DB_USERNAME=homestead #Database user name for Exment
DB_PASSWORD=secret #Database password for Exment

# Language and time zone settings (the example is Japanese and Japan time). Set by copy and paste
APP_TIMEZONE=Asia/Tokyo
APP_LOCALE=ja

# Session, cache and queue settings. Change them from the Laravel12 default (database)
SESSION_DRIVER=file
CACHE_STORE=file
QUEUE_CONNECTION=sync


# Optional items below --------------------

# For https communication, remove the "# " at the start of the next line
# ADMIN_HTTPS=true

# Cost (rounds) of bcrypt password hashing. Optional: the default is 12.
# OWASP recommends 10 or more. Set it only when you want to change the default.
# Passwords hashed with another cost are re-hashed automatically at the user's next login.
# https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
BCRYPT_ROUNDS=12
~~~


### Exment installation
- In the root directory, run the following commands.  
※The admin library "exceedone/exment-admin-core" is installed automatically as a dependency of Exment. You do not need to install it separately.

~~~
composer config --no-plugins allow-plugins.kylekatarnls/update-helper true
composer require exceedone/exment=^7.0 -W

# If you want to specify the version of Exment, run the following instead. Example: v7.0.0
composer require exceedone/exment=7.0.0 -W
~~~


### Command execution
- Run the following commands.

~~~
php artisan vendor:publish --provider="Exceedone\Exment\ExmentServiceProvider"
php artisan passport:keys
php artisan exment:install
~~~

## Setting completed
After the installation is finished, continue with the [initial settings](/first_setting).  


## Other initial settings
With the work so far, you can start using Exment. However, some functions may need additional settings.  
Please check the link below.  
- [Additional settings](/quickstart_more)



[← Return to Installation - Overview](/quickstart)
