# If you used the easy installer: check where Exment is
There is something to check if you installed Exment with the easy installer (exment-installer.php) from November 28, 2026 to December 30, 2026.  
Depending on the settings of the server, Exment (the folder with the program, the settings and the attached files) may be in a place that is open to the web. The password of the database and the files attached to the records could then be read from outside.

The present exment-installer.php (1.0.1 or later) has this fixed.

## Who this is for
This concerns you if both are true:

- You installed Exment with the easy installer in the period above
- The published folder (the folder for files that can be seen on the web) of the domain (or subdomain) of Exment is a folder **inside** `www` or `public_html` (for example `www/site`), or the server does not allow writing outside the published folder

If you are not sure, "1. See where Exment is" below tells you.  
Sites installed with the steps for SSH, Docker or Linux are not concerned.

## 1. See where Exment is
1. With FTP or the file manager of the server, open `index.php` in the published folder of Exment.
2. Look at the line `$exmentApp = '…';` near the top. `…` is the folder of Exment.
    - Even if the comment just above it says "outside", go by the path between the quotes in `'…'`.
    - If there is no such line, you have opened another file, or Exment was installed in another way than the easy installer.

**If a name such as `www` or `public_html` appears anywhere in the path, Exment is "inside".** It is also "inside" when the published folder of Exment is `www/site` and Exment is in `www/exment`.

- On some servers the published folder has another name, such as `htdocs`, `httpdocs` or `web`.
- It is also "inside" when Exment is in the folder that holds the `index.php` of step 1.
- If the path starts with `/var/www/`, do not count that first `www`. It is "inside" if a name such as `html` or `httpdocs` comes after it.

| The path of Exment | What to do |
|---|---|
| No name of a published folder appears anywhere in it, for example `/home/(account)/exment` | **All is well. You are done** |
| The name of a published folder appears in it, for example `/home/(account)/www/exment` | Go on to 2 |

## 2. Check whether it can be seen from outside
Open this address with the other domains you use on the same server. Check also with the domain that came with your contract (the initial domain, for example `(server ID).xsrv.jp` at Xserver or `(account).sakura.ne.jp` at SAKURA internet). `exment` is the part of the path you saw in 1 that comes after the published folder.

`https://(another domain)/exment/composer.json`

When Exment is inside the published folder of its own domain (example: `www/site/exment-app`), check with that domain too. Example: `https://(domain of Exment)/exment-app/composer.json`

- **A text that starts with `{` is shown, or the download of `composer.json` starts**: it can be seen from outside. Do both 3 and 4.
- **An error such as 403 or 404, or a "not found" page**: it cannot be seen by that domain. Check your other domains too. Even if none shows it, do the move in 3.

If none of the domains shows it, 4 is not required. If you used another domain before, or if you are worried, do change them.

<span class="red bold">Use only `composer.json` for this check.</span> If you open other files, secret values can stay in the history of the browser.

## 3. Move Exment out of the published folder
Exment cannot be used during this work. Do it when nobody uses the site.

If you can, make a [backup](/backup) first and download it. It holds important data, so keep it in a place that only you can see.

1. Stop the scheduled task (cron) of Exment in the control panel of the server. If you have not set one, skip this step.
2. Move the folder of Exment **out of** the published folder. Example: `/home/(account)/www/exment` → `/home/(account)/exment_site`. If a folder of that name is there already, use another name. Use "rename" or "move" of the FTP software; do not download it and upload it again (hidden files can be left out). If the server does not let you move it out by FTP either, please [contact us](https://exment.net/en/inquiry/).
3. In the moved folder, open `bootstrap/cache` and delete the files that end in `.php` (they are made again by themselves).
4. In the `index.php` you opened in 1, change `$exmentApp = '…';` to the new place, and save. Example: `$exmentApp = '/home/(account)/exment_site';`. Keep the `'` and the `;`.
5. Change the place written in the scheduled task (cron) too, and start it again. If you have not set one, skip this step.
6. Open Exment, and check that you can log in and open a file attached to a record.
7. Open the address of 2 again, and check that it gives an error.

<span class="red bold">If it does not work, do not put the folder back.</span> It would be open to the web again. Please [contact us](https://exment.net/en/inquiry/).

## 4. Change the passwords and the key
If it could be seen in 2, change them even if you do not know whether anyone read them. Finish 3 first.

| What | How |
|---|---|
| The password of the database | Change it in the control panel of the server, and at once set the same value in `DB_PASSWORD` of `.env` |
| Other passwords in the settings of Exment (mail and so on) | Change each one at its service, and set the same value in Exment. For mail, change it on the [email sending settings](/mailsend_setting) page. If it is written in `.env`, change `MAIL_PASSWORD` |
| The key for encryption (`APP_KEY` of `.env`) | With Exment 7.3.3 or later, by SSH. <span class="red bold">Do not rewrite the value of the key by hand.</span> Saved values could no longer be read |

`.env` is the settings file of Exment, in the folder you moved in 3. Open it by FTP, write the new value after `DB_PASSWORD=` and so on, and save. If you do not see it, set the FTP software to show hidden files. When you are done, delete the `.env` you downloaded to your own computer.

You can change the passwords of the database and of mail without SSH. To change the key for encryption, you need SSH. If you cannot use SSH, leave the key as it is and please [contact us](https://exment.net/en/inquiry/).

The steps are in [When a secret may have leaked](/secret_leak).

The backups (zip) that remain in the folder of Exment also hold data and settings. If it could be seen from outside, check the access logs for access to `.zip` files too. If there is any, or if no logs remain and you cannot tell, please [contact us](https://exment.net/en/inquiry/).

If the server keeps access logs (the record of which addresses were opened), look for lines with an address that starts with `/exment/` (the name you saw in 1) and the result "200" (it could be read). If there are any besides your own check of `composer.json`, take it that the files were read, and follow the steps above.

If the steps are difficult, please [contact us](https://exment.net/en/inquiry/).

## Next pages
- [When a secret may have leaked](/secret_leak)
- [Easy install (rental server)](/install_rental_easy)
