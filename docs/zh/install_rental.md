# 用租用服务器搭建环境
这是在租用服务器上安装 Exment 的步骤。想轻松搭建环境并使用时，可以选择这种方式。  
这里说明 Xserver 和 Sakura Internet（さくらインターネット）的步骤。

> 如需不使用 SSH、只上传一个文件进行安装，请参阅[简易安装（租用服务器）](/zh/install_rental_easy)。

| 您使用的服务器 | 看哪里 |
|---|---|
| Xserver | [Xserver 的情况](/zh/install_rental?id=Xserver-的情况) |
| Sakura Internet | [Sakura Internet 的情况](/zh/install_rental?id=Sakura-Internet-的情况) |

两者的大致流程相同。

1. 创建 Exment 用的 MySQL（数据库）
2. 用 SSH 连接服务器，安装 composer
3. 把 Exment 安装到不对 Web 公开的文件夹中
4. 只把 Exment 的“public”文件夹对 Web 公开
5. 在浏览器中进行[安装初始数据](/zh/quickstart_easy?id=安装初始数据)
6. 设置任务计划（cron）

<figure class="dg" data-dg="rental_shape" role="group" aria-label="装在租用服务器上时的完成结构">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>浏览器</b><small>使用者的电脑、手机</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-blue"><div class="dg-title"><i class="dg-i i-server"></i>租用服务器</div>
<div class="dg-node c-green main"><i class="dg-i i-globe"></i><div class="dg-t"><b>公开的文件夹</b><small>public_html，或 www 里面</small><small>只公开 Exment 的 public</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-red"><i class="dg-i i-lock"></i><div class="dg-t"><b>不公开的文件夹</b><small>Exment 主体、设置、附件</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>数据库</b><small>在服务器的管理画面中创建</small></div></div>
</div>
</div>
<figcaption>从互联网只能看到 public 文件夹。含有密码的设置放在不公开的文件夹里</figcaption>
</figure>

## 用租用服务器搭建时的注意事项
- Exment 需要下面的环境。
    1. PHP 8.2～8.4
    1. MySQL 8.0 以上（推荐：8.4）  
    或 MariaDB 10.11 以上  
  <span class="red">特别是 MySQL 的版本，有些租用服务器不满足条件。  
  请先确认您使用的租用服务器是否满足条件。</span>

- 租用服务器有固定的对 Web 公开的文件夹（/home/username/www、/public_html 等）。  
<span class="red bold big">请不要把安装了 Exment 的文件夹原样放在这个文件夹的正下方。写有数据库设置值、邮件密码等的设置文件会被公开到外部，造成严重的信息泄露。</span>  
本页的步骤只把应该公开的文件夹对 Web 公开。请按照这个步骤公开。

- 在租用服务器上，用 SSH 连接后，先安装 composer，然后再安装 Exment。

- 根据租用服务器的环境、服务器端的版本等，按本页的步骤有时不能正常设置。

- 本页只写了让 Exment 在租用服务器上运行的步骤。  
SSH、创建数据库、Linux 命令等一般的 IT 知识没有写。请谅解。

## 用租用服务器安装的步骤

### Xserver 的情况
※已在 X10 套餐上确认可以运行。

**(1) 创建 MySQL**

请事先创建好 Exment 用的**空**的 MySQL 数据库。在服务器面板的“MySQL設定”中创建数据库和用户，并为用户授予该数据库的访问权限。

请记下以下四项。在步骤 (6) 的安装界面中输入。

| 需要记下的内容 | 示例 |
|---|---|
| 主机名 | “MySQL設定”中显示的名称 |
| 数据库名 | 所创建的数据库的名称 |
| 用户名 | 所创建的用户的名称 |
| 密码 | 创建用户时设置的密码 |

**(2) 把命令使用的 PHP 设为与管理页面相同的版本**

在 Xserver 上，管理页面中设置的 PHP，与用 SSH 连接后执行命令时的 PHP，版本有时不同。  
所以要设置命令使用的 PHP 的版本。

1. 在 Xserver 的管理页面中，点击“PHP Ver.切替”（切换 PHP 版本）。  
然后选择目标域名。  
![Xserver 设置](../img/install/install_xserver2.png)  
![Xserver 设置](../img/install/install_xserver3.png)  

