# If you update automatically
<span class="red bold">A notice for those who run the update files automatically (for example, every day at a set time) (December 14, 2026).</span>

The automatic update may have **stopped just before its last step, "update the database"**. In that case, the program is the new version, but the database is still the old one.  
Please do "How to fix it" below once.

## What are "the update files"?
They are files that exment.net provides to do an update in one go (this manual also calls them "the update batch"). Each one does these 3 things in order:

1. Takes a backup
2. Gets the new program (`composer update`)
3. Brings the database up to the new version (`php artisan exment:update`)

There are 4 files. You use the one that fits your server.

| File | Server | Download |
|---|---|---|
| ExmentUpdateLinux.sh | Linux (other than the 2 below), Mac | [https://exment.net/downloads/cmd/ExmentUpdateLinux.sh](https://exment.net/downloads/cmd/ExmentUpdateLinux.sh) |
| ExmentUpdateLinuxSakura.sh | Sakura Internet | [https://exment.net/downloads/cmd/ExmentUpdateLinuxSakura.sh](https://exment.net/downloads/cmd/ExmentUpdateLinuxSakura.sh) |
| ExmentUpdateLinuxXserver.sh | Xserver | [https://exment.net/downloads/cmd/ExmentUpdateLinuxXserver.sh](https://exment.net/downloads/cmd/ExmentUpdateLinuxXserver.sh) |
| ExmentUpdateWindows.bat | Windows | [https://exment.net/downloads/cmd/ExmentUpdateWindows.bat](https://exment.net/downloads/cmd/ExmentUpdateWindows.bat) |

How to use them normally is in "A. The update batch" of [Update](/update).

## Who is affected
Those to whom both of these apply:

- You **downloaded** one of the files above **before December 14, 2026**.
- You **run that file automatically**:
    - on Linux, with **cron** (the system's way to run a command automatically at set times),
    - on Windows, with **Task Scheduler** (the Windows way to do the same),
    - or you set up the [auto update](/update_auto) (its ExmentAutoUpdate.bash and ExmentAutoUpdate.exe call the files above).

You are not affected if:

- you type the commands on the server yourself (when the confirmation message appears, you can answer it there),
- you run the file above yourself while watching the screen (the same),
- you update by replacing the files with the zip,
- the site's `.env` does not have `APP_ENV=production` (a test site, for example).

## Why it stopped
From a version partway through the 7.2 line (7.2.5 has it), when `php artisan exment:update` runs on a production site (a site whose `.env` says `APP_ENV=production`), Exment asks "Update its database now?" before changing the database.

When the file runs automatically, there is nobody to answer. Then Exment prints this message and **ends without changing the database**:

~~~
This site is in production (APP_ENV=production). To update its database without a terminal, run: php artisan exment:update --force
~~~

`--force` means "go ahead without asking".  
The files from before December 14, 2026 do not add `--force`, so when they run automatically, they stop here. The new files published on December 14, 2026 (line 2 says `v1.4.0`) add `--force`.

On Exment 6.2, 7.0 and 7.1, `exment:update` has no `--force` option (these versions go ahead without asking). The files whose line 2 says `v1.4.0` add `--force` on these versions too, so they print `The "--force" option does not exist.` and stop just before the database update. On these versions, use a file whose line 2 says `v1.4.1` or later (it adds `--force` only on the versions that have it). The file for Windows (ExmentUpdateWindows.bat) is still `v1.4.0`: it is being checked. On Windows, update sites on 6.2, 7.0 and 7.1 by the commands. Also, on a production site (`APP_ENV=production`), `exment:update` of these versions ends as a success even when its inner `migrate` is refused (when it runs automatically). `v1.4.1` then runs `php artisan migrate --force`, and at the end checks that no database update is left.

- The old files still print `Finish Update!` at the end, so it looks as if the update worked.
- If you use the auto update (ExmentAutoUpdate.bash and so on), it does not fix itself the next day: the program is already the new version, so it decides "there is no new version" and does nothing.

## How to tell if it stopped
It stopped if either of these applies:

- The record (log) of the automatic update contains `exment:update --force`.
- The record of the automatic update contains `The "--force" option does not exist.` (Exment 6.2, 7.0 and 7.1).
- `php artisan migrate:status` shows `Pending` (a database update is left; on sites with Exment 6.2, 7.0 or 7.1, the record of the batch may show `Command cancelled`).
    - On a Linux server set up as in [Auto update](/update_auto), the record is `storage/logs/ExmentAutoUpdate.log`.
- Line 2 of the file you run automatically says `v1.3.0` or an older number (`###v1.3.0` on Linux, `rem v1.3.0` on Windows).

> "Current Version" under "System Setting" → "System version information" shows the version of the program. It shows the new version even when the update stopped, so it cannot tell you on its own.

If you are not sure, do "How to fix it" below. Doing it on a site that did not stop causes no problem.

## How to fix it (once)
1. **Download the new file and overwrite the old file on the server.**

    In the Exment folder (where the file `artisan` is), overwrite the file you use.

    ~~~
    # Linux example (for Sakura Internet or Xserver, use that file name)
    cd /var/www/exment
    cp ExmentUpdateLinux.sh ExmentUpdateLinux.sh.old
    wget -O ExmentUpdateLinux.sh https://exment.net/downloads/cmd/ExmentUpdateLinux.sh
    chmod 775 ExmentUpdateLinux.sh
    ~~~

    On Windows, download [ExmentUpdateWindows.bat](https://exment.net/downloads/cmd/ExmentUpdateWindows.bat) and replace the old file in the Exment folder.

    - If you had changed `composer_path` (where composer is) or `home_path` (the home folder on Xserver) in the old file, write the same in the new file (in the example above, the old file is kept as `ExmentUpdateLinux.sh.old`).
    - Check that line 2 of the new file says `v1.4.0` or later (`v1.4.1` or later for sites on Exment 6.2, 7.0 and 7.1; for Windows, see above).

2. **Run it once yourself.**

    In the same folder, run:

    ~~~
    # Linux (ExmentUpdateLinuxSakura.sh on Sakura Internet, ExmentUpdateLinuxXserver.sh on Xserver)
    sh ExmentUpdateLinux.sh

    # Windows (in the Command Prompt, after moving to the Exment folder)
    ExmentUpdateWindows.bat
    ~~~

    Instead of running the file, you may run this command once (it only updates the database):

    ~~~
    php artisan exment:update --force
    ~~~

    On Exment 6.2, 7.0 and 7.1, run `php artisan exment:update` without `--force`. On a production site it asks "Are you sure you want to run this command?" with "● No" selected: press `y`, check that "● Yes" is selected, then press Enter (Enter alone leaves the database as it is). When nobody can answer (cron and so on), run `php artisan exment:update` and then `php artisan migrate --force` (in this order: `exment:update` of 7.0 and 7.1 records the Laravel tables that already exist before it migrates). In both cases, check at the end that `php artisan migrate:status` shows no `Pending`.
    The update batch (v1.4.1) runs `exment:update` once more at the end, to be safe (the part after its migrate, with the new tables). When you do it by hand, this is not normally needed.

3. **Check the result.**

    - No error in red is shown.
    - Exment opens in the browser and works as usual.
    - "Current Version" under "System Setting" → "System version information" is the new version in the [release notes](/release_note).

From now on, the automatic update also goes to the end.

## In the coming versions
- From 7.3.12 and 7.2.16 (released on December 14, 2026) and 8.0, Exment updates the database without `--force` also when it runs automatically.
- Even so, if your site has stopped now, do not wait for those versions: do the fix above once. Until you do, the database stays at the old version.
- If it does not work, please [contact us](https://exceedone.co.jp/contact-us/) with the message shown.

## Related pages
- [Update](/update)
- [Auto update](/update_auto)
- [Release notes](/release_note)
