# Environment Setup with Linux (detailed steps)
These are the steps to put Exment on a Linux server. You go on step by step, checking each one.  
If you are used to Linux commands, you can also use the [short steps](/install_linux).  
This page starts from installing the web server and builds everything from nothing.

The overall flow is as follows.

1. (If necessary) Prepare MySQL and Redis
2. Put PHP, Apache and composer on the web server
3. Place the Exment files and set the permissions
4. Do the initial installation of Exment in the browser
5. Set the task schedule (cron)

<figure class="dg" data-dg="linux_shape" role="group" aria-label="The finished setup on Linux">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Browser</b><small>PC or phone of each user</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-blue"><div class="dg-title"><i class="dg-i i-server"></i>Linux server</div>
<div class="dg-node c-blue main"><i class="dg-i i-globe"></i><div class="dg-t"><b>Apache and PHP</b><small>Only “public” can be seen from outside</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-violet"><i class="dg-i i-folder"></i><div class="dg-t"><b>Exment</b><small>/var/www/exment</small><small>Attachments are here, too</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>Database</b><small>MySQL. It can be on another server</small></div></div>
</div>
</div>
<figcaption>People use Exment from the browser through the web server. Data goes into the database, files into the Exment folder</figcaption>
</figure>

<!-- mv:server_linux -->
**Watch the video (82 seconds)**  
See the whole flow: from an empty Linux server to your first login.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/server_linux_en.webp" width="1280" height="720" aria-label="Environment Setup with Linux" style="max-width:100%;height:auto"><source src="/media/howto/server_linux_en.mp4" type="video/mp4"><track kind="captions" srclang="en" label="English" src="/docs/media/howto/server_linux_en.vtt"></video>

<small>Voice: Kokoro (synthetic voice). Data and names on the screens are fictional.</small>
<!-- /mv:server_linux -->

## Environment
The steps on this page were made with the following environment.  
- CentOS Stream
- Apache 2.4
- PHP 8.3.x
- MySQL 8

## Notes

- Depending on your environment and versions, you may not be able to set up as written in these steps. Please understand.

- This page only describes the steps to run Exment on Linux.  
General IT knowledge such as SSH, creating a database and Linux commands is not written. Please understand.  

- **These steps assume that you run them with an administrator account. If a user who is not an administrator runs them, add "sudo" to the beginning of the commands**.

- If an error occurs during installation, see [Troubleshooting](/troubleshooting).


## Linux Installation Instructions

### MySQL (Optional)
Do this only if you need it. These are the steps to install MySQL when you build a separate MySQL server.  
Note: when you use an external service such as AWS RDS, the steps on the MySQL server side are not needed.  
Note: the steps have moved to the [MySQL installation procedure](/install_mysql) page.

### Redis (Optional)
Note: the steps have moved to the [Driver change of session cache](/additional_session_cache_driver) page.

### Web Server
Go through the steps in this order. After each step, check that no error is shown.

#### 1. Update the packages and install the tools you need

~~~ bash
dnf -y upgrade
dnf install -y wget firewalld unzip git
~~~

#### 2. Install PHP 8.3

- Add the Remi repository, which provides PHP 8.3, and EPEL, which it needs.

~~~ bash
dnf install epel-release -y
dnf install https://rpms.remirepo.net/enterprise/remi-release-9.rpm -y
dnf install dnf-utils -y
~~~

- Switch to PHP 8.3.

~~~ bash
dnf module reset php -y
dnf module enable php:remi-8.3 -y
~~~

- Check that it has been switched. It is OK if remi-8.3 has [e] in the list.

~~~ bash
dnf module list php
~~~

- Install PHP and the related libraries.

~~~ bash
dnf install php php-cli php-common php-mbstring php-mysqli php-dom php-gd php-zip php-sodium php-process -y
~~~

- Check the version. You are done when "PHP 8.3.…" is shown.

~~~ bash
php -v
~~~

#### 3. Install Apache and start it
The second line makes Apache start by itself when the server is restarted.

~~~ bash
dnf install httpd -y
systemctl enable httpd.service
systemctl start httpd.service
~~~

#### 4. Allow web access in the firewall
Note: change the settings according to the security you need.

~~~ bash
systemctl start firewalld
systemctl enable firewalld
firewall-cmd --add-service=http --zone=public --permanent
firewall-cmd --add-service=https --zone=public --permanent
systemctl reload firewalld
~~~

#### 5. Install composer

~~~ bash
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
mv composer.phar /usr/local/bin/composer
~~~

- Set the SELinux label again, so that Apache can run composer too.

~~~ bash
restorecon /usr/local/bin/composer
~~~

- Let PHP (php-fpm) find composer. Open the settings file, remove the `;` at the start of the line `;env[PATH] = /usr/local/bin:/usr/bin:/bin`, and save.

~~~ bash
vi /etc/php-fpm.d/www.conf
~~~

- Check it. You are done when the version is shown, such as "Composer version 2.…".

~~~ bash
sudo -u apache /usr/local/bin/composer --version
~~~

Note: run composer as an ordinary user or as apache, not as root. As root it asks "Continue as root/super user [yes]?" and waits for an answer.

#### 6. Change the PHP settings
Make a settings file with the values recommended for Exment (see "Recommended settings" in [Server settings](/server?id=recommended-settings)).  
Also edit this file when you change the memory amount, the timeout time and so on described in [PHP setting value change](/additional_php_ini).

~~~ bash
tee /etc/php.d/99-exment.ini <<'EOF'
memory_limit = 512M
max_input_vars = 10000
upload_max_filesize = 10M
post_max_size = 10M
max_file_uploads = 100
max_execution_time = 180
EOF
~~~

