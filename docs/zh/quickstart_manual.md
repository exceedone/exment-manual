# 安装步骤（手动安装）
这是用命令一步一步手动安装 Exment 的步骤。  
※如果不确定用哪种方法，建议使用 zip 的[简易安装](/zh/quickstart_easy)，不需要 composer。  
※本页是 Exment v7.0.0 以后的安装步骤。在 Exment v6.x 以前（Laravel10.X，管理页面的库是 laravel-admin），Laravel 的版本、要安装的软件包等不同。关于 v6.x 和 v7.0.0 的不同，请看[更新步骤 v7.0.0](/update/v7_0_0)（英语）。  

## 安装的流程
1. **准备服务器**（Web 服务器和数据库）
2. **创建 Laravel 的项目**
3. **更改 `.env`**（数据库、语言、时区等）
4. **安装 Exment**
5. **执行命令**
6. **进行初始设置**

<span class="red bold">3 的 `.env` 的更改，请一定在 4 之前进行。</span>

<figure class="dg" data-dg="manual_order" role="group" aria-label="手动安装的顺序">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-server"></i><div class="dg-t"><b>准备服务器</b><small>Web 服务器和数据库</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>创建 Laravel 的项目</b><small>用 composer 命令</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-pencil"></i><div class="dg-t"><b>更改 .env</b><small>数据库、语言、时区</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet h"><i class="dg-n corner">4</i><i class="dg-i i-download"></i><div class="dg-t"><b>安装 Exment</b><small>composer require</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">5</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>执行命令</b><small>php artisan exment:install 等</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">6</i><i class="dg-i i-check"></i><div class="dg-t"><b>进行初始设置</b><small>在浏览器中</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>在 3 之后进行 4</b><span class="dg-chips"><span>正确</span></span><small>先把 .env 的数据库设置改为您使用的数据库，<wbr>再安装 Exment</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>在 3 之前进行 4</b><span class="dg-chips"><span>避免</span></span><small>数据库仍是初始值 sqlite，因此会显示错误</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">容易弄错的是 3 和 4 的顺序。<wbr>请一定在安装 Exment 之前更改 .env</figcaption>
</figure>

## 注意事项
- 安装时出现错误的话，请参考[故障排除](/zh/troubleshooting)。
- ※非常抱歉，目前不受理关于安装步骤和服务器搭建的个别咨询。需要个别支持时，请申请收费的支持服务。　　

## 搭建服务器
还没有搭建服务器时，请准备 Web 服务器和数据库服务器。  
搭建方法请看[这里](/zh/server)。


## Exment 应用的设置
服务器准备好后，进行 Exment 应用的设置。

### 安装 Laravel（创建项目）
- 在命令行中执行下面的命令。  
※创建的项目的文件夹，在本手册中叫做“根目录”。  
※Exment 目前只支持 Laravel 的版本 12.X。请不要用其他版本安装。  

~~~
composer create-project "laravel/laravel=12.*" (项目名)
cd (项目名)
composer config audit.ignore PKSA-2q83-1815-s24b
~~~

- Composer 2.9 及以上版本需要执行 `composer config audit.ignore PKSA-2q83-1815-s24b`。Composer 2.9 及以上版本的依赖包安全检查，会因安全公告 `PKSA-2q83-1815-s24b` 而阻止 Exment 使用的旧 PDF 库（tecnickcom/tcpdf 6），后面的 `composer require exceedone/exment` 会报错停止。该公告涉及把互联网上的文件读入 PDF 的功能，Exment 不使用此功能。此命令只把这一条公告排除在检查之外。Exment 换用新的 PDF 库后就不再需要。


### 更改 .env

打开 ".env"，添加、更改下面的内容。

- <span class="red bold">.env 的更改，请在下面的“安装 Exment”之前进行。</span>在 Laravel12 的初始设置中，数据库是“sqlite”。在更改之前安装 Exment 的话，会显示错误。
- <span class="red bold">请特别确认下面的值。</span>

