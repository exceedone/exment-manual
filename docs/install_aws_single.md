# Environment construction with AWS - single configuration
These are the steps to put Exment on Amazon Linux 2023 of AWS.  
They start from installing the web server and build everything from nothing.  
These steps are for **a simple configuration with one web server**.  
Note: for a redundant AWS configuration (with several web servers), see [Environment construction with AWS - redundant configuration](/install_aws).

<figure class="dg" data-dg="aws_single_shape" role="group" aria-label="The finished setup on AWS with one server">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Browser</b><small>PC or phone of each user</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-amber"><div class="dg-title"><i class="dg-i i-cloud"></i>AWS</div>
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>One web server (EC2)</b><small>Apache, PHP, Exment</small><small>Attachments are on this server, too</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>Database</b><small>Another server, such as Amazon RDS</small></div></div>
</div>
</div>
<figcaption>There is one web server. If it stops, Exment stops. To keep it running, see the page on the redundant configuration</figcaption>
</figure>

<figure class="dg" data-dg="aws_single_flow" role="group" aria-label="The flow of putting Exment on AWS">
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-n corner">1</i><i class="dg-i i-cloud"></i><div class="dg-t"><b>Make the servers</b><small>Web server (EC2)</small><small>Database (such as Amazon RDS)</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h main"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>Install what is needed</b><small>Apache, PHP, Composer</small><small>Put the files of Exment on the server</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet"><i class="dg-n corner">3</i><i class="dg-i i-window"></i><div class="dg-t"><b>Do the initial setup</b><small>Open /admin in a browser</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-n corner">4</i><i class="dg-i i-check"></i><div class="dg-t"><b>The dashboard opens</b><small>On the server, put the file permissions back</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal"><i class="dg-n corner">5</i><i class="dg-i i-shield"></i><div class="dg-t"><b>Backup and checks</b><small>Make a backup</small><small>See the Security Check and Tuning screens</small></div></div>
</div>
<div class="dg-foot box">The settings for HTTPS, mail and scheduled tasks (cron) are not part of this flow.</div>
<figcaption>Steps 1 and 2 are done on the AWS screens and with commands. From step 3, you mainly use the browser</figcaption>
</figure>

## Environment
The steps on this page were made with the following environment.
- Amazon Linux 2023
    - The latest Amazon Linux 2023 AMI (64-bit (x86))
    - Instance type : any (example : t3.micro)
- Apache 2.4.x
- PHP 8.3.x (php-fpm)
- MySQL 8.4.x (on another server, such as Amazon RDS)


## Important point

- Depending on your environment and versions, you may not be able to set up as written in these steps. Please understand.

- This page only describes the steps to run Exment on Linux.  
General IT knowledge such as SSH, creating a database and Linux commands is not written. Please understand.

- If an error occurs during installation, see [Troubleshooting](/troubleshooting).

