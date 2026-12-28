# Easy install (rental server)
How to put Exment on a rental server (Xserver, Sakura Internet and others) by **uploading one file and opening it in the browser**. No SSH and no composer.  
It is for people who rent a server and want to install Exment on it themselves.

To install it yourself with SSH, see [Rental server](/install_rental).

## What you need
- PHP 8.2 or later (chosen in the control panel of the server)
    - From v7.3.3, the server check shows a ⚠ (the install goes on) when the security support of the PHP ends within 120 days or has ended. The security support of PHP 8.2 ends on 2026-12-31: choose 8.3 or later if the server has it.
- An **empty** database: MySQL 8.0 or later, or MariaDB 10.11 or later
- FTP, or the file manager of the server (to upload and open files)
- About 400 MB of free space

## Steps
<div><svg class="flow-tall" viewBox="0 0 360 666" role="img" aria-label="Easy install on a rental server"><rect width="360" height="666" rx="12" fill="#ffffff"/><rect x="14" y="14" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="34" r="13" fill="#1d5fd6"/><text x="36" y="39" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">1</text><text x="58" y="39" font-size="16" fill="#0f2150" font-weight="700">Prepare</text><text x="58" y="61" font-size="14" fill="#0f172a">PHP 8.2 or higher</text><text x="58" y="82" font-size="14" fill="#0f172a">An empty database</text><path d="M180 97V105" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 103h14l-7 9z" fill="#0f2150"/><rect x="14" y="114" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="134" r="13" fill="#1d5fd6"/><text x="36" y="139" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">2</text><text x="58" y="139" font-size="16" fill="#0f2150" font-weight="700">Upload the file</text><text x="58" y="161" font-size="14" fill="#0f172a">One file, exment-installer.php,</text><text x="58" y="182" font-size="14" fill="#0f172a">to the public folder</text><path d="M180 197V205" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 203h14l-7 9z" fill="#0f2150"/><rect x="14" y="214" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="234" r="13" fill="#1d5fd6"/><text x="36" y="239" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">3</text><text x="58" y="239" font-size="16" fill="#0f2150" font-weight="700">Open it and enter the key</text><text x="58" y="261" font-size="14" fill="#0f172a">The key is in the same folder, in</text><text x="58" y="282" font-size="14" fill="#0f172a">exment-installer-key.php</text><path d="M180 297V305" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 303h14l-7 9z" fill="#0f2150"/><rect x="14" y="314" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="334" r="13" fill="#1d5fd6"/><text x="36" y="339" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">4</text><text x="58" y="339" font-size="16" fill="#0f2150" font-weight="700">Check of the server</text><text x="58" y="361" font-size="14" fill="#0f172a">Fix a ✗ before you go on</text><text x="58" y="382" font-size="14" fill="#0f172a">You can go on with a ⚠</text><path d="M180 397V405" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 403h14l-7 9z" fill="#0f2150"/><rect x="14" y="414" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="434" r="13" fill="#1d5fd6"/><text x="36" y="439" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">5</text><text x="58" y="439" font-size="16" fill="#0f2150" font-weight="700">Download Exment</text><text x="58" y="461" font-size="14" fill="#0f172a">It takes a few minutes. If it stops,</text><text x="58" y="482" font-size="14" fill="#0f172a">open the page again and continue</text><path d="M180 497V505" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 503h14l-7 9z" fill="#0f2150"/><rect x="14" y="514" width="332" height="59" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="534" r="13" fill="#1d5fd6"/><text x="36" y="539" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">6</text><text x="58" y="539" font-size="16" fill="#0f2150" font-weight="700">Check the database</text><text x="58" y="561" font-size="14" fill="#0f172a">Press the button to check it</text><path d="M180 576V584" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 582h14l-7 9z" fill="#0f2150"/><rect x="14" y="593" width="332" height="59" rx="10" fill="#eef4ff" stroke="#127f8e" stroke-width="1.5"/><circle cx="36" cy="613" r="13" fill="#127f8e"/><text x="36" y="618" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">7</text><text x="58" y="618" font-size="16" fill="#0f2150" font-weight="700">To the install screen of Exment</text><text x="58" y="640" font-size="14" fill="#0f172a">It starts with the language</text></svg></div>

1. Download [exment-installer.zip](https://exment.net/downloads/installer/exment-installer.zip), unpack it, and take out `exment-installer.php`.
    The SHA-256 of the zip is shown in [exment-installer.zip.sha256](https://exment.net/downloads/installer/exment-installer.zip.sha256) (now `9954da9ff53685451ac2b9376063fd92fc6b5559bc9e010048ddde72b884e5f1`).
2. Upload `exment-installer.php` into the folder Exment should be in.
    - At the top of the domain: `public_html` (`www` on Sakura)
    - In a folder: `public_html/exment` and so on. Use an **empty folder**.
3. Open it in the browser (for example `https://example.com/exment-installer.php`).
4. **Enter the key.** The installer makes `exment-installer-key.php` in the same folder. Open that file by FTP or with the file manager and enter what follows `KEY:`.  
   This file shows nothing in a browser: only who can see the files (the owner of the server) can go on.
5. Look at the **server check**. For a ✗, change what it says and press "Check again" (the PHP version, memory_limit and so on). A ⚠ does not stop the install.
6. Press "Download". The installer downloads Exment from exment.net, checks its content (sha256), unpacks and places it. It takes a few minutes. If it stops, open the page again and press "Continue": it goes on where it stopped.
7. **Database**: make the database as the page says and press "Test the connection". The values are not kept.
8. Press "Go to the installer of Exment". The installer deletes itself (and its key and work files) and opens the installer of Exment. Then follow [Installation steps](/quickstart_easy).

## Where it puts Exment
- Exment itself goes into a folder **not published on the web** (for example `exment` next to `public_html`; for `public_html/t721`, `exment_t721`).
- Only the content of Exment's `public` goes into the published folder.
- On a server that allows writing only in the published folder, Exment goes into `exment-app` inside it, closed to the web by `.htaccess`.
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
- **Too many wrong keys**: wait about 10 minutes and enter it again.
- **To start again**: press "Start again" at the bottom of the page (the Exment files placed are deleted too).
- For other errors, see [Errors at install](/install_error).

## Next
- [Installation procedure (easy installation)](/quickstart_easy): the screens that come after the installer
- [Initial setting](/first_setting)
