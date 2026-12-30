# Backup and Restore
How to take a "backup", which saves the data of Exment, and how to "restore", which brings the data back from a saved backup.  
It is for system administrators and the people who run the server.

| What you want to do | Where to look |
|---|---|
| Take a backup right now | Perform manual backup |
| Take backups automatically at a fixed time, such as every day | Automatic backup execution |
| Bring the data back from a backup | Restore |
| Do it by command | (Advanced) Command backup, (Advanced) Restore by command |

<!-- mv:backup -->
**Watch the video (59 seconds)**  
See how to make a backup, check it, and run it automatically.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/backup_en.webp" width="1280" height="720" aria-label="Backup and Restore" style="max-width:100%;height:auto"><source src="/media/howto/backup_en.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="en" label="English" src="/docs/media/howto/backup_en.vtt?v=b1"></video>

<small>Voice: Kokoro (synthetic voice). Data and names on the screens are fictional.</small>
<!-- /mv:backup -->

## Overview
Backup and restore are used in cases such as the following.

- Take a backup before a large data update, and go back when it does not go well.
- Take a backup every day to prepare for unexpected trouble.
- Move all data from the current environment to another environment. (Be sure to check that it works before doing it.)

The following are backed up. You can choose them in "Target Backup" on the screen.
- Database
- Plugin files
- Attached files
- Log files
- Config files

<figure class="dg" data-dg="backup" role="group" aria-label="What a backup holds and where it goes">
<div class="dg-row">
<div class="dg-group c-gray wide"><div class="dg-title">Backup targets</div><div class="dg-node c-gray sm"><i class="dg-i i-data"></i><div class="dg-t"><b>Database</b></div></div>
<div class="dg-node c-gray sm"><i class="dg-i i-plug"></i><div class="dg-t"><b>Plugin files</b></div></div>
<div class="dg-node c-gray sm"><i class="dg-i i-file"></i><div class="dg-t"><b>Attached files</b></div></div>
<div class="dg-node c-gray sm"><i class="dg-i i-list"></i><div class="dg-t"><b>Log files</b></div></div>
<div class="dg-node c-gray sm"><i class="dg-i i-gear"></i><div class="dg-t"><b>Config files</b></div></div></div>
<div class="dg-arrow"><span>zip</span></div>
<div class="dg-node c-blue main v"><i class="dg-i i-zip"></i><div class="dg-t"><b>Backup zip</b><small>storage/app/backup/list</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-col wide">
<div class="dg-node c-teal"><i class="dg-i i-download"></i><div class="dg-t"><b>Download</b><small>keep a copy elsewhere</small><small>in case the server breaks</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-restore"></i><div class="dg-t"><b>Restore</b><small>from the list or an upload</small><small>If it is not in the list, upload the zip</small></div></div>
</div>
</div>
<figcaption>The database, plugins, attached files, logs and config files are put in one zip in storage/app/backup/list on the server; download it to keep a copy elsewhere; a restore brings everything back from the zip</figcaption>
</figure>

## Caution
- When you move to another environment, it may not complete correctly, depending on the environment.  
In particular, when you move to another OS (Windows or Linux), another kind of database (MySQL or MariaDB) or another version of the database, it may not complete correctly for various reasons.  
Be sure to check beforehand.

- As a check beforehand, we mainly recommend the following.
    - Do the move in a development environment or the like as the destination.
    - Try the move at the stage where only the table definitions have been created.
    - Use the same kind and the same version of database.

- <span class="red">At present, automatic backup and restore are not supported on SQL Server.  </span>
Please back up and restore by hand with the steps of [Backup and restore (SQL Server)](/backup_sqlserver).

- If you use [Data archive], the archive files (the folder `storage/app/data_archive`) are not in this backup. Copy the whole folder separately. When they are kept in "Where the backups go (S3, ...)", it is the folder `data_archive` in that place.

