# 用 AWS 搭建环境-单机结构
这是在 AWS 的 Amazon Linux 2023 上安装 Exment 的步骤。  
从安装 Web 服务器开始，从零搭建新的环境。  
本步骤是**简单的、只有 1 台 Web 服务器的结构**。  
※冗余的（使用多台 Web 服务器的）AWS 结构，请看[用 AWS 搭建环境-冗余结构](/zh/install_aws)。

<figure class="dg" data-dg="aws_single_shape" role="group" aria-label="在 AWS 上用 1 台安装时的完成结构">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>浏览器</b><small>使用者的电脑、手机</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-amber"><div class="dg-title"><i class="dg-i i-cloud"></i>AWS</div>
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>1 台 Web 服务器（EC2）</b><small>Apache、PHP、Exment</small><small>附件也在这台服务器里</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>数据库</b><small>Amazon RDS 等其他服务器</small></div></div>
</div>
</div>
<figcaption>Web 服务器只有 1 台。它停止时，Exment 也会停止。想减少停机，请看冗余结构的页面</figcaption>
</figure>

<figure class="dg" data-dg="aws_single_flow" role="group" aria-label="在 AWS 上安装 Exment 的流程">
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-n corner">1</i><i class="dg-i i-cloud"></i><div class="dg-t"><b>创建服务器</b><small>Web 服务器（EC2）</small><small>数据库（Amazon RDS 等）</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h main"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>安装所需软件</b><small>Apache、PHP、Composer</small><small>放置 Exment 的文件</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet"><i class="dg-n corner">3</i><i class="dg-i i-window"></i><div class="dg-t"><b>进行初始设置</b><small>在浏览器中打开 /admin</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-n corner">4</i><i class="dg-i i-check"></i><div class="dg-t"><b>仪表板打开</b><small>在服务器上恢复文件权限</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal"><i class="dg-n corner">5</i><i class="dg-i i-shield"></i><div class="dg-t"><b>备份和检查</b><small>进行备份</small><small>查看“安全检查”和“性能调优”页面</small></div></div>
</div>
<div class="dg-foot box">此流程不包括 HTTPS、邮件和定时任务（cron）的设置。</div>
<figcaption>1 和 2 在 AWS 页面和命令行中进行。从 3 开始主要在浏览器中进行</figcaption>
</figure>

## 环境
本页的步骤是在下面的环境中确认的。
- Amazon Linux 2023
    - 最新的 Amazon Linux 2023 AMI（64 位 (x86)）
    - 实例类型：任意（例：t3.micro）
- Apache 2.4.x
- PHP 8.3.x（php-fpm）
- MySQL 8.4.x（Amazon RDS 等其他服务器）


## 注意事项

- 根据您使用的环境和版本，可能无法按本步骤设置。敬请谅解。

- 本页只说明让 Exment 在 Linux 上运行的步骤。  
SSH、创建数据库、Linux 命令等一般的 IT 知识不作说明。敬请谅解。

- 安装中发生错误时，请看[故障排除](/zh/troubleshooting)。

