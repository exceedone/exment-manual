# 备份与还原
这里说明保存 Exment 数据的“备份”，以及用保存的数据恢复原状的“还原”的方法。

| 想做的事 | 查看的位置 |
|---|---|
| 现在马上备份 | 执行手动备份 |
| 每天等在固定的时间自动备份 | 执行自动备份 |
| 从备份恢复原状 | 还原 |
| 用命令进行 | (面向高级用户)用命令备份、(面向高级用户)用命令还原 |

<!-- mv:backup -->
**观看视频（59秒）**  
了解如何备份、检查备份，以及设置自动备份。

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/backup_en.webp" width="1280" height="720" aria-label="备份与还原" style="max-width:100%;height:auto"><source src="/media/howto/backup_x.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="zh" label="简体中文" src="/docs/media/howto/backup_zh.vtt?v=b1" default></video>

<small>语音：英语，Kokoro（合成语音），附中文字幕。画面中的数据和名称均为虚构。</small>
<!-- /mv:backup -->

## 概要
备份和还原例如在下面这样的时候使用。

- 在大规模更新数据之前先备份，不顺利时恢复原状。
- 每天备份，防备意外的故障。
- 把所有数据从现有的环境迁移到别的环境。（实施之前，请务必确认运行情况。）

备份的对象如下。
- 数据库
- 插件文件
- 附件
- 日志文件
- 配置文件

![把数据库和文件汇总为一个 zip，下载后在其他地方也保留一份。还原时使用 zip](img/backup/fig-backup.webp)

备份的 zip 放在服务器的 `storage/app/backup/list` 中。为防服务器损坏，请下载后在其他地方也保留一份。还原时，从列表中选择 zip，或者上传 zip。

## 注意
- 迁移到别的环境时，根据环境的不同，有时不能正常完成。  
特别是迁移到别的 OS(Windows 或 Linux)、别的种类的数据库(MySQL 或 MariaDB)、别的版本的数据库时，可能因为各种原因不能正常完成。  
请务必事先确认。

- 作为事先的确认，主要建议下面几点。
    - 先在开发环境等作为迁移目标进行。
    - 在只创建了表定义的阶段尝试迁移。
    - 让数据库的种类和数据库的版本保持一致。

- <span class="red">现在，SQLServer 不支持自动的备份和还原。  </span>
请按[备份与还原（SQL Server）](/zh/backup_sqlserver)的步骤手动备份和还原。

- 使用［数据归档］时，归档文件（`storage/app/data_archive` 文件夹）不包含在此备份中。请将整个文件夹另行复制。如果保存位置为“与备份相同的位置（S3 等）”，则为该位置中的 `data_archive` 文件夹。

## 画面
- 在左侧菜单中选择“管理员设置 > 备份”。  
或者访问下面的 URL。  
http(s)://(Exment的URL)/backup  
这样就会显示备份画面。
![备份画面](../img/backup/backup1.png)

> ※这个 URL 是不带“/admin”的标准设置（v7.2.1 及以后新安装的站点）下的 URL。如果 `.env` 的 `ADMIN_ROUTE_PREFIX` 有值（用以前的版本安装的站点是“admin”），请在站点 URL 的后面加上这个值（例：`http(s)://(Exment的URL)/admin/backup`）。详情请参阅[更改或删除 URL 中的“admin”](/zh/additional_prefix)。

## 备份
备份的方法有“手动”和“自动”2 种。

### 执行手动备份
这里是在任意时间手动备份的步骤。

- 点击页面右上角的［备份］按钮。  
![备份画面](../img/backup/backup2.png)  

- 显示确认对话框后，点击［确认］，然后请等待。  
**※备份需要很长时间。请不要操作，耐心等待。**
![备份画面](../img/backup/backup3.png)  

- 完成后会显示消息。  
备份列表中会出现创建时间为执行时间的文件。
![备份画面](../img/backup/backup4.png)  
![备份画面](../img/backup/backup5.png)  

- 创建的备份文件可以下载。  
请点击备份所在行的［下载］链接。  
![备份画面](../img/backup/backup6.png)  

- 创建的备份的文件名可以更改。  
请点击备份所在行的［编辑文件名］链接。  
※不能设置包含半角片假名、符号的名称。
![备份画面](../img/backup/backup9.png)  
- 输入文件名后，请点击［提交］按钮。
![备份画面](../img/backup/backup10.png)  

