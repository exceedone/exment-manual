# 用 Linux 搭建环境（详细步骤）
这是在 Linux 服务器上安装 Exment 的步骤。一步一步地确认着进行。  
熟悉 Linux 命令的用户，也可以使用[简短步骤](/zh/install_linux)。  
从安装 Web 服务器开始，从零搭建。

大致流程如下。

1. （需要时）准备 MySQL、Redis
2. 在 Web 服务器上安装 PHP、Apache、composer
3. 放置 Exment 的文件，设置权限
4. 用浏览器进行 Exment 的初始安装
5. 设置任务计划（cron）

<figure class="dg" data-dg="linux_shape" role="group" aria-label="装在 Linux 上时的完成结构">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>浏览器</b><small>使用者的电脑、手机</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-blue"><div class="dg-title"><i class="dg-i i-server"></i>Linux 服务器</div>
<div class="dg-node c-blue main"><i class="dg-i i-globe"></i><div class="dg-t"><b>Apache 和 PHP</b><small>从外部只能看到 public</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-violet"><i class="dg-i i-folder"></i><div class="dg-t"><b>Exment</b><small>/var/www/exment</small><small>附件也在这里</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>数据库</b><small>MySQL。也可以放在其他服务器上</small></div></div>
</div>
</div>
<figcaption>通过浏览器经 Web 服务器使用 Exment。数据存入数据库，文件存入 Exment 的文件夹</figcaption>
</figure>

<!-- mv:server_linux -->
**观看视频（85秒）**  
了解从空的 Linux 服务器到首次登录的全部流程。

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/server_linux_en.webp" width="1280" height="720" aria-label="用 Linux 搭建环境" style="max-width:100%;height:auto"><source src="/media/howto/server_linux_x.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="zh" label="简体中文" src="/docs/media/howto/server_linux_zh.vtt?v=b1" default></video>

<small>语音：英语，Kokoro（合成语音），附中文字幕。画面中的数据和名称均为虚构。</small>
<!-- /mv:server_linux -->

## 环境
本页的步骤是在下面的环境中编写的。  
- CentOS Stream
- Apache 2.4
- PHP 8.3.x
- MySQL 8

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
按以下顺序进行。每完成一步，请确认没有出现错误。

#### 1. 更新软件包并安装所需工具

~~~ bash
dnf -y upgrade
dnf install -y wget firewalld unzip git
~~~

#### 2. 安装 PHP 8.3

- 添加提供 PHP 8.3 的 Remi 仓库，以及它所需的 EPEL。

~~~ bash
dnf install epel-release -y
dnf install https://rpms.remirepo.net/enterprise/remi-release-9.rpm -y
dnf install dnf-utils -y
~~~

- 切换为使用 PHP 8.3。

~~~ bash
dnf module reset php -y
dnf module enable php:remi-8.3 -y
~~~

- 确认已切换。列表中的 remi-8.3 带有 [e] 即可。

~~~ bash
dnf module list php
~~~

- 安装 PHP 和相关的库。

~~~ bash
dnf install php php-cli php-common php-mbstring php-mysqli php-dom php-gd php-zip php-sodium php-process -y
~~~

- 确认版本。显示“PHP 8.3.…”即完成。

~~~ bash
php -v
~~~

#### 3. 安装并启动 Apache
第 2 行使 Apache 在服务器重启时也自动启动。

~~~ bash
dnf install httpd -y
systemctl enable httpd.service
systemctl start httpd.service
~~~

#### 4. 在防火墙中允许 Web 访问
※请根据所需的安全性更改设置内容。

~~~ bash
systemctl start firewalld
systemctl enable firewalld
firewall-cmd --add-service=http --zone=public --permanent
firewall-cmd --add-service=https --zone=public --permanent
systemctl reload firewalld
~~~

#### 5. 安装 composer

~~~ bash
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
mv composer.phar /usr/local/bin/composer
~~~

- 重新设置 SELinux 标签，使 Apache 也能运行 composer。

~~~ bash
restorecon /usr/local/bin/composer
~~~

- 让 PHP（php-fpm）能找到 composer。打开设置文件，删除 `;env[PATH] = /usr/local/bin:/usr/bin:/bin` 这一行开头的 `;` 并保存。

~~~ bash
vi /etc/php-fpm.d/www.conf
~~~

- 进行确认。像“Composer version 2.…”这样显示版本即完成。

~~~ bash
sudo -u apache /usr/local/bin/composer --version
~~~

※请用普通用户或 apache 运行 composer，不要用 root。用 root 运行时会显示“Continue as root/super user [yes]?”，在回答之前会一直停住。

#### 6. 更改 PHP 设置值
创建设置文件，写入 Exment 的推荐值（见[服务器设置](/zh/server?id=推荐设置)的“推荐设置”）。  
要更改[更改 PHP 设置值](/zh/additional_php_ini)中说明的内存使用量、超时时间等时，也请修改这个文件。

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

#### 7. 只公开 Exment 的“public”文件夹
创建 Apache 的设置文件。<span class="red bold">在 Web 上公开的只有 Exment 的 `public` 文件夹。</span>如果公开 `exment` 文件夹，从外部就能读取含有密码的设置文件（.env）。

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

#### 8. （推荐）将登录用户添加到 apache 组
这样登录用户就能编辑 exment 文件夹中的文件。重新用 SSH 连接后，组才会生效。  
※请把 `(登录用户名)` 换成您的用户名。

