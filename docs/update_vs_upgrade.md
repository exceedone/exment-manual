# update and upgrade (exment:update and exment:upgrade)
Exment has two commands for updating a site. Their names look alike, but they do different amounts of work.

- `php artisan exment:update` … only the **finishing step after** the new program is in.
- `php artisan exment:upgrade` … **everything**, from getting the new program to the finishing step (from v7.3.11 and v7.2.15). It runs `exment:update` inside.

This page is for the people who work on the server. For the whole flow of an update, see [Update](/update).

## Which one to run (quick answer)
<!-- The quick answer is here only. To change the recommendation, change this table only. -->

Run the commands on the server, in the Exment folder (where `artisan` is). Take a backup first.

| When | 7.3 line | 7.2 line |
|---|---|---|
| **Your everyday update** | `composer update`, then `php artisan exment:update --force` | The same (the site stays on 7.2) |
| **The version did not go up** (still the old version after `composer update`) | 7.3.11 or later: `php artisan exment:upgrade --force`<br>7.3.10 or earlier: the "[one line](/update_vs_upgrade?id=The-one-line)" below (for 7.3) | 7.2.15 or later: `php artisan exment:upgrade --force`<br>7.2.14 or earlier: the "one line" below (for 7.2) |
| **A red notice on the dashboard** (the SAML login is stopped) | `php artisan exment:upgrade --force` (once) | The same |
| **Installed from the zip** | Replace the files with the zip of the new version, then `php artisan exment:update --force` | The same with the 7.2 zip |
| **Composer 2.9 or later**, and still on **7.3.9 or earlier** (7.2 line: 7.2.13 or earlier) | The "one line" below (for 7.3) | The "one line" below (for 7.2) |

- Not sure? On 7.3.11 / 7.2.15 or later, running `php artisan exment:upgrade --force` once is enough; no other command is needed (it runs `composer update` and `exment:update` inside).
- Afterwards, check the version: log in as a system administrator → "System Setting" in the left menu → "Current Version" under "System version information".
- For Xserver, Windows and Docker, see "[Examples to paste](/update_vs_upgrade?id=Examples-to-paste)" below.

## First: composer.json is an "order sheet"
Exment runs on many "parts" (libraries).

- **composer.json** … the site's **order sheet**: which parts to use, and in which range of versions.
- **composer update** … reads the order sheet and installs **the newest set of parts that meets every line of it at the same time**. It does not change the order sheet itself.

When the order sheet is old, it may not fit the new version of Exment. Then composer **picks an older version that fits, and ends without an error**. Running `composer update` again gives the same result, because the order sheet is the same. This is the usual reason why "the version does not go up".

- `exment:update` does **not** change the order sheet.
- `exment:upgrade` **fixes** only the needed lines of the order sheet, and then runs `composer update`.

## What exment:update does
The "finishing step" that fits the site to the new program after it is in (`vendor`). It does not download the program.

1. On a production site (`APP_ENV=production` in `.env`), it first asks "Update the database now?" (with `--force`, it does not ask)
2. Replaces the screen parts (CSS, JavaScript, screen templates, language files) with the ones of the new version
3. Clears the caches (settings, routes, screens)
4. **Updates the database to the new version** (adds the missing tables and columns)
5. Tells you about new features, a PHP whose support ends, and a newer version that `composer update` cannot reach
6. Makes the settings cache again if the site had one

- **It does not change composer.json** and does not download the new program. So run it after `composer update` (or after replacing the files from the zip).
- Running it again does no harm. If unsure, run it once more.

## What exment:upgrade does (from v7.3.11 and v7.2.15)
Everything, in order, from getting the new program to the finishing step.