- 完成后会显示消息，备份列表中的文件名会改变。
![备份画面](../img/backup/backup11.png)  

![备份画面](../img/backup/backup12.png)  

### 执行自动备份
可以在固定的时间自动备份。  
定期备份，在不小心把数据更新错了很多等时候也可以恢复。  
**※需要事先进行[任务计划](/zh/additional_task_schedule)设置。**

下面以在“夜间 3 点”“每隔 1 天”备份、保留“7 代备份”的设置方法为例。  

- 在“备份设置”中，把“自动备份”选为“YES”。
![备份画面](../img/backup/backup7.png)  

- 更改选项的设置。
![备份画面](../img/backup/backup8.png)  

- 然后点击页面下方的［保存］按钮。  

<h3 id="backup_command"><a href="#/zh/backup?id=backup_command" data-id="backup_command" class="anchor"><span>(面向高级用户)用命令备份</span></a></h3>

也可以用命令备份。请在项目的根目录执行下面的命令。

~~~
php artisan exment:backup
~~~

- 不指定“--target=”时，备份所有的对象(数据库、插件文件、附件、日志文件、配置文件)。
- 要限定对象时，在“--target=”中用逗号分隔指定下面的键。
    - database : 数据库
    - plugin : 插件文件
    - attachment : 附件
    - log : 日志文件
    - config : 配置文件

~~~
# 例：只备份数据库和附件时
php artisan exment:backup --target=database,attachment
~~~


<a id="check-backup-db"></a>

<h3 id="check_backup_db"><a href="#/zh/backup?id=check_backup_db" data-id="check_backup_db" class="anchor"><span>确认备份中是否包含数据库</span></a></h3>

在 6.2.19 及之前、7.0、7.1，以及 7.2.8 及之前的版本中，根据 mysqldump 客户端与数据库服务器的组合，备份有时显示“成功”却没有包含数据库（`.sql` 文件为 0 字节）。例如：MariaDB 11.4 及以后的客户端工具，与使用自签名证书的 MySQL 8，或与没有 TLS 的 MariaDB 组合时。mysqldump 失败时也会发生同样的情况。**在 6.2、7.0、7.1 以及 7.2.8 及之前的版本中，用这样的备份还原时，不会报错，但用户、设置等表会被清空。**

- 打开备份的 zip，查看最上层的各个 `.sql` 文件的大小。**如果有 0 字节或小于 1 KB（只有文件头）的文件，说明该备份没有完整包含数据库。请不要用它还原。**
- 请再用文本编辑器打开 `table_definition.sql`，查看最后一行是否以 `-- Dump completed` 开头。如果没有，说明转储中途停止了。请不要用该备份还原。
- 6.2 请更新到 6.2.20 或以上，7.2 请更新到 7.2.9 或以上，然后重新备份，并用同样的方法确认。7.0、7.1 请在每次备份后都进行确认。
- 从 v7.2.9 起，mysqldump 失败或只生成空文件时，备份会失败，并显示原因和提示。还原会在修改数据库之前确认所有文件和连接，确认失败时会显示没有还原、数据库没有改变，并停止。自动备份失败时会写入日志。用空的（0 字节）备份 zip 还原时，也会同样停止（以前显示“成功”，但什么都没有还原）。但是，不是 0 字节而是中途被截断的文件，在 v7.2.9 及以上版本中也不一定会被拒绝。用旧版本制作的备份，请在还原之前按上面的方法确认。
- 从 6.2.24、7.0.10、7.1.7 起，如果 `.sql` 是空的，或发现存放表数据的 `.sql` 中途被截断，还原也会在修改数据库之前停止。`table_definition.sql` 中途被截断时可能无法发现，请按上面的说明查看最后一行。
- 自动备份时，在 6.2.19 及之前、7.0、7.1，以及 7.2.8 及之前的版本中，失败的备份也会计入保留份数。如果连续失败，正确的备份会从最旧的开始被删除。请不时用同样的方法确认自动备份的 zip。
- 请确认保存备份的位置有剩余空间，并把 zip 的大小与前一天的进行比较。如果突然变小，请查看里面的内容。
- 从 6.2.21、7.2.10、7.3.0 起，备份中不包含数据库的视图。Exment 的视图会在还原时重新创建。如果您自己创建了视图，请另外保存。

