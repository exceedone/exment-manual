# Environment construction using Windows Server
These are the steps to put Exment on IIS (the web server that comes with Windows) of Windows Server.  
They start from installing the web server and build everything from nothing.

The overall flow is as follows.

1. Install the web server (IIS)
2. Prepare PHP
3. Install MySQL
4. Prepare IIS
5. Install Composer
6. Download Exment and prepare to run it

<figure class="dg" data-dg="iis_flow" role="group" aria-label="Order of the installation on Windows Server, and how to check">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-server"></i><div class="dg-t"><b>Install IIS</b><small>Check: http://localhost opens</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-code"></i><div class="dg-t"><b>Prepare PHP</b><small>Check: php -v shows the version</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-data"></i><div class="dg-t"><b>Install MySQL</b><small>Check: you can log in to MySQL</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-n corner">4</i><i class="dg-i i-gear"></i><div class="dg-t"><b>Prepare IIS</b><small>URL Rewrite and the handler mapping for PHP</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h"><i class="dg-n corner">5</i><i class="dg-i i-puzzle"></i><div class="dg-t"><b>Install Composer</b><small>Check: the Finish screen appears at the end</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h main"><i class="dg-n corner">6</i><i class="dg-i i-box"></i><div class="dg-t"><b>Install Exment</b><small>Check: the installation screen opens</small></div></div>
</div>
<figcaption>Check each step before you go on to the next</figcaption>
</figure>

## Environment
The steps on this page were made with the following environment.
- Windows Server 2019 Standard Japanese version
- IIS 10
- PHP 8.3.X
- MySQL 8.4.X

The differences when Windows 10 is used for testing are written at each place.

## Important point

- Depending on your environment and versions, you may not be able to set up as written in these steps. Please understand.

- This page only describes the steps to run Exment on Windows Server.  
General IT knowledge such as managing Windows Server, creating a database and commands is not written. Please understand.

- **These steps need administrator rights. As needed, start the Command Prompt, PowerShell and executable files with "Run as administrator" (or elevate with User Account Control)**.

## Installation instructions using Windows Server

> Before you start, we recommend setting Explorer of Windows Server to show "File name extensions"

### Installing the web server (IIS)

<figure class="dg" data-dg="iis_step1" role="group" aria-label="Step 1 of 6" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>1 / 6 IIS</b>　<span style="opacity:.75">Next: PHP</span></div>
</figure>

If the IIS feature is not enabled on the server, first install the IIS feature.
1. Open the \[Add Roles and Features\] wizard from \[Manage\] of Server Manager  
   ![Add Roles and Features](img/iis/iis_s01.png)
2. For \[Installation Type\], select "Role-based or feature-based installation", and for \[Server Selection\], select the server on which to install IIS (usually the server you are working on), and go on.
3. In \[Server Roles\], select "Web Server (IIS)" and also add the features that are shown  
   ![Adding the web server](img/iis/iis_s02.png)
4. Go on from the \[Features\] and \[Web Server Role (IIS)\] screens as they are
5. In \[Role Services\], expand \[Application Development\], check "CGI", and go on  
   ![Adding CGI](img/iis/iis_s03.png)  
   Add other roles (authentication, compression and so on) as you need (nothing more is needed for Exment itself to run)
6. In \[Confirmation\], click "Install" and wait for the installation to finish
7. When the installation is finished, start a browser (Microsoft Edge or the like), access http://localhost and check that the default page of IIS is shown

> To install on Windows 10, enable "Internet Information Services" in \[Control Panel\] - \[Programs\] - \[Programs and Features\] - \[Turn Windows features on or off], and enable "CGI" in \[Application Development Features\].

### Preparing PHP

<figure class="dg" data-dg="iis_step2" role="group" aria-label="Step 2 of 6" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>2 / 6 PHP</b>　<span style="opacity:.75">Next: MySQL</span></div>
</figure>

Download and install PHP
1. Open https://windows.php.net/downloads/releases/ (the list of the ZIP files of PHP for Windows)
2. Download the ZIP file `php-8.3.xx-nts-Win32-vs16-x64.zip` (Non Thread Safe; "xx" is the newest number in the list). Do not choose PHP 8.5 or later: Exment 7.3 cannot be installed on it  
   > If you use a 32-bit version of Windows in a Windows 10 environment, download `php-8.3.xx-nts-Win32-vs16-x86.zip`
