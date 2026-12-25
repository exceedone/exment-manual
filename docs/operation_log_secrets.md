# Secret values left in the operation log
The "Operation log" of older versions of Exment may still hold secret values that should have been masked. This page explains what may be there and what to do. It is for system administrators.

System administrators, who can open the "Operation log" page, and people who can open the database or a backup file can see them. **On a site where "Use Role Management" is off, the menu entries for administrators are shown to every user who logs in. The operation log, too, can be seen by all of them.** After the update the secrets are masked in new entries. Who can open the page does not change, so on a site where role management is off the old entries stay visible to all users until you delete them. We recommend turning "Use Role Management" on.

## Which sites are concerned
| Version | What may be there |
|---|---|
| 6.2 and earlier | Everything under "6.2 and earlier" below |
| 7.0, 7.1, 7.2 | "7.0 to 7.2" below |
| 7.3.0 to 7.3.13 | Sites on which "Keep the input in the logs" was on: the Webhook URL of the notification settings (masked since 7.3.14) |
| 7.3 | Sites that turned on "Keep the input in the logs" and shortened the list of masked names (`operation_log.mask_columns`): the secrets taken out of the list |
| Sites updated from an earlier version | The entries from before the update hold what the version of that time kept |

After the update to v6.2.24, v7.0.10, v7.1.7, v7.2.19 or v7.3.22, new entries do not hold the values above.

### 6.2 and earlier
- **Kept as they are**
    - Secrets saved in the system settings, the login settings, the plugins, the API settings and the notification settings: the mail password, the private key of SAML, the secrets of OAuth and reCAPTCHA, passwords and keys of the database or the API of a plugin, the secret of the API settings, Webhook URLs
    - On sites that use the API: the client secret (client_secret) and the API key that other systems send each time they get a token
