# Environment construction with XAMPP (Mac)
How to build an environment that runs Exment on a Mac with XAMPP.  
XAMPP is software that installs PHP, Apache and MySQL together. We recommend it when you build a development environment from the beginning.

## Important point
- **Please use an XAMPP installation only for development and verification. We recommend that you do not use it as a production environment.** 

## Installation procedure
Go in this order.

1. Install XAMPP and start Apache and MySQL
2. Make the mysql command usable (environment variables)
3. Create a database
4. Make a URL for Exment (subdomain settings)
5. Install Exment

<figure class="dg" data-dg="xm_flow" role="group" aria-label="Steps to build the environment with XAMPP">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-download"></i><div class="dg-t"><b>Install XAMPP</b><small>Start Apache and MySQL</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>Set up the mysql command</b><small>Add it to ~/.zprofile</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-data"></i><div class="dg-t"><b>Create the database</b><small>On the phpMyAdmin screen</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h main"><i class="dg-n corner">4</i><i class="dg-i i-link"></i><div class="dg-t"><b>Set the URL for Exment</b><small>Subdomain settings</small><small>Opens at http://exment.localapp</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">5</i><i class="dg-i i-box"></i><div class="dg-t"><b>Install Exment</b><small>The database type is MariaDB</small></div></div>
</div>
<figcaption>XAMPP is for trying Exment on a Mac. Do not use it in production</figcaption>
</figure>

### XAMPP installation procedure
1. Download XAMPP from the following site.  
[XAMPP Download](https://www.apachefriends.org/jp/download.html)  

2. From "XAMPP for OS X", select a version with "PHP8.3" or "PHP8.4" and download it. **Do not choose "PHP8.5" or later: Exment 7.3 cannot be installed on it** (it runs on PHP 8.2 to 8.4).  

![XAMPP installation screen](img/xampp_mac/xampp_mac1.png)

3. Proceed with the installation of XAMPP.  
![XAMPP installation screen](img/xampp_mac/xampp_mac2.png)

4. On the screen for selecting the XAMPP components, check both and press Next.  
![XAMPP installation screen](img/xampp_mac/xampp_mac3.png)

5. Follow the screens and press Next to finish the installation.

6. After the installation, there is an app called manager-osx in XAMPP (Other) of LaunchPad. You can start XAMPP from there.  
![XAMPP installation screen](img/xampp_mac/xampp_mac4.png)

7. After starting XAMPP, click Manage Servers.  
![XAMPP installation screen](img/xampp_mac/xampp_mac5.png)

8. Click the Start button of MySQL and of Apache, so that Status becomes Running.  
![XAMPP installation screen](img/xampp_mac/xampp_mac6.png)


#### 【Important point】
- After you restart the OS, you need to start the XAMPP control panel again and start Apache again.  
![XAMPP installation screen](img/xampp_mac/xampp_mac8.png)

### Add environment variable
To run mysql from the terminal, add the Path to the setting file of the terminal.  
On macOS Catalina (10.15) and later, the default shell is zsh, so the setting file is ~/.zprofile. If you use bash, add the same line to ~/.bash_profile.

1. Open ~/.zprofile with the following command.

~~~
vi ~/.zprofile
~~~

2. On the screen that opens, press i on the keyboard to enter the input mode (INSERT is shown at the lower left). Then enter the Path as follows.

~~~
export PATH="/Applications/XAMPP/xamppfiles/bin:$PATH"
~~~
![XAMPP installation screen](img/xampp_mac/mysql_mac1.png)

3. To save and close, press Esc on the keyboard, then type :wq.  
![XAMPP installation screen](img/xampp_mac/mysql_mac2.png)

4. Finally, load ~/.zprofile with the following command, so that the Path takes effect.

~~~
source ~/.zprofile
~~~

#### Create database
1. After starting the XAMPP control panel, open the following URL in a web browser to access phpMyadmin.

http://localhost/phpmyadmin/index.php  


2. Click "New" in the left menu.  
![MySQL environment variables](img/xampp_mac/phpmyadmin1.png)

3. In the "Create database" row, enter any database name in alphanumeric characters and click "Create".  
![MySQL environment variables](img/xampp_mac/phpmyadmin2.png)

The database is now created.

### Subdomain settings
With the usual settings, you can use Exment by putting the Exment project files in the "/Applications/XAMPP/htdocs" folder.  
But as it is, there is a big problem: for example, opening the URL [http://localhost/exment/.env](http://localhost/exment/.env) shows the setting file, which contains the database information, on the screen.  
So we strongly recommend the settings that prevent this problem. Set them with the steps below.

<figure class="dg" data-dg="xm_folder" role="group" aria-label="Where to put the Exment folder">
<div class="dg-row">
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-check"></i>Good</div>
<div class="dg-node c-green main"><i class="dg-i i-folder"></i><div class="dg-t"><b>/Applications/XAMPP/<wbr>local/exment</b><small>Only the public folder inside it is published</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-lock"></i><div class="dg-t"><b>The settings file cannot be seen in the browser</b><small>Opens at http://exment.localapp</small></div></div>
</div>
<div class="dg-group c-red"><div class="dg-title"><i class="dg-i i-warn"></i>Avoid</div>
<div class="dg-node c-red"><i class="dg-i i-folder"></i><div class="dg-t"><b>/Applications/XAMPP/<wbr>htdocs/exment</b><small>Everything in the folder is published</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-red"><i class="dg-i i-warn"></i><div class="dg-t"><b>The settings file can be seen in the browser</b><small>It holds the database information (.env)</small></div></div>
</div>
</div>
<figcaption>Put Exment outside htdocs, and publish only the public folder</figcaption>
</figure>

1. Create the folder "local" in the folder "/Applications/XAMPP".  
![XAMPP installation screen](img/xampp_mac/xampp_mac9.png)

2. Open "/Applications/XAMPP/xamppfiles/etc/extra/httpd-xampp.conf".

3. Add the following to the end of the file. **※DocumentRoot must have "/public" at the end**  

~~~
<VirtualHost *:80>
    DocumentRoot "/Applications/XAMPP/xamppfiles/htdocs"
    ServerName localhost
</VirtualHost>

<VirtualHost *:80>
  DocumentRoot "/Applications/XAMPP/local/exment/public"
  ServerName exment.localapp
</VirtualHost>

<Directory "/Applications/XAMPP/local/exment/public">
  AllowOverride All
  Require all granted
</Directory>  
~~~

4. Open "/Applications/XAMPP/xamppfiles/etc/httpd.conf" and search the text for the following lines.

~~~
User daemon
Group daemon
</IfModule>
~~~

Change these lines as follows.

~~~
User (your Mac login user name)
Group daemon
</IfModule>
~~~


5. Edit "/etc/hosts".  
Enter the following command in the terminal.  
※You are asked for a password. Enter the password of the login user.

~~~
sudo vi /etc/hosts
~~~

Add the following items to the hosts file.

~~~
127.0.0.1       localhost
127.0.0.1       exment.localapp
~~~

6. Restart Apache in the XAMPP control panel.  
![XAMPP installation screen](img/xampp_mac/xampp_mac8.png)

### Exment installation
Install Exment by following the Exment [installation steps](/quickstart).  
Exment is normally installed in the "/Applications/XAMPP/local" folder.  
Here, we assume that it was installed in the "/Applications/XAMPP/local/exment" folder.  

- During the installation, there is a screen for entering the database settings. Enter them as follows.
    - Database Type: MariaDB
    - Host Name: 127.0.0.1
    - Port: 3306
    - Database: (the database name created above)
    - User Name: root
    - Password: (blank)