~~~ bash
usermod -aG apache (登录用户名)
~~~

#### 9. （仅当数据库在其他服务器上时）安装 mysql 命令
Exment 在备份等操作中使用 `mysql` 和 `mysqldump` 命令。如果在同一台服务器上安装 MySQL，则不需要这一步。

- 添加 MySQL 的仓库。

~~~ bash
rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023
dnf clean packages
dnf update -y
~~~

- 确认能找到 `mysql-community-client`。

~~~ bash
dnf search mysql-community-client
~~~

- 进行安装。

~~~ bash
dnf -y install mysql-community-client
~~~

如果显示“Error: Unable to find a match: mysql-community-client”，请先执行下面的命令，再重新安装。

~~~ bash
dnf -y module disable mysql
~~~

#### 10. 放置 Exment 的文件
下载最新的 Exment 并解压。  
※这是简易安装的步骤。手动安装时，请参照[手动安装](/zh/quickstart_manual)页面放置文件。

~~~ bash
cd /var/www
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip -f
cd exment
~~~

#### 11. 设置文件权限

- 将文件夹的所有者更改为运行 Apache 的用户（apache）。

~~~ bash
chmod 0775 /var/www/exment
chown -R apache:apache /var/www/exment
~~~

- 为 Exment 要写入的文件夹设置权限。请根据安装方法，**只执行其中一个**命令。

~~~ bash
# 简易安装时
php artisan exment:setup-dir --easy=1 --user=apache --group=apache
~~~

~~~ bash
# 手动安装时
php artisan exment:setup-dir --user=apache --group=apache
~~~

- 重启 Apache 和 PHP（php-fpm）。

~~~ bash
systemctl restart php-fpm httpd
~~~

#### 12. 添加 SELinux 设置
SELinux 是 Linux 的安全功能，限制 Apache 可以写入的位置和可以连接的目标。<span class="red bold">不需要关闭它。</span>只添加 Exment 所需的许可。  
※如果 `getenforce` 的结果是“Disabled”，则不需要这一步。

- 安装用于设置的命令。

~~~ bash
dnf install -y policycoreutils-python-utils
~~~

- 允许写入 Exment 经常写入的 2 个文件夹。保存日志、附件、插件等时需要。

~~~ bash
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/storage(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/bootstrap/cache(/.*)?"
~~~

- （仅简易安装时）允许写入只在安装期间使用的位置。完成后，在步骤 14 中恢复。

~~~ bash
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/\.env"
~~~

- 将以上设置应用到文件。

~~~ bash
restorecon -R /var/www/exment
~~~

- 允许连接数据库。数据库在同一台服务器上时也需要。

~~~ bash
setsebool -P httpd_can_network_connect_db on
~~~

- （仅在需要时）如果使用通过 https 连接外部的功能，例如 Webhook 或首页的 Exment 最新信息，也要允许连接外部。

~~~ bash
setsebool -P httpd_can_network_connect on
~~~

#### 13. 用浏览器进行初始安装
用手边电脑的浏览器打开 `http://(服务器的 IP 地址)/admin`。显示安装画面后，请按[简易安装](/zh/quickstart_easy)的步骤进行。如果加 `/admin` 打不开，请去掉后再打开。

#### 14. （仅简易安装时）恢复权限
初始安装完成后，请执行下面的命令，把只在安装时需要的权限恢复原状。

~~~ bash
cd /var/www/exment
php artisan exment:setup-dir --easy_clear=1 --user=apache --group=apache
~~~

在 SELinux 的许可中，只在安装期间需要的也要移除。

~~~ bash
semanage fcontext -d "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -d "/var/www/exment/\.env"
restorecon -R /var/www/exment
~~~

※从画面还原备份之前，请再次添加步骤 12 中“只在安装期间使用的位置”的许可。

#### 15. 设置配置文件的权限
让其他人无法读取配置文件（`.env`）。

~~~ bash
chmod 640 /var/www/exment/.env
~~~

#### 16. 设置任务计划（cron）
不设置 cron，通知和自动备份就不会运行。请参照[任务计划](/zh/additional_task_schedule)页面进行设置。

## 无法正常运行时

| 状态 | 要确认的内容 |
| --- | --- |
| 用浏览器打开没有响应 | 步骤 4 的防火墙设置。云服务器还要在云端的设置（如 AWS 的安全组）中允许 80 端口 |
| 显示的不是 Exment，而是 Apache 的测试页面 | 步骤 7 的设置文件内容，以及创建后是否执行了 `systemctl restart httpd` |
| 出现“Permission denied”或无法写入 .env 的错误 | 步骤 11 的权限和步骤 12 的 SELinux 设置 |
| 显示“无法确认 Composer 的安装。” | 步骤 5 的 `restorecon`，以及 www.conf 的 `env[PATH]` 设置。修改后执行 `systemctl restart php-fpm` |
| `php -v` 的版本不是 8.3 | 从步骤 2 的“切换为使用 PHP 8.3”重新开始 |
| 无法连接数据库 | 主机名、端口、用户的权限，以及步骤 12 的 `setsebool` 设置。数据库是 MariaDB 时，类型请选择“MariaDB” |

其他错误请看[常见问题与故障排除](/zh/troubleshooting)。
