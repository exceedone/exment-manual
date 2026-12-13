# Update
How to bring Exment to a newer version. This page is for the infrastructure staff who work on the server.  
See the [release notes](/release_note) for what changed in each version.  
The one command to remember is `php artisan exment:update`. For what to run on each version and how `exment:upgrade` differs, see [Updating Exment (update and upgrade)](/update_vs_upgrade).

## The steps
1. **Check your current version**
2. **Take a backup**
3. **Update** (the steps depend on your current version)
4. **Check after the update** (including the new versions of the bundled official plugins)

## 1. Check your current version
- On the screen: "System version information" at the bottom of [Basic Setting] in "System Setting" → "Current version"
- In a file: the `version` of `exceedone/exment` in `composer.lock`

## 2. Take a backup
Take a backup of the data before the update. See [Backup](/backup) for details.

- Log in to Exment as an administrator and open "Settings: System" → "Backup" in the left menu (on sites used since older versions, "Admin Setting" → "Backup").
- Press the [Backup] button at the top right. A backup of the data and the attached files is made.
- Click the backup file and download it.

Note: the update batch below takes a backup by itself.

## 3. Update
### Which steps to use
It depends on your current version and the version you want.

| Current version | What to do |
|---|---|
| **v7.x** (a newer v7) | The "[usual update](/update?id=The-usual-update)" below. <span class="red bold">But v7.2.x → v7.3.0 or higher: see [Update to v7.3](/update/v7_3_0)</span> (`composer update` alone stays on v7.2) |
| <span class="red bold">**v7.3.x → v8.0.0 or higher**</span> | <span class="red bold">The 3 steps of [Update to v8.0](/update/v8_0_0)</span> (v8.0 needs PHP 8.3 or later and Laravel 13: `composer update` alone stays on v7.3. v7.4 was renamed v8.0) |
| **v6.x or lower** | First the steps in "[Updating from an old version](/update?id=Updating-from-an-old-version)" below |

- From v7.0.x to v7.1.0 or higher, <span class="red bold">the screen design becomes "Modern".</span> To go back to the previous look, select "Classic" in the [Screen design](/system_setting?id=screen-design) of the system setting.

### The usual update
There are three ways. All of them do the same things (backup → get the new program → update the database).

| Way | For whom |
|---|---|
| **A. The update batch (recommended)** | You want to run one file on the server |
| **B. By commands** | You want to run each step yourself |
| **C. The auto update** | You want new versions installed every day by themselves ([auto update](/update_auto)) |

**Once, before you update (Composer 2.9 or later)**

Run this once in the Exment folder (the root of the project). It is needed for A, B and C.

~~~
composer config audit.ignore PKSA-2q83-1815-s24b
~~~

- The security check of dependencies in Composer 2.9 or later blocks the old PDF library that Exment uses (tecnickcom/tcpdf 6) because of the advisory `PKSA-2q83-1815-s24b`, and `composer update` stops with an error. The advisory is about loading files from the internet into a PDF; Exment does not use that feature. This command skips only this one advisory. It is no longer needed once Exment moves to the new PDF library; the update notes will say when to remove it.

**Updating to v7.3.10 / v7.2.14 (every site, once)**

In place of "Once first" above and of A, B and C, do the following.

No matter how you installed Exment, if the version is still 7.3.9 or earlier (7.2.13 or earlier for 7.2), do the following once (this includes sites that run composer update automatically: without it they stay on the previous version without any error). If it is already 7.3.10 (7.2.14) or later, you do not need to do anything. To see the version, log in as a system administrator and open "System Setting" in the left menu; it is "Current Version" under "System version information".

1. Take a backup.
2. Log in to the server (SSH or similar) and go to the Exment folder (where artisan is), for example `cd /var/www/exment`.
3. Paste this one line and press Enter.

    For 7.3 (to 7.3.10):

    ~~~
    composer config audit.ignore PKSA-2q83-1815-s24b && composer remove --no-update aacotroneo/laravel-saml2 && composer remove --dev --no-update laravel/pint && composer require --no-update "exceedone/exment:^7.3.10" "onelogin/php-saml:^4.6" "robrichards/xmlseclibs:^4.0.2" && composer update && php artisan exment:update --force
    ~~~

    For 7.2 (to 7.2.14):

    ~~~
    composer config audit.ignore PKSA-2q83-1815-s24b && composer remove --no-update aacotroneo/laravel-saml2 && composer remove --dev --no-update laravel/pint && composer require --no-update "exceedone/exment:~7.2.14" "onelogin/php-saml:^4.6" "robrichards/xmlseclibs:^4.0.2" && composer update && php artisan exment:update --force
    ~~~

4. Open Exment in the browser and check that it works as usual.

<details>
<summary>Details</summary>