1. Checks that it may run on this server (on a server whose updates are done by its operator, it is off)
2. Checks the server: PHP 8.2 or later, composer found, composer.json readable, files writable. If something is missing, it **stops without changing anything** and tells you how to fix it
3. Shows what will change in composer.json
4. Asks "Go on?" (with `--force`, it does not ask)
5. Keeps **a copy of composer.json and composer.lock** (`storage/app/exment-upgrade/<time>/`)
6. **Changes only the needed lines of composer.json** (fixes the order sheet)
    - Takes out the old SAML part (`aacotroneo/laravel-saml2`) and a development tool (`laravel/pint`)
    - Lets Exment go up to the newest version of its line (7.3: `^7.3.10`, 7.2: `~7.2.15`; **a 7.2 site stays on 7.2** and does not move to 7.3)
    - The new SAML parts (`onelogin/php-saml` `^4.6`, `robrichards/xmlseclibs` `^4.0.2`)
    - The setting that keeps Composer 2.9 or later from stopping (`audit.ignore`)
7. Puts the site in **maintenance mode** (a site already in maintenance stays so)
8. Takes **the Exment backup** (the same as the one on the "Backup" screen)
9. Runs `composer update` to install the new program
10. **Runs `php artisan exment:update --force`** (all of "What exment:update does" above)
11. Ends maintenance mode

### upgrade contains update

~~~
php artisan exment:upgrade --force
 ├─ 1-4. checks
 ├─ 5. copy of composer.json and composer.lock
 ├─ 6. fix composer.json (the order sheet)
 ├─ 7. maintenance mode on
 ├─ 8. the Exment backup
 ├─ 9. composer update (install the new program)
 ├─ 10. php artisan exment:update --force   <- exment:update is here
 └─ 11. maintenance mode off
~~~

| Step | exment:update | exment:upgrade |
|---|---|---|
| Check the server | - | Yes |
| Copy of composer.json and composer.lock | - | Yes |
| Fix composer.json (the order sheet) | - | Yes |
| Maintenance mode | - | Yes |
| The Exment backup | - | Yes (not with `--no-backup`) |
| Install the new program (composer update) | - (do it yourself first) | Yes |
| Screen parts, caches, database update | Yes | Yes (runs exment:update inside) |

## Examples to paste
Run all of them on the server, in the Exment folder (where `artisan` is), e.g. `cd /var/www/exment`.

**Your everyday update**

~~~
composer update
php artisan exment:update --force
~~~

**Everything in one (v7.3.11 / v7.2.15 or later)**

~~~
php artisan exment:upgrade --force
~~~

**Only look at what it would do (changes nothing)**

~~~
php artisan exment:upgrade --dry-run
~~~

**Xserver** (a server without some PHP extensions)

~~~
php artisan exment:upgrade --force --ignore-platform-reqs
~~~

With the usual steps: `composer update --ignore-platform-reqs`, then `php artisan exment:update --force`. If `php` over SSH is a different version from the PHP chosen on the control panel, give the full path of PHP, like `/usr/bin/php8.3 artisan exment:upgrade --force --ignore-platform-reqs`.

**Windows PowerShell 5.1**

`exment:upgrade` is one command, so it works as it is. The "one line" below joins commands with "&&", which PowerShell 5.1 does not have. Run the commands between the "&&" one by one, in order.

### The one line
For the versions without `exment:upgrade`. v7.3.10 or earlier (7.2 line: v7.2.14 or earlier) has no `exment:upgrade`. If the version does not go up, paste this one line and press Enter. It does with composer commands what `exment:upgrade` does: "fix the order sheet → composer update → exment:update".

For 7.3:

~~~
composer config audit.ignore PKSA-2q83-1815-s24b && composer remove --no-update aacotroneo/laravel-saml2 && composer remove --dev --no-update laravel/pint && composer require --no-update "exceedone/exment:^7.3.10" "onelogin/php-saml:^4.6" "robrichards/xmlseclibs:^4.0.2" && composer update && php artisan exment:update --force
~~~

For 7.2 (the site stays on 7.2):

