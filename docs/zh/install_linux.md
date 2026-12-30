# 用 Linux 搭建环境（简短步骤）
这是在 Linux 服务器上安装 Exment 的步骤。这是面向熟悉 Linux 命令的用户的简短步骤。  
第一次安装的用户，或想一步一步确认着进行的用户，请看[详细步骤](/zh/install_centos_stream)。  
从安装 Web 服务器开始，从零搭建。

大致流程如下。

1. （需要时）准备 MySQL、Redis
2. 在 Web 服务器上安装 PHP、Apache、composer
3. 放置 Exment 的文件，设置权限
4. 用浏览器进行 Exment 的初始安装

## 环境
本页的步骤已在下面的环境中验证。  
- AlmaLinux 9.9、Rocky Linux 9.9（与 Red Hat Enterprise Linux 9 兼容）
- Apache 2.4.62
- PHP 8.3.x（Remi 仓库）
- MySQL 8.4

## 注意事项

- 根据您使用的环境和版本，有时不能按本步骤设置。敬请谅解。

- 本页只写了让 Exment 在 Linux 上运行的步骤。  
SSH、创建数据库、Linux 的命令等一般的 IT 知识没有写。敬请谅解。  

- **本步骤以用管理员账号执行为前提。不是管理员账号的用户执行时，请在命令的开头加上 "sudo"**。

- 安装时出现错误的话，请看[常见问题与故障排除](/zh/troubleshooting)。


## 用 Linux 安装的步骤

### MySQL(可选)
只有需要的人才进行。这是另外搭建 MySQL 服务器时安装 MySQL 的步骤。  
※使用 AWS RDS 等外部服务时，不需要 MySQL 服务器一侧的步骤。  
※步骤已移到 [MySQL 安装步骤](/zh/install_mysql)页面。

### Redis(可选)
※步骤已移到[更改会话和缓存的驱动](/zh/additional_session_cache_driver)页面。

### Web 服务器
- 首先，更新现有的软件包，安装需要的库。  

~~~
dnf -y upgrade
dnf install -y wget firewalld unzip git
~~~


- 安装 Remi 仓库的配置软件包，以及使用它所需要的 EPEL。

~~~
dnf install -y https://dl.fedoraproject.org/pub/epel/epel-release-latest-9.noarch.rpm  
dnf install -y https://rpms.remirepo.net/enterprise/remi-release-9.rpm
~~~

- 切换 php 软件包使用的仓库。

~~~
dnf module reset php -y
dnf module enable php:remi-8.3 -y
~~~

- 确认现在使用的 PHP 软件包和可以使用的 PHP 软件包的列表。  
remi-8.3 带有 [e] 就可以了。

~~~
dnf module list php
~~~

- 安装 Apache、PHP 和相关的库。

~~~
dnf install -y httpd php php-cli php-common php-fpm php-mbstring php-mysqlnd php-xml php-gd php-zip php-sodium php-intl php-bcmath php-opcache php-process
~~~

- 确认 PHP 的版本是 8.3。  

~~~
php -v
~~~

- 启动 php-fpm 和 Apache，并设置为自动启动。  
在 RHEL 9 系列中，Apache 通过 php-fpm 运行 PHP。

~~~
systemctl enable php-fpm httpd
systemctl start php-fpm httpd
~~~

- 设置防火墙。  
※请根据需要的安全程度更改设置内容。

~~~
systemctl start firewalld
systemctl enable firewalld
firewall-cmd --add-service=http --zone=public --permanent
firewall-cmd --add-service=https --zone=public --permanent
systemctl reload firewalld
~~~

- 安装 composer。  

~~~
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
mv composer.phar /usr/local/bin/composer

# 重新设置 SELinux 标签
restorecon /usr/local/bin/composer
~~~

- 根据需要修改 php.ini。  
特别是要进行[更改 PHP 设置值](/zh/additional_php_ini)中的更改内存使用量、更改超时时间等时，请修改这个文件。