## screen
- Select "Settings: System" ("Admin Setting" on sites used since older versions) → "Backup" in the left menu.  
Or open the following URL.  
http(s)://(URL of Exment)/backup  
The backup screen is displayed.
![Backup screen](img/backup/backup1.png)

> Note: the URL is for the default setting without "/admin" (a site newly installed with v7.2.1 or later). If `ADMIN_ROUTE_PREFIX` in `.env` has a value (a site installed with an older version has "admin"), add that value after the URL of the site (e.g. `http(s)://(URL of Exment)/admin/backup`). For details, see [Change / delete "admin" included in URL](/additional_prefix).

## Backup
There are two ways to back up: "manual" and "automatic".

### Perform manual backup
The steps to take a backup by hand whenever you like.

- Click the [Backup] button at the top right of the page.  
![Backup screen](img/backup/backup2.png)  

- A confirmation dialog is displayed. Click [Confirm] and wait.  
**Note: a backup takes a very long time. Wait without operating.**
![Backup screen](img/backup/backup3.png)  

- When it is completed, a message is displayed.  
A file whose creation date and time is the time of execution appears in the backup list.
![Backup screen](img/backup/backup4.png)  
![Backup screen](img/backup/backup5.png)  

- The backup file that was made can be downloaded.  
Click the [Download] link in the row of the backup.  
![Backup screen](img/backup/backup6.png)  

- The file name of the backup that was made can be changed.  
Click the [Edit File Name] link in the row of the backup.  
Note: a name that contains half-width kana or symbols cannot be set.
![Backup screen](img/backup/backup9.png)  
- After entering the file name, click the [Submit] button.
![Backup screen](img/backup/backup10.png)  

- When it is completed, a message is displayed, and the file name in the backup list changes.
![Backup screen](img/backup/backup11.png)  

![Backup screen](img/backup/backup12.png)  

### Automatic backup execution
Backups can be taken automatically at a fixed time.  
When backups are taken regularly, the data can be restored even when, for example, it was updated in a badly wrong way.  
**Note: the [task schedule](/additional_task_schedule) must be set beforehand.**

As an example, here is how to set backups "at 3 at night", "every day", keeping "7 generations of backups".

| Item | Value |
| --- | --- |
| Auto Backup | YES |
| Target Backup | all |
| Auto Backup Execution Interval(day) | 1 ("3" means every 3 days) |
| Auto Backup Start Time(hour) | 3 |
| Number of preservation generations | 7 (the oldest are removed) |

- In "Backup Setting", set "Auto Backup" to "YES".
![Backup screen](img/backup/backup7.png)  

- Change the option settings.
![Backup screen](img/backup/backup8.png)  

- Then click the [Save] button at the bottom of the page.

<a id="backup-command"></a>

<h3 id="backup_command"><a href="#backup_command" data-id="backup_command" class="anchor"><span>(Advanced) Command backup</span></a></h3>

You can also back up by command. Run the following command in the root directory of the project.

~~~
php artisan exment:backup
~~~

- When "--target=" is not given, all targets (database, plugin files, attached files, log files, config files) are backed up.
- To narrow down the targets, give the following keys to "--target=", separated by commas.
    - database : database
    - plugin : plugin files
    - attachment : attached files
    - log : log files
    - config : config files

~~~
# Example: back up only the database and the attached files
php artisan exment:backup --target=database,attachment
~~~


<a id="check-backup-db"></a>

<h3 id="check_backup_db"><a href="#check_backup_db" data-id="check_backup_db" class="anchor"><span>Check that a backup has the database</span></a></h3>

On versions up to 6.2.19, on 7.0 and 7.1, and up to 7.2.8, with some combinations of the mysqldump client and the database server, a backup could be saved without the database while it was shown as a success (the `.sql` files are 0 bytes). For example: the MariaDB client tools from 11.4 with a MySQL 8 server that uses its self-signed certificate, or with a MariaDB server without TLS. The same happens whenever mysqldump fails. **Restoring such a backup empties tables such as the users and the settings without an error on 6.2, 7.0, 7.1 and up to 7.2.8.**

