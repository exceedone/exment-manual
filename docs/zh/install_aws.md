# (面向高级用户、测试版)用 AWS 搭建环境-冗余结构
这是在 AWS 的 Amazon Linux 2023 上安装 Exment 的步骤。  
从安装 Web 服务器开始，从零搭建。  
本步骤是**Web 服务器冗余化（使用多台）的结构**。  
※简单的 1 台结构，请看[用 AWS 搭建环境-单机结构](/zh/install_aws_single)。

大致流程如下。

1. 创建网络（VPC、子网、互联网网关、路由表、安全组）
2. 创建保存位置（AWS S3、MySQL、Redis）
3. 创建 EC2，在 Web 服务器 A 上安装 Exment
4. 用 Web 服务器 A 的 AMI 创建 Web 服务器 B
5. 创建负载均衡器（Amazon Elastic Load Balancing）
6. 在 Web 服务器 A、B 上都进行使用负载均衡器的设置

<figure class="dg" data-dg="aws_shape" role="group" aria-label="在 AWS 上做冗余时的完成结构">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>浏览器</b><small>使用者的电脑、手机</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-gray h"><i class="dg-i i-share"></i><div class="dg-t"><b>负载均衡器</b><small>把访问分给 2 台</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>Web 服务器 A</b><small>Exment</small></div></div>
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>Web 服务器 B</b><small>复制 A 来创建，Exment 也相同</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>数据库</b><small>Amazon RDS</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-file"></i><div class="dg-t"><b>文件</b><small>Amazon S3</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-clock"></i><div class="dg-t"><b>登录状态</b><small>Amazon ElastiCache（Redis）</small></div></div>
</div>
<div class="dg-foot box">作业时，通过跳板服务器进入 Web 服务器。</div>
<figcaption>两台 Web 服务器使用同一个数据库、文件和登录状态，目的是一台停止时可用另一台继续使用</figcaption>
</figure>

<figure class="dg" data-dg="aws_order" role="group" aria-label="在 AWS 上创建冗余结构的顺序，以及编辑 .env 的地方">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-share"></i><div class="dg-t"><b>创建网络</b><small>VPC、子网、路由表、安全组</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">2</i><i class="dg-i i-data"></i><div class="dg-t"><b>创建保存位置</b><small>文件：Amazon S3</small><small>数据库：Amazon RDS</small><small>登录状态：ElastiCache（Redis）</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-server"></i><div class="dg-t"><b>创建 Web 服务器 A</b><small>在 .env 中写入 S3 和 Redis 的值</small><small>在浏览器中安装 Exment</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">4</i><i class="dg-i i-box"></i><div class="dg-t"><b>复制 A 来创建 B</b><small>用 A 的 AMI（镜像）创建</small><small>.env 也与 A 相同</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-gray h"><i class="dg-n corner">5</i><i class="dg-i i-share"></i><div class="dg-t"><b>创建负载均衡器</b><small>登记 A 和 B 两台</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h main"><i class="dg-n corner">6</i><i class="dg-i i-gear"></i><div class="dg-t"><b>在 .env 中添加负载均衡器用的值</b><small>A 和 B 使用相同的值</small></div></div>
</div>
<figcaption>.env 在 3 和 6 编辑。3 只在 A 上，6 在 A 和 B 两台上进行</figcaption>
</figure>

## 环境
本页的步骤是按下面的结构编写的。
- VPC
- 子网
    - 公有 A
    - 公有 B
- 路由表
- 互联网网关
- 安全组
- Amazon S3
- Amazon RDS
    - MySQL 8.4.x
- Amazon ElastiCache
    - Redis OSS 7.1
- Amazon Linux 2023-A
    - 最新的 Amazon Linux 2023 AMI
    - Apache 2.4.x
    - PHP 8.3.x（php-fpm）
- Amazon Linux 2023-B
    - 最新的 Amazon Linux 2023 AMI
    - Apache 2.4.x
    - PHP 8.3.x（php-fpm）
- Amazon Linux 2023-跳板机
    - 最新的 Amazon Linux 2023 AMI