~~~
vi /etc/php.ini
~~~

- 修改 httpd.conf。

~~~
vi /etc/httpd/conf/httpd.conf

# 把下面的内容添加到末尾

<VirtualHost *:80>
  DocumentRoot /var/www/exment/public
  <Directory /var/www/exment/public>
    AllowOverride All
    Require all granted
  </Directory>
</VirtualHost>
~~~

- 重新启动 php-fpm 和 Apache。更改 php.ini 后，也需要重新启动 php-fpm。

~~~
systemctl restart php-fpm httpd
~~~

- (推荐)把登录用户添加到 apache 组。这样，登录用户就可以自由编辑 exment 文件夹里的文件。组在用 SSH 重新连接后生效。  
※请把 `(登录用户名)` 换成您的用户名。

~~~
usermod -aG apache (登录用户名)
~~~

- **(仅在不把 MySQL 安装在同一台服务器上时)**  
不把 MySQL 安装在同一台服务器上时，为了能执行 mysql 命令，也需要安装 mysql 客户端。  
※把 MySQL 安装在同一台服务器上时，请跳过这个步骤。

~~~
rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023

# 安装 mysql-community-client
dnf -y install mysql-community-client
~~~


- 把 Exment 放到服务器上。下载最新的 Exment 文件并解压。  
※这是简易安装的步骤。手动安装时，请看[手动安装](/zh/quickstart_manual)页面来放置。

~~~
cd /var/www
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip -f
cd exment
~~~

- 设置文件的权限。执行下面的命令。

~~~
# 添加最低限度的权限
chmod 0775 /var/www/exment
chown -R apache:apache /var/www/exment

# 执行下面的命令，给文件夹赋予用户和组的权限。执行 1 或 2  
# ※权限不足等情况下，请加上 sudo 等，用较高的权限执行
# 1. 简易安装时
php artisan exment:setup-dir --easy=1 --user=apache --group=apache
# 2. 手动安装时
php artisan exment:setup-dir --user=apache --group=apache
~~~

- 保持 SELinux（限制 Apache 可以写入的位置和可以连接的目标的 Linux 安全功能）启用，并添加 Exment 所需的许可。  
※如果 `getenforce` 的结果是“Disabled”，则不需要这一步。

~~~
dnf install -y policycoreutils-python-utils

# 允许写入 Exment 经常写入的文件夹
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/storage(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/bootstrap/cache(/.*)?"

# 仅简易安装时：允许写入只在安装期间使用的位置
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/\.env"

# 将设置应用到文件
restorecon -R /var/www/exment

# 允许连接数据库（在同一台服务器上时也需要）
setsebool -P httpd_can_network_connect_db on
~~~

- （仅在需要时）如果使用通过 https 连接外部的功能，例如 Webhook 或首页的 Exment 最新信息，也要允许连接外部。

~~~
setsebool -P httpd_can_network_connect on
~~~

- 用手边电脑的浏览器打开搭建好的 Web 服务器的 IP 地址，完成 Exment 的初始安装。要打开的地址是 `http://(服务器的 IP 地址)/admin`。如果加 `/admin` 打不开，请去掉后再打开。

- ※用简易安装进行安装时，初始安装完成后，请执行下面的命令。把只在安装时需要的权限恢复原状。

~~~
cd /var/www/exment
php artisan exment:setup-dir --easy_clear=1 --user=apache --group=apache

# 移除只在安装期间需要的 SELinux 许可
semanage fcontext -d "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -d "/var/www/exment/\.env"
restorecon -R /var/www/exment
~~~

※如果 SELinux 是“Disabled”，则不需要 `semanage` 和 `restorecon` 的行。
※从画面还原备份之前，请再次添加“只在安装期间使用的位置”的许可。

- 让其他人无法读取配置文件（`.env`）。

~~~
chmod 640 /var/www/exment/.env
~~~
