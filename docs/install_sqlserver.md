# SQL Server installation procedure
These are the steps for using SQL Server as the database of Exment.

- <span class="red bold">※Backup and restore from the screens and commands of Exment cannot be used.</span> Make backups regularly with the steps in [Backup and restore of SQL Server](/backup_sqlserver).
- The steps may differ depending on the OS, the version, when it was installed, and so on.

## Flow of the steps
1. **Prepare SQL Server** (install it, create a database and a user) … "SQL Server settings"
2. **Check that you can connect** … "Connection check"
3. **Connect from Exment** (install the PHP driver and install Exment) … "Exment settings"

<figure class="dg" data-dg="sql_flow" role="group" aria-label="Steps to use SQL Server">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-download"></i><div class="dg-t"><b>Install SQL Server</b><small>Also install the tool to operate it (SSMS)</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-gear"></i><div class="dg-t"><b>Enable TCP/IP</b><small>On Windows</small><small>Restart the service</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-data"></i><div class="dg-t"><b>Create the database and the user</b><small>Also allow SQL Server Authentication</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green h main"><i class="dg-n corner">4</i><i class="dg-i i-check"></i><div class="dg-t"><b>Check the connection</b><small>Log in to SSMS as the user you created</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h"><i class="dg-n corner">5</i><i class="dg-i i-puzzle"></i><div class="dg-t"><b>Set up the PHP driver</b><small>Also install the ODBC Driver</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">6</i><i class="dg-i i-box"></i><div class="dg-t"><b>Install Exment</b><small>The database type is SQL Server</small></div></div>
</div>
<figcaption>Make sure in step 4 that you can connect, and then go on to the Exment settings</figcaption>
</figure>

## SQL Server settings