2. “PHPバージョン切替”（切换 PHP 版本）中写着现在的版本，请记下来。  
![Xserver 设置](../img/install/install_xserver4.png)  

3. 用 SSH 连接 Xserver。

4. 用下面的命令查看 Xserver 中安装的 PHP。  
从结果中复制所记版本的 PHP 的路径。下面例子中的 `8.3.x` 请换成实际显示的编号。

~~~ bash
find /opt/php-*/bin -type f -name 'php'

## /opt/php-8.3.x/bin/php ←本例中是这个
~~~

5. 创建文件夹，并创建指向 PHP 的符号链接（指向其他位置的文件，类似快捷方式）。

~~~
mkdir -p $HOME/bin
ln -s /opt/php-8.3.x/bin/php $HOME/bin/php
~~~

6. 在 .bashrc 文件中添加一行，把这个 PHP 加入路径。

~~~ bash
## 仅当文件末尾没有换行时，先添加换行
[ -z "$(tail -c1 ~/.bashrc)" ] || echo >> ~/.bashrc

## 在文件末尾添加一行
echo 'export PATH=$HOME/bin:$PATH' >> ~/.bashrc

## 让修改生效
source ~/.bashrc
~~~

7. 确认 PHP 的版本。如果是管理页面中写的版本，就设置好了。

~~~ bash
php --version
~~~

**(3) 安装 composer**

~~~ bash
cd ~
curl -sS https://getcomposer.org/installer | php -- --install-dir=$HOME/bin/
## 改名
mv $HOME/bin/composer.phar $HOME/bin/composer
## 确认
composer --version
# 显示出版本（例如“Composer version 2.…”）即为完成
~~~

**(4) 安装 Exment**

<span class="red bold big">绝对不要安装在“$HOME/(域名)/public_html”文件夹的正下方。写有数据库设置值、邮件密码等的设置文件会被公开到外部，造成严重的信息泄露。</span>  
这里创建“$HOME/(域名)/laravel”文件夹，把 Exment 安装在里面。

~~~ bash
cd ~/(域名)
mkdir laravel
cd laravel
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip
~~~

**(5) 只公开 public 文件夹**

把“$HOME/(域名)/public_html”做成指向刚才创建的“$HOME/(域名)/laravel/exment/public”文件夹的符号链接。  
这样，Laravel 的主体和设置值仍然放在对 Web 公开的文件夹之外，只有 laravel 的 public 文件夹位于 public_html 中。

<span class="red bold">如果该域名下已经公开了网站，原来的页面将不再显示。</span>请先确认“public_html”中的内容，并保存需要的文件。以下命令不会删除现有的“public_html”，而是以“public_html_old”的名称保留。

~~~ bash
## 将现有的 public_html 改名保留
mv $HOME/(域名)/public_html $HOME/(域名)/public_html_old
ln -s $HOME/(域名)/laravel/exment/public $HOME/(域名)/public_html
~~~

要恢复为原来的页面时，请执行下面的命令。第一行删除的只是链接，Exment 的文件会保留。

~~~ bash
unlink $HOME/(域名)/public_html
mv $HOME/(域名)/public_html_old $HOME/(域名)/public_html
~~~

**(6) 继续安装**

这样，打开 Exment 的准备就完成了。  
请用浏览器打开网站，按照[简易安装的“安装初始数据”](/zh/quickstart_easy?id=安装初始数据)的步骤进行。  
<span class="red bold">数据库类型请选择“MariaDB”。</span>Xserver 的数据库是 MariaDB；选择“MySQL”会显示“您使用的数据库是 MariaDB，但选择了 MySQL…”并停止。  
※首次安装时，请在站点 URL 的末尾加上“/admin”打开。如果加“/admin”打不开，请去掉后再打开。安装后的 URL 由安装页面的“URL 前缀”决定（留空时没有“/admin”）。  


**(7) 设置任务计划（cron）**

不设置 cron，通知和自动备份就不会运行。安装之后请务必设置。

在 Xserver 上，Web 使用的 PHP（在管理页面的“PHP Ver.切替”中选择的 PHP），与在 SSH 或 cron 中输入 `php` 时的 PHP <span class="red bold">不同</span>。

