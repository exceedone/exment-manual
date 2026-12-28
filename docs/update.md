# Update
How to bring Exment to a newer version. This page is for the infrastructure staff who work on the server.  
See the [release notes](/release_note) for what changed in each version.  
The one command to remember is `php artisan exment:update`. For what to run on each version, see [Updating Exment](/update_vs_upgrade).

## The steps
1. **Check your current version**
2. **Take a backup**
3. **Update** (the steps depend on your current version)
4. **Check after the update** (including the new versions of the bundled official plugins)

<svg class="flow has-tall" viewBox="0 0 760 244" role="img" aria-label="The steps of an update"><title>Check your current version, take a backup, update, and check after the update. The steps depend on your current version: see the table in Which steps to use</title><defs><marker id="up1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"></path></marker></defs><rect class="box" x="10" y="34" width="170" height="96" rx="8"></rect><circle cx="95" cy="34" r="15" style="fill:var(--vp-c-brand-1)"></circle><text x="95" y="35" style="fill:var(--vp-c-bg);font-weight:700">1</text><text x="95" y="72" style="font-size:14px">Check the version</text><text class="sub" x="95" y="97">System Setting</text><path class="line" marker-end="url(#up1)" d="M180 82H198"></path><rect class="box" x="200" y="34" width="170" height="96" rx="8"></rect><circle cx="285" cy="34" r="15" style="fill:var(--vp-c-brand-1)"></circle><text x="285" y="35" style="fill:var(--vp-c-bg);font-weight:700">2</text><text x="285" y="72" style="font-size:14px">Take a backup</text><text class="sub" x="285" y="97">Download the zip</text><path class="line" marker-end="url(#up1)" d="M370 82H388"></path><rect class="box main" x="390" y="34" width="170" height="96" rx="8"></rect><circle cx="475" cy="34" r="15" style="fill:var(--vp-c-brand-1)"></circle><text x="475" y="35" style="fill:var(--vp-c-bg);font-weight:700">3</text><text x="475" y="72" style="font-size:14px">Update</text><text class="sub" x="475" y="97">Choose the steps</text><path class="line" marker-end="url(#up1)" d="M560 82H578"></path><rect class="box" x="580" y="34" width="170" height="96" rx="8"></rect><circle cx="665" cy="34" r="15" style="fill:var(--vp-c-brand-1)"></circle><text x="665" y="35" style="fill:var(--vp-c-bg);font-weight:700">4</text><text x="665" y="72" style="font-size:14px">Check</text><text class="sub" x="665" y="97">After the update</text><path class="line" marker-end="url(#up1)" d="M475 130V166"></path><rect class="box group" x="260" y="168" width="430" height="62" rx="8"></rect><text x="475" y="189" style="font-size:14px">The steps depend on your current version</text><text class="sub" x="475" y="212">See the table in &quot;Which steps to use&quot;</text></svg><svg class="flow-tall" viewBox="0 0 360 420" role="img" aria-label="The steps of an update"><rect width="360" height="420" rx="12" fill="#ffffff"/><rect x="14" y="14" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="34" r="13" fill="#1d5fd6"/><text x="36" y="39" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">1</text><text x="58" y="39" font-size="16" fill="#0f2150" font-weight="700">Check your current version</text><text x="58" y="61" font-size="14" fill="#0f172a">"System version information"</text><text x="58" y="82" font-size="14" fill="#0f172a">in "System Setting"</text><path d="M180 97V109" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 107h14l-7 9z" fill="#0f2150"/><rect x="14" y="118" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="138" r="13" fill="#1d5fd6"/><text x="36" y="143" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">2</text><text x="58" y="143" font-size="16" fill="#0f2150" font-weight="700">Take a backup</text><text x="58" y="165" font-size="14" fill="#0f172a">Download the zip and see that the</text><text x="58" y="186" font-size="14" fill="#0f172a">.sql files in it are not 0 bytes</text><path d="M180 201V213" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 211h14l-7 9z" fill="#0f2150"/><rect x="14" y="222" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="242" r="13" fill="#1d5fd6"/><text x="36" y="247" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">3</text><text x="58" y="247" font-size="16" fill="#0f2150" font-weight="700">Update</text><text x="58" y="269" font-size="14" fill="#0f172a">The steps depend on your version</text><text x="58" y="290" font-size="14" fill="#0f172a">(choose in the table of the page)</text><path d="M180 305V317" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 315h14l-7 9z" fill="#0f2150"/><rect x="14" y="326" width="332" height="80" rx="10" fill="#eef4ff" stroke="#127f8e" stroke-width="1.5"/><circle cx="36" cy="346" r="13" fill="#127f8e"/><text x="36" y="351" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">4</text><text x="58" y="351" font-size="16" fill="#0f2150" font-weight="700">Check after the update</text><text x="58" y="373" font-size="14" fill="#0f172a">Is "Current version" the new one?</text><text x="58" y="394" font-size="14" fill="#0f172a">Do the screens open?</text></svg>