~~~
composer config audit.ignore PKSA-2q83-1815-s24b && composer remove --no-update aacotroneo/laravel-saml2 && composer remove --dev --no-update laravel/pint && composer require --no-update "exceedone/exment:~7.2.15" "onelogin/php-saml:^4.6" "robrichards/xmlseclibs:^4.0.2" && composer update && php artisan exment:update --force
~~~

- The one line keeps no copy and does not use maintenance mode. Take a backup first.
- On Xserver, change `composer update` to `composer update --ignore-platform-reqs`.

## --force and --dry-run
**`--force`** … goes on without asking "Go on?".

- A site installed from the screen has `APP_ENV=production` (production) in `.env`. On a production site, `exment:update` asks "Update the database now?" before it changes the database.
- Where nobody can answer the question (a script, cron, the auto update, SSH without a terminal), `exment:update` **stops without changing anything** and says to add `--force` (exit code 1).
- `exment:upgrade --force` runs to the end without asking, also without a terminal.
- That is why the examples in this manual have `--force`. If you want to check each step in a terminal, you can run it without `--force` and answer "yes".

**`--dry-run`** (`exment:upgrade` only) … shows what it would do and changes nothing: the lines of composer.json that change (before and after) and the steps it would run. Anything missing on the server is shown too.

## FAQ
**Q. Do I need to run both?**  
A. No. `exment:upgrade` runs `exment:update` inside. Run one of them.

**Q. After exment:upgrade, do I run exment:update?**  
A. No. Only if `exment:upgrade` ends with "the database is not updated yet", fix the cause it shows, then run `php artisan exment:update --force`.

**Q. It says "Command "exment:upgrade" is not defined."**  
A. `exment:upgrade` exists from v7.3.11 and v7.2.15. On v7.3.10 or earlier (7.2 line: v7.2.14 or earlier), use "[the one line](/update_vs_upgrade?id=The-one-line)" above. Once the site is on the new version, `exment:upgrade` can be used.

**Q. With Composer 2.9 or later, the site stays on 7.3.9**  
A. A site on 7.3.9 or earlier (7.2 line: 7.2.13 or earlier) with an old order sheet stays on its version after `composer update`, without an error (checked with Composer 2.11). That version has no `exment:upgrade` yet either, so use "the one line".

**Q. Exment SaaS?**  
A. Not available (and not needed): the operator updates the sites. On a server whose updates are done by its operator, `exment:upgrade` says "exment:upgrade is off on this server" and does nothing (`EXMENT_UPGRADE_COMMAND` in `.env` turns it on or off).

**Q. Docker?**  
A. Run the same commands in the PHP container, as `www-data` so that the owner of the files does not change.

~~~
docker compose exec -u www-data php php artisan exment:upgrade --force
~~~

If you start it with `docker compose -f ...`, add the same `-f` options ([Install with Docker](/install_docker)).

**Q. Which one do the update batch and the auto update use?**  
A. `composer update` and `exment:update` (A and C of [Update](/update)). If the version does not go up, see "The version did not go up" in the table above.

**Q. exment:upgrade failed halfway**  
A. The message tells you where it stopped.

- **Stopped at the checks**: nothing was changed. Fix it as shown, then run it again.
- **composer update failed**: composer.json and composer.lock were put back automatically. `vendor` may be half updated, so run the steps shown under "To put the packages back as they were". By hand (`<time>` is the folder shown):

    ~~~
    cp storage/app/exment-upgrade/<time>/composer.json composer.json
    cp storage/app/exment-upgrade/<time>/composer.lock composer.lock
    composer install -n
    php artisan up
    ~~~

    On Windows, use `copy /Y` instead of `cp`.

- **The database update (exment:update) failed**: the new program is in. Fix the cause shown, then run `php artisan exment:update --force`.
- In every case, maintenance mode is ended automatically. To put the data back, [restore](/backup) the backup taken in step 8.
- If it does not work, please [contact us](https://exceedone.co.jp/en/contact-us/) with the message that was shown.

## Related pages
- [Update](/update)
- [Release notes](/release_note)
- [Backup](/backup)
- [Commands](/command)