- **Kept in part**: a part of the password of people whose password has a double quote (") in it, when they logged in (also after a typing mistake) or changed the password. Passwords without a double quote were not kept.

### 7.0 to 7.2
- Also with the settings as they are at first: the Webhook URL of the notification settings
- Only on sites that shortened `operation_log.mask_columns` or `operation_log.mask_columns_by_uri` in `config/exment.php`: the secrets taken out of the list (the mail password, the key of the CRUD API of a plugin, the private key of SAML, the secrets of OAuth and reCAPTCHA, the secrets sent to get an API token, and so on)

## What to do, in this order
### 1. Update first
Update to the latest version of your line ([Update](/update)). **If you change a secret before the update, the new one goes into the log again.**

### 2. Renew the secrets
Renew those of the values above that you use.

- When you change a secret or a key of the API, change it at the same time in the systems that use it. Otherwise they can no longer connect.
- Get a new Webhook URL from the service that receives the notifications.
- When you change the key of SAML, the registration at the identity provider (Entra ID, for example) changes too. Until both fit, nobody may be able to log in. Agree on a time with the administrator of the identity provider and change both together.

### 3. Tell your users (sites that have used 6.2 or earlier)
Send a notice like this. Nobody needs to tell their password to anyone.

> If your password has a double quote (") in it, please change it. If you use the same password for another service, change it there too.

### 4. Delete the old operation log
**A site that used v7.2.18, v7.1.6, v7.0.9, v6.2.23 or earlier with "Use Role Management" off: before you delete it**, look whether somebody you do not expect took a backup. The "Operation log" page ([how to open it](/logs?id=confirmation-method)) may still have lines whose path contains `backup/download`. Such a line is a hint who took a backup and when. **But when there is no such line, this does not prove that nobody took one:** on a site where role management is off every user can delete the operation log, and lines removed by the automatic deletion are missing too. If you are worried, do "2. Renew the secrets" above. After the deletion you can no longer tell.

<span class="red bold">The operation log says who did what and when. If your company needs it, for an audit for example, ask the person in charge before you delete it.</span> To keep it, export it first and store the copy in a locked place (the copy holds the same values).

**With the command (6.2.10 or later, 7.0.0 or later)**

~~~
php artisan exment:log-clear --force
~~~

It deletes **all** entries of the operation log, those of today too. Once, right after the update, is enough.

**On the page (when you cannot use commands; 6.2.10 or later, 7.0.0 or later)**

This deletes all operation logs up to the day before yesterday, not only the entries that hold secrets. If your site keeps them for long, export them first.

1. Under "Auto-delete operation logs" on the "Operation log" page, write down the settings as they are now. When it is off, the other fields are not shown: write down that it was off, then turn the switch on. The fields appear; write down "Log retention period (days)" and the others (do not save yet).
2. Turn "Auto-delete operation logs" on and set "Log retention period (days)" to 1. Make "Run day of week", "Run month", "Run day", "Run hour" and "Run minute" all empty, then save (when one is filled in, the deletion runs only at a time that fits it). A field that has a value becomes empty and shows "All" when you press the "×" at its right.
3. Two days after the update, check that the entries up to the day of the update are gone.
4. Put back the settings you wrote down. If it was off, save in two steps: (1) leave it on, put "Log retention period (days)" back to the number you wrote down, and save; (2) turn "Auto-delete operation logs" off and save. If you only turn it off, the number of days stays 1, and old entries are deleted the next time it is turned on.

The automatic deletion is done when `php artisan schedule:run` in cron runs at minute 0 of an hour. On a site where cron does not run at minute 0 (for example, only at minute 15), nothing is deleted. In that case, press "Filter" on the "Operation log" page, fill in both a start day and the day of the update in "Created At", and press "Search". Tick the box at the top of the table, press the "▼" at the right of "… items selected", choose "Batch delete", and press "Confirm". Each time, only the entries of the page shown are deleted. Repeat until none are left.

On a 7.3 site that uses "Tamper detection of the logs", do not use "Batch delete". The deleted rows are found as "Deleted", and the administrators are notified every night. Use the command above, or let cron run at minute 0 of each hour too and use "Auto-delete operation logs". When the notices already come after a batch delete, they stop once one of these two has deleted the entries up to the date of the deleted rows.

**Only a part of the entries (when you can work on MySQL directly)**

This deletes only the entries of the pages that can hold secrets. Write the time of the update as the "Operation log" page shows times. On a site whose URLs have no `admin`, leave out `admin/`.

~~~sql
-- 1. Take a backup first (and delete it safely when you are done)
-- 2. Count
SELECT COUNT(*) FROM admin_operation_log
WHERE method <> 'GET' AND created_at < '(time of the update)'
AND (path LIKE 'admin/system%' OR path LIKE 'admin/login_setting%' OR path LIKE 'admin/plugin%' OR path LIKE 'admin/api_setting%' OR path LIKE 'admin/notify%' OR path LIKE 'admin/workflow/%/notify%' OR path LIKE 'admin/formpublic/%' OR path LIKE 'admin/oauth/%' OR path LIKE 'admin/meili_setting%');
-- 3. Delete with the same condition
DELETE FROM admin_operation_log
WHERE method <> 'GET' AND created_at < '(time of the update)'
AND (path LIKE 'admin/system%' OR path LIKE 'admin/login_setting%' OR path LIKE 'admin/plugin%' OR path LIKE 'admin/api_setting%' OR path LIKE 'admin/notify%' OR path LIKE 'admin/workflow/%/notify%' OR path LIKE 'admin/formpublic/%' OR path LIKE 'admin/oauth/%' OR path LIKE 'admin/meili_setting%');
~~~

- In the entries of 6.2 and earlier, a part of passwords with a double quote is also in the rows of the login page and of the pages of users. To delete those too, run it without `AND (path LIKE ...)`: then all rows other than GET are deleted.
- On a 7.3 site that uses "Tamper detection of the logs", deleting rows with SQL makes a notice to the administrators every night. Use the command above instead.

**7.3 sites that use the archive of "Log Management"**

The deleted entries go into the files of the archive (`storage/app/log_archive/operation_log/`, or the S3 you set). Delete those files too, or move them to a place that only few people can open. There is one file for each month, so deleting a file also deletes the other entries of that month.

### 5. Look through your backups
The backup files hold the same values. Delete those you do not need. For the others, check where they are kept and who can open them.

If you collect the operation log in another place, by the API or by exports, delete those copies too, or move them to a place that only few people can open.

## Questions
**Q. Can I keep the old log once the secrets are renewed?**  
A. For a renewed secret, the value in the old log is of no use any more. Decide with two things in mind: parts of passwords may be there, and some people use the same password for other services.

**Q. Does the update mask the old entries too?**  
A. No. The old entries do not change. They are in the backups as well, so renewing the secrets matters most.