3. Right-click the downloaded ZIP file and show its properties, check "Unblock" in \[Security\] on the \[General\] tab and click \[OK\]  
   ![Unblock](img/iis/iis_s04.png)
4. Extract the contents of the ZIP file to a suitable folder (example: C:\PHP)
5. Set the environment variable for running PHP  
   Run sysdm.cpl in \[Run\] and show \[System Properties\]
6. Open \[Environment Variables\] on the \[Advanced\] tab  
   ![System Properties](img/iis/iis_s05.png)
7. Find and select the item with the variable name "Path" in the list of \[System variables\]  
   ![Environment variables](img/iis/iis_s06.png)
8. Click \[Edit\] and click \[New\]  
   ![Editing the environment variable](img/iis/iis_s07.png)
9.  Enter the path of the folder where you extracted PHP (example: C:\PHP) and click \[OK\] three times  
    ![Entering the environment variable](img/iis/iis_s08.png)
10. At the Command Prompt, run  
    ```
    set path
    ```
    and check that the path to the PHP folder is set
11. Create the PHP setting file  
    Copy the "php.ini-production" file in the folder where you extracted PHP and create the php.ini file
12. Edit the php.ini file and save it
    1.  In the "Paths and Directories" section, change  
        ```
        ;extension_dir = "ext"
        ```
        to
        ```
        extension_dir = "C:\PHP\ext"
        ```
        (match "C:\PHP\ext" to the folder where you extracted PHP; remove the ; at the beginning of the line to uncomment it)
    2. In the "Dynamic Extension" section, change
        ```
        ;extension=curl
        ;extension=gd
        ;extension=mbstring
        ;extension=openssl
        ;extension=pdo_mysql
        ;extension=sodium
        ;extension=zip
        ```
        to
        ```
        extension=curl
        extension=gd
        extension=mbstring
        extension=openssl
        extension=pdo_mysql
        extension=sodium
        extension=zip
        ```
        (remove the ; at the beginning of the line to uncomment it)
    3.  In the "File Uploads" section, change  
        ```
        ;upload_tmp_dir=
        ```
        to
        ```
        upload_tmp_dir = "C:\Temp"
        ```
        (remove the ; at the beginning of the line to uncomment it)  
        Note: the folder you specify is the temporary storage place when files are uploaded.
    4. Add the following to the end of the file.
        ```
        extension=php_fileinfo.dll
        ```
    5. Next, add the values recommended for Exment ("[Recommended settings](/server#recommended-settings)" of the server settings).
        ```
        memory_limit = 512M
        max_input_vars = 10000
        upload_max_filesize = 10M
        post_max_size = 10M
        max_file_uploads = 100
        max_execution_time = 180
        ```

13. Run the following command at the Command Prompt and check that PHP works  
    ```
    php -v
    ```
    If a version like "PHP 8.x.x (cli)" is shown, PHP runs correctly

    If you get an error that the Visual C++ 14.0 runtime is not found, download and install the Visual C++ Redistributable Package for Visual Studio 2015, 2017 and 2019 (vc_redist.x64.exe) from [The latest supported Visual C++ downloads](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist)  
    ![vc_redist](img/iis/VCredist_01.png)

### Installing MySQL

<figure class="dg" data-dg="iis_step3" role="group" aria-label="Step 3 of 6" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>3 / 6 MySQL</b>　<span style="opacity:.75">Next: Prepare IIS</span></div>
</figure>

Install the MySQL used by Exment and do its initial configuration  
Here MySQL 8.4.X is installed

