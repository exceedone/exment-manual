# If you used the easy installer: check where Exment is
There is something to check if you installed Exment with the easy installer (exment-installer.php) from November 28, 2026 to December 30, 2026.  
Depending on the settings of the server, Exment may be in a folder that is open to the web. The password of the database and the files attached to the records could then be read from outside.

The present exment-installer.php (1.0.1 or later) has this fixed.

## Who this is for
This concerns you if both are true:

- You installed Exment with the easy installer in the period above
- The published folder of the domain (or subdomain) of Exment is a folder **inside** `www` or `public_html` (for example `www/site`), or the server does not allow writing outside the published folder

If you are not sure, "1. See where Exment is" below tells you.  
Sites installed with the steps for SSH, Docker or Linux are not concerned.

## 1. See where Exment is
1. With FTP or the file manager of the server, open `index.php` in the published folder of Exment.
2. Look at the line `$exmentApp = '…';` near the top. `…` is the folder of Exment.

| The folder of Exment | What to do |
|---|---|
| Outside the published folder (`www`, `public_html` and so on), for example `/home/(account)/exment` | **All is well. You are done** |
| Inside the published folder, for example `/home/(account)/www/exment` | Go on to 2 |

On some servers the published folder has another name, such as `htdocs`, `httpdocs` or `web`.

## 2. Check whether it can be seen from outside
Open this address with another domain of the same server (such as the first domain of the account). `exment` is the part of the folder you saw in 1 that comes after the published folder.

`https://(another domain)/exment/composer.json`

When Exment is inside the published folder of its own domain (example: `www/site/exment-app`), check with that domain too. Example: `https://(domain of Exment)/exment-app/composer.json`

- **A long text is shown**: it can be seen from outside. Do both 3 and 4.
- **An error such as 403 or 404**: it cannot be seen by that domain. Check your other domains too. Even if none shows it, do the move in 3.

<span class="red bold">Use only `composer.json` for this check.</span> If you open other files, secret values can stay in the history of the browser.

## 3. Move Exment out of the published folder
Exment cannot be used during this work. Do it when nobody uses the site.

1. Stop the scheduled task (cron) of Exment in the control panel of the server.
2. Move the folder of Exment **out of** the published folder. Example: `/home/(account)/www/exment` → `/home/(account)/exment_site`. If a folder of that name is there already, use another name. Use "rename" or "move" of the FTP software; do not download it and upload it again (hidden files can be left out). If the server does not let you move it out by FTP either, please [contact us](https://exment.net/en/inquiry/).
3. In the moved folder, open `bootstrap/cache` and delete the files that end in `.php` (they are made again by themselves).
4. In the `index.php` of step 1, change `$exmentApp = '…';` to the new place, and save.
5. Change the place written in the scheduled task (cron) too, and start it again.
6. Open Exment, and check that you can log in and open a file attached to a record.
7. Open the address of 2 again, and check that it gives an error.

<span class="red bold">If it does not work, do not put the folder back.</span> It would be open to the web again. Please [contact us](https://exment.net/en/inquiry/).

## 4. Change the passwords and the key
If it could be seen in 2, change them even if you do not know whether anyone read them. Finish 3 first.

| What | How |
|---|---|
| The password of the database | Change it in the control panel of the server, and at once set the same value in Exment |
| Other passwords in the settings of Exment (mail and so on) | Change each one at its service, and set the same value in Exment |
| The key for encryption | With Exment 7.3.3 or later, by SSH. <span class="red bold">Do not rewrite the value of the key by hand.</span> Saved values could no longer be read |

The steps are in [When a secret may have leaked](/secret_leak).

If the server keeps access logs, look for lines with an address that starts with `/exment/` (the name you saw in 1) and the result "200". If there are any besides your own check of `composer.json`, take it that the files were read, and follow the steps above.

If you cannot use SSH, or the steps are difficult, please [contact us](https://exment.net/en/inquiry/).

## Next pages
- [When a secret may have leaked](/secret_leak)
- [Easy install (rental server)](/install_rental_easy)