### Install SQL Server
1. Download SQL Server from the following site.  
※Please select the edition according to your usage, business scale, etc.  
[SQL Server Downloads](https://www.microsoft.com/en-us/sql-server/sql-server-downloads)  

2. Run the downloaded file and proceed with the installation.  
![SQL Server installation](img/database/sqlserver1.png)  

3. The installation is complete.

### Install SQL Server Management Studio (GUI tool)
SQL Server Management Studio is a tool for operating SQL Server on screens.

- Open the following site.  
From "Available languages", click the language you want to use, then download and install the tool.  
https://docs.microsoft.com/en-us/sql/ssms/download-sql-server-management-studio-ssms?view=sql-server-ver15#available-languages



### Additional settings (Windows)
※We have currently confirmed that the following settings are required when SQL Server is installed on Windows.

1. From the Windows Start menu, open "SQL Server Configuration Manager".  
![SQL Server installation](img/database/sqlserver5.png)  

2. In the left menu, click "SQL Server Network Configuration" → "Protocols for (edition name)". Then right-click "TCP/IP" and click "Enable".  
![SQL Server installation](img/database/sqlserver6.png)  
![SQL Server installation](img/database/sqlserver7.png)  
![SQL Server installation](img/database/sqlserver8.png)  

3. Click the Start menu button, type "Services", and run the "Services" app that appears.  
![SQL Server installation](img/database/sqlserver11.png)  

4. From the list of services, select "SQL Server (edition name)" and click "Restart the service".  
![SQL Server installation](img/database/sqlserver12.png)  


### Create a database and add a user
1. Run "SQL Server Management Studio".  
![SQL Server installation](img/database/sqlserver13.png)  

2. Log in.  
![SQL Server installation](img/database/sqlserver14.png)  

#### Create a database
1. In the left menu, right-click the "Databases" folder and click "New Database".  
![SQL Server installation](img/database/sqlserver15.png)  

2. Enter any database name and click OK.  
![SQL Server installation](img/database/sqlserver16.png)  

#### Add a user
1. In the left menu, right-click "Security" → "Logins" and select "New Login".  
![SQL Server installation](img/database/sqlserver17.png)  

2. Enter the login name and password, and select "SQL Server authentication". We recommend unchecking "Enforce password policy". (Please follow the policy of your company, organization, etc.)  
![SQL Server installation](img/database/sqlserver18.png)    

3. Select "User Mapping" at the top left.  
In the database list of "Users mapped to this login", select the database you created earlier.  
For "Database role membership", select the following.
   - db_backupoperator
   - db_ddladmin
   - db_datawriter
   - db_datareader
   - public
   - dbcreator (※Used for backing up and restoring data manually. Check this if you will back up and restore data manually.)

   ![SQL Server installation](img/database/sqlserver19.png)    

4. When everything is done, click OK.

#### Server login settings
1. In the left menu, right-click the server at the top left and select "Properties".  
![SQL Server installation](img/database/sqlserver20.png) 

2. In the "Security" menu, select "SQL Server and Windows Authentication mode" for "Server authentication", and click OK.

3. Click the Start menu button, type "Services", and run the "Services" app that appears.  
![SQL Server installation](img/database/sqlserver11.png)  

4. In the "Services" app, select "SQL Server (edition name)" again and click "Restart the service".  
![SQL Server installation](img/database/sqlserver12.png)  

#### Check the port
- In "SQL Server Configuration Manager", right-click "TCP/IP" and click "Properties".  
Then open the "IP Addresses" tab and check the value of "TCP Dynamic Ports" at the bottom. (You will use it later in the database settings of Exment.)  
![SQL Server installation](img/database/sqlserver9.png)  
![SQL Server installation](img/database/sqlserver_tcpip.png)  


## Connection check
Check whether you can connect to SQL Server.

1. Run "SQL Server Management Studio".  
![SQL Server installation](img/database/sqlserver13.png)  

2. Log in with the following settings.
    - Server name: the default server name
    - Authentication: SQL Server Authentication
    - Login: the user name of the user you created
    - Password: the password of the user you created

    ![SQL Server installation](img/database/sqlserver22.png)  

3. Confirm that you can log in successfully.  
If the settings have not been completed correctly, an error occurs.


## Exment settings
Build the environment and make the settings for connecting to SQL Server from Exment.

### Install the driver
Install the driver (the part that lets PHP connect to SQL Server). The steps differ depending on the OS of the server where Exment is installed.

#### Windows

<figure class="dg" data-dg="sql_driver" role="group" aria-label="How to read the name of the driver file">
<div class="dg-row">
<div class="dg-node c-violet h main"><i class="dg-i i-file"></i><div class="dg-t"><b>php_pdo_sqlsrv_<wbr>83_ts_x64.dll</b><small>Three parts change to match your PHP</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-i i-code"></i><div class="dg-t"><b>83</b><span class="dg-chips"><span>php -v</span></span><small>PHP version</small><small>84 for 8.4</small></div></div>
<div class="dg-node c-blue"><i class="dg-i i-code"></i><div class="dg-t"><b>ts</b><span class="dg-chips"><span>php -i</span></span><small>See the value of Thread Safety</small><small>enabled: ts</small><small>disabled: nts</small></div></div>
<div class="dg-node c-blue"><i class="dg-i i-code"></i><div class="dg-t"><b>x64</b><span class="dg-chips"><span>php -v</span></span><small>x64 if the first line has x64</small><small>x86 if it does not</small></div></div>
</div>
<figcaption>Use the file with the same name in steps 3 and 5 below</figcaption>
</figure>

1. Run the following command.  
A file path is shown in the result. Make a note of it.

```
php -i | find "extension_dir"
# Example result
extension_dir => C:\xampp\php\ext => C:\xampp\php\ext
```


2. From the following site, download the driver for connecting to Microsoft SQL Server from PHP.  
https://docs.microsoft.com/en-us/sql/connect/php/download-drivers-php-sql-server?view=sql-server-ver15  
If you use PHP 8.3, download "Windows_5.13.3RTW.zip" of [version 5.13.3](https://github.com/microsoft/msphpsql/releases/tag/v5.13.3). Version 5.14 and later are for PHP 8.4 or higher.

3. Extract the downloaded ZIP file, and copy the dll file that matches your PHP to the folder you noted in step 1.  
The name of the dll file looks like `php_pdo_sqlsrv_83_ts_x64.dll`. To find which one to choose, see the explanation in step 5.

4. Install the [Microsoft ODBC Driver for SQL Server](https://learn.microsoft.com/en-us/sql/connect/odbc/download-odbc-driver-for-sql-server). The PHP driver uses it to connect to SQL Server.

5. Open the php.ini file and write the following at the end of the file.  
※Change the file name according to the explanation below.

```
extension=php_pdo_sqlsrv_83_ts_x64.dll
```

- "83" part: the version of PHP you are using. If you are using PHP 8.4, use 84
- "ts" part: run the command `php -i | find "Thread Safety"`. If it shows "enabled", enter "ts"; if it shows "disabled", enter "nts"
- "x64" part: run the command `php -v`. If the first line contains "x64", enter "x64"; otherwise enter "x86"

6. Restart PHP. This completes the settings on Windows.


#### Linux

Follow the procedure [here](https://docs.microsoft.com/en-us/sql/connect/php/installation-tutorial-linux-mac?view=sql-server-ver15) to install the ODBC driver and the PHP driver for your OS.


### Exment settings
- Install Exment by following the steps from ["zip Download / Extract" of the easy installation](/quickstart_easy?id=zip-download-extract) in order.

- On the database settings screen, enter the following values.
    - Database Type : SQL Server
    - Host Name : the server name
    - Port : the port number you checked on the TCP/IP screen
    - Database : the name of the database you created
    - User Name : the user name you created
    - Password : the password of the user you created
