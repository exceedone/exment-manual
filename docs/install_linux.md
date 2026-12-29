# Environment construction using Linux (short steps)
These are the steps to put Exment on a Linux server. They are short steps for people who are used to Linux commands.  
If this is your first time, or you want to check each step as you go, see the [detailed steps](/install_centos_stream).  
This page starts from installing the web server and builds everything from nothing.

The overall flow is as follows.

1. (If necessary) Prepare MySQL and Redis
2. Put PHP, Apache and composer on the web server
3. Place the Exment files and set the permissions
4. Do the initial installation of Exment in the browser

## Environment
The steps on this page were made with the following environment.  
- AlmaLinux 9.9, Rocky Linux 9.9 (compatible with Red Hat Enterprise Linux 9)
- Apache 2.4.62
- PHP 8.3.x (Remi repository)
- MySQL 8.4

## Important point

- Depending on your environment and versions, you may not be able to set up as written in these steps. Please understand.

- This page only describes the steps to run Exment on Linux.  
General IT knowledge such as SSH, creating a database and Linux commands is not written. Please understand.  

- **These steps assume that you run them with an administrator account. If a user who is not an administrator runs them, add "sudo" to the beginning of the commands**.

- If an error occurs during installation, see [Troubleshooting](/troubleshooting).


## Installation instructions using Linux

### MySQL (optional)
Do this only if you need it. These are the steps to install MySQL when you build a separate MySQL server.  
Note: when you use an external service such as AWS RDS, the steps on the MySQL server side are not needed.  
Note: the steps have moved to the [MySQL installation procedure](/install_mysql) page.

### Redis (optional)
Note: the steps have moved to the [Driver change of session cache](/additional_session_cache_driver) page.

### Web server
- First, bring the current packages up to date and install the required libraries.  

~~~
dnf -y upgrade
dnf install -y wget firewalld unzip git
~~~


- Install the configuration package of the Remi repository and the EPEL needed to use it.

~~~
dnf install -y https://dl.fedoraproject.org/pub/epel/epel-release-latest-9.noarch.rpm  
dnf install -y https://rpms.remirepo.net/enterprise/remi-release-9.rpm
~~~

- Switch the repository used for the php packages.

~~~
dnf module reset php -y
dnf module enable php:remi-8.3 -y
~~~

- Check the list of the PHP packages in use now and the ones available.  
It is OK if remi-8.3 has [e].

~~~
dnf module list php
~~~

- Install Apache, php and the related libraries.

~~~
dnf install -y httpd php php-cli php-common php-fpm php-mbstring php-mysqlnd php-xml php-gd php-zip php-sodium php-intl php-bcmath php-opcache php-process
~~~

- Check that the PHP version is 8.3.  

~~~
php -v
~~~

- Start php-fpm and Apache, and set them to start automatically.  
On RHEL 9 and compatible OSs, Apache runs PHP through php-fpm.

~~~
systemctl enable php-fpm httpd
systemctl start php-fpm httpd
~~~

- Set the firewall.  
Note: change the settings according to the security you need.

~~~
systemctl start firewalld
systemctl enable firewalld
firewall-cmd --add-service=http --zone=public --permanent
firewall-cmd --add-service=https --zone=public --permanent
systemctl reload firewalld
~~~

- Install composer.  

~~~
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
mv composer.phar /usr/local/bin/composer

# Put the SELinux label back
restorecon /usr/local/bin/composer
~~~

- Edit php.ini as you need.  
In particular, edit this file when you change the memory amount, the timeout time and so on described in [PHP setting value change](/additional_php_ini).

~~~
vi /etc/php.ini
~~~

- Edit httpd.conf.

~~~
vi /etc/httpd/conf/httpd.conf

# Add the following to the end

<VirtualHost *:80>
  DocumentRoot /var/www/exment/public
  <Directory /var/www/exment/public>
    AllowOverride All
    Require all granted
  </Directory>
</VirtualHost>
~~~

- Restart php-fpm and Apache. When you change php.ini, you also need to restart php-fpm.

~~~
systemctl restart php-fpm httpd
~~~

- (Recommended) Add the login user to the apache group. Then the login user can freely edit the files in the exment folder. The group takes effect after you reconnect by SSH.  
Note: replace `(login user name)` with your own user name.

~~~
usermod -aG apache (login user name)
~~~

- **(Only if MySQL is not installed on the same server)**  
Even when MySQL is not installed on the same server, the mysql client must be installed so that the mysql command can be run.  
Note: if you install MySQL on the same server, skip this step.

~~~
rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023

# Install mysql-community-client
dnf -y install mysql-community-client
~~~


- Place Exment on the server. Download the latest Exment file and extract it.  
Note: these are the steps of the easy installation. For a manual installation, place it by following the [manual installation](/quickstart_manual) page.

~~~
cd /var/www
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip -f
cd exment
~~~

- Set the file permissions. Run the following commands.

~~~
# Add the minimum permissions
chmod 0775 /var/www/exment
chown -R apache:apache /var/www/exment

# Run the following command to give the user and group permissions of the folders. Do 1 or 2
# Note: if the permissions are not enough, run it with stronger permissions, for example by adding sudo
# 1. For the easy installation
php artisan exment:setup-dir --easy=1 --user=apache --group=apache
# 2. For a manual installation
php artisan exment:setup-dir --user=apache --group=apache
~~~

- Leave SELinux (a security function of Linux that limits where Apache can write and connect) turned on, and add the permissions Exment needs.  
Note: if `getenforce` answers "Disabled", skip this step.

~~~
dnf install -y policycoreutils-python-utils

# Allow writing to the folders Exment always writes to
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/storage(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/bootstrap/cache(/.*)?"

# Only for the easy installation: allow writing to the places used only during the installation
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/\.env"

# Apply the settings to the files
restorecon -R /var/www/exment

# Allow the connection to the database (needed even when it is on the same server)
setsebool -P httpd_can_network_connect_db on
~~~

- (Only if necessary) If you use functions that connect to the outside by https, such as webhooks or the Exment news on the top page, allow connections to the outside too.

~~~
setsebool -P httpd_can_network_connect on
~~~

- In the browser of your own PC, open the IP address of the web server you made and finish the initial installation of Exment. The address to open is `http://(IP address of the server)/admin`. If it does not open with `/admin`, open it without.

- Note: if you installed by the easy installation, run the following command when the initial installation is finished. It puts back the permissions that are needed only during installation.

~~~
cd /var/www/exment
php artisan exment:setup-dir --easy_clear=1 --user=apache --group=apache

# Remove the SELinux permissions that are needed only during the installation
semanage fcontext -d "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -d "/var/www/exment/\.env"
restorecon -R /var/www/exment
~~~

Note: if SELinux is "Disabled", the lines with `semanage` and `restorecon` are not needed.
Note: before you restore a backup from the screen, add the permissions for "the places used only during the installation" again.

- Make the settings file (`.env`) unreadable to other people.

~~~
chmod 640 /var/www/exment/.env
~~~
