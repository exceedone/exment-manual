# 更新
这是把 Exment 升级到新版本的步骤。  
哪个版本改变了什么，请看[发行说明](/release_note)（英语）。

<!-- mv:update -->
**观看视频（69秒）**  
了解更新的顺序：先备份，最后确认版本和数据条数。

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/update_en.webp" width="1280" height="720" aria-label="更新" style="max-width:100%;height:auto"><source src="/media/howto/update_x.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="zh" label="简体中文" src="/docs/media/howto/update_zh.vtt?v=b1" default></video>

<small>语音：英语，Kokoro（合成语音），附中文字幕。画面中的数据和名称均为虚构。</small>
<!-- /mv:update -->

## 更新的流程
1. **确认现在的版本**
2. **进行备份**
3. **更新**（步骤随现在的版本而不同）
4. **更新之后确认**（也确认附带的官方插件的新版本）

## 1. 确认现在的版本
- 在页面上看：“系统设置”→“系统版本信息”→“当前版本”
- 在文件中看：`composer.lock` 的 `exceedone/exment` 的 `version`

## 2. 进行备份
更新之前，请备份数据。详情请看[备份](/zh/backup)。

- 以管理员登录 Exment，打开左侧菜单的“管理员设置”→“备份”。
- 点击右上角的［备份］按钮。会生成数据和附件的备份。
- 点击生成的备份文件，下载保存。
- 打开下载的 zip，查看文件名以 `.sql` 结尾的文件的大小。如果有 0 字节的文件，说明备份不完整，请重新备份后再更新。详情请看[备份的确认方法](/zh/backup?id=check_backup_db)。
- 记下主要表的数据条数，以便更新之后比较。
- 也请把 `composer.json` 和 `composer.lock` 复制到 Exment 文件夹之外。[恢复到更新之前的版本](/zh/update?id=go-back)时需要。

※ 使用下面的“更新批处理”时，批处理会自动进行备份。

※ 自己用 `mysqldump` 转储 MySQL 服务器的站点，请先阅读[自己使用 mysqldump 时](/zh/backup?id=mysqldump-mysql)。

## 3. 更新
### 使用哪个步骤
由现在的版本和想升级到的版本决定。

| 现在的版本 | 要做的事 |
|---|---|
| **v7.x**（在 v7 之内升级） | 用下面的“[普通的更新](/zh/update?id=普通的更新)”升级。<span class="red bold">但从 v7.2.x 升到 v7.3.0 以上，请参阅“[更新到 v7.3](/zh/update/v7_3_0)”</span>（根据 composer.json 的写法，仅靠 `composer update` 可能会停留在 v7.2） |
| **v6.x 以下** | 需要先进行下面的“[从旧版本升级时](/zh/update?id=从旧版本升级时)”的步骤 |

- 从 v7.0.x 升级到 v7.1.0 以上时，<span class="red bold">页面设计会变为“现代”。</span>要恢复以前的外观，请在“系统设置”的[页面设计](/zh/system_setting)中选择“经典”。

### 普通的更新
方法有 3 种。要做的事都一样（备份 → 获取新的程序 → 更新数据库）。

| 方法 | 适合的人 |
|---|---|
| **A. 更新批处理（推荐）** | 只想在服务器上执行 1 个文件 |
| **B. 用命令进行** | 想自己一个一个地执行 |
| **C. 自动更新** | 想每天自动升级到新版本（[自动更新](/zh/update_auto)） |

**v7.3.10・v7.2.14 及以前的站点**：第一次可能需要另外的步骤（按平常的步骤，版本可能不报错地停留在以前的版本，或在 Composer 2.9 及以上 `composer update` 会停止）。请参阅 [Updating Exment](/update_vs_upgrade)（英文）。

#### A. 更新批处理（推荐）
**(1) 下载批处理（只在第 1 次）**

放在安装 Exment 的文件夹（项目的根目录）中。