## 1. Check your current version
- On the screen: "System version information" at the bottom of [Basic Setting] in "System Setting" → "Current version"
- In a file: the `version` of `exceedone/exment` in `composer.lock`

## 2. Take a backup
Take a backup of the data before the update. See [Backup](/backup) for details.

- Log in to Exment as an administrator and open "Settings: System" → "Backup" in the left menu (on sites used since older versions, "Admin Setting" → "Backup").
- Press the [Backup] button at the top right. A backup of the data and the attached files is made.
- Click the backup file and download it.
- Open the downloaded zip and look at the sizes of the files that end with `.sql`. If one of them is 0 bytes, the backup is not complete: make a new one before you update. For details, see [Check that a backup has the database](/backup?id=check_backup_db).
- Note the number of records of your main tables, to compare them after the update.
- Copy `composer.json` and `composer.lock` too, to a place outside the folder of Exment. You need them to [go back to the version before the update](/update?id=go-back).

Note: the update batch below takes a backup by itself.

Note: if you take a dump of a MySQL server with `mysqldump` yourself, first read [When you use mysqldump yourself](/backup?id=mysqldump-mysql).

## 3. Update
### Which steps to use
It depends on your current version and the version you want.

Find the row of your current version in the table first.

| Current version | Update to | What to do |
|---|---|---|
| **7.3.11 or later** | Within 7.3 | [The usual update](/update?id=The-usual-update) |
| **7.3.10 or earlier 7.3** | Within 7.3 | Once, the first time: [Fix composer.json](/update_vs_upgrade?id=fix-composer-json). After that, [the usual update](/update?id=The-usual-update) |
| **7.2.15 or later** | Within 7.2 | [The usual update](/update?id=The-usual-update) |
| **7.2.14 or earlier 7.2** | Within 7.2 | Once, the first time: [Fix composer.json](/update_vs_upgrade?id=fix-composer-json). After that, [the usual update](/update?id=The-usual-update) |
| **7.2.x** | 7.3 | <span class="red bold">[Update to v7.3](/update/v7_3_0)</span> |
| **7.0.x, 7.1.x** | 7.0.10, 7.1.7 | The four lines in "B. By commands" below, the commands of v7.0.10 or v7.1.7 in the [release notes](/release_note), or "D. Replacing the files with the zip" below |
| **7.0.x, 7.1.x** | 7.2 | [The usual update](/update?id=The-usual-update). To reach 7.3, update to 7.2 first, then follow the "7.2.x" row above |
| **6.2.x** | 6.2.24 | The commands of v6.2.24 in the [release notes](/release_note), or "D. Replacing the files with the zip" below |
| **6.x or lower** | 7 | First the steps in [Updating from an old version](/update?id=Updating-from-an-old-version) |

**Points to note**

- **Sites that sign in with SAML**: do not run "Fix composer.json". Read [the caution on that page](/update_vs_upgrade?id=fix-composer-json) first.
- **Sites on 7.3.10 / 7.2.14 or earlier**: with the usual steps the site may stay on the previous version without any error, or `composer update` may stop on Composer 2.9 or later.
- **7.2.x to 7.3**: depending on composer.json, `composer update` alone may stay on 7.2.
- **Within 7.0 or 7.1**: a plain `composer update` is not used.
- From v7.0.x to v7.1.0 or higher, <span class="red bold">the screen design becomes "Modern".</span> To go back to the previous look, select "Classic" in the [Screen design](/system_setting?id=screen-design) of the system setting.

### The usual update
There are four ways. All of them do the same things (backup → get the new program → update the database).

| Way | For whom |
|---|---|
| **A. The update batch (recommended)** | You want to run one file on the server |
| **B. By commands** | You want to run each step yourself |
| **C. The auto update** | You want new versions installed every day by themselves ([auto update](/update_auto)) |
| **D. Replacing the files with the zip** | Commands of composer cannot be used (sites installed from the zip) |