- Open the backup zip and look at the sizes of the `.sql` files at its top. **If one of them is 0 bytes or smaller than 1 KB (only the header), the database is not completely in that backup. Do not restore it.**
- Open `table_definition.sql` in a text editor, too, and see whether its last line begins with `-- Dump completed`. If not, the dump stopped on the way: do not restore this backup.
- Update to 6.2.20 or later on 6.2, or to 7.2.9 or later on 7.2, take a new backup, and check it the same way. On 7.0 and 7.1, check every backup you take.
- From v7.2.9, a backup fails with the reason and a hint when mysqldump fails or writes an empty file. A restore checks every file and the connection before it changes the database, and when a check fails it stops with "Nothing was restored: the database was not changed." A failed scheduled backup is written to the log. Restoring an empty (0-byte) backup zip stops the same way (before, it said success but restored nothing). However, a file that is not 0 bytes but was cut off is not always refused by v7.2.9 or later. Check backups made by older versions as above before you restore them.
- From 6.2.24, 7.0.10 and 7.1.7, too, a restore stops before it changes the database when a `.sql` file is empty, or when it finds that a `.sql` file with the data of the tables is cut off. It may not notice that `table_definition.sql` is cut off: look at its last line as described above.
- With automatic backups, a failed run also counts as one of the "Number of preservation generations" on versions up to 6.2.19, on 7.0 and 7.1, and up to 7.2.8. When runs keep failing, the good backups are deleted, the oldest first. Check the zips of the automatic backups the same way from time to time.
- See that there is free space where the backups are kept, and compare the size of the zip with the one of the day before. If it has suddenly become smaller, look into it.
- From 6.2.21, 7.2.10 and 7.3.0, the views of the database are not in the backup. Exment's own views are made again at a restore. If you have made views yourself, keep a copy of them separately.

<a id="backup-db-rights"></a>

#### Rights the database user needs for a backup
A user made with `GRANT ALL PRIVILEGES`, as in the steps of [Server](/server), has enough. If you limit the rights, `LOCK TABLES` is needed besides `SELECT`; versions up to 6.2.20, 7.0.9, 7.1.6 and 7.2.9 also dump the views and need `SHOW VIEW`, too. Without them `mysqldump` fails.

As the administrator of the database, grant them like this. Change the names of the database, the user and the host (after the `@`: `localhost`, `%` and so on) to those your site uses. `SELECT CURRENT_USER();`, run as the user of the site, shows the user and the host. `Can't find any matching row in the user table` or `You are not allowed to create a user with GRANT` means that this name is not right.

~~~sql
GRANT SELECT, LOCK TABLES, SHOW VIEW ON exment_database.* TO 'exment_user'@'localhost';
~~~

<a id="mysqldump-mysql"></a>

#### When you use mysqldump yourself (MySQL server)
When the `mysqldump` of MariaDB is used on a MySQL server, the dump ends without an error, but it **cannot be loaded into MySQL**: when there is a column with a search index, loading it stops with `ERROR 3105`.

- For a MySQL server, use the **`mysqldump` of MySQL**, or the **backup of Exment** (`php artisan exment:backup`). A backup made by Exment v7.2.9 or later can be restored with either client.
- If `mysqldump --version` shows "MariaDB", it is the one of MariaDB. On some systems, such as Debian, the `mysqldump` that is installed is the one of MariaDB.
- The `mysqldump` in the PHP image of docker-exment is the one of MariaDB too. Take the dump of a MySQL server with the `mysqldump` in the MySQL container.
- Sites whose database server is MariaDB are not concerned.

You can tell a dump you already have by its first two lines: "MariaDB dump" in the first or second line means that it is from MariaDB, "-- MySQL dump …" in the first line that it is from MySQL. Check too that the last line is "-- Dump completed on …".

~~~
head -2 exment.sql
~~~

On a site that uses MySQL with docker-exment, take the dump like this in the folder of docker-exment. Run it in a Linux terminal (on Windows: in WSL).