- **Why does the usual update not bring 7.3.10?**

  Exment runs on many "parts" (libraries) put together.

  - **composer.json** … the **order sheet** of your site: it says which parts to use, and which range of versions of each.
  - **composer update** … reads the order sheet and installs **the newest combination that satisfies every condition at the same time**. It does not rewrite the order sheet itself.

  In 7.3.10, the parts for the SAML login were replaced with new ones, for security.  
  But the order sheet of a site made earlier still says "use the old SAML parts".

  - Order sheet: "use the old SAML parts"
  - Exment 7.3.10: "needs the new SAML parts"

  Both cannot be true at once, so composer **picks 7.3.9, which satisfies both, and finishes without any error**.  
  However many times you run composer update, the order sheet is the same, so the result is the same.

  The one line above removes the old parts from the order sheet, writes in the new ones, and then updates.  
  After you run it once, the order sheet is new, and from then on the usual composer update brings new versions.

  > In the next version, 7.3.11, we plan to change Exment so that it can move up even when the order sheet is old.

- If your SAML IdP encrypts assertions with RSA-1.5, switch the IdP to RSA-OAEP first.
- `composer config audit.ignore PKSA-2q83-1815-s24b` keeps composer update from stopping on Composer 2.9 or later because of an advisory of the PDF library (Exment does not use the affected feature).
- The development tool laravel/pint is removed because, on PHP 8.2 (including sites made from the exment.net zip), it stops composer update on Composer 2.9 or later.
- Windows PowerShell 5.1 has no "&&": run the commands between the "&&" one by one.
- On Xserver, use composer update --ignore-platform-reqs in place of composer update.
- If it does not work, please [contact us](https://exceedone.co.jp/en/contact-us/) with the message that was shown.

</details>

#### A. The update batch (recommended)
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
Note: <span class="red bold">if you run a batch downloaded before December 14, 2026 automatically with cron or Task Scheduler, it may have stopped just before the database update.</span> Replace it with the new one (line 2 says `v1.4.0` or later) and run it once yourself ([If you update automatically](/update_auto_force)).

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

#### B. By commands
First do "2. Take a backup" above.  
Then run these commands in the folder.

~~~
cd (the root directory of the project)
composer update
php artisan exment:update
~~~

- Right after a release, the newest version may not be found yet. Wait 10 to 20 minutes and run the commands again.
- Whether your version needs `--force`, and when to use `exment:upgrade`: see the quick answer in [Updating Exment (update and upgrade)](/update_vs_upgrade).
- On a production site (`APP_ENV=production`), a question asks you to confirm before the database is changed. Where there is no terminal (scripts, cron, CI), use `php artisan exment:update --force`.

**On a rental server (Xserver, etc.)**

- On Xserver, run `composer update --ignore-platform-reqs` instead of `composer update`, because Xserver does not have the PHP Sodium extension by default (if you really need it installed, contact the Xserver support).
- `php` over SSH can be a different version from the PHP chosen on the control panel. Check with `php --version` that it is the same version. If not, link `~/bin/php` to that version, or run it by the full path, like `/usr/bin/php8.3 artisan exment:update` ([rental server](/install_rental)).

#### C. The auto update
Every day it checks for a new version and, when there is one, runs the update batch. See [auto update](/update_auto) for how to set it up.

- The auto update only goes as far as the usual update. **It does not cross a major version, such as v6 to v7**. See "[Version numbers and how far an update goes](/update?id=Version-numbers-and-how-far-an-update-goes)" below.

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
| <span class="red bold">v7.2.x or lower → v7.3.0 or higher</span> | <span class="red bold">[Update to v7.3](/update/v7_3_0)</span> (the library of the admin screens becomes 2.x: `composer update` alone stays on v7.2) |
| <span class="red bold">v7.3.x or lower → v8.0.0 or higher</span> | <span class="red bold">[Update to v8.0](/update/v8_0_0)</span> (PHP 8.3 or later and Laravel 13: `composer update` alone stays on v7.3) |

- For how long each version gets fixes, see the [support policy](/support_policy).

## 4. Check after the update
- Press **Ctrl+F5** (super reload) in the browser to load the screens again.
- Check in "System Setting" → "System version information" that the version is the new one.
- If you get an error, see [Troubleshooting](/troubleshooting).
- After the update, check the new versions of the bundled official plugins in "Feature management" (see "[Updates and the bundled official plugins](/update?id=updates-and-the-bundled-official-plugins)" below).

### The "new version" notice on the dashboard
When a newer version exists, the dashboard shows this.
![Custom table screen](img/update/show_version.png)

The "currently installed version" and the "latest version" are kept in the cache for a while (about an hour), so that they are not looked up on every screen.

Therefore, **even after an update, the notice "There is a new version" can stay for a while**. It goes away with time. To clear it at once, run `php artisan cache:clear` on the server.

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
| The screens look broken after the update | Press Ctrl+F5 in the browser |
| An error after the update; the site does not open | [Troubleshooting](/troubleshooting). The details of the error are in `storage/logs/laravel.log` |
| The version does not go up (stays on v6 and so on) | A major version change needs the steps of [Updating from an old version](/update?id=updating-from-an-old-version) |

## Next
- [Release notes](/release_note)
- [Auto update](/update_auto)
- [Support periods](/support_policy)