<a id="backup-db-rights"></a>

#### 备份所需的数据库用户权限
按照[服务器](/zh/server)的步骤用 `GRANT ALL PRIVILEGES` 创建的用户，权限已经足够。如果限制了权限，除 `SELECT` 之外，还需要 `LOCK TABLES`；6.2.20、7.0.9、7.1.6、7.2.9 及之前的版本会同时转储视图，还需要 `SHOW VIEW`。缺少时 `mysqldump` 会失败。

请以数据库管理员身份按如下方式授予权限。请把数据库、用户、主机（`@` 之后，如 `localhost`、`%`）的名称改为站点所使用的名称。用站点的用户连接并执行 `SELECT CURRENT_USER();`，即可看到用户和主机。如果显示 `Can't find any matching row in the user table` 或 `You are not allowed to create a user with GRANT`，说明该名称不对。

~~~sql
GRANT SELECT, LOCK TABLES, SHOW VIEW ON exment_database.* TO 'exment_user'@'localhost';
~~~

<a id="mysqldump-mysql"></a>

#### 自己使用 mysqldump 时（MySQL 服务器）
对 MySQL 服务器使用 MariaDB 的 `mysqldump` 时，转储不会报错，但**无法导入 MySQL**：存在使用搜索索引的列时，导入会以 `ERROR 3105` 停止。

- MySQL 服务器请使用 **MySQL 的 `mysqldump`**，或使用 **Exment 的备份**（`php artisan exment:backup`）。v7.2.9 起的 Exment 备份，用两种客户端都可以还原。
- 如果 `mysqldump --version` 显示“MariaDB”，就是 MariaDB 的。在 Debian 等部分系统上，安装的 `mysqldump` 是 MariaDB 的。
- docker-exment 的 PHP 镜像中的 `mysqldump` 也是 MariaDB 的。MySQL 服务器的转储，请用 MySQL 容器中的 `mysqldump` 来做。
- 数据库服务器为 MariaDB 的站点不受影响。

已有的转储可以通过前两行判断：第 1 行或第 2 行中有“MariaDB dump”，就是 MariaDB 的；第 1 行是“-- MySQL dump …”，就是 MySQL 的。也请确认最后一行是“-- Dump completed on …”。

~~~
head -2 exment.sql
~~~

在 docker-exment 中使用 MySQL 的站点，请在 docker-exment 的文件夹中按以下方式转储。请在 Linux 终端中执行（Windows 上请在 WSL 中）。

~~~
# 转储
docker compose -f docker-compose.mysql.yml exec -T mysql sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysqldump -uroot --single-transaction --routines --triggers --hex-blob --default-character-set=utf8mb4 "$MYSQL_DATABASE"' > exment.sql

# 恢复（现在的数据会被覆盖并丢失）
docker compose -f docker-compose.mysql.yml exec -T mysql sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysql -uroot --default-character-set=utf8mb4 "$MYSQL_DATABASE"' < exment.sql
~~~

转储之后添加的表，恢复后仍会保留。

<a id="mysqldump-mariadb"></a>

#### 自己使用 mysqldump 时（MariaDB 服务器）
把行数较多的表的转储导入 MariaDB 服务器时，导入结束后，数据库的 CPU 使用率有时仍会居高不下。在 MariaDB 10.6 中，数据库还可能用尽内存而停止。这会发生在有使用搜索索引的列的表上。这是 MariaDB 的行为，不是 Exment 的缺陷。

- 做转储时，**请加上 `--skip-add-locks`。** 我们在 MariaDB 10.6、10.11、11.4 上确认过，加上后没有发生。
- 没有 `mysqldump` 时，请使用 `mariadb-dump`。选项相同。
- 使用 Exment 的备份和还原时没有发生（在 MariaDB 10.6、10.11 上确认）。
- MySQL 服务器不需要加这个选项。

~~~
mysqldump -h (服务器) -u root -p --single-transaction --routines --triggers --hex-blob --default-character-set=utf8mb4 --skip-add-locks --result-file=exment.sql exment_database
~~~

