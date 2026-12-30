# Environment construction using rental server
How to install Exment on a rental server. It is an option when you want to build and run an environment easily.  
This page explains the steps for Xserver and for Sakura Internet.

> To install without SSH, by uploading one file, see [Easy install (rental server)](/install_rental_easy).

| Your server | Where to look |
|---|---|
| Xserver | [For Xserver](/install_rental?id=for-xserver) |
| Sakura Internet | [For Sakura Internet](/install_rental?id=for-sakura-internet) |

The rough flow is the same for both.

1. Create a MySQL (database) for Exment
2. Connect to the server by SSH and install composer
3. Install Exment in a folder that is not open to the web
4. Open only the "public" folder of Exment to the web
5. Do the [installation of initial data](/quickstart_easy?id=installation-of-initial-data) in the browser
6. Set up the task schedule (cron)

<figure class="dg" data-dg="rental_shape" role="group" aria-label="The finished setup on a rental server">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Browser</b><small>PC or phone of each user</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-blue"><div class="dg-title"><i class="dg-i i-server"></i>Rental server</div>
<div class="dg-node c-green main"><i class="dg-i i-globe"></i><div class="dg-t"><b>Public folder</b><small>public_html, or inside www</small><small>Shows only “public” of Exment</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-red"><i class="dg-i i-lock"></i><div class="dg-t"><b>Private folder</b><small>Exment itself, settings, attachments</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>Database</b><small>Made in the server's control panel</small></div></div>
</div>
</div>
<figcaption>Only the public folder can be seen from the internet. Settings with passwords stay in a folder that is not public</figcaption>
</figure>

## Points to note when building on a rental server
- Exment requires the following environment.
    1. PHP 8.2 to 8.4 (<span class="red">The security support of PHP 8.2 ended on December 31, 2026.</span> A future major version is planned to need PHP 8.3 or higher. When you prepare a new server, choose PHP 8.3 or higher. Please also check first whether PHP 8.3 or higher can be chosen on the control panel of the rental server)
    1. MySQL 8.0 or higher (recommended: 8.4)  
    or MariaDB 10.11 or higher  
  <span class="red">In particular, the MySQL version of some rental servers does not meet the requirements.  
  Please check first whether your rental server meets them.</span>

- A rental server has a fixed folder that is open to the web (/home/username/www, /public_html, etc.).  
<span class="red bold big">Do not put the folder where Exment is installed directly under this folder. Files that contain the database settings, the mail password and so on would be open to the outside, leading to a fatal information leak.</span>  
The steps on this page open only the folder that should be open to the web. Please publish it exactly as in these steps.

- On a rental server, after connecting by SSH, first install composer, and then install Exment.

- Depending on the environment of the rental server and the versions on the server side, the steps on this page may not work correctly.

- This page only describes the steps to run Exment on a rental server.  
It does not cover general IT knowledge such as SSH, creating a database, or Linux commands. Thank you for your understanding.

## Installation procedure using rental server

### For Xserver
※Operation has been confirmed with the X10 plan.

**(1) Create MySQL**

Create an **empty** MySQL database for Exment in advance. In "MySQL設定" of the server panel, make a database and a user, and give the user access to the database.

Note down these four. You enter them on the installation screen in step (6).

| What to note | Example |
|---|---|
| Host | The name shown in "MySQL設定" |
| Database name | The name of the database you made |
| User name | The name of the user you made |
| Password | The one you chose when you made the user |

**(2) Make the PHP for commands the same version as the control panel**

On Xserver, the PHP version set on the control panel and the PHP version you get when you connect by SSH and run commands can be different.  
So set the PHP version used for commands.

1. On the Xserver control panel, click "PHP Ver. switch".  
Then select the target domain.  
![Xserver settings](img/install/install_xserver2.png)  
![Xserver settings](img/install/install_xserver3.png)  

2. The current version is written in "PHP version switch". Make a note of it.  
![Xserver settings](img/install/install_xserver4.png)  

3. Connect to Xserver by SSH.

4. Look up the PHP versions installed on Xserver with the command below.  
From the result, copy the path of the PHP version you noted. In the example below, replace `8.3.x` with the number you actually see.

~~~ bash
find /opt/php-*/bin -type f -name 'php'

## /opt/php-8.3.x/bin/php ←this one in this example
~~~

5. Create a folder and create a symbolic link to PHP (a symbolic link is like a shortcut that points to a file in another place).

~~~
mkdir -p $HOME/bin
ln -s /opt/php-8.3.x/bin/php $HOME/bin/php
~~~

6. Add one line to the .bashrc file to put this PHP on the path.

~~~ bash
## Add a line break first, only if the file does not end with one
[ -z "$(tail -c1 ~/.bashrc)" ] || echo >> ~/.bashrc

## Add one line to the end of the file
echo 'export PATH=$HOME/bin:$PATH' >> ~/.bashrc

## Apply the change
source ~/.bashrc
~~~