- 本步骤以 [AWS 教程](https://docs.aws.amazon.com/linux/al2023/ug/ec2-lamp-amazon-linux-2023.html)为基础编写。


## 用 Linux 安装的步骤

### MySQL(可选)
只有需要的人才进行。这是另外搭建 MySQL 服务器时安装 MySQL 的步骤。  
※使用 AWS RDS 等外部服务时，不需要 MySQL 服务器一侧的步骤。  
※步骤已移到 [MySQL 安装步骤](/zh/install_mysql)页面。

### Redis(可选)
※步骤已移到[更改会话和缓存的驱动](/zh/additional_session_cache_driver)页面。


### Web 服务器

- 执行下面的命令，更新软件包，并安装需要的软件。

~~~
sudo dnf -y update
sudo dnf -y install httpd wget unzip mariadb1011-client-utils
sudo dnf -y install php8.3 php8.3-fpm php8.3-mysqlnd php8.3-pdo php8.3-gd php8.3-mbstring php8.3-xml php8.3-intl php8.3-zip php8.3-bcmath php8.3-opcache php8.3-sodium
~~~

※PHP 按照 Exment 7.3 的[运行环境](/zh/server?id=运行环境)安装 8.3。`mariadb1011-client-utils` 提供 `mysql` 和 `mysqldump` 命令（Exment 备份时使用）。不把 MySQL 安装在同一台服务器上时，也需要这些命令。

- 执行下面的命令，启动 php-fpm 和 Apache，并设为自动启动。  
在 Amazon Linux 2023 上，Apache 通过 php-fpm 运行 PHP。

~~~
sudo systemctl start php-fpm httpd
sudo systemctl enable php-fpm httpd
~~~

- 创建交换空间（内存不足时使用的磁盘空间）。

~~~
sudo dd if=/dev/zero of=/swapfile bs=1M count=1024
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
~~~

- 设置为重新启动服务器后也使用交换空间。

~~~
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
~~~

- 安装 Composer。

~~~
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
sudo mv composer.phar /usr/local/bin/composer
~~~

- 让 PHP（php-fpm）能找到 Composer。打开设置文件，删除 `;env[PATH] = /usr/local/bin:/usr/bin:/bin` 这一行开头的 `;` 并保存，然后重新启动 php-fpm。

~~~
sudo vi /etc/php-fpm.d/www.conf
~~~

~~~
sudo systemctl restart php-fpm
~~~

- 把 PHP 的设置值改为 Exment 的推荐值（请看[推荐设置](/zh/server?id=推荐设置)）。OPcache（让 PHP 运行更快的功能）的值也按[性能调优](/zh/tuning)页面的推荐设置。用下面的命令创建设置文件，并重新启动 php-fpm。  
更改[更改 PHP 设置值](/zh/additional_php_ini)中说明的内存使用量、超时时间等时，也请修改这个文件。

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

- 修改 httpd.conf。

~~~
sudo vi /etc/httpd/conf/httpd.conf

# 在末尾添加下面的内容

<VirtualHost *:80>
  DocumentRoot /var/www/exment/public
  <Directory /var/www/exment/public>
    AllowOverride All
    Require all granted
  </Directory>
</VirtualHost>
~~~

- 重新启动 Apache。

~~~
sudo systemctl restart httpd
~~~

- 进行文件的许可设置。执行下面的命令。

~~~
# 把 ec2-user 用户添加到 apache 组
sudo usermod -a -G apache ec2-user
~~~

- 把 Exment 放到服务器上。下载最新的 Exment 文件并解压。  
※这是简易安装的步骤。手动安装时，请看[手动安装](/zh/quickstart_manual)页面来放置。

~~~
cd /var/www
sudo wget https://exment.net/downloads/en/exment.zip
sudo unzip exment.zip
sudo rm exment.zip -f
cd exment
~~~

- 进行文件的许可设置。执行下面的命令。

~~~
# 添加最低限度的权限
sudo chmod 0775 /var/www/exment
sudo chown -R ec2-user:apache /var/www/exment

# 执行下面的命令，给文件夹赋予权限。执行 1 或 2
# 1. 简易安装时
sudo php artisan exment:setup-dir --easy=1
# 2. 手动安装时
sudo php artisan exment:setup-dir
~~~

※`exment:setup-dir` 会询问用户名和组名。`[ ]` 中显示 `ec2-user` 和 `apache` 时，请不输入任何内容，按 2 次 Enter。

- 在您自己电脑的浏览器中，访问所建 Web 服务器的 IP 地址，完成 Exment 的初始安装。打开的地址是 `http://(服务器的 IP 地址)/admin`。加上 `/admin` 打不开时，请去掉它再打开。  
※系统要求的确认中只有警告时，进入下一步会显示“有项目处于警告状态。确定要继续安装吗？”。请查看内容，没有问题就按 OK 继续。

- ※用简易安装安装时，请在初始安装完成后执行下面的命令。它会收回只在安装时需要的权限。

~~~
cd /var/www/exment
sudo php artisan exment:setup-dir --easy_clear=1
~~~

- 初始安装完成后，把设置文件（`.env`）设为其他人不能读取。

~~~
cd /var/www/exment
sudo chmod 640 .env
~~~


#### Web 服务器 更改设置时
- 更新了 Exment、更新了 PHP 文件或更改了设置值时，请执行下面的命令。PHP 在 php-fpm 上运行，所以要重新启动 php-fpm。

~~~
sudo systemctl restart php-fpm
~~~



## PHP 版本升级时的处理
更改 PHP 的版本时，请按下面的步骤升级。  
※升级作业期间，无法访问 Exment。  
※下面的例子是在 Amazon Linux 2023 上从 PHP 8.2 升级到 PHP 8.3 的步骤。其他版本的步骤相同，请把命令中的“8.2”和“8.3”换成您的版本。  
※在 Amazon Linux 2023 上，每个 PHP 版本都有单独的软件包（php8.2、php8.3 等）。同时只能安装 1 个版本，所以要先删除旧版本，再安装新版本。  
※Amazon Linux 2 的服务器不能直接改成 Amazon Linux 2023。请新建 Amazon Linux 2023 的服务器，按本页的步骤安装，然后用[备份](/zh/backup)迁移数据。  
※根据环境、导入时期、版本和安装方法，升级方法可能不同。  

- 确认现在的 PHP 版本和已安装的 PHP 软件包。

~~~
php -v
rpm -qa 'php*'
~~~

- 删除已安装的 PHP 8.2 软件包。  
※写在 `/etc/php.d/99-exment.ini` 中的设置值，删除后也会保留。

~~~
sudo dnf -y remove 'php8.2*'
~~~

- 安装 PHP 8.3 和需要的扩展。

~~~
sudo dnf -y install php8.3 php8.3-fpm php8.3-mysqlnd php8.3-pdo php8.3-gd php8.3-mbstring php8.3-xml php8.3-intl php8.3-zip php8.3-bcmath php8.3-opcache php8.3-sodium
~~~

- 确认 PHP 的版本是 8.3.X。

~~~
php -v
~~~

- 执行下面的命令。删除 php-fpm 时自动启动也会被关闭，所以要重新启用。

~~~
sudo systemctl enable php-fpm
sudo systemctl restart php-fpm
sudo systemctl restart httpd
~~~