- These steps are based on the [AWS tutorial](https://docs.aws.amazon.com/linux/al2023/ug/ec2-lamp-amazon-linux-2023.html).


## Installation instructions using Linux

### MySQL (optional)
Do this only if you need it. These are the steps to install MySQL when you build a separate MySQL server.  
Note: when you use an external service such as AWS RDS, the steps on the MySQL server side are not needed.  
Note: the steps have moved to the [MySQL installation procedure](/install_mysql) page.

### Redis (optional)
Note: the steps have moved to the [Driver change of session cache](/additional_session_cache_driver) page.


### Web server

- Run the following commands to bring the packages up to date and install the required software.

~~~
sudo dnf -y update
sudo dnf -y install httpd wget unzip mariadb1011-client-utils
sudo dnf -y install php8.3 php8.3-fpm php8.3-mysqlnd php8.3-pdo php8.3-gd php8.3-mbstring php8.3-xml php8.3-intl php8.3-zip php8.3-bcmath php8.3-opcache php8.3-sodium
~~~

Note: PHP 8.3 is installed to match the requirements of Exment 7.3 ([Server](/server?id=operating-environment)). `mariadb1011-client-utils` gives the `mysql` and `mysqldump` commands (Exment uses them for backups). These commands are needed even when MySQL is not installed on the same server.

- Run the following commands to start php-fpm and Apache and set them to start automatically.  
On Amazon Linux 2023, Apache runs PHP through php-fpm.

~~~
sudo systemctl start php-fpm httpd
sudo systemctl enable php-fpm httpd
~~~

- Create swap space (disk space used when memory is not enough).

~~~
sudo dd if=/dev/zero of=/swapfile bs=1M count=1024
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
~~~

- Make the swap space be used after the server is restarted, too.

~~~
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
~~~

- Install composer.

~~~
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
sudo mv composer.phar /usr/local/bin/composer
~~~

- Let PHP (php-fpm) find composer. Open the settings file, remove the `;` at the start of the line `;env[PATH] = /usr/local/bin:/usr/bin:/bin`, save, and restart php-fpm.

~~~
sudo vi /etc/php-fpm.d/www.conf
~~~

~~~
sudo systemctl restart php-fpm
~~~

- Change the PHP setting values to the values recommended for Exment ("Recommended settings" of [Server](/server?id=recommended-settings)). The values of OPcache (it makes PHP faster) are set as recommended on the [Tuning](/tuning) page, too. Make a settings file with the following commands and restart php-fpm.  
Edit this file also when you change the memory amount, the timeout time and so on described in [PHP setting value change](/additional_php_ini).

~~~
sudo tee /etc/php.d/99-exment.ini <<'EOF'
memory_limit = 512M
max_input_vars = 10000
upload_max_filesize = 10M
post_max_size = 10M
max_file_uploads = 100
max_execution_time = 180
opcache.memory_consumption = 256
opcache.interned_strings_buffer = 16
opcache.max_accelerated_files = 20000
EOF
sudo systemctl restart php-fpm
~~~

- Edit httpd.conf.

~~~
sudo vi /etc/httpd/conf/httpd.conf

# Add the following to the end

<VirtualHost *:80>
  DocumentRoot /var/www/exment/public
  <Directory /var/www/exment/public>
    AllowOverride All
    Require all granted
  </Directory>
</VirtualHost>
~~~

- Restart apache.

~~~
sudo systemctl restart httpd
~~~

- Set the file permissions. Run the following command.

~~~
# Add the ec2-user user to the apache group
sudo usermod -a -G apache ec2-user
~~~

- Place Exment on the server. Download the latest Exment file and extract it.  
Note: these are the steps of the easy installation. For a manual installation, place it by following the [manual installation](/quickstart_manual) page.

~~~
cd /var/www
sudo wget https://exment.net/downloads/en/exment.zip
sudo unzip exment.zip
sudo rm exment.zip -f
cd exment
~~~

- Set the file permissions. Run the following commands.

~~~
# Add the minimum permissions
sudo chmod 0775 /var/www/exment
sudo chown -R ec2-user:apache /var/www/exment

# Run the following command to give the permissions of the folders. Do 1 or 2
# 1. For the easy installation
sudo php artisan exment:setup-dir --easy=1
# 2. For a manual installation
sudo php artisan exment:setup-dir
~~~

Note: `exment:setup-dir` asks for the user name and the group name. If `[ ]` shows `ec2-user` and `apache`, press Enter twice without typing anything.

- In the browser of your own PC, open the IP address of the web server you made and finish the initial installation of Exment. The address to open is `http://(IP address of the server)/admin`. If it does not open with `/admin`, open it without.  
Note: when the check of the system requirements shows only warnings, clicking the button to go on shows "Some items are warning. Are you sure you want to install?". Read the warnings, and if they are fine, press OK and go on.

- Note: if you installed by the easy installation, run the following command when the initial installation is finished. It puts back the permissions that are needed only during installation.

~~~
cd /var/www/exment
sudo php artisan exment:setup-dir --easy_clear=1
~~~

- When the initial installation is finished, make the settings file (`.env`) unreadable to other people.

~~~
cd /var/www/exment
sudo chmod 640 .env
~~~


#### When changing web server settings
- When you have updated Exment, updated PHP files or changed setting values, run the following command. PHP runs on php-fpm, so restart php-fpm.

~~~
sudo systemctl restart php-fpm
~~~



## Correspondence when upgrading PHP version
When you change the PHP version, upgrade by the following steps.  
Note: Exment cannot be accessed during the upgrade work.  
Note: the example below is the steps for updating from PHP 8.2 to PHP 8.3 on Amazon Linux 2023. For other versions, the steps are the same: read "8.2" and "8.3" in the commands as your versions.  
Note: on Amazon Linux 2023, each PHP version has its own packages (php8.2, php8.3 and so on). Only one version can be installed at a time, so remove the old version before installing the new one.  
Note: a server on Amazon Linux 2 cannot be changed to Amazon Linux 2023 as it is. Create a new Amazon Linux 2023 server, install Exment with the steps on this page, and then move the data with [Backup](/backup).  
Note: the way to upgrade may differ depending on the environment, the time of installation, the version and the way of installation.  

- Check the current PHP version and the installed PHP packages.

~~~
php -v
rpm -qa 'php*'
~~~

- Remove the installed PHP 8.2 packages.  
Note: the setting values written in `/etc/php.d/99-exment.ini` stay after the removal.

~~~
sudo dnf -y remove 'php8.2*'
~~~

- Install PHP 8.3 and the required extensions.

~~~
sudo dnf -y install php8.3 php8.3-fpm php8.3-mysqlnd php8.3-pdo php8.3-gd php8.3-mbstring php8.3-xml php8.3-intl php8.3-zip php8.3-bcmath php8.3-opcache php8.3-sodium
~~~

- Check that the PHP version is 8.3.X.

~~~
php -v
~~~

- Run the following commands. Removing php-fpm also turns off its automatic start, so turn it on again.

~~~
sudo systemctl enable php-fpm
sudo systemctl restart php-fpm
sudo systemctl restart httpd
~~~