7. Check the PHP version. If it is the version written on the control panel, it is done.

~~~ bash
php --version
~~~

**(3) Install composer**

~~~ bash
cd ~
curl -sS https://getcomposer.org/installer | php -- --install-dir=$HOME/bin/
## Rename
mv $HOME/bin/composer.phar $HOME/bin/composer
## Check
composer --version
# When the version is shown, such as "Composer version 2.…", it is done
~~~

**(4) Install Exment**

<span class="red bold big">Never install directly under the "$HOME/(domain name)/public_html" folder. Files that contain the database settings, the mail password and so on would be open to the outside, leading to a fatal information leak.</span>  
Here, create the "$HOME/(domain name)/laravel" folder and install Exment in it.

~~~ bash
cd ~/(domain name)
mkdir laravel
cd laravel
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip
~~~

**(5) Open only the public folder**

Make "$HOME/(domain name)/public_html" a symbolic link to the "$HOME/(domain name)/laravel/exment/public" folder you just created.  
This way, the Laravel program and the setting values stay outside the folder that is open to the web, and only the public folder of Laravel is in public_html.

<span class="red bold">If a website is already open on this domain, its pages will no longer be shown.</span> Check what is in "public_html" first, and save the files you need. The commands below do not delete the current "public_html"; they keep it under the name "public_html_old".

~~~ bash
## Keep the current public_html under another name
mv $HOME/(domain name)/public_html $HOME/(domain name)/public_html_old
ln -s $HOME/(domain name)/laravel/exment/public $HOME/(domain name)/public_html
~~~

To go back to the former pages, run the commands below. The first line removes only the link; the files of Exment stay.

~~~ bash
unlink $HOME/(domain name)/public_html
mv $HOME/(domain name)/public_html_old $HOME/(domain name)/public_html
~~~

**(6) Continue the installation**

Now you are ready to open Exment.  
Open the site in the browser and follow the steps of ["Installation of initial data" of the easy installation](/quickstart_easy?id=installation-of-initial-data).  
<span class="red bold">Choose "MariaDB" as the database.</span> The databases of Xserver are MariaDB; with "MySQL" it stops with "Your database is MariaDB, but MySQL is selected...".  
※For the first installation, open the URL of the site with "/admin" at the end. If it does not open with "/admin", open it without. The URL after the installation is decided by "Value in front of the URLs" on the installation screen (no "/admin" when it is empty).  


**(7) Set up the task schedule (cron)**

Notifications and automatic backups do not work without cron. Be sure to set it up after the installation.

On Xserver, the PHP for the web (chosen in "PHP Ver. switch" on the control panel) and the PHP you get by typing `php` over SSH or in cron <span class="red bold">are different</span>.

- Over SSH, `php` runs `~/bin/php` (the PHP linked above). Without the link, it runs the server's default PHP, which can be an old version.
- cron does not read `~/.bashrc`. With only `php`, the server's default PHP (8.0, for example) runs, and Exment does not work.

So run artisan commands and cron with **the same PHP version as the control panel, by its full path**.

- Example (PHP 8.3): `/usr/bin/php8.3`, or `/opt/php-8.3.x/bin/php` found by `find` above
- When you change the PHP version on the control panel, change the `~/bin/php` link and the cron path to the same version.

Set the [task schedule](/additional_task_schedule) in "Cron settings" on the Xserver control panel like this (use your own `(server ID)` and `(domain name)`).

~~~
* * * * * cd /home/(server ID)/(domain name)/laravel/exment && nice -n 15 /usr/bin/php8.3 artisan schedule:run >> /dev/null 2>&1
~~~

For the queue ([delayed notifications](/additional_queue)), a rental server cannot keep a worker running all the time. Keep `QUEUE_CONNECTION` in `.env` as `sync` (the value set at installation). If you use `database`, let cron clear the waiting jobs every minute.

~~~
* * * * * cd /home/(server ID)/(domain name)/laravel/exment && nice -n 15 /usr/bin/php8.3 artisan queue:work --stop-when-empty --max-time=50 >> /dev/null 2>&1
~~~


#### Correspondence when upgrading PHP version
To change the PHP version, follow the steps below.

- Exment cannot be accessed while the version is being changed.
- The example below changes from PHP 8.2 to PHP 8.3.
- The steps may differ depending on the environment, when Exment was installed, the version and the installation method.

1. On the Xserver control panel, click "PHP Ver. switch".  
Then select the target domain.

2. In "PHP version switch", switch to the new version and click "Change".  
![Xserver settings](img/install/install_xserver6.png)  

3. Connect to Xserver by SSH.

4. Check the current PHP version with the command below.  
(At this point, the old version is shown.)

~~~ 
php --version
~~~

5. Look up the path of the version selected in "PHP version switch".

~~~ bash
find /opt/php-*/bin -type f -name 'php'

## /opt/php-8.3.x/bin/php  ←this one in this example
~~~