#### 7. Publish only the "public" folder of Exment
Make a settings file for Apache. <span class="red bold">Only the `public` folder of Exment is published on the web.</span> If you publish the `exment` folder, the settings file with the passwords (.env) can be read from outside.

~~~ bash
tee /etc/httpd/conf.d/exment.conf <<'EOF'
<VirtualHost *:80>
  DocumentRoot /var/www/exment/public
  <Directory /var/www/exment/public>
    AllowOverride All
    Require all granted
  </Directory>
</VirtualHost>
EOF
~~~

#### 8. (Recommended) Add the login user to the apache group
Then the login user can edit the files in the exment folder. The group takes effect after you reconnect by SSH.  
Note: replace `(login user name)` with your own user name.

~~~ bash
usermod -aG apache (login user name)
~~~

#### 9. (Only if the database is on another server) Install the mysql command
Exment uses the commands `mysql` and `mysqldump`, for example for backups. If you install MySQL on the same server, skip this step.

- Add the MySQL repository.

~~~ bash
rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023
dnf clean packages
dnf update -y
~~~

- Check that `mysql-community-client` is found.

~~~ bash
dnf search mysql-community-client
~~~

- Install it.

~~~ bash
dnf -y install mysql-community-client
~~~

If "Error: Unable to find a match: mysql-community-client" is shown, run the following command and then install again.

~~~ bash
dnf -y module disable mysql
~~~

#### 10. Place the Exment files
Download the latest Exment and extract it.  
Note: these are the steps of the easy installation. For a manual installation, place the files by following the [manual installation](/quickstart_manual) page.

~~~ bash
cd /var/www
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip -f
cd exment
~~~

#### 11. Set the file permissions

- Change the owner of the folder to the user that runs Apache (apache).

~~~ bash
chmod 0775 /var/www/exment
chown -R apache:apache /var/www/exment
~~~

- Give permissions to the folders Exment writes to. Run **only one** of the two, depending on how you install.  
You are asked for the user name and the group name. `[apache]` is shown, so just press Enter twice.

~~~ bash
# For the easy installation
php artisan exment:setup-dir --easy=1
~~~

~~~ bash
# For the manual installation
php artisan exment:setup-dir
~~~

- Restart Apache and PHP (php-fpm).

~~~ bash
systemctl restart php-fpm httpd
~~~

#### 12. Add the SELinux settings
SELinux is a security function of Linux that limits where Apache can write and connect. <span class="red bold">You do not need to turn it off.</span> Add only what Exment needs.  
Note: if `getenforce` answers "Disabled", skip this step.

- Install the commands used for the settings.

~~~ bash
dnf install -y policycoreutils-python-utils
~~~

- Allow writing to the two folders Exment always writes to. This is needed to save logs, attachments, plugins and so on.

~~~ bash
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/storage(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/bootstrap/cache(/.*)?"
~~~

- (Only for the easy installation) Allow writing to the places used only during the installation. You take this back in step 14.

~~~ bash
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/\.env"
~~~

- Apply the settings so far to the files.

~~~ bash
restorecon -R /var/www/exment
~~~

- Allow the connection to the database. This is needed even when the database is on the same server.

~~~ bash
setsebool -P httpd_can_network_connect_db on
~~~

- (Only if necessary) If you use functions that connect to the outside by https, such as webhooks or the Exment news on the top page, allow connections to the outside too.

~~~ bash
setsebool -P httpd_can_network_connect on
~~~

#### 13. Do the initial installation in the browser
Open `http://(IP address of the server)/admin` in the browser of your own PC. When the installation screen is shown, follow the steps of the [easy installation](/quickstart_easy). If it does not open with `/admin`, open it without.

#### 14. (Only for the easy installation) Put the permissions back
When the initial installation is finished, run the following commands. They put back the permissions that are needed only during the installation.  
You are asked for the user name and the group name here too. Press Enter twice.

~~~ bash
cd /var/www/exment
php artisan exment:setup-dir --easy_clear=1
~~~

Also remove the SELinux permissions that are needed only during the installation.

~~~ bash
semanage fcontext -d "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -d "/var/www/exment/\.env"
restorecon -R /var/www/exment
~~~

Note: before you restore a backup from the screen, add the permissions for "the places used only during the installation" in step 12 again.

#### 15. Set the permission of the settings file
Make the settings file (`.env`) unreadable to other people.

~~~ bash
chmod 640 /var/www/exment/.env
~~~

#### 16. Set the task schedule (cron)
Notifications and automatic backups do not run unless cron is set. Set it by following the [Task schedule](/additional_task_schedule) page.

## When it does not work

| What you see | What to check |
| --- | --- |
| No answer when you open it in the browser | The firewall settings in step 4. On a cloud server, also allow port 80 in the settings of the cloud (such as the security group of AWS) |
| The test page of Apache is shown instead of Exment | The contents of the settings file in step 7, and whether you ran `systemctl restart httpd` after making it |
| "Permission denied", or an error that .env cannot be written | The permissions in step 11 and the SELinux settings in step 12 |
| "Could not confirm the installation of Composer." is shown | `restorecon` in step 5, and the setting `env[PATH]` in www.conf. After correcting them, run `systemctl restart php-fpm` |
| The version shown by `php -v` is not 8.3 | Start again from "Switch to PHP 8.3" in step 2 |
| It cannot connect to the database | The host name, the port and the permissions of the user, and the `setsebool` setting in step 12. If the database is MariaDB, select "MariaDB" as the type |

For other errors, see [Troubleshooting](/troubleshooting).