1. Access the [MySQL Community Downloads](https://dev.mysql.com/downloads/mysql/) page
2. Click \[General Availability (GA) Releases\]  
   ![MySQL Community Downloads](img/iis/iis_mysql01.png)
3. Select "8.4.X" in \[Select Version\], "Microsoft Windows" in \[Select Operating System\] and "Windows (x86, 64bit)" in \[Select OS Version\]
   ![Selecting the download](img/iis/iis_mysql02.png)  
   > If you use a 32-bit version of Windows in a Windows 10 environment, select "Windows (x86, 32bit)" in \[Select OS Version\]
4. Click the \[Download\] button in the "ZIP Archive" row of \[Other Downloads\] and download the mysql-8.4.xx-winx64.zip file
   ![Download](img/iis/iis_mysql03.png)
5. When \[Login Now or Sign Up for a free account.\] is shown, click \[No thanks, just start my download.\] at the bottom. The download starts
6. Right-click the downloaded ZIP file and show its properties, check "Unblock" in \[Security\] on the \[General\] tab and click \[OK\]  
7. Extract the contents of the ZIP file to a suitable folder (example: C:\MySQL)
8. Start an administrator Command Prompt and move to the mysql-8.4.xx-winx64\bin folder in the folder where you extracted the ZIP file
   Example: `cd C:\MySQL\mysql-8.4.xx-winx64\bin`
9.  Run the following command to initialize MySQL
    ```
    mysqld --initialize
    ```
    When nothing is shown and the prompt comes back, the initialization is finished

    If you get an error that the Visual C++ 12.0 runtime is not found, see [The latest supported Visual C++ downloads](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist), and download and install the Microsoft Visual C++ Redistributable Package for Visual Studio 2013 (vc_redist.x64.exe) from \[Update for Visual C++ 2013 Redistributable Package\](https://support.microsoft.com/help/4032938/update-for-visual-c-2013-redistributable-package) in the language of your Windows (the Japanese version (Japanese) in this example)  
    ![vc_redist](img/iis/VCredist_02.png)
10. Run the following command to check that MySQL starts. If "mysqld: ready for connections." is shown, it has started correctly
    ```
    mysqld --console
    ```
11. Press Ctrl + C to stop MySQL for now
12. Install MySQL as a Windows service. When it is installed as a service, MySQL runs automatically when Windows starts
    ```
    mysqld --install
    ```
    When "Service successfully installed." is shown, it is finished
13. Run the following command to start MySQL right away
    ```
    net start mysql
    ```
    When a message that the MySQL service was started is shown, MySQL is running
14. Check the initial value of the administrator (root) password for using MySQL  
    If the folder where you extracted MySQL is C:\MySQL, there is a file with the extension .err in C:\MySQL\mysql-8.4.xx-winx64\data. Open it with a text editor such as Notepad  
    > In the figure below, the file name is ExmentServer2.err  
    ![err file](img/iis/iis_mysql10.png)
15. Near the top of the file there is a line that says "\[Note\] A temporary password is generated for root@localhost:". The string written after it is the initial password. Write this password down
16. Go back to the administrator Command Prompt and run the following command to do the initial settings of MySQL
    ```
    mysql_secure_installation
    ```
    1. You are asked "Enter password for user root:", so enter the initial password you wrote down and press Enter
    2. "The existing password for the user account root has expired. Please set a new password." is shown  
       You are asked for the new password with "New password:", so enter the new password and press Enter. You are asked again with "Re-enter new password:", so enter the new password once more and press Enter
       > Use a password that is strong and hard to guess. We recommend meeting these requirements: 8 characters or more, at least 3 of upper case, lower case, digits and symbols, and no words as they are in a dictionary
    3. You are asked whether to use VALIDATE PASSWORD PLUGIN  
       If you set a password that is strong and hard to guess, enter a key other than "y" and press Enter
    4. You are asked "Change the password for root ?", so enter a key other than "y" and press Enter
    5. For all the remaining questions, enter "y" and press Enter
    6. When "All done!" is shown, the initial settings are finished
17. Run the following command to log in to MySQL
    ```
    mysql -u root -p
    ```
18. You are asked for the password with "Enter password:", so enter the password you set earlier and press Enter
    ![MySQL login](img/iis/iis_mysql12.png)
19. When the "MySQL>" prompt is shown, run the following commands in order
    > Here, the MySQL user used by Exment is "exment_user" and its password is "M!p3~S$W7fLm"  
      Decide the real user name and password yourself (use a password that is strong and hard to guess)  
      This user name and password are used in the initial settings of Exment
    ```
    CREATE DATABASE exment_database;
    CREATE USER 'exment_user' IDENTIFIED BY 'M!p3~S$W7fLm';
    GRANT ALL ON exment_database.* TO 'exment_user';
    FLUSH PRIVILEGES;
    ```
20. Enter the following and press Enter to log out of MySQL
    ```
    \q
    ```

### Preparing IIS

<figure class="dg" data-dg="iis_step4" role="group" aria-label="Step 4 of 6" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>4 / 6 Prepare IIS</b>　<span style="opacity:.75">Next: Composer</span></div>
</figure>

Prepare IIS for running Exment
1. Install the URL Rewrite module.  
   Access https://www.iis.net/downloads/microsoft/url-rewrite and click \[Install this extension\]
2. urlrewrite2.exe is downloaded. Run it and install by following the guidance on the screen
   1. Click \[Install\]  
      ![Installation](img/iis/IIS_WebPI01.png)
   2.  Click \[I Accept\]  
      ![Installation](img/iis/IIS_WebPI02.png)
   3.  The installation starts  
      ![Installation](img/iis/IIS_WebPI03.png)
   4.  Click \[Finish\]  
      ![Installation](img/iis/IIS_WebPI04.png)
   5.  Click \[Exit\]  
      ![Installation](img/iis/IIS_WebPI05.png)
3. Open \[Internet Information Services (IIS) Manager\] from \[Tools\] of Server Manager  
   ![IIS Manager](img/iis/iis_s09.png)
4. In the Connections pane, expand \[(server name)\] - \[Sites\] and select \[Default Web Site\]
5. In the Features View, double-click \[Handler Mappings\]
6. In the Actions pane, click \[Add Module Mapping\]
7. Enter the following in \[Add Module Mapping\] and click \[OK\]  
   - Request path: *.php  
   - Module: FastCgiModule  
   - Executable: (path of the folder where PHP was extracted)\php-cgi.exe (example: C:\PHP\php-cgi.exe)  
   - Name: any (example: PHP)  
   ![Add Module Mapping](img/iis/iis_s10.png)
8. When the confirmation message is shown, click \[Yes\]

### Installing Composer

<figure class="dg" data-dg="iis_step5" role="group" aria-label="Step 5 of 6" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:0.2"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>5 / 6 Composer</b>　<span style="opacity:.75">Next: Exment</span></div>
</figure>

Install the PHP library management tool (Composer) that Exment needs
1. Access the [Composer download page (https://getcomposer.org/download/)](https://getcomposer.org/download/) and download Composer-Setup.exe from the part that says "Download and run Composer-Setup.exe - it will install the latest composer version whenever it is executed"  
   ![Composer download page](img/iis/iis_composer01.png)
2.  Run the downloaded Composer-Setup.exe
3.  Select "Install for all users"  
4.  Do not check "Developer Mode", and go on  
   ![Installing Composer](img/iis/iis_composer03.png)
5. Check that the PHP path shown in "Setting Check" is correct, and go on  
   ![Installing Composer](img/iis/iis_composer04.png)
6. If "PHP Configuration Error" is shown, check \[Create a php.ini file\] or \[Update this php.ini\] and go on  
   ![Installing Composer](img/iis/iis_composer05.png)
7. In "Proxy Settings", specify the proxy used for the internet connection. If you do not use a proxy, go on as it is  
   ![Installing Composer](img/iis/iis_composer06.png)
8. The confirmation screen is shown, so click \[Install\]  
   ![Installing Composer](img/iis/iis_composer07.png)
9. When "Information" is shown, go on as it is  
10. Click \[Finish\] to finish  

### Download Exment and prepare to run it

<figure class="dg" data-dg="iis_step6" role="group" aria-label="Step 6 of 6" style="padding:12px 16px">
<div style="display:flex;gap:4px" aria-hidden="true"><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span><span style="flex:1;height:6px;border-radius:3px;background:#2f74f0;opacity:1"></span></div>
<div style="margin-top:8px;font-size:14px;line-height:1.5"><b>6 / 6 Exment</b>　<span style="opacity:.75">This is the last step</span></div>
</figure>

<figure class="dg" data-dg="iis_place" role="group" aria-label="Where to put the Exment folder (IIS)">
<div class="dg-row">
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-check"></i>Good</div>
<div class="dg-node c-green main"><i class="dg-i i-folder"></i><div class="dg-t"><b>C:\exment</b><small>Set only the public folder inside it as the IIS virtual directory</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-lock"></i><div class="dg-t"><b>The settings file cannot be seen from outside</b><small>First URL to open: http://localhost/<wbr>exment/admin</small></div></div>
</div>
<div class="dg-group c-red"><div class="dg-title"><i class="dg-i i-warn"></i>Avoid</div>
<div class="dg-node c-red"><i class="dg-i i-folder"></i><div class="dg-t"><b>Directly under inetpub\wwwroot</b><small>The contents of the folder can be seen from outside</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-red"><i class="dg-i i-warn"></i><div class="dg-t"><b>The settings file can be seen from outside</b><small>Database settings, mail password and others</small></div></div>
</div>
</div>
<figcaption>Decide where to extract the ZIP file before you start</figcaption>
</figure>

<figure class="dg" data-dg="iis_perm" role="group" aria-label="Order of changing the write permission">
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-n corner">1</i><i class="dg-i i-folder"></i><div class="dg-t"><b>Give the permission to the exment folder</b><small>Allow “Write” for IIS_IUSRS</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">2</i><i class="dg-i i-window"></i><div class="dg-t"><b>Install on the screen</b><small>In the browser</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-lock"></i><div class="dg-t"><b>Remove the permission from the exment folder</b><small>Clear “Write”</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-n corner">4</i><i class="dg-i i-check"></i><div class="dg-t"><b>Give the permission only where it is needed</b><small>storage and bootstrap/cache</small><small>The temporary folder for uploads (example: C:\Temp)</small></div></div>
</div>
<figcaption>After the installation, limit where the server can write. The other places are in the table in the steps below</figcaption>
</figure>

1. Download the Exment zip file (exment.zip) from the page of the Exment installation steps ([https://exment.net/docs/#/quickstart](https://exment.net/docs/#/quickstart))
2. Right-click the downloaded ZIP file and show its properties, check "Unblock" in \[Security\] on the \[General\] tab and click \[OK\]  
3. Extract the contents of the exment folder in the ZIP file to a suitable folder (example: C:\exment)  
   It is extracted correctly when folders such as app, config, public, storage, vendor are right under C:\exment  
   **Never extract it right under the "inetpub\wwwroot" folder. The setting files, in which the database settings, the mail password and so on are written, become visible from outside, and this leads to a serious leak of information**
4. Create a virtual directory  
   Open Internet Information Services (IIS) Manager, expand \[(server name)\] - \[Sites\] in the \[Connections\] pane, right-click \[Default Web Site\] and select \[Add Virtual Directory\]  
   ![Default Web Site](img/iis/iis_s11.png)
5. Configure the virtual directory as follows  
   In the example, the alias (the path of the URL for accessing Exment) is "exment"  
   For the physical path, set the path of the public folder in the folder where you extracted the Exment ZIP file (example: C:\exment\public)
   - Alias: exment  
   - Physical path: C:\exment\public  
   ![Add Virtual Directory](img/iis/iis_s12.png)
6. Add "index.php" to the default documents  
   Select \[Default Web Site\] and open \[Default Document\] by double-clicking it  
   ![Default Document](img/iis/iis_s13.png)
7. In the \[Actions\] pane, click \[Add\]
8. Add index.php  
   ![Adding index.php](img/iis/iis_s14.png)
9.  Add a URL rewrite rule to Web.config  
   In the \[Connections\] pane, select the virtual directory added above (exment in the example) and open \[URL Rewrite\] by double-clicking it  
   ![Virtual directory home](img/iis/iis_s15.png)
10. In the \[Actions\] pane, click \[Add Rule(s)\]  
   ![URL Rewrite](img/iis/iis_s16.png)
11. In \[Add Rule(s)\], select \[Blank rule\] of \[Inbound rules\] and click \[OK\]  
   ![Add Rule(s)](img/iis/iis_s17.png)
12. In \[Edit Inbound Rule\], create the rule as follows  
    ![Edit Inbound Rule](img/iis/iis_s18.png)
    - Name: any name
    - \[Match URL\]
      - Requested URL: Matches the Pattern
      - Using: Regular Expressions
      - Pattern: (.*)$
    - Conditions
      - Logical grouping: Match All
      - Click \[Add\] and add the following two conditions
        - Condition input: {REQUEST_FILENAME}  
        Type: Is Not a File
        - Condition input: {REQUEST_FILENAME}  
        Type: Is Not a Directory
    - Action
      - Action type: Rewrite
      - Action Properties
      - Rewrite URL: index.php/{R:1}
      - Append query string: ON
      - Log rewritten URL: OFF
    - Stop processing of subsequent rules: ON
13. In the \[Actions\] pane, click \[Apply\]
14. When "The changes have been successfully saved" is shown, click \[Back to Rules\]

15. Set the access rights of the folder so that Laravel can write to it
    Give the write permission of the IIS run user (IIS_IUSRS) to the folder where you extracted the Exment ZIP and configured the virtual directory  
    > C:\exment in the example
    
16. Add the write access permission for the exment folder to the IIS run user (IIS_IUSRS)
    1. Right-click the exment folder and select \[Properties\]
    2. Open the \[Security\] tab and click \[Edit\]
    3. In \[Permissions for exment\], click the \[Add\] button to show \[Select Users or Groups\]
    4. Enter IIS_IUSRS in the \[Enter the object names to select\] field and click \[Check Names\]
    5. When the display changes to (computer name)\IIS_IUSRS, click \[OK\]  
       ![Adding the user](img/iis/iis_s20_1.png)
    6. You return to \[Permissions for exment\], so click IIS_IUSRS in the \[Group or user names\] field and check \[Allow\] of \[Write\] in the \[Permissions\] field  
    ![Editing the permissions](img/iis/iis_s20.png)
    1. Click \[OK\] twice to close the properties

<!--
In fact, the write permission of IIS_IUSRS seems to be needed not only for the storage folder but also for other files and folders in the exment folder.
We do not know which resources really need how much permission at the minimum, so in the test environment we gave the write permission of IIS_IUSRS to the whole C:\exment folder and checked that the Exment web application works.
When the minimum access rights are known, this part will be revised to match.

14. Set the access rights of the folder so that Laravel can write to it
    > Give the write permission of the IIS run user (IIS_IUSRS) to the folder where you extracted the Exment ZIP and configured the virtual directory (example: C:\exment)
15. Configure the access permissions
    1. Right-click the exment folder and select \[Properties\]
    2. Open the \[Security\] tab and click \[Edit\]
    3. In \[Permissions for exment\], click the \[Add\] button to show \[Select Users or Groups\]
    4. Enter IIS_IUSRS in the \[Enter the object names to select\] field and click \[Check Names\]
    5. When the display changes to (computer name)\IIS_IUSRS, click \[OK\]  
    6. You return to \[Permissions for exment\], so click IIS_IUSRS in the \[Group or user names\] field and check \[Allow\] of \[Write\] in the \[Permissions\] field  
    7. Click \[OK\] twice to close the properties
-->

17.  Start a browser (Chrome or Microsoft Edge) and access http://localhost/(alias of the virtual directory)/admin (example: `http://localhost/exment/admin`). If it does not open with `/admin`, open it without.  
    The installation page of Exment is shown.
> Exment does not support display in Internet Explorer. Use Chrome or Microsoft Edge to access Exment

   1. Check Language and Timezone (in the example, Language is \[English\] and Timezone is \[(GMT+09:00) 日本\]) and click \[Next\] (when the page is shown in Japanese, \[次へ\])
   ![Installation steps](img/iis/iis_s22.webp)

   2. Enter the settings of the database you created and click \[Next\]
   > In the example, <br />Database \[exment_database\] <br />User Name \[exment_user\] <br />Password \[M!p3~S$W7fLm\] 

   ![Installation steps](img/iis/iis_s23.webp)

   3. On the "Check System Requirements" screen, look at the results and click \[Next\]  
   If there is an error (✗), you cannot go on to the next screen. Fix it and check again.  
   If there are only warnings (⚠), "Some items are warning. Are you sure you want to install?" is shown. Read the warnings, and if they are fine, click \[OK\].  
   For an explanation of each item, see [Check system requirements](/server#check-system-requirements)

   4. Click \[Execute Install\]  
   ![Installation steps](img/iis/iis_s24.webp)
   The screen changes to "Installing" and shows the progress.  
   If the installation finished normally, the initial setting screen of Exment is shown.  
   For the initial settings, see [Initial setting screen](/first_setting?id=initial-setting-screen).

18.  When the installation is finished, remove the access permission set on the exment folder

   1. Right-click the exment folder and select \[Properties\]
   > C:\exment in the example  
   2. Open the \[Security\] tab and click \[Edit\]
   3. Select \[IIS_IUSRS\] in the \[Group or user names\] field
   4. In the \[Permissions\] field, uncheck \[Allow\] of \[Write\]
   5. Click \[OK\] twice to close the properties   

19.  Add the write access permission to some folders. The folders and files to add it to are as follows.

| Type | File or folder name | Functions that need it |
| ---- | ---- | ---- |
| Folder | storage | All functions |
| Folder | bootstrap/cache | All functions |
| File | .env | Easy installation, restore |
| Folder | config | Easy installation, restore |
| Folder | app | Easy installation |
| Folder | public | Easy installation |
| Folder | resources | Easy installation |

Note: when the `bootstrap/cache` folder is missing or not writable, Laravel stops before the pages of Exment, and IIS shows a 500 error with an empty page. If the folder is missing, create it, then add the permission.

The following example is the steps to add the permission to the storage folder.

   1. Right-click the storage folder and select \[Properties\]
   > C:\exment\storage in the example
   2. Open the \[Security\] tab and click \[Edit\]
   3. In \[Permissions for storage\], click the \[Add\] button to show \[Select Users or Groups\]
   4. Enter IIS_IUSRS in the \[Enter the object names to select\] field and click \[Check Names\]
   5. When the display changes to (computer name)\IIS_IUSRS, click \[OK\]  
       ![Adding the user](img/iis/iis_s20_1.png)
   6. You return to \[Permissions for storage\], so click IIS_IUSRS in the \[Group or user names\] field and check \[Allow\] of \[Write\] in the \[Permissions\] field  
   7. Click \[OK\] twice to close the properties

20.  Add the write access permission to the folder specified by upload_tmp_dir of php.ini, so that uploaded files can be kept there for a while
   1. Right-click that folder and select \[Properties\]
   > C:\Temp in the example
   2. Open the \[Security\] tab and click \[Edit\]
   3. In \[Permissions for Temp\], click the \[Add\] button to show \[Select Users or Groups\]
   4. Enter IIS_IUSRS in the \[Enter the object names to select\] field and click \[Check Names\]
   5. When the display changes to (computer name)\IIS_IUSRS, click \[OK\]  
       ![Adding the user](img/iis/iis_s20_1.png)
   6. You return to \[Permissions for Temp\], so click IIS_IUSRS in the \[Group or user names\] field and check \[Allow\] of \[Write\] in the \[Permissions\] field  
   7. Click \[OK\] twice to close the properties

   > For the initial settings after installation, see [Initial setting screen](/first_setting?id=initial-setting-screen)

   
## Correspondence when upgrading PHP version
When you change the PHP version, upgrade by the following steps.  
Note: Exment cannot be accessed during the upgrade work.  
Note: the example below is the steps for updating from PHP 8.2 to PHP 8.3.  
Note: the way to upgrade may differ depending on the environment, the time of installation, the version and the way of installation.  

- First, stop IIS.

- Back up the PHP run folder you use now. Any way you like is fine, such as renaming the folder or copying it to another place.

- Download the new PHP.  

   1. Open https://windows.php.net/downloads/releases/ (the list of the ZIP files of PHP for Windows)
   2. Download the ZIP file `php-8.3.xx-nts-Win32-vs16-x64.zip` (Non Thread Safe; "xx" is the newest number in the list). Do not choose PHP 8.5 or later: Exment 7.3 cannot be installed on it  
      > If you use a 32-bit version of Windows in a Windows 10 environment, download `php-8.3.xx-nts-Win32-vs16-x86.zip`
   3. Extract the contents of the ZIP file to the same path as the previous PHP.  
   Note: this assumes that the PATH is set in the environment variables.  

- Copy the php.ini file from the PHP folder of the previous version that you backed up to the PHP folder of the new version.

- If necessary, edit the php.ini file.
   1. If the GD library in the "Dynamic Extension" section is commented out, enable it. Change
        ```
        ;extension=gd
        ```
        to
        ```
        extension=gd
        ```
        (remove the ; at the beginning of the line to uncomment it)

   Note: depending on the original PHP version, it may be extension=gd2. Change it to extension=gd.  

- Start IIS.  

- Check with the Command Prompt or the like that the PHP version is 8.3.X.

~~~
php -v
~~~