6. Point the symbolic link to PHP to the path you found.

~~~
ln -sfn /opt/php-8.3.x/bin/php $HOME/bin/php
~~~

7. Check the PHP version. If it is the new version, it is done. Change the PHP path in cron to the new version too.

~~~ 
php --version
~~~

### For Sakura Internet
※Operation has been confirmed with the Standard plan.  
※On Sakura Internet, "composer" may stop in the middle of a run.  
So run it with "nice -n 20" in front, like "nice -n 20 composer".  
※Up to Exment 7.3, also add `--ignore-platform-req=ext-sodium` when you run `composer update`, `composer install` or `composer require` in the folder of Exment (example: `nice -n 20 composer update --ignore-platform-req=ext-sodium`), because PHP on the Sakura rental server does not have the sodium extension.  

**(1) Create MySQL**

Create an **empty** MySQL database for Exment in advance. In the control panel, open the databases and add one (character set utf8mb4).

Note down these four. You enter them on the installation screen in step (7).

| What to note | Example |
|---|---|
| Host | `mysqlNNN.db.sakura.ne.jp` shown in the list |
| Database name | The name of the database you made |
| User name | Your account name |
| Password | The one you chose when you made the database |

**(2) Change the folder that is open to the web**

1. In "Domain/SSL settings" of the Sakura Internet control menu, select the domain you want to change.  
![Sakura Internet settings](img/install/install_rental1.png)  

2. In "Target folder of the multi-domain", change the specified folder. Here it is "/exment".  
![Sakura Internet settings](img/install/install_rental2.png)  

**(3) Connect by SSH and set the shell and the path**

1. Connect by SSH with your ID and password.

2. Change the shell.

~~~
which bash
#  /usr/local/bin/bash

chsh -s /usr/local/bin/bash
# Password:  ## Enter the password
# chsh: user information updated
~~~

3. Add one line to .bash_profile.

~~~ bash
## Create .bash_profile first, only if it does not exist (so that .profile is still read)
[ -f ~/.bash_profile ] || echo '[ -f ~/.profile ] && . ~/.profile' > ~/.bash_profile

## Add a line break first, only if the file does not end with one
[ -z "$(tail -c1 ~/.bash_profile)" ] || echo >> ~/.bash_profile

## Add one line to the end of the file
echo 'export PATH=$PATH:$HOME/bin:$HOME/usr/local/bin' >> ~/.bash_profile
~~~

4. Disconnect SSH once, and connect by SSH again.

**(4) Install composer**

~~~ bash
cd ~
mkdir -p usr/local/bin/
curl -sS https://getcomposer.org/installer | php -- --install-dir=usr/local/bin/
## Rename
mv usr/local/bin/composer.phar usr/local/bin/composer
## Check
nice -n 20 composer --version
# When the version is shown, such as "Composer version 2.…", it is done
~~~

**(5) Install Exment**

<span class="red bold big">Never install directly under the "$HOME/www/" folder. Files that contain the database settings, the mail password and so on would be open to the outside, leading to a fatal information leak.</span>  
Here, create the "$HOME/laravel" folder and install Exment in it.

~~~ bash
cd ~
mkdir laravel
cd laravel
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip
~~~

**(6) Open only the public folder**

Create "$HOME/www/exment" as a symbolic link to the "$HOME/laravel/exment/public" folder you just created.  
This way, the Laravel program and the setting values stay outside the folder that is open to the web, and only the public folder of Laravel is in the www folder.

~~~
ln -s $HOME/laravel/exment/public $HOME/www/exment
~~~

**(7) Continue the installation**

Now you are ready to open Exment.  
Open the site in the browser and follow the steps of ["Installation of initial data" of the easy installation](/quickstart_easy?id=installation-of-initial-data).  
※For the first installation, open the URL of the site with "/admin" at the end. If it does not open with "/admin", open it without. The URL after the installation is decided by "Value in front of the URLs" on the installation screen (no "/admin" when it is empty).  



**(8) Set up the task schedule (cron)**

Notifications and automatic backups do not work without cron. Set it up as in the example for "Sakura Internet" on the [Task schedule](/additional_task_schedule) page.  
On Sakura Internet, the `crontab` command cannot be used over SSH. Register it on the control panel, under "スクリプト" (Scripts) → "CRON設定" (CRON settings).

#### Correspondence when upgrading PHP version
To change the PHP version, follow the steps below.

- Exment cannot be accessed while the version is being changed.
- The steps may differ depending on the environment, when Exment was installed, the version and the installation method.

1. On the Sakura Internet control panel, click "Script settings" → "Language version settings".  
![Sakura Internet settings](img/install/install_sakura1.png)  

2. In "PHP version", switch to the new version and click "Save".  
![Sakura Internet settings](img/install/install_sakura2.png)  

3. Connect to Sakura Internet by SSH.

4. Check the PHP version. If it is the new version, it worked.

~~~ bash
php --version
~~~
