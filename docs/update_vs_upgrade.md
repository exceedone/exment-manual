# Updating Exment
To bring Exment to a new version, you only need to remember **one command**:

~~~
php artisan exment:update
~~~

Run it after your usual `composer update` (sites installed from the zip: after replacing the files with the zip of the new version), on the server, in the Exment folder (where `artisan` is). Take a backup first. For the whole flow of an update, see [Update](/update).

## What to run, by version (quick answer)
<!-- The quick answer is here only. To change the recommendation, change this table only. -->

| Your version | What to run |
|---|---|
| **7.3.12, 7.2.16, 8.0 or later** | Your usual `composer update`, then `php artisan exment:update`. If old parts remain, this command fixes them itself |
| **Only 7.3.11 and 7.2.15** | Your usual `composer update`, then `php artisan exment:update --force`. Only if the dashboard shows a **red notice**: `php artisan exment:upgrade --force`, once |
| **7.3.10, 7.2.14 or earlier** | Once, the first time: "[the one line](/update_vs_upgrade?id=The-one-line)" below. After that, as in the row of the version you reached |

- Afterwards, check the version: log in as a system administrator → "System Setting" in the left menu → "Current Version" under "System version information".

### The one line
For sites on 7.3.10 / 7.2.14 or earlier, once, the first time. It fixes the old lines of the site's "order sheet" (composer.json: which parts to use, and in which range of versions), then updates. After it has run once, the order sheet is new, and the usual steps work again.

For 7.3:

~~~
composer config audit.ignore PKSA-2q83-1815-s24b && composer remove --no-update aacotroneo/laravel-saml2 && composer remove --dev --no-update laravel/pint && composer require --no-update "exceedone/exment:^7.3.10" "onelogin/php-saml:^4.6" "robrichards/xmlseclibs:^4.0.2" && composer update && php artisan exment:update --force
~~~

For 7.2 (the site stays on 7.2):

~~~
composer config audit.ignore PKSA-2q83-1815-s24b && composer remove --no-update aacotroneo/laravel-saml2 && composer remove --dev --no-update laravel/pint && composer require --no-update "exceedone/exment:~7.2.15" "onelogin/php-saml:^4.6" "robrichards/xmlseclibs:^4.0.2" && composer update && php artisan exment:update --force
~~~

## What --force means
It goes on without asking "Go on?". **From 7.3.12, 7.2.16 and 8.0, `exment:update` does not ask, so it is not needed** (adding it does no harm).

- On 7.3.11 / 7.2.15 or earlier, a production site (`APP_ENV=production` in `.env`, which every site installed from the screen has) is asked "Update the database now?", and where nobody can answer (a script, cron, the auto update, SSH without a terminal) it stops without changing anything. So add `--force` on those versions.

## If you update automatically
For those who run exment.net's update files (ExmentUpdateLinux.sh, ExmentUpdateLinuxSakura.sh, ExmentUpdateLinuxXserver.sh, ExmentUpdateWindows.bat: they do a backup → `composer update` → `php artisan exment:update` in one go) automatically with cron (the system's way to run a command at set times) or Task Scheduler:

- Files downloaded before December 14, 2026 do not add `--force`, so on a production site they may have stopped just before the last step, the database update (the program is the new version, the database is still the old one).
- Overwrite the file with the new one (line 2 says `v1.4.0` or later) and run it once yourself (or run `php artisan exment:update --force` once).
- How to tell and the steps: [If you update automatically](/update_auto_force).

## Notes for some servers
- **Xserver**: use `composer update --ignore-platform-reqs` instead of `composer update` (with `exment:upgrade`: `php artisan exment:upgrade --force --ignore-platform-reqs`). If `php` over SSH is a different version from the PHP chosen on the control panel, give the full path of PHP, like `/usr/bin/php8.3 artisan exment:update`.
- **Windows PowerShell 5.1**: there is no "&&". For "the one line", run the commands between the "&&" one by one, in order.

## FAQ
**Q. Why are there two names, exment:update and exment:upgrade?**  
A. `exment:upgrade` was added in 7.3.11 and 7.2.15 to fix old parts (it fixes the order sheet and runs `composer update` and `exment:update` in one). From 7.3.12, 7.2.16 and 8.0, `exment:update` does the same itself, so `exment:update` is all you need to remember. `exment:upgrade` stays as another name for the same work. You never need to run both.

**Q. It says "Command "exment:upgrade" is not defined."**  
A. 7.3.10 / 7.2.14 or earlier has no `exment:upgrade`. Use "the one line" above.

**Q. Exment SaaS?**  
A. Nothing to do: the operator updates the sites (`exment:upgrade` is off there).

**Q. Docker?**  
A. Run the commands in the PHP container as `www-data`. If you start it with `docker compose -f ...`, add the same `-f` options ([Install with Docker](/install_docker)).

~~~
docker compose exec -u www-data php composer update
docker compose exec -u www-data php php artisan exment:update
~~~

**Q. Does this also move a site from 7.3 to 8.0?**  
A. No. 8.0 is a big version (PHP 8.3 or later, Laravel 13): use the steps for the update to v8.0 (published with 8.0). The table above is for updates within a line (7.3 within 7.3, 7.2 within 7.2).

**Q. It does not work**  
A. Please [contact us](https://exceedone.co.jp/en/contact-us/) with the message that was shown. To put the data back, [restore](/backup) the backup you took first.

## Related pages
- [Update](/update)
- [If you update automatically](/update_auto_force)
- [Release notes](/release_note)
- [Backup](/backup)
- [Commands](/command)