~~~
# take the dump
docker compose -f docker-compose.mysql.yml exec -T mysql sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysqldump -uroot --single-transaction --routines --triggers --hex-blob --default-character-set=utf8mb4 "$MYSQL_DATABASE"' > exment.sql

# put it back (the data of today is overwritten and lost)
docker compose -f docker-compose.mysql.yml exec -T mysql sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysql -uroot --default-character-set=utf8mb4 "$MYSQL_DATABASE"' < exment.sql
~~~

Tables that were added after the dump stay when it is put back.

<a id="mysqldump-mariadb"></a>

#### When you use mysqldump yourself (MariaDB server)
When a dump of a table with many rows is loaded into a MariaDB server, the CPU use of the database can stay high even after the loading has ended. On MariaDB 10.6 the database can also use up its memory and stop. This happens with tables that have a column with a search index. It is a behavior of MariaDB, not a bug of Exment.

- **Add `--skip-add-locks`** when you take the dump. In our checks on MariaDB 10.6, 10.11 and 11.4, it did not happen with this option.
- If there is no `mysqldump`, use `mariadb-dump`. The options are the same.
- It did not happen with the backup and restore of Exment (checked on MariaDB 10.6 and 10.11).
- For a MySQL server, the option is not needed.

~~~
mysqldump -h (server) -u root -p --single-transaction --routines --triggers --hex-blob --default-character-set=utf8mb4 --skip-add-locks --result-file=exment.sql exment_database
~~~

If you already have a dump, leave out the lines that lock the tables while you load it. Run this in a Linux terminal. The file itself is not changed, and the loaded data is the same (checked on MariaDB 10.6, 10.11 and 11.4).

~~~
# put it back (the data of today is overwritten and lost)
sed -e '/^LOCK TABLES `.*` WRITE;$/d' -e '/^UNLOCK TABLES;$/d' exment.sql | mariadb -h (server) -u root -p --default-character-set=utf8mb4 exment_database
~~~

<a id="mariadb-dump-memory"></a>

**On MariaDB 10.11.17 to 10.11.19 and 11.4.11 to 11.4.13, the memory of the database can keep growing when you load a dump, until the database stops.** It keeps growing even after the loading has ended.

- We recommend **10.11.20 or later for 10.11, and 11.4.14 or later for 11.4**. In our checks on 10.11.20 and 11.4.14, it did not happen.
- To load a dump on one of the versions above, take the dump again with both `--skip-add-locks` and `--skip-disable-keys`. In our check on 11.4.12, it did not happen (run this in a Linux terminal).

~~~
mariadb-dump --single-transaction --skip-add-locks --skip-disable-keys (database name) > exment.sql
~~~

- When it happens, restarting the database stopped it (checked on 11.4.12). Do one of the two things above before you load the same dump again.
- It did not happen with the restore by `php artisan exment:restore` (checked on 11.4.12).

#### Options for mysqldump and mysql
When the TLS settings of the client and the server don't match, you can add options in `.env` (from v7.2.9).

~~~
# options added to mysqldump (backup)
EXMENT_DB_DUMP_OPTIONS=--skip-ssl-verify-server-cert
# options added to mysql (restore, and the connection check before it)
EXMENT_DB_RESTORE_OPTIONS=--skip-ssl-verify-server-cert
~~~

