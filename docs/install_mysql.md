# MySQL installation procedure
These are the steps to install and set up MySQL so that Exment can use it.  
Note: the steps may differ depending on the OS, the version, the time of installation and so on.  

See one of the following, according to your server.

| Server | Where to look |
| ---- | ---- |
| Windows | "MySQL settings (Windows)" below |
| Linux | "MySQL settings (Linux)" below (the steps depend on whether MySQL5.7 is already there) |


## MySQL settings (Windows)


- Recommended: before upgrading, take a [database backup](https://dev.mysql.com/doc/refman/8.4/en/mysqldump-sql-format.html).

- If you want to go on using the data of MySQL 5.7, read "If MySQL5.7 exists" in "MySQL settings (Linux)" below before you stop MySQL. A newly installed 8.4 does not have the data of 5.7.

- (If MySQL is running) Open the Command Prompt as an administrator and stop MySQL.  
Enter "Command Prompt" in the "search bar" to the right of the Start button.  
Right-click the "Command Prompt" shown at the top, under "Best match".  
Select "Run as administrator" from the menu that appears.
![MySQL installation screen](img/xampp/mysql_cmd1.png)   

~~~
net stop mysql57
net stop mysql80
~~~

- Open the following site and download MySQL.  
Note: MySQL Installer is provided only for the MySQL 8.0 series. For MySQL 8.1 and later (including 8.4), download MySQL Server as an MSI or a ZIP.  
[MySQL Community Server Downloads](https://downloads.mysql.com/archives/community/)  

- In Select Version, choose "8.4.X", and for the OS choose Windows (x86, 64-bit).  
![MySQL installation screen](img/xampp/mysql18.png)

- Download one of the following.
	- MSI Installer
![MySQL installation screen](img/xampp/mysql19.png)

- Run the downloaded MSI file and install by following the guidance on the screen (the wizard).
	- On the Welcome screen, click "Next".

	- Accept the License Agreement and click "Next".

	- For Setup Type, select "Complete".

		![MySQL installation screen](img/xampp/mysql21.png)
	- Click "Install".

	- When the installation is finished, make sure that "Run MySQL Configurator" is checked and click "Finish".

- When the MSI installation is finished, MySQL Server Configurator opens by itself.
	- On "Welcome to the MySQL Server Configurator", click "Next".

- Data Directory: keep the first value and click "Next".

- Type and Networking:
	- Config Type: Development Computer
	- Connectivity: TCP/IP (the default port is 3306)
	- Click "Next".

		![MySQL installation screen](img/xampp/mysql33.png)

- Accounts and Roles: decide the password of the root user and click "Next".

	![MySQL installation screen](img/xampp/mysql34.png)

- Windows Service: decide a service name (example: MySQL84) and click "Next".

	![MySQL installation screen](img/xampp/mysql35.png)

- Server File Permissions: keep the first value and click "Next".

- Sample Databases: skip it and click "Next".

- On Apply Configuration, click "Execute", and when it is finished click "Next" and "Finish".

	![MySQL installation screen](img/xampp/mysql38.png)

- Edit my.ini. (C:\ProgramData\MySQL\MySQL Server 8.4\my.ini)

~~~
# Add the following to the end

local-infile=1
~~~

- Restart MySQL. (The service name depends on the environment)

~~~
net stop MySQL84
net start MySQL84
~~~

### Add environment variables

- From Explorer, right-click "This PC" and click "Properties".
![MySQL environment variables](img/xampp/mysql_command1.png)

- Click "Advanced system settings".
![MySQL environment variables](img/xampp/mysql_command2.png)

- Click "Environment Variables".  
![MySQL environment variables](img/xampp/mysql_command3.png)

- Click "Path" under "User variables" and click "Edit".  
![MySQL environment variables](img/xampp/mysql_command4.png)


- If there is a line "C:\Program Files\MySQL\MySQL Server 5.7\bin", delete it.
![MySQL environment variables](img/xampp/mysql_command_env1.png)

- Click "New" and add the following line.  
 "C:\Program Files\MySQL\MySQL Server 8.4\bin"   
![MySQL environment variables](img/xampp/mysql_command_env4.png)

- After entering it, close all the open dialogs with "OK".  


## MySQL settings (Linux)
These are the steps to install MySQL on Linux.  
Note: add sudo to the beginning of the commands if necessary.  
Note: these are the steps for AlmaLinux 9, Rocky Linux 9 and RHEL 9.

The steps differ depending on whether MySQL5.7 is already installed.

| Current state | Where to look |
| ---- | ---- |
| MySQL5.7 is installed | "If MySQL5.7 exists (update from MySQL5.7 to MySQL8.4)" |
| MySQL5.7 is not installed | "If MySQL5.7 does not exist (new installation of MySQL8.4)" |

<figure class="dg" data-dg="mysql_choose" role="group" aria-label="How to choose the way to install MySQL (Linux)">
<div class="dg-row">
<div class="dg-group wide c-gray"><div class="dg-title"><i class="dg-i i-data"></i>MySQL 5.7 is installed</div>
<div class="dg-node c-green main"><i class="dg-i i-share"></i><div class="dg-t"><b>You can prepare a new server</b><span class="dg-chips"><span>Recommended</span></span><small>Way A: move the data</small><small>The old server stays as it is</small></div></div>
<div class="dg-node c-amber"><i class="dg-i i-update"></i><div class="dg-t"><b>You have only one server</b><small>Way B: update the present server</small><small>In the order 5.7 → 8.0 → 8.4. You cannot skip 8.0</small></div></div>
</div>
<div class="dg-group c-gray"><div class="dg-title"><i class="dg-i i-server"></i>MySQL 5.7 is not installed</div>
<div class="dg-node c-blue main"><i class="dg-i i-download"></i><div class="dg-t"><b>Install it new</b><small>Go to the new installation of MySQL 8.4</small></div></div>
</div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Take a backup first</b><span class="dg-chips"><span>Good</span></span><small>A dump of the database, and the whole Exment folder</small><small>Check that the files are not empty</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>Install 8.4 directly while keeping the data of 5.7</b><span class="dg-chips"><span>Avoid</span></span><small>MySQL does not start</small></div></div>
</div>
<figcaption>Choose by the present state and the number of servers you can use. If you have data of 5.7, take a backup first</figcaption>
</figure>

### If MySQL5.7 exists (update from MySQL5.7 to MySQL8.4)
**Do not install 8.4 directly while keeping the data of MySQL 5.7. MySQL does not start.** To go on using the data of 5.7, move it in one of the two ways below.

- <span class="red bold">Before you start, take a dump of the database and a backup of the whole Exment folder.</span> See with your own eyes that the files are there and are not empty.
- **To go back:** with way A below, only set `DB_HOST` in `.env` to the old server again. Keep the old server for a while. What was entered after the switch is not on the old server.
- <span class="red bold">Take it that data used with the new version cannot go back into the old one.</span> The maker does not support going from MySQL 8.x back to 5.7 ([MySQL manual](https://dev.mysql.com/doc/refman/8.4/en/downgrading.html)). When the server itself was updated (way B), the only way back is to build it again from the backup.

#### Way A (recommended): prepare a new server and move the data
The old server is not touched, so this is the safest way. The new one may be another port of the same machine or another server. In the examples the database is `exment_database` and the user `exment_user`; change them to those in the `.env` of your site.

<figure class="dg" data-dg="mysql_move" role="group" aria-label="Overview of way A">
<div class="dg-row">
<div class="dg-node c-gray"><i class="dg-i i-data"></i><div class="dg-t"><b>Old server</b><small>MySQL 5.7</small><small>Keep it for a while</small></div></div>
<div class="dg-arrow"><span>Take the dump<em>mysqldump</em></span></div>
<div class="dg-node c-teal"><i class="dg-i i-file"></i><div class="dg-t"><b>exment.sql</b><small>Check that the last line is “Dump completed on …”</small></div></div>
<div class="dg-arrow"><span>Load the dump<em>mysql</em></span></div>
<div class="dg-node c-blue main"><i class="dg-i i-data"></i><div class="dg-t"><b>New server</b><small>MySQL 8.4</small><small>Make an empty database and the user first</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet h main"><i class="dg-i i-gear"></i><div class="dg-t"><b>.env of Exment</b><small>Change DB_HOST to the new server</small></div></div>
</div>
<div class="dg-foot box">To go back, set DB_HOST to the old server again. What was entered after the switch is not on the old server.</div>
<figcaption>The old server is not touched: the data is copied to the new one. At the end, switch the connection of Exment</figcaption>
</figure>

1. **Prepare the new server.** For installing the new server, see "If MySQL5.7 does not exist (new installation of MySQL8.4)" below. Run this on both servers and check that **the time zone is the same**. If it differs, the created and updated times are shown shifted after the move.

   ~~~
   SELECT @@system_time_zone, @@global.time_zone, NOW();
   ~~~

2. Put Exment in maintenance mode, and stop cron and the queue workers.

   ~~~
   php artisan down --render="errors::503"
   ~~~

3. Take the dump from the old server. **Do not leave out `--default-character-set=utf8mb4`.** Without it, MySQL 5.7 turns emoji and the like into "?".

   **For a MySQL server, use the `mysqldump` of MySQL.** If `mysqldump --version` shows "MariaDB", the dump cannot be loaded into MySQL ([details](/backup?id=mysqldump-mysql)).

   ~~~
   mysqldump -h (old server) -u root -p --single-transaction --routines --triggers --hex-blob --default-character-set=utf8mb4 --result-file=exment.sql exment_database
   ~~~

   **When you take the dump of a MariaDB server**, add `--skip-add-locks` too. On 10.11.17 to 10.11.19 and 11.4.11 to 11.4.13, add `--skip-disable-keys` as well ([details](/backup?id=mysqldump-mariadb)).

   <span class="red bold">If the new server runs on the same computer on another port, add `-h 127.0.0.1 -P (port)` to every command.</span> Without it you may load the dump into the old server.

4. Make an empty database and the user on the new server.

   ~~~
   CREATE DATABASE exment_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   CREATE USER 'exment_user'@'%' IDENTIFIED BY '(password)';
   GRANT ALL ON exment_database.* TO 'exment_user'@'%';
   ~~~

5. Load the dump. Use the `mysql` that comes with the new server.

   ~~~
   mysql -h (new server) -u root -p --default-character-set=utf8mb4 exment_database < exment.sql
   ~~~

6. Change `DB_HOST` in `.env` (and `DB_PORT` if the port differs) to the new server.

   ~~~
   DB_HOST=(new server)
   ~~~

7. "Connected" means that the connection works. End the maintenance mode, and right after that check that you can log in, that the lists show the same number of records and the same dates and times as before, and that you can save a record. When all is well, start cron and the workers.

   ~~~
   php artisan config:clear
   php artisan exment:check-connection
   php artisan up
   ~~~

- Check that the last line of the dump is "-- Dump completed on ...".
- If "you need (at least one of) the PROCESS privilege(s)" is shown, add `--no-tablespaces` to `mysqldump`.
- Set `local_infile=1` on the new server, so that the restore of Exment works.
- The dump also has passwords and other secrets in it. Move it to a safe place or delete it when you are done.

#### Way B: update the present server itself
For when you have only one server. <span class="red bold">If it stops on the way, you can only build it again from the backup.</span> For the steps see the manual of the maker.

- **From MySQL 5.7 go to 8.0 first, then to 8.4.** 8.0 cannot be skipped ([MySQL manual](https://dev.mysql.com/doc/refman/8.4/en/upgrade-paths.html)). When we put 8.4 on the data folder of 5.7, MySQL did not start. The steps from 5.7 to 8.0 are [here](https://dev.mysql.com/doc/refman/8.0/en/upgrading.html).
- **Before going to 8.4, change the password method of the users on 8.0.** Users made on 5.7 keep the old method (`mysql_native_password`), which 8.4 does not load at first. Without the change neither Exment nor root can log in. Change every user whose `plugin` in `mysql.user` is `mysql_native_password`, `root` too (leave `mysql.session` and `mysql.sys` as they are).

  ~~~
  SELECT user, host, plugin FROM mysql.user;
  ALTER USER 'exment_user'@'%' IDENTIFIED WITH caching_sha2_password BY '(password)';
  ALTER USER 'root'@'localhost' IDENTIFIED WITH caching_sha2_password BY '(password)';
  ~~~

### If MySQL5.7 does not exist (new installation of MySQL8.4)
- Install and start MySQL8.4.
<div style="margin-left: 2em;">Note: the rpm differs depending on the OS version.</div>
<div style="margin-left: 2em;">For example, on AlmaLinux9.5, when you get</div><br>

~~~
[root@localhost ~]# uname -a
Linux localhost.localdomain 5.14.0-503.11.1.el9_5.x86_64 #1 SMP PREEMPT_DYNAMIC Tue Nov 12 09:26:13 EST 2024 x86_64 x86_64 x86_64 GNU/Linux
~~~
<div style="margin-left: 2em;">the command is</div><br>

~~~
sudo rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
sudo rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023

# Install mysql-community-server and enable automatic start
sudo dnf -y install mysql-community-server
sudo systemctl enable mysqld
sudo systemctl start mysqld
~~~



- Check the initial password of MySQL.

~~~
cat /var/log/mysqld.log | grep -i 'temporary password'

#A log like the following is shown, so check the password
2025-03-25T04:35:28.567119Z 6 [Note] [MY-010454] [Server] A temporary password is generated for root@localhost: et5k>Y.b0eJ.
~~~

- Do the initial settings of MySQL. Run the following command.

~~~
mysql_secure_installation

Enter password for user root: (enter the password you copied earlier)

New password: (enter the new password)
Re-enter new password: (enter the new password)

Change the password for root? : n

Remove anonymous users? : y #Remove the anonymous user accounts
Disallow root login remotely? : y # Remove the root accounts that can be accessed from other than localhost
Remove test database and access to it? : y # Remove the test database
Reload privilege tables now? : y #Reload the privilege tables
~~~

- Log in to MySQL. You are asked for the password: enter the one you set above.

~~~
mysql -u root -p
~~~
- (Optional) Disable the password policy. While logged in, run the following command.  
Note: in MySQL 8.4, the password policy works as a component (validate_password). If you write "validate_password=OFF" in my.cnf, MySQL does not start.

~~~
UNINSTALL COMPONENT 'file://component_validate_password';
~~~
- Edit my.cnf.

~~~
vi /etc/my.cnf

# Add the following to the end

local-infile=1
~~~

- Restart MySQL.

~~~
sudo systemctl restart mysqld
~~~

- Create the database and the user for Exment. Run one of the two below, to match the server Exment goes on.  
Note: here, the database name is "exment_database" and the user is "exment_user".

**When Exment and MySQL are on the same server**

~~~
CREATE DATABASE exment_database;
CREATE USER 'exment_user'@'localhost' IDENTIFIED BY '(password for exment_user)';
GRANT ALL ON exment_database.* TO 'exment_user'@'localhost';
FLUSH PRIVILEGES;
~~~

MySQL is now ready. You do not need the next firewall settings.

**When Exment is on another server**  
Note: here, the IP address of the connection source (the Exment server) is "192.168.137.%".

~~~
CREATE DATABASE exment_database;
CREATE USER 'exment_user'@'192.168.137.%' IDENTIFIED BY '(password for exment_user)';
GRANT ALL ON exment_database.* TO 'exment_user'@'192.168.137.%';
FLUSH PRIVILEGES;
~~~

- **(Only when Exment is on another server)** In the firewall settings, allow access to MySQL only from the IP address of the connection source.  
Note: here, the IP address of the connection source is "192.168.137.%".

~~~
firewall-cmd --permanent --new-zone=from_webserver
firewall-cmd --reload
firewall-cmd --permanent --zone=from_webserver --add-source="192.168.137.0/24"
firewall-cmd --permanent --zone=from_webserver --add-port=3306/tcp
firewall-cmd --zone=from_webserver --add-service=mysql
firewall-cmd --reload
~~~
