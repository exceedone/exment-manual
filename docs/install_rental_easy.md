# Easy install (rental server)
> [!WARNING] Important
> **If you installed Exment with the easy installer from November 28, 2026 to December 30, 2026**  
> Depending on the settings of the server, Exment may be in a folder that is open to the web. See [Check where Exment is, and move it](/installer_place). The check takes a few minutes. The present exment-installer.php (1.0.1 or later) has this fixed.

How to put Exment on a rental server (Xserver, Sakura Internet and others) by **uploading one file and opening it in the browser**. No SSH and no composer.  
It is for people who rent a server and want to install Exment on it themselves.

To install it yourself with SSH, see [Rental server](/install_rental).

<!-- mv:server_rental_easy -->
**Watch the video (71 seconds)**  
See the flow: from placing one file to opening the installer of Exment.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/server_rental_easy_en.webp" width="1280" height="720" aria-label="Easy install (rental server)" style="max-width:100%;height:auto"><source src="/media/howto/server_rental_easy_en.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="en" label="English" src="/docs/media/howto/server_rental_easy_en.vtt?v=b1"></video>

<small>Voice: Kokoro (synthetic voice). Data and names on the screens are fictional.</small>
<!-- /mv:server_rental_easy -->

## What you need
- PHP 8.2 to 8.4 (chosen in the control panel of the server)
    - From v7.3.3, the server check shows a ⚠ (the install goes on) when the security support of the PHP ends within 120 days or has ended. The security support of PHP 8.2 ended on 2026-12-31: choose 8.3 or later if the server has it.
- An **empty** database: MySQL 8.0 or later, or MariaDB 10.11 or later (how to make one: [Notes for each server](/install_rental_easy?id=notes-for-each-server) below)
- FTP, or the file manager of the server (to upload and open files)
- About 400 MB of free space

## Steps
<div><figure class="dg" data-dg="install_rental_easy" role="group" aria-label="Easy install on a rental server">
<div class="dg-row">
<div class="dg-node c-gray"><i class="dg-n corner">1</i><i class="dg-i i-server"></i><div class="dg-t"><b>Prepare</b><small>PHP 8.2 to 8.4</small><small>An empty database</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue"><i class="dg-n corner">2</i><i class="dg-i i-upload"></i><div class="dg-t"><b>Upload the file</b><small>One file, exment-installer.php, to the public folder</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber"><i class="dg-n corner">3</i><i class="dg-i i-key"></i><div class="dg-t"><b>Open it and enter the key</b><small>The key is in the same folder, in exment-installer-key.php</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-n corner">4</i><i class="dg-i i-list"></i><div class="dg-t"><b>Check of the server</b><small>Fix a ✗ before you go on</small><small>You can go on with a ⚠</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue"><i class="dg-n corner">5</i><i class="dg-i i-download"></i><div class="dg-t"><b>Download Exment</b><small>It takes a few minutes. If it stops, open the page again and continue</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue"><i class="dg-n corner">6</i><i class="dg-i i-data"></i><div class="dg-t"><b>Check the database</b><small>Press the button to check it</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green main"><i class="dg-n corner">7</i><i class="dg-i i-window"></i><div class="dg-t"><b>To the install screen of Exment</b><small>It starts with the language</small></div></div>
</div>
</figure></div>

1. Download [exment-installer.zip](https://exment.net/downloads/installer/exment-installer.zip), unpack it, and take out `exment-installer.php`.
    The SHA-256 of the zip is shown in [exment-installer.zip.sha256](https://exment.net/downloads/installer/exment-installer.zip.sha256).
2. Upload `exment-installer.php` into the folder Exment should be in.
    - At the top of the domain: `public_html` (`www` on Sakura)
    - In a folder: `public_html/exment` and so on. Use an **empty folder**.
3. Open it in the browser (for example `https://example.com/exment-installer.php`).
4. **Enter the key.** The installer makes `exment-installer-key.php` in the same folder. Open that file by FTP or with the file manager and enter what follows `KEY:`.  
   <span class="red bold">This file shows nothing in a browser.</span> This is so that only who can see the files (the owner of the server) can go on.
5. Look at the **server check**. For a ✗, change what it says and press "Check again" (the PHP version, memory_limit and so on). A ⚠ does not stop the install.
6. Press "Download". The installer downloads Exment from exment.net, checks its content (sha256), unpacks and places it. It takes a few minutes. If it stops, open the page again and press "Continue": it goes on where it stopped.
7. **Database**: make the database as the page says and press "Test the connection". The values are not kept.
8. Press "Go to the installer of Exment". The installer deletes itself (and its key and work files) and opens the installer of Exment. Then follow [Installation steps](/quickstart_easy).  
    <span class="red bold">On Xserver, choose "MariaDB" as the database.</span>

## Where it puts Exment
- Exment itself goes into a folder **not published on the web** (for example `exment` next to `public_html`; for `public_html/t721`, `exment_t721`).
- Only the content of Exment's `public` goes into the published folder.
- On a server that does not allow writing outside the published folder, Exment cannot be put in a safe place: the installer stops and says why.
- The `.env` gets a key of its own (APP_KEY), `APP_ENV=production` and `APP_DEBUG=false`.

## Notes for each server
### Xserver
- PHP version: server panel → "PHP Ver.切替"
- Database: in server panel → "MySQL設定", make a database and a user, and give the user access to the database. The host is the name shown in "MySQL設定".
- <span class="red bold">On the installer of Exment, choose "MariaDB" as the database.</span> The databases of Xserver are MariaDB; with "MySQL" it stops with "Your database is MariaDB, but MySQL is selected...".

### Sakura Internet
- PHP version: control panel → script settings
- Database: control panel → databases → add (character set utf8mb4). The user is your account name; the host is the `mysqlNNN.db.sakura.ne.jp` shown in the list.

## What the installer never does
- It never writes over an Exment or another site (it stops when the folder has files or Exment is already there). To update, see [Update](/update).
- It does not use a database with tables (the connection test refuses it).
- It takes files only from exment.net. A file whose content (sha256) is not the release is deleted, never used.
- It never keeps or shows the password of the database.
- Nothing of it stays at the end (if it cannot delete itself, delete it by FTP as the page says).

## When it does not work
- **"This release needs PHP 8.x or later"**: raise the PHP version in the control panel, open the page again and press "Continue".
- **The server check shows a ⚠**: you can install Exment as it is, but it is safer to take care of it as follows.

    | Line with the ⚠ | If you leave it | What to do |
    |---|---|---|
    | PHP security support | Security fixes for PHP are no longer provided | Choose a newer PHP version in the control panel of the server |
    | Recommended extensions | Some features (languages, calculations, encryption and so on) cannot be used | Turn them on in the control panel of the server |
    | Memory (memory_limit) | Work on large data may stop halfway | Set it to 256M or more (512M is recommended) |

- **Too many wrong keys**: wait about 10 minutes and enter it again.
- **To start again**: press "Start again" at the bottom of the page (the Exment files placed are deleted too).
- For other errors, see [Errors at install](/install_error).

## Next
- [Installation procedure (easy installation)](/quickstart_easy): the screens that come after the installer
- [Initial setting](/first_setting)