#### A. The update batch (recommended)
> <span class="red bold">Sites on Exment 6.2, 7.0 and 7.1</span>: use an update batch whose line 2 says `v1.4.1` or later. If you have already updated with an older batch, run `php artisan exment:update` once more (answer yes if it asks for a confirmation), and check that `php artisan migrate:status` shows no Pending.

**(1) Download the batch (the first time only)**

Put it in the folder where Exment is installed (the root directory of the project).

| Server | What to do |
|---|---|
| Windows | Download [ExmentUpdateWindows.bat](https://exment.net/downloads/cmd/ExmentUpdateWindows.bat) and put it in the folder |
| Linux | The commands below (`ExmentUpdateLinux.sh`) |
| Xserver | The commands below (`ExmentUpdateLinuxXserver.sh`) |
| Sakura Internet | The commands below (`ExmentUpdateLinuxSakura.sh`) |
| Mac | Download [ExmentUpdateLinux.sh](https://exment.net/downloads/cmd/ExmentUpdateLinux.sh), put it in the folder and run `chmod 775 ExmentUpdateLinux.sh` |

On Linux, Xserver and Sakura Internet, run these commands in the folder (only the two lines of your server).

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

Note: if your batch was downloaded before April 13, 2021, replace it with the new one.  
Note: <span class="red bold">if you run a batch downloaded before December 14, 2026 automatically with cron or Task Scheduler, it may have stopped just before the database update.</span> Replace it with the new one (line 2 says `v1.4.0` or later; `v1.4.1` or later for sites on Exment 6.2, 7.0 and 7.1) and run it once yourself ([If you update automatically](/update_auto_force)).

**(2) Run the batch**

Run it in the folder.

~~~
# Linux / Mac
sh ExmentUpdateLinux.sh

# Xserver
sh ExmentUpdateLinuxXserver.sh

# Sakura Internet
sh ExmentUpdateLinuxSakura.sh

# Windows
ExmentUpdateWindows.bat
~~~

The batch does these in order.

- Backs up the data
- Gets the new program and puts it in place
- Updates the database

**The check of the backup (batches whose line 2 says `v1.4.2` or later):** before the update, the batch looks into the backup it has just made. When the files of the database are empty or cut off, or tables that are needed are missing, it stops before anything is changed. The site stays as it was. It does not read every file to the end, so it may not notice that a `.sql` file other than those of the five main tables is cut off. The points below are about these batches, too.

- On Windows, use only a file whose line 2 says `v1.4.2` or later. If you still have the file `v1.4.0`, replace it with the new one.
- When it has stopped, do not restore from that backup. Correct the reason shown on the screen (in the log, when it runs automatically), and run the batch again.
- Often the database user lacks a right: see [the rights needed and the command that grants them](/backup?id=backup-db-rights).
- If you cannot grant rights (on a hosted server, for example), back up the database in another way, such as phpMyAdmin, and update with "B. By commands" below.
- On a site that keeps its backups on S3, FTP or SFTP, the batch cannot look inside: it shows one line about this and goes on with the update. Check the backup yourself as described in [Check that a backup has the database](/backup?id=check_backup_db).
- It updates Exment 6.2, 7.0, 7.1, 7.2 and 7.3, each within its line. With another version (a development version, for example), or when the version is not known, it stops before the update.
- Two runs in the same folder at the same time are not possible (the batches for Linux, Mac, Xserver and Sakura). During a run there is a folder `exment-update.lock` in the folder of Exment; it is removed at the end. After a run that was ended by force (the server went down, for example) it stays. When it is older than 12 hours, the next run says so in one line and goes on with the update. Until then a run only says "Another run of this script is going on …". To run it at once, make sure that no run is going on, run `rm -r exment-update.lock` in the folder of Exment, and start the batch again. The batch for Windows does not run twice at the same time either; after an end by force nothing stays that you have to remove.
- When an update was cut off and Exment does not start any more, run the batch again: it shows what to do (the batches for Linux, Xserver and Sakura go back to the earlier packages, the one for Windows installs the new packages again). Do that, then run the batch once more. A site that had no `composer.lock` does not go back to the earlier version; the next run finishes the update.
- When an earlier `composer update` was cut off and the version in `composer.lock` is of another line than the Exment that is installed, the batch stops before the update and shows how to go on. Do that, then run the batch again.
- It cannot be used on a site with SQL Server: the backup of Exment does not work there, so the batch always stops before the update. Make a [backup for SQL Server](/backup_sqlserver) and update with "B. By commands" below.
- v1.4.2 has not been tried on real servers of Xserver and Sakura yet.
- When the update of the database stopped and you cannot correct the cause, see [Go back to the version before the update](/update?id=go-back).

On sites with Exment 6.2, 7.0 or 7.1, use a batch whose line 2 says `v1.4.1` or later (other versions: `v1.4.0` or later). v1.4.1 updates the database on these versions too. On 6.2, when a newer Composer (2.9 or later) stops `composer update`, it updates Exment alone (Laravel and the other packages stay as they are).

#### B. By commands
First do "2. Take a backup" above.  
Then run these commands in the folder.

~~~
cd (the root directory of the project)
composer update
php artisan exment:update
~~~

**To update and stay on 7.2, 7.1 or 7.0**, run these four lines instead of the ones above (for 7.1 write `~7.1.0`, for 7.0 `~7.0.0`). Depending on composer.json, `composer update` alone moves the site up to a newer line such as 7.3.

~~~
composer require --no-update "exceedone/exment:~7.2.0"
composer config audit.ignore PKSA-2q83-1815-s24b
composer update
php artisan exment:update
~~~

- The second line writes the list anew: numbers that you have put into config → audit → ignore yourself disappear. If you have any, write all of them in one command, separated by spaces.
- Sites that still have `aacotroneo/laravel-saml2` in composer.json: use the commands in the [release notes](/release_note) (7.1 and 7.0) or in [Updating Exment](/update_vs_upgrade) (7.2).
- On a production site (APP_ENV=production) with Exment 7.1 or 7.0, `php artisan exment:update` asks "Are you sure you want to run this command?". No is preselected: press y, see that it shows "● Yes", then Enter. With Enter alone it says "Command cancelled." and the database is not updated: run it again then. Without a terminal (cron, for example) it does not ask: it says "Command cancelled." and the database is not updated (the exit code is 0). In that case, run `php artisan migrate --force` right after it.

**Sites on 6.2** run these three lines. Do not add `-W`, and do not run a plain `composer update`.

~~~
composer require --no-update "exceedone/exment:~6.2.0"
composer update exceedone/exment exceedone/laravel-admin
php artisan exment:update
~~~

- Sites that still have `aacotroneo/laravel-saml2` in composer.json: use the steps for them in the [release notes](/release_note) of v6.2.24.
- On a production site (APP_ENV=production) with Exment 6.2, `php artisan exment:update` asks "Are you sure you want to run this command?". No is preselected: press y, see that it shows "● Yes", then Enter. With Enter alone it says "Command cancelled." and the database is not updated: run it again then. Without a terminal (cron, for example) it does not ask: it says "Command cancelled." and the database is not updated (the exit code is 0). In that case, run `php artisan migrate --force` right after it.

In all cases, check two things at the end: `php artisan migrate:status` shows nothing Pending (the version alone does not show whether the database was updated), and `composer show exceedone/exment` shows the version. If it is not the newest one of your line, see the [release notes](/release_note) of that version.

- Right after a release, the newest version may not be found yet. Wait 10 to 20 minutes and run the commands again.
- (Sites on 7.0 to 7.3) If `composer update` stops with "security advisories", look at config → audit → ignore in composer.json. If there is nothing, run `composer config audit.ignore PKSA-2q83-1815-s24b` and run the update again. If there are ids already, add this one to the list so that they are kept (the advisory is about tcpdf; sites from the official zip have it from the start). The site stays on the version it had when it stops. Sites on 7.3.12 or later may instead go on to `php artisan exment:update`, which corrects it and updates.
- (Sites on 7.2 or 7.3) If it stops with "security advisories" and names `robrichards/xmlseclibs`, run `composer update exceedone/exment -o`, then go on to `php artisan exment:update --no-composer`. Only Exment is updated; the other packages stay on the version they have. When it stops, the site stays on the version it had. Do not add this advisory to the list of ignored ones. With `--no-composer`, the screen shows what to fix and commands to run by hand (`composer require …`, `composer update -W`); do not run them for now.
- If you run them from a script or cron, see the quick answer in [Updating Exment](/update_vs_upgrade) (some versions need an extra option).

**On a rental server (Xserver, etc.)**

- On Xserver, run `composer update --ignore-platform-reqs` instead of `composer update`, because Xserver does not have the PHP Sodium extension by default (if you really need it installed, contact the Xserver support).
- `php` over SSH can be a different version from the PHP chosen on the control panel. Check with `php --version` that it is the same version. If not, link `~/bin/php` to that version, or run it by the full path, like `/usr/bin/php8.3 artisan exment:update` ([rental server](/install_rental)).

#### C. The auto update
Every day it checks for a new version and, when there is one, runs the update batch. See [auto update](/update_auto) for how to set it up.

- The auto update only goes as far as the usual update. **It does not cross a major version, such as v6 to v7**. See "[Version numbers and how far an update goes](/update?id=Version-numbers-and-how-far-an-update-goes)" below.

#### D. Replacing the files with the zip (when commands of composer cannot be used)
Sites installed from the zip: take a backup first, then do as follows. Use the zip of the series of your present version (for a 6.2 site `exment_v6_2_23.zip` and so on; see the table of the [download page](https://exment.net/download/)).

<span class="red bold">Do not unpack it over the present folder, nor next to it (the `.env` in the zip would replace the database settings and `APP_KEY`; the folder in the zip is called `exment`, so unpacking it next to the present folder overwrites it too).</span>

1. Unpack the zip in another folder, such as `/tmp`.
2. Put the present site into maintenance:

    ```
    php artisan down --render="errors::503"
    ```

3. Delete `storage` in the new folder, and copy the present `storage`, `.env`, `app/Exment`, `app/Admin` (if there are) and the files of `public` and `config` you added or changed into it (with the same owner and permissions). Empty `bootstrap/cache/*.php` of the new folder (keep the folder).
4. Swap the names of the folders (for example: the present folder to `exment_old`, the new folder to `exment`; keep the old folder).
5. In the new folder run the following. Run `up` after `migrate:status` shows nothing Pending.

    ```
    php artisan exment:update
    php artisan migrate:status
    php artisan up
    ```

- If you go back to the old folder, run `php artisan up` there too.
- On a production site (APP_ENV=production) with Exment 6.2, 7.0 or 7.1, `php artisan exment:update` asks "Are you sure you want to run this command?". No is preselected: press y, see that it shows "● Yes", then Enter. The newer versions of 7.2 and 7.3 do not ask.
- Sites with packages added with composer (SAML, LDAP, S3...) update with the composer steps.

### Updating from an old version
These version borders have manual steps. The update batch and the auto update do not cross them.  
Please read the pages of every border between your current version and the newest one.

| Border | Page |
|---|---|
| v3.x or lower → v4.0.x | [Update to v4.0](/update/v4_0) |
| v4.3.x or lower → v4.4.x or higher | [Update to v4.4](/update/v4_4) |
| v4.4.x or lower → v5.0.0 or higher | [Update to v5.0](/update/v5_0_php8) |
| v5.0.x or lower → v6.0.0 or higher | [Update to v6.0](/update/v6_0_php8) |
| <span class="red bold">v6.x or lower → v7.0.0 or higher</span> | <span class="red bold">[Update to v7.0](/update/v7_0_0)</span> (the Laravel version and the namespace of the admin library change) |
| <span class="red bold">v7.2.x or lower → v7.3.0 or higher</span> | <span class="red bold">[Update to v7.3](/update/v7_3_0)</span> (the library of the admin screens becomes 2.x: depending on composer.json, `composer update` alone may stay on v7.2) |

- For how long each version gets fixes, see the [support policy](/support_policy).

## 4. Check after the update
- Press **Ctrl+F5** (super reload) in the browser to load the screens again.
- Check in "System Setting" → "System version information" that the version is the new one.
- Check that your main tables have the same number of records as before the update.
- Open some records and see that the values and the attached files are shown. Also try the pages you use every day once each (lists, new records, saving, printing documents and so on).
- Run `php artisan migrate:status` on the server and see that nothing is "Pending". If something is, run `php artisan exment:update` again.
- If you get an error, see [Troubleshooting](/troubleshooting).
- After the update, check the new versions of the bundled official plugins in "Feature management" (see "[Updates and the bundled official plugins](/update?id=updates-and-the-bundled-official-plugins)" below).

### The "new version" notice on the dashboard
When a newer version exists, the dashboard shows this.
![Custom table screen](img/update/show_version.png)

The "currently installed version" and the "latest version" are kept in the cache for a while (about an hour), so that they are not looked up on every screen.

Therefore, **even after an update, the notice "There is a new version" can stay for a while**. It goes away with time. To clear it at once, run `php artisan cache:clear` on the server.

<a id="go-back"></a>

### Go back to the version before the update
First correct the reason shown on the screen or in the log, and update again. Only when that is not possible, go back to the version before the update as follows (for a site installed with composer; on Windows do the same with the Explorer, for example).

<span class="red bold">Data entered or changed after the backup is lost.</span> Export what you need first.

**Before you go back, look at the date and time of the backup.** When the update batch stopped two times in a row, the steps shown on the screen use the backup made before the first update. If the site was used after the first one, the data entered in between is lost. Do not delete the newer backup made at the beginning of the second run (in `storage/app/backup/list`). If data was entered after the first run, ask the administrator of the site or the company that set it up before you go back.

You need `composer.json` and `composer.lock` from before the update, and the zip of the backup made before the update (in `storage/app/backup/list`). [Look into the zip](/backup?id=check_backup_db) first. On a site where an update batch `v1.4.2` or later stopped at the update of the database, the two files from before are in the folder of Exment, named `composer.json.before-update` and `composer.lock.before-update`.

1. Stop cron, the queue workers and the automatic update.
2. Run these commands in the folder of Exment. **The programs go back first, the database after them** (the other way round, the database is brought to the new form again). Write the name of the zip file without `.zip`.

~~~
mv vendor vendor.failed
cp (folder with the copies)/composer.json composer.json
cp (folder with the copies)/composer.lock composer.lock
composer install --no-plugins
php artisan exment:restore (zip file name) --yes
php artisan exment:update
~~~

- On Xserver, add `--ignore-platform-reqs` to `composer install`, too.
- **When you go back to a version of 6.2:** after `composer install` and before the restore, run the line in [Before you restore on 6.2](/backup?id=restore-emoji-62).
- The last line, `php artisan exment:update`: on a production site (APP_ENV=production) answer yes when it asks. Do not leave it out: files of the screens of the newer version would stay, and pages after signing in may answer with an error (500).
- While you go back (from `composer install` to the last `exment:update`), pages may answer with an error (500). They open once all the lines have been run.
- If the login page still answers with an error (500) after you went back, files of the screens made by the newer version may be left. `php artisan view:clear` says "cleared successfully" even when it could not delete them. On Linux, when the user who types the commands is not the user of the web server, run `sudo -u www-data find storage/framework/views -maxdepth 1 -type f -name '*.php' -delete` in the folder of Exment (put the name of the user of your web server for `www-data`; it may be `apache` or `nginx`, for example). Only the files of the screens are deleted; they are made again when the site is opened.
- When the lines shown by the update batch end with `php artisan view:clear`, type that line too, even if `composer install` before it ended with an error. Then correct the cause of the error and type the `composer install` line shown on the screen again.
- With an old Composer (2.5, for example), `composer install` can stop with "TypeError". Run the same line once more, then go on with the next lines.
- When the version you go back to is 7.2.16 or later (7.2) or 7.3.12 or later (7.3), write the last line as `php artisan exment:update --no-composer`. Without the option, composer updates to the newer version again. This was checked on the 7.2 line, on Linux and Windows.
- On MySQL 8, when you go back to 6.2, 7.0, 7.1 or a version up to 7.2.8, turn on `local_infile` on the MySQL server before the restore ([Backup](/backup)). When it is off, tables may be left empty.
- On sites with a queue worker whose `.env` has `QUEUE_CONNECTION=database`: stop the worker before `exment:restore`, and after the restore, before you start the worker again, run `php artisan queue:clear database --queue=default --force`. It keeps mails and webhooks that were waiting when the backup was made from being sent a second time. The other waiting jobs, and what had not been sent yet, are deleted too.
- Check that you can log in, and the version with `composer show exceedone/exment`. Then start again what you stopped. The folder `vendor.failed` can be deleted after that.
- Without the copy of `composer.lock`, `composer require` with the number of the version may be refused for an older version with security advisories. If you have a backup of the whole folder, go back to that.
- After an update to another line (7.2 to 7.3, for example), see "To go back" on the page of that version. Do not use `php artisan migrate:rollback`.

## Updates and the bundled official plugins
From Exment v7.2.1, the free official plugins (Project management, Support Desk, Groupware) are bundled with Exment (the package exceedone/exment-plugins-release).

`composer update` and `php artisan exment:update` (and also the update batch and the auto update) bring the new bundled plugins together with the new Exment. **But the plugins the site uses are not switched by themselves.** A plugin has data and settings, so a system administrator decides when to switch.

So after an update, a site has two kinds:

| | Where | When it changes |
| --- | --- | --- |
| The plugin in use | The plugin folder of the site, and the database | When a system administrator switches it in "Feature management" |
| The bundled plugin | Inside the Exment package (exceedone/exment-plugins-release) | When Exment is updated |

### How to switch
1. Open "[Feature management](/feature?id=free-official-plugins-bundled-with-exment)" in "Setting: System". The bundled plugins are listed under "Free official plugins (bundled with Exment)".
2. When there is a newer version, "Version ○○ is available." is shown. Press "Update to this version" to switch. The settings, menus and permissions stay.
3. The version before the switch is kept. If something does not work, go back with "Back to the previous version (○○)".

- Only official plugins whose signature by Exceed One could be checked are listed.
- When a new version has a security fix, the system administrators are told once: by a notice on their home and by the bell (and by mail on sites that send mails). See [the notice of a security fix](/feature?id=notices-of-security-fixes).
- A plugin for which "Use" has never been pressed is not installed by an update.
- On a site whose provider switches the versions (such as Exment SaaS), the buttons are not shown; the provider switches them.

### When new bundled versions arrive
- Exment 7.2.x uses the package exceedone/exment-plugins-release in the range `~7.2.0`. So `composer update` brings the newest 7.2.x bundled plugins **even when Exment itself has no new version** (for example, ExmentPM 1.7.24 arrives with the package 7.2.22).
- The plugins in use do not change when they arrive. They switch only when a system administrator presses "Update to this version" in "Feature management".
- The zip downloaded from exment.net contains the bundled plugins of the day the zip was built. The zip is built again only for a new version of Exment. A site installed from the zip also gets the newer bundled plugins at its next `composer update`.
- Exment 7.3 receives the same bundled plugin releases as 7.2 (the official plugins work on both; Exment 7.3 uses the package in the range `^7.2`).

## Version numbers and how far an update goes
An Exment version is "major . minor . patch" (for example v7.1.0). Which number goes up decides how you update.

| Kind | Example | What changes | How to update |
|---|---|---|---|
| Patch | v7.0.2 → v7.0.3 | Bug and security fixes only | The usual update |
| Minor | v7.0.x → v7.1.0 | New features; the screens may change a little | The usual update. Please read the [release notes](/release_note) first |
| Major | v6.x → v7.0 | The Laravel and PHP requirements and the structure of the program change a lot | **Not by the usual update**. Use "Updating from an old version" |

### Why a major version is not installed automatically
- The update batch and the auto update use `composer update`. It installs the newest version inside the range written in `composer.json`.
- For example, with `"exceedone/exment": "^7.0"` that is the newest v7.x, never v8. With `"^6.2"` it is the newest v6.x, even after v7 is out.
- If you stay on v6 with the auto update running, it sees that "a newer version (v7) exists" and runs the update batch every day (the version stays the newest v6.x). Update to v7, or stop the auto update until you do.

## Others
- Installing a development version, going back to an older version, or replacing the program for a while: [development and older versions](/update_tmp)

## Common problems
| Problem | Where to look |
|---|---|
| `composer update` does not find the new version | Right after a release, wait 10 to 20 minutes and run it again |
| `composer update` stops on Xserver | Use `composer update --ignore-platform-reqs` (see "On a rental server (Xserver, etc.)" above) |
| On a v6.2 site, `composer update` stops (security advisories, newer versions of Composer), or the version does not change (the official zip) | Run `composer require --no-update "exceedone/exment:~6.2.24"`, `composer update exceedone/exment exceedone/laravel-admin`, then `php artisan exment:update` (without `-W`). For sites that still have `aacotroneo/laravel-saml2`, Composer 2.9.0 and 2.9.1, and the zip, see v6.2.23 in the [release notes](/release_note) |
| The screens look broken after the update | Press Ctrl+F5 in the browser |
| An error after the update; the site does not open | [Troubleshooting](/troubleshooting). The details of the error are in `storage/logs/laravel.log` |
| The version does not go up (stays on v6 and so on) | A major version change needs the steps of [Updating from an old version](/update?id=updating-from-an-old-version) |

## Next
- [Release notes](/release_note)
- [Auto update](/update_auto)
- [Support periods](/support_policy)