| 服务器 | 要做的事 |
|---|---|
| Windows | 下载 [ExmentUpdateWindows.bat](https://exment.net/downloads/cmd/ExmentUpdateWindows.bat) 并放到文件夹中 |
| Linux | 下面的命令（`ExmentUpdateLinux.sh`） |
| Xserver | 下面的命令（`ExmentUpdateLinuxXserver.sh`） |
| Sakura Internet | 下面的命令（`ExmentUpdateLinuxSakura.sh`） |
| Mac | 下载 [ExmentUpdateLinux.sh](https://exment.net/downloads/cmd/ExmentUpdateLinux.sh) 并放到文件夹中，然后执行 `chmod 775 ExmentUpdateLinux.sh` |

Linux、Xserver、Sakura Internet 在文件夹中执行下面的命令（只执行您使用的服务器的 2 行）。

~~~
# Linux
wget https://exment.net/downloads/cmd/ExmentUpdateLinux.sh
chmod 775 ExmentUpdateLinux.sh

# Xserver
wget https://exment.net/downloads/cmd/ExmentUpdateLinuxXserver.sh
chmod 775 ExmentUpdateLinuxXserver.sh

# Sakura Internet
wget https://exment.net/downloads/cmd/ExmentUpdateLinuxSakura.sh
chmod 775 ExmentUpdateLinuxSakura.sh
~~~

※ 使用的是 2021 年 4 月 13 日之前下载的批处理时，请替换为新的。

**(2) 执行批处理**

在文件夹中执行。

~~~
# Linux、Mac
sh ExmentUpdateLinux.sh

# Xserver
sh ExmentUpdateLinuxXserver.sh

# Sakura Internet
sh ExmentUpdateLinuxSakura.sh

# Windows
ExmentUpdateWindows.bat
~~~

批处理按顺序做下面的事。

- 备份数据
- 获取新的程序并替换
- 更新数据库

**备份的确认（第 2 行为 `v1.4.2` 或以上的批处理）：** 更新之前，批处理会查看刚刚生成的备份的内容。如果数据库的文件为空、中途被截断，或缺少必要的表，就会在做任何更改之前停止。站点保持原样。批处理不会把所有文件都读到末尾，因此可能发现不了 5 个主要表以外的 `.sql` 中途被截断的情况。下面的各项也是 `v1.4.2` 或以上的批处理的行为。

- Windows 用的文件，请只使用第 2 行为 `v1.4.2` 或以上的版本。如果还留有 `v1.4.0` 的文件，请替换为新的文件。
- 停止时，请不要用该备份还原。请解决页面上（自动运行时为日志中）显示的原因，然后重新执行。
- 常见的原因是数据库用户缺少权限，请看[所需权限与授予权限的命令](/zh/backup?id=backup-db-rights)。
- 无法授予权限时（租用服务器等），请用 phpMyAdmin 等其他方法备份数据库，然后按下面的“B. 用命令进行”更新。
- 把备份放在 S3、FTP、SFTP 等位置的站点，批处理无法查看其内容，会显示一行提示并继续更新。请按[备份的确认方法](/zh/backup?id=check_backup_db)自行确认。
- 可以更新的是 Exment 6.2、7.0、7.1、7.2、7.3，并且只在各自的系列内更新。如果是其他版本（开发版等）或无法得知版本，会在更新之前停止。
- 同一文件夹中不能同时运行 2 个（Linux、Mac、Xserver、Sakura 用）。运行期间，Exment 的文件夹中会有 `exment-update.lock` 文件夹，结束后会删除。被强制结束时（例如服务器停机）它会留下。超过 12 小时的，会显示一行提示并继续更新。在此之前运行时，只显示“Another run of this script is going on …”，不做任何处理。需要立即运行时，请确认没有其他批处理在运行，然后在 Exment 的文件夹中执行 `rm -r exment-update.lock`，再重新运行。Windows 用的批处理同样不能同时运行 2 个；即使被强制结束，也不会留下需要删除的内容。
- 更新中途中断、Exment 无法启动时，再次运行批处理，会显示应执行的操作（Linux、Xserver、Sakura 用的会恢复原有软件包，Windows 用的会重新安装新的软件包）。请照此执行，然后再运行一次。原来没有 `composer.lock` 的站点不会回到以前的版本，下次运行时会完成更新。
- 之前的 `composer update` 中途中断、`composer.lock` 中的版本与已安装的 Exment 属于不同系列时，会在更新之前停止，并显示继续的方法。请照此执行，然后再运行一次。
- SQL Server 的站点不能使用。因为 Exment 的备份在那里不能运行，所以总是会在更新之前停止。请进行 [SQL Server 的备份](/zh/backup_sqlserver)，然后按下面的“B. 用命令进行”更新。
- v1.4.2 尚未在 Xserver、Sakura Internet 的实际服务器上确认。
- 在数据库更新时停止且无法解决时，请看[恢复到更新之前的版本](/zh/update?id=go-back)。

#### B. 用命令进行
请先进行上面的“2. 进行备份”。  
然后，在文件夹中执行下面的命令。

~~~
cd (项目的根目录)
composer update
php artisan exment:update
~~~

**要保持在 7.2、7.1 或 7.0 系列内更新时，以及从 7.0、7.1 升级到 7.2 时**，请执行下面 4 行来代替上面的命令（升级到 7.2 时保持 `~7.2.0` 不变；停留在 7.1 时写 `~7.1.0`，停留在 7.0 时写 `~7.0.0`）。根据 composer.json 的写法，仅执行 `composer update` 就可能使站点升级到 7.3 等更新的系列。

~~~
composer require --no-update "exceedone/exment:~7.2.0"
composer config audit.ignore PKSA-2q83-1815-s24b
composer update
php artisan exment:update
~~~

- 第 2 行会重新写入编号列表，您自己在 config → audit → ignore 中添加的编号会消失。如果有，请把所有编号用空格分隔，写在同一条命令中。
- composer.json 中仍有 `aacotroneo/laravel-saml2` 的站点，请使用[发行说明](/release_note)中的命令（7.1、7.0，英文）或 [Updating Exment](/update_vs_upgrade) 中的命令（7.2，英文）。
- 7.1、7.0 的生产站点（APP_ENV=production）中，`php artisan exment:update` 会询问“Are you sure you want to run this command?”。最初选中的是 No，请按 y，看到显示“● Yes”后再按 Enter。如果直接按 Enter，会显示“Command cancelled.”，数据库不会更新（这时请重新执行）。在没有终端的环境（如 cron）中，不会询问，而是显示“Command cancelled.”，数据库不会更新（退出代码为 0）。这时请接着执行 `php artisan migrate --force`。

**6.2 的站点**执行下面 3 行。不要加 `-W`，也不要使用不写包名的 `composer update`。

~~~
composer require --no-update "exceedone/exment:~6.2.24"
composer update exceedone/exment exceedone/laravel-admin
php artisan exment:update
~~~

- composer.json 中仍有 `aacotroneo/laravel-saml2` 的站点，请使用 6.2 最新版本的[发行说明](/release_note)（英文）中针对这些站点的步骤。
- 6.2 的生产站点（APP_ENV=production）中，`php artisan exment:update` 会询问“Are you sure you want to run this command?”。最初选中的是 No，请按 y，看到显示“● Yes”后再按 Enter。如果直接按 Enter，会显示“Command cancelled.”，数据库不会更新（这时请重新执行）。在没有终端的环境（如 cron）中，不会询问，而是显示“Command cancelled.”，数据库不会更新（退出代码为 0）。这时请接着执行 `php artisan migrate --force`。

无论哪种情况，最后都请确认两点：`php artisan migrate:status` 中没有 Pending（只看版本无法知道数据库是否已更新），以及 `composer show exceedone/exment` 显示的版本。如果不是该系列的最新版本，请参阅该版本的[发行说明](/release_note)（英文）。

- 新版本刚发布时，有时还找不到。这时请等 10～20 分钟后再执行一次。
- （7.0～7.3 的站点）`composer update` 显示“security advisories”并停止时，请查看 composer.json 的 config → audit → ignore。如果没有内容，请执行 `composer config audit.ignore PKSA-2q83-1815-s24b` 后重新更新。如果已经写有编号，请添加到该列表中，以免原有编号丢失（这是关于 tcpdf 的通知；通过官方 zip 安装的站点从一开始就已包含）。即使停止，站点也仍保持原来的版本。7.3.12 及以后的站点也可以直接执行 `php artisan exment:update`，它会修正并更新。
- （7.2、7.3 的站点）如果显示“security advisories”和 `robrichards/xmlseclibs` 并停止，请先执行 `composer update exceedone/exment -o`，再执行 `php artisan exment:update --no-composer`。只更新 Exment，其他组件保持现有版本。即使停止，站点也仍保持原来的版本。请不要把该通知加入忽略列表。加上 `--no-composer` 时，画面会显示需要修正的内容和手动执行的命令（`composer require …`、`composer update -W`），目前请不要执行这些命令。
- 在正式的站点（`APP_ENV=production`）上，更改数据库之前会出现确认的提问。在没有页面的地方（脚本、cron、CI）运行时，请使用 `php artisan exment:update --force`。6.2、7.0、7.1 不能使用 `--force`。请先运行 `php artisan exment:update`，再运行 `php artisan migrate --force`。

**租用服务器（Xserver 等）时**

- 在 Xserver 上，请执行 `composer update --ignore-platform-reqs` 来代替 `composer update`。因为 Xserver 一开始没有安装 PHP 的 Sodium 扩展（无论如何都想安装时，请咨询 Xserver 的支持）。
- 在 Sakura Internet 上，请执行 `nice -n 20 composer update --ignore-platform-req=ext-sodium` 来代替 `composer update`。因为 Sakura 租用服务器的 PHP 没有 sodium 扩展。更新批处理和自动更新也可能因为同样的原因停止。停止时，请用本节（B）的命令更新。
- SSH 中使用的 `php` 有时与在服务器的管理页面中选择的 PHP 版本不同。请用 `php --version` 确认是否是同一个版本。不同时，把 `~/bin/php` 链接到那个版本，或者像 `/usr/bin/php8.3 artisan exment:update` 这样写出完整的位置来运行（[租用服务器](/zh/install_rental)）。

#### C. 自动更新
每天检查有没有新版本，有的话就运行更新批处理。设置方法请看[自动更新](/zh/update_auto)。

- 自动更新能升级的只是“普通的更新”能升级的范围。**像 v6 到 v7 这样的大版本交替不会升级**。详情请看下面的“[版本号和升级的范围](/zh/update?id=版本号和升级的范围)”。

#### D. 用 zip 替换（无法使用 composer 命令时）
用 zip 安装的站点，请先备份，然后按以下步骤进行（使用当前版本系列的 zip，6.2 站点用 6.2 最新的 zip；请在[下载](https://exment.net/download/)的表中，从您使用的系列的行选择文件）。

<span class="red bold">请不要解压到当前文件夹上，也不要解压到它旁边（zip 中的 `.env` 会替换数据库设置和 `APP_KEY`；zip 中的文件夹名为 `exment`，解压到旁边也会覆盖）。</span>

1. 将 zip 解压到 `/tmp` 等其他文件夹。
2. 将当前站点设为维护状态：

    ```
    php artisan down --render="errors::503"
    ```

3. 删除新文件夹中的 `storage`，然后复制当前的 `storage`、`.env`、`app/Exment`、`app/Admin`（如有），以及自己添加或修改的 `public` 和 `config` 文件（所有者和权限也保持相同）。 删除新文件夹中的 `bootstrap/cache/*.php`（保留文件夹）。
4. 交换文件夹的名称（例如：将当前文件夹改为 `exment_old`，新文件夹改为 `exment`；保留旧文件夹）。
5. 在新文件夹中执行以下命令；确认 `migrate:status` 中没有 Pending 后再执行 `up`：

    ```
    php artisan exment:update
    php artisan migrate:status
    php artisan up
    ```

- 回到旧文件夹时，也请在那里执行 `php artisan up`。
- 用 composer 添加了组件的站点（SAML、LDAP、S3 等）请按 composer 的步骤更新。

### 从旧版本升级时
下面的版本交替有手动的步骤。用更新批处理和自动更新不能升级。  
请确认从现在的版本到最新版本之间的所有版本交替的页面。

| 版本交替 | 步骤的页面 |
|---|---|
| v3.x 以下 → v4.0.x | [更新到 v4.0](/update/v4_0)（英语） |
| v4.3.x 以下 → v4.4.x 以上 | [更新到 v4.4](/update/v4_4)（英语） |
| v4.4.x 以下 → v5.0.0 以上 | [更新到 v5.0](/update/v5_0_php8)（英语） |
| v5.0.x 以下 → v6.0.0 以上 | [更新到 v6.0](/update/v6_0_php8)（英语） |
| <span class="red bold">v6.x 以下 → v7.0.0 以上</span> | <span class="red bold">[更新到 v7.0](/update/v7_0_0)（英语）</span>（Laravel 的版本和管理页面的库的命名空间会改变） |
| <span class="red bold">v7.2.x 以下 → v7.3.0 以上</span> | <span class="red bold">[更新到 v7.3](/zh/update/v7_3_0)</span>（管理页面的库变为 2.x，根据 composer.json 的写法，仅靠 `composer update` 可能会停留在 v7.2） |

- 哪个版本修正到什么时候，请看[支持期限](/zh/support_policy)。

## 4. 更新之后确认
- 请在浏览器中按 **Ctrl+F5**（强制刷新），重新加载页面。
- 在“系统设置”→“系统版本信息”中确认是否已成为新版本。
- 查看主要表的数据条数是否与更新之前相同。
- 打开几条数据，确认值和附件能正常显示。平时使用的页面（列表、新建、保存、打印单据等）也请各试一次。
- 在服务器上执行 `php artisan migrate:status`，确认没有“Pending”。如果还有，请再次执行 `php artisan exment:update`。
- 出现错误时，请看[故障排除](/zh/troubleshooting)。
- 更新之后，在“功能管理”中确认附带的官方插件的新版本（见下面的“[更新与附带的官方插件](/zh/update?id=更新与附带的官方插件)”）。

<a id="go-back"></a>

### 恢复到更新之前的版本
请先解决页面或日志中显示的原因，然后再次更新。只有无法解决时，才按以下步骤恢复到更新之前的版本（以用 composer 安装的站点为例。在 Windows 上请用资源管理器等进行同样的操作）。

<span class="red bold">备份之后输入或修改的数据会丢失。</span>需要的数据请先导出。

**恢复之前，请确认备份的日期和时间。** 更新批处理连续两次停止时，页面上显示的步骤使用第一次更新之前的备份。如果第一次之后仍在使用网站，其间输入的数据会丢失。请不要删除第二次开始时生成的较新的备份（位于 `storage/app/backup/list`）。如果第一次之后输入过数据，请在恢复之前咨询网站管理员或负责安装的公司。

需要：更新之前的 `composer.json` 和 `composer.lock`，以及更新之前的备份 zip（位于 `storage/app/backup/list`）。请先[确认 zip 的内容](/zh/backup?id=check_backup_db)。如果 `v1.4.2` 或以上的更新批处理在数据库更新时停止，更新前的这 2 个文件会以 `composer.json.before-update`、`composer.lock.before-update` 的名称留在 Exment 的文件夹中。

1. 停止 cron、队列的 worker、自动更新。
2. 在 Exment 的文件夹中执行以下命令。**先恢复程序，再恢复数据库**（顺序相反时，数据库会再次变为新的结构）。zip 文件名不写 `.zip`。

~~~
mv vendor vendor.failed
cp (存放副本的文件夹)/composer.json composer.json
cp (存放副本的文件夹)/composer.lock composer.lock
composer install --no-plugins
php artisan exment:restore (zip文件名) --yes
php artisan exment:update
~~~

- 在 Xserver 上，`composer install` 还要加上 `--ignore-platform-reqs`。
- 在 Sakura Internet 上，`composer install` 还要加上 `--ignore-platform-req=ext-sodium`。
- **恢复到 6.2 的版本时：** 请在 `composer install` 之后、还原之前，执行[在 6.2 上还原之前](/zh/backup?id=restore-emoji-62)中的 1 行命令。
- 最后的 `php artisan exment:update`：在正式站点（APP_ENV=production）上询问时，请回答 yes。请不要省略。否则新版本的页面文件会留下，登录后的页面可能会出错（500）。
- 恢复过程中（从 `composer install` 到最后的 `exment:update`），页面可能会出错（500）。全部执行完后即可打开。
- 恢复之后，如果登录页面仍然出错（500），可能是新版本生成的页面文件还留着。`php artisan view:clear` 在无法删除时也会显示“cleared successfully”。在 Linux 上，如果输入命令的用户与 Web 服务器的用户不同，请在 Exment 文件夹中执行 `sudo -u www-data find storage/framework/views -maxdepth 1 -type f -name '*.php' -delete`（请把 `www-data` 换成该服务器上 Web 服务器的用户名，也可能是 `apache`、`nginx` 等）。删除的只是页面文件，打开站点时会重新生成。
- 如果更新批处理的画面上显示的恢复命令中有 `php artisan view:clear`，即使前面的 `composer install` 在最后出错，也请执行到 `php artisan view:clear`。之后，解决出错的原因，再次执行画面上显示的 `composer install` 那一行。
- 使用旧版 Composer（如 2.5）时，`composer install` 可能会因“TypeError”而停止。此时请再执行一次同一行，然后继续执行后面的行。
- 恢复到 7.2.16 及以上（7.2 系列）或 7.3.12 及以上（7.3 系列）时，请将最后一行写为 `php artisan exment:update --no-composer`。不加此选项时，composer 会再次升级到新版本。这种写法已在 7.2 系列上，于 Linux 和 Windows 确认。
- 使用 MySQL 8，并且要恢复到 6.2、7.0、7.1 或 7.2.8 及以前的版本时，请在还原之前将 MySQL 服务器的 `local_infile` 设为 ON（[备份](/zh/backup)）。保持 OFF 时，表可能会变空。
- 使用队列 worker，且 `.env` 中 `QUEUE_CONNECTION` 为 `database` 的站点：请在 `exment:restore` 之前停止 worker，并在还原之后、启动 worker 之前执行 `php artisan queue:clear database --queue=default --force`。这样可以防止备份时正在等待的邮件和 webhook 再次发送。其他等待中的处理和尚未发送的内容也会被删除。
- 确认可以登录，并用 `composer show exceedone/exment` 确认版本之后，再启动已停止的处理。之后可以删除 `vendor.failed` 文件夹。
- 没有 `composer.lock` 的副本时，用 `composer require` 指定版本号的方法，对于有安全公告的旧版本可能会被拒绝。如果有整个文件夹的备份，请恢复到该备份。
- 跨系列升级后（例如 7.2 → 7.3），请看该版本页面中关于恢复的说明。请不要使用 `php artisan migrate:rollback`。

## 更新与附带的官方插件
从 Exment v7.2.1 起，免费的官方插件（项目管理、支持服务台、Groupware）随 Exment 附带（软件包 exceedone/exment-plugins-release）。

`composer update` 和 `php artisan exment:update`（更新批处理和自动更新也一样）会随新的 Exment 一起带来新的附带插件。**但站点正在使用的插件不会自动切换。** 插件有数据和设置，所以何时切换由系统管理员决定。

因此，更新之后的站点有以下两种：

| | 在哪里 | 何时变化 |
| --- | --- | --- |
| 正在使用的插件 | 站点的插件文件夹和数据库 | 系统管理员在“功能管理”中切换时 |
| 附带的插件 | Exment 的软件包中（exceedone/exment-plugins-release） | 更新 Exment 时 |

### 切换方法
1. 打开“[功能管理](/zh/feature?id=免费官方插件（随-exment-附带）)”。附带的插件显示在“免费官方插件（随 Exment 附带）”一栏中。
2. 有新版本时，会显示“有可用的版本 ○○。”。点击“更新到此版本”即可切换。设置、菜单、权限会保留。
3. 切换之前的版本会保留。不能正常工作时，可以用“恢复到上一版本（○○）”恢复。

- 只显示能确认 Exceed One 签名的官方插件。
- 新版本包含安全修复时，会用系统管理员首页的通知和铃铛通知（能发送邮件的站点还有邮件）只通知 1 次（[安全修复的通知](/zh/feature?id=安全修复的通知)）。
- 还没有点击过“使用”的插件，更新也不会安装。
- 在由运营方切换版本的站点（Exment SaaS 等），不显示按钮，由运营方切换。

### 附带插件的新版本到来时
- Exment 7.2.x 以 `~7.2.0` 的范围使用软件包 exceedone/exment-plugins-release。因此执行 `composer update` 时，**即使 Exment 本身没有新版本**，也会带来 7.2.x 最新的附带插件（例如 ExmentPM 1.7.24 随软件包 7.2.22 到来）。
- 到来后，正在使用的插件也不会变化。只有系统管理员在“功能管理”中点击“更新到此版本”时才会切换。
- 从 exment.net 下载的 zip 中，包含制作该 zip 当天的附带插件。zip 只在 Exment 有新版本时重新制作。用 zip 安装的站点，在下次 `composer update` 时也会收到新的附带插件。
- Exment 7.3 也会收到与 7.2 相同的附带插件（官方插件在两者上都能运行；Exment 7.3 以 `^7.2` 的范围使用该软件包）。

## 版本号和升级的范围
Exment 的版本号是“主版本 . 次版本 . 补丁”（例：v7.1.0）。更新的方法随哪个数字上升而不同。

| 种类 | 例 | 内容 | 更新的方法 |
|---|---|---|---|
| 补丁 | v7.0.2 → v7.0.3 | 只修正缺陷和漏洞 | 用普通的更新升级 |
| 次版本 | v7.0.x → v7.1.0 | 加入新功能。页面有时会有少许变化 | 用普通的更新升级。升级之前请确认[发行说明](/release_note)（英语） |
| 主版本 | v6.x → v7.0 | Laravel、PHP 的要求和程序的结构有很大变化 | **用普通的更新不能升级**。请按“从旧版本升级时”的步骤升级 |

### 为什么主版本不会自动升级
- 更新批处理和自动更新使用 `composer update`。`composer update` 在 `composer.json` 中写的范围之内升级到最新的版本。
- 例如，写的是 `"exceedone/exment": "^7.0"` 时，最多到 v7.x 的最新版。不会变成 v8。写的是 `"^6.2"` 时，即使 v7 已经发布，也最多到 v6.x 的最新版。
- 在仍然使用 v6 的状态下运行自动更新时，自动更新会判断“有更新的版本（v7）”，每天运行更新批处理（版本仍然是 v6.x 的最新版）。请考虑升级到 v7，或者在不升级期间停止自动更新。

## 其他
- 安装开发中的版本、恢复到以前的版本、临时替换程序：[安装开发版和过去的版本](/zh/update_tmp)