- MariaDB client: `--skip-ssl-verify-server-cert` (or `skip-ssl-verify-server-cert` under `[client]` in my.cnf)
- MySQL client: `--ssl-mode=DISABLED`, or `--ssl-mode=VERIFY_CA --ssl-ca=...` with the CA file
- When you have written it, run `php artisan config:cache` ([Apply the change](/config#apply-the-change)).

#### MySQL 8 with local_infile OFF
On MySQL 8, `local_infile` is OFF by default. There, a restore in v7.2.8 and earlier could empty tables partway: `LOAD DATA LOCAL INFILE` failed after the tables were replaced. **On such a server, do not restore with v7.2.8 or earlier; update to v7.2.9 first.**

From 6.2.24, 7.0.10, 7.1.7 and 7.2.9, a restore checks this before it changes the database, and stops with a hint when it fails. Before you restore, turn on `local_infile` on the MySQL server (write it in the server's my.cnf as below and restart, or run `SET GLOBAL local_infile=1;`).

~~~
[mysqld]
local_infile=1
~~~

- Exment (PHP) sends `LOAD DATA LOCAL INFILE` to the database, for the data of the custom tables. It needs `local_infile=ON` on the database server and the option `PDO::MYSQL_ATTR_LOCAL_INFILE` of the PHP connection. Exment turns on the PHP side, so nothing needs to be set there. The mysql command (for the table definitions) does not need `--local-infile`.

#### Restoring a backup of a site that used the API (up to v7.3.4)
Without the key files of the API (`storage/oauth-private.key`, `storage/oauth-public.key`), every page answers 500 and `php artisan` stops. From v7.3.5 the update after a restore makes the keys. Up to v7.3.4, make them in the folder of Exment (where `artisan` is); access tokens issued before stop working:

~~~
openssl genrsa -out storage/oauth-private.key 4096
openssl rsa -in storage/oauth-private.key -pubout -out storage/oauth-public.key
chmod 600 storage/oauth-private.key
~~~

Make them readable by the user of the web server (`chown`).

#### If you use docker-exment
In the PHP image of docker-exment, `mysql` and `mysqldump` are the MariaDB client. The newest docker-exment puts a setting file in the image so that this client connects to the stack's MySQL and MariaDB. Get the latest docker-exment (`git pull`) and rebuild the PHP image (for example `docker compose build php`, then `docker compose up -d`). See the [README of docker-exment](https://github.com/exceedone/docker-exment#the-mysql-and-mysqldump-clients-in-the-php-container).

## Restore
There are two ways to restore the data: "select from the backup list" and "upload".

<span class="red bold">When you restore, the current data is replaced with the data at the time of the backup. Data entered or changed after that backup is lost.</span>

Before you restore, do the following.

1. **Back up the current state.** If something goes wrong, you can restore this backup to return to the current state.  
In v7.3.0 or later, leave "Back up the current data (recommended)" on the restore screen set to YES, and a backup is taken automatically before the restore (the file name is "beforerestore" plus the date and time). In earlier versions, take a [manual backup](#perform-manual-backup) first.
2. **Check the name and the date of the file to restore.**

### Notes on Restoration
- When the version of Exment at the time of the backup differs from the version of Exment installed now, the database must be brought up to date after the restore.  
Example:
    - Version at the time of the backup: v1.1.6
    - Current version: v1.2.0  
    → The database must be brought up to date
    
In that case, run the following command after the restore.

~~~
php artisan exment:update
~~~

- **Notifications that are waiting (a site with a queue worker):** before you go back, stop the worker and empty the table `jobs`. Look first whether notifications that should be sent are still in it. If they stay, the worker runs them after you have gone back, and mails that were waiting are sent.

    ~~~sql
    -- MySQL / MariaDB
    SELECT id, queue, FROM_UNIXTIME(created_at), LEFT(payload, 3000) FROM jobs;
    DELETE FROM jobs;
    ~~~

    `DELETE FROM jobs;` removes not only notifications but also the other work that is waiting (a backup, updates of the search index and so on).

    The backup can also hold notifications that were waiting when it was taken: look again after going back, before you start the worker.

- After the restore, you are signed out automatically. Log in with the ID and password of a user that was backed up.
- After the restore, check that the number of records of your main tables and of the users is the same as at the time of the backup. When a data file (`.tsv`) of a table made on the screen or of the users is cut off, some of the records may be missing, and some users may not be able to log in, although the restore says that it succeeded.

- From v7.3.3, "Config File" does not hold the secrets of `.env` (`EXMENT_` keys, passwords, tokens and the like). When you restore to another server, set them in the `.env` of that server. See [Protecting secrets](/secrets).

- From v4.1.0, Exment is in maintenance mode while a restore is running.  
When the restore ends, maintenance mode is released automatically. If maintenance mode is not released for some reason, release it with the steps of [Canceling maintenance mode](/troubleshooting?id=canceling-maintenance-mode).

- From v7.3.3, when a restore from the screen ran to the end but some steps had errors, the message of that run (e.g. the tables of Exment are not complete and `php artisan exment:update` needs to be run) or "The restore went to the end, but some steps failed. See the record (log) of the run." is shown, and the page of that run opens. Follow what is shown.
- The migrations a restore ran are written to the log of that run (v7.3.3 and later).

![The page of a restore that ended with errors](img/backup/restore_ended_with_errors.png)


### Select from backup list
The way to restore the data by selecting the file to restore from the list of backups taken in the past.

- In the backup list, check the name and the date of the file to restore, then click [Restore] on its row.  
![Backup screen](img/backup/restore1.png)  

- A confirmation screen is displayed. Make sure that the current data may be replaced, and follow the instructions on the screen.  
In v7.3.0 or later, "What is replaced" and "Back up the current data (recommended)" are displayed. Check them, enter `restore me` in "Keyword", and submit.
- When the restore starts, wait.  
**Note: a restore takes a very long time. Wait without operating.**
![Backup screen](img/backup/restore2.png)  

- When the completion message is displayed, the environment is back to the time of the backup.  
You are moved to the login page automatically.  
![Backup screen](img/backup/restore3.png)  

### Upload
The way to restore the data by uploading a backup saved at hand (locally) to Exment.  
**Note: when the uploaded file is too large, it may not complete correctly.** In that case, see [When uploading is not possible due to large capacity](#when-uploading-is-not-possible-due-to-large-capacity) below.

- Click the [Restore] button at the top right of the page.  
![Backup screen](img/backup/restore4.png)  

- A file upload dialog is displayed. Select the backup file downloaded locally. Check its name and date, then click "Submit".  
In v7.3.0 or later, before you click "Submit", make sure that "Back up the current data (recommended)" is set to YES, and enter `restore me` in "Keyword".  
![Backup screen](img/backup/restore5.png)  

- After clicking the "Submit" button, wait.  
**Note: a restore takes a very long time. Wait without operating.**

- When the completion message is displayed, the environment is back to the time of the backup.
![Backup screen](img/backup/restore6.png)  



<a id="if-the-file-size-is-too-large-to-upload"></a>

### When uploading is not possible due to large capacity
When you restore by "upload", the restore may fail if the backup file is too large.  
In that case, restore with one of the following steps.


#### (1) Change the upload limit

- Change the upload size limit with the steps of [Changing PHP settings](/additional_php_ini).

#### (2) Put the backup file directly on the server

- Put the downloaded backup file in the following path on the server.

~~~
(root directory of the project)/storage/app/backup/list
~~~

- Reload the backup screen.

- The backup file you put there has been added to the backup list. Restore with the steps of "Select from backup list" above.


### Restoring a backup of an older version (v7.3.3 or later)
- A backup taken by an older version (such as v6.2) can be restored as it is. After the restore, the database is brought to the form of this version.
- Some backups of older versions have a table definition that stops half way: the database tool stopped while the backup was made. Then the tables of the custom tables are made again from the table settings in the backup before their data is loaded, and their index columns are made as the columns say.
- When the backup was converted, "The backup was converted to fit this version (n changes)" is shown at the end. What was done is in the log of the run.
- A backup that really lacks something (for example, no table settings) is stopped as before, with "Nothing was restored: the database was not changed."

### When it does not work, send the log of the run
When a backup or a restore does not work, send the log of that run with your inquiry. It has what was checked, what was converted, and where and why it stopped, in one file. The log has only the names of tables and columns and counts. It has no value of the data, no password and nothing of .env.

- On the screen (system administrators): in "Run history" of the backup page, press [Download the log] of the run. The page of the detailed log has [Download the log] too.
- On the server: the log of each run is in `storage/app/backup-runs/` (`<id>.log`). A run from the command shows where it is on the line "Log: ..." at the end.
- To show the log on the screen of the command too, add `-v`.

```
php artisan exment:restore 20261202120000 -v
```

### When an error is shown on the backup screen or by the command
A message like the following may be shown on the backup screen or by the command.

![Backup screen](img/backup/backup_error.png)  

When this error appears, the settings needed for backup and restore may not have been made on the server.  
Check [Troubleshooting](/troubleshooting?id=backup-restore-fails) and change the server settings.


### Restoring a backup of v6 on v7
* Available in v7.3.3 or later.

A backup taken on v6 can be restored as it is on a server with a new install of v7 (no need to restore it on a v6 server and update it to v7).

1. On the v6 server, update Exment to v6.2.20 or later and take a backup (every target).
2. Install Exment v7.3.3 or later on the new server and finish the initial settings.
3. Upload the zip of the backup on the backup screen and restore it, or put the zip in `storage/app/backup/list` and run `php artisan exment:restore <file name without .zip>`.
4. After the restore you are signed out. Log in with a user and password of v6.

- **APP_KEY**: the APP_KEY in the backup is written to .env of the new server by the restore. Values encrypted on v6 can be read. No need to copy it.
- **The warning "the setting files of the backup were not restored"**: v6 and v7 use different versions of Laravel, so the config files are not restored. If you changed config, make the same changes on the new server.
- **Plugins**: their files and data are restored. In v7 the library of the admin screens and its namespace changed: see [Update procedure v7.0.0](/update/v7_0_0) and check that they work.
- **v7.2.x and earlier**: on a server made from the Laravel 12 skeleton (such as the zip of exment.net), the update of the database after the restore may stop because the users table is already there. With v7.2.x or earlier, restore on the v6 server first and then update it to v7.

### When you initialize custom data and so on after a restore
After a restore, you can refresh the saved custom data and so on of Exment and create the data from scratch.  
For details, see [Refreshing custom data](/refresh_data).


### When you use SQL Server
When you use SQL Server, Exment does not currently support backup and restore from the screen. You need to do the work by hand.  
For details, see [Backup and restore (SQL Server)](/backup_sqlserver).

<a id="restore-emoji-62"></a>

### Before you restore on 6.2 (emoji and characters such as 𠮷)
Up to 6.2.23, a restore may not bring back the data of the custom tables rightly when it has emoji or characters such as 𠮷. On MySQL 8 the restore stops with the error 1300 and the custom tables are empty. On MariaDB these characters can become "????" without an error. The data of the custom tables in the backup itself is right. It does not happen on 7.0 or later.

Corrected in 6.2.24: on 6.2.24 the line below is not needed.

When you restore on 6.2.23 or older, run this line once in the folder of Exment before the restore.

Linux, Mac

~~~
sed -i.bak "s/CHARACTER SET 'UTF8'/CHARACTER SET 'utf8mb4'/" vendor/exceedone/exment/src/Database/MySqlConnection.php
~~~

Windows (in the **Command Prompt**; it does not work in PowerShell)

~~~
php -r "$f='vendor/exceedone/exment/src/Database/MySqlConnection.php';$q=chr(39);file_put_contents($f,str_replace('CHARACTER SET '.$q.'UTF8'.$q,'CHARACTER SET '.$q.'utf8mb4'.$q,file_get_contents($f)));"
~~~

- When a restore stopped with the error 1300 and the custom tables are empty, the backup (zip) is still there. Run the line above, then restore the same zip again: the data of the custom tables comes back (checked with 6.2 on MySQL 8.4).
- Data that has already become "????" does not come back. If you still have the zip of the backup, run the line above, then restore it again. The data of today is replaced by the data of the backup.
- In the other tables (the settings and so on) these characters may have been lost when the backup was made.



<a id="restore-command"></a>

<h3 id="restore_command"><a href="#restore_command" data-id="restore_command" class="anchor"><span>(Advanced) Restore by command</span></a></h3>

You can also restore by command.

- Put the downloaded backup file in the following path on the server.

~~~
(root directory of the project)/storage/app/backup/list
~~~

- Run the following command in the root directory of the project.

~~~
php artisan exment:restore (zip file name)
~~~

- When the zip file name is omitted, the backup list is shown. Select the file to restore.
- A confirmation message is shown before execution. To run without the confirmation message, give "--yes".

~~~
# Example: restore without the confirmation message
php artisan exment:restore (zip file name) --yes
~~~

From v7.3.3, after a restore the command prints the same notes as the screen: that the config files of the backup were skipped, and that the table definition of the backup is cut short (its tables are kept).

<h3 id="change_backup_target"><a href="#change_backup_target" data-id="change_backup_target" class="anchor"><span>(For advanced users) Change backup destination</span></a></h3>

Usually, the backup files are put inside the web server.  
The backup files can also be put in another place. When they are in another place, even if the web server breaks down and cannot start, you can download the backup files from that place and restore Exment.

Note: the setting steps have moved to [Changing the file save place](/additional_file_saveplace).


### Notes
- On some servers, the backup destination cannot be changed.  
Especially on rental servers, **FTP and so on may be restricted by the settings of the provider**. Please understand this beforehand.

### When "The view … cannot be read" is shown before a backup
※A message of v7.3.3 and later.

![The warning of a view (the record of the run)](img/backup/view_unreadable.png)

On MySQL and MariaDB, a view of the database keeps the user who made it (DEFINER). On a site moved to another server or another database user, that user may not exist, and the view cannot be read. From v7.3.3, the views are checked before a backup, and a warning is shown for a view that cannot be read. The backup goes on without the views (since v7.2.10, a backup does not include the views).

- **A view of Exment** (`view_workflow_start`, `view_workflow_value_unions`): the workflow screens may not open. Run the following command on the server to make the views again as the current database user.

~~~
php artisan exment:update
~~~

- **Another view**: if you do not need it, delete it from the database.

From v7.3.3, the views of Exment are made with `SQL SECURITY INVOKER` (run with the rights of the user who reads them), so they can be read even when the user who made them does not exist. Existing views are made again when `php artisan exment:update` is run or when a backup is restored.

### When "The table of the runs is missing" is shown
If the backup screen shows "The table of the runs is missing", the structure of the database does not match the current version. Run `php artisan exment:update` on the server (from v7.3.3, the screen shows this command too).  
After `php artisan exment:update` following a restore of a backup of v6, the runs before are still shown in "Run history", and their pages open (v7.3.3 and later).

![When the table of the runs is missing](img/backup/no_runs_table.png)

## Common problems
| Problem | Where to look |
| --- | --- |
| Automatic backups are not made | Is the [task schedule](/additional_task_schedule) running on the server? Failures are written to the log ([Logs](/logs)) |
| A backup says "success" but has no database | See "[Check that a backup has the database](#check_backup_db)" above |
| The backup screen shows an error | [Troubleshooting](/troubleshooting) (mysqldump and the other tools the server needs) |
| A large backup cannot be uploaded | "[When uploading is not possible due to large capacity](#when-uploading-is-not-possible-due-to-large-capacity)" |
| The site stays in maintenance after a restore | [Release maintenance mode](/troubleshooting?id=canceling-maintenance-mode) |
| "The view … cannot be read" is shown before a backup | "[When "The view … cannot be read" is shown before a backup](#when-the-view-cannot-be-read-is-shown-before-a-backup)" above |
| "The table of the runs is missing" is shown | "[When "The table of the runs is missing" is shown](#when-the-table-of-the-runs-is-missing-is-shown)" above |
| You use SQL Server | The screen backup does not work. See [Backup and restore (SQL Server)](/backup_sqlserver) |
| You want a copy elsewhere in case the server breaks | Download the backups, or change the [file save place](/additional_file_saveplace) |

## Next
- [Update](/update) (take a backup before an update)
- [Logs](/logs)