- 在 SSH 中输入 `php`，运行的是 `~/bin/php`（上面做了链接的 PHP）。没有做链接时，运行的是服务器的标准 PHP（有时是旧版本）。
- cron 不读取 `~/.bashrc`。只写 `php` 时，运行的是服务器的标准 PHP（8.0 等），Exment 无法运行。

所以，artisan 命令和 cron 请用**与管理页面相同版本的 PHP，并写完整路径**来运行。

- 例（PHP 8.3 时）：`/usr/bin/php8.3`，或用上面的 `find` 找到的 `/opt/php-8.3.x/bin/php`
- 在管理页面中更改了 PHP 的版本后，`~/bin/php` 的链接和 cron 的路径也要改成相同的版本。

[任务计划](/zh/additional_task_schedule)在 Xserver 管理页面的“Cron設定”（Cron 设置）中按下面这样设置（`(服务器ID)` 和 `(域名)` 请换成自己的）。

~~~
* * * * * cd /home/(服务器ID)/(域名)/laravel/exment && nice -n 15 /usr/bin/php8.3 artisan schedule:run >> /dev/null 2>&1
~~~

队列（[延迟执行通知处理](/zh/additional_queue)）在租用服务器上不能放置一直运行的 worker。`.env` 的 `QUEUE_CONNECTION` 请保持 `sync`（安装时的值）。设为 `database` 时，用 cron 每分钟处理积压的任务。

~~~
* * * * * cd /home/(服务器ID)/(域名)/laravel/exment && nice -n 15 /usr/bin/php8.3 artisan queue:work --stop-when-empty --max-time=50 >> /dev/null 2>&1
~~~


#### PHP 版本升级时的处理
更改 PHP 的版本时，请按下面的步骤进行。

- 版本升级的作业过程中，无法访问 Exment。
- 下面是从 PHP 8.2 更改为 PHP 8.3 的例子。
- 根据环境、导入的时期、版本和安装方法，步骤可能不同。

1. 在 Xserver 的管理页面中，点击“PHP Ver.切替”（切换 PHP 版本）。  
然后选择目标域名。

2. 在“PHPバージョン切替”（切换 PHP 版本）中切换到新的版本，点击“変更”（更改）。  
![Xserver 设置](../img/install/install_xserver6.png)  

3. 用 SSH 连接 Xserver。

4. 用下面的命令确认现在的 PHP 版本。  
（此时显示的是旧版本。）

~~~ 
php --version
~~~

5. 查看在“PHPバージョン切替”中选择的版本的路径。

~~~ bash
find /opt/php-*/bin -type f -name 'php'

## /opt/php-8.3.x/bin/php  ←本例中是这个
~~~

6. 把指向 PHP 的符号链接改为查到的路径。

~~~
ln -sfn /opt/php-8.3.x/bin/php $HOME/bin/php
~~~

7. 确认 PHP 的版本。如果是新的版本，就完成了。写在 cron 中的 PHP 路径也请改为新的版本。

~~~ 
php --version
~~~

### Sakura Internet 的情况
※已在标准套餐（スタンダードプラン）上确认可以运行。  
※在 Sakura Internet 上，“composer”的执行有时会中途结束。  
所以要像“nice -n 20 composer”这样，加上“nice -n 20”来执行。  
※在 Exment 7.3 及以前的版本中，在 Exment 的文件夹里执行 `composer update`、`composer install`、`composer require` 时，还要加上 `--ignore-platform-req=ext-sodium`（例：`nice -n 20 composer update --ignore-platform-req=ext-sodium`）。因为 Sakura 租用服务器的 PHP 没有 sodium 扩展。  

**(1) 创建 MySQL**

请事先创建好 Exment 用的**空**的 MySQL 数据库。在控制面板的数据库中新建（字符集 utf8mb4）。

请记下以下四项。在步骤 (7) 的安装界面中输入。

| 需要记下的内容 | 示例 |
|---|---|
| 主机名 | 列表中显示的 `mysqlNNN.db.sakura.ne.jp` |
| 数据库名 | 所创建的数据库的名称 |
| 用户名 | 账户名 |
| 密码 | 创建数据库时设置的密码 |

**(2) 更改公开的文件夹**

