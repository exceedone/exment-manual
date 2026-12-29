# Installation procedure (easy installation)
These are the steps to install Exment by putting the zip file in place and following the guidance on the screen.  
This page is for the infrastructure staff who have prepared a web server and a database.

There are three steps.

1. Prepare a server
2. Download the zip file and extract it on the server
3. Open Exment in the browser and install it by following the guidance on the screen

> Note: for the manual installation, or to install a certain version, see [Manual installation](/quickstart_manual).  
> Note: to install on a rental server by uploading one file, without SSH, see [Easy install (rental server)](/install_rental_easy).

## Important points
- If you get an error during the installation, see [Troubleshooting](/troubleshooting).
- <span class="red bold">Note: we do not accept individual inquiries about the installation steps or about building a server. If you need individual help, please use the paid support.</span>

## Server construction
If you have not prepared a web server and a database server yet, prepare them first.  
See [Server settings](/server) for the steps.  
Make an **empty** database for Exment beforehand ([Create database](/server#create-database)).

## Exment app settings
When the server is ready, put the Exment application in place.

### zip Download / Extract
<script>
        // Runs when the page is opened
        window.addEventListener('load', (event) => {
        var link = document.getElementById('link');
        // Get the value of the href attribute of the a element
        var oldHref = link.getAttribute('href');
        // Set the current time (yyyyMMddHHmmss)
        function formatDate (date, format) {
        format = format.replace(/yyyy/g, date.getFullYear());
        format = format.replace(/MM/g, ('0' + (date.getMonth() + 1)).slice(-2));
        format = format.replace(/dd/g, ('0' + date.getDate()).slice(-2));
        format = format.replace(/HH/g, ('0' + date.getHours()).slice(-2));
        format = format.replace(/mm/g, ('0' + date.getMinutes()).slice(-2));
        format = format.replace(/ss/g, ('0' + date.getSeconds()).slice(-2));
        return format;
        };
        var date = new Date
        // Replace oldHref with the new value
        var newHref = oldHref.replace(oldHref, 'https://exment.net/downloads/en/exment.zip?ver='+ formatDate(date,'yyyyMMddHHmmss'));
        // Set the replaced value to the href attribute of the a element
        link.setAttribute('href', newHref);
      });
</script>

1. Download the zip file from the following link.  
<a id="link" href="https://exment.net/downloads/en/exment.zip" target="_blank">[Exment zip file (latest)]</a>  
The number and the release date of the latest version, and the zip, SHA-256 and supported PHP of each version, are on the [download page](https://exment.net/en/download/) (you can also check there that a downloaded file is not broken).
2. Extract the zip file to a place where PHP runs.  
Example 1 (XAMPP Windows): C:\xampp\local\exment  
Example 2 (XAMPP Mac): /Applications/XAMPP/local/exment  
Example 3 (XServer): $HOME/domain.com.foobar/exment/
3. Set the public folder (document root) of the web server to the `public` folder inside the extracted folder.

- <span class="red bold">Do not put the zip file as it is right under the public folder of the server (for example on Linux: /var/www/html). The setting files, which contain the database settings, the email password and so on, become visible from outside, and this leads to a serious information leak.</span>
- If you really have to use PHP 7.4, download from the following link. This version is outside support, inquiries, GitHub issues and so on. It may also be removed without notice.  
<a href="https://exment.net/downloads/en/exment_v4_4_2.zip" target="_blank">[Exment zip file (the last version that runs on PHP 7.4: v4.4.2)]</a>
- **When you newly install 7.1, 7.0 or 6.2**, run this command once in the extracted folder before you open the installation screen. It makes a key (APP_KEY) for this site only.

    ~~~
    php artisan key:generate --force
    ~~~

    - In these versions the key is not made automatically when `APP_ENV` in `.env` is `production`, or when you install with `php artisan exment:install` and not on the screen. 7.2 and later make it automatically.
    - While you install on the screen, leave `APP_ENV` at `local` (the value in the zip). When it is `production`, the installation does not finish: the last screen comes back without an error. Change it to `production` after the installation. On a server where you cannot use commands too, the screen makes the key while it is `local`.
    - **Do not run it on a site that already has data.** No error is shown, but values saved encrypted, such as the password of the mail, can no longer be read. Always take a copy of `.env` before a key is changed ([Protecting secrets](/secrets)).

## Installation of initial data
Install Exment by following the guidance on the screen. There are four screens to fill in; the top of each shows where you are, such as "(1/4)". After you press [Execute Install], the "Installing" screen appears and shows the progress (v7.3.0 or later).

<figure class="dg" data-dg="quickstart_easy" role="group" aria-label="The screens of the installation">
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-n corner">1</i><i class="dg-i i-globe"></i><div class="dg-t"><b>Language and time zone</b><small>Choose, then [Next]</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue"><i class="dg-n corner">2</i><i class="dg-i i-data"></i><div class="dg-t"><b>Database settings</b><small>Type, host name, port, database, user name and password</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber"><i class="dg-n corner">3</i><i class="dg-i i-list"></i><div class="dg-t"><b>Check of the requirements</b><small>You cannot go on with a ✗</small><small>You can go on with a ⚠</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue main"><i class="dg-n corner">4</i><i class="dg-i i-rocket"></i><div class="dg-t"><b>Other settings, initial data</b><small>Press [Execute Install]</small><small>It takes time: please wait</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-gear"></i><div class="dg-t"><b>Initial setting</b><small>Decide the site name and the first administrator (the next page)</small></div></div>
</div>
<div class="dg-foot box">[Reset] on any screen starts again from 1, the language and time zone</div>
<figcaption>Language and time zone, Database Settings, Check System Requirements, Initial Data Installation, then the initial setting screen</figcaption>
</figure>

### Open the installation screen
Open the URL of the site with `/admin` at the end in the browser. The installation screen appears.  
Example: `https://example.com/admin`

> Note: if it does not open with `/admin`, open it without (example: `https://example.com/`). The URL after the installation is decided by "Value in front of the URLs" below.

### Language and time zone settings
Decide the language and the time zone. Change them from the initial values if needed, and press [Next]. This first screen may be shown in Japanese, as in the image: the button "次へ" is [Next].

![Install page: choosing the language and the time zone](img/quickstart/setting_windows1.png)

### Database Settings
On the "Database Settings" screen, enter the following to fit your environment.  
Note: if you do not know a value, it is written in the steps of each environment in [Server settings](/server); please check again.

| Item | What to enter |
| --- | --- |
| Database Type | MySQL, MariaDB or SQL Server. On a MariaDB server (Xserver and so on), choose "MariaDB" |
| Host Name | The name of the database server (`127.0.0.1` or `localhost` when it is the same server) |
| Port | Usually `3306` for MySQL and MariaDB, `1433` for SQL Server |
| Database | The name of the database you made for Exment |
| User Name, Password | A user who can use that database |

![Install page: database settings](img/quickstart/setting_windows2.png)

### Check System Requirements
This screen checks the server settings needed to run Exment.  
It looks at the setting values of the web server and so on, and shows a warning or an error when there is a setting we do not recommend or a setting with a problem.

- If there is an error (✗), you cannot go on to the next screen. Fix it and check again.
- A warning (⚠) does not stop you.
- The results of the [security check](/security_check) are on the same screen too (only to look at; they do not stop the installation).
- For a detailed explanation of this screen, see [Check system requirements](/server#check-system-requirements).

![Install page: check of the system requirements](img/quickstart/setting_windows4.png)

### Execute Install
This is the "Initial Data Installation" screen.

1. If needed, decide these two:
    - **Value in front of the URLs**: when empty, the URL of the site is the URL of Exment. With "admin" it is "(site URL)/admin" (the default of older versions). Letters, digits, "-" and "_" only. You can change it later with `ADMIN_ROUTE_PREFIX` in `.env` ([Change or remove "admin" in the URL](/additional_prefix)).
    - **Install as Debug Mode**: shows the details of errors on the screen. Leave it off for a production site.
2. Press [Execute Install]. It puts in the initial data, so it takes some time.

![Install page: initial data installation](img/quickstart/setting_windows3.png)

> **Optional: password hashing cost**  
> Passwords are hashed with bcrypt, and the default of the cost (rounds) is 12. To change it, add `BCRYPT_ROUNDS` to ".env". See [Manual installation](/quickstart_manual) for an example.

### Installing screen
When you press [Execute Install], the "Installing" screen appears. The installation goes on in several parts, and the screen shows the progress in this order: "Preparing the files" → "Creating the tables" → "Adding the initial data" → "Finishing". When it is done, the next screen appears by itself.

- If you close the screen or it stops answering, open the URL of the site with `/admin` at the end (or with the "Value in front of the URLs", if you entered another one) again in **the same browser**: the installation usually goes on from where it stopped. If you open it in another browser, "An install started in another browser is going on." is shown.
- If "The install stopped." is shown, fix the reason, then press [Run again]. The details are written to `storage/logs/laravel.log` on the server. If it stopped while creating the tables, you may have to delete the tables created half way by hand.

### Setting completed
When the installation is finished, the initial setting screen appears. Go on to the [Initial setting](/first_setting).

## Other additional settings
With the work so far, you can start using Exment. However, some features need additional settings.  
Check the following page.

- [Additional settings](/quickstart_more)

## Common problems
| Problem | Where to look |
| --- | --- |
| "The database you are using is MariaDB, but you have selected MySQL" | Choose "MariaDB" as the Database Type |
| "Could not connect to the database" | The host name, port, user name and password, and whether the user has rights to the database |
| "Failed to write the setting file" | The write permission of `.env` and the folders ([File permission settings](/server#file-permission-settings)) |
| After [Execute Install], the page showed 504 or a similar error | The installation may still be running on the server. Wait a few minutes and open the URL of the site with `/admin` at the end (or with the "Value in front of the URLs", if you entered another one) again. The reason is also in `storage/logs/laravel.log` |
| Other errors | [Errors during the installation](/install_error) / [Troubleshooting](/troubleshooting) |

## Next
- [Initial setting](/first_setting)
- [←Back to the installation overview](/quickstart)
