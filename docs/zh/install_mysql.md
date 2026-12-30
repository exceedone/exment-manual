# MySQL 安装步骤
这是为了在 Exment 中使用 MySQL 而安装和设置 MySQL 的步骤。  
※步骤可能因操作系统、版本、安装时期等而不同。  

请根据您使用的服务器，看下面的其中一项。

| 服务器 | 要看的地方 |
| ---- | ---- |
| Windows | 下面的“MySQL 设置(Windows)” |
| Linux | 下面的“MySQL 设置(Linux)”（步骤按是否已有 MySQL5.7 分开） |


## MySQL 设置(Windows)


- 推荐：升级之前，请先做[数据库备份](https://dev.mysql.com/doc/refman/8.4/en/mysqldump-sql-format.html)。

- 要继续使用 MySQL 5.7 的数据时，请在停止 MySQL 之前阅读下面“MySQL 设置(Linux)”中的“已有 MySQL5.7 时”。新安装的 8.4 中没有 5.7 的数据。

- (MySQL 正在运行时) 以管理员身份打开命令提示符，停止 MySQL。  
在开始按钮右边的“搜索栏”中输入“命令提示符”。  
右键单击“最佳匹配”上面一行显示的“命令提示符”。  
从出现的菜单中选择“以管理员身份运行”。
![MySQL 安装页面](../img/xampp/mysql_cmd1.png)   

~~~
net stop mysql57
net stop mysql80
~~~

- 打开下面的网站，下载 MySQL。  
※MySQL Installer 只为 MySQL 8.0 系列提供。MySQL 8.1 以后(包括 8.4)请用 MSI 或 ZIP 下载 MySQL Server。  
[MySQL Community Server Downloads](https://downloads.mysql.com/archives/community/)  

- 在 Select Version 中选择“8.4.X”，操作系统选择 Windows (x86, 64-bit)。  
![MySQL 安装页面](../img/xampp/mysql18.png)

- 下载下面的其中一个。
	- MSI Installer
![MySQL 安装页面](../img/xampp/mysql19.png)

- 运行下载的 MSI 文件，按页面的向导进行安装。
	- 在 Welcome 页面单击“Next”。

	- 同意 License Agreement，单击“Next”。

	- Setup Type 选择“Complete”。

		![MySQL 安装页面](../img/xampp/mysql21.png)
	- 单击“Install”。

	- 安装完成后，确认已勾选“Run MySQL Configurator”，然后单击“Finish”。

- MSI 安装完成后，MySQL Server Configurator 会自动打开。
	- 在“Welcome to the MySQL Server Configurator”中单击“Next”。

- Data Directory 保持最初的值，单击“Next”。

- Type and Networking:
	- Config Type: Development Computer
	- Connectivity: TCP/IP (默认端口是 3306)
	- 单击“Next”。

		![MySQL 安装页面](../img/xampp/mysql33.png)

- Accounts and Roles: 决定 root 用户的密码，单击“Next”。

	![MySQL 安装页面](../img/xampp/mysql34.png)

- Windows Service: 决定服务名(例: MySQL84)，单击“Next”。

	![MySQL 安装页面](../img/xampp/mysql35.png)

- Server File Permissions 保持最初的值，单击“Next”。

- Sample Databases 跳过，单击“Next”。

- 在 Apply Configuration 中单击“Execute”，完成后单击“Next”“Finish”。

	![MySQL 安装页面](../img/xampp/mysql38.png)

- 修改 my.ini。(C:\ProgramData\MySQL\MySQL Server 8.4\my.ini)

~~~
# 把下面的内容添加到末尾

local-infile=1
~~~

- 重新启动 MySQL。(服务名因环境而不同)

~~~
net stop MySQL84
net start MySQL84
~~~

### 添加环境变量 

- 在资源管理器中右键单击“此电脑”，单击“属性”。
![MySQL 环境变量](../img/xampp/mysql_command1.png)

- 单击“高级系统设置”。
![MySQL 环境变量](../img/xampp/mysql_command2.png)

- 单击“环境变量”。  
![MySQL 环境变量](../img/xampp/mysql_command3.png)

- 单击“用户变量”中的“Path”，再单击“编辑”。  
![MySQL 环境变量](../img/xampp/mysql_command4.png)


- 有“C:\Program Files\MySQL\MySQL Server 5.7\bin”这一行时，删除它。
![MySQL 环境变量](../img/xampp/mysql_command_env1.png)

- 单击“新建”，添加下面一行。  
 “C:\Program Files\MySQL\MySQL Server 8.4\bin”   
![MySQL 环境变量](../img/xampp/mysql_command_env4.png)

- 输入后，把打开的对话框全部用“确定”关闭。  


## MySQL 设置(Linux)
这是在 Linux 上安装 MySQL 的步骤。  
※需要时，请在命令的开头加上 sudo。  
※安装到 CentOS8、RHEL8 等时，请使用 dnf 命令，而不是 yum。

步骤按是否已经装有 MySQL5.7 而不同。

| 现在的状态 | 要看的地方 |
| ---- | ---- |
| 装有 MySQL5.7 | “已有 MySQL5.7 时（从 MySQL5.7 更新到 MySQL8.4）” |
| 没有装 MySQL5.7 | “没有 MySQL5.7 时（新安装 MySQL8.4）” |

<figure class="dg" data-dg="mysql_choose" role="group" aria-label="MySQL 安装方法的选择（Linux）">
<div class="dg-row">
<div class="dg-group wide c-gray"><div class="dg-title"><i class="dg-i i-data"></i>已安装 MySQL 5.7</div>
<div class="dg-node c-green main"><i class="dg-i i-share"></i><div class="dg-t"><b>可以准备新服务器</b><span class="dg-chips"><span>推荐</span></span><small>方法 A：迁移数据</small><small>旧服务器保持原样</small></div></div>
<div class="dg-node c-amber"><i class="dg-i i-update"></i><div class="dg-t"><b>只能使用一台服务器</b><small>方法 B：升级当前服务器</small><small>按 5.7 → 8.0 → 8.4 的顺序。<wbr>不能跳过 8.0</small></div></div>
</div>
<div class="dg-group c-gray"><div class="dg-title"><i class="dg-i i-server"></i>没有安装 MySQL 5.7</div>
<div class="dg-node c-blue main"><i class="dg-i i-download"></i><div class="dg-t"><b>新安装</b><small>前往 MySQL 8.4 的新安装</small></div></div>
</div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>首先进行备份</b><span class="dg-chips"><span>正确</span></span><small>数据库的转储和整个 Exment 文件夹</small><small>还要确认大小不为 0</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>在保留 5.7 数据的情况下直接安装 8.4</b><span class="dg-chips"><span>避免</span></span><small>MySQL 无法启动</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">根据当前状态和可用的服务器数量选择方法。<wbr>有 5.7 的数据时，<wbr>请先备份</figcaption>
</figure>

### 已有 MySQL5.7 时（从 MySQL5.7 更新到 MySQL8.4）
**请不要在保留 MySQL 5.7 数据的情况下直接安装 8.4，否则 MySQL 无法启动。** 要继续使用 5.7 的数据时，请用下面两种方法之一迁移。

- <span class="red bold">开始之前，请创建数据库的转储，并备份整个 Exment 文件夹。</span>请亲自确认文件存在且大小不为 0。
- **恢复时：** 使用下面的方法 A 时，只需把 `.env` 的 `DB_HOST` 改回旧服务器。请保留旧服务器一段时间，不要删除。切换之后输入的数据不在旧服务器中。
- <span class="red bold">请视为在新版本中使用过的数据无法恢复到旧版本。</span>开发公司不支持从 MySQL 8.x 恢复到 5.7（[MySQL 手册](https://dev.mysql.com/doc/refman/8.4/en/downgrading.html)，英语）。如果直接升级了服务器本身（方法 B），只能从备份重新构建。

#### 方法 A（推荐）：准备新服务器并迁移数据
不改动旧服务器，因此最安全。新服务器可以是同一台电脑的其他端口，也可以是其他服务器。示例中的数据库名为 `exment_database`，用户名为 `exment_user`，请按自己站点的 `.env` 更改。

<figure class="dg" data-dg="mysql_move" role="group" aria-label="方法 A 的全貌">
<div class="dg-row">
<div class="dg-node c-gray"><i class="dg-i i-data"></i><div class="dg-t"><b>旧服务器</b><small>MySQL 5.7</small><small>暂时保留，不要删除</small></div></div>
<div class="dg-arrow"><span>创建转储<em>mysqldump</em></span></div>
<div class="dg-node c-teal"><i class="dg-i i-file"></i><div class="dg-t"><b>exment.sql</b><small>确认最后一行是“Dump completed on …”</small></div></div>
<div class="dg-arrow"><span>导入转储<em>mysql</em></span></div>
<div class="dg-node c-blue main"><i class="dg-i i-data"></i><div class="dg-t"><b>新服务器</b><small>MySQL 8.4</small><small>先创建空的数据库和用户</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet h main"><i class="dg-i i-gear"></i><div class="dg-t"><b>Exment 的 .env</b><small>把 DB_HOST 改为新服务器</small></div></div>
</div>
<div class="dg-foot box" style="word-break:keep-all;overflow-wrap:anywhere">恢复时，<wbr>把 DB_HOST 改回旧服务器。<wbr>切换之后输入的数据不在旧服务器中。</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">不改动旧服务器，<wbr>把数据复制过去。<wbr>最后切换 Exment 的连接目标</figcaption>
</figure>

1. **准备新服务器。** 新服务器的安装方法请参阅下面的“没有 MySQL5.7 时（新安装 MySQL8.4）”。请在两台服务器上执行以下语句，确认**时区设置相同**。如果不同，迁移之后创建时间和更新时间的显示会有偏差。

   ~~~
   SELECT @@system_time_zone, @@global.time_zone, NOW();
   ~~~

2. 把 Exment 设为维护模式，并停止 cron 和队列 worker。

   ~~~
   php artisan down --render="errors::503"
   ~~~

3. 从旧服务器创建转储。**请务必加上 `--default-character-set=utf8mb4`。** 在 MySQL 5.7 中如果不加，表情符号等会变成“?”。

   **MySQL 服务器请使用 MySQL 的 `mysqldump`。** 如果 `mysqldump --version` 显示“MariaDB”，该转储无法导入 MySQL（[详细](/zh/backup?id=mysqldump-mysql)）。

   ~~~
   mysqldump -h (旧服务器) -u root -p --single-transaction --routines --triggers --hex-blob --default-character-set=utf8mb4 --result-file=exment.sql exment_database
   ~~~

   **对 MariaDB 服务器做转储时**，请同时加上 `--skip-add-locks`。在 10.11.17～10.11.19 和 11.4.11～11.4.13 中，还要加上 `--skip-disable-keys`（[详细](/zh/backup?id=mysqldump-mariadb)）。

   <span class="red bold">新服务器在同一台电脑的另一个端口上时，请在所有命令中加上 `-h 127.0.0.1 -P (端口)`。</span>否则可能会把转储导入到旧服务器。

4. 在新服务器上创建空的数据库和用户。

   ~~~
   CREATE DATABASE exment_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   CREATE USER 'exment_user'@'%' IDENTIFIED BY '(密码)';
   GRANT ALL ON exment_database.* TO 'exment_user'@'%';
   ~~~

5. 导入转储。请使用新服务器自带的 `mysql`。

   ~~~
   mysql -h (新服务器) -u root -p --default-character-set=utf8mb4 exment_database < exment.sql
   ~~~

6. 把 `.env` 的 `DB_HOST`（端口不同时还有 `DB_PORT`）改为新服务器。

   ~~~
   DB_HOST=(新服务器)
   ~~~

7. 显示“Connected”即表示已连接。结束维护模式，并立即确认可以登录、列表的件数和日期时间与以前相同、可以保存数据。没有问题时，启动 cron 和 worker。

   ~~~
   php artisan config:clear
   php artisan exment:check-connection
   php artisan up
   ~~~

- 请确认转储的最后一行是“-- Dump completed on ...”。
- 显示“you need (at least one of) the PROCESS privilege(s)”时，请在 `mysqldump` 中加上 `--no-tablespaces`。
- 为了能使用 Exment 的还原功能，请在新服务器的设置中写入 `local_infile=1`。
- 转储中也包含密码等机密信息。完成后请移到安全的地方或删除。

#### 方法 B：直接升级当前服务器
只能使用一台服务器时的方法。<span class="red bold">如果中途停止，只能从备份重新构建。</span>详细步骤请参阅开发公司的手册。

- **从 MySQL 5.7 请先升级到 8.0，然后再升级到 8.4。** 不能跳过 8.0（[MySQL 手册](https://dev.mysql.com/doc/refman/8.4/en/upgrade-paths.html)，英语）。我们试过，在 5.7 的数据文件夹上直接安装 8.4 时，MySQL 无法启动。从 5.7 到 8.0 的步骤在[这里](https://dev.mysql.com/doc/refman/8.0/en/upgrading.html)（英语）。
- **升级到 8.4 之前，请在 8.0 中更改用户的密码方式。** 从 5.7 开始使用的用户仍为旧方式（`mysql_native_password`），在 8.4 中一开始就无法使用。如果不更改就升级，Exment 和 root 都无法登录。请更改 `mysql.user` 中 `plugin` 为 `mysql_native_password` 的所有用户（包括 `root`）（`mysql.session` 和 `mysql.sys` 保持不变）。

  ~~~
  SELECT user, host, plugin FROM mysql.user;
  ALTER USER 'exment_user'@'%' IDENTIFIED WITH caching_sha2_password BY '(密码)';
  ALTER USER 'root'@'localhost' IDENTIFIED WITH caching_sha2_password BY '(密码)';
  ~~~

### 没有 MySQL5.7 时（新安装 MySQL8.4）
- 安装并启动 MySQL8.4。
<div style="margin-left: 2em;">※rpm 因操作系统的版本而不同。</div>
<div style="margin-left: 2em;">例如，AlmaLinux9.5 时，</div><br>

~~~
[root@localhost ~]# uname -a
Linux localhost.localdomain 5.14.0-503.11.1.el9_5.x86_64 #1 SMP PREEMPT_DYNAMIC Tue Nov 12 09:26:13 EST 2024 x86_64 x86_64 x86_64 GNU/Linux
~~~
<div style="margin-left: 2em;">如果是这样，</div><br>

~~~
sudo rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
~~~
<div style="margin-left: 2em;">就用上面的命令。</div><br>

~~~
# CENTOSSTREAM 时

rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023
dnf clean packages
dnf update -y

# 安装并启动 mysql-community-server
dnf install mysql-community-server -y
systemctl start mysqld
systemctl enable mysqld
~~~


~~~
# CENTOS 8 时
sudo rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el8-2.noarch.rpm
sudo rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023

# 执行这个命令，确认 mysql-community-server 是否存在
sudo yum search mysql-community-server

# 上面的命令显示“Error: Unable to find a match: mysql-community-server”这样表示不存在的消息时，请先执行下面的命令
sudo yum -y module disable mysql

# 安装并启动 mysql-community-server
sudo yum -y install mysql-community-server
sudo systemctl enable mysqld.service
sudo systemctl start mysqld
~~~



- 确认 MySQL 的初始密码。

~~~
cat /var/log/mysqld.log | grep -i 'temporary password'

#会输出下面这样的日志，请确认密码
2025-03-25T04:35:28.567119Z 6 [Note] [MY-010454] [Server] A temporary password is generated for root@localhost: et5k>Y.b0eJ.
~~~

- (可选)关闭密码策略。

~~~
vi /etc/my.cnf

#添加下面的 validate_password
[mysqld]
validate_password=OFF
~~~


- 重新启动 MySQL。

~~~
sudo systemctl restart mysqld
~~~

- 进行 MySQL 的初始设置。执行下面的命令。

~~~
mysql_secure_installation

Enter password for user root: (输入刚才复制的密码)

New password: (输入新密码)
Re-enter new password: (输入新密码)

Change the password for root? : n

Remove anonymous users? : y #删除匿名用户账号
Disallow root login remotely? : y # 删除可以从本地主机以外访问的 root 账号
Remove test database and access to it? : y # 删除 test 数据库
Reload privilege tables now? : y #重新读取 privilege 表
~~~

- 登录 MySQL。提示输入密码时，请输入上面设置的密码。

~~~
mysql -u root -p
~~~
- 修改 my.cnf。

~~~
vi /etc/my.cnf

# 把下面的内容添加到末尾

local-infile=1
~~~

- 重新启动 MySQL。

~~~
sudo systemctl restart mysqld
~~~

- 创建 Exment 用的数据库和用户。请根据安装 Exment 的服务器，执行下面两种中的一种。  
※这里把数据库名设为“exment_database”，用户设为“exment_user”。

**在同一台服务器上使用 Exment 和 MySQL 时**

~~~
CREATE DATABASE exment_database;
CREATE USER 'exment_user'@'localhost' IDENTIFIED BY '(exment_user 用的密码)';
GRANT ALL ON exment_database.* TO 'exment_user'@'localhost';
FLUSH PRIVILEGES;
~~~

这样，MySQL 就准备好了。不需要进行接下来的防火墙设置。

**在另一台服务器上使用 Exment 时**  
※这里把连接来源（Exment 的服务器）的 IP 地址设为“192.168.137.%”。

~~~
CREATE DATABASE exment_database;
CREATE USER 'exment_user'@'192.168.137.%' IDENTIFIED BY '(exment_user 用的密码)';
GRANT ALL ON exment_database.* TO 'exment_user'@'192.168.137.%';
FLUSH PRIVILEGES;
~~~

- **（仅在另一台服务器上使用 Exment 时）** 在防火墙的设置中，只允许从连接来源的 IP 地址访问 MySQL。  
※这里把连接来源的 IP 地址设为“192.168.137.%”。

~~~
firewall-cmd --permanent --new-zone=from_webserver
firewall-cmd --reload
firewall-cmd --permanent --zone=from_webserver --add-source="192.168.137.0/24"
firewall-cmd --permanent --zone=from_webserver --add-port=3306/tcp
firewall-cmd --zone=from_webserver --add-service=mysql
firewall-cmd --reload
~~~