1. 在 Sakura Internet 管理菜单的“ドメイン/SSL設定”（域名/SSL 设置）中，选择要更改的域名。  
![Sakura Internet 设置](../img/install/install_rental1.png)  

2. 在“マルチドメインの対象のフォルダ”（多域名的目标文件夹）中更改指定文件夹。这里设为“/exment”。  
![Sakura Internet 设置](../img/install/install_rental2.png)  

**(3) 用 SSH 连接，设置 shell 和路径**

1. 用您的 ID 和密码，通过 SSH 连接。

2. 更改 shell。

~~~
which bash
#  /usr/local/bin/bash

chsh -s /usr/local/bin/bash
# Password:  ## 输入密码
# chsh: user information updated
~~~

3. 在 .bash_profile 中添加一行。

~~~ bash
## 仅当 .bash_profile 不存在时，先创建它（使 .profile 仍会被读取）
[ -f ~/.bash_profile ] || echo '[ -f ~/.profile ] && . ~/.profile' > ~/.bash_profile

## 仅当文件末尾没有换行时，先添加换行
[ -z "$(tail -c1 ~/.bash_profile)" ] || echo >> ~/.bash_profile

## 在文件末尾添加一行
echo 'export PATH=$PATH:$HOME/bin:$HOME/usr/local/bin' >> ~/.bash_profile
~~~

4. 先断开 SSH，再用 SSH 连接一次。

**(4) 安装 composer**

~~~ bash
cd ~
mkdir -p usr/local/bin/
curl -sS https://getcomposer.org/installer | php -- --install-dir=usr/local/bin/
## 改名
mv usr/local/bin/composer.phar usr/local/bin/composer
## 确认
nice -n 20 composer --version
# 显示出版本（例如“Composer version 2.…”）即为完成
~~~

**(5) 安装 Exment**

<span class="red bold big">绝对不要安装在“$HOME/www/”文件夹的正下方。写有数据库设置值、邮件密码等的设置文件会被公开到外部，造成严重的信息泄露。</span>  
这里创建“$HOME/laravel”文件夹，把 Exment 安装在里面。

~~~ bash
cd ~
mkdir laravel
cd laravel
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip
~~~

**(6) 只公开 public 文件夹**

把“$HOME/www/exment”创建为指向刚才创建的“$HOME/laravel/exment/public”文件夹的符号链接。  
这样，Laravel 的主体和设置值仍然放在对 Web 公开的文件夹之外，只有 laravel 的 public 文件夹位于 www 文件夹中。

~~~
ln -s $HOME/laravel/exment/public $HOME/www/exment
~~~

**(7) 继续安装**

这样，打开 Exment 的准备就完成了。  
请用浏览器打开网站，按照[简易安装的“安装初始数据”](/zh/quickstart_easy?id=安装初始数据)的步骤进行。  
※首次安装时，请在站点 URL 的末尾加上“/admin”打开。如果加“/admin”打不开，请去掉后再打开。安装后的 URL 由安装页面的“URL 前缀”决定（留空时没有“/admin”）。  



**(8) 设置任务计划（cron）**

不设置 cron，通知和自动备份就不会运行。请参照[任务计划](/zh/additional_task_schedule)中“Sakura Internet”的例子进行设置。  
在 Sakura Internet 上，不能通过 SSH 使用 `crontab` 命令。请在控制面板的“スクリプト”（脚本）→“CRON設定”（CRON 设置）中登记。

#### PHP 版本升级时的处理
更改 PHP 的版本时，请按下面的步骤进行。

- 版本升级的作业过程中，无法访问 Exment。
- 根据环境、导入的时期、版本和安装方法，步骤可能不同。

1. 在 Sakura Internet 的管理页面中，点击“スクリプト設定”（脚本设置）→“言語のバージョン設定”（语言版本设置）。  
![Sakura Internet 设置](../img/install/install_sakura1.png)  

2. 在“PHPのバージョン”（PHP 版本）中切换到新的版本，点击“保存”。  
![Sakura Internet 设置](../img/install/install_sakura2.png)  

3. 用 SSH 连接 Sakura Internet。

4. 确认 PHP 的版本。如果是新的版本，就成功了。

~~~ bash
php --version
~~~