已有的转储，请在导入时去掉锁定表的行。请在 Linux 终端中执行。原文件不会改变，导入的数据也相同（在 MariaDB 10.6、10.11、11.4 上确认）。

~~~
# 恢复（现在的数据会被覆盖并丢失）
sed -e '/^LOCK TABLES `.*` WRITE;$/d' -e '/^UNLOCK TABLES;$/d' exment.sql | mariadb -h (服务器) -u root -p --default-character-set=utf8mb4 exment_database
~~~

<a id="mariadb-dump-memory"></a>

**在 MariaDB 10.11.17～10.11.19 和 11.4.11～11.4.13 中，导入转储时，数据库的内存占用可能会不断增加，直到数据库停止。** 导入结束后仍会继续增加。

- 建议 **10.11 使用 10.11.20 以上，11.4 使用 11.4.14 以上**。我们在 10.11.20 和 11.4.14 上确认过，没有发生。
- 要在上述版本中导入时，请同时加上 `--skip-add-locks` 和 `--skip-disable-keys` 重新做转储。我们在 11.4.12 上确认过，没有发生（请在 Linux 终端中执行）。

~~~
mariadb-dump --single-transaction --skip-add-locks --skip-disable-keys (数据库名) > exment.sql
~~~

- 已经发生时，重启数据库后内存停止增加（在 11.4.12 上确认）。再次导入同一个转储之前，请先采取上面两种方法之一。
- 使用 `php artisan exment:restore` 还原时没有发生（在 11.4.12 上确认）。

#### 给 mysqldump・mysql 传递选项
客户端与服务器的 TLS 设置不一致时，可以在 `.env` 中添加选项（v7.2.9 起）。

~~~
# 添加到 mysqldump（备份）的选项
EXMENT_DB_DUMP_OPTIONS=--skip-ssl-verify-server-cert
# 添加到 mysql（还原及其之前的连接确认）的选项
EXMENT_DB_RESTORE_OPTIONS=--skip-ssl-verify-server-cert
~~~

- MariaDB 客户端：`--skip-ssl-verify-server-cert`（也可以在 my.cnf 的 `[client]` 中写 `skip-ssl-verify-server-cert`）
- MySQL 客户端：`--ssl-mode=DISABLED`，或指定 CA 文件 `--ssl-mode=VERIFY_CA --ssl-ca=...`
- 写好后，执行 `php artisan config:cache`（[使修改生效](/zh/config?id=使修改生效)）。

#### MySQL 8 中 local_infile 为 OFF 时
在 MySQL 8 中，`local_infile` 默认为 OFF。在这样的环境中，v7.2.8 及之前的还原，有时会在替换表之后 `LOAD DATA LOCAL INFILE` 失败，导致表在中途被清空。**在这样的服务器上，请不要使用 v7.2.8 及之前的还原，请先升级到 v7.2.9。**

从 6.2.24、7.0.10、7.1.7、7.2.9 起，会在修改数据库之前确认这一点，失败时显示提示并停止。还原之前，请在 MySQL 服务器上将 `local_infile` 设为 ON（如下写入服务器的 my.cnf 并重启，或执行 `SET GLOBAL local_infile=1;`）。

~~~
[mysqld]
local_infile=1
~~~

- `LOAD DATA LOCAL INFILE` 由 Exment（PHP）发送给数据库（导入自定义表的数据时）。需要的是数据库服务器上的 `local_infile=ON`，以及 PHP 连接的选项 `PDO::MYSQL_ATTR_LOCAL_INFILE`。PHP 一侧由 Exment 自动开启，无需设置。mysql 命令（导入表定义时）不需要 `--local-infile`。