- Amazon Elastic Load Balancing
    - Application Load Balancer


## 注意事项

- 根据您使用的环境和版本，有时不能按本步骤设置。敬请谅解。

- 本页只写了让 Exment 在 Linux 上运行的步骤。  
AWS、SSH、创建数据库、Linux 的命令等一般的 IT 知识没有写。敬请谅解。

- **本步骤以用管理员账号执行为前提。不是管理员账号的用户执行时，请在命令的开头加上 "sudo"**。

- 安装时出现错误的话，请看[常见问题与故障排除](/zh/troubleshooting)。

- 本步骤是以 [AWS 教程](https://docs.aws.amazon.com/linux/al2023/ug/ec2-lamp-amazon-linux-2023.html)为基础编写的。

## 步骤

### VPC
按下面的设置创建 VPC。

- 名称 : 任意 (例 : exment-vpc)
- IPv4 CIDR 块 : XXX.XXX.0.0/16 (例 : 172.31.0.0/16)
- IPv6 CIDR 块 : 无
- 租期 : 默认
- DNS 解析、DNS 主机名处于禁用状态时，分别改为“启用”

### 子网
按下面的设置创建子网。

#### 公有子网 A
- 名称 : 任意 (例 : exment-subnet-public1)
- VPC : 上面创建的 VPC
- 可用区 : ap-northeast-1a
- IPv4 CIDR 块 : XXX.XXX.1.0/24 (例 : 172.31.1.0/24)

#### 公有子网 B
- 名称 : 任意 (例 : exment-subnet-public2)
- VPC : 上面创建的 VPC
- 可用区 : ap-northeast-1c
- IPv4 CIDR 块 : XXX.XXX.2.0/24 (例 : 172.31.2.0/24)


### 互联网网关
- 名称 : 任意 (例 : exment-igw)
- 创建后，挂载到刚才创建的 VPC

### 路由表
- 刚才创建的 VPC 中已经自动创建了路由表。  
Name 可以编辑。(例 : exment-rt)

- 选择这个路由表，在页面下方选项卡的“路由”中添加下面的内容。
    - 目标 : 0.0.0.0/0
    - 目标对象 : Internet Gateway(上面创建的互联网网关)

- 在页面下方选项卡的“子网关联”中，添加公有子网 A、公有子网 B。


### 安全组
按下面的设置创建安全组。

#### 安全组-SSH
- 名称 : 任意 (例 : exment-sg-ssh)
- 描述 : 任意 (例 : exment-sg-ssh)
- VPC : 上面创建的 VPC

■创建后，添加入站规则
- 类型 : SSH
- 端口 : 22
- 源 : 进行 SSH 连接的 IP 地址
- VPC : 上面创建的 VPC

#### 安全组-SSH 私有
- 名称 : 任意 (例 : exment-sg-ssh-private)
- 描述 : 任意 (例 : exment-sg-ssh-private)
- VPC : 上面创建的 VPC

■创建后，添加入站规则
- 类型 : SSH
- 端口 : 22
- 源 :  (“安全组-SSH”的组 ID)
- VPC : 上面创建的 VPC

#### 安全组-Web
- 名称 : 任意 (例 : exment-sg-web)
- 描述 : 任意 (例 : exment-sg-web)

■创建后，添加入站规则
- 类型 : HTTP
- 端口 : 80
- 源 : 0.0.0.0/0, ::/0

负载均衡器的侦听器使用 HTTPS 时，也添加下面的规则。
- 类型 : HTTPS
- 端口 : 443
- 源 : 0.0.0.0/0, ::/0

#### 安全组-MySQL
- 名称 : 任意 (例 : exment-sg-mysql)
- 描述 : 任意 (例 : exment-sg-mysql)

■创建后，添加入站规则
- 类型 : MYSQL/Aurora
- 端口 : 3306
- 源 : (“安全组-Web”的组 ID)

#### 安全组-Redis
- 名称 : 任意 (例 : exment-sg-redis)
- 描述 : 任意 (例 : exment-sg-redis)

■创建后，添加入站规则
- 类型 : 自定义 TCP 规则
- 端口 : 6379
- 源 : (“安全组-Web”的组 ID)


### AWS S3
- 创建 AWS S3 的存储桶和 IAM。  
※参考：[超简单！在 Laravel 中使用 S3 的步骤](https://qiita.com/tiwu_official/items/ecb115a92ebfebf6a92f)（日语）  
请进行上面 URL 中的“创建 S3 用的 IAM”“创建 Bucket”。  
※存储桶请创建“附件用”“备份文件用”“插件用”“模板用”4 种。


### MySQL
> 这里写的是用 Amazon RDS 创建 MySQL 时的设置。也可以另外创建实例并安装 MySQL，再从各台 Web 服务器连接。  
在服务器上安装 MySQL 的方法，请看 [MySQL 安装步骤](/zh/install_mysql)。

- 引擎 : MySQL
- 版本 : 8.4.x
- 实例标识符 : 任意 (例 : exment-db)
- 数据库实例类 : 任意 (例 : db.t4g.micro)
- 用户名、密码 : 各自设置
- Virtual Private Cloud : 刚才创建的 VPC
- 其他连接设置
    - VPC 安全组 : 安全组-MySQL
    - 可用区 : 不指定


### Redis
> 这里写的是用 ElastiCache 创建 Redis 时的设置。也可以另外创建实例并安装 Redis，再从各台 Web 服务器连接。  
※在服务器上安装 Redis 的方法，已移到[更改会话和缓存的驱动](/zh/additional_session_cache_driver)页面。

- 集群引擎 : Redis OSS
- 名称 : 任意 (例 : exment-redis)
- 引擎版本兼容性 : 7.1
- 端口 : 6379
- 节点类型 : 任意 (例 : cache.t4g.micro)
- 子网组 : 新建
    - 名称 : 任意 (例 : exment-redis-subnet)
    - VPC : 刚才创建的 VPC
    - 子网 : 输入所有信息
- 安全组 : 安全组-Redis


### EC2
创建 2 种 EC2 实例。(跳板机和 1 台 Web 服务器。第 2 台 Web 服务器稍后复制)  
跳板机是用 SSH 连接 Web 服务器时先连接的服务器。

#### 跳板机
- AMI : Amazon Linux 2023 AMI（64 位 (x86)，最新的）
- 实例大小 : 任意 (例 : t3.nano)
- 实例数 : 1
- 网络 : 刚才创建的 VPC
- 子网 : 任意
- 自动分配公有 IP : 启用
- 标签 : 键-Name、值-任意 (例 : exment-step)
- 安全组 : 安全组-SSH

#### Web 服务器
- AMI : Amazon Linux 2023 AMI（64 位 (x86)，最新的）
- 实例大小 : 任意 (例 : t3.micro)
- 实例数 : 1
- 网络 : 刚才创建的 VPC
- 子网 : 公有子网 A
- 自动分配公有 IP : 启用
- 标签 : 键-Name、值-任意 (例 : exment-web1)
- 安全组 : 安全组-SSH 私有、安全组-Web


### Web 服务器-A

#### 连接 Web 服务器-A
- 用 SSH 连接**跳板机**。

- 把连接 EC2 实例所需要的 key(这里设为“exment_key.pem”)发送到跳板机。

- 执行下面的命令，更改 SSH 密钥的权限。

~~~
chmod 700 exment_key.pem
~~~

- 执行下面的命令，用 SSH 连接 Web 服务器 A。

~~~
ssh -i ~/exment_key.pem ec2-user@(Web 服务器 A 的私有 IP 地址)
~~~

#### Web 服务器设置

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

- 为了连接 Redis 和 AWS S3，执行下面的命令。

~~~
cd /var/www/exment
composer require league/flysystem-aws-s3-v3 ~3.0
composer require predis/predis
~~~

- 修改 .env 文件。

~~~

# 更改已有的设置值
CACHE_STORE=redis #缓存的保存位置。只使用站点的 config/cache.php 读取的名称，所以两个都要写
CACHE_DRIVER=redis
SESSION_DRIVER=redis #更改会话的保存位置时。改写为 redis
REDIS_CLIENT=predis #使用上面安装的“predis”连接 Redis
REDIS_HOST=127.0.0.1 #redis 的主机名
REDIS_PASSWORD=XXXXXX #redis 的密码，只在设置了密码时写
REDIS_PORT=6379 #redis 的端口号，只在不是 6379 时写


# 新添加设置值
EXMENT_DRIVER_EXMENT=s3
EXMENT_DRIVER_BACKUP=s3
EXMENT_DRIVER_TEMPLATE=s3
EXMENT_DRIVER_PLUGIN=s3
AWS_ACCESS_KEY_ID=(S3 访问密钥)
AWS_SECRET_ACCESS_KEY=(S3 秘密访问密钥)
AWS_DEFAULT_REGION=(S3 区域。例：ap-northeast-1)
AWS_BUCKET_EXMENT=(附件使用的 AWS S3 存储桶)
AWS_BUCKET_BACKUP=(备份使用的 AWS S3 存储桶)
AWS_BUCKET_TEMPLATE=(模板使用的 AWS S3 存储桶)
AWS_BUCKET_PLUGIN=(插件使用的 AWS S3 存储桶)
~~~

※使用负载均衡器所需的值，不在这里添加。创建负载均衡器之后，在“[其他](/zh/install_aws?id=其他)”的步骤中添加。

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
- 更新了 Exment、更新了 PHP 文件或更改了设置值时，请执行下面的命令。

~~~
sudo systemctl restart php-fpm
~~~


#### Web 服务器的 AMI 设置

为了 Web 服务器冗余化等用途，创建 Web 服务器的 AMI（服务器的镜像）。

- 在 AWS Console 的 EC2 菜单中，单击“操作”→“映像”→“创建映像”。

- 输入映像名称等(例 : exment-ami)，创建映像。

- 过几分钟后，左侧菜单的“AMI”中就有了刚才创建的映像。


#### 用 AMI 创建 Web 服务器 B
- 在左侧菜单的“AMI”中选择上面创建的映像，单击“启动”按钮。

按下面的设置创建 Web 服务器。
  - 实例大小 : 任意 (例 : t3.micro)
  - 实例数 : 1
  - 网络 : 刚才创建的 VPC
  - 子网 : 公有子网 B
  - 自动分配公有 IP : 启用
  - 标签 : 键-Name、值-任意 (例 : exment-web2)
  - 安全组 : 安全组-SSH 私有、安全组-Web


### Amazon Elastic Load Balancing
- 负载均衡器的类型 : Application Load Balancer
- 名称 : 任意 (例 : exment-alb)
- 侦听器 : HTTP 或 HTTPS
- VPC : 创建的 VPC
- 可用区 : 全部选择
- 安全组 : 安全组-Web
- 目标组 : 任意 (例 : exment-alb-tg)
- 目标组实例 : 选择创建的 2 种 Web 服务器，添加到“已注册”

设置完成后，就可以通过负载均衡器的 DNS 访问 Web 服务器。


### 其他
创建负载均衡器之后，在 **Web 服务器 A、B 两台**上都进行使用负载均衡器的设置。

- 在 `.env` 文件中添加[采用反向代理时的设置](/zh/additional_reverse_proxy)中的值。两台服务器请使用相同的值。  
如果负载均衡器的监听器用 HTTPS、与 Web 服务器之间的通信用 HTTP，还要添加 `ADMIN_HTTPS=true`。
- 重新创建配置缓存。在执行之前，`.env` 的更改不会生效。

~~~
cd /var/www/exment
sudo -u apache php artisan config:cache
~~~

- 重新启动 php-fpm。

~~~
sudo systemctl restart php-fpm
~~~


## PHP 版本升级时的处理
已移到[用 AWS 搭建环境-单机结构](/zh/install_aws_single)的“PHP 版本升级时的处理”。