| 项目 | 说明 |
|---|---|
| DB_CONNECTION | 您使用的数据库是 MySQL、MariaDB 还是 SQL Server，值不同 |
| 表名前缀（DB_PREFIX） | 不能使用。请保持为空（`config/database.php` 中的 `prefix` 也一样） |
| APP_TIMEZONE、APP_LOCALE | 语言和时区。请在安装之前填入值 |
| APP_ENV、APP_DEBUG | 实际使用的站点（正式环境），请设为 `APP_ENV=production`、`APP_DEBUG=false`。如果保持 `APP_DEBUG=true`，出错时会在画面上显示错误的详细内容 |
| SESSION_DRIVER、CACHE_STORE、QUEUE_CONNECTION | 会话、缓存、队列的设置。请改成下面的值（理由请看紧接着的说明） |

- 在 Laravel12 中，会话、缓存、队列的初始值是“database”。保持这样的话，在安装之前打开页面时会出错。另外，发送邮件等通知会一直积压在队列中，不被执行。
- 为了与 v6.x 以前（Laravel10）的动作相同，请改成下面的值。使用队列时，请参考[延迟执行通知处理](/zh/additional_queue)。
- 下面的例子是 MySQL 的情况。请把 `APP_URL` 和以 `DB_` 开头的值改成符合您环境的值。`.env` 中已有同名的行时，请更改那一行（行首有 `#` 时，去掉 `#`）。

~~~
# 以下是必须设置的项目 --------------------
#基本设置
APP_URL=http://XXXX.com #访问这个站点的 URL。不需要 "admin"

# 正式站点的设置。不在画面上显示错误的详细内容
APP_ENV=production
APP_DEBUG=false

# 更改数据库的设置值
# DB_CONNECTION 只写 1 行。
# MySQL 时写 mysql，MariaDB 时写 mariadb，SQL Server 时写 sqlsrv
DB_CONNECTION=mysql

DB_HOST=127.0.0.1 #数据库的主机名
DB_PORT=3306 #数据库的端口号（SQL Server 的默认值是 1433）
DB_DATABASE=homestead #Exment 用的数据库名
DB_USERNAME=homestead #Exment 用数据库的用户名
DB_PASSWORD=secret #Exment 用数据库的密码

# 日语和日本时间的设置。复制、粘贴来设置
APP_TIMEZONE=Asia/Tokyo
APP_LOCALE=ja

# 会话、缓存、队列的设置。从 Laravel12 的初始值（database）更改
SESSION_DRIVER=file
CACHE_STORE=file
QUEUE_CONNECTION=sync


# 以下是可选的设置项目 --------------------

# https 通信时，去掉下一行开头的“# ”
# ADMIN_HTTPS=true

# 密码哈希（bcrypt）的计算成本（轮数）。可选设置，默认值是 12。
# OWASP 推荐 10 以上。只在想更改默认值时设置。
# 用其他成本做了哈希的密码，在用户下次登录时会自动重新哈希。
# https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
BCRYPT_ROUNDS=12
~~~


### 安装 Exment
- 在根目录执行下面的命令。  
※管理页面的库“exceedone/exment-admin-core”会作为 Exment 的依赖库自动安装。不需要另外安装。

~~~
composer config --no-plugins allow-plugins.kylekatarnls/update-helper true
composer require exceedone/exment=^7.0 -W

# 想指定 Exment 的版本时，改为执行下面的命令。例：v7.0.0
composer require exceedone/exment=7.0.0 -W
~~~


### 执行命令
- 执行下面的命令。

~~~
php artisan vendor:publish --provider="Exceedone\Exment\ExmentServiceProvider"
php artisan passport:keys
php artisan exment:install
~~~

## 设置完成
安装完成后，请接着进行[初始设置](/zh/first_setting)。  


## 其他追加设置
到这里的作业完成后，就可以开始使用 Exment 了。不过，要使用一部分功能，有时需要追加设置。  
请看下面的链接。  
- [追加设置](/zh/quickstart_more)



[←返回安装-概要](/zh/quickstart)