#### 使用 docker-exment 时
在 docker-exment 的 PHP 镜像中，`mysql`・`mysqldump` 是 MariaDB 的客户端。最新的 docker-exment 在镜像中放入了设置文件，使该客户端能连接到 stack 中的 MySQL・MariaDB。请获取最新的 docker-exment（`git pull`），并重新构建 PHP 镜像（例如 `docker compose build php` 之后 `docker compose up -d`）。详情请参阅 [docker-exment 的 README](https://github.com/exceedone/docker-exment#the-mysql-and-mysqldump-clients-in-the-php-container)。

## 还原
还原(恢复)数据的方法有“从备份列表选择”和“上传”2 种。  

<span class="red bold">还原后，当前的数据会被替换为备份时的数据。备份之后输入或更改的数据会丢失。</span>

还原之前，请先做以下两件事。

1. **备份当前的状态。** 如果还原不顺利，还原这个备份就可以回到当前的状态。  
v7.3.0 及以后的版本，还原画面中的“备份当前数据（推荐）”保持 YES，就会在还原之前自动备份（文件名是“beforerestore”加日期和时间）。更早的版本，请先执行[手动备份](/zh/backup?id=执行手动备份)。
2. **确认要还原的文件的名称和日期。**

### 还原时的注意
- 备份时的 Exment 版本和现在安装的 Exment 版本不同时，还原之后需要把数据库更新到最新。  
例： 
    - 备份时的版本：v1.1.6 
    - 现在的版本：v1.2.0  
    →需要把数据库更新到最新  
    
这时，请在还原后执行下面的命令。  

~~~
php artisan exment:update
~~~

- **等待中的通知（使用队列 worker 的站点）：** 恢复之前，请停止 worker，并清空 `jobs` 表。请先查看其中是否还有应当发送的通知。如果留着就恢复，恢复之后 worker 会执行它们，之前等待的邮件会被发送出去。

    ~~~sql
    -- MySQL / MariaDB
    SELECT id, queue, FROM_UNIXTIME(created_at), LEFT(payload, 3000) FROM jobs;
    DELETE FROM jobs;
    ~~~

    `DELETE FROM jobs;` 不仅会删除通知，还会删除等待中的其他任务（备份、搜索索引的更新等）。

    备份中也可能包含当时等待的通知。恢复之后、启动 worker 之前，请再看一次。

- 还原之后会自动退出登录。请用备份中的用户的 ID 和密码登录。  
- 还原之后，请查看主要表和用户的数据条数是否与备份时一致。在页面上创建的表和用户的数据文件（`.tsv`）如果中途被截断，即使显示“成功”，也可能有一部分数据没有恢复，有的用户无法登录。  

- 从 v4.1.0 起，还原进行期间会进入维护模式。  
还原结束后，维护模式会自动解除。万一因为某种原因维护模式没有解除，请按[解除维护模式](/zh/troubleshooting)的步骤解除维护模式。


### 从备份列表选择
这是从以前执行的备份列表中选择要还原的文件来恢复数据的方法。  

- 在备份列表中，确认要还原的文件的名称和日期，然后点击该行的［还原］。  
![备份画面](../img/backup/restore1.png)  

- 显示确认画面。请确认当前的数据可以被替换，然后按画面的提示操作。  
v7.3.0 及以后的版本，会显示“将被替换的内容”和“备份当前数据（推荐）”。确认内容后，在“关键字”中输入 `restore me` 并提交。
- 还原开始后，请等待。  
**※还原需要很长时间。请不要操作，耐心等待。**
![备份画面](../img/backup/restore2.png)  

- 显示完成消息，就表示已经回到备份时的环境。  
会自动转到登录页面。  
![备份画面](../img/backup/restore3.png)  

### 上传
这是把保存在手头（本地）的备份上传到 Exment 来恢复数据的方法。  
**※上传的文件太大时，有时不能正常完成。** 这时请看下面的[文件过大无法上传时](/zh/backup?id=文件过大无法上传时)。  

- 点击页面右上角的［还原］按钮。  
![备份画面](../img/backup/restore4.png)  

- 显示文件上传的对话框后，选择下载到本地的备份文件。确认文件的名称和日期，然后点击“提交”。  
v7.3.0 及以后的版本，在点击“提交”之前，请确认“备份当前数据（推荐）”是 YES，并在“关键字”中输入 `restore me`。  
![备份画面](../img/backup/restore5.png)  

- 点击“提交”按钮后，请等待。  
**※还原需要很长时间。请不要操作，耐心等待。**

- 显示完成消息，就表示已经回到备份时的环境。
![备份画面](../img/backup/restore6.png)  



### 文件过大无法上传时
用“上传”还原时，如果备份文件太大，还原有时会失败。  
这时，请用下面任何一种步骤进行还原。  


#### (1)更改上传上限

- 请按[更改 PHP 设置值](/zh/additional_php_ini)的步骤更改上传大小的上限。

#### (2)把备份文件直接放到服务器上

- 把下载的备份文件放到服务器的下面的路径。  

~~~
(项目的根目录)/storage/app/backup/list
~~~

- 重新加载备份画面。  

- 备份列表中会增加放置的备份文件。请按上面的“从备份列表选择”的步骤进行还原。


### 备份画面或命令显示错误时
备份画面或命令有时会显示下面这样的消息。

![备份画面](../img/backup/backup_error.png)  

出现这个错误时，可能是服务器上没有进行备份和还原所需的设置。  
请查看[故障排除](/zh/troubleshooting)，更改服务器的设置。


### 还原后要初始化自定义数据等时
还原后，可以刷新保存的 Exment 自定义数据等，从头创建数据。  
详情请参阅[刷新自定义数据](/zh/refresh_data)。


### 使用 SQL Server 时
使用 SQLServer 时，现在 Exment 不支持从画面备份和还原。需要手动操作。  
详情请参阅[备份与还原（SQL Server）](/zh/backup_sqlserver)。

<a id="restore-emoji-62"></a>

### 在 6.2 上还原之前（表情符号和“𠮷”这样的汉字）
在 6.2.23 及以前的版本中，如果自定义表的数据中有表情符号或“𠮷”这样的汉字，还原时可能无法正确恢复。在 MySQL 8 上，会因错误（1300）停止，自定义表变空。在 MariaDB 上，可能不报错而变成“????”。备份中自定义表的数据本身是正确的。7.0 及以上不会发生。

此问题已在 6.2.24 中修正。在 6.2.24 上不需要下面的命令。

在 6.2.23 及以前的版本上还原时，请在还原之前，在 Exment 的文件夹中执行一次下面的 1 行命令。

Linux、Mac

~~~
sed -i.bak "s/CHARACTER SET 'UTF8'/CHARACTER SET 'utf8mb4'/" vendor/exceedone/exment/src/Database/MySqlConnection.php
~~~

Windows（请在**命令提示符**中执行，不能在 PowerShell 中使用）

~~~
php -r "$f='vendor/exceedone/exment/src/Database/MySqlConnection.php';$q=chr(39);file_put_contents($f,str_replace('CHARACTER SET '.$q.'UTF8'.$q,'CHARACTER SET '.$q.'utf8mb4'.$q,file_get_contents($f)));"
~~~

- 即使还原因错误（1300）停止、自定义表变空，备份（zip）仍然保留。执行上面的 1 行命令之后，再次还原同一个 zip，自定义表的数据就会恢复（已在 6.2 和 MySQL 8.4 上确认）。
- 已经变成“????”的数据无法恢复。如果还保留着原来的备份（zip），请执行上面的 1 行命令之后，再次还原。现在的数据会被替换为备份时的数据。
- 其他表（设置等）中，这些字符可能在生成备份时就已丢失。



<h3 id="restore_command"><a href="#/zh/backup?id=restore_command" data-id="restore_command" class="anchor"><span>(面向高级用户)用命令还原</span></a></h3>

也可以用命令还原。

- 把下载的备份文件放到服务器的下面的路径。  

~~~
(项目的根目录)/storage/app/backup/list
~~~

- 请在项目的根目录执行下面的命令。

~~~
php artisan exment:restore (zip文件名)
~~~

- 省略 zip 文件名时会显示备份列表，请选择要还原的文件。
- 执行前会显示确认消息。要不显示确认消息直接执行时，请指定“--yes”。

~~~
# 例：不显示确认消息直接还原时
php artisan exment:restore (zip文件名) --yes
~~~

<h3 id="change_backup_target"><a href="#/zh/backup?id=change_backup_target" data-id="change_backup_target" class="anchor"><span>(面向高级用户)更改备份位置</span></a></h3>

通常，备份文件放在 Web 服务器里。  
也可以把备份文件放在别的地方。放在别的地方的话，即使 Web 服务器发生故障不能启动，也可以从那里下载备份文件来恢复 Exment。

※设置步骤已经移到[更改文件的保存位置](/zh/additional_file_saveplace)。


### 注意事项
- 有些服务器不能更改备份位置。  
特别是租用服务器，**有时会因为提供公司的设置而限制 FTP 等**。请事先了解。
