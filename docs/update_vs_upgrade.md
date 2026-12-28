# Updating Exment
To bring Exment to a new version, you only need to remember **one command**:

~~~
php artisan exment:update
~~~

Do this on the server, in the Exment folder (where `artisan` is), in this order.

1. Take a backup.
2. Get the new program.
   - Sites that use composer: your usual `composer update`
   - Sites installed from the zip: replace the files with the zip of the same line as now. For a 7.3 site it is `exment_v7_3_<number>.zip`, in the 7.3 row of the [download page](https://exment.net/download/).
3. Run the command above.

Note: `exment.zip` is always the zip of the latest version. It can be another line, so do not use it to update a 7.3 site.

For the whole flow of an update, for sites on 6.2, 7.0 and 7.1, and for going from 7.2 to 7.3, see [Update](/update?id=which-steps-to-use).

## What to run, by version (quick answer)
<!-- The quick answer is here only. To change the recommendation, change this table only. -->

| Your version | What to run |
|---|---|
| **7.3.12, 7.2.16, 8.0 or later** | Your usual `composer update`, then `php artisan exment:update`. If old parts remain, this command fixes them itself |
| **7.3.10, 7.2.14 or earlier** | Once, the first time: do "[Fix composer.json](/update_vs_upgrade?id=fix-composer-json)" below. After that, your usual `composer update`, then `php artisan exment:update --force` |

- If you installed 7.3.11 or 7.2.15 (withdrawn versions), update to 7.3.12 / 7.2.16 with the usual steps.
- Afterwards, check the version: log in as a system administrator → "System Setting" in the left menu → "Current Version" under "System version information".

### Fix composer.json
For sites on 7.3.10 / 7.2.14 or earlier, once, the first time. It fixes the old lines of composer.json (the file that lists the parts the site uses and their versions), then updates. After it has run once, the usual steps work again.

**If your site signs in with SAML, do not run these steps: [contact us](https://exceedone.co.jp/contact-us/).** They take out the SAML packages, so signing in with SAML would stop working. Check first whether the [login settings](/login_sso) have one of the type "SAML".

For 7.3:

~~~
(composer config audit.ignore PKSA-2q83-1815-s24b || composer --version) && composer remove --no-update aacotroneo/laravel-saml2 onelogin/php-saml robrichards/xmlseclibs && composer remove --dev --no-update laravel/pint && composer require --no-update "exceedone/exment:^7.3.10" && composer update && php artisan exment:update --force
~~~

For 7.2 (the site stays on 7.2):

~~~
(composer config audit.ignore PKSA-2q83-1815-s24b || composer --version) && composer remove --no-update aacotroneo/laravel-saml2 onelogin/php-saml robrichards/xmlseclibs && composer remove --dev --no-update laravel/pint && composer require --no-update "exceedone/exment:~7.2.14" && composer update && php artisan exment:update --force
~~~

- To update to v7.3.22 or v7.2.19, do not use `php artisan exment:upgrade`. It adds the SAML packages even to a site that does not use SAML, so it stops with Composer 2.9 or later.

<details>
<summary>What these steps do</summary>

- It removes the packages of the SAML login (`aacotroneo/laravel-saml2`, `onelogin/php-saml`, `robrichards/xmlseclibs`). A site that does not use SAML does not need them. While composer.json still names the old ones, `composer update` picks the previous version without any error. As of 2026/12/28, the new ones cannot be installed with Composer 2.9 or later either, because of a security advisory. If a package is not there, "is not required in your composer.json" is shown; that is fine.
- `composer config audit.ignore PKSA-2q83-1815-s24b` keeps `composer update` from stopping on Composer 2.9 or later because of an advisory of the PDF library (tecnickcom/tcpdf 6). Exment does not use the affected feature. With an older Composer, "Setting audit.ignore does not exist" is shown first. The setting is not needed there, and the rest of the line goes on.
- It removes the development tool `laravel/pint`: on PHP 8.2 (including sites made from the exment.net zip), it stops `composer update` on Composer 2.9 or later.

</details>

## What --force means
It goes on without asking "Go on?". **From 7.3.12, 7.2.16 and 8.0, `exment:update` does not ask, so it is not needed** (adding it does no harm).

- On 7.3.10 / 7.2.14 or earlier, a production site (`APP_ENV=production` in `.env`, which every site installed from the screen has) is asked "Update the database now?", and where nobody can answer (a script, cron, the auto update, SSH without a terminal) it stops without changing anything. So add `--force` on those versions.
- `--force` cannot be used on 6.2, 7.0 and 7.1: there, run `php artisan exment:update`, then `php artisan migrate --force`.

## If you update automatically
If you run exment.net's update files (ExmentUpdateLinux.sh and so on) automatically with cron or Task Scheduler: files downloaded before December 14, 2026 may have stopped just before the database update. Replace the file with the new one (line 2 says `v1.4.0` or later) and run it once yourself. How to tell: [If you update automatically](/update_auto_force).

## Notes for some servers
- **Xserver**: use `composer update --ignore-platform-reqs` instead of `composer update`. If `php` over SSH is a different version from the PHP chosen on the control panel, give the full path of PHP, like `/usr/bin/php8.3 artisan exment:update`.
- **Windows PowerShell 5.1**: there is no "&&". For "Fix composer.json", run the commands between the "&&" one by one, in order.

## FAQ
**Q. Exment SaaS?**  
A. Nothing to do: the operator updates the sites.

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
