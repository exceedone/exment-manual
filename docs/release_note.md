# Release notes
* Click [here](/patch_weakness) for the patch / vulnerability list.

## v7.3.23 (2026/12/29)
<span class="red bold">A workflow could sometimes not be approved when a notification has a "Target view". This is corrected. It is the only change on top of v7.3.22.</span>

**What is corrected**

Only approving fails: it ends in an error and the page comes back as it was, while sending back and rejecting work. The workflow status of the record does not change. This can happen on sites where a notification on creating or updating data has a "Target view" ([#3526](https://github.com/exceedone/exment/issues/3526)).

- After the update, approving works with the notifications and the workflows as they are set now.
- If you took the "Target view" away to be able to approve, set it again after the update.
- **Versions 7.2 and older have the same problem. It will be corrected in their next releases.** Until then, approving works when you take the "Target view" away from the notification on creating or updating data. Meanwhile the data is not narrowed by the view, so more notifications are sent than before.

If your site is on v7.3.21 or older, please also read the release notes of [v7.3.22](https://github.com/exceedone/exment/releases/tag/v7.3.22): it contains security fixes and things to check after the update.

#### How to update

1. Take a backup (also of `.env`).
2. **Sites on 7.3.12 or later:** run the two steps one at a time, in the folder of Exment.

   **Step 1**

   ```
   composer update
   ```

   - If it stops with "tecnickcom/tcpdf" and "affected by security advisories", go on to step 2 (step 2 corrects the setting and updates).
   - If it stops with "robrichards/xmlseclibs" and "affected by security advisories", run `composer update exceedone/exment -o`, then go on to step 2. Only Exment is updated; the other packages stay on the version they have.
   - If it stops for another reason, do not go on to step 2: read the message.
   - Even when step 1 succeeds, always go on to step 2 (on some sites, such as those installed from an older zip, step 1 does not bring the version up).

   **Step 2**

   ```
   php artisan exment:update
   ```

   - Step 2 may take a few minutes. When composer.json or the packages need fixing (for example when step 1 stopped with "tecnickcom/tcpdf"), the site shows a maintenance page (503) meanwhile (nearly 2 minutes on sites with much data in "Store encrypted" columns), and may answer an error for a moment: update at a time when nobody uses it.
   - If the update is cut off (the window was closed, the connection was lost), run it again from step 1. If the maintenance page (503) stays, `php artisan up` ends it. If `php artisan` itself fails, run step 1 first.
   - In that case step 2 also corrects a version fixed in composer.json and the like, and runs composer itself. If composer fails, composer.json and composer.lock are put back and the page says so (the folder vendor may be half updated: the steps to put it back are shown).
   - If step 2 stops and names "robrichards/xmlseclibs", run `composer update exceedone/exment -o` and then `php artisan exment:update --no-composer`. To this version, update with the steps above, not with `php artisan exment:upgrade` (it can stop for the same reason).
   - Check the version after step 2 (point 5).
3. **Sites on 7.3.11 or older:** follow the quick table of [Updating Exment](/update_vs_upgrade).
4. **Sites installed from the zip, on servers where commands of composer cannot be used:** always follow the steps in "D. Replacing the files with the zip" in [Update](/update). The zip is the one of 7.3.23, `exment_v7_3_23.zip` (the 7.3 row of https://exment.net/download/).
   - **Do not unpack the zip over the present folder, nor next to it:** the zip has its own `.env`, which would overwrite the settings of the database and `APP_KEY` of your site, and its folder is called `exment`.
   - In short: unpack the zip in another folder (such as `/tmp`), delete the `storage` of the unpacked folder, copy into it the present `storage` (as a whole), `.env`, `app/Exment` and `app/Admin` (if there are) and your own files of `public` and `config`, then swap the folders and run `php artisan exment:update`.
   - A site with packages added with composer (SAML, LDAP, S3...) uses the composer way.
5. Check the version: log in as a system administrator → "System Setting" → "System version information" → "Current Version" shows 7.3.23.

If the version does not go up, see [Updating Exment](/update_vs_upgrade). This is an update within 7.3; it does not move the site to 8.0.

This version has no migration: the form of the tables does not change. After the update, restart the queue workers if you use them (for example `php artisan queue:restart`).

Full list: https://github.com/exceedone/exment/compare/v7.3.22...v7.3.23

## v7.3.22 (2026/12/28)
<span class="red bold">Security fixes, and fixes for cases in which data could be lost. Also: a change that somebody else saved meanwhile is no longer overwritten after a file is deleted, records with more than 100 rows are calculated correctly, and a save without an answer or a file that did not arrive is told on the page. On top of v7.3.21.</span>

**This version contains security fixes. Please update soon**, especially sites that use public forms, notification mails in HTML, columns with "Store encrypted", or API keys limited to some tables.

**New versions of official plugins come out on the same day.** Sites that use ExmentPM, Support Desk or Groupware and have columns of their tables set to "Store encrypted" should **update Exment and all of these plugins that they use**: [ExmentPM 1.15.4](https://github.com/exceedone/exment-plugins/releases/tag/ExmentPM-v1.15.4), [Support Desk 1.3.7](https://github.com/exceedone/exment-plugins/releases/tag/ExmentSupportDesk-v1.3.7) and [Groupware 0.6.6](https://github.com/exceedone/exment-plugins/releases/tag/ExmentGroupware-v0.6.6). The order does not matter, but with only some of them updated the corrections are not complete: all of them are needed (the pages of Groupware also show values of ExmentPM).

#### After the update

The main points by site (details below):

| Your site | What to do |
|---|---|
| Every site | Reload the pages that were open (F5). Restart the queue workers, if you use them |
| Sent invoices with "Tax included" | Compare the total in the PDF you sent with the total on the screen |
| Has quotations, orders, delivery notes or invoices with only a total typed by hand | Put in one line before you save them |
| Uses documents that get their number automatically | Look in the list for documents without a number |
| Has columns with "Store encrypted" | Look for records whose value became empty. Update ExmentPM, Support Desk and Groupware too, if you use them |
| Has such columns, and has ever turned on "Keep the input in the logs" | Run `php artisan exment:encrypt-column --all --logs` |
| Uses the archive of data or logs | Turn off "Data archive" in "Feature Management" |

- Pages that were open since before the update keep the old behaviour until they are reloaded (F5). Reload them.
- **When you print an invoice with "Tax included" again after the update:** for an invoice you issued before, the total on the paper you print again and in a mail you newly send may differ from the earlier paper (the new figure is the right one). To check the invoices you have already sent, see "Amounts of invoices ("Tax included")" below.
- **Quotations, orders, delivery notes and invoices that have only a total typed by hand, and no lines (or only lines with empty or 0 amounts):** the next save makes the total 0 (also when only the note is changed). Until the corrected version is released, put in one line first: any item name (for example "Set"), quantity 1, the former subtotal (without tax) as the unit price, and the former tax rate. Then check the total (it may differ by 1 yen). Use the total as the unit price with the tax rate "0% (exempt)" only when no tax applies (otherwise the tax on the paper is 0, and the invoice is wrong).
- **Sites that come from 7.2 or older and use the quotations of the sales template:** when the total typed by hand differs from the total of the lines, the next save replaces it with the one calculated from the lines (with tax when the lines have a tax rate; an empty tax rate counts as 0%). The update alone changes nothing. If you want to keep an amount, write it down before you save the quotation.
- The total it had before can sometimes be seen: open the document and press an earlier date and time in "Update History" at the bottom. Correct the lines so that they give that amount (if there are no lines, put in one line as described above). If you only type the total again, saving replaces it with the one calculated from the lines. Do not use "Restore This Revision" (everything changed after it is undone, too).
- **Quotations, orders, delivery notes and invoices restored from the trash:** when the lines have amounts, the total becomes 0. Open the document and save it once: the total is calculated again from the lines (a total retyped by hand does not come back). When there are no lines, the total is still there, but the next save makes it 0: put in one line before you save. When the amounts of all lines are empty or 0, the total becomes 0 and does not come back by saving. We will correct this in a later version.
- **Before you delete a user or take out a choice that is in use:** when a record with that value is opened and saved later, the field may become empty. Until the corrected version is released, do not delete the user of a person who has left; only stop the sign-in (for people who sign in with a password of Exment: edit the user in "Login user" and set "Login Authorization Granted" to NO; for people who sign in with SSO: on the SSO side). Leave the choice in the settings of the column, or correct the records that have the value before you take it out.
- **Sites that use the archive of data or logs:** when an error occurs, for example, the exported file, the deleted rows, attached files and comments may be lost. Also in a run that finished, attached files that could not be read and changes made during the archive may be lost. Until the corrected version is released, turn off "Data archive" in "Feature Management" (the automatic archive at night then does not run, either). The same happens when you run it by hand.
- **Sites whose unit price column in the lines of quotations, invoices and so on takes decimals:** the unit price is rounded to whole yen before it is multiplied by the quantity, so the amount may be wrong (for example, 10.5 yen × 100 becomes 1,100 yen). Please check the amounts of the lines (also in the invoices made by "Invoice schedules"). We plan to correct this in a later version.
- **Documents that get their number automatically, such as quotations and invoices:** when several people save them at the same time, one may be left without a number (mostly at the beginning of a month). Please look in the list for documents without a number (for invoices: open "Filter", tick "Empty" of "Invoice No." and press "Search"). Open such a document and save it: it gets the next number of the month of its date (the order of the numbers then differs from the order in which the documents were made). We will correct this in a later version.
- v7.3.21 and earlier may have saved some records without a word in a wrong state. The update does not repair them; please look at:
  - Records with more than about 100 rows whose total people can type in: the total may not match. Open the record, change the quantity of one row to another number, then back, and save.
  - Records whose file is gone: when a file did not arrive whole (too large for the server, or no room on the server), the record was saved without it, and the file it had before was deleted. Attach the file again.
  - Columns that allow no duplicates: there may already be two records with the same number or day in another spelling (`1000` and `1,000`, `2026-01-12` and `2026/01/12`). Please correct one of the two. Until then, a record can still be saved, or imported one at a time, as long as that value is not changed; but the save writes the value in its usual form (`0777` becomes `777`), so that both records then have the same value, and from the next time on even a change of only the memo is refused. An import file that has both of them is refused from the start.

**Sites that use columns with "Store encrypted"**
**Look for records whose value became empty on the edit page (v7.3.0 to v7.3.21).** After a column was changed to "Store encrypted", and before the values already there were converted, saving the edit page with that field left empty could remove the value, although the page said that an empty field keeps the present value. The same with the rows of a child table saved on the page of the parent, and in the edit window of the kanban.
- How to find them: make a view, and in its View Filter choose the encrypted column with the condition "Empty". It lists the records without a value (the search of the list cannot find them). Records that were always empty are in it too, so see whether the history of the record has the value before.
- How to bring them back: after the update, go back to the version before with "Restore This Revision" in the history of the record (also when another value was entered since). Later changes to other columns of the record go back too. For a table that keeps no history, use a backup.

**Values that were stored without encryption are encrypted by the update itself.** The values of columns with "Store encrypted" could be stored in the database without encryption (the pages showed them masked all the same) by: rewriting with `exment:fix-decimal-notation` (v7.3.20 and v7.3.21), your own plugins and programs that save with `saveQuietly()` or the like, deleting old attachments, the automatic deletion of the trash, and the operation log when "Keep the input in the logs" is on.
- The update corrects the records and their history, and shows how many.
- **A site on which "Keep the input in the logs" has ever been on should also run `php artisan exment:encrypt-column --all --logs` after the update.** The update alone does not correct the values in the operation log; this command changes them to `***`. On a site that uses "Tamper detection of the logs" it stops unless you add `--force`; with it, the check reports the changed entries, and it goes on reporting them: note down their number.
- To see only how many are left, run `php artisan exment:encrypt-column --all --check`. If some are in the kept rows of the trash, correct them with `--all --archives`.
- When the update or the command says "entries of the history were left as they are" with numbers (revisions.id), these entries of the change history would be too long for the database once they are encrypted. They still hold the value from before the encryption: delete them if you do not need them. A single entry cannot be deleted on the screen. Take a backup, then delete the rows with these numbers as `id` in the table `revisions` of the database.
- **Entries of the change history that were very long and were cut off when they were saved (more than about 64 KB each) cannot be checked in this version.** They are not reported with a number either. Values from before the encryption may be left in the database and in backups.
- **Backups taken before the update may still hold values without encryption.** Check where they are kept and who can open them.
- A site that chose an encrypted column for a Webhook in JSON sent the value as it is. Delete what the receiver has kept, if needed.
- On some pages, people who can see the record could get the value without the mask.

**Restart the queue workers after the update** (`php artisan queue:restart`, for example): a worker that was running before keeps the old behaviour. On a server with PHP-FPM, restart PHP-FPM too.

**The command that rewrites decimal and currency values**
In the notes of v7.3.20 we asked you to run `exment:fix-decimal-notation` only with `--dry-run` for now. **From this version on you may rewrite the values.**
1. Take a backup and update to this version.
2. Run `php artisan exment:fix-decimal-notation --all --restore-from-revisions --dry-run` and check the list for rows that were set to 0 on purpose.
3. When it is right, run it again without `--dry-run`.

A site that has already rewritten the values with v7.3.20 or v7.3.21 does not need to do it again (encrypted columns are corrected by the update, see above).

**Sites on which "Use Role Management" is off**
On a site where "Use Role Management" is off, every user can do every operation. When several people use the site, turn it on (first choose a system administrator in the system settings, and decide the roles and give them to the users). Details: [Permissions](/permission) in the manual.
- A site that came from 7.2 or earlier with it off: see also "The backup page and "Use Role Management"" of [v7.2.19](https://github.com/exceedone/exment/releases/tag/v7.2.19).

**Secret values in the operation log**
The operation log of v7.3.21 and earlier may still hold secret values. System administrators, and people who can open the database or a backup, can see it. **On a site where "Use Role Management" is off, the menu entries for administrators are shown to every user who logs in. The operation log, too, can be seen by all of them.** People who are not logged in cannot see it. From this version on, the secrets are masked in new entries. Who can open the page does not change, so on a site where role management is off the old entries stay visible to all users until you delete them. We recommend turning "Use Role Management" on. How to open the page of the operation log: [Confirmation Method](/logs#confirmation-method) on the page "Log" of the manual.

This concerns the following sites.
- Sites on which "Keep the input in the logs" was on in v7.3.0 to v7.3.13: the Webhook URL of the notification settings (masked since v7.3.14)
- Sites that turned on "Keep the input in the logs" and shortened the list of masked names in `config/exment.php` (`operation_log.mask_columns`): the secrets taken out of the list
- Sites that came from 7.0 to 7.2 (the entries from before the update): the Webhook URL of the notification settings
- Sites that came from 6.2 or earlier (the entries from before the update): these hold the most, so please see "What to do" under "Secret values in the operation log" of [v6.2.24](https://github.com/exceedone/exment/releases/tag/v6.2.24). For the update, this 7.3.22 is enough.

**Please do this in this order.**
1. Update to this version first. If you change a secret before the update, the new one goes into the log again.
2. Renew the values above that you use. Get a new Webhook URL from the service that receives the notifications. When you change a key, change it at the same time in the systems that use it.
3. If you like, delete the old operation log: `php artisan exment:log-clear --force`. **It deletes all entries, those of today too.** Ask first when your company needs them, for an audit for example. On a site that uses the archive of "Log Management", the deleted entries go into the files of the archive: delete those files too, or move them to a place that only few people can open.
4. The backups hold the same values. Check where they are kept and who can open them. If you collect the operation log in another place, by the API or by exports, delete those copies too, or move them to a place that only few people can open.
- A site that came from 7.0 to 7.2: see also "Secret values in the operation log" of [v7.2.19](https://github.com/exceedone/exment/releases/tag/v7.2.19).
- The steps in full: [Secret values left in the operation log](/operation_log_secrets) in the manual

#### How to update

1. Take a backup (also of `.env`).
2. **Sites on 7.3.12 or later:** run the two steps one at a time, in the folder of Exment.

   **Step 1**

   ```
   composer update
   ```

   - If it stops with "tecnickcom/tcpdf" and "affected by security advisories", go on to step 2 (step 2 corrects the setting and updates).
   - If it stops with "robrichards/xmlseclibs" and "affected by security advisories", run `composer update exceedone/exment -o`, then go on to step 2. Only Exment is updated; the other packages stay on the version they have.
   - If it stops for another reason, do not go on to step 2: read the message.
   - Even when step 1 succeeds, always go on to step 2 (on some sites, such as those installed from an older zip, step 1 does not bring the version up).

   **Step 2**

   ```
   php artisan exment:update
   ```

   - Step 2 may take a few minutes. When composer.json or the packages need fixing (for example when step 1 stopped with "tecnickcom/tcpdf"), the site shows a maintenance page (503) meanwhile (nearly 2 minutes on sites with much data in "Store encrypted" columns), and may answer an error for a moment: update at a time when nobody uses it.
   - If the update is cut off (the window was closed, the connection was lost), run it again from step 1. If the maintenance page (503) stays, `php artisan up` ends it. If `php artisan` itself fails, run step 1 first.
   - In that case step 2 also corrects a version fixed in composer.json and the like, and runs composer itself. If composer fails, composer.json and composer.lock are put back and the page says so (the folder vendor may be half updated: the steps to put it back are shown).
   - If step 2 stops and names "robrichards/xmlseclibs", run `composer update exceedone/exment -o` and then `php artisan exment:update --no-composer`. To this version, update with the steps above, not with `php artisan exment:upgrade` (it can stop for the same reason).
   - Check the version after step 2 (point 5).
3. **Sites on 7.3.11 or older:** follow the quick table of [Updating Exment](/update_vs_upgrade).
4. **Sites installed from the zip, on servers where commands of composer cannot be used:** always follow the steps in "D. Replacing the files with the zip" in [Update](/update). The zip is the one of 7.3.22, `exment_v7_3_22.zip` (the 7.3 row of https://exment.net/download/).
   - **Do not unpack the zip over the present folder, nor next to it:** the zip has its own `.env`, which would overwrite the settings of the database and `APP_KEY` of your site, and its folder is called `exment`.
   - In short: unpack the zip in another folder (such as `/tmp`), delete the `storage` of the unpacked folder, copy into it the present `storage` (as a whole), `.env`, `app/Exment` and `app/Admin` (if there are) and your own files of `public` and `config`, then swap the folders and run `php artisan exment:update`.
   - A site with packages added with composer (SAML, LDAP, S3...) uses the composer way.
5. Check the version: log in as a system administrator → "System Setting" → "System version information" → "Current Version" shows 7.3.22.

If the version does not go up, see [Updating Exment](/update_vs_upgrade). This is an update within 7.3; it does not move the site to 8.0.

Sites on 7.3.12 to 7.3.20 go straight to 7.3.22 with the same steps. Then please also read the release notes of [v7.3.20](https://github.com/exceedone/exment/releases/tag/v7.3.20) ("Please check") and [v7.3.21](https://github.com/exceedone/exment/releases/tag/v7.3.21) ("After the update").

This version has no migration: the form of the tables does not change. **On a site with columns that are "Store encrypted"**, `php artisan exment:update` looks at its end for values and history entries that are not encrypted yet, and encrypts them (the date of the update, the number of history entries and the notifications do not change). On other sites, no data is changed.
- Time: about 60 seconds at most (less when PHP has a limit on the run time). On the site we tried (1,000,000 records and 1,000,000 history entries, MySQL), looking at them took about 30 seconds. When the update also runs composer, the maintenance page stays that much longer.
- When the time is not enough, the update says so, and the next one goes on from there. To finish at once, run `php artisan exment:encrypt-column --all`. On the site we tried, this command took about 10 and a half minutes with 1,000,000 values and 1,000,000 history entries to correct (MySQL; it depends on the server).
- When the key is missing or does not fit, nothing is changed and you are told. The update does not stop.

#### Amounts of invoices ("Tax included")

When "Tax" of an invoice was set to "Tax included", the tax was added a second time in the amounts on the printed paper and in the mail. This is corrected (7.3.0 to 7.3.21; the total on the screen was right). **From this version on you can make invoices with "Tax included" again.** Invoices you changed to "Tax excluded", as the notes of v7.3.21 asked, can stay as they are.
- **Invoices with "Tax included" you have already sent** (also those made by "Invoice schedules"): compare the total in the PDF you sent with "Total (tax incl.)" on the screen. If they differ, issue the invoice again. The PDFs already issued and the mails already sent do not change.
- **When you print it again:** the amounts differ from the earlier paper. The new figure is the right one, the same as "Total (tax incl.)" on the screen. When a document layout says tax excluded (`exclusive`) by hand, that setting is used as before, and the amounts stay as before.
- **Links to receive the document that you made before:** they keep showing the old amount, also after you correct the invoice or issue it again. Stop them with "Stop the link" on the page "Send by mail", and send a new link.
- How to check them and send them again: "Check invoices with "Tax included"" in the [manual](/feature_sales).

#### Fixes
**Security and data**
- Public forms: the checks when a file or a picture is opened are stricter.
- Notifications: in mails in HTML and in the notices on the page, the values of the data are always shown as text.
- Files: on sites that use the setting to show files in the page (`EXMENT_FILE_DOWNLOAD_INLINE_EXTENSIONS`), only certain types are shown there (see "Changed behaviour").
- File columns: the checks when a file is deleted are stricter. The files of a read-only column cannot be deleted on the page.
- MCP: with an API key limited to some tables, the tools that read users, organizations and role groups work only when the tables of the key include both "User" and "Organization".
- Columns with "Store encrypted": Exment's own saves encrypt the value, whichever way they go. Values that your own programs write straight into the database are encrypted at the next update, or by `exment:encrypt-column`. In the Webhook in JSON, on some pages and in the operation log, the value is masked.
- Operation log: the secret values entered on the settings pages are always masked, whatever the list in `config/exment.php` says.
- Public forms: the way the value of a read-only column is handled is corrected (see "Changed behaviour").
- Columns with "Store encrypted": saving the edit page with the field left empty could remove a value that was not converted yet (see "After the update").
- When the encryption of a column was switched, or the key was replaced, a record saved at that very moment could go back to the values from before the save.
- Copying a record with its file column: deleting or replacing the file of the copy could delete the file of the original too, and the other way round. New copies have files of their own.
- When a save does not end successfully, the file the record had before now stays.
- Deleting for good: when it failed on the way, the files could be gone while the record stayed. When it fails now, the record, its child records, attachments and files stay.
- Rich text (editor) columns: two or more images pasted at once are saved.

**Other fixes**
- Files: when somebody else had changed the same record since you opened its edit page, deleting a file with the trash button and then saving overwrote the other person's change without the usual notice (a known issue of 7.3.20 and 7.3.21). The button now deletes nothing and says that the data was updated (#3408). While a file is being deleted, pressing Save says to wait a moment (#3413).
- Files: a file that was sent but did not arrive whole (cut on the way, no room on the server, or larger than PHP's `upload_max_filesize`) was taken as "no file", the record was saved without it, and the file it had before was deleted. When a file did not arrive, the save is now refused beforehand, with the name of the column and the largest size, and the file the record had stays. The same for attachments and public forms (#3450).
- Calculation: when more than about 100 rows were worked out again at once (a rate of the parent was changed, for example), "calc loop count is over 100" was shown and the total could stay the old one. All rows and the total are now worked out (#3433).
- Saving: when a save gets no answer (a proxy that stops waiting, a broken connection), the page now says that it may have been saved, and to look at the list before saving again. Before, nothing was shown, and pressing Save again could make the record twice. While the site is in maintenance, the page says that nothing was saved (#3433).
- Saving: when a chosen file was moved, deleted or changed before saving, the page now names the file. Before, nothing happened (#3433).
- Saving: when a save was refused (a value that is there already, for example), the page could go back to the list without the reason and without what was typed. It now stays on the form with both (#3433).
- "Data Copy Setting": saving without choosing the table to copy to showed an error page. It now says that the table is required (#3433).
- Number and date columns that allow no duplicates are now compared in the form they are saved. `007` when `7` is there, `1,000` when `1000` is there, and `2026/01/12` when `2026-01-12` is there are refused as the same value on the screen, by the API and in an import (before, the second record was saved). Records that already have the same value in another spelling: please correct one of them (see "After the update"). Importing two such records together in one file, such as `1,000` and `1000` or `2026/01/12` and `2026-01-12`, is refused as a duplicate. (#3440, #3432)
- Import with a date as its key: a date in another spelling now finds the record and updates it. Before, a second record was made (#3432).
- Import into a table with a column that allows no duplicates: the time of the check no longer grows with the square of the number of rows. On our test machine, importing 1,000 new rows into a table with two such columns took about 10 seconds instead of about 150, on MySQL and on MariaDB. Updating 1,000 records took about 27 seconds instead of about 170 on MySQL, and about 11 instead of about 155 on MariaDB. It depends on the server and the table (#3440).
- Queue workers with Redis or Memcached: a job that started within a second of the one before could work with the settings from before a change (#3441).
- `.env` is never empty for a moment while Exment writes it, on Windows too (#3437).
- Saving at the same moment as somebody adds a search index to a column of the table could answer with an error (500) after the record was saved (#3437).

#### Changed behaviour
- **Sites that show files in the page** (`EXMENT_FILE_DOWNLOAD_INLINE_EXTENSIONS`; empty at first, and then every file is downloaded): only pictures, PDF, text files, video and sound are shown in the page, each with one fixed type for its extension. SVG, HTML, XML and other extensions such as Word, Excel and zip are downloaded, also when they are in the setting. A file whose contents are found not to fit its name is downloaded too. Text files are shown as text.
- After the update, browsers get each file once again.
- On sites that keep the files on the disk of the server, files downloaded with the API are no longer kept by servers on the way (a CDN, for example).
- When a picture is missing in a public form, put the picture into this form again. The address of a picture of a public form that is pasted into a mail template or another site may also stop opening: replace it with the address of the picture you put into the form again.
- Your own plugins: to give HTML on purpose as a value of a mail in HTML, pass `new \Illuminate\Support\HtmlString($html)`. A plain string is shown as text, tags included.
- In the "Send email" window, a `'` in a value is seen as `&#039;` when the mail is in HTML. The mail that arrives is right.
- Sites that read users and organizations through MCP with an API key limited to some tables: choose "User" and "Organization" among the tables of the key too.
- Values in the URL of a public form: for a read-only column, a value that is not among the choices, or that the page cannot show, is stored empty. So are "1,234" for a whole-number column and "foo,bar" (as one value) for a column with several choices.
- In `values` of a Webhook in JSON and in some answers of the API, the values of columns with "Store encrypted" are masked (with the default setting only the last 4 characters are shown, for example `****1234`; a value of 8 characters or fewer is masked completely, `****`). Please check this when the receiver uses the value.
- A column with "Store encrypted" cannot be emptied on the edit page (an empty field means "keep the present value", as before). To empty it, use the API or an import.
- When a plugin that runs at a deletion ends with an error, the error is shown. When the record was to be deleted for good, the record, its child records, attachments and files stay. With an ordinary deletion, the record may already be in the trash (as before; it can be taken back from there).
- Records copied with earlier versions share their files with the original. When the "Data Copy Setting" is deleted, deleting one of the two records for good, or replacing or deleting its file, may also make the file of the other impossible to open. Keep the setting.
- When the amounts or totals could not be worked out before saving, the message now says how to work them out again: change the quantity or another value once to something else, then back. Pressing Save once more saves the old amounts (#3433).
- The value recommended for PHP's `max_input_vars` on the requirements page is now 10000, as in the manual (before: 3000) (#3433).
- `php artisan exment:check-connection` says what to set in `.env` when the connection is not one of Exment's (`DB_CONNECTION=sqlite`, for example) (#3437).

#### Known issues
- **Deleting for good:** when a plugin that runs at a deletion passes over an error of the database, the page may say that the data was deleted although it stays, or only the record goes and its child records stay. The files stay. Only sites that made and use a plugin that passes over errors are affected.
  - After a deletion, look at the list. If the data is still there, delete it again. In your own plugins, do not pass over an error of the database: let it go on.
  - On SQL Server, what the same operation saves after the error may not be kept, either. The same goes for the nightly deletion of old data in the trash; what is left is deleted the next night.
  - We plan to correct this in a version in January.
- Even when the comment column is "Store encrypted", the text of a comment is shown as it is on the page of the record and in the notice sent to people named with `@` (it is encrypted in the database). Do not write anything in a comment that others should not see.
- A file that is too large when you choose it: a red text appears below the file field, but Save can still be pressed. The record is then saved without this file, because the browser does not send it (as in earlier versions). A file the record already has stays. In a column for several files, the smaller files chosen together with it are not saved either. When the red text appears, choose the files again before you save.
- A choice column that has the choice "0": when a record in which it is empty is opened on the edit page, the choice "0" looks chosen, and saving the record stores "0" (the same when a new record is made).
  - To avoid it: set "Displayed in radio button / check box format" in the settings of the column to YES (the field then stays empty). Without this setting, press the "×" at the right end of the field before you save, each time you edit. For the choices of new columns, use another value than 0.
  - For example, in the lines of a quote and the like of the sales template ("Sales (CRM / SFA)" in Feature Management): when the tax rate of a line is empty, opening the quote and saving it, even with only the note changed, turns the tax rate into "0%" (not taxed). The amounts do not change, but you no longer see that the tax rate was forgotten.
  - For lines that came from a CSV file or the API, first export the table of the lines ("Import/Export") and look for rows without a tax rate (as the template is set up, the list cannot be filtered by the tax rate).
  - When "Displayed in radio button / check box format" of the column of the tax rate is YES, it stays empty in the lines, too. Setting the column to required does not help.
- A choice column with choices that are the same as a number, such as `1` and `01`: the edit page marks both of them when one is chosen. In a column that takes one choice, saving the record can change the value into the other one (`1` into `01`, or `01` into `1`, by the order of the choices); in a column that takes several choices, both are saved.
  - To avoid it: in a column that takes one choice, set "Displayed in radio button / check box format" to YES (the value then stays). In a column that takes several choices this does not help: take out the choice you did not choose before you save, each time you edit. For the choices of new columns, do not use values that are the same as a number.
- A column changed from several choices to one ("Approval Multiple Select" set to NO; choice, reference, user columns and the like): the setting is saved without a warning. Lists, detail pages and the API still show the values, but the edit page shows the field empty, and saving the record empties it, also when it had only one value. An update of another column by the API keeps only the first value of reference and user columns (as in earlier versions).
  - To avoid it: do not set "Approval Multiple Select" to NO on a column that has data: make a new column and move the data there.
  - If you have already changed it: first set "Approval Multiple Select" back to YES. Records not edited since then are right again with this. For records whose values are gone, go back to the version before in the history of the record ("Restore This Revision"), after you have set the setting back (when the table keeps the history).
- Dates written like 1/2/2026 (the year at the end) are not seen as the same day in the check for duplicates (as in earlier versions). Write dates as 2026-01-02.
- API: when a program reads a view that is not a summary view in several pages (`api/viewdata/{table}/{view}`), the pages do not follow the order of the view: which records a page holds goes by their ID, and only the records within a page are sorted as the view says (as in earlier versions). Reading all pages gives every record once, as long as no records are added or deleted meanwhile. When all records are on one page, and in the list on the screen, the order is right. If your program needs the order, read all pages first and sort the records in the program.

Full list: https://github.com/exceedone/exment/compare/v7.3.21...v7.3.22

## v7.3.21 (2026/12/23)
<span class="red bold">On v7.3.20 and earlier, some records may have been saved without their file, or only in part. After the update, please check them as in "Notes for the update" below.</span>

<span class="red bold">How to update</span> (sites on 7.3.12 or later): take a backup, then run step 1 and step 2 below, one at a time, in the folder of Exment.

**Step 1**

```
composer update
```

- If it stops with "tecnickcom/tcpdf" and "affected by security advisories", go on to step 2 (step 2 corrects the setting and updates).
- If it stops for another reason, do not go on to step 2: read the message.
- Even when step 1 succeeds, always go on to step 2 (on some sites, such as those installed from an older zip, step 1 does not bring the version up).

**Step 2**

```
php artisan exment:update
```

- Step 2 may take a few minutes. When composer.json or the packages need fixing (for example when step 1 stopped with "tecnickcom/tcpdf"), the site shows a maintenance page (503) meanwhile (about 20 seconds on the sites we tried; longer on sites with much data), and may answer an error for a moment: update at a time when nobody uses it.
- In that case step 2 also corrects a version fixed in composer.json and the like, and runs composer itself. If composer fails, composer.json and composer.lock are put back and the page says so (the folder vendor may be half updated: the steps to put it back are shown).
- Check the version after step 2: it should be 7.3.21. If the version does not go up, see [Updating Exment](/update_vs_upgrade).

Sites on 7.3.11 or older follow the quick table of [Updating Exment](/update_vs_upgrade). On servers where commands of composer cannot be used, unpack `exment_v7_3_21.zip` (the 7.3 row of the [download page](https://exment.net/download/)) somewhere else, copy the present `storage`, `.env`, `app/Exment`, `app/Admin` and your own files into it, swap the folders and run `php artisan exment:update` (sites with packages added with composer: use the composer way). <span class="red bold">Do not unpack it over the present folder, nor next to it (its .env would replace yours).</span> See "D. Replacing the files with the zip" in [Update](/update). At the end, check that the version is 7.3.21.

- No database migration.
- Sites on 7.3.19 (or older 7.3.12+) go straight to 7.3.21 with the same steps. Then please also read "Notes for the update" of v7.3.20 below.
- Known: pages that were open since before the update keep the old behaviour until they are reloaded (F5). With exactly 20 files and another empty file field, the page may say that some of the files did not arrive, and nothing is saved. After the update, reload the pages that were open.
- Known: if somebody else changed the same record while you had its edit page open, deleting a file with the trash button and then saving overwrites the other person's change without the usual notice (as in earlier versions). Until this is corrected, when several people edit the same record, reload the page before saving after deleting a file.
- Known: in a record with more than about 100 rows, when a value of the parent (a rate, for example) is changed and all rows are worked out again, "calc loop count is over 100" may be shown and a total column that people can type in may not match (this comes from earlier versions; a read-only total column is saved right). Saving again after the message keeps the wrong total in a total column that people can type in. After saving, check the total; if it does not match, change the quantity of one row to another number, then back to the original number, and save (typing the same number again does not help).
- Known: when two or more images are pasted at once into a rich text (editor) column, saving may be refused with "The pasted image is no longer available." (a public form shows an error page; as in earlier versions). Paste the images one at a time.
- Known: "Store encrypted" columns: while the values of such a column have not all been converted yet (after "Store encrypted" was switched to YES), saving a record on its edit page can empty that column, even when only other fields were changed; saving a parent record can do the same to its child rows. Do not save records of that table on the edit page until the conversion has ended. On a site where no queue worker is running, the conversion does not end by itself: always run `php artisan exment:encrypt-column <table> <column>` in the maintenance mode. Run it once more to see that it has ended: it then shows `Encrypted: 0`. A value that became empty can be brought back from the record's revisions (the version before); the other columns then get the values of that version too. It cannot be brought back in a table that keeps no revisions. This comes from earlier versions (7.3.0 and later) and will be corrected in v7.3.22.
1. Notes for the update
    - On v7.3.20 and earlier, some saves went wrong without a message. The update does not repair them; please look at:
    - Records whose file seems to be missing: a file chosen just before saving may not have been saved although "Save succeeded !" was shown. Attach the file and save the record again. Answers of public forms whose file is missing: ask the sender again.
    - Pages with very many fields (a record with very many rows, the role group of a site with very many tables): a form cut on the way may have saved only a part (the last rows missing, members or rights of a role group removed). Please check them. On these screens, too, what was above the limit may not have been saved: "Review of permissions" (about 500 people or more decided at once: look for people without a decision), "Policies of the tables" of "Thinning of versions" (about 250 tables or more: look at the settings of the last tables), "Waiting for review" of "Data sync" (1,000 items or more: those without a decision). Raise PHP's `max_input_vars` to 10000 or so, then save them again.
1. Fixes
    - File fields: saving at once after choosing files (while the page was still loading them) could save the record without the files although "Save succeeded !" was shown (also on public forms). Such files are no longer lost ([#3392](https://github.com/exceedone/exment/pull/3392))
    - Pages with very many fields (a record with very many rows, the role group of a site with very many tables...): when the form is cut on the way because PHP's `max_input_vars` is exceeded, it is no longer saved, and the page says why (everywhere: all settings pages, the members of role groups and organizations, public forms and copied forms) ([#3392](https://github.com/exceedone/exment/pull/3392))
1. Functional modification
    - API: a form-encoded post with more items than PHP's `max_input_vars` (usually 1,000) is refused with 413. Before, it was saved cut. Posts in JSON have no such limit ([#3392](https://github.com/exceedone/exment/pull/3392))
    - File fields: choosing more files than PHP's `max_file_uploads` (20 by default) is told when choosing, and such a save is refused ([#3392](https://github.com/exceedone/exment/pull/3392))
    - A post larger than PHP's `post_max_size` is told before sending (before, nothing was shown) ([#3392](https://github.com/exceedone/exment/pull/3392))

## v7.3.20 (2026/12/22)
<span class="red bold">On v7.3.17 to v7.3.19, some very small values of decimal and currency columns may have become 0. After the update, please check them with the command in "Notes for the update" below.</span>

<span class="red bold">How to update</span> (sites on 7.3.12 or later): take a backup, then run step 1 and step 2 below, one at a time, in the folder of Exment.

**Step 1**

```
composer update
```

- If it stops with "tecnickcom/tcpdf" and "affected by security advisories", go on to step 2 (step 2 corrects the setting and updates).
- If it stops for another reason, do not go on to step 2: read the message.
- Even when step 1 succeeds, always go on to step 2 (on some sites, such as those installed from an older zip, step 1 does not bring the version up).

**Step 2**

```
php artisan exment:update
```

- Step 2 may take a few minutes. It also corrects a version fixed in composer.json and the like. If composer fails, it puts composer.json and composer.lock back and says so.
- When composer.json or packages have to be corrected, the site shows a maintenance page (503) meanwhile (about 20 seconds on the sites we tried), and may answer an error for a moment: update at a time when nobody uses it.
- Check the version after step 2: it should be 7.3.20. If the version does not go up, see [Updating Exment](/update_vs_upgrade).

Sites on 7.3.11 or older follow the quick table of [Updating Exment](/update_vs_upgrade). On servers where commands of composer cannot be used, unpack `exment_v7_3_20.zip` (the 7.3 row of the [download page](https://exment.net/download/)) somewhere else, copy the present `storage`, `.env`, `app/Exment`, `app/Admin` and your own files into it, swap the folders and run `php artisan exment:update` (sites with packages added with composer: use the composer way). <span class="red bold">Do not unpack it over the present folder, nor next to it (its .env would replace yours).</span> See "D. Replacing the files with the zip" in [Update](/update). At the end, check that the version is 7.3.20.

- No database migration.
- <span class="red bold">Known: after choosing files, wait until "Loading file … of …" has gone before you save.</span> If you save before, "Save succeeded !" may be shown although the file was not saved (when replacing a file, the old one stays; as in earlier versions). On public forms too, a form sent before the loading has finished saves the answer without the file, and the sender sees the usual completion page. Make a field "required" where you must receive the file (without the file the form is not sent, and the page says the field is required). It helps to write in the description of the form: "Please send only after the files have been loaded". After saving, check the file on the record's page. The next version corrects this.
- Known: on pages with very many fields (a record with very many rows, the role group of a site with very many tables...), when PHP's `max_input_vars` (1000 by default) is exceeded, the page normally says "Page Expired" or nothing happens, and nothing is saved. In two cases only a part is saved. (1) On some screens that send more than 1,000 items at once: "Review of permissions" (about 500 people or more decided at once), "Policies of the tables" of "Thinning of versions" (about 250 tables or more), "Waiting for review" of "Data sync" (1,000 items or more): what is above the limit is not saved, without a message. (2) After an administrator has chosen a target in the menu settings or a trigger in the notification settings and goes on working in the same tab (then only a part of a new record or of a copied form is saved, and in a role group with about 1,000 members or very many tables, the members or rights above the limit are removed). Raise `max_input_vars` to 10000 or so ([Changing PHP settings](https://exment.net/docs/additional_php_ini.html)), and after changing the menu or notification settings, reload the page (F5) before other settings. 7.3.21 refuses such a save and says so.
- Known: if somebody else changed the same record while you had its edit page open, deleting a file with the trash button and then saving overwrites the other person's change without the usual notice (as in earlier versions). Until this is corrected, when several people edit the same record, reload the page before saving after deleting a file.
- Known: in a record with more than about 100 rows, when a value of the parent (a rate, for example) is changed and all rows are worked out again, "calc loop count is over 100" may be shown and a total column that people can type in may not match (this comes from earlier versions; a read-only total column is saved right in 7.3.20). Saving again after the message keeps the wrong total in a total column that people can type in. After saving, check the total; if it does not match, change the quantity of one row to another number, then back to the original number, and save (typing the same number again does not help).
1. Notes for the update
    - <span class="red bold">Values that became 0 on a save on v7.3.17 to v7.3.19</span>: small values that earlier versions stored in the exponent form (for example "5.0E-5") were cut to the places of the column, to 0, when the record was saved on v7.3.17 to v7.3.19 (also when only another column was changed). After the update, check the list with `php artisan exment:fix-decimal-notation --all --restore-from-revisions --dry-run`, and look for rows that were set to 0 on purpose. For now, run it only with `--dry-run`; please rewrite the values after updating to v7.3.22 or later, in which this command is improved. If you cannot wait, please [contact us](https://exment.net/en/inquiry/). Only values whose data history is kept can be given back. On a site without data history, values that became 0 cannot be given back with this command. Please restore them from a backup. Values that a save on v7.3.19 or earlier cut to the places of the column without becoming 0 (for example 0.123456789 → 0.12) are not given back by this command; restore them from a backup ([#3348](https://github.com/exceedone/exment/pull/3348))
    - <span class="red bold">Correction to the release note of v7.3.17</span>: it said that such values would be saved in plain digits on the next save. That was not right: values smaller than the places of the column became 0 ([#3348](https://github.com/exceedone/exment/pull/3348))
    - <span class="red bold">Calculated columns worked out again from today's values</span>: Read-only calculated columns whose formula reads a value of another table (such as a price): if your site ran v7.3.7 to v7.3.19, saving an old record (also with only a memo changed, and its child rows) may have replaced its result with one worked out from today's value. To look, open the data history of such a record: it shows the value before and after each save. ([#3366](https://github.com/exceedone/exment/pull/3366))
    - A script to find changed amounts (read only): `readonly_check_history.php`, in the Assets of the [release v7.3.20](https://github.com/exceedone/exment/releases/tag/v7.3.20) (SHA-256 `bfcf4702431f80f2814c1b9c07e671b3b47b6cf5490f4d1106d18b6597a9410e`). From the data history it lists saves of old records whose amount changed although nothing its formula reads in the record changed (CHANGED); rows of child tables edited in the form of the parent are looked at too. Put it in the folder of the site (next to `artisan`) and run, as the user of the site, `php readonly_check_history.php history YYYY-MM-DD > result.csv` (the day the site was updated to 7.3.7 to 7.3.19). It changes nothing. On Windows, run it in the Command Prompt (cmd), not in PowerShell. It cannot be used on hosting without a command line. The output is in English. Even when no CHANGED or TOTAL? line comes, lines such as `NO HISTORY` (a table without data history) and `HISTORY FULL` (older history removed by the limit: saves before the time shown cannot be told), and the numbers after `saves that could not be judged` and `totals not checked` in the last lines, mean that this part could not be checked. Please judge each one and correct it by hand. Afterwards, delete the script and the result files (.csv: they hold your data) from the folder of the site. ([#3366](https://github.com/exceedone/exment/pull/3366))
    - <span class="red bold">Totals that kept the previous value</span>: on v7.3.16 to v7.3.19, a record saved at once after typing on a form with child rows may have kept the previous total. "TOTAL?" of `readonly_check_history.php` lists records made or changed since a date (also when a row was added, changed or deleted) whose total differs from the sum of their rows (`php readonly_check_history.php totals YYYY-MM-DD > totals.csv` lists only the totals; totals typed by hand appear too: look at each one); compare the others on the page. Please also check the totals of records edited by people who cannot see all child rows. Amounts worked out from a value of another table (unit price × quantity, for example) cannot be found by the script: compare them by eye where it matters ([#3375](https://github.com/exceedone/exment/pull/3375))
    - <span class="red bold">Sites whose encryption key (APP_KEY) was already replaced</span>: the update does not repair them. Put the old key back from a backup of `.env`. Then the values saved with the new key after the replacement can in turn not be read: first keep a copy of the present `.env`, and enter those values again. We advise keeping a backup of `.env` (see the settings file under "Fixes") ([#3346](https://github.com/exceedone/exment/pull/3346))
1. Fixes
    - Decimal and currency columns: a value stored with more decimal places than the column has was cut on the next save of the record (edit form, API, import; also when only another column was changed). A value that the save does not change is now kept as it is stored, with all its digits, in plain digits ("5.0E-5" → "0.00005"). A changed value and a new record are cut to the places of the column as before. The screens still show the places of the column ([#3348](https://github.com/exceedone/exment/pull/3348))
    - Read-only calculated columns: the formula was worked out again on every save. When it reads a value of another table (such as a price) that has changed since, saving an old record, even with only a memo changed, replaced the old result with one worked out from today's value, without a message; also in child rows. It is now worked out again only when a value of the record that the formula reads was changed, when the column is empty, and for a new record; otherwise the stored result stays ([#3366](https://github.com/exceedone/exment/pull/3366))
    - Forms with child rows: saving at once after typing (a quantity, for example) could keep the previous total (since v7.3.16); the same for a calculation that uses a value of another table (unit price of the product × quantity, for example). The page now waits until the calculation has finished before it saves, and a read-only total is worked out from the rows when the record is saved. If the calculation does not finish, the page says so and does not save. When someone who could not see all child rows changed them, the total was saved as the total of the rows that person could see; a read-only total now counts all rows, also those the person cannot see. In forms where a formula with a function such as round(), or a column people can type in, uses the same rows or the total, it is the total of the rows shown on the page (as in the versions before). In such forms, let somebody who can see all rows save the record ([#3375](https://github.com/exceedone/exment/pull/3375))
    - Settings file (`.env`): when several processes or requests wrote or read `.env` at the same time, the file could be damaged (lines lost, or the file emptied). On a site without `php artisan config:cache` (it was reported on Windows), the encryption key (`APP_KEY`) could also be replaced by a new one, and values encrypted before could then not be read. This needs writes at the same time. `.env` is now read and written under one lock, and an installed site never gets a new key by itself ([#3346](https://github.com/exceedone/exment/pull/3346))
    - Rich text columns: a picture wider than the column could look stretched in height on the detail page. It now gets smaller in its own ratio. Pictures given another ratio on purpose are shown in their own ratio too ([#3374](https://github.com/exceedone/exment/pull/3374))
    - File and image columns: on the edit form, after deleting a file or image with the trash button (also after pressing "Cancel" in the confirmation box), a message asking to select a file was shown even for a column that is not required, and the record could not be saved. It can now be saved (a required column still needs a file, as before). Saving right after the deletion no longer fails with a message that the record was updated ([#3376](https://github.com/exceedone/exment/pull/3376), [#3380](https://github.com/exceedone/exment/pull/3380))
1. New command
    - `php artisan exment:fix-decimal-notation {table?} [--all] [--dry-run] [--show=20] [--restore-from-revisions]`: rewrites decimal and currency values stored in the exponent form as plain digits (never computed or cut). `table` is the name or id of a table; `--all` runs it on all tables. With `--restore-from-revisions`, it also gives back values that a save on v7.3.17 to v7.3.19 cut to 0, from the data history. If the earlier value was small enough to become 0 at the places of the column, a 0 that a user set on purpose cannot be told apart and is given back too: for now, run it only with `--dry-run` and check the list for rows that were set to 0 on purpose; rewrite the values with v7.3.22 or later. `--dry-run` only counts and lists. Records are saved quietly (no new history, `updated_at` kept), records in the trash are included, and running it again changes nothing ([#3348](https://github.com/exceedone/exment/pull/3348))

## v7.3.19 (2026/12/21)
<span class="red bold">How to update</span>: take a backup, run your usual `composer update` (sites installed from the zip: replace the files with the new zip), then run `php artisan exment:update`. If the version does not go up, see [Updating Exment](/update_vs_upgrade).

- No database migration.
1. Fixes
    - Updating data through the API with only some of the columns (`PUT api/data/{table}/{id}`): when the record had a very small value in a decimal or currency column (for example 0.00005), the update failed with 400. The columns that were not sent were validated in the exponent form (5.0E-5) and failed as "not a number". The columns that were not sent are now checked as the plain digits that are stored. The values do not change ([#3323](https://github.com/exceedone/exment/pull/3323))
1. Improvements
    - The work done for each page after logging in: the same work is no longer repeated within one request. The list of features is built once (before, it was built again dozens of times in one request), the plugin classes are made once per plugin and type, and the left menu is built once. What you see and how it works do not change ([#3332](https://github.com/exceedone/exment/pull/3332))

## v7.3.18 (2026/12/19)
<span class="red bold">This version includes a fix that improves security. We recommend updating soon.</span>

<span class="red bold">How to update</span>: take a backup, run your usual `composer update` (sites installed from the zip: replace the files with the new zip), then run `php artisan exment:update`. If the version does not go up, see [Updating Exment](/update_vs_upgrade).

- No database migration.
1. Improvements
    - Data export (CSV / XLSX, including views and child tables in a zip): v7.3.17 had made exports about 10% slower (the values of text columns were written twice). This is fixed: each value is written once, and the settings of each column are read once per column instead of once per cell. The exported files are the same as before. In our test (10,089 rows, median of 3 runs) compared with v7.3.16: CSV 47% less time on MySQL (11.10 → 5.90 s) and 54% less on MariaDB (13.50 → 6.19 s); XLSX 27% less on MySQL (18.14 → 13.31 s) and 37% less on MariaDB (20.70 → 13.00 s) ([#3305](https://github.com/exceedone/exment/pull/3305))
    - Summary views and the dashboard on MariaDB: the SQL of summaries no longer uses the index on the deleted column, which MariaDB could pick for a slower plan. The results are the same. In our test (MariaDB, median of 5 runs) the summary view, the dashboard and the login were about 2–5% faster. Nothing changes on MySQL and other databases ([#3308](https://github.com/exceedone/exment/pull/3308))
    - `/oauth/token`: the IP and country filters of the API, the maintenance mode and the rate limit now also apply to this URL, the same as on `<admin>/oauth/token` ([#3310](https://github.com/exceedone/exment/pull/3310))

## v7.3.17 (2026/12/19)
<span class="red bold">Correction (v7.3.20)</span>: this version said that values already stored as "5.0E-5" are saved in the plain form the next time the record is saved. That was not right: values smaller than the places of the column became 0 on that save. This is fixed in v7.3.20. To give back the values that became 0, see v7.3.20.

<span class="red bold">How to update</span>: take a backup, run your usual `composer update` (sites installed from the zip: replace the files with the new zip), then run `php artisan exment:update`. If the version does not go up, see [Updating Exment](/update_vs_upgrade).

- No database migration.
1. Notes for the update
    - <span class="red bold">Values already stored as "5.0E-5"</span> (saved by an earlier version): lists, record pages, the API, the edit form and CSV / XLSX exports show them as plain numbers. The stored data itself is not changed; it is saved in the plain form the next time the record is saved ([#3288](https://github.com/exceedone/exment/pull/3288))
    - <span class="red bold">Values already saved as a different number</span> before this fix (for example 0.00005 saved as 5 in a column with 2 decimal places) are not corrected automatically. If needed, check the values of the affected columns and correct them ([#3288](https://github.com/exceedone/exment/pull/3288))
1. Fixes
    - Decimal and currency columns: a small value such as 0.00005 was saved in the exponent form ("5.0E-5"), and in a column with fewer decimal places it could become 5. Values are now saved as the digits given (form, import, API), cut after the set decimal places, and a calculated value is written without the exponent. The text of a decimal or currency value (lists, record pages, percent format, currency without number format) is plain text. CSV export writes a small decimal as its digits ("0.00005"), and XLSX export writes it as a number with a format of its digits ([#3288](https://github.com/exceedone/exment/pull/3288))
    - Decimal and currency columns whose decimal places are not set: values are no longer cut (before, such a value could be cut to 0 places, 1.5 → 1). The column settings give 2 decimal places to a new column only; an existing column without decimal places shows an empty field and keeps none when its settings are saved again ([#3288](https://github.com/exceedone/exment/pull/3288))
    - Data archive (`/admin/data_archive?tab=search`): on MariaDB, the search finds Japanese and other non-ASCII text. It works for archives already made; the archive files and the restore are not changed ([#3279](https://github.com/exceedone/exment/pull/3279))
    - CSV import: text such as "12E3" or "1e5" in a text column was read as a number and saved as a different value. It is now imported as text; number and date columns are imported as before ([#3295](https://github.com/exceedone/exment/pull/3295))
    - Export and re-import: values such as "-0" or "+5" in text columns were exported as numbers and became "0" or "5" when the file was imported again. Text columns are now exported as text. An XLSX file exported by Exment with small decimals (such as 0.00005) can now be imported again ([#3302](https://github.com/exceedone/exment/pull/3302))

## v7.3.16 (2026/12/17)
<span class="red bold">This version includes fixes that improve security. We recommend updating soon.</span>

<span class="red bold">How to update</span>: take a backup, run your usual `composer update` (sites installed from the zip: replace the files with the new zip), then run `php artisan exment:update`. If the version does not go up, see [Updating Exment](/update_vs_upgrade).

- No database migration.
1. Behaviour changes
    - <span class="red bold">API tokens by password (the password grant):</span> a user who must sign in with two-factor authentication (everyone when the site-wide two-factor sign-in is on; guests whose guest rules ask for it) no longer gets a token by the password grant; the answer is `401` with a message that two-factor sign-in is required. Use an API key or the authorization code (sign-in in the browser) for those users. API keys and the authorization code work as before ([API](/api)) ([#3241](https://github.com/exceedone/exment/pull/3241))
    - <span class="red bold">SAML and the email address:</span> when the identity provider sends `email_verified` as false, the sign-in is refused with the message "The email address is not confirmed at the service you logged in with. Please confirm it and log in again.". When the attribute is not sent, nothing changes ([#3239](https://github.com/exceedone/exment/pull/3239))
    - `php artisan exment:install` and `php artisan exment:update` (command line): when the database refuses the login (for example a wrong `DB_PASSWORD`), both commands stop at the start with exit code 1, change nothing, and print the reason in one line and a message to check `DB_*` in `.env`. A database that does not exist yet is still made by `exment:install`. Scripts that run the update should look at the exit code ([#3226](https://github.com/exceedone/exment/pull/3226))
    - Export (CSV, and the cells of XLSX) and documents (Excel): a text written like a number with an exponent (such as `12e3` or `1e5`) stays as written, as text. Numbers, number columns and other texts are written as before ([#3232](https://github.com/exceedone/exment/pull/3232))
1. Fixes
    - Share links of files: a link of a file, or of a folder, gives the file while the file is not waiting for its approval and has not been sent back. Once the file is approved, the link opens again and gives the approved version ([#3235](https://github.com/exceedone/exment/pull/3235))
    - Public forms: the lookup of a select box answers with the records that the form offers for that column (the view set for the column) ([#3243](https://github.com/exceedone/exment/pull/3243))
    - Child tables (1:N) in a data form: a column shown as read-only keeps to the form in every row. A new row gets the default of the column (on a copy, the value of the row copied), a calc column is worked out from the row, and a file or image column keeps the file of the row ([#3245](https://github.com/exceedone/exment/pull/3245)). A read-only YES/NO switch cannot be changed with the keyboard, and a read-only column of a row the record has keeps its stored value on save ([#3217](https://github.com/exceedone/exment/pull/3217))
    - `php artisan exment:data-key generate`: a new key gets a number (`k1`, `k2`, ...) that no stored encrypted value uses. The command tells which numbers it skipped ([#3229](https://github.com/exceedone/exment/pull/3229))
    - Data API: the answers no longer have the keys `column_<suuid>_n` of the numeric index columns (added in 7.3.15). The values of the columns are as before ([#3223](https://github.com/exceedone/exment/pull/3223))
    - User settings (`/auth/setting`): a custom column of the user table that users may edit there (the column setting for the user's own information) is saved. Other values of the user are kept ([#3218](https://github.com/exceedone/exment/pull/3218))
    - Search box of a data list: when a word is searched on a table that has no column to search (a column with "Index Enabled" and "Freeword Search Target" set to YES), one line next to the box says so, with a link to the column settings for users who may change the table. A select box that searches another table as you type shows the same line under the box. The check is made once for each table on a page, so a form with many rows of a child table opens as quickly as before ([#3247](https://github.com/exceedone/exment/pull/3247), [#3256](https://github.com/exceedone/exment/pull/3256))
    - Data list: on a phone or a narrow window, the "New" button shows its word next to the "+" ([#3246](https://github.com/exceedone/exment/pull/3246))
    - Help links (the "?" and the links to the manual): they open the right heading of the manual in every language. Three headings were corrected ([#3231](https://github.com/exceedone/exment/pull/3231))
    - Menu settings (`/admin/auth/menu`): the tree shows each menu title in the user's language, as the left menu does, with the stored title in small text when it differs ([#3230](https://github.com/exceedone/exment/pull/3230))
    - Vietnamese: the menu group of Groupware shows "Phần mềm nhóm" on the settings pages too. `php artisan exment:import`: the files are numbered from 1, and the row ranges end at the last row of the sheet ([#3215](https://github.com/exceedone/exment/pull/3215))
    - File cache: a cache write that meets a cache folder emptied at the same moment (`cache:clear`, or a save of the settings) is tried once more, and the page goes on ([#3132](https://github.com/exceedone/exment/pull/3132))

## v7.3.15 (2026/12/17)
<span class="red bold">How to update</span>: take a backup, run your usual `composer update` (sites installed from the zip: replace the files with the new zip), then run `php artisan exment:update`. If the version does not go up, see [Updating Exment](/update_vs_upgrade).

- No database migration (`exment:update` makes no new column). To make the sort of number columns faster, run the new command: first `php artisan exment:index-numeric --all --dry-run`, then, when you choose, `php artisan exment:index-numeric --all` (one table: `php artisan exment:index-numeric <table name>`) (see "Improvements" below and [Commands](/command)).
1. Behaviour changes
    - <span class="red bold">Guests without a mail address:</span> when "Require two-factor authentication for guests" is on in the rules for guests, a guest enters the code sent by mail after the password (also when the site-wide two-factor authentication is off; the mail template is "verify_2factor"). A guest without a mail address cannot sign in and sees a message to contact the administrator. <span class="red bold">Before updating, enter a mail address for such guests</span> ([Guests](/guest)) ([#3193](https://github.com/exceedone/exment/pull/3193))
    - <span class="red bold">REST API clients that sort or filter number columns:</span> on a site where a number column has the numeric index column (search indexes turned on from this version, or after `php artisan exment:index-numeric --all`), the API sorts that column as numbers and compares `gt`, `gte`, `lt` and `lte` as numbers. Before, both were text (`orderby=<integer column> asc` gave `10, 100, 89, 9`). A client that relied on the text order sees other rows. With `desc`, rows of the same value come by `id` descending. The list screens already sorted as numbers. `EXMENT_SORT_NUMBER_CAST=true` (or `exment:index-numeric --drop`) brings the old behaviour back ([#3188](https://github.com/exceedone/exment/pull/3188))
    - Lists, on columns that have the numeric index column: rows whose stored value is text that is not a number (an empty text or letters written by SQL or the like) are listed with the rows without a value, not as 0 ([#3188](https://github.com/exceedone/exment/pull/3188))
    - Sort by a date, date-and-time or time column (MySQL and MariaDB): the list sorts by the stored text and uses the index. Values written by Exment (screen, import, API) keep their order; only values written another way in another form (such as `2024/1/5`) can move. `EXMENT_SORT_DATE_CAST=true` brings the old sort back ([#3171](https://github.com/exceedone/exment/pull/3171))
    - `php artisan exment:install` (command line): the command renews the application key also when it creates the database (the usual first install from the zip). On an installed site the key is not changed. When the database cannot be reached for another reason (connection refused, wrong password), the command stops with exit code 1 and a message to check `DB_*` in `.env`, and changes nothing. Scripts that run the install should look at the exit code ([#3190](https://github.com/exceedone/exment/pull/3190))
    - Plugin upload: a plugin whose `config.json` asks for a newer Exment (`exment_requires`, for example `">=8.0.0"`), or that has a plugin type this Exment does not know, is refused with a message that says so. Before, it was refused with a general message, or installed and failed later ([#3196](https://github.com/exceedone/exment/pull/3196))
    - Export of all data / of the selected rows: when the list is sorted by a column, rows with the same value come by id (as on the pages of the list). The file is otherwise the same. `EXMENT_EXPORT_BATCH_SIZE=0` brings the old way back. A very large XLSX still needs much memory: use CSV for large tables ([#3173](https://github.com/exceedone/exment/pull/3173))
    - Custom scripts and plugins that call `$(document).off('change')` or `off('submit')` without a namespace: the number format handlers of Exment are now set once and do not come back on the next page ([#3152](https://github.com/exceedone/exment/pull/3152))
1. Improvements
    - New command `php artisan exment:index-numeric`: adds to each number column (integer, decimal, currency) that has the search index a numeric column and its index, so that sorts and range filters use the index. <span class="red bold">Start with `php artisan exment:index-numeric --all --dry-run`</span>: it shows the rows and the time to expect per column, and changes nothing. Then run `php artisan exment:index-numeric --all` (one table: `php artisan exment:index-numeric <table name>`). The index is made while writes go on; a busy table is skipped (run the command again later). `--drop` takes it away. It works on MySQL 8.0 and later and MariaDB 10.11 and later (on older versions and SQL Server it refuses, and the sort stays as before). From this version, a number column whose search index is newly turned on gets the numeric column at once; existing columns get it only from the command ([Commands](/command)) ([#3188](https://github.com/exceedone/exment/pull/3188))
    - Large tables are faster (our test environment, the same data, 7.3.14 → 7.3.15)
        - Forms with a 1:N child table: a form with 60 select boxes, 30 file fields and 31 autocompletes opens in about 0.9–1.1 s instead of about 2.4–2.6 s ([#3163](https://github.com/exceedone/exment/pull/3163), [#3177](https://github.com/exceedone/exment/pull/3177))
        - YES/NO switches: 600 switches (120 rows) open in about 1.25–1.32 s instead of 17.6–19.0 s. The timers of hidden switches stop when the page changes ([#3160](https://github.com/exceedone/exment/pull/3160))
        - Date fields: the calendars are made when a date field is first used. Going back and forth between the list and the form no longer keeps old calendars and does not slow down ([#3152](https://github.com/exceedone/exment/pull/3152), [#3154](https://github.com/exceedone/exment/pull/3154))
        - Data list with pinned columns: the pinning takes about 0.06 s instead of 0.21 s (20 columns, 3 pinned) ([#3158](https://github.com/exceedone/exment/pull/3158), [#3175](https://github.com/exceedone/exment/pull/3175))
        - 500,000 rows: sort by a date column with the search index in about 0.2 s instead of about 1 s ([#3171](https://github.com/exceedone/exment/pull/3171)). After `php artisan exment:index-numeric --all`, sort by a number column in about 0.19–0.4 s instead of 1.3–1.6 s ([#3188](https://github.com/exceedone/exment/pull/3188)). Export of all data as CSV (500,000 rows × 20 columns) finishes with about 123 MB of memory (7.3.14 stopped with a memory error) ([#3173](https://github.com/exceedone/exment/pull/3173))
1. Fixes
    - Date fields of a data form: a click opened two calendars at once, one over the other (since 7.3.0). One calendar opens, as in 7.2 ([#3167](https://github.com/exceedone/exment/pull/3167))
    - Web installer of a new site: with an `.env` that cannot be written, "Next" came back to the same screen with no message. Every page of the installer now says so and what to do (make `.env` in the Exment folder writable; see [the server settings](/server)). The key made on the first screen is kept to the end ([#3198](https://github.com/exceedone/exment/pull/3198))
    - `php artisan exment:import` with the files of an exported zip: the settings file `##setting##.csv` stopped the command and no file was imported. It is read as the import settings, as the import from the screen does ([#3184](https://github.com/exceedone/exment/pull/3184))
    - `php artisan exment:import`: the `comment.csv` of an export with comments reported every row as an error. It is skipped, as the import from the screen does ([#3186](https://github.com/exceedone/exment/pull/3186))
    - Data list: a URL with a sort by a name that is not a column (such as a column removed later) showed an error page. The sort is ignored and the list is shown in its usual order ([#3194](https://github.com/exceedone/exment/pull/3194))
1. Other
    - CI: the tests of 7.3 run on the released exment-admin-core 2.1.x, as the sites use ([#3166](https://github.com/exceedone/exment/pull/3166))
    - Security check: the list of known application keys covers all the download archives on exment.net ([#3200](https://github.com/exceedone/exment/pull/3200))

## v7.3.14 (2026/12/16)
<span class="red bold">How to update</span>: take a backup, run your usual `composer update` (sites installed from the zip: replace the files with the new zip), then run `php artisan exment:update`. If the version does not go up, see [Updating Exment](/update_vs_upgrade).

- No database migration.
1. Behaviour changes
    - Account inactivity check, on a site with a custom "Date and time display format" (for example "Y年m月d日 H時i分s秒"): the nightly [job](/account_inactivity) ended with an error there until now, so it starts working after the update. People who have not signed in for the set number of days get the notice first; nobody is stopped for inactivity without a notice. <span class="red bold">If "Leaving date column" is set and its action is "Stop (automatic)"</span>, the accounts of people whose leaving date has passed are stopped on the first night after the update, without a notice (a night stops 5 people or 5% of all at most; with more, nobody is stopped and the administrators are told). Before updating, look at the leaving dates and at the settings of the account inactivity check ([#3150](https://github.com/exceedone/exment/pull/3150))
1. Improvements
    - Operation log: the webhook URL of the notification settings (`webhook_url`) and two LINE settings used by plugins (`line_channel_secret`, `line_channel_access_token`) are written as `***`, like the other setting values. Only the logged copy changes; saving the setting is the same ([#3117](https://github.com/exceedone/exment/pull/3117))
    - Document layouts: the reason a document cannot be shown or issued is given in the language of the person, not in the language of the document. An issuer whose name is empty counts as no issuer, and the data page shows the message in place of "Preview" and "Issue" ([#3120](https://github.com/exceedone/exment/pull/3120))
    - Forms: a form with a 1:N child table that has many autocomplete fields in its rows changes page faster after saving (on a test site, with a record of many rows, about 2.0 s became about 0.65 s). The suggestions work as before ([#3148](https://github.com/exceedone/exment/pull/3148))
1. Fixes
    - Custom table: the link in the help of "Use ID as Label" pointed to a place that is not in the manual. It opens the explanation on the [Custom table settings](/table) page ([#3125](https://github.com/exceedone/exment/pull/3125))
    - Opening a form with an editor column and no value (a new notice, for example) wrote a deprecation notice to the log ([#3125](https://github.com/exceedone/exment/pull/3125))
    - Notifications: notifications made in the same second are listed newest first (the bell list and the "notifications" box of the dashboard). Their order was not decided before, so the notifications shown could differ from one read to the next ([#3137](https://github.com/exceedone/exment/pull/3137))
    - Saving the settings of a plugin that has events wrote a deprecation notice to the log (PHP 8.1 and later). The status names of a workflow are handled the same way ([#3141](https://github.com/exceedone/exment/pull/3141))
    - Plugins (export): the file made by the plugin is sent with its content type. It was sent with no type before, so a zip arrived as `text/html`; a zip is now `application/zip` ([#3143](https://github.com/exceedone/exment/pull/3143))
    - On a site whose "Date and time display format" is "Local（Y年m月d日 H時i分s秒）" or the like, the nightly check of [accounts not used](/account_inactivity) (`php artisan exment:account-inactivity`) ended with an error every night, and "Alerts of the logs" (`log_alerts`) failed from the second run on. The default of the features of a plugin installed later, and the Feature Management page with a plugin that has features not decided yet, also work with this format now ([#3150](https://github.com/exceedone/exment/pull/3150))

## v7.3.13 (2026/12/16)
<span class="red bold">How to update</span>: take a backup, run your usual `composer update` (sites installed from the zip: replace the files with the new zip), then run `php artisan exment:update`. If the version does not go up, see [Updating Exment](/update_vs_upgrade).

- No database migration.
1. Behaviour changes
    - <span class="red bold">The exit code of `php artisan exment:check-connection`:</span> 0 (success) when connected, 1 when not (the reverse of before). Fix scripts that read it ([Command list](/command)) ([#3070](https://github.com/exceedone/exment/pull/3070))
    - <span class="red bold">Backup and restore (MariaDB 11.4 or later clients):</span> when Exment's database settings (PDO) have no TLS settings, `mysqldump` and `mysql` get `--skip-ssl`. A site that sets TLS only in my.cnf should add `--ssl` to `EXMENT_DB_DUMP_OPTIONS` and `EXMENT_DB_RESTORE_OPTIONS`. `--ssl-cipher` is passed too. With PDO not checking the CA (`MYSQL_ATTR_SSL_VERIFY_SERVER_CERT=false`), `--ssl-ca` and `--ssl-capath` are not passed, as PDO does, and the clients still connect with TLS ([#3068](https://github.com/exceedone/exment/pull/3068))
    - Data API: a body whose rows in `value` / `data` are not objects (`{"value": ["abc"]}` and others) gets 400 (validation error), not 500 ([#3078](https://github.com/exceedone/exment/pull/3078))
1. Improvements
    - Data list: the pinned columns and the grouping column are saved in the browser for each view. The grouping now stays after the browser is closed, and setting them on one view no longer changes another view of the same table. Columns pinned with an earlier version are kept for the views that have them ([#3030](https://github.com/exceedone/exment/pull/3030), issue [#3022](https://github.com/exceedone/exment/issues/3022))
    - [Access by country](/country_filter): countries are searched and chosen by name, the buttons are above the field, and the times of the checks are in the time zone of the site ([#3049](https://github.com/exceedone/exment/pull/3049), [#3051](https://github.com/exceedone/exment/pull/3051), [#3056](https://github.com/exceedone/exment/pull/3056))
    - Left menu: a group with one visible menu is drawn as that menu ([#3059](https://github.com/exceedone/exment/pull/3059))
    - Config cache: when the config cache (`config:cache`) is offered on the setup and tuning pages, a help text says to run `php artisan config:clear` after changing `.env` by hand (a `.env` written from the screens of Exment clears it automatically) ([#3073](https://github.com/exceedone/exment/pull/3073))
    - The `composer update` run by `php artisan exment:update` gets `--optimize-autoloader`, so a class map is written and the API and other pages are faster ([#3075](https://github.com/exceedone/exment/pull/3075))
    - Document layouts: when no issuer is registered, the data page shows a message in place of "Preview" and "Issue" (with a link to the issuer settings for system administrators). When a preview cannot be opened, a page gives the reason and a link back to the data. The issuer is right-aligned on every kind of document (layouts already created too). The quote and order confirmation presets also print the registration number of the issuer (only when it has one; for a layout already created, add `registration_number` to `show` of the issuer block) ([#3104](https://github.com/exceedone/exment/pull/3104))
    - New version notice: the version is read from the newer metadata of Packagist (Composer 2), and in the former way when that cannot be read ([#3107](https://github.com/exceedone/exment/pull/3107))
    - Log: the one-time notice of PhpSpreadsheet 1.x that says the branch is deprecated is no longer written to the log. Excel import and export work as before ([#3098](https://github.com/exceedone/exment/pull/3098))
1. Getting ready for 8.0 (`php artisan exment:prepare-80`)
    - With `--write`, `phpoffice/phpspreadsheet` is written as `^5.13` (it was `^2.4.10`, and the next `composer update -W` could not be resolved) ([#3106](https://github.com/exceedone/exment/pull/3106))
1. Fixes
    - MySQL and MariaDB: the PDO TLS options set in `config/database.php` (`SSL_CAPATH`, `SSL_CERT`, `SSL_KEY`, `SSL_CIPHER`, `SSL_VERIFY_SERVER_CERT`) were dropped. The TLS options of a `DB_CONNECTION=mariadb` connection are kept too ([#3061](https://github.com/exceedone/exment/pull/3061)). Thanks to the reporter of issue [#3058](https://github.com/exceedone/exment/issues/3058) for the report and the suggested fix.
    - The Japanese confirm dialog showed `\r\n` ([#3040](https://github.com/exceedone/exment/pull/3040))
    - Copying a row of a child table could lose the copied values. The linkage (related linkage and filtered select options) of the copied row is kept too ([#3044](https://github.com/exceedone/exment/pull/3044))
    - SQL Server: lists (data list, dashboard, kanban) of a view sorted by ID ended in an error ([#3095](https://github.com/exceedone/exment/pull/3095))
    - `php artisan exment:restore`: with no backup at all, the command stopped on an error. It now shows a message and ends with exit code 1 ([#3095](https://github.com/exceedone/exment/pull/3095))
    - Export: "current page" of a table with an n:n relation gave an empty relation sheet ([#3107](https://github.com/exceedone/exment/pull/3107))
    - Plugin upload: a zip made with Windows PowerShell (`Compress-Archive`) ended on an error page. A broken PHP file, a broken zip and a zip without config.json each get their own message ([#3107](https://github.com/exceedone/exment/pull/3107))
    - Organizations: saving is refused when the parent organization is the organization itself or one under it (form, API, import). An organization already saved that way can still be saved as it is, and corrected at any time ([#3108](https://github.com/exceedone/exment/pull/3108))
    - "Input Only Once" columns: saving a new record right after another record of the same table was saved could be refused with "cannot be changed" ([#3111](https://github.com/exceedone/exment/pull/3111))
1. Other
    - CI: the update test always checks the next version ([#3031](https://github.com/exceedone/exment/pull/3031))

## v7.3.12 (2026/12/14)
> <span class="red bold">If you run the update files (ExmentUpdateLinux.sh and so on) automatically</span>: files downloaded before December 14, 2026 may stop just before the database update. Replace them with the new files ([If you update automatically](/update_auto_force)).

This version replaces 7.3.11, which was withdrawn. If you installed 7.3.11, just update as usual.

<span class="red bold">How to update</span>: take a backup, run your usual `composer update` (sites installed from the zip: replace the files with the new zip), then run `php artisan exment:update`. If you come from 7.3.10 or earlier, or the version does not go up, see [Updating Exment](/update_vs_upgrade).

- No database migration.
1. Updating
    - `php artisan exment:update` is the one command. When composer.json still has old parts (the old SAML packages, `laravel/pint`, Exment pinned to one version, the `audit.ignore` setting), it fixes them, takes the backup, runs `composer update` and finishes the update. If composer fails, composer.json and composer.lock are put back. It no longer asks a question, so `--force` is not needed (it is still accepted) ([#3021](https://github.com/exceedone/exment/pull/3021))
    - Switch: `--no-composer`, or `EXMENT_UPDATE_RUNS_COMPOSER=false`, for SaaS, Docker and scripts that run composer themselves. The update button and the restore never run composer ([#3021](https://github.com/exceedone/exment/pull/3021))
    - `composer update` now reaches the new version even when composer.json still has the old SAML packages. Until they are replaced, the SAML login is stopped and the administrators are told what to run; password login still works ([#3010](https://github.com/exceedone/exment/pull/3010))
    - Dashboard and security check: a notice when composer.json pins Exment to one version; `laravel/pint` and the `audit.ignore` setting are shown as cautions ([#3004](https://github.com/exceedone/exment/pull/3004)). The update line is shown only when a newer version of the site's own line exists, and the SAML notice names the versions needed (php-saml 4.6, xmlseclibs 4.0.2) ([#3018](https://github.com/exceedone/exment/pull/3018))
    - SAML: the command shown to install the SAML library also fixes `laravel/socialite` to 5.30.0 ([#2981](https://github.com/exceedone/exment/pull/2981))
1. Security check
    - A warning while a known key remains among the previous application keys after a key change, with the remaining steps ([#2988](https://github.com/exceedone/exment/pull/2988))
    - Install: a new application key is made when the key is empty or not the site's own. Installed sites are not changed ([#2975](https://github.com/exceedone/exment/pull/2975))
1. Fixes
    - Select columns: a value with both `[` and `]` (for example `AAA[BBB]CCC`) was shown blank in the list and the detail page ([#2994](https://github.com/exceedone/exment/pull/2994))
    - Language: after changing the language, the notification bell and the workflow tasks are shown in the new language at once ([#2986](https://github.com/exceedone/exment/pull/2986))
    - The code editor of an unknown plugin, and login page images or favicon that are not set: "not found" (404) instead of an error (500) ([#2974](https://github.com/exceedone/exment/pull/2974))
    - Backup: `php artisan exment:backup` fails with a clear message when the file cannot be saved or the database cannot be reached ([#3012](https://github.com/exceedone/exment/pull/3012))
    - Restore: the site keeps its own `EXMENT_DB_DUMP_OPTIONS` and `EXMENT_DB_RESTORE_OPTIONS` ([#2996](https://github.com/exceedone/exment/pull/2996))
1. Other
    - Tests: a check against three kinds of mistakes that broke the code before ([#2991](https://github.com/exceedone/exment/pull/2991))

## v7.3.10 (2026/12/13)
> <span class="red bold">If you run the update files (ExmentUpdateLinux.sh and so on) automatically</span>: files downloaded before December 14, 2026 may stop just before the database update. Replace them with the new files ([If you update automatically](/update_auto_force)).

<span class="red bold">How to update</span>: please update to 7.3.12 now. On a site on 7.3.9 or earlier, the usual `composer update` alone may leave the site on the previous version without any error. For the steps, see [Updating Exment](/update_vs_upgrade).

- Includes an update of the SAML library. The database is updated (menu icons), by `php artisan exment:update`.
1. Security
    - SAML: following upstream security advisories, the SAML library is now `onelogin/php-saml` 4.6 and `robrichards/xmlseclibs` 4.0.2. `aacotroneo/laravel-saml2` is no longer used. ([#2962](https://github.com/exceedone/exment/pull/2962))
    - SAML: a SAML response is checked before it is processed, and a user whose login fails sees a general message (the reason is logged and shown by the login test of the login settings). The response size limit is `EXMENT_SAML_RESPONSE_MAX_BYTES` (default 512 KB) ([#2859](https://github.com/exceedone/exment/pull/2859))
1. Notes for the update
    - For the steps, see [Updating Exment](/update_vs_upgrade). If your SAML IdP encrypts assertions with RSA-1.5, switch the IdP to RSA-OAEP first.
    - The minimum `laravel/framework` is ^12.76.0 ([#2851](https://github.com/exceedone/exment/pull/2851))
1. Getting ready for 8.0 (`php artisan exment:prepare-80`)
    - It writes `"exceedone/exment": "^8.0"` (7.3.9 wrote `^7.4`; run it again and it is set to `^8.0`). `exment:prepare-74` keeps working ([#2913](https://github.com/exceedone/exment/pull/2913))
    - It writes `onelogin/php-saml` ^4.6 ([#2962](https://github.com/exceedone/exment/pull/2962)) and adds `PKSA-2q83-1815-s24b` to `config.audit.ignore` of composer.json ([#2960](https://github.com/exceedone/exment/pull/2960))
1. Fixes
    - My insights: the page no longer fails with an SQL error when you have opened files; files in the trash are left out ([#2968](https://github.com/exceedone/exment/pull/2968))
    - Mail: with the asynchronous mail queue, the mail send log records the sending user ([#2969](https://github.com/exceedone/exment/pull/2969))
    - Menu: a group shown only to some role groups shows the tables a user may see to other users too ([#2947](https://github.com/exceedone/exment/pull/2947)); no two menus of Exment share an icon (icons an administrator chose stay) ([#2951](https://github.com/exceedone/exment/pull/2951))
    - Site design: moving between the settings menu and the site menu shows the right menu without F5 ([#2895](https://github.com/exceedone/exment/pull/2895))
    - Feature management: a search shows the plugin features it finds, and each tab shows the number of rows found ([#2893](https://github.com/exceedone/exment/pull/2893), [#2908](https://github.com/exceedone/exment/pull/2908), [#2948](https://github.com/exceedone/exment/pull/2948))
    - Restore: a backup of an older line is restored with a note in the user's language ([#2934](https://github.com/exceedone/exment/pull/2934))
    - Kanban: a space between the number and the unit ([#2901](https://github.com/exceedone/exment/pull/2901)); typos fixed ([#2956](https://github.com/exceedone/exment/pull/2956))
1. Improvements
    - Plugin JS and CSS are kept by the browser until the file changes ([#2924](https://github.com/exceedone/exment/pull/2924))
    - Dashboard: each box is shown at once from the copy the browser tab kept, then replaced by the fresh one ([#2929](https://github.com/exceedone/exment/pull/2929))

## v7.3.9 (2026/12/10)
- Update with `composer update` (or replace a zip site), then run `php artisan exment:update`. The database is not updated.
- No new features: fixes on top of v7.3.8.
- <span class="red bold">Important: deleting a record to the trash and restoring it no longer saves the record again, so its values stay exactly as they were (before, a 20-digit integer could be rounded and an empty value could become 0).</span>
- **Fixes**
    - Trash and restore keep the values of a record; the record is not saved again ([#2831](https://github.com/exceedone/exment/pull/2831))
    - With `EXMENT_MAIL_SETTING_ENV_FORCE=true`, saving the system settings no longer empties the saved mail server values ([#2842](https://github.com/exceedone/exment/pull/2842)). Mail kept working while the setting was on, but turning it off later left no mail server.

## v7.3.8 (2026/12/10)
- Update with `composer update` (or replace a zip site), then run `php artisan exment:update`. The database is not updated.
- No new features: fixes for read-only columns in forms (since 7.3.5) and for the login lock. The 7.2 maintenance version v7.2.13 is released on the same day.
- <span class="red bold">Important: on 7.3.5 to 7.3.7, a table whose form shows a file or image column read-only could not be saved at all (new or edit; nothing is shown on the screen). Please update soon.</span>
- <span class="red bold">If a read-only column was saved empty (or with its old value) on 7.3.5 to 7.3.7</span>
    - Calc formulas with "Calculate empty as 0" or with %, ^ or functions, records made by copy or "Copy from", and records sent from public forms with URL values. After updating to 7.3.8, open such a record and save it again.
- **Fixes**
    - Forms: a read-only calc column follows "Calculate empty as 0", and a formula the server cannot work out (%, ^, functions) keeps the result shown in the browser ([#2784](https://github.com/exceedone/exment/pull/2784))
    - Forms: a record with a read-only file, image or multiple-file column can be saved again ([#2791](https://github.com/exceedone/exment/pull/2791))
    - Forms: a read-only date and time column shifted by the time difference on every save when the user's time zone differed from the site's ([#2791](https://github.com/exceedone/exment/pull/2791))
    - Forms: a read-only column lost its value with the list's "Copy", with "Copy from", and in public forms with URL values; the server now rebuilds the value from the source record or the URL ([#2793](https://github.com/exceedone/exment/pull/2793))
    - Login: a successful 2-step verification and a password change or reset clear the count of failed logins. `php artisan exment:login-unlock {user code or email}` (`--all` for everyone) lets an administrator unlock a user ([#2786](https://github.com/exceedone/exment/pull/2786))
- **Notes**
    - Since 7.3.5, a login lock lasts `EXMENT_DECAY_MINUTES` minutes (default 60; earlier versions read the value as seconds, so it was 1 minute). Set a smaller value for a shorter lock.
    - Since 7.3.5, values that form scripts or script plugins put into read-only columns are not saved (calc formulas and data links are not affected). Use a column that is not read-only for such values.

## v7.3.7 (2026/12/10)
- Update with `composer update` (or replace a zip site), then run `php artisan exment:update`. The database is not updated.
- No new features: a version of fixes and of a lighter boot of each request. The 7.2 maintenance version v7.2.12 is released on the same day.
- <span class="red bold">If a read-only calc-formula column was saved empty (or with its old value) on 7.3.5 or 7.3.6</span>
    - After updating to 7.3.7, open such a record and save it again (or edit a value the formula reads); the result of the formula is saved.
- **Fixes**
    - Forms: a calc-formula column shown read-only was not saved with the result of its formula (empty on a new record, the old value on an edit; a regression of 7.3.5). At save, the server now works it out from the values sent. The value sent for the column itself is still not used, so a read-only column cannot be set by hand. A formula that cannot be worked out (a value it reads is empty) keeps the current value ([#2743](https://github.com/exceedone/exment/pull/2743)).
    - Forms: the +/- buttons of a number field changed the value but did not recalculate the calc-formula columns that use it (typing a value did). They now recalculate, also in the rows of a child table (and rows added later) ([#2756](https://github.com/exceedone/exment/pull/2756)).
    - Custom columns: a column saved with the search index off kept freeword search on. A column without the index is now saved with freeword search off, and the column list shows the freeword mark only when the index is on ([#2755](https://github.com/exceedone/exment/issues/2755), [#2763](https://github.com/exceedone/exment/pull/2763)).
    - Plugins and templates: the temporary folder of an install or an import was named after the second only. Two operations in the same second (a plugin installed while a template is imported, for example) shared it, and the first to finish deleted the files of the other. The name is now unique to each operation, and the empty folder is removed afterwards ([#2667](https://github.com/exceedone/exment/pull/2667), [#2772](https://github.com/exceedone/exment/pull/2772)).
- **Improvements**
    - Fewer reads on each request: the class of each plugin is made once at boot, and the language folders, the menu titles and the plugin files are looked up once ([#2716](https://github.com/exceedone/exment/pull/2716)).
    - `php artisan exment:update` and `php artisan cache:clear` start without loading the views and routes of the plugins, so a plugin that stops PHP cannot stop the commands that bring a site back ([#2716](https://github.com/exceedone/exment/pull/2716)).
    - Avatars: the browser keeps a user's avatar for a day (it was 10 minutes). It is still private, and the login is still checked when the browser asks again. Other files keep the 10 minutes ([#2718](https://github.com/exceedone/exment/pull/2718)).
    - For applications built on Exment: `CoreExtensions::addScheduleIdleCheck()` tells the scheduler when a job added with `CoreExtensions::addSchedule()` has nothing to do; such a job is then not started (`EXMENT_SCHEDULE_SKIP_IDLE`) ([#2712](https://github.com/exceedone/exment/pull/2712)).

## v7.3.6 (2026/12/09)
- Update with `composer update` (or replace a zip site), then run `php artisan exment:update`. The database is updated (the repeated columns of the "All data" views are removed). If you cannot run the command, log in as a system administrator and use the "Update" button on the dashboard.
- No new features: a version of fixes and of a lighter load on the server.
- <span class="red bold">If your site imported the same template again (with other table names) up to 7.3.5</span>
    - The forms and views of the earlier table may have moved to the new table, and their columns may be lined up two or three times. After updating to 7.3.6, run `php artisan exment:check-template-views` to check. It changes nothing and shows the rows and the tables with problems. `--fix` fixes only what can be fixed safely (take a backup first). For details, see "Check forms and views broken by a template import" in the [command list](/command) ([#2705](https://github.com/exceedone/exment/pull/2705), [#2707](https://github.com/exceedone/exment/pull/2707), [#2709](https://github.com/exceedone/exment/pull/2709)).
- **Security**
    - SAML sign-out: the answer of the IdP (LogoutResponse) is also accepted by POST (the HTTP-POST binding; it was a 405 error). The answer is checked: the issuer, the destination, the status, the signature, and that it answers the request this site sent. When it cannot be confirmed, the session of this site still ends, and the login page says that the sign-out at the IdP could not be confirmed ([#2693](https://github.com/exceedone/exment/pull/2693)).
- **Improvements**
    - Scheduled jobs: a job with nothing to do is not started (the maintenance check, the seal of the logs, the data sync, and batch plugins that say they have nothing to do). On a small server, the load on the CPU every five minutes is lower. To keep the old behavior, write `EXMENT_SCHEDULE_SKIP_IDLE=false` in .env ([#2700](https://github.com/exceedone/exment/pull/2700)).
- **Fixes**
    - Backup: the working folder of a backup that was stopped or failed (by a time limit, the memory limit and so on) stayed and kept using the disk. Such folders are removed ([#2694](https://github.com/exceedone/exment/pull/2694)).
    - Template import: an imported table could take over a form or a view of another table. The forms and views of the import are now made new ([#2704](https://github.com/exceedone/exment/pull/2704)).
    - The "All data" view and the form of a new table could show the same column twice. The repeated columns there now are removed by `exment:update` ([#2704](https://github.com/exceedone/exment/pull/2704)).
    - Queue workers: a later job could use data as an earlier job had read it. The data is read again for each job ([#2704](https://github.com/exceedone/exment/pull/2704)).

## v7.3.5 (2026/12/08)
- Update with `composer update` (or replace a zip site), then run `php artisan exment:update`.
- Security fixes on top of v7.3.4.
- **Security**
    - Webhook destinations: a stricter check of the host.
    - Login: the lockout after failed logins lasts as configured.
    - Forms: read-only columns are kept on the server too.
- **Fixes**
    - A site without the key files of the API (for example restored from a backup of v6 that had the API on) no longer shows 500 on every page; `exment:install` and `exment:update` (also the update after a restore) make the keys when missing ([#2685](https://github.com/exceedone/exment/pull/2685)).
    - The logo, the small logo and the favicon are no longer a broken link after logging in and out ([#2686](https://github.com/exceedone/exment/pull/2686), [#2688](https://github.com/exceedone/exment/pull/2688)).
    - SAML sign-out: the request sent to the identity provider names the user and the session again ([#2677](https://github.com/exceedone/exment/pull/2677)).

## v7.3.4 (2026/12/08)
- Update with `composer update` (or replace a zip site), then run `php artisan exment:update`. The database is updated (the lines of the bundled packs become tables). If you cannot run the command, log in as a system administrator and use the "Update" button on the dashboard (from 7.3.4; see "Updating and restoring" below).
- No new features: a version of faster pages and fixes.
- <span class="red bold">If you use the HR pack: please review its permissions</span>
    - In the bundled HR pack, the role group "Staff" could see every row and every field of the staff list (staff number, employment type, start date, status, notes and so on). From 7.3.4, a newly installed HR pack lets only the role group "HR / General affairs" see the staff list and the other tables of the pack ([#2543](https://github.com/exceedone/exment/pull/2543)).
    - The permissions of a site that already has the HR pack do not change by themselves. Review them in one of these ways:
        1. Admin settings → Role groups → open "Staff" and remove "View all data" of the staff list.
        2. To let the staff see each other's names, departments and extensions, use the directory of the official plugin "Exment Plugin HR" (it shows only the name, department, position, extension and place of work).
    - If other role groups can also see the staff list, check those settings too.
- **Security**
    - Sites that sign in with SAML: a fix in the processing of the sign-in. Sites that use SAML should update to 7.3.4.
- **Updating and restoring (no command needed)**
    - After a backup of an older version (v6 and so on) is restored, the same as `php artisan exment:update` runs by itself. When it is done, the progress and the log of the restore say "The update after the restore (the same as php artisan exment:update) is done too." Only when it fails does the restore tell you to run the command on the server ([#2649](https://github.com/exceedone/exment/pull/2649)).
    - A restore no longer stops when a table of the backup (such as `failed_jobs` of v6) has rows; the rows are kept ([#2649](https://github.com/exceedone/exment/pull/2649)).
    - When the files are replaced with a new version and the database is not updated yet, the dashboard of the system administrators shows "An update is waiting" with an "Update" button. It puts the site in maintenance and runs the same as `php artisan exment:update`. Other users do not see it ([#2650](https://github.com/exceedone/exment/pull/2650)).
- **Changes in behavior**
    - The lines of the bundled packs (the lines of quotes, orders, delivery notes and invoices, the contacts of customers, the lines of expenses and stocktaking, the to-dos of HR procedures) are entered as a table (one line per row). On a site that already has the packs, `exment:update` changes them to tables. A form block that a person set to "table form" stays as it is ([#2544](https://github.com/exceedone/exment/pull/2544), [#2569](https://github.com/exceedone/exment/pull/2569)).
    - The Japanese words of the screens are now everyday IT and business words; some screen names change in Japanese ([#2528](https://github.com/exceedone/exment/pull/2528)).
    - Texts that were shown in Japanese in any language (the weekdays of the operation log deletion, the LDAP settings, the settings of the external database plugins, the dashboard guidelines, the LINE tables and so on) are shown in the user's language ([#2541](https://github.com/exceedone/exment/pull/2541)).
- **Improvements (speed)**
    - Attachments and avatar images: the browser keeps them for 10 minutes, and after that only asks whether they changed (if not, the storage is not read). Sites on S3 and other cloud storage no longer read the same image on every page. The redirect (302) to S3 is also kept for a while ([#2640](https://github.com/exceedone/exment/pull/2640), [#2642](https://github.com/exceedone/exment/pull/2642)).
    - The response of an attachment has the time of each step (database, permissions, storage and so on) in Server-Timing: see where the time goes in the browser's developer tools (Network → Timing) ([#2642](https://github.com/exceedone/exment/pull/2642)).
    - Dashboard: the count of the pager of a list box is kept for 60 seconds; the rows are read every time ([#2630](https://github.com/exceedone/exment/pull/2630)).
    - Security check and Insights: the page opens at once, and the items come one by one with the progress. The results are kept for 10 minutes; "Check again" checks again ([#2614](https://github.com/exceedone/exment/pull/2614)).
    - Security check: the site's check of itself waits less (2 to 3 seconds) and tries only once when there is no answer. When `APP_URL` in .env is empty, or is `http://localhost` while the site is opened at another address, it is not checked and the page says so. The result of the check of the administrator's password is kept (it is checked again when the password changes) ([#2626](https://github.com/exceedone/exment/pull/2626), [#2628](https://github.com/exceedone/exment/pull/2628)).
    - Faster pages (fewer reads): Performance tuning, Insights, the IT audit report, Scheduled jobs, Feature management, My insights and the packs of Feature management ([#2616](https://github.com/exceedone/exment/pull/2616), [#2618](https://github.com/exceedone/exment/pull/2618), [#2620](https://github.com/exceedone/exment/pull/2620), [#2623](https://github.com/exceedone/exment/pull/2623), [#2624](https://github.com/exceedone/exment/pull/2624)).
    - The Performance tuning page also checks that `LOG_LEVEL` is not left at `debug` or `info`, and that the number of PHP-FPM children is not too large for the CPUs ([#2638](https://github.com/exceedone/exment/pull/2638)).
- **Improvements (others)**
    - The backup page shows whether the last backup was written to the end; if not, it tells you not to use that backup (backups before 7.3.2 show "not checked") ([#2504](https://github.com/exceedone/exment/pull/2504)).
    - Easy setup of Meilisearch: NSSM is no longer needed on Windows Server (it runs with the Windows Task Scheduler). `php artisan exment:meili-setup` waits for the database (`--wait-db`) ([#2611](https://github.com/exceedone/exment/pull/2611), [#2613](https://github.com/exceedone/exment/pull/2613)).
- **Fixes**
    - Insights: pressing a period button ("last 30 days" and so on) left the charts empty; the same on the page of your own API keys ([#2635](https://github.com/exceedone/exment/pull/2635)).
    - The notification list and its filters, and the caution of the OAuth settings, showed keys (`exment::exment.…`) instead of words; the screen-reader text of the split button was in English ([#2554](https://github.com/exceedone/exment/pull/2554)).
    - After the first preview of an Office file, the time limit of that process was not set back ([#2546](https://github.com/exceedone/exment/pull/2546)).
    - Files: a file that cannot be read from the storage is a 404 (it was an error), and deleting the data goes on when the file cannot be deleted from the storage ([#2542](https://github.com/exceedone/exment/pull/2542)).
    - After the language was changed and saved in the personal settings, the menu and the top bar stayed in the old language ([#2542](https://github.com/exceedone/exment/pull/2542)).
    - With several sites on one server, the API rate limit was counted across the sites ([#2542](https://github.com/exceedone/exment/pull/2542)).
    - The switches of lists and screens showed as plain check boxes for a moment; the link text of a document is now the real file name ([#2542](https://github.com/exceedone/exment/pull/2542)).
    - Restore: with a backup whose table definitions have Japanese, columns and lines of the log of a command restore could be cut in the middle of a character ([#2563](https://github.com/exceedone/exment/pull/2563)).
    - A site installed from a development branch showed the notice of a version that `composer update` cannot reach ([#2560](https://github.com/exceedone/exment/pull/2560)).
    - The Meilisearch install script checks the downloaded file with sha256. On servers with SELinux enabled (RHEL, Rocky and so on), Meilisearch could fail to start ([#2556](https://github.com/exceedone/exment/pull/2556), [#2572](https://github.com/exceedone/exment/pull/2572)).

## v7.3.3 (2026/12/07)
- <span class="red bold">v7.3.2 was not released on its own.</span> v7.3.3 includes everything of v7.3.2 below. From 7.3.1 too, run `php artisan exment:update` after `composer update`.
- Update with `composer update` (or replace a zip site), then run `php artisan exment:update`. The database is updated.
- Requirements: tested on PHP 8.3 and 8.4. <span class="red bold">PHP 8.5 is supported from Exment 7.4 (7.3.x cannot be installed on PHP 8.5).</span> PHP 8.2's security support ends on December 31, 2026 ([Requirements](/server)).
- Docker ([docker-exment](https://github.com/exceedone/docker-exment)): the MariaDB container is 10.11 instead of 10.4, and the PHP image is on Debian 13. The nginx, redis and phpMyAdmin images are fixed to a version line ([Docker setup](/install_docker)). The data of a MariaDB container is upgraded when 10.11 first starts on it; take a backup before.
- <span class="red bold">New features are off at first.</span> Turn them on in [Feature management](/feature).
- **New features**
    - [Site design (themes)](/site_theme): choose a theme on [Appearance] and set its colors and logo. The left menu is split into the settings and the daily screens. The first theme is the official plugin "Corporate". Off at first
    - [Automatic thinning of older file versions](/version_thinning): older versions of attachments and of the file server go to the trash every night by a policy. Off at first
    - Feature management is shown in the tabs Core, Integrations, AI and Plugins
    - The API rate limit can be set on the system settings screen; empty or 0 means 60. `EXMENT_API_MAX_RATE_LIMIT` in .env wins when set ([#2533](https://github.com/exceedone/exment/pull/2533), [When the API returns 429](/additional_429_too_many))
    - Teams channel notifications accept a Power Automate workflow URL too. Webhook URLs work as before
- **Improvements**
    - On MySQL and MariaDB, the views of Exment are made with "SQL SECURITY INVOKER": the workflow screens and the backup do not stop when the database user who made them is gone (after a move, for example). `php artisan exment:update` makes them again
    - A view that cannot be read is shown as a warning before a backup (the backup goes on)
    - A restore that ends with errors shows what happened and the record of the run; the restore log lists the migrations it ran; the run history is shown after restoring a v6 backup ([#2531](https://github.com/exceedone/exment/pull/2531))
    - The hint to update the database says "php artisan exment:update" everywhere ([#2538](https://github.com/exceedone/exment/pull/2538))
    - Faster sorting of lists. The names and descriptions of themes in the language of the screen ([#2536](https://github.com/exceedone/exment/pull/2536))
- **Fixes**
    - Backup runs: when the server could not read the log file of a run, the page of the run showed an error. It now says that the log file cannot be read ([#2535](https://github.com/exceedone/exment/pull/2535))
    - A label in the layout settings of 2D barcodes
- **Official plugins**: the name of the Corporate theme in the language of the screen. The cache of ExmentPM prepared for 7.4 (no change on 7.3.x)
- **New settings**: `EXMENT_SITE_THEME` (the theme decided by the server), `EXMENT_AI_ENABLE` (false hides the AI features in Feature management), `EXMENT_API_MAX_RATE_LIMIT_SETTING` (false hides the API rate limit on the system settings) ([Configuration](/config))
- PhpSpreadsheet 1.30.9 or later is required (1.29.x is blocked by security advisories in composer)

## v7.3.2 (not released on its own: released in v7.3.3)
- <span class="red bold">It includes everything up to v7.3.1.</span> How to update: `composer update` and `php artisan exment:update` (a zip site is replaced). There are new tables and new scheduled jobs: run `exment:update` and keep cron (`php artisan schedule:run`) running.
- <span class="red bold">It includes a security fix.</span> Run `php artisan exment:update` after `composer update` (replace the files when you installed by zip).
- <span class="red bold">All new features are off at first.</span> Turn them on in Feature Management (the key is shown after each one below). See [here](/feature)
- **What changes by default**
    - <span class="red bold">A backup no longer holds the secrets of `.env`.</span> With "Config files" chosen, the `EXMENT_` keys, passwords and tokens (names ending in `_KEYS`, `_SECRET`, `_PASSWORD`, `_TOKEN` and the like) are left out. Names of keys (a bare `_KEY`) and APP_KEY stay. The backup lists the names it left out (never the values). When you restore to another server, set them in that server's `.env`: the restore names the ones that are missing, and warns when the APP_KEY is not the one of the backup. Keep backups as carefully as the database, since APP_KEY is still in them ([#2468](https://github.com/exceedone/exment/pull/2468))
    - The MySQL password is no longer on the command line of `mysqldump` and `mysql` (backup, restore). It is passed in a file only the PHP user can read, deleted right after ([#2468](https://github.com/exceedone/exment/pull/2468))
    - <span class="red bold">A backup now fails when the database dump (`mysqldump`) stops part way.</span> Before, a file cut short was kept as a "successful" backup, which later could not be restored. The error on the screen tells where the log of the run is ([#2493](https://github.com/exceedone/exment/pull/2493))
    - When the description of a table or a column, or the choices of a column, are changed, their old translations in other languages are removed, so every language shows the new text ([#2455](https://github.com/exceedone/exment/pull/2455))
    - The values kept with APP_KEY (2-step verification keys, SSO and LDAP secrets, password columns, password settings...) are read and written in one place. Where the encryption keys come from a service (AWS KMS, Secrets Manager, Vault), a secret is not saved while the service cannot be reached, instead of being saved with APP_KEY ([#2470](https://github.com/exceedone/exment/pull/2470))
1. Security
    - Laravel's vulnerability (CVE-2026-142612, [GHSA-8h64-cpq2-9h2g](https://github.com/advisories/GHSA-8h64-cpq2-9h2g)): a crafted JSON request body could keep the CPU of the server busy for a long time. Exment now requires Laravel 12.74.0 or later. <span class="red bold">Run `composer update` so that Laravel is 12.74.0 or later.</span> ([#2518](https://github.com/exceedone/exment/pull/2518))
1. New features
    - **[Guests](/guest)** (people from outside, such as customers and partners): they sign in and see only what is given to them by name, never what is given to everyone. Invitations by mail with a link used once, switching a user to a guest and back, rules (mail domains, how long a guest may stay...), extending and bringing back, a mail a week before a guest ends, and handing over a guest's work. Feature Management → `guest` (off by default) ([#2430](https://github.com/exceedone/exment/pull/2430), [#2439](https://github.com/exceedone/exment/pull/2439), [#2447](https://github.com/exceedone/exment/pull/2447), [#2448](https://github.com/exceedone/exment/pull/2448), [#2450](https://github.com/exceedone/exment/pull/2450), [#2454](https://github.com/exceedone/exment/pull/2454))
    - **[File sharing in WebDAV](/file_server_webdav)**: the folders of file sharing can be opened in Explorer, Finder or a WebDAV app with an app password. Read, write (upload, new folder, move, copy, delete), locks, and parts of a file. Only over https. Feature Management → `file_server_dav` (off by default) ([#2442](https://github.com/exceedone/exment/pull/2442), [#2444](https://github.com/exceedone/exment/pull/2444), [#2445](https://github.com/exceedone/exment/pull/2445), [#2446](https://github.com/exceedone/exment/pull/2446), [#2479](https://github.com/exceedone/exment/pull/2479))
    - **Review of users and permissions**
        - [Accounts not used](/account_inactivity): a person who has not signed in for 90 days is told by mail, and the account is stopped 30 days later if it is still not used (both can be changed). Stopping and bringing back by hand, with a reason. Leaving dates: a date column of the users can stop the account or list it. Feature Management → `account_inactivity` (off by default) ([#2457](https://github.com/exceedone/exment/pull/2457), [#2459](https://github.com/exceedone/exment/pull/2459))
        - [Periodic review of permissions](/access_review): the people chosen for each organization review the role groups and organizations of their users (keep, remove, change). Feature Management → `access_review` (off by default) ([#2458](https://github.com/exceedone/exment/pull/2458))
    - **[Access by country](/country_filter)**: only the countries chosen may use the site (the pages, the login, the API), by the country of the IP address (the public tables of the regional registries, updated every day). It can also be written into Apache's `.htaccess`. Ways not to shut yourself out: your own address is checked before saving, `php artisan exment:country-filter --disable`, and `EXMENT_COUNTRY_FILTER_DISABLED=true`. Feature Management → `country_filter` (off by default) ([#2466](https://github.com/exceedone/exment/pull/2466), [#2467](https://github.com/exceedone/exment/pull/2467))
    - **[Watching the logs](/log_watch)**
        - Alerts of the logs: every hour, the system administrators are told (bell and mail) of many exports or reads, sign-ins or exports at night, changes of the system permissions, and repeated failed sign-ins or locks. Feature Management → `log_alerts` (off by default) ([#2461](https://github.com/exceedone/exment/pull/2461))
        - Tamper detection of the logs: the logs are chained with a keyed hash, so a changed or deleted row is found. Copies can be sent to syslog or a file. Feature Management → `log_integrity` (off by default) ([#2462](https://github.com/exceedone/exment/pull/2462))
        - The reads and writes of the data, as a list of sentences in Log Management ([#2464](https://github.com/exceedone/exment/pull/2464))
        - The operation log and the change history mark what came through an AI (MCP and the like) ([#2484](https://github.com/exceedone/exment/pull/2484))
        - The system performance log can be deleted after a number of days, set in Log Management (kept as before until set) ([#2485](https://github.com/exceedone/exment/pull/2485))
    - **[Secrets of the server](/secrets)**
        - The database password, the mail password, the encryption keys and other secrets of the server can come from AWS Secrets Manager or HashiCorp Vault when Exment starts (`EXMENT_SECRETS_PROVIDER`) ([#2469](https://github.com/exceedone/exment/pull/2469))
        - `php artisan exment:app-key`: `status`, `migrate`, `rotate`, `forget-previous` and `rollback`, to change APP_KEY with the values kept with it (plugins' own secrets included) ([#2471](https://github.com/exceedone/exment/pull/2471), [#2472](https://github.com/exceedone/exment/pull/2472))
    - **[Sales documents](/sales_documents_send)** (with the sales pack and document layouts)
        - Send an issued document by mail with a link to receive it. Feature Management → `document_delivery` (off by default) ([#2449](https://github.com/exceedone/exment/pull/2449))
        - Invoices made every month from a schedule. Feature Management → `invoice_schedule` (off by default) ([#2451](https://github.com/exceedone/exment/pull/2451))
        - Copy a document into the next one (a quote into an order, an invoice into a receipt...) ([#2452](https://github.com/exceedone/exment/pull/2452))
        - The lines of a quote, the layouts and the names of older packs in the language of the site and of each user, and a notice when a pack of an older form lacks tables or columns ([#2475](https://github.com/exceedone/exment/pull/2475))
    - **[Data sync](/sync)**: connectors that sign in with OAuth 2.0 (Misoca, freee...) are set on the pages of the data sync; items can wait for a person to decide; a record can be sent to the service after a try ([#2435](https://github.com/exceedone/exment/pull/2435), [#2437](https://github.com/exceedone/exment/pull/2437), [#2438](https://github.com/exceedone/exment/pull/2438))
    - **The modern design**
        - Menu favorites: a star on the items of the left menu, a search of the menu, and groups kept open. Feature Management → `menu_favorites` (off by default) ([#2456](https://github.com/exceedone/exment/pull/2456))
        - [Dark mode](/dark_mode): each user chooses light, dark or the setting of the OS. Feature Management → `dark_mode` (off by default) ([#2460](https://github.com/exceedone/exment/pull/2460))
        - One [icon set](/icon_set) for the whole site. Feature Management → `icon_set` (off by default) ([#2478](https://github.com/exceedone/exment/pull/2478))
        - [Phones and tablets](/mobile): the left menu over the page, larger items. Feature Management → `mobile_layout` (off by default) ([#2465](https://github.com/exceedone/exment/pull/2465))
    - The labels of the copy buttons are shown in the language of the user, as the names of tables and columns ([#2453](https://github.com/exceedone/exment/pull/2453))
    - Document layouts and the document issuer have rows in the left menu (Settings: System) while the feature is on ([#2474](https://github.com/exceedone/exment/pull/2474))
    - Several sites on one server (a SaaS) can start their daily and hourly jobs a few minutes apart (`EXMENT_SCHEDULE_SPREAD_MINUTES`, 0 by default) ([#2463](https://github.com/exceedone/exment/pull/2463))
    - The installer warns when the security support of the PHP is ending (PHP 8.2: 2026-12-31) ([#2486](https://github.com/exceedone/exment/pull/2486))
1. Fixes
    - A document in Vietnamese and other languages printed some letters as boxes: each language now has its own font ([#2476](https://github.com/exceedone/exment/pull/2476), [#2441](https://github.com/exceedone/exment/pull/2441))
    - A confirm dialog whose words held a quote stopped the script of the page; the "all data" view of a new table is named in each language; a document is printed in its own language ([#2443](https://github.com/exceedone/exment/pull/2443))
    - The cancel button of confirm dialogs (backups, maintenance, scheduled jobs, guests...) was "Cancel" in every language ([#2473](https://github.com/exceedone/exment/pull/2473))
    - The system boxes of the dashboard (news, guideline...) could show another user's or another language's content in the same browser for a minute ([#2477](https://github.com/exceedone/exment/pull/2477))
    - `exment:restore` prints the same notes as the screen after a restore (config files skipped, a table definition cut short) ([#2483](https://github.com/exceedone/exment/pull/2483))
    - An older backup (before v7.2.9) whose table definition stopped part way can be restored: the missing tables are made again from the table settings, and what was checked and changed is written to the log of the restore ([#2490](https://github.com/exceedone/exment/pull/2490))
    - An attachment kept in a cloud storage (S3 and others) could not be read by a script of the page (a preview, for example). A small file asked with `?stream=1` (`EXMENT_FILE_STREAM_MAX_BYTES`, 20 MB at first) is sent through the server ([#2494](https://github.com/exceedone/exment/pull/2494))
    - Encrypted columns: the screens say that encrypted data cannot be read if the key is lost, and to keep a copy of the key apart from the server ([#2491](https://github.com/exceedone/exment/pull/2491))
    - Feature management: a shorter page that can be searched ([#2489](https://github.com/exceedone/exment/pull/2489))

## v7.3.1 (2026/12/02)
- A fix only. Update with `composer update` (or replace a zip site), then `php artisan exment:update`.
- **Fix**
    - In a true/false (boolean) column whose values are text (for example 「確認済」 / 「未確認」), a condition "equals" always matched and "not equal" never did. This affected data update buttons, workflow branches, notifications and the other conditions checked on a record. They are compared as text again, as in 6.2. Yes/No columns and true/false columns with number values are unchanged ([#2436](https://github.com/exceedone/exment/issues/2436), [#2487](https://github.com/exceedone/exment/pull/2487))

## v7.3.0 (2026/12/01)
- <span class="red bold">The first version of 7.3. It includes everything up to v7.2.10.</span>
- How to update: <span class="red bold">from 7.2, `composer update` alone may not reach 7.3, depending on composer.json.</span> A site installed with composer runs `composer require "exceedone/exment:^7.3" "exceedone/exment-admin-core:^2.1" -W`, then `php artisan exment:update` (simplesoftwareio/simple-qrcode, no longer used, is removed automatically). A zip site is replaced. See "[Update to v7.3](/update/v7_3_0)". PHP 8.2 or later, Laravel 12.
- There are new tables and new scheduled jobs. Run `exment:update` (the migrations) and keep cron (`php artisan schedule:run`) running.
- <span class="red bold">All new features are off at first.</span> Turn them on in Feature Management (marked "off by default" below). After the update, the administrators get one bell notice "New features are available". See [here](/feature)
- Requirements: PHP 8.2 to 8.4, MySQL 5.7.8 or later (8.0 recommended), MariaDB 10.2.7 or later (10.11 recommended), SQL Server 2016 or later.
- 7.3 receives the same bundled official plugin releases as 7.2 (the package exceedone/exment-plugins-release; the official plugins work on both). The plugins in use are not switched by themselves: press "Update to this version" in Feature Management. See [here](/update?id=updates-and-the-bundled-official-plugins)
- **What changes by default**
    - <span class="red bold">A list with no sort is now newest first (highest ID first).</span> Every sort ends with the ID, so a row never shows twice or goes missing across pages. For the old order, set 「並び順を決めていない一覧」 (lists with no sort) to oldest first in the system settings ([#2414](https://github.com/exceedone/exment/pull/2414))
    - <span class="red bold">The notifications of a save are made after the response, or by the queue.</span> A save no longer waits for its notifications. `EXMENT_NOTIFY_MODE` in `.env` is `auto` by default (the queue when `QUEUE_CONNECTION` is not `sync`, else after the response). For the old behaviour, set `EXMENT_NOTIFY_MODE=sync`. A site that uses a queue needs a running queue worker. See [here](/additional_queue) ([#2239](https://github.com/exceedone/exment/pull/2239), [#2240](https://github.com/exceedone/exment/pull/2240))
    - <span class="red bold">The logs keep as little personal data as they can.</span> The operation log keeps no input values (only the keys, values `***`), and the application log hides mail addresses and SQL values. New log files are made as 0640 (`EXMENT_LOG_FILE_PERMISSION`). To keep the values as before, turn on "Keep the input in the logs" in Log Management. See [here](/log_management) ([#2142](https://github.com/exceedone/exment/pull/2142))
    - The log records (operation log, logins, API key last use) are written after the response (`EXMENT_LOG_WRITE_MODE=after_response`; `sync` is the old behaviour) ([#2228](https://github.com/exceedone/exment/pull/2228))
    - Login records are deleted after 365 days, and the daily application log files after 90 days (changed in Log Management; 0 keeps them) ([#2128](https://github.com/exceedone/exment/pull/2128))
    - Rate limits and login lockouts count an IPv6 client by its /64 (`EXMENT_IPV6_LIMIT_PREFIX`; 128 is the old behaviour) ([#2243](https://github.com/exceedone/exment/pull/2243))
    - In the system IP filter, lines separated by LF or commas now take effect, and invalid lines cannot be saved. Please check your settings ([#2242](https://github.com/exceedone/exment/pull/2242))
    - The maximum password length is 64 (was 32; `EXMENT_PASSWORD_RULE_MAX` and others) ([#2201](https://github.com/exceedone/exment/pull/2201))
    - Dashboard charts use Chart.js 4 (see "For plugins and custom scripts" below) ([#2213](https://github.com/exceedone/exment/pull/2213))
    - A chart of a list view draws at most 5000 rows by default (`EXMENT_CHART_LIST_MAX_ROWS`; v7.2.10 has no limit), so that a chart of a large table stays light. To draw all the rows as before, set `EXMENT_CHART_LIST_MAX_ROWS=0` in `.env`
    - <span class="red bold">An item of the left menu with items under it opens to the side.</span> The items are shown at the right of the menu when the mouse is over the item or it is clicked (also with the menu folded, and with the keyboard). On a phone or other touch screen they open below as before. "Opening the menu (default)" in the system settings and "Opening the menu" in the login user settings can set it back to "Below (as before)" ([#2310](https://github.com/exceedone/exment/pull/2310))
    - Backups made on the screen or by the command no longer count toward "Number of preservation generations" by default (only the automatic ones count). To count them as before, turn on "Count manual backups toward the generations" in the backup settings ([#2304](https://github.com/exceedone/exment/pull/2304))
    - When a save is refused for an expired form token, the page goes back with "The page has expired" and what was typed (no passwords and the like), instead of an error page. A call from a script gets 419 The message is in the language of the user ([#2308](https://github.com/exceedone/exment/pull/2308), [#2311](https://github.com/exceedone/exment/pull/2311), [#2328](https://github.com/exceedone/exment/pull/2328))
    - The old menu item "Notify" (under "Settings: Data and screens") is removed by the update (`remove_old_notify_menu`). The notify settings page (/notify) still opens ([#2294](https://github.com/exceedone/exment/pull/2294))
    - The menu group "IT Support" is named "Support Desk" (the bundled plugin is now ExmentSupportDesk; new sites; on existing sites the plugin renames it once) ([#2299](https://github.com/exceedone/exment/pull/2299), [#2322](https://github.com/exceedone/exment/pull/2322))
    - `${file:column}` returns a value only for file and image columns; for other columns it is empty.
- **For plugins and custom scripts**
    - The base of the screens (exment-admin-core) is now 2.0, and old JavaScript libraries are gone. The official plugins are ready. Please check your own plugins and custom scripts:
    - **Messages are shown as text**: the messages of `admin_info()`, `admin_success()`, `admin_warning()`, `admin_error()` (and `*_once()`) and `admin_toastr()` are shown as text, not HTML. When a message uses HTML (`<br>`, a link), wrap it in `admin_html_message()` and the values in it in `e()`. Without it, the tags are shown as text. See "[Update to v7.3](/update/v7_3_0)" ([#2337](https://github.com/exceedone/exment/pull/2337), [#2339](https://github.com/exceedone/exment/pull/2339))
    - **Chart.js 2 → 4**: code that uses the global `Chart` with the Chart.js 2 API must move to Chart.js 4 (`Chart.defaults.global`, `scales.xAxes` / `yAxes`, `scaleLabel`, `tooltips`, `chart.chart`, `getElementAtEvent`, `_model` / `_index` and so on; see the Chart.js 3 and 4 migration guides) ([#2213](https://github.com/exceedone/exment/pull/2213))
    - **iCheck** is no longer loaded. Listen to the plain `change` event of checkboxes (`ifChanged`, `ifToggled` and `.iCheck(...)` do not work) ([#2216](https://github.com/exceedone/exment/pull/2216), [#2251](https://github.com/exceedone/exment/pull/2251))
    - **Date inputs**: Exment's date inputs use flatpickr. The eonasdan datetimepicker and moment are gone (`moment(...)` works only if you load it yourself) ([#2216](https://github.com/exceedone/exment/pull/2216), [#2251](https://github.com/exceedone/exment/pull/2251))
    - **x-editable** is no longer used. Inline edits in lists use admin-core 2.0's own (`_edit_inline`) ([#2262](https://github.com/exceedone/exment/pull/2262), [#2263](https://github.com/exceedone/exment/pull/2263))
    - **slimScroll and the Bootstrap 3 leftovers** are gone. CSS that targets `.slimScrollDiv` no longer applies ([#2214](https://github.com/exceedone/exment/pull/2214), [#2259](https://github.com/exceedone/exment/pull/2259))
    - Notification events: the bells of deferred notifications do not go through Laravel's `NotificationSending` / `NotificationSent` ([#2240](https://github.com/exceedone/exment/pull/2240))
1. New features
    - **Log Management**
        - The "Log Management" page: how long each kind of log is kept, the login records (filters, CSV), the level and daily files of the application log, and log downloads. See [here](/log_management) ([#2128](https://github.com/exceedone/exment/pull/2128), [#2138](https://github.com/exceedone/exment/pull/2138))
        - A new system permission of role groups, "Audit" (see the logs and the IT audit report) ([#2128](https://github.com/exceedone/exment/pull/2128))
        - Old logs can be kept as one gzip per month and kind (on this server, or on the backup disk / S3) (off by default) ([#2139](https://github.com/exceedone/exment/pull/2139))
        - Records of who read and changed data, with daily counts ([#2234](https://github.com/exceedone/exment/pull/2234), [#2238](https://github.com/exceedone/exment/pull/2238))
        - Records of the changes of role group permissions and members (kept 5 years) ([#2219](https://github.com/exceedone/exment/pull/2219), [#2241](https://github.com/exceedone/exment/pull/2241))
        - Browser log: script errors, failed requests and (if chosen) pages opened. Feature Management → `browser_log` (off by default) ([#2231](https://github.com/exceedone/exment/pull/2231))
        - MCP call log. Feature Management → `mcp_log` (off by default) ([#2254](https://github.com/exceedone/exment/pull/2254))
        - The log tables can be on a database of their own (`EXMENT_LOG_DB_CONNECTION`, `php artisan exment:log-db --copy`). Log Management and the security check warn when the logs grow large (`EXMENT_LOG_SIZE_WARN_MB`, 1024 MB by default) ([#2246](https://github.com/exceedone/exment/pull/2246))
    - **IT audit report**: accounts, unused accounts, administrators, logins, API keys, outside shares, public forms, log retention, role group permissions and members, permissions per table, who read and changed data, MCP calls and the security state, in one report (CSV, PDF). It can be made each month or quarter and announced (off by default), and each PDF can be checked by its SHA-256 ([#2215](https://github.com/exceedone/exment/pull/2215), [#2219](https://github.com/exceedone/exment/pull/2219), [#2220](https://github.com/exceedone/exment/pull/2220), [#2238](https://github.com/exceedone/exment/pull/2238), [#2250](https://github.com/exceedone/exment/pull/2250))
    - **Security**
        - **Encrypted columns**: text, textarea, email and URL columns can be stored encrypted. Screens, revisions, the API, MCP and exports show them masked (****1234). The permission "Show encrypted values" shows them, and each look is recorded. They are never sent to the full-text search. The keys are in `DATA_ENCRYPTION_KEYS` (not APP_KEY: make them with `php artisan exment:data-key generate` and keep them apart from the backups). Feature Management → `encrypted_columns` (off by default). See [here](/column) ([#2264](https://github.com/exceedone/exment/pull/2264), [#2265](https://github.com/exceedone/exment/pull/2265), [#2266](https://github.com/exceedone/exment/pull/2266))
        - The encryption keys can come from AWS KMS, AWS Secrets Manager or HashiCorp Vault (`EXMENT_DATA_KEY_PROVIDER`; for AWS, install `aws/aws-sdk-php`). The secrets of mail OAuth and LINE WORKS are protected with these keys too. See [here](/data_key_provider) ([#2287](https://github.com/exceedone/exment/pull/2287), [#2288](https://github.com/exceedone/exment/pull/2288))
        - **IPv6** in the system IP filter, the API key IPs and the maintenance mode, as addresses and ranges. "Truncate" of the log IPs keeps the /64 of IPv6 ([#2242](https://github.com/exceedone/exment/pull/2242), [#2243](https://github.com/exceedone/exment/pull/2243), [#2244](https://github.com/exceedone/exment/pull/2244), [#2260](https://github.com/exceedone/exment/pull/2260))
        - **Exemptions from the IP filter**: chosen users, organizations and role groups can sign in from outside the allowed IPs ([#2255](https://github.com/exceedone/exment/pull/2255))
        - **Who may use the API**: choose who may use the API, OAuth tokens, API keys, MCP and plugin APIs (nobody chosen: everyone) ([#2256](https://github.com/exceedone/exment/pull/2256))
        - **API rate limits by weight**: heavy calls and searches count as more, or calls over the limit are only logged (`EXMENT_API_RATE_COST`, off by default) ([#2249](https://github.com/exceedone/exment/pull/2249), [#2252](https://github.com/exceedone/exment/pull/2252))
        - **Strict Content-Type of the API**: POST, PUT and PATCH that are not `application/json` get 415 (`EXMENT_API_STRICT_CONTENT_TYPE`, off by default) ([#2257](https://github.com/exceedone/exment/pull/2257))
        - Logins: users see their own last 20 logins, and can be told (bell, and mail) of a login from a new IP (off by default) ([#2202](https://github.com/exceedone/exment/pull/2202))
        - The password rules can be set in `.env`, and a new site can start with the recommended login rules (`EXMENT_PASSWORD_POLICY_NEW_SITE`, off by default) ([#2201](https://github.com/exceedone/exment/pull/2201))
        - Server operators can fix settings in files only root can write (`/etc/exment/exment.php` and others). They win over `.env`, and the site cannot change them ([#2140](https://github.com/exceedone/exment/pull/2140))
        - Login setting "Take the avatar from the IdP". When it is off, SSO does not overwrite the avatar set in Exment ([#2286](https://github.com/exceedone/exment/pull/2286))
    - **Notifications**
        - **Webhook (JSON)**: posts the chosen columns to a URL as JSON (signed, retried, a bell when not sent; never to addresses inside the server's network). Feature Management → `webhook_notify` (off by default). See [here](/notify_webhook) ([#2247](https://github.com/exceedone/exment/pull/2247))
        - **LINE WORKS**: notifications to a LINE WORKS channel or to each person (API 2.0 bot). Feature Management → `lineworks_notify` (off by default). See [here](/notify_lineworks) ([#2267](https://github.com/exceedone/exment/pull/2267))
        - **Mail with OAuth 2.0**: send mail from Microsoft 365 or Google with OAuth 2.0 (ahead of the end of SMTP basic auth in Microsoft 365). Feature Management → `mail_oauth` (off by default). See [here](/mailsend_setting) ([#2248](https://github.com/exceedone/exment/pull/2248))
        - Queued mails are retried up to 3 times. The mails of 2-step verification and password reset are sent at once. Mails that could not be sent are recorded, and the administrators and the sender are told ([#2212](https://github.com/exceedone/exment/pull/2212))
    - **Data sync**: brings the data of outside services into tables (import only in 7.3). The "Data sync" page has the connections, the mappings, dry runs and the records of the runs. The connectors come from plugins. Feature Management → `data_sync` (off by default) ([#2280](https://github.com/exceedone/exment/pull/2280), [#2283](https://github.com/exceedone/exment/pull/2283))
    - **Trash**: the deleted data of all tables on one page, to restore or delete for good. Feature Management → `trash` (off by default). With "Days to keep deleted data" on a table, older deleted data is archived and then deleted (never by default). See [here](/trash) ([#2222](https://github.com/exceedone/exment/pull/2222), [#2226](https://github.com/exceedone/exment/pull/2226), [#2230](https://github.com/exceedone/exment/pull/2230))
    - **Names per language** for tables, columns, views, menus, forms, form blocks, dashboards and boxes. Users see the name in their language. See [here](/name_locales) ([#2137](https://github.com/exceedone/exment/pull/2137), [#2172](https://github.com/exceedone/exment/pull/2172))
    - **Data lists and forms**
        - The inline edit of the data list can be turned off for the whole system or per view. Yes/No columns can be edited inline and in bulk ([#2199](https://github.com/exceedone/exment/pull/2199))
        - In the data form, the rows of a child table can be copied; with a "sort order column" in the form's 1:n block, they can be moved up and down ([#2207](https://github.com/exceedone/exment/pull/2207), [#1595](https://github.com/exceedone/exment/issues/1595))
        - Choose the tables of the related search on the detail page, and their order ([#2208](https://github.com/exceedone/exment/pull/2208), [#1570](https://github.com/exceedone/exment/issues/1570))
        - Kanban: a board read per column filters and searches on the server, so cards not read yet are found ([#2203](https://github.com/exceedone/exment/pull/2203), [#2185](https://github.com/exceedone/exment/issues/2185)). "Only mine" can use the created user ([#2194](https://github.com/exceedone/exment/pull/2194), [#2188](https://github.com/exceedone/exment/issues/2188))
        - Color pickers in the cell style preset form ([#2195](https://github.com/exceedone/exment/pull/2195), [#2158](https://github.com/exceedone/exment/issues/2158)). Multi-value columns as badges without a separator, also in Kanban ([#2198](https://github.com/exceedone/exment/pull/2198), [#2159](https://github.com/exceedone/exment/issues/2159))
        - Choose who receives the safety check by organizations, a user view and excluded users ([#2204](https://github.com/exceedone/exment/pull/2204), [#2180](https://github.com/exceedone/exment/issues/2180))
        - The settings of the safety check and the full-text search have pages of their own (the old links lead there) ([#2200](https://github.com/exceedone/exment/pull/2200), [#2157](https://github.com/exceedone/exment/issues/2157))
    - **Studio and design**: a mark for one-record tables, a search index for Kanban and chart items, a value-and-label choice part ([#2284](https://github.com/exceedone/exment/pull/2284)). The page title of Studio, and the member picker and link copy of file sharing ([#2281](https://github.com/exceedone/exment/pull/2281), [#2282](https://github.com/exceedone/exment/pull/2282)). In the Modern design, the actions of the dashboard list are on the left ([#2285](https://github.com/exceedone/exment/pull/2285))
    - The notification bell on phones too ([#2292](https://github.com/exceedone/exment/pull/2292))
    - Applications built on Exment can add scheduled jobs and settings a restore leaves alone (`CoreExtensions::addSchedule`, `addRestoreRule`) ([#2104](https://github.com/exceedone/exment/pull/2104), [#2107](https://github.com/exceedone/exment/pull/2107))
    - **Web forms, the easy way**
        - "Create a web form" in the menu of the data list and the table settings: three steps on one page (the fields, who is told and the text after sending, publish) create and publish a public form ([#2305](https://github.com/exceedone/exment/pull/2305))
        - After publishing, the URL of the form and the code to paste on a web site (one script tag; its height follows the form) are shown with copy buttons and a preview. A pasted form has no header or footer ([#2300](https://github.com/exceedone/exment/pull/2300), [#2305](https://github.com/exceedone/exment/pull/2305))
        - Plugins and other code can create public forms (`PublicFormService`: fixed values, a limit per hour, required fields) ([#2300](https://github.com/exceedone/exment/pull/2300))
    - **Backup and restore: progress and history**
        - The progress of a backup or a restore by stage (percent, a rough time left), the history of the runs and a detailed log (downloadable; passwords and the like are masked) on the screen. The system administrators are told by the bell (and mail) at the end. Only one runs at a time ([#2301](https://github.com/exceedone/exment/pull/2301), [#2302](https://github.com/exceedone/exment/pull/2302))
        - Before a restore, the data now is backed up as "beforerestore" plus the date and time (on by default; `exment:restore --backup-first`). The backup file is checked (sha256 and its entries) before the database is replaced, and what will be replaced is shown first (tables, files per folder, the versions it was made on) ([#2303](https://github.com/exceedone/exment/pull/2303))
        - The number and total size of the backups and the free space of the disk, with a warning when it runs low. Faster (large tables, files already compressed, unchanged files not written again) ([#2303](https://github.com/exceedone/exment/pull/2303), [#2304](https://github.com/exceedone/exment/pull/2304), [#2306](https://github.com/exceedone/exment/pull/2306))
    - **The left menu to the side**: see "What changes by default" above ([#2310](https://github.com/exceedone/exment/pull/2310))
    - **Gantt chart**: group by the parent record (a 1:n parent). On a phone, a list by week ([#2298](https://github.com/exceedone/exment/pull/2298))
    - **Sales (CRM / SFA)**: turning on "Sales" in Feature management installs the customers, customer contacts, deals, quotes, quote lines and contracts, a new table "activities" (visit, call, mail, next step), a kanban of the deals by stage (with the sums of the expected amounts) and a sales dashboard (off by default). An install that stopped on the way is completed when it is turned on again ([#2341](https://github.com/exceedone/exment/pull/2341), [#2342](https://github.com/exceedone/exment/pull/2342), [#2348](https://github.com/exceedone/exment/pull/2348))
        - Sales documents: 8 new tables (items, orders, delivery notes, invoices, receipts, and the lines of orders, delivery notes and invoices). Orders, delivery notes and invoices can be made from a quote. The number (a sequence by month), the due date (from the customer's closing day and payment terms), the line amounts, the subtotal, the tax and the total (with tax) are computed by the server when saved. The tax is rounded once per tax rate ([#2394](https://github.com/exceedone/exment/pull/2394), [#2422](https://github.com/exceedone/exment/pull/2422), [#2429](https://github.com/exceedone/exment/pull/2429))
        - <span class="red bold">The total of a quote is now with the tax.</span> Quotes saved before are computed again the next time they are saved. The formula of the quote total (`${sum:sales_quote_detail.amount}`) is removed if it was not changed; if the site had changed it, it is kept and the dashboard tells so ([#2429](https://github.com/exceedone/exment/pull/2429))
        - <span class="red bold">Sites that installed the sales tables from the template in 7.2:</span> updating does not add the new tables (the 8 above and "activities"). They are added once, when "Sales" is turned on in Feature management (the tables and data already there stay as they are).
    - **Document layouts**: quotes, invoices, delivery notes, receipts and other documents made to PDF from a layout set on the screen, with no Excel or PDF template and no outside service. Start from the 5 layouts of the sales documents. The issuer (name, address, registration number, logo, seal) is set on one page; only system administrators change the seal. The data page gets "Preview" and "Issue" buttons; an issued PDF is kept as an attachment with its SHA-256. Values not saved yet can be previewed too. Turned on with `document_layout` in Feature management (off by default) ([#2395](https://github.com/exceedone/exment/pull/2395), [#2404](https://github.com/exceedone/exment/pull/2404), [#2423](https://github.com/exceedone/exment/pull/2423)–[#2428](https://github.com/exceedone/exment/pull/2428))
    - **Easy install (rental server)**: on Xserver, Sakura and others, upload one file and open it in the browser. It checks the server, downloads from exment.net and checks the sha256, places Exment outside the published folder, guides the database, then hands over to the installer of Exment. See [here](/install_rental_easy) ([#2345](https://github.com/exceedone/exment/pull/2345))
    - **The page of API keys and MCP**: the button of the user settings is "API keys & MCP". Making a key starts from its purpose ("Connect from AI (MCP)", "Connect another system by the API", "Read only"), with the scopes in plain words. The new key is shown once, with a copy button and ready settings for Claude Desktop, Claude Code and others ([#2324](https://github.com/exceedone/exment/pull/2324), [#2329](https://github.com/exceedone/exment/pull/2329))
    - **File sharing**: a "Permissions" button in the details of a folder or a file goes to its permissions (the members at the top of a workspace) ([#2331](https://github.com/exceedone/exment/pull/2331))
    - **Insights**: one page of how the site is used, from its logs (active users, the tables and files opened most, API and MCP, mails, slow pages; any period, also as CSV). For the administrators and the role groups with "Audit". Counted every night by `exment:insights`. Turn on `insights` in Feature management (off by default) ([#2336](https://github.com/exceedone/exment/pull/2336))
        - A "Security" section: the lights of the security check, failed logins and lockouts, logins from new places, the administrators and the changes of their permissions, 2-step verification and passwords, API keys (long expiry, any IP, unused) and refused MCP calls, backups (the last success, whether the database is in it), plugins whose signature is not checked, and the state of the encryption keys. Each with a link to the page that fixes it; no key or password is shown ([#2336](https://github.com/exceedone/exment/pull/2336))
        - **My insights**: each user sees their own use (the tables opened most, login hours, their API keys with warnings, the browsers signed in, ...). Plugins can add cards (`myInsightsCard`). Turn on `my_insights` in Feature management (off by default) ([#2338](https://github.com/exceedone/exment/pull/2338))
    - **Help to enter addresses, companies and invoice numbers**: three options for text columns, each turned on in Feature management (off by default), set on the page "Address, corporate number and invoice" ([#2366](https://github.com/exceedone/exment/pull/2366))
        - **Postal code to address** (`postal_lookup`): 7 digits fill the prefecture, city and town columns chosen; an address part finds the postal code. It uses Japan Post's postal code data imported on the server (`php artisan exment:postal-import`, with a monthly update), so nothing is asked outside; Japan Post's API can be chosen instead (the Japan Post postal-code API client has not yet been tested against the real service)
        - **Find a company by corporate number** (`corporate_lookup`): searches the National Tax Agency's corporate number site by a part of the name or the number, and fills the name, furigana, number and address columns (an NTA application ID is needed; the service uses the NTA Web-API but is not guaranteed by the NTA)
        - **Check an invoice registration number** (`invoice_check`): on save, checks that the T + 13 digit number is registered now (and that the name matches), then warns or refuses the save. When it cannot be checked, the save is never refused
    - **Notifications to Chatwork**: a notification can post to a Chatwork room, with mentions from a user column that holds the Chatwork account ID. The API token is kept encrypted. Turn on `chatwork_notify` in Feature management (off by default) ([#2372](https://github.com/exceedone/exment/pull/2372))
    - **Failed mails and queue**: the mails that could not be sent (with filters) can be sent again, one or many. The queue and its failed jobs (retry, forget) are shown. Turn on `mail_queue` in Feature management (off by default; system administrators only) ([#2375](https://github.com/exceedone/exment/pull/2375))
    - **Data archive**: old rows of the system tables that grow (revisions, notifications, the mail send log, the operation, API, data access, MCP, login and browser logs, ...) are written to compressed files, read back from where they are kept (the server or S3) and checked, and only then deleted from the database. The count and size are estimated first, and an archive can be restored from the page (not when a column is gone). A deleted archive goes to a trash and is removed after its days (the administrators are told before; a legal hold keeps it). Every step is recorded. Turn on `data_archive` in Feature management (off by default) ([#2354](https://github.com/exceedone/exment/pull/2354))
        - **Rows of ordinary tables**: per table, old rows can be archived by a date (created, updated or a date column) and the filters of a view. Their attachments, documents and comments go with them and come back with them. "Search" reads inside an archive and restores only the chosen rows. Rows with child rows (1:n), rows in an n:n relation and deleted rows are not archived ([#2410](https://github.com/exceedone/exment/pull/2410))
        - **A whole unused table**: the definition, forms, views (personal ones too), rows, attachments, history and menu go into one archive, and the table is deleted. A restore makes the table again. A table that others depend on (relations, select columns, workflows, copies...) is refused. It can be opened from Insights' unused tables ([#2411](https://github.com/exceedone/exment/pull/2411))
        - Insights' big tables lead to the archive settings, and slow pages to the tuning page's index suggestions ([#2413](https://github.com/exceedone/exment/pull/2413))
    - **Database maintenance**: the tuning page shows each table's size and free space, when statistics were taken and unused search indexes, and runs ANALYZE and compacting (OPTIMIZE; reorganize on SQL Server). Compacting runs only on a press or at a set time, shows the time and space needed first, and stops when space is short or there is no backup from the last 7 days. Turn on `db_maintenance` in Feature Management (off by default) ([#2415](https://github.com/exceedone/exment/pull/2415))
1. Improvements
    - **Tuning and speed**
        - The tuning page has items on the data: its amount, revisions, deleted data, attachments, the InnoDB buffer pool (counted every night). See [here](/tuning) ([#2279](https://github.com/exceedone/exment/pull/2279))
        - Queue workers: clearing the cache keeps the restart signal of the workers. Whether a worker runs is checked every 5 minutes and shown in the security check (only with a queue). See [here](/additional_queue) ([#2291](https://github.com/exceedone/exment/pull/2291), [#2293](https://github.com/exceedone/exment/pull/2293))
        - Saving with many notified users reads what it needs once, and is faster ([#2237](https://github.com/exceedone/exment/pull/2237))
        - The view data API (`api/viewdata`) reads per column, not per cell, and is faster ([#2217](https://github.com/exceedone/exment/pull/2217)). `total=0` on the API lists skips the count ([#2210](https://github.com/exceedone/exment/pull/2210))
        - MCP `search_data` has a cursor (`next_cursor`) and a time cap (`EXMENT_MCP_SEARCH_SECONDS`, off by default) ([#2211](https://github.com/exceedone/exment/pull/2211))
        - An index on revisions ([#2292](https://github.com/exceedone/exment/pull/2292))
    - The tuning page shows columns without a search index and heavy views, and can add the index ([#2297](https://github.com/exceedone/exment/pull/2297))
    - When a firewall in front of the site (a WAF and the like) refuses a save, the page says so (not a permission of Exment; often caused by a URL, an IP address or a path in the text) ([#2296](https://github.com/exceedone/exment/pull/2296))
    - The "last used" record of an API key can be written in batches (`EXMENT_API_KEY_TOUCH_SECONDS`; off by default; for a Redis or Memcached cache with very many calls) ([#2209](https://github.com/exceedone/exment/pull/2209), [#2218](https://github.com/exceedone/exment/pull/2218))
    - **The web installer** runs the install (the tables and the rest) in steps, with its progress: no 504 behind nginx, and it goes on where it stopped in the same browser ([#2320](https://github.com/exceedone/exment/pull/2320))
    - No "deprecated" warnings about parameters on PHP 8.4 ([#2321](https://github.com/exceedone/exment/pull/2321))
    - **Web installer**: the database password is never shown on the page again (neither the one entered nor after a failed check). With `EXMENT_SETUP_TOKEN_SHA256` in `.env`, only a browser that gives the one-time token can go on until the install is done; the token is also asked on the first setup page (/admin/initialize). The saved database password is reused only when the host, port, database and user are unchanged ([#2371](https://github.com/exceedone/exment/pull/2371), [#2379](https://github.com/exceedone/exment/pull/2379))
    - On a pre-release (rc, ...), the system page says "You are using a pre-release (latest stable version: ...)" and suggests no update to an older version ([#2370](https://github.com/exceedone/exment/pull/2370))
    - On a phone, Feature management and the notification list show each row as a card (no sideways scroll) ([#2370](https://github.com/exceedone/exment/pull/2370))
    - When a firewall or proxy in front of the site answers (also with a page where JSON was asked), the screen says so once instead of showing an error of Exment ([#2370](https://github.com/exceedone/exment/pull/2370))
    - When the newest version needs the steps of the manual, it is told. Backup and restore check the mysql client first ([#2353](https://github.com/exceedone/exment/pull/2353))
    - **Sales**: sites with the sales pack get the columns the sales app uses ([#2365](https://github.com/exceedone/exment/pull/2365))
    - **System pages**: readable text and a visible focus, wrapped table text, the save button in one place, the same dialog as other pages for confirmations, a message saying what was saved, filters on one row, the manual on narrow screens and a "?" on new pages ([#2396](https://github.com/exceedone/exment/pull/2396), [#2397](https://github.com/exceedone/exment/pull/2397), [#2401](https://github.com/exceedone/exment/pull/2401), [#2402](https://github.com/exceedone/exment/pull/2402), [#2403](https://github.com/exceedone/exment/pull/2403), [#2405](https://github.com/exceedone/exment/pull/2405), [#2408](https://github.com/exceedone/exment/pull/2408))
    - **Feature Management**: unsaved changes are marked and counted, and can be saved from anywhere ([#2406](https://github.com/exceedone/exment/pull/2406)). The role group permission table no longer overlaps long names and its checks are easier to press ([#2407](https://github.com/exceedone/exment/pull/2407)). The menu tree no longer overlaps buttons and names, and is easier to use on a phone ([#2409](https://github.com/exceedone/exment/pull/2409))
    - When the API is off, the API app settings page gives the reason instead of "no permission" ([#2400](https://github.com/exceedone/exment/pull/2400))
1. Fixes
    - Chart legends showed "undefined", and the legend box of line charts was grey ([#2227](https://github.com/exceedone/exment/pull/2227), [#2261](https://github.com/exceedone/exment/pull/2261))
    - A lockout in the login log is recorded for the account it locks ([#2236](https://github.com/exceedone/exment/pull/2236))
    - A new site no longer gets the unusable "Notify" item under "Settings: Data and screens"; on existing sites it is removed while it is still that item ([#2294](https://github.com/exceedone/exment/pull/2294), [#2289](https://github.com/exceedone/exment/issues/2289))
    - File sharing: the page of a file whose name ends in .png, .js and so on lost its design when opened again (old links still work) ([#2294](https://github.com/exceedone/exment/pull/2294), [#2290](https://github.com/exceedone/exment/issues/2290))
    - The nginx rule for the cache of static files, suggested on the tuning page, has `try_files`: what is not a file (the files of plugins and others) goes on to Exment. A site that uses the rule should update it ([#2295](https://github.com/exceedone/exment/pull/2295))
    - A notification to a user or organization column the saver cannot see was not sent ([#2334](https://github.com/exceedone/exment/pull/2334))
    - The help of "Cards loaded per column" of the kanban matches the behaviour; the admin page "API keys and MCP of the users" has its own title ([#2347](https://github.com/exceedone/exment/pull/2347))
    - Deleting a plugin could leave its files (on a cloud disk, ...) ([#2370](https://github.com/exceedone/exment/pull/2370))
    - The name in the user menu could be white on a light background. A plugin file that cannot be parsed is logged once ([#2370](https://github.com/exceedone/exment/pull/2370))
    - Backup and restore: an empty backup is refused and `local_infile` is checked before any change ([#2356](https://github.com/exceedone/exment/pull/2356)); the TLS files of the PDO options are given to mysqldump and mysql ([#2361](https://github.com/exceedone/exment/pull/2361), [#2363](https://github.com/exceedone/exment/pull/2363)); the backup dumps the tables only and the views are made again after a restore ([#2368](https://github.com/exceedone/exment/pull/2368)); the tables of a backup whose table definition is cut short are kept ([#2374](https://github.com/exceedone/exment/pull/2374))
    - The member API of Feature management no longer takes `webapi/user/*` and `webapi/organization/*` ([#2377](https://github.com/exceedone/exment/pull/2377))
    - A bundled plugin that cannot be used is logged once a day instead of on every request, and the system administrators get a bell. The news box no longer fills the log when exment.net cannot be reached ([#2317](https://github.com/exceedone/exment/pull/2317))
    - Two saves of Feature Management sent close together could create the menus of a pack (Sales...) twice. Saves now run one at a time, and menus already doubled are merged by the update ([#2419](https://github.com/exceedone/exment/pull/2419))
    - The workflow badge (count) could answer 500 during a restore ([#2412](https://github.com/exceedone/exment/pull/2412))
    - A backup made by a newer Exment is no longer restored ([#2399](https://github.com/exceedone/exment/pull/2399))
    - The old notify settings page showed the tags of its links as text ([#2398](https://github.com/exceedone/exment/pull/2398))
1. Security hardening
    - Security hardening
    - Names and other values in the messages of plugins and errors are shown as text ([#2332](https://github.com/exceedone/exment/pull/2332), [#2337](https://github.com/exceedone/exment/pull/2337))

## v7.2.19 (2026/12/28)
<span class="red bold">Security fixes, and fixes for cases in which data could be lost. Also: a form that is cut on the way and a file that did not arrive are no longer saved in part without a word, a form waits for its calculations before it is saved, and the application key of an installed site is never replaced by itself. On top of v7.2.18. The site stays on 7.2.</span>

**Support:** the 7.2 line gets security fixes only, until 2027-06-01. The other fixes in this version are an exception. We recommend moving to Exment 7.3.

**This version contains security fixes. Please update soon**, especially sites that use public forms, notification mails in HTML, or API keys limited to some tables.

#### After the update

- Pages that were open since before the update keep the old behaviour until they are reloaded (F5). Reload them.
- v7.2.18 and earlier may have saved some records without a word in a wrong state. The update does not repair them; please look at:
  - Records with very many rows, and role groups of a site with very many tables or members: a form cut on the way may have saved only a part (the last rows missing, members or rights removed). Raise PHP's `max_input_vars` to 10000 or so, then save them again.
  - Records whose file seems to be missing: a file chosen just before saving, more files at once than PHP's `max_file_uploads`, or a file that did not arrive whole may not have been saved. In the last case the file the record had before was deleted too. Attach the files again. Answers of public forms whose file is missing: ask the sender again.
  - Records saved right after a number was typed: the amount of a row or the total may be the old one. Change the quantity to another number, then back, and save.

**The backup page and "Use Role Management"**
**This notice is for sites on which "Use Role Management" is off (or was off at some time).**

When "Use Role Management" is off, every user who logs in can do every operation: that is how the setting works (details: [Permissions](/permission) in the manual). In v7.2.18 and earlier all of them could use the backup page too, and download backups. With the settings as they are at first, a backup holds the database, the plugins, the attached files, the log files and the settings files (the whole config folder, and `APP_KEY`, the lines that begin with `EXMENT_` and a few others of `.env`). Passwords and keys written directly in the files of the config folder are in it too.

From this version on, only the system administrators chosen in the system settings can open the backup page. **But on a site where "Use Role Management" is off, every user who logs in can change the system settings. To protect your data reliably, turn it on.** When nobody is chosen as system administrator, choose one in the system settings. The commands and the automatic backup at a set time are not changed in this version.

**What to do**
1. **When several people use the site, turn "Use Role Management" on. This is the most important step.** First choose a system administrator in the system settings, and decide the roles (permissions) and give them to the users. Without this, people may not be able to do their work after it is turned on, and nobody may be able to open the settings. A site that cannot update at once should do this first too.
2. Update to this version.
3. **Before you delete the operation log**, look whether somebody you do not expect took a backup. The "Operation log" page (how to open it: [Confirmation Method](/logs#confirmation-method) on the page "Log" of the manual) may still have lines whose path contains `backup/download`. Such a line is a hint who took a backup and when. **But when there is no such line, this does not prove that nobody took one:** on a site where "Use Role Management" is off every user can delete the operation log, and lines removed by the automatic deletion are missing too. If you are worried, do step 4.
4. If somebody may have taken one, renew the secrets saved on the pages of Exment (the password of the mail, the private key of SAML, the OAuth secrets, API keys, Webhook URLs and so on), the keys in the lines of `.env` that begin with `EXMENT_`, and the passwords and keys written directly in the files of the config folder. If you are worried, renew the password of the database too. The passwords of the users are stored in a form that cannot be read as it is; ask the users to change them if you are worried. When `APP_KEY` is changed, encrypted values may become unreadable: contact us before you change it.
5. Delete old backups you do not need.

**Secret values in the operation log**
The operation log of v7.2.18 and earlier kept these values as they are. System administrators, and people who can open the database or a backup, can see it (who could use the backup page: see "The backup page and "Use Role Management"" above). **On a site where "Use Role Management" is off, the menu entries for administrators are shown to every user who logs in. The operation log, too, can be seen by all of them.** People who are not logged in cannot see it. From this version on, the secrets are masked in new entries. Who can open the page does not change, so on a site where role management is off the old entries stay visible to all users until you delete them. We recommend turning "Use Role Management" on. The values are:
- also with the settings as they are at first: the Webhook URL of the notification settings
- only on sites that shortened `operation_log.mask_columns` or `operation_log.mask_columns_by_uri` in `config/exment.php`: the secrets taken out of the list (the mail password, the key of the CRUD API of a plugin, the private key of SAML, the secrets of OAuth and reCAPTCHA, the secrets sent to get an API token, and so on)

A site that came from 6.2 or earlier: see also "Secret values in the operation log" of [v6.2.24](https://github.com/exceedone/exment/releases/tag/v6.2.24).

**Please do this in this order.**
1. Update to this version first. If you change a secret before the update, the new one goes into the log again.
2. Renew the values above that you use. Get a new Webhook URL from the service that receives the notifications. When you change a key, change it at the same time in the systems that use it.
3. If you like, delete the old operation log: `php artisan exment:log-clear --force`. **It deletes all entries, those of today too.** Ask first when your company needs them, for an audit for example. A site on which "Use Role Management" was off should first do step 3 of "The backup page and "Use Role Management"" above.
4. The backups hold the same values. Check where they are kept and who can open them. If you collect the operation log in another place, by the API or by exports, delete those copies too, or move them to a place that only few people can open.
- The steps in full: [Secret values left in the operation log](/operation_log_secrets) in the manual

#### How to update

1. Take a backup (also of `.env`).
2. **Sites on 7.2.16 or later:** run the two steps one at a time, in the folder of Exment.

   **Step 1**

   ```
   composer require --no-update "exceedone/exment:~7.2.19"
   composer update
   ```

   - The first line keeps the site on 7.2. Without it, `composer update` moves many sites to 7.3 (when composer.json says `^7.2`, `^7.1` or `^7.0`).

   - If it stops with "tecnickcom/tcpdf" and "affected by security advisories", go on to step 2 (step 2 corrects the setting and updates).
   - If it stops with "robrichards/xmlseclibs" and "affected by security advisories", run `composer update exceedone/exment -o`, then go on to step 2. Only Exment is updated; the other packages stay on the version they have.
   - If it stops for another reason, do not go on to step 2: read the message.
   - Even when step 1 succeeds, always go on to step 2 (on some sites, such as those installed from an older zip, step 1 does not bring the version up).

   **Step 2**

   ```
   php artisan exment:update
   ```

   - Step 2 may take a few minutes. When composer.json or the packages need fixing (for example when step 1 stopped with "tecnickcom/tcpdf"), the site shows a maintenance page (503) meanwhile, and may answer an error for a moment: update at a time when nobody uses it.
   - If the update is cut off (the window was closed, the connection was lost), run it again from step 1. If the maintenance page (503) stays, `php artisan up` ends it. If `php artisan` itself fails, run step 1 first.
   - In that case step 2 also corrects a version fixed in composer.json and the like, and runs composer itself. If composer fails, composer.json and composer.lock are put back and the page says so (the folder vendor may be half updated: the steps to put it back are shown).
   - If step 2 stops and names "robrichards/xmlseclibs", run `composer update exceedone/exment -o` and then `php artisan exment:update --no-composer`. To this version, update with the steps above, not with `php artisan exment:upgrade` (it can stop for the same reason).
   - Check the version after step 2 (point 5).
3. **Sites on 7.2.15 or older:** follow the quick table of [Updating Exment](/update_vs_upgrade).
4. **Sites installed from the zip, on servers where commands of composer cannot be used:** always follow the steps in "D. Replacing the files with the zip" in [Update](/update). The zip is the one of 7.2.19, `exment_v7_2_19.zip` (the 7.2 row of https://exment.net/download/).
   - **Do not unpack the zip over the present folder, nor next to it:** the zip has its own `.env`, which would overwrite the settings of the database and `APP_KEY` of your site, and its folder is called `exment`.
   - In short: unpack the zip in another folder (such as `/tmp`), delete the `storage` of the unpacked folder, copy into it the present `storage` (as a whole), `.env`, `app/Exment` and `app/Admin` (if there are) and your own files of `public` and `config`, then swap the folders and run `php artisan exment:update`.
   - A site with packages added with composer (SAML, LDAP, S3...) uses the composer way.
5. Check the version: log in as a system administrator → "System Setting" → "System version information" → "Current Version" shows 7.2.19.

If the version does not go up, see [Updating Exment](/update_vs_upgrade). The site stays on 7.2; it does not move to 7.3.

The database is not changed by the update: this version has no migration.

#### Fixes
**Security and data**
- Public forms: the checks when a file or a picture is opened are stricter.
- Notifications: in mails in HTML and in the notices on the page, the values of the data are always shown as text.
- Files: on sites that use the setting to show files in the page (`EXMENT_FILE_DOWNLOAD_INLINE_EXTENSIONS`), only certain types are shown there (see "Changed behaviour").
- Only the system administrators chosen in the system settings can open the backup page (as in 7.3).
- File columns: the checks when a file is deleted are stricter. The files of a read-only column cannot be deleted on the page.
- MCP: with an API key limited to some tables, the tools that read users, organizations and role groups work only when the tables of the key include both "User" and "Organization".
- Operation log: the secret values entered on the settings pages, and the secrets sent to get an API token, are always masked, whatever the list in `config/exment.php` says.
- Public forms: the way the value of a read-only column is handled is corrected (see "Changed behaviour").
- Rows of a child table: a column that the form shows as read-only is kept as on the parent. A row that is already there keeps its value, and a new row gets the default of the column.
- Copying a record with its file column: deleting or replacing the file of the copy could delete the file of the original too, and the other way round. New copies have files of their own.
- When a save does not end successfully, the file the record had before now stays.
- Deleting for good: when it failed on the way, the files could be gone while the record stayed. When it fails now, the record, its child records, attachments and files stay.
- Rich text (editor) columns: two or more images pasted at once are saved.

**Other fixes**
- Pages with very many fields: when the form is cut on the way because PHP's `max_input_vars` is exceeded, it is no longer saved, and the page says why, with the value to set (all settings pages, role groups, organizations, public forms) (#3442).
- File fields: saving at once after choosing files could save the record without the files. Such files are no longer lost (#3442).
- Files: a file that was sent but did not arrive whole (cut on the way, no room on the server, or larger than PHP's `upload_max_filesize`) was taken as "no file", the record was saved without it, and the file it had before was deleted. When a file did not arrive, the save is now refused beforehand, with the name of the column and the largest size, and the file the record had stays. The same for attachments and public forms (#3453).
- Calculation: when a form is saved right after a number was typed, it now waits until the amounts and totals are worked out (10 seconds at most). Before, the old amount or total was saved. When they could not be worked out, the page says so, and how to work them out again (#3443).
- Calculation: a read-only column with a formula keeps its saved result until something the formula reads is changed. Before, saving only a memo could change the amounts of an old record, when a price in another table had changed since (#3371).
- Application key: when several requests came at the same time on a site without the config cache (seen on Windows XAMPP), `APP_KEY` in `.env` could be replaced with a new key, and values encrypted with the old key could no longer be read. An installed site no longer makes a new key by itself, and `.env` is written by one request at a time (#3350).

#### Changed behaviour
- **Sites that show files in the page** (`EXMENT_FILE_DOWNLOAD_INLINE_EXTENSIONS`; empty at first, and then every file is downloaded): only pictures, PDF, text files, video and sound are shown in the page, each with one fixed type for its extension. SVG, HTML, XML and other extensions such as Word, Excel and zip are downloaded, also when they are in the setting. A file whose contents are found not to fit its name is downloaded too. Text files are shown as text.
- On sites that keep the files on the disk of the server, files are no longer kept by servers on the way (a CDN, for example).
- When a picture is missing in a public form, put the picture into this form again. The address of a picture of a public form that is pasted into a mail template or another site may also stop opening: replace it with the address of the picture you put into the form again.
- Your own plugins: to give HTML on purpose as a value of a mail in HTML, pass `new \Illuminate\Support\HtmlString($html)`. A plain string is shown as text, tags included.
- In the "Send email" window, a `'` in a value is seen as `&#039;` when the mail is in HTML. The mail that arrives is right.
- Sites that read users and organizations through MCP with an API key limited to some tables: choose "User" and "Organization" among the tables of the key too.
- Values in the URL of a public form: for a read-only column, a value that is not among the choices, or that the page cannot show, is stored empty. So are "1,234" for a whole-number column and "foo,bar" (as one value) for a column with several choices.
- Rows of a child table: a value that your own JavaScript puts into a column set to "Read Only" is not saved in rows that are already there; a new row gets the default of the column. If it should be saved, choose another kind than "Read Only" for the column in the form settings.
- When a plugin that runs at a deletion ends with an error, the error is shown. When the record was to be deleted for good, the record, its child records, attachments and files stay. With an ordinary deletion, the record may already be in the trash (as before; it can be taken back from there).
- Records copied with earlier versions share their files with the original. When the "Data Copy Setting" is deleted, deleting one of the two records for good, or replacing or deleting its file, may also make the file of the other impossible to open. Keep the setting.
- API: a form-encoded post with more items than PHP's `max_input_vars` (usually 1,000) is refused with 413. Before, it was saved cut. Posts in JSON have no such limit (#3442).
- File fields: choosing more files than PHP's `max_file_uploads` (20 by default) is told when choosing, and such a save is refused (#3442).
- A post larger than PHP's `post_max_size` is told before sending (#3442).
- The value recommended for PHP's `max_input_vars` on the requirements page is now 10000 (before: 3000) (#3442).

#### Known issues
- **Deleting for good:** when a plugin that runs at a deletion passes over an error of the database, the page may say that the data was deleted although it stays, or only the record goes and its child records stay. The files stay. Only sites that made and use a plugin that passes over errors are affected.
  - After a deletion, look at the list. If the data is still there, delete it again. In your own plugins, do not pass over an error of the database: let it go on.
  - On SQL Server, what the same operation saves after the error may not be kept, either.
  - We plan to correct this in a later version.
- A file that is too large when you choose it: a red text appears below the file field, but Save can still be pressed. The record is then saved without this file, because the browser does not send it (as in earlier versions). A file the record already has stays. In a column for several files, the smaller files chosen together with it are not saved either. When the red text appears, choose the files again before you save.
- After pressing the trash button of a file (also when you choose "Cancel"), reload the page before you make your other changes and save (as in earlier versions). Without this the record may not be saved, or a change that somebody else made meanwhile may be overwritten without the usual notice.
- In a record with more than about 100 rows, when a value of the parent (a rate, for example) is changed and all rows are worked out again, "calc loop count is over 100" may be shown and the total may not match (as in earlier versions). After saving, check the total; if it does not match, change the quantity of one row to another number, then back to the original number, and save (typing the same number again does not help).
- A choice column that has the choice "0": when a record in which it is empty is opened on the edit page, the choice "0" looks chosen, and saving the record stores "0" (the same when a new record is made).
  - To avoid it: set "Displayed in radio button / check box format" in the settings of the column to YES (the field then stays empty). Without this setting, press the "×" at the right end of the field before you save, each time you edit. For the choices of new columns, use another value than 0.
- A choice column with choices that are the same as a number, such as `1` and `01`: the edit page marks both of them when one is chosen. In a column that takes one choice, saving the record can change the value into the other one (`1` into `01`, or `01` into `1`, by the order of the choices); in a column that takes several choices, both are saved.
  - To avoid it: in a column that takes one choice, set "Displayed in radio button / check box format" to YES (the value then stays). In a column that takes several choices this does not help: take out the choice you did not choose before you save, each time you edit. For the choices of new columns, do not use values that are the same as a number.
- A column changed from several choices to one ("Approval Multiple Select" set to NO; choice, reference, user columns and the like): the setting is saved without a warning. Lists, detail pages and the API still show the values, but the edit page shows the field empty, and saving the record empties it, also when it had only one value. An update of another column by the API keeps only the first value of reference and user columns (as in earlier versions).
  - To avoid it: do not set "Approval Multiple Select" to NO on a column that has data: make a new column and move the data there.
  - If you have already changed it: first set "Approval Multiple Select" back to YES. Records not edited since then are right again with this. For records whose values are gone, go back to the version before in the history of the record ("Restore This Revision"), after you have set the setting back (when the table keeps the history).
- In columns that allow no duplicates, the same number or day in another spelling is not seen as a duplicate (`1,000` and `1000`, `2026/01/12` and `2026-01-12`, 1/12/2026; as in earlier versions). Write numbers without commas and dates as 2026-01-12.

Full list: https://github.com/exceedone/exment/compare/v7.2.18...v7.2.19

## v7.2.18 (2026/12/17)
<span class="red bold">How to update</span>: take a backup, run your usual `composer update` (sites installed from the zip: replace the files with the 7.2.18 zip), then run `php artisan exment:update`. To stay on 7.2, use the four lines in "B. By commands" of [Update](/update) (depending on composer.json, `composer update` alone moves the site to 7.3). If the version does not go up, see [Updating Exment](/update_vs_upgrade).

- A maintenance version of 7.2. No database migration.
1. Behaviour changes
    - `php artisan exment:install` (command line): when the database cannot be reached for a reason other than "it does not exist yet" (connection refused, wrong password), the command stops with exit code 1 and a message to check `DB_*` in `.env`, and changes nothing. Scripts that run the install should look at the exit code ([#3191](https://github.com/exceedone/exment/pull/3191))
    - The message of the install command and the "how to fix" text of the application key item of the security check now recommend: take a backup, update to 7.3, and change the key there with `php artisan exment:app-key` (`rotate`, `migrate`, `forget-previous`), which keeps the saved values readable. `key:generate` with setting the encrypted settings again is described only as the last option. 7.2 has no `exment:app-key` command ([#3191](https://github.com/exceedone/exment/pull/3191))
1. Improvements
    - `exment:install` (command line): the command renews the application key also when it creates the database (the usual first install from the zip). On an installed site the key is not changed; when it is still the key of a download archive, the command points to the security check of the dashboard ([#3191](https://github.com/exceedone/exment/pull/3191))
    - Web installer of a new site: the key made on the first screen is kept to the end, and when `.env` cannot be written, every page of the installer says so, with the path of `.env` and what to do ([#3199](https://github.com/exceedone/exment/pull/3199))
1. Other
    - Security check: the list of known application keys covers all the download archives on exment.net ([#3202](https://github.com/exceedone/exment/pull/3202))

## v7.2.17 (2026/12/16)
<span class="red bold">How to update</span>: take a backup, run your usual `composer update` (sites installed from the zip: replace the files with the 7.2.17 zip), then run `php artisan exment:update`. To stay on 7.2, use the four lines in "B. By commands" of [Update](/update) (depending on composer.json, `composer update` alone moves the site to 7.3). If the version does not go up, see [Updating Exment](/update_vs_upgrade).

- A maintenance version of 7.2. No database migration.
1. Security
    - Installation: `php artisan exment:install` makes a new application key when the key is empty or shared, as the install screen does. Installed sites are not changed ([#3035](https://github.com/exceedone/exment/pull/3035))
1. Other
    - CI: the update test always checks the next version ([#3032](https://github.com/exceedone/exment/pull/3032))

## v7.2.16 (2026/12/14)
> <span class="red bold">If you run the update files (ExmentUpdateLinux.sh and so on) automatically</span>: files downloaded before December 14, 2026 may stop just before the database update. Replace them with the new files ([If you update automatically](/update_auto_force)).

This version replaces 7.2.15, which was withdrawn. If you installed 7.2.15, just update as usual.

<span class="red bold">How to update</span>: take a backup, run your usual `composer update` (sites installed from the zip: replace the files with the 7.2.16 zip), then run `php artisan exment:update`. To stay on 7.2, use the four lines in "B. By commands" of [Update](/update) (depending on composer.json, `composer update` alone moves the site to 7.3). If you come from 7.2.14 or earlier, or the version does not go up, see [Updating Exment](/update_vs_upgrade).

- No database migration.
1. Updating
    - `php artisan exment:update` is the one command. When composer.json still has old parts (the old SAML packages, `laravel/pint`, Exment pinned to one version, the `audit.ignore` setting), it fixes them, takes the backup, runs `composer update` and finishes the update; the site stays on 7.2. If composer fails, composer.json and composer.lock are put back. It no longer asks a question, so `--force` is not needed (it is still accepted) ([#3023](https://github.com/exceedone/exment/pull/3023))
    - Switch: `--no-composer`, or `EXMENT_UPDATE_RUNS_COMPOSER=false`, for SaaS, Docker and scripts that run composer themselves. The update button never runs composer ([#3023](https://github.com/exceedone/exment/pull/3023))
    - `composer update` now reaches the new version even when composer.json still has the old SAML packages. Until they are replaced, the SAML login is stopped and the administrators are told what to run; password login still works ([#3014](https://github.com/exceedone/exment/pull/3014))
    - Dashboard and security check: a notice when composer.json pins Exment to one version; `laravel/pint` and the `audit.ignore` setting are shown as cautions ([#3014](https://github.com/exceedone/exment/pull/3014)). The update line is shown only when a newer 7.2 version exists, and the SAML notice names the versions needed (php-saml 4.6, xmlseclibs 4.0.2) ([#3019](https://github.com/exceedone/exment/pull/3019))
    - SAML: the command shown to install the SAML library also fixes `laravel/socialite` to 5.30.0 ([#3014](https://github.com/exceedone/exment/pull/3014))
1. Fixes
    - SAML single logout: an IdP that comes back with HTTP-POST no longer gets an error (405). On 7.2, the HTTP-Redirect binding is still recommended ([#2977](https://github.com/exceedone/exment/pull/2977))
    - Backup: `php artisan exment:backup` fails with a clear message when the file cannot be saved in the backup folder ([#3015](https://github.com/exceedone/exment/pull/3015))
    - Restore: the site keeps its own `EXMENT_DB_DUMP_OPTIONS` and `EXMENT_DB_RESTORE_OPTIONS` ([#2998](https://github.com/exceedone/exment/pull/2998))

## v7.2.14 (2026/12/13)
> <span class="red bold">If you run the update files (ExmentUpdateLinux.sh and so on) automatically</span>: files downloaded before December 14, 2026 may stop just before the database update. Replace them with the new files ([If you update automatically](/update_auto_force)).

<span class="red bold">How to update</span>: please update to 7.2.16 now (the site stays on 7.2). On a site on 7.2.13 or earlier, the usual `composer update` alone may leave the site on the previous version without any error. For the steps, see [Updating Exment](/update_vs_upgrade).

- A maintenance version of 7.2 with the update of the SAML library. The database is not updated.
1. Security
    - SAML: following upstream security advisories, the SAML library is now `onelogin/php-saml` 4.6 and `robrichards/xmlseclibs` 4.0.2. `aacotroneo/laravel-saml2` is no longer used. ([#2963](https://github.com/exceedone/exment/pull/2963))
    - SAML: a SAML response is checked before it is processed, and a user whose login fails sees a general message (the reason is logged and shown by the login test of the login settings). The response size limit is `EXMENT_SAML_RESPONSE_MAX_BYTES` (default 512 KB) ([#2860](https://github.com/exceedone/exment/pull/2860))
1. Notes for the update
    - For the steps, see [Updating Exment](/update_vs_upgrade). If your SAML IdP encrypts assertions with RSA-1.5, switch the IdP to RSA-OAEP first.
    - The minimum `laravel/framework` is ^12.76.0 ([#2852](https://github.com/exceedone/exment/pull/2852))
1. Fixes (the same as v7.3.9)
    - Trash and restore keep the values of a record; the record is not saved again (before, a 20-digit integer could be rounded and an empty value could become 0) ([#2836](https://github.com/exceedone/exment/pull/2836)). Moving to the trash no longer runs the plugin events "before save" / "after save" or the data operations "on update"; the event "after delete" and the delete notification run as before.

## v7.2.13 (2026/12/10)
- A maintenance version of 7.2. Update with `composer update` (or replace a zip site), then run `php artisan exment:update`. The database is not updated.
- <span class="red bold">Important: on 7.2.11 and 7.2.12, when a form showed a file or image column read-only, the other values of the record were not saved (the screen moved on and the file stayed). Please update soon.</span>
- <span class="red bold">If a read-only column was saved empty (or with its old value) on 7.2.11 or 7.2.12</span>: after updating to 7.2.13, open such a record and save it again.
1. Fixes (the same as v7.3.8)
    - Forms: a read-only calc column follows "Calculate empty as 0", and a formula the server cannot work out (%, ^, functions) keeps the result shown in the browser ([#2785](https://github.com/exceedone/exment/pull/2785))
    - Forms: a record with a read-only file or image column is saved with its other values ([#2792](https://github.com/exceedone/exment/pull/2792))
    - Forms: a read-only date and time column shifted on save when the user's time zone differed from the site's (earlier 7.2 versions shifted it on the first save) ([#2792](https://github.com/exceedone/exment/pull/2792))
    - Forms: a read-only column lost its value with the list's "Copy", with "Copy from", and in public forms with URL values ([#2794](https://github.com/exceedone/exment/pull/2794))
    - Login: a successful 2-step verification and a password change or reset clear the count of failed logins; `php artisan exment:login-unlock` was added ([#2787](https://github.com/exceedone/exment/pull/2787))
1. Notes
    - Since 7.2.11, a login lock lasts `EXMENT_DECAY_MINUTES` minutes (default 60; it was 1 minute before).
    - Since 7.2.11, values that form scripts or script plugins put into read-only columns are not saved (calc formulas and data links are not affected).

## v7.2.12 (2026/12/10)
- A maintenance version of 7.2. Run `php artisan exment:update` after `composer update` (replace the files when you installed by zip). The database is not updated.
- <span class="red bold">If a read-only calc-formula column was saved empty (or with its old value) on 7.2.11</span>: after updating to 7.2.12, open such a record and save it again (or edit a value the formula reads); the result of the formula is saved.
1. Fixes (the same fixes as v7.3.7)
    - Forms: a calc-formula column shown read-only was not saved with the result of its formula (a regression of 7.2.11). At save, the server now works it out from the values sent ([#2744](https://github.com/exceedone/exment/pull/2744))
    - Forms: the +/- buttons of a number field recalculate the calc-formula columns that use it, also in the rows of a child table ([#2757](https://github.com/exceedone/exment/pull/2757))
    - Custom columns: a column without the search index is saved with freeword search off, and the column list shows the freeword mark only when the index is on ([#2755](https://github.com/exceedone/exment/issues/2755), [#2767](https://github.com/exceedone/exment/pull/2767))
    - Plugins and templates: the temporary folder of an install or an import is unique to each operation, so two operations in the same second no longer delete each other's files; the empty folder is removed afterwards ([#2769](https://github.com/exceedone/exment/pull/2769), [#2773](https://github.com/exceedone/exment/pull/2773))

## v7.2.11 (2026/12/08)
- <span class="red bold">A security release.</span> Run `php artisan exment:update` after `composer update` (replace the files when you installed by zip).
1. Security
    - Laravel's vulnerability (CVE-2026-142612, [GHSA-8h64-cpq2-9h2g](https://github.com/advisories/GHSA-8h64-cpq2-9h2g)): a crafted JSON request body could keep the CPU of the server busy for a long time. Exment now requires Laravel 12.74.0 or later. <span class="red bold">Run `composer update` so that Laravel is 12.74.0 or later.</span> ([#2520](https://github.com/exceedone/exment/pull/2520))
    - Sites that sign in with SAML: a fix in the processing of the sign-in.
    - Webhook destinations: a stricter check of the host.
    - Login: the lockout after failed logins lasts as configured.
    - Forms: read-only columns are kept on the server too.
2. Fixes
    - The member API feature no longer takes `webapi/user/*` and `webapi/organization/*`.
    - The logo, the small logo and the favicon are no longer a broken link after logging in and out ([#2686](https://github.com/exceedone/exment/pull/2686), [#2687](https://github.com/exceedone/exment/pull/2687))

## v7.2.10 (2026/11/29)
- How to update: the usual update (`composer update` and `php artisan exment:update`). Then take a new backup and check that `table_definition.sql` in the zip is not empty. See [here](/backup?id=check_backup_db)
1. Backup and restore
    - Backups work with a database user that cannot read views (no `SHOW VIEW`, as on many hosted databases): views are left out of the dump and are created again after a restore ([#2367](https://github.com/exceedone/exment/pull/2367))
    - Restoring an older backup whose dump stopped partway (for example at a view, before 7.2.9) no longer drops the tables that are missing from it: they are kept and their data is loaded, or the restore stops without changing the database if the data does not fit ([#2373](https://github.com/exceedone/exment/pull/2373))
    - Old backups that contain view definitions with a `DEFINER` restore with a user that has no `SET_USER_ID` ([#2367](https://github.com/exceedone/exment/pull/2367))
    - When the connection uses a CA file (`MYSQL_ATTR_SSL_CA`), it is passed to mysqldump and mysql as `--ssl-ca` ([#2362](https://github.com/exceedone/exment/pull/2362))
    - The hint for a TLS mismatch recommends setting the CA first; turning off certificate checks is described only as a last resort ([#2364](https://github.com/exceedone/exment/pull/2364))

## v7.2.9 (2026/11/29)
- **Important: please check your backups.** With some combinations of the mysqldump client and the database server (for example the MariaDB client tools from 11.4 with a MySQL 8 server that uses its self-signed certificate, or with a MariaDB server without TLS), backups were saved without the database while the backup was shown as a success (the `.sql` files are 0 bytes). Restoring such a backup empties the database. If `table_definition.sql` in a backup zip is 0 bytes, do not restore that backup. Update to 7.2.9, take a new backup, and check it. On MySQL 8 with local_infile OFF, do not restore with 7.2.8 or earlier; update to 7.2.9 first. See [here](/backup?id=check_backup_db)
- How to update: the usual update (`composer update` and `php artisan exment:update`). Then take a new backup. See [here](/update)
1. Backup and restore ([#2352](https://github.com/exceedone/exment/pull/2352))
    - A backup whose mysqldump fails, or writes an empty file, now fails with the reason (the output of the client, with the password masked). A TLS mismatch between the client and the server is told with a hint
    - A restore checks every `.sql` file and the connection of the mysql client before it changes the database. If a check fails, it stops with "Nothing was restored: the database was not changed." A failed import stops the restore and says it stopped midway
    - Restoring an empty (0-byte) backup zip now stops with the same message. Before, it said success but restored nothing
    - On MySQL 8 with local_infile OFF (MySQL's default), a restore in 7.2.8 and earlier could empty tables partway: `LOAD DATA LOCAL INFILE` failed after the tables were replaced. 7.2.9 checks this before it changes anything and shows a hint (`local_infile=1` in the server's my.cnf, or the `.env` option `EXMENT_DB_RESTORE_OPTIONS`)
    - A failed scheduled backup is written to the log, and the next run tries again
    - New `.env` settings: `EXMENT_DB_DUMP_OPTIONS` (added to mysqldump) and `EXMENT_DB_RESTORE_OPTIONS` (added to mysql)
    - `exment:backup`, `exment:restore` and `exment:total-update` end with 1 when they fail
    - docker-exment: the MariaDB client in the PHP image connects to the stack's MySQL and MariaDB ([docker-exment #25](https://github.com/exceedone/docker-exment/pull/25))
1. Updates ([#2352](https://github.com/exceedone/exment/pull/2352))
    - When the newest version can't be installed with `composer update` alone (for example 7.3, which needs exment-admin-core 2.x), the dashboard, the system page and `exment:update` say so, with a link to the steps in the manual
    - The update from the screen (`system/call_update`), which did not work, is removed
1. Bug fixes
    - Kanban, a board read per column: filters and the keyword search run on the server, so the counts, the totals and "load more" cover all the matching records; its help text is updated ([#2344](https://github.com/exceedone/exment/pull/2344), [#2346](https://github.com/exceedone/exment/pull/2346), GitHub [#2185](https://github.com/exceedone/exment/issues/2185))
    - Chart legends show the Y item instead of "undefined" ([#2344](https://github.com/exceedone/exment/pull/2344))
    - Notifications to a user or organization column work when the person who saves can't see that user or organization ([#2344](https://github.com/exceedone/exment/pull/2344))
    - Plugin messages show the plugin's name as text ([#2344](https://github.com/exceedone/exment/pull/2344))
    - PHP 8.4: deprecations (implicitly nullable types) are fixed; OAuth client errors are logged as warnings ([#2344](https://github.com/exceedone/exment/pull/2344))
    - The login user's button and page say "API keys & MCP" ([#2325](https://github.com/exceedone/exment/pull/2325)); the site's API keys page (/api_keys) has its own heading ([#2346](https://github.com/exceedone/exment/pull/2346))
    - CI: PHP 8.4 lint, and tests when the composer, phpstan or phpunit settings change ([#2344](https://github.com/exceedone/exment/pull/2344), [#2351](https://github.com/exceedone/exment/pull/2351))

## v7.2.8 (2026/11/28)
- How to update: the usual update (`composer update` and `php artisan exment:update`). See [here](/update)
1. Bug fixes
    - One plugin that fails to load no longer stops every page (and artisan): the plugin is skipped and logged once, with a hint when its saved type is out of date ([#2335](https://github.com/exceedone/exment/pull/2335))
    - An expired form token (419) keeps what was typed and shows a message instead of an error page; Ajax requests get 419; the message is in the user's language and is not lost to background requests ([#2330](https://github.com/exceedone/exment/pull/2330): [#2308](https://github.com/exceedone/exment/pull/2308), [#2311](https://github.com/exceedone/exment/pull/2311), [#2328](https://github.com/exceedone/exment/pull/2328))
    - `exment:restore` with a missing backup file shows a message and exits 1 without turning on maintenance mode; the backup pages during a restore are fixed too ([#2330](https://github.com/exceedone/exment/pull/2330))
    - File sharing: file pages whose names end with .png, .jpg etc. open with Exment's CSS and JavaScript; the member picker works without typing; copying a share link works on http sites, with a dialog when it can't ([#2323](https://github.com/exceedone/exment/pull/2323), GitHub [#2290](https://github.com/exceedone/exment/issues/2290), [#2276](https://github.com/exceedone/exment/issues/2276), [#2277](https://github.com/exceedone/exment/issues/2277), [#2278](https://github.com/exceedone/exment/issues/2278))
    - New sites no longer get an empty 「通知」 menu item that only says it has moved; the update removes it when it is empty ([#2323](https://github.com/exceedone/exment/pull/2323), GitHub [#2289](https://github.com/exceedone/exment/issues/2289))

## v7.2.7 (2026/11/28)
- How to update: the usual update (`composer update` and `php artisan exment:update`). If you changed `Controller.php` to extend `Illuminate\Routing\Controller` as a workaround, you can keep it. See [here](/update)
1. Bug fixes
    - After updating to v7.2.6, the dashboard and admin pages failed with "Call to undefined method App\Http\Controllers\Controller::callAction()" on sites whose `app/Http/Controllers/Controller.php` is the Laravel 11/12 empty class (new installs from the zip, and others) ([#2313](https://github.com/exceedone/exment/pull/2313), GitHub [#2309](https://github.com/exceedone/exment/issues/2309))
    - Updating or installing from the browser (the web installer, the update screen, tuning's 「部品を入れ直す」) did not publish the screen files (CSS, JavaScript, images such as the login logo) since v7.2.4 ([#2316](https://github.com/exceedone/exment/pull/2316))

## v7.2.6 (2026/11/27)
- How to update: the usual update. Run `php artisan exment:update` so the new CSS/JS and TinyMCE are published. exment-admin-core 1.0.6 or later (`^1.0.6`) is required; the usual update installs it. See [here](/update)
1. New features
    - **"← Back" button** on every page. Going back to a data list brings back its state ([#2141](https://github.com/exceedone/exment/pull/2141))
    - **The left menu and the system table menus in each user's language** ([#2079](https://github.com/exceedone/exment/pull/2079), [#2099](https://github.com/exceedone/exment/pull/2099), [#2110](https://github.com/exceedone/exment/pull/2110))
    - **Notifications to a person's Teams chat** through a Teams workflow. See [here](/notify_teams) ([#2126](https://github.com/exceedone/exment/pull/2126))
    - **The notification bell** keeps read notifications (greyed) and can mark all as read ([#2116](https://github.com/exceedone/exment/pull/2116))
    - **Gantt**: every level is under its parent, indented, and can be folded ([#2124](https://github.com/exceedone/exment/pull/2124), [#2175](https://github.com/exceedone/exment/pull/2175))
    - **API and MCP**
        - The API reads and writes members of organizations and role groups ([#2135](https://github.com/exceedone/exment/pull/2135))
        - MCP tools to read members ([#2150](https://github.com/exceedone/exment/pull/2150))
        - MCP on the API keys page. See [here](/mcp) ([#2129](https://github.com/exceedone/exment/pull/2129))
        - Temporary raises of the API rate limit ([#2108](https://github.com/exceedone/exment/pull/2108))
    - **Data copy calculates the calculated columns** ([#2146](https://github.com/exceedone/exment/pull/2146))
    - **SSO avatars**: an SSO login takes the avatar from the IdP ([#2145](https://github.com/exceedone/exment/pull/2145))
    - Forms may check required columns they do not show ([#2122](https://github.com/exceedone/exment/pull/2122))
    - The 2-step verification mails say where the login came from
    - From 7.3: notifications in templates and packs, three template packs, data maintenance, and Yes/No conditions ([#2091](https://github.com/exceedone/exment/pull/2091))
    - For developers: `CoreExtensions::addSchedule` and `addRestoreRule` ([#2103](https://github.com/exceedone/exment/pull/2103), [#2106](https://github.com/exceedone/exment/pull/2106))
1. Improvements
    - **Faster API and MCP** (permission calculation, `route:cache`) ([#2147](https://github.com/exceedone/exment/pull/2147))
    - Dashboard: the boxes near the screen are read first, 3 at a time ([#2114](https://github.com/exceedone/exment/pull/2114))
1. Fixes
    - **Issues reported on GitHub** (#2151–#2188) ([#2176](https://github.com/exceedone/exment/pull/2176), [#2192](https://github.com/exceedone/exment/pull/2192))
        - The "?" of the LINE link and the flow designer opens their manual pages ([#2156](https://github.com/exceedone/exment/issues/2156))
        - The columns made by the safety check and the LINE link are system columns (they cannot be deleted) ([#2160](https://github.com/exceedone/exment/issues/2160))
        - "Step 3" is gone from the help of a new flow design ([#2161](https://github.com/exceedone/exment/issues/2161))
        - The filter chips show the names of the created / updated user, the work user and the status ([#2162](https://github.com/exceedone/exment/issues/2162))
        - The colored labels of a Kanban card show every value of a multiple column ([#2164](https://github.com/exceedone/exment/issues/2164))
        - The ◆ (deadline) column of the Gantt is chosen by the column name or its label ([#2165](https://github.com/exceedone/exment/issues/2165))
        - File and image columns cannot be chosen in the filters of dashboards and charts ([#2166](https://github.com/exceedone/exment/issues/2166))
        - A slow double click on a cell no longer opens the inline edit ([#2167](https://github.com/exceedone/exment/issues/2167))
        - Image columns cannot be used for "Group" and "Filter in this page" of a data list ([#2168](https://github.com/exceedone/exment/issues/2168))
        - When a table disables editing on screen, the buttons of the data update settings on the detail page are shown and run ([#2171](https://github.com/exceedone/exment/issues/2171))
        - Other reports ([#2178](https://github.com/exceedone/exment/issues/2178), [#2179](https://github.com/exceedone/exment/issues/2179), [#2181](https://github.com/exceedone/exment/issues/2181), [#2182](https://github.com/exceedone/exment/issues/2182), [#2184](https://github.com/exceedone/exment/issues/2184), [#2186](https://github.com/exceedone/exment/issues/2186), [#2187](https://github.com/exceedone/exment/issues/2187))
    - **Kanban, presets, preview, avatars and cell borders** ([#2169](https://github.com/exceedone/exment/pull/2169))
        - "Save a view with this condition" of a Kanban board makes a system view where user views are not used ([#2151](https://github.com/exceedone/exment/issues/2151))
        - A cell style preset on a system column (ID, created user, ...) is applied in the list ([#2152](https://github.com/exceedone/exment/issues/2152))
        - The preview of a "plain" preset is the same as the list ([#2153](https://github.com/exceedone/exment/issues/2153))
        - The avatar color follows the colors per value ([#2154](https://github.com/exceedone/exment/issues/2154))
        - The border of "fill the whole cell" is no longer drawn over a pinned column ([#2155](https://github.com/exceedone/exment/issues/2155))
    - Gantt indent, the MCP page, API client dates and empty TinyMCE strings ([#2175](https://github.com/exceedone/exment/pull/2175))
    - Data API word search: pages in one order, and not stopped at `keyword_search_count` ([#2235](https://github.com/exceedone/exment/pull/2235), [#2258](https://github.com/exceedone/exment/pull/2258)); MCP `search_data` with words ([#2225](https://github.com/exceedone/exment/pull/2225))
    - viewdata answered 500 with a pivot filter ([#2223](https://github.com/exceedone/exment/pull/2223))
    - A mail that could not be sent is saved again ([#2224](https://github.com/exceedone/exment/pull/2224))
    - The list state kept in the session is not dropped by a request that ends later ([#2205](https://github.com/exceedone/exment/pull/2205))
    - `map('intval')` took the key as the base ([#2131](https://github.com/exceedone/exment/pull/2131)); RevisionableTrait uses the Event facade ([#2096](https://github.com/exceedone/exment/pull/2096))
    - A missing plugin page shows Exment's 404 page, and table page headers are in the user's language ([#2101](https://github.com/exceedone/exment/pull/2101)); `lang` on `<html>` of the login and install pages ([#2097](https://github.com/exceedone/exment/pull/2097))
1. Security hardening
    - Security check: supported versions of PHP and the database ([#2118](https://github.com/exceedone/exment/pull/2118)), and the APP_KEY shipped in the download zip ([#2112](https://github.com/exceedone/exment/pull/2112))
    - Member API: organizations in a system administrators' group are changed by administrators only ([#2196](https://github.com/exceedone/exment/pull/2196))
    - Column names are escaped in form messages; no redirects for the Teams post ([#2190](https://github.com/exceedone/exment/pull/2190))
    - TinyMCE 5.10.9 → 8.10.2 ([#2133](https://github.com/exceedone/exment/pull/2133)); exment-admin-core `^1.0.6` ([#2120](https://github.com/exceedone/exment/pull/2120))

## v7.2.5 (2026/11/25)
- How to update: the usual update. See [here](/update)
1. Bug fixes
    - Menus with the same order are listed in the order they were made (the order could change between page loads)
    - When the URI of a plugin is changed, it is checked in lower case and a wrong value is answered with a clear message
    - `exment:checklang` reads Exment's own Japanese language file as the base
1. Security hardening
    - The update always passes the path of composer as one argument
    - The URL check of webhooks and avatars also refuses multicast addresses

## v7.2.4 (2026/11/23)
- <span class="red bold">From this version, users who have not chosen a language see Exment in their browser's language.</span> To keep the site language for everyone, turn off System → Advanced → "Use the browser's language when a user has not chosen one".
- How to update: `composer update exceedone/exment`, then `php artisan exment:update` (with no terminal: `php artisan exment:update --force`). See [here](/update)
1. New features
    - **Language and time zone of each user**: a user chooses the language (top-right user menu, user settings, login page) and the time zone (user settings). Order: the user's setting → the language chosen on the login page → the browser's language → the site language. Administrators can limit the languages. Mails and notifications use the recipient's language and time zone. See [here](/user_locale)
    - Times are shown and entered in the user's time zone (lists, details, forms, filters such as "today", calendar, Gantt, Kanban, comments, histories, notifications, operation logs). The database keeps the site time zone; date-only values are never converted; the API stays in the site time zone
    - **New UI languages**: Vietnamese, Simplified Chinese, Korean, German and Spanish (machine translated; corrections are welcome)
1. Improvements
    - Faster dashboard, Kanban and left menu
    - Extension points so that add-ons and hosted editions can extend Exment without changing its files (system settings, menus, table pages, forms, list tools, help links, permissions)
1. Fixes
    - Restore from a backup (migrations, read-only folders, .env keys, exit code)
    - Plugins on a cloud disk; `EXMENT_PLUGIN_UPLOAD_ENABLED` to turn plugin upload off
    - MySQL TLS (CA), the route cache with an empty URL prefix, and other small fixes
1. Security hardening
    - More checks in the API, file viewing, the trash restore, template deletion, avatar URLs and command paths

## v7.2.3 (2026/11/23)
- How to update: `composer update exceedone/exment`, then `php artisan exment:update`. See [here](/update)
1. Improvements
    - Faster forms and Kanban on sites with many organizations: the organization tree is read once (250 organizations: a create or edit form about 1.0 s → 0.6 s, SQL about 300 → 50-60)
    - Exment's cache (`EXMENT_USE_CACHE`) works with several servers; clearing it clears only Exment's own entries (login attempt counters and queue signals are kept)
    - New command `php artisan exment:cache-clear` (needed only after changing the database outside Exment)
- Sites with the cache off (the default) see no change from the cache work. A row `cache_generation` is added to the systems table

## v7.2.2 (2026/11/23)
- <span class="red bold">This version contains a security fix. We strongly recommend updating.</span>
- How to update: `composer update exceedone/exment exceedone/exment-admin-core`, then `php artisan exment:update`. See [here](/update)
1. Vulnerability fix
    - GHSA-2gm6-xjf3-cqmm: on an installed site, the web installer could be reached while the site could not reach its database
1. Security hardening
    - File sharing: share link tokens are stored hashed; a share link checks the maker's download right each time; new share links end in 30 days by default (at most 90)
    - File sharing: only system administrators set or clear the legal hold and the retention
    - The Tuning page's config cache button and `exment:update` write the config cache with mode 0640
    - Security check: new items (PHP display_errors, logs, sessions and cache readable by others)
1. Improvements
    - Faster Kanban; less work per cell in lists
    - JS and CSS URLs change with every update, so Ctrl+F5 is no longer needed
    - `exment:update --force` for scripts and cron; the config cache is rebuilt after an update when the site had one
    - Installer: works on production settings and with an empty APP_KEY; APP_ENV=production and .env 0640 at the end
    - Feature Management: install a downloaded official plugin after checking its signature
    - Create form: copy the values of another record (#1828)
    - `php artisan exment:meili-setup`: set up Meilisearch in one command
- Whether a site is installed is decided from `EXMENT_INITIALIZE` in .env or the file `storage/app/.exment_installed`. Nothing has to be done after updating
- If you cannot update at once, block the installer in the web server: nginx `location ~ ^/(admin/)?install(/|$) { return 404; }`, Apache `RedirectMatch 404 ^/(admin/)?install(/|$)`

## v7.2.1 (2026/11/23)
- <span class="red bold">v7.2.1 is the first public release of 7.2. It includes everything of v7.2.0 below (v7.2.0 was withdrawn).</span>
- <span class="red bold">The left menu is grouped by area of work ("Admin Setting" becomes three groups: "Settings: Data & Screens", "Settings: Users & Permissions", "Settings: System"). On an updated site only the menus still where Exment put them move; menus you moved stay.</span> See [here](/menu?id=the-menu-from-v7-2-1)
- How to update: run `composer update`, then `php artisan exment:update`, and press Ctrl+F5 (super reload) in the browser. Details [here](/update)
1. New features
    - The left menu is grouped by area of work (parent nodes), in the order of the [feature map](https://exment.net/en/feature-map/): Dashboard, Groupware (File sharing, Mail), Requests & approvals, Projects, IT support, Master, Settings: Data & Screens, Settings: Users & Permissions, Settings: System. See [here](/menu?id=the-menu-from-v7-2-1)
        - The menus of the official plugins go under their group (Project Management → Projects, IT Support → IT support, Groupware's Mail → Groupware).
        - A group with nothing to show is not shown (the menus of features turned off in Feature management do not show).
        - A site whose menu did not change (arranged by someone, for example) can use [Arrange in the standard order] on the "Menu" screen (with undo). See [here](/menu?id=arrange-in-the-standard-order)
    - A parent node can have "Role groups that see it": it shows, with its menus, only to their members (and system administrators). See [here](/menu?id=role-groups-that-see-it)
    - Bundled template "Request pack": approval requests, expense claims, business trip, payment and leave requests, with a submit / approve / send back workflow, applicant and approver role groups and a "Requests & approvals" menu. The approver is chosen when submitting. See [here](/template?id=bundled-template-request-pack)
    - **API keys** of the users: a user makes their own keys and uses them as `Authorization: Bearer exk_...` in place of an OAuth token. A key never has more than its user's permissions. It can be limited to scopes (read only, for example), tables, allowed IPs and an end date (90 days by default, a year at most), and it is shown once when made. Choose the role groups in "Feature Management" → "API keys" (off by default). System administrators see and stop every key ([#1888](https://github.com/exceedone/exment/pull/1888), [#1889](https://github.com/exceedone/exment/pull/1889))
    - **MCP server**: AI such as Claude reads Exment data with the user's own permissions (`POST {admin}/api/mcp`: tables, searching and reading records, the list of attachments, workflow status; read only). As for the API, the IP filter and the login by OAuth token or API key apply. Choose the role groups in "Feature Management" → "MCP" (off by default) ([#1892](https://github.com/exceedone/exment/pull/1892))
    - **Security check**: "Settings: System" > "Security Check" checks file permissions, debug mode, APP_KEY, https, security headers, what must not be seen from outside, administrator passwords, two-step authentication and more, with how to fix them. The install's "System requirements" page shows it too. See [here](/security_check) ([#1959](https://github.com/exceedone/exment/pull/1959), [#1964](https://github.com/exceedone/exment/pull/1964), [#1968](https://github.com/exceedone/exment/pull/1968), [#1974](https://github.com/exceedone/exment/pull/1974))
    - **Recommended settings**: the settings Exment can change safely (Exment cache, Redis, config cache, file permissions, etc.) can be checked and applied on the initialize page after the install and on "Tuning". See [here](/tuning) ([#1956](https://github.com/exceedone/exment/pull/1956))
    - **No "/admin" in the URLs of a new install** (e.g. `http://localhost/data/...`; the default of `ADMIN_ROUTE_PREFIX` in exment-boilerplate is empty). A site installed with an older version keeps "/admin", and an update does not change its links. On a site that drops "/admin" (`ADMIN_ROUTE_PREFIX=`), opening an old `/admin/...` goes to the same page (GET only). See [Change / delete "admin" included in URL](/additional_prefix) ([#1944](https://github.com/exceedone/exment/pull/1944))
    - **Maintenance mode**: system administrators switch it in "Settings: System" → "Maintenance". During it, only system administrators, who started it and allowed IPs get in; the others see the maintenance page. The planned start and end, the API, the outside pages and the schedule can be chosen, and each change is in the operation log. There is also the command `php artisan exment:maintenance` ([#1894](https://github.com/exceedone/exment/pull/1894), [#1896](https://github.com/exceedone/exment/pull/1896))
    - File sharing: pages are at their folder paths (`/admin/file_server/<workspace>/<folder>/…`) instead of numbers. Old links move to the new URL after a rename or a move. A [Copy link] button is added ([#1906](https://github.com/exceedone/exment/pull/1906))
    - File sharing: make new text, Markdown and CSV files and edit them in the browser, and new empty Word, Excel and PowerPoint files ([#1933](https://github.com/exceedone/exment/pull/1933)). The PDF of an Office file can also be made by a conversion container (Gotenberg), besides LibreOffice
    - Opening a notification opens its record instead of the notification page (marked read), on the plugin's screen when a plugin shows the table. The same for `${value_url}` in mails and "Details" in LINE ([#1905](https://github.com/exceedone/exment/pull/1905))
    - A row of "Feature Management" can show a button for what the feature needs done before it works (from a plugin; for example Groupware's "install ibisOffice") ([#1931](https://github.com/exceedone/exment/pull/1931))
    - The "?" in the header and "Feature Management" open the manual of each feature ([#1910](https://github.com/exceedone/exment/pull/1910))
1. Improvements
    - The checks at the top of the screen (the bell, workflow tasks) are shared by the tabs of a browser and stop in hidden tabs, which lowers the load on the server. The bell's interval is `EXMENT_NOTIFY_NAVBAR_INTERVAL` in `.env` (default 60 seconds, at least 30) ([#1921](https://github.com/exceedone/exment/pull/1921), [#1924](https://github.com/exceedone/exment/pull/1924))
    - "Tuning" checks more: whether the schedule (cron) runs and its heavy tasks, PHP-FPM, the route cache (there should be none), the permissions of files such as `.env`, OPcache use, the redis extension, screen files and the database ([#1916](https://github.com/exceedone/exment/pull/1916))
    - The safety check can be turned on and off in "Feature Management", and the interval of the earthquake watch is a setting (5 minutes at first) ([#1900](https://github.com/exceedone/exment/pull/1900), [#1919](https://github.com/exceedone/exment/pull/1919))
    - The details of the system settings are in a box per item, with the move buttons kept at the top
    - "Back to the list" on the record detail and edit pages is at the left of the page title
    - Faster index check of Tuning, and faster Kanban views (columns with no card are not queried) ([#1966](https://github.com/exceedone/exment/pull/1966), [#1970](https://github.com/exceedone/exment/pull/1970))
    - File sharing keeps the preview state after a copy, a new version or a restore ([#1972](https://github.com/exceedone/exment/pull/1972))
1. Bug fixes
    - When a new table (from a template, for example) was opened first on its create or detail page, its list showed only the ID and the dates. Fixed; a list that already shows so needs its columns added in the view settings ([#1918](https://github.com/exceedone/exment/pull/1918))
    - A security fix in File sharing (severity: low) ([#1884](https://github.com/exceedone/exment/pull/1884))
    - Fixes of Feature Management and the menu: with a route cache, the menus of features not used, and more ([#1890](https://github.com/exceedone/exment/pull/1890))
    - [Cancel] on the OAuth authorization page did not work on a site without "/admin" (such as Exment SaaS) ([#1944](https://github.com/exceedone/exment/pull/1944))
    - Download links of File sharing no longer open as a page switch (pjax) ([#1927](https://github.com/exceedone/exment/pull/1927))
    - In the table of Feature Management, the description in the name column wraps so the other columns stay visible
    - Notices only for system administrators say so

## v7.2.0
- <span class="red bold">v7.2.0 was withdrawn. Everything of this version is in v7.2.1; please use v7.2.1.</span>
- <span class="red bold">After the update, "Feature Management" and "Tuning" are added to the menu of "Admin Setting".</span>
- <span class="red bold">On a site that has never used the Studio, the Studio is turned off.</span>
    - If someone has opened a page of the Studio or the phone app (`/app`) before the update, the Studio stays on and works as before.
    - If no one has, it is turned off. The "Studio" menu added in v7.1.2 is hidden, and its URL shows "This feature is not used on this site."
    - To use it, turn it on in "Admin Setting" > "Feature Management". You can also choose who may use it (role groups). Details [here](/feature)
    - On a new installation, it is off at first.
- The active flag of the plugins and the permissions of the role groups do not change.
- Requirements: PHP 8.2 or higher, Laravel `^12.68.0`, "exceedone/exment-admin-core" `^1.0.5` (the same as v7.1.2). The package of the bundled official plugins "exceedone/exment-plugins-release" `~7.2.0` is added (installed by `composer update`)
- How to update: run `composer update`, then `php artisan exment:update`, and press Ctrl+F5 (super reload) in the browser. Details [here](/update)
1. New features
    - "Admin Setting" > "Feature Management": decide on one page whether new features and plugins are used, which role groups may use them, and whether their menus are shown. A new feature is off at first ([#1861](https://github.com/exceedone/exment/pull/1861)). Details [here](/feature)
        - A feature that is off is not in the menu, and its pages cannot be opened even by their URL. Its data stays, so turning it on again brings everything back.
        - `EXMENT_FEATURES_LOCKED` in `.env` keeps features off from the server side. Details [here](/feature?id=lock-features-on-the-server)
        - A plugin can show its own features on this page with `Features::register()`.
    - "Admin Setting" > "Tuning": checks OPcache, the PHP version, APP_DEBUG, the config cache, where the cache and the sessions are kept, the queue, the search indexes of large tables and more, and shows how to fix them ([#1852](https://github.com/exceedone/exment/pull/1852))
        - Also shown on the installer and by `php artisan exment:checkrequire` (only OK or a warning; it does not stop the installation).
        - Its buttons only do what can be undone (make or remove the config cache, turn off the system performance log).
        - On a server where several sites share the code, `EXMENT_TUNING_SERVER_ACTIONS=false` in `.env` hides the buttons that change the whole server.
    - Studio: change an input screen in the same builder it was made in ([#1862](https://github.com/exceedone/exment/pull/1862))
        - Move or take off items, add or remove display conditions, rename the screen, add buttons, add new items (their columns are made in the table).
        - An item taken off the screen stays in the table with its data.
        - In the list of the Studio, click the name of a screen to open it in the builder. The form settings page is still there (cog icon).
    - Studio: buttons that set an item of the data (for example, "Done" sets the status to "done"). A button is made as a data operation of the table ([#1858](https://github.com/exceedone/exment/pull/1858)). Details [here](/operation)
    - The free official plugins are bundled with Exment: Project Management (ExmentPM) 1.7.1, IT Support (ExmentITSupport) 1.0.6 and Groupware (ExmentGroupware) 0.4.2. Press "Use (install)" in "Free official plugins (bundled with Exment)" of "Admin Setting" > "Feature Management" to install one. Nothing is installed or loaded until then ([#1867](https://github.com/exceedone/exment/pull/1867), [#1876](https://github.com/exceedone/exment/pull/1876)). Details [here](/plugin_official)
        - They come in the package "exceedone/exment-plugins-release" (7.2.1), and are installed only after the signature by Exceed One is checked.
        - A newer version is only shown. "Update to this version" updates it, and "Back to the previous version" puts it back.
        - When a version with a security fix is there, the system administrators are told on the home, by a bell notification and by mail.
        - Groupware makes the "Mail" menu in the side menu when it is installed.
        - On a site whose provider manages the versions (as a SaaS), `EXMENT_BUNDLED_PLUGINS_UPDATES=false` in `.env` hides the buttons that change the version.
    - Notices of new features: after Exment is updated with new features, the system administrators are told on the home and by a bell notification (they are off at first) ([#1867](https://github.com/exceedone/exment/pull/1867))
    - Attachments of a record can be replaced. The previous file is kept as an older version; press "Version n" to see the earlier files (up to 10 per attachment; change it with `EXMENT_DOCUMENT_VERSION_LIMIT` in `.env`) ([#1866](https://github.com/exceedone/exment/pull/1866)). Details [here](/data_details?id=replace-and-older-versions-v7-2-0-or-later)
    - Dashboard aggregation cache: with a number of seconds in `EXMENT_DASHBOARD_CACHE_SECONDS` in `.env`, the results of the charts of summary views are kept per viewer (default `0` = off). Saving or deleting a record aggregates again ([#1852](https://github.com/exceedone/exment/pull/1852))
    - The number of rows a chart of a list view reads can be limited with `EXMENT_CHART_LIST_MAX_ROWS` in `.env` (default `0`: no limit, as before). Over the limit, it says "use a chart of a summary view" ([#1852](https://github.com/exceedone/exment/pull/1852), [#1877](https://github.com/exceedone/exment/pull/1877)). Details [here](/tuning?id=charts-of-list-views-exment_chart_list_max_rows)
1. Improvements
    - Faster pages ([#1852](https://github.com/exceedone/exment/pull/1852))
        - Table classes are built only when they are used (on a site with 62 tables: 62 per request → 2–5, in our test environment).
        - A list box of a dashboard reads the records and files its rows refer to together (20 rows: 119 SQL queries → 28).
        - Charts read the names of user, organization and similar axes or groups together.
    - The notify list marks a webhook that is not sent (the server itself or an internal address) and shows how to allow it (`EXMENT_NOTIFY_WEBHOOK_ALLOW_HOSTS` in `.env`). The log says the same ([#1855](https://github.com/exceedone/exment/pull/1855))
    - When Exment writes `.env` (install, restore), it removes the config cache so that the next page reads it again ([#1852](https://github.com/exceedone/exment/pull/1852))
1. Bug fixes
    - On Windows, backup and restore with 7-Zip could fail when a path had `%` or `!`, after the change in v7.1.2. The command is back as it was, and it checks that the password is only letters and digits ([#1855](https://github.com/exceedone/exment/pull/1855))

## v7.1.7 (2026/12/28)
<span class="red bold">Security fixes, and fixes for cases in which data could be lost. Also, a form that is too large for the server is no longer saved in part. On top of v7.1.6. The site stays on 7.1.</span>

**Support:** the 7.1 line gets security fixes only, until 2027-03-31. The fixes for cases in which data could be lost are an exception. We recommend moving to Exment 7.3.

**This version contains security fixes. Please update soon**, especially sites that use public forms or notification mails in HTML.

**The backup page and "Use Role Management"**
**This notice is for sites on which "Use Role Management" is off (or was off at some time).**

When "Use Role Management" is off, every user who logs in can do every operation: that is how the setting works (details: [Permissions](/permission) in the manual). In v7.1.6 and earlier the backup page had no check that limits it to system administrators either, so all of them may have been able to download backups. With the settings as they are at first, a backup holds the database, the plugins, the attached files, the log files and the settings files (the whole config folder, and `APP_KEY`, the lines that begin with `EXMENT_` and a few others of `.env`). Passwords and keys written directly in the files of the config folder are in it too.

From this version on, only the system administrators chosen in the system settings can open the backup page. **But on a site where "Use Role Management" is off, every user who logs in can change the system settings. To protect your data reliably, turn it on.** When nobody is chosen as system administrator, choose one in the system settings. The commands and the automatic backup at a set time are not changed in this version.

**What to do**
1. **When several people use the site, turn "Use Role Management" on. This is the most important step.** First choose a system administrator in the system settings, and decide the roles (permissions) and give them to the users. Without this, people may not be able to do their work after it is turned on, and nobody may be able to open the settings. A site that cannot update at once should do this first too.
2. Update to this version.
3. **Before you delete the operation log**, look whether somebody you do not expect took a backup. The "Operation log" page (how to open it: [Confirmation Method](/logs#confirmation-method) on the page "Log" of the manual) may still have lines whose path contains `backup/download`. Such a line is a hint who took a backup and when. **But when there is no such line, this does not prove that nobody took one:** on a site where "Use Role Management" is off every user can delete the operation log, and lines removed by the automatic deletion are missing too. If you are worried, do step 4.
4. If somebody may have taken one, renew the secrets saved on the pages of Exment (the password of the mail, the private key of SAML, the OAuth secrets, API keys, Webhook URLs and so on), the keys in the lines of `.env` that begin with `EXMENT_`, and the passwords and keys written directly in the files of the config folder. If you are worried, renew the password of the database too. The passwords of the users are stored in a form that cannot be read as it is; ask the users to change them if you are worried. When `APP_KEY` is changed, encrypted values may become unreadable: contact us before you change it.
5. Delete old backups you do not need.

**Secret values in the operation log**
The operation log of v7.1.6 and earlier kept these values as they are. System administrators, and people who can open the database or a backup, can see it (who could use the backup page: see "The backup page and "Use Role Management"" above). **On a site where "Use Role Management" is off, the menu entries for administrators are shown to every user who logs in. The operation log, too, can be seen by all of them.** People who are not logged in cannot see it. From this version on, the secrets are masked in new entries. Who can open the page does not change, so on a site where role management is off the old entries stay visible to all users until you delete them. We recommend turning "Use Role Management" on. The values are:
- also with the settings as they are at first: the Webhook URL of the notification settings
- only on sites that shortened `operation_log.mask_columns` or `operation_log.mask_columns_by_uri` in `config/exment.php`: the secrets taken out of the list (the mail password, the key of the CRUD API of a plugin, the private key of SAML, the secrets of OAuth and reCAPTCHA, the secrets sent to get an API token, and so on)

A site that came from 6.2 or earlier: see also "Secret values in the operation log" of [v6.2.24](https://github.com/exceedone/exment/releases/tag/v6.2.24).

**Please do this in this order.**
1. Update to this version first. If you change a secret before the update, the new one goes into the log again.
2. Renew the values above that you use. Get a new Webhook URL from the service that receives the notifications. When you change a key, change it at the same time in the systems that use it.
3. If you like, delete the old operation log: `php artisan exment:log-clear --force`. **It deletes all entries, those of today too.** Ask first when your company needs them, for an audit for example. A site on which "Use Role Management" was off should first do step 3 of "The backup page and "Use Role Management"" above.
4. The backups hold the same values. Check where they are kept and who can open them. If you collect the operation log in another place, by the API or by exports, delete those copies too, or move them to a place that only few people can open.
- The steps in full: [Secret values left in the operation log](/operation_log_secrets) in the manual

#### How to update

1. Take a backup (the database and the files: `storage`, and `.env`).
2. **Sites where commands of composer can be used** (every 7.1.x, also sites installed from the official zip): in the folder of Exment, run
   ```
   php artisan down --render="errors::503"
   composer require --no-update "exceedone/exment:~7.1.7"
   composer update exceedone/exment exceedone/exment-admin-core
   php artisan exment:update
   php artisan up
   ```
   - If a command stops, run `php artisan up` to end the maintenance page, then read the message. If `php artisan up` fails too, the packages are only partly installed: correct the cause, run `composer update exceedone/exment exceedone/exment-admin-core` again, and go on with the next lines.
   - On a production site (APP_ENV=production) `php artisan exment:update` asks "Are you sure you want to run this command?". **No is preselected**: press y, see that it shows "● Yes", then Enter. With Enter alone it says "Command cancelled." and the database isn't updated (run it again then). Without a terminal (cron, for example) it does not ask: it says "Command cancelled." and the database is not updated (the exit code is 0). In that case, run `php artisan migrate --force` right after it. Finally run `php artisan migrate:status`: when nothing is Pending, the update is complete.
   - The update batch (ExmentUpdate…): on 7.1, use v1.4.1 or later (line 2 of the file shows the version; for Linux, Xserver and Sakura: /update). With v1.4.0 and older, the update of the database and the rest does not run to the end on 7.1: a site updated with one of them runs `php artisan exment:update` once more. On Windows (ExmentUpdateWindows.bat), use only a file whose line 2 says v1.4.2 or later; replace an older file with the new one. After the batch, too, check the version as in the step below.
   - Do not add `-W`. **Not a plain `composer update` first:** with `"exceedone/exment": "^7.0"` or `"^7.1"` in composer.json it moves the site to 7.3, so run the lines above with `~7.1.7` first; and a fixed version (`v7.1.6`) would not move at all. Older sites need a newer `exceedone/exment-admin-core` too, so it is in the line.
   - With Composer 2.9.0 or 2.9.1, run `composer self-update` first.
   - Only Exment and its admin core go up; to take the fixes of Laravel and the other packages too, run `composer update` afterwards (composer.json now has `"~7.1.7"`, so it does not go to 7.3).
   - With Composer 2.9 or later that `composer update` may stop at a security advisory of tcpdf. If it does, run `composer config audit.ignore PKSA-2q83-1815-s24b` once and then run it again (numbers you have added yourself are replaced: write all of them in this one command). Even if it stops, the update of Exment itself is done.
   - At the end, check the version (`composer show exceedone/exment`).

   Sites on 7.1.4 or older that still have `aacotroneo/laravel-saml2` in composer.json: run this line before the `composer require` line above (it takes out the SAML packages).
   ```
   composer remove --no-update aacotroneo/laravel-saml2 onelogin/php-saml robrichards/xmlseclibs
   ```
   **If your site signs in with SAML, [contact us](https://exceedone.co.jp/contact-us/) before you update.** After this line, signing in with SAML does not work. As of 2026/12/28, the new SAML packages cannot be installed with Composer 2.9 or later, because of a security advisory. Composer suggests a setting that ignores the advisory; do not add it.
3. **Sites installed from the zip, on servers where commands of composer cannot be used:** use the zip of this version, **`exment_v7_1_7.zip`** (the 7.1 row of the "maintained versions" table on https://exment.net/download/). **Do not use `exment.zip`**: it is always the latest version and does not update a 7.1 site. **Do not unpack the zip over the present folder:** the zip has its own `.env`, and the settings of the database and `APP_KEY` of your site would be overwritten. In this order (the site shows a maintenance page meanwhile, not errors):
   1. In the present folder of Exment: `php artisan down --render="errors::503"`.
   2. Unpack the zip somewhere else (the folder in the zip is called `exment`: unpacked beside the present folder, it would overwrite it), and name the folder, for example, `exment_new`.
   3. In `exment_new`, delete `storage`, and copy from the present folder: `storage` as a whole (the plugins and the uploaded files are in it too), `.env`, `app/Exment` and `app/Admin` (if there are), and the files in `public` and `config` that you added or changed (none if you changed nothing). Give the files the same owner and permissions as in the present folder. A site that added packages with composer (SAML, LDAP, S3...) uses the steps for composer above, not the zip.
   4. Empty `exment_new/bootstrap/cache/*.php` (keep the folder).
   5. Rename the present folder to `exment_old`, and `exment_new` to the name of the present folder (`exment`).
   6. In the new folder: `php artisan exment:update` (on a production site, answer the question as in 2), `php artisan migrate:status` (nothing Pending), then `php artisan up`. If you go back to `exment_old`, run `php artisan up` there too.
   7. If you unpacked the zip as root, give all these folders (`storage`, `bootstrap/cache`, `.env`, and also `config`, `app`, `public`, `resources`) to the user of the web server; otherwise the site answers HTTP 500.
   The same steps are in the manual: "D. Replacing the files with the zip" in [Update](/update).
4. Check the version: log in as a system administrator → "System Setting" → "System version information" → "Current Version" shows 7.1.7.
   After the update the dashboard still says that a new version is available: that is not a failure.
5. Sites that come from 7.1.4 or 7.1.5: also check your data as in "Please check" of the release note of [v7.1.6](https://github.com/exceedone/exment/releases/tag/v7.1.6).

PHP 8.2 – 8.4, Laravel 12. No database migration from v7.1.2 or later (there are migrations from older versions).

#### After the update
- After the update, make a backup and check it: open the zip of the backup, and see that none of the `.sql` files at its top is 0 bytes and that the last line of `table_definition.sql` begins with `-- Dump completed`. On the versions before, a failed backup also counted as one of the backups to keep, so good ones may have been deleted. See /backup.
- A backup that was shown as a success until now may be shown as failed after the update (for example when the database user has no `LOCK TABLES` right). It failed before, too, but nothing was said. Correct the reason and make the backup again. The rights needed: /backup#backup-db-rights
- When a backup made by this version is restored into an empty database with an older version (up to 7.1.6), the views are missing and the list of workflow tasks shows an error. Restore it with the same version or a newer one (into the site in use, an older version can restore it, too).

#### Fixes
**Security and data**
- Public forms: the checks when a file or a picture is opened are stricter.
- Notifications: in mails in HTML and in the notices on the page, the values of the data are always shown as text.
- Files: on sites that use the setting to show files in the page (`EXMENT_FILE_DOWNLOAD_INLINE_EXTENSIONS`), only certain types are shown there (see "Changed behaviour").
- Only the system administrators chosen in the system settings can open the backup page (as in 7.3).
- File columns: the checks when a file is deleted are stricter. The files of a read-only column cannot be deleted on the page.
- Operation log: the secret values entered on the settings pages, and the secrets sent to get an API token, are always masked, whatever the list in `config/exment.php` says.
- Public forms: the way the value of a read-only column is handled is corrected (see "Changed behaviour").
- Rows of a child table: a column that the form shows as read-only keeps the stored value in rows that are already there.
- Copying a record with its file column: deleting or replacing the file of the copy could delete the file of the original too, and the other way round. New copies have files of their own.
- When a save does not end successfully, the file the record had before now stays.
- Deleting for good: when it failed on the way, the files could be gone while the record stayed. When it fails now, the record, its child records, attachments and files stay.
- Restore: when the database server does not allow the loading a restore needs (`local_infile`), the restore stops before anything is changed and says why. Before, it could stop on the way and leave tables empty.

**Other fixes**
- Pages with very many fields (a record with very many rows, the role group of a site with very many tables): when a form was cut on the way because PHP's `max_input_vars` (1,000 by default) was exceeded, it could be saved in part, with "saved" on the page, after the menu settings or the notification settings had been opened in the same tab: the last rows were missing, or rights of the last tables were removed. Such a form is no longer saved. The page says that it has expired; the message was not shown before (#3434).

If your site has such pages, please look at records with very many rows and at role groups: raise `max_input_vars` to 10000 or so, then correct and save them again.

- Backup: when the dump of the database (`mysqldump`) fails, the backup now fails and says why, and no backup file is kept. `exment:backup` ends with exit code 1. Before, it was shown as a success, and a file without the data was kept. A failed automatic backup is written to the log (#3489).
- Backup: from this version, the views of the database are not in the backup. Exment's own views are made again at a restore. If you have made views yourself, keep a copy of them separately: they are not there after a restore into an empty database. The database user no longer needs the `SHOW VIEW` right. Before, without this right the table definition was cut off while the backup was shown as a success (#3489).
- Restore: when a database file (`.sql`) in the backup is empty or found to be cut off, the restore now stops before anything is changed and names the file. Before, tables such as the users and the settings could be emptied without an error (#3491). A `table_definition.sql` that is cut off may not be noticed: before the restore, see that its last line begins with `-- Dump completed`. When the data file (`.tsv`) of a table made on the screen or of the users is cut off, this cannot be noticed. After the restore, please check the number of records of your main tables and of the users.
- Restore: a backup made without the `SHOW VIEW` right (its table definition is cut off at the view) no longer removes the workflow tables (#3491).
- If you run `exment:restore` automatically: when the views could not be made again (for example, the database user has no `CREATE VIEW` right) or a folder such as the attachments could not be restored, it now says "Restore finished with errors" and ends with exit code 1. Before, it ended with 0. The data of the database are back. Correct the cause and restore again (#3489).

#### Changed behaviour
- **Sites that show files in the page** (`EXMENT_FILE_DOWNLOAD_INLINE_EXTENSIONS`; empty at first, and then every file is downloaded): only pictures, PDF, text files, video and sound are shown in the page, each with one fixed type for its extension. SVG, HTML, XML and other extensions such as Word, Excel and zip are downloaded, also when they are in the setting. A file whose contents are found not to fit its name is downloaded too. Text files are shown as text.
- On sites that keep the files on the disk of the server, files are no longer kept by servers on the way (a CDN, for example).
- When a picture is missing in a public form, put the picture into this form again. The address of a picture of a public form that is pasted into a mail template or another site may also stop opening: replace it with the address of the picture you put into the form again.
- Your own plugins: to give HTML on purpose as a value of a mail in HTML, pass `new \Illuminate\Support\HtmlString($html)`. A plain string is shown as text, tags included.
- In the "Send email" window, a `'` in a value is seen as `&#039;` when the mail is in HTML. The mail that arrives is right.
- Values in the URL of a public form: for a read-only column, a value that is not among the choices, or that the page cannot show, is stored empty. So are "1,234" for a whole-number column and "foo,bar" (as one value) for a column with several choices.
- Rows of a child table: a value that your own JavaScript puts into a column set to "Read Only" is not saved in rows that are already there. If it should be saved, choose another kind than "Read Only" for the column in the form settings.
- When a plugin that runs at a deletion ends with an error, the error is shown. When the record was to be deleted for good, the record, its child records, attachments and files stay. With an ordinary deletion, the record may already be in the trash (as before; it can be taken back from there).
- Records copied with earlier versions share their files with the original. When the "Data Copy Setting" is deleted, deleting one of the two records for good, or replacing or deleting its file, may also make the file of the other impossible to open. Keep the setting.

#### Known issues
- **Deleting for good:** when a plugin that runs at a deletion passes over an error of the database, the page may say that the data was deleted although it stays, or only the record goes and its child records stay. The files stay. Only sites that made and use a plugin that passes over errors are affected.
  - After a deletion, look at the list. If the data is still there, delete it again. In your own plugins, do not pass over an error of the database: let it go on.
  - On SQL Server, what the same operation saves after the error may not be kept, either.
  - We plan to correct this in a later version.
- After pressing the trash button of a file (also when you choose "Cancel"), reload the page, then make your other changes and save. Without this the record may not be saved, or a change that somebody else made meanwhile may be overwritten without the usual notice.
- When two or more images are pasted at once into a rich text (editor) column, saving may be refused with "The pasted image is no longer available.". Paste the images one at a time: wait until the image is shown, then paste the next one. If saving still fails, paste one image and save, then edit again and paste the next one.
- A choice column that has the choice "0": when a record in which it is empty is opened on the edit page, the choice "0" looks chosen, and saving the record stores "0" (the same when a new record is made).
  - To avoid it: set "Displayed in radio button / check box format" in the settings of the column to YES (the field then stays empty). Without this setting, press the "×" at the right end of the field before you save, each time you edit. For the choices of new columns, use another value than 0.
- A choice column with choices that are the same as a number, such as `1` and `01`: the edit page marks both of them when one is chosen. In a column that takes one choice, saving the record can change the value into the other one (`1` into `01`, or `01` into `1`, by the order of the choices); in a column that takes several choices, both are saved.
  - To avoid it: in a column that takes one choice, set "Displayed in radio button / check box format" to YES (the value then stays). In a column that takes several choices this does not help: take out the choice you did not choose before you save, each time you edit. For the choices of new columns, do not use values that are the same as a number.
- A column changed from several choices to one ("Approval Multiple Select" set to NO; choice, reference, user columns and the like): the setting is saved without a warning. Lists, detail pages and the API still show the values, but the edit page shows the field empty, and saving the record empties it, also when it had only one value. An update of another column by the API keeps only the first value of reference and user columns (as in earlier versions).
  - To avoid it: do not set "Approval Multiple Select" to NO on a column that has data: make a new column and move the data there.
  - If you have already changed it: first set "Approval Multiple Select" back to YES. Records not edited since then are right again with this. For records whose values are gone, go back to the version before in the history of the record ("Restore This Revision"), after you have set the setting back (when the table keeps the history).
- A form with more fields than PHP's `max_input_vars` is not saved, and what was typed may be lost. Set `max_input_vars` to 10000 or so on sites with very large forms.

Full list: https://github.com/exceedone/exment/compare/v7.1.6...v7.1.7

## v7.1.6 (2026/12/22)
- <span class="red bold">If your site ran v7.1.4 or v7.1.5 with forms that have read-only columns, please check your data after the update ("Notes for the update" below).</span> The 7.1 line gets security fixes only; this release is an exception, because data could be lost.
- Take a backup first, then run in the folder of Exment (every 7.1.x, also sites installed from the official zip):

    ```
    php artisan down --render="errors::503"
    composer require --no-update "exceedone/exment:~7.1.6"
    composer update exceedone/exment exceedone/exment-admin-core
    php artisan exment:update
    php artisan migrate:status
    php artisan up
    ```

    - Without `-W`. Not a plain `composer update` (`"^7.1"` would go to 7.3, and a fixed version would not move).
    - On a production site (APP_ENV=production) `php artisan exment:update` asks "Are you sure you want to run this command?". **No is preselected**: press y, see that it shows "● Yes", then Enter. With Enter alone it says "Command cancelled." and the database isn't updated (run it again then).
    - Run `php artisan up` after `php artisan migrate:status` shows nothing Pending. `composer show exceedone/exment` shows the version.
    - With Composer 2.9.0 or 2.9.1, run `composer self-update` first. If `composer update` stops with "security advisories", see "B. By commands" in [Update](/update).
    - The fixes of Laravel and the other packages come with a `composer update` afterwards (it does not go to 7.3).
    - The update batch (ExmentUpdate…): on 7.1, use v1.4.1 or later (with v1.4.0 and older, the update of the database and the rest does not run to the end on 7.1); a site already updated with an older one runs `php artisan exment:update` once more. On Windows: `v1.4.2` or later.
    - There is no database migration from v7.1.2 or later (there are from older versions).
- Sites on 7.1.4 or older that still have `aacotroneo/laravel-saml2` in composer.json update with these lines (without `-W`):

    **If your site signs in with SAML, [contact us](https://exceedone.co.jp/contact-us/) before you update.** These lines take out the SAML packages, so signing in with SAML does not work after them. As of 2026/12/28, the new SAML packages cannot be installed with Composer 2.9 or later.

    ```
    php artisan down --render="errors::503"
    composer remove --no-update aacotroneo/laravel-saml2 onelogin/php-saml robrichards/xmlseclibs
    composer require --no-update "exceedone/exment:~7.1.6"
    composer update exceedone/exment exceedone/exment-admin-core
    php artisan exment:update
    php artisan migrate:status
    php artisan up
    ```

- On servers where commands of composer cannot be used, replace the files with **`exment_v7_1_6.zip`**. <span class="red bold">Do not unpack it over the present folder, nor next to it (its .env would replace yours).</span> Unpack it somewhere else, put the site into maintenance, copy the present `storage`, `.env`, `app/Exment`, `app/Admin` and the files of `public` and `config` you added or changed into it, swap the folders and run `php artisan exment:update`. See "D. Replacing the files with the zip" in [Update](/update). Sites with packages added with composer: use the composer steps. Not `exment.zip`, which is always the latest version and does not update a 7.1 site.
- Until you can update: make read-only calculated columns normal (not read-only) in the form ("display only" does not store the result of the calculation). Set file and image columns to "display only" (the form is then saved, and files are not lost in this way). Meanwhile, after changing a quantity or the like, click outside the field and save only after the amount or total on the page has changed (saving at once may keep the previous amount).
- Known: after pressing the trash button of a file (also when you choose "Cancel"), reload the page, then make your other changes and save (it will be corrected in the next version).
- Known: in a public form that uses values in its URL, a value the page cannot show (such as one that is not among the choices) given for a read-only column may be saved although it is not shown. It will be corrected in the next version.
- If you unpacked the zip as root, give all folders of the table (`storage`, `bootstrap/cache`, `.env`, and also `config`, `app`, `public`, `resources`) to the user of the web server (otherwise HTTP 500). After the update the dashboard still says that a new version is available: that is not a failure.
1. Notes for the update
    - <span class="red bold">Files that are gone</span>: when a record could not be saved and a file or image was replaced in the same save, the file before may have been deleted from the disk (also when files are kept on S3; the record still points to it). Put the file from a backup taken before back at the same path, and the link opens again ([#3369](https://github.com/exceedone/exment/pull/3369))
    - <span class="red bold">Calculated values that are wrong</span>: read-only calculated columns stayed empty on a new record and kept their old value on an edit. Empty ones: open the record and save it (the page still shows it empty). Old values: opening and saving is not enough; type another value in a column the formula reads, then the right one again, see the result change, and save (the same number again is not enough). If the formula reads a value of another table (such as a price), today's value is used: look at records that need the value of their time. Formulas with % or functions and sums over child rows: enter the source value again and save ([#3369](https://github.com/exceedone/exment/pull/3369))
    - <span class="red bold">Empty read-only columns</span>: records that were copied, and records from a public form with values in its URL ([#3369](https://github.com/exceedone/exment/pull/3369))
    - A script to find them (read only): `readonly_check.php` (in the Assets of the [release v7.1.6](https://github.com/exceedone/exment/releases/tag/v7.1.6), SHA-256 `b2c914b551d62df67489231b980d6f6f3d3461d141574d897def174657b78985`). Put it next to `artisan` and run it as the user of the site: `php readonly_check.php files|calc|empty YYYY-MM-DD` (the day the site was updated to v7.1.4 or v7.1.5). The result is CSV (it opens in Excel). `files` lists GONE (the row is there, the file is not), NO ROW (the row is gone too) and UNUSED (files without a record); it lists files missing for any reason, and does not look at the trash. `calc`, after the update, lists DIFFERENT, EMPTY and NOT CHECKED (do not change records whose formula reads another table without looking). `empty` is a hint only. It changes nothing in the database or on the disk
1. Fixes
    - Forms with a read-only file or image column: a record that has a file could not be saved (with a column of several files, also without a file; also new records and public forms). In that failed save, a file of an editable single-file or image column of the same form that was replaced was deleted from the disk. Read-only files themselves and the other values were not affected ([#3369](https://github.com/exceedone/exment/pull/3369))
    - Read-only calculated columns: they kept their old value on an edit and stayed empty on a new record, without an error. When the record is saved, the formula is now worked out again on the server if a value it reads was changed, if the column is empty, and for a new record; otherwise the stored value stays, also when a value in another table has changed since (as before 7.1.4). Formulas that only the page can work out (%, functions such as round()) and sums over child rows are saved as the page sends them ([#3369](https://github.com/exceedone/exment/pull/3369))
    - Copied records and values given in the URL of a public form: read-only columns were stored empty ([#3369](https://github.com/exceedone/exment/pull/3369))
    - Restore: the paths of the executables of the site (`EXMENT_MYSQL_BIN_DIR`, `EXMENT_COMPOSER_PATH`) are no longer overwritten by the values in the backup's `.env` ([#3001](https://github.com/exceedone/exment/pull/3001))

## v7.1.5 (2026/12/13)
- <span class="red bold">Security fixes only.</span> The 7.1 line gets security fixes only, until 2027-03-31. We recommend moving to 7.3 or 8.0.
- Follow "Notes for the update" below, then run `composer update` and `php artisan exment:update` (or replace a zip site). The database is not updated.
1. Security
    - SAML: following upstream security advisories, the SAML library is now `onelogin/php-saml` 4.6 and `robrichards/xmlseclibs` 4.0.2. `aacotroneo/laravel-saml2` is no longer used. The login settings show a warning, with the composer command, when older versions are installed. ([#2965](https://github.com/exceedone/exment/pull/2965))
    - SAML: a SAML response is checked before it is processed, and a user whose login fails sees a general message (the reason is logged and shown by the login test of the login settings). The response size limit is `EXMENT_SAML_RESPONSE_MAX_BYTES` (default 512 KB) ([#2965](https://github.com/exceedone/exment/pull/2965))
1. Notes for the update
    - <span class="red bold">Sites that use SAML, and every site made from exment-boilerplate (also without SAML), must change composer.json before `composer update`.</span> In the folder of Exment, run `composer remove --no-update aacotroneo/laravel-saml2` and `composer require -W onelogin/php-saml:^4.6 robrichards/xmlseclibs:^4.0.2`. While composer.json still asks for the old libraries, `composer update` does not install this version. On a site with `laravel/socialite` 5.31 or later, add `laravel/socialite:5.30.0` to the same command ([Update](/update?id=the-usual-update)).
        - Added on 2026/12/28: with Composer 2.9 or later, these commands now stop. Update with the steps of v7.1.7 instead.
    - If your IdP encrypts assertions with RSA-1.5, switch it to RSA-OAEP before the update (onelogin/php-saml 4.6 does not accept RSA-1.5 by default).
    - With Composer 2.9 or later, run `composer config audit.ignore PKSA-2q83-1815-s24b` once before `composer update` (an advisory of the PDF library stops it; Exment does not use the affected feature).

## v7.1.4 (2026/12/08)
- <span class="red bold">A security release.</span> The 7.1 line gets security fixes only, until 2027-03-31.
- How to update: run `composer update`, then `php artisan exment:update`.
1. Security
    - Sites that sign in with SAML: a fix in the processing of the sign-in.
    - Webhook destinations: a stricter check of the host.
    - Login: the lockout after failed logins lasts as configured.
    - Forms: read-only columns are kept on the server too.

## v7.1.3 (2026/11/23)
- <span class="red bold">This version contains a security fix. We strongly recommend updating now.</span> The 7.0 line is fixed in v7.0.6 and the 6.2 line in v6.2.19.
- How to update: run `composer update exceedone/exment`, then `php artisan exment:update`.
1. Vulnerability fixes
    - On an installed site, the web installer could be reached while the site could not reach its database ([GHSA-2gm6-xjf3-cqmm](https://github.com/exceedone/exment/security/advisories/GHSA-2gm6-xjf3-cqmm))
- Notes
    - Whether a site is installed is now decided from `EXMENT_INITIALIZE` in `.env` or the file `storage/app/.exment_installed`, which the site writes by itself. Nothing has to be done after updating.
    - While an installed site cannot reach its database, every page (the installer too) answers 503.
    - To run the web installer again on purpose, delete `storage/app/.exment_installed` and the `EXMENT_INITIALIZE` line in `.env`.

## v7.1.2 (2026/11/21)
- <span class="red bold">This version contains security fixes. We strongly recommend updating now.</span> The 7.0 line is fixed in v7.0.4 and the 6.2 line in v6.2.17.
- Requirements: admin panel library "exceedone/exment-admin-core" `^1.0.5` (installed by `composer update`)
- How to update: run `composer update exceedone/exment exceedone/exment-admin-core`, then `php artisan exment:update`, and press Ctrl+F5 (super reload) in the browser.
1. Vulnerability fixes
    - Two-factor authentication and the forced password change could be skipped on the web API routes ([GHSA-8pmx-4cm4-9gww](https://github.com/exceedone/exment/security/advisories/GHSA-8pmx-4cm4-9gww))
    - The second factor could be guessed without limit ([GHSA-w2jf-2q2w-mrq2](https://github.com/exceedone/exment/security/advisories/GHSA-w2jf-2q2w-mrq2))
    - A visitor of a public form could read whole records of the tables the form selects from ([GHSA-vxx2-94gw-6422](https://github.com/exceedone/exment/security/advisories/GHSA-vxx2-94gw-6422))
    - A user who may set one plugin could upload a plugin ([GHSA-9qw4-mj73-r2rm](https://github.com/exceedone/exment/security/advisories/GHSA-9qw4-mj73-r2rm))
    - Views and other table settings could be changed or deleted without their permission ([GHSA-qvhx-427q-cjw2](https://github.com/exceedone/exment/security/advisories/GHSA-qvhx-427q-cjw2))
    - A user who may set the members of role groups could import and delete role groups ([GHSA-v49m-8xmq-m4jc](https://github.com/exceedone/exment/security/advisories/GHSA-v49m-8xmq-m4jc))
    - Stored XSS in the notifications box of a dashboard ([GHSA-24h8-cx9v-4m6g](https://github.com/exceedone/exment/security/advisories/GHSA-24h8-cx9v-4m6g))
    - Two issues of exment-admin-core (fixed in exment-admin-core v1.0.5)
1. Security hardening
    - Permission checks on record actions: copy, file attachments, comments, plugin buttons, workflow users, deleting files.
    - The send-mail dialog fills only the template's words, and attaches only the record's files.
    - Escaping of the user info in the header and of selected records on public forms.
    - Limits on wrong passwords for oauth/token; the API key must belong to the client.
    - SSO login is refused when the provider says the e-mail address is not verified.
    - Webhooks are not sent to the server itself or internal addresses (private addresses can also be refused with `EXMENT_NOTIFY_WEBHOOK_DENY_PRIVATE=true`).
    - X-Frame-Options and X-Content-Type-Options on admin and login pages (`EXMENT_X_FRAME_OPTIONS`).
    - reCAPTCHA on public forms is checked on save too; table and column names are checked.
1. Improvements
    - JS libraries updated (jQuery UI, jQuery Validation, Chart.js, CodeMirror, jstree) ([#1848](https://github.com/exceedone/exment/pull/1848))
    - Studio app: attach photos and files, read QR and bar codes with the camera ([#1849](https://github.com/exceedone/exment/pull/1849), [#1851](https://github.com/exceedone/exment/pull/1851))
- Notes
    - Webhook URLs to the server itself or internal addresses (localhost, 169.254.x.x and so on) are refused from this version.
    - If your site is shown inside a frame of another site, set `EXMENT_X_FRAME_OPTIONS` in `.env`.

## v7.1.1 (2026/11/21)
- A bug fix only. We recommend updating if you installed v7.1.0 as a new site in Japanese.
1. Bug fixes
    - On a new install of v7.1.0 in Japanese, the menus under "Admin Setting" were wrong: "Login Setting" did not show in the side menu (with the API on, it opened the API setting page), and there was no "API Setting" menu ([#1833](https://github.com/exceedone/exment/pull/1833))
        - The update to v7.1.1 repairs these two menus. Sites updated from v7.0.x, and sites installed in English, were not affected and are not changed.

## v7.1.0 (2026/11/20)
- <span class="red bold">After the update, the screen design becomes "Modern".</span> To go back to the previous look, select "Classic" in "Screen design" of "Admin Setting" > "System Setting" and save. Details [here](/system_setting?id=screen-design)
- Requirements: PHP 8.2 or higher (`^8.2.0`), Laravel `^12.68.0`, admin panel library "exceedone/exment-admin-core" `^1.0.4`
- How to update: run `composer update`, then `php artisan exment:update`, and press Ctrl+F5 (super reload) in the browser. Details [here](/update)
1. Added Features
    - Screen design "Modern" (default) and "Classic" ([#1773](https://github.com/exceedone/exment/pull/1773)). Details [here](/system_setting?id=screen-design)
        - In "Modern", the color of the site skin is the accent color (buttons, links, the selected menu and so on) ([#1808](https://github.com/exceedone/exment/pull/1808))
        - The design can be fixed on the server with `EXMENT_UI_DESIGN` in `.env`. Details [here](/config?id=screen-design)
    - New Exment logo ([#1750](https://github.com/exceedone/exment/pull/1750), [#1751](https://github.com/exceedone/exment/pull/1751))
    - Excel-like keyboard mode on the data list ([#1776](https://github.com/exceedone/exment/pull/1776)). Details [here](/data_grid_tools?id=excel-like-editing)
    - Run a workflow action on the ticked records of the data list ([#1793](https://github.com/exceedone/exment/pull/1793)). Details [here](/data_grid_tools?id=run-workflow)
    - Comments are shown as Markdown, and attached images are shown in the body (editor column) and in comments ([#1814](https://github.com/exceedone/exment/pull/1814)). Details [here](/data_details?id=comment)
        - Comments written before the update are shown as before.
    - API to list, add and delete the comments of a data ([#1813](https://github.com/exceedone/exment/pull/1813)). Details in the [API reference](https://exment.net/reference/webapi.html)
    - A "← Back to the list" button on the right of the title of the data show and edit pages ([#1825](https://github.com/exceedone/exment/pull/1825)). Details [here](/data_details?id=back-to-the-list)
    - Table setting "Optimize list display" and form block setting "Optimize loading of child-table data" (both off by default) ([#1801](https://github.com/exceedone/exment/pull/1801), [#1817](https://github.com/exceedone/exment/pull/1817)). Details [here](/table?id=optimize-list-display) and [here](/form?id=optimize-loading-of-child-table-data)
    - Demo mode (`EXMENT_DEMO_MODE` in `.env`) ([#1777](https://github.com/exceedone/exment/pull/1777), [#1778](https://github.com/exceedone/exment/pull/1778)). Details [here](/config?id=demo-mode)
    - "All (with comments)" in the data export ([#1647](https://github.com/exceedone/exment/issues/1647)). Details [here](/data_import_export)
    - The maximum height of the items of each dashboard row ([#1473](https://github.com/exceedone/exment/issues/1473)). Details [here](/dashboard)
    - "Show the button also for data locked by workflow" in the data update setting ([#1623](https://github.com/exceedone/exment/issues/1623)). Details [here](/operation)
    - Attach the file of the data selected in a "Select (reference to other table)" column in notification templates ([#1717](https://github.com/exceedone/exment/issues/1717)). Details [here](/mail)
    - Connect to S3 with the IAM role when no access key is set ([#1553](https://github.com/exceedone/exment/issues/1553)). Details [here](/additional_file_saveplace)
    - Navigation to the setting items on the system setting (detail setting) page ([#1771](https://github.com/exceedone/exment/pull/1771))
    - The class "image-link" on the link of an "Image" column ([#1548](https://github.com/exceedone/exment/issues/1548))
1. Improvements
    - Menu places
        - "LINE Link" moves from the side menu to the user menu at the top right (shown only when a LINE official account is set) ([#1822](https://github.com/exceedone/exment/pull/1822)). Details [here](/line?id=linking)
        - "Safety Check" moves under "Admin Setting" ([#1805](https://github.com/exceedone/exment/pull/1805))
        - "Login Setting" and "API Setting" are added to the "Admin Setting" menu ([#1826](https://github.com/exceedone/exment/pull/1826))
        - The update moves a menu only when it is still at the top. A menu you moved yourself stays where it is.
    - The system performance log saves only slow screens and slow SQL, without the values in the SQL. Its menu is under "Admin Setting" ([#1787](https://github.com/exceedone/exment/pull/1787), [#1803](https://github.com/exceedone/exment/pull/1803)). Details [here](/system_setting?id=enable-system-performance-log)
    - A new site skin or screen design shows right after saving the system setting, without reloading (F5) ([#1823](https://github.com/exceedone/exment/pull/1823))
    - The footer of the admin pages is removed. Whether the side menu is folded is remembered
    - The lower part of the user menu at the top right is gray, so its buttons are easier to see ([#1824](https://github.com/exceedone/exment/pull/1824))
    - The dashboard news "News from Exment" is read from exment.net/api/posts.json ([#1783](https://github.com/exceedone/exment/pull/1783))
    - Cached definitions, organizations and so on are found by an index, for faster pages ([#1786](https://github.com/exceedone/exment/pull/1786), [#1801](https://github.com/exceedone/exment/pull/1801), [#1346](https://github.com/exceedone/exment/issues/1346))
        - With many organizations (e.g. 253 organizations in 3 levels, organization management on), the data list, show and edit pages, the user and organization lists and the dashboard are about 3–4 times faster (list 1.45 s → 0.46 s, edit 4.0 s → 0.76 s, in our test environment).
    - Better cache of the users and organizations a user can access ([#1801](https://github.com/exceedone/exment/pull/1801))
1. Bug fixes
    - The event "exment:form_loaded" did not run on public forms (exment-admin-core v1.0.4) ([#1815](https://github.com/exceedone/exment/pull/1815), [#1816](https://github.com/exceedone/exment/pull/1816))
    - The URL of a plugin public file whose plugin does not exist ended in a 500 error (now a 404) ([#1809](https://github.com/exceedone/exment/pull/1809), [#1811](https://github.com/exceedone/exment/pull/1811))
    - On a narrow screen with the side menu folded, the logo area at the top was empty ([#1824](https://github.com/exceedone/exment/pull/1824))
    - Saving a body with a Markdown image could end in a 500 error ([#1789](https://github.com/exceedone/exment/pull/1789), [#1791](https://github.com/exceedone/exment/pull/1791))
    - Mail was not sent by SMTP when the host was set on the system setting page ([#1748](https://github.com/exceedone/exment/issues/1748))
    - Changing a switch checkbox did not change the posted value ([#1716](https://github.com/exceedone/exment/issues/1716))
    - The system alert did not reach every user when users had the same mail address ([#1668](https://github.com/exceedone/exment/issues/1668))
    - The "to" table name of a data copy setting was not exported in templates ([#1689](https://github.com/exceedone/exment/issues/1689))
    - The minimum input width of the child table view also applied outside the child table ([#1698](https://github.com/exceedone/exment/issues/1698))
    - Event plugins whose triggers were a comma separated string did not run ([#1712](https://github.com/exceedone/exment/issues/1712))
    - The existing rows of a child table were not validated with their own data ([#1720](https://github.com/exceedone/exment/issues/1720))
    - The child table filter of the relation list used a wrong column ([#1733](https://github.com/exceedone/exment/issues/1733))
    - String values were not kept quoted in the paging subquery ([#1718](https://github.com/exceedone/exment/issues/1718))
    - The open select lists stayed on the screen after a modal was closed ([#1678](https://github.com/exceedone/exment/issues/1678))
1. Security
    - Record permissions are checked in the data API and the data update operations (the same fix as v7.0.1) ([#1782](https://github.com/exceedone/exment/pull/1782))

## v7.0.10 (2026/12/28)
<span class="red bold">Security fixes, and fixes for cases in which data could be lost. Also, a form that is too large for the server is no longer saved in part. On top of v7.0.9. The site stays on 7.0.</span>

**Support:** the 7.0 line gets security fixes only, until 2027-03-31. The fixes for cases in which data could be lost are an exception. We recommend moving to Exment 7.3.

**This version contains security fixes. Please update soon**, especially sites that use public forms or notification mails in HTML.

**The backup page and "Use Role Management"**
**This notice is for sites on which "Use Role Management" is off (or was off at some time).**

When "Use Role Management" is off, every user who logs in can do every operation: that is how the setting works (details: [Permissions](/permission) in the manual). In v7.0.9 and earlier the backup page had no check that limits it to system administrators either, so all of them may have been able to download backups. With the settings as they are at first, a backup holds the database, the plugins, the attached files, the log files and the settings files (the whole config folder, and `APP_KEY`, the lines that begin with `EXMENT_` and a few others of `.env`). Passwords and keys written directly in the files of the config folder are in it too.

From this version on, only the system administrators chosen in the system settings can open the backup page. **But on a site where "Use Role Management" is off, every user who logs in can change the system settings. To protect your data reliably, turn it on.** When nobody is chosen as system administrator, choose one in the system settings. The commands and the automatic backup at a set time are not changed in this version.

**What to do**
1. **When several people use the site, turn "Use Role Management" on. This is the most important step.** First choose a system administrator in the system settings, and decide the roles (permissions) and give them to the users. Without this, people may not be able to do their work after it is turned on, and nobody may be able to open the settings. A site that cannot update at once should do this first too.
2. Update to this version.
3. **Before you delete the operation log**, look whether somebody you do not expect took a backup. The "Operation log" page (how to open it: [Confirmation Method](/logs#confirmation-method) on the page "Log" of the manual) may still have lines whose path contains `backup/download`. Such a line is a hint who took a backup and when. **But when there is no such line, this does not prove that nobody took one:** on a site where "Use Role Management" is off every user can delete the operation log, and lines removed by the automatic deletion are missing too. If you are worried, do step 4.
4. If somebody may have taken one, renew the secrets saved on the pages of Exment (the password of the mail, the private key of SAML, the OAuth secrets, API keys, Webhook URLs and so on), the keys in the lines of `.env` that begin with `EXMENT_`, and the passwords and keys written directly in the files of the config folder. If you are worried, renew the password of the database too. The passwords of the users are stored in a form that cannot be read as it is; ask the users to change them if you are worried. When `APP_KEY` is changed, encrypted values may become unreadable: contact us before you change it.
5. Delete old backups you do not need.

**Secret values in the operation log**
The operation log of v7.0.9 and earlier kept these values as they are. System administrators, and people who can open the database or a backup, can see it (who could use the backup page: see "The backup page and "Use Role Management"" above). **On a site where "Use Role Management" is off, the menu entries for administrators are shown to every user who logs in. The operation log, too, can be seen by all of them.** People who are not logged in cannot see it. From this version on, the secrets are masked in new entries. Who can open the page does not change, so on a site where role management is off the old entries stay visible to all users until you delete them. We recommend turning "Use Role Management" on. The values are:
- also with the settings as they are at first: the Webhook URL of the notification settings
- only on sites that shortened `operation_log.mask_columns` or `operation_log.mask_columns_by_uri` in `config/exment.php`: the secrets taken out of the list (the mail password, the key of the CRUD API of a plugin, the private key of SAML, the secrets of OAuth and reCAPTCHA, the secrets sent to get an API token, and so on)

A site that came from 6.2 or earlier: see also "Secret values in the operation log" of [v6.2.24](https://github.com/exceedone/exment/releases/tag/v6.2.24).

**Please do this in this order.**
1. Update to this version first. If you change a secret before the update, the new one goes into the log again.
2. Renew the values above that you use. Get a new Webhook URL from the service that receives the notifications. When you change a key, change it at the same time in the systems that use it.
3. If you like, delete the old operation log: `php artisan exment:log-clear --force`. **It deletes all entries, those of today too.** Ask first when your company needs them, for an audit for example. A site on which "Use Role Management" was off should first do step 3 of "The backup page and "Use Role Management"" above.
4. The backups hold the same values. Check where they are kept and who can open them. If you collect the operation log in another place, by the API or by exports, delete those copies too, or move them to a place that only few people can open.
- The steps in full: [Secret values left in the operation log](/operation_log_secrets) in the manual

#### How to update

1. Take a backup (the database and the files: `storage`, and `.env`).
2. **Sites where commands of composer can be used** (every 7.0.x, also sites installed from the official zip): in the folder of Exment, run
   ```
   php artisan down --render="errors::503"
   composer require --no-update "exceedone/exment:~7.0.10"
   composer update exceedone/exment exceedone/exment-admin-core
   php artisan exment:update
   php artisan up
   ```
   - If a command stops, run `php artisan up` to end the maintenance page, then read the message. If `php artisan up` fails too, the packages are only partly installed: correct the cause, run `composer update exceedone/exment exceedone/exment-admin-core` again, and go on with the next lines.
   - On a production site (APP_ENV=production) it asks "Are you sure you want to run this command?". No is preselected: press `y`, see that it shows "● Yes", then Enter. With Enter alone it says "Command cancelled." and the database is not updated (run it again then). Without a terminal (cron, for example) it does not ask: it says "Command cancelled." and the database is not updated (the exit code is 0). In that case, run `php artisan migrate --force` right after it. Afterwards `php artisan migrate:status` must show no Pending.
   - The update batch (ExmentUpdate…): on 7.0, use v1.4.1 or later (line 2 of the file shows the version; for Linux, Xserver and Sakura: /update). With v1.4.0 and older, the update of the database and the rest does not run to the end on 7.0: a site updated with one of them runs `php artisan exment:update` once more. On Windows (ExmentUpdateWindows.bat), use only a file whose line 2 says v1.4.2 or later; replace an older file with the new one. After the batch, too, check the version as in the step below.
   - Do not add `-W`. Not a plain `composer update`: with `"exceedone/exment": "^7.0"` it would move the site to 7.3, and a fixed version (`v7.0.9`) would not move at all. Older sites need a newer `exceedone/exment-admin-core` too, so it is in the line.
   - With Composer 2.9.0 or 2.9.1, run `composer self-update` first.
   - Only Exment and its admin core go up; to take the fixes of Laravel and the other packages too, run `composer update` afterwards (composer.json now has `"~7.0.10"`, so it does not go to 7.3).
   - With Composer 2.9 or later that `composer update` may stop at a security advisory of tcpdf. If it does, run `composer config audit.ignore PKSA-2q83-1815-s24b` once and then run it again (numbers you have added yourself are replaced: write all of them in this one command). Even if it stops, the update of Exment itself is done.
   - At the end, check the version (`composer show exceedone/exment`).

   Sites on 7.0.7 or older that still have `aacotroneo/laravel-saml2` in composer.json: run this line before the `composer require` line above (it takes out the SAML packages).
   ```
   composer remove --no-update aacotroneo/laravel-saml2 onelogin/php-saml robrichards/xmlseclibs
   ```
   **If your site signs in with SAML, [contact us](https://exceedone.co.jp/contact-us/) before you update.** After this line, signing in with SAML does not work. As of 2026/12/28, the new SAML packages cannot be installed with Composer 2.9 or later, because of a security advisory. Composer suggests a setting that ignores the advisory; do not add it.
3. **Sites installed from the zip, on servers where commands of composer cannot be used:** use the zip of this version, **`exment_v7_0_10.zip`** (the 7.0 row of the "maintained versions" table on https://exment.net/download/). **Do not use `exment.zip`**: it is always the latest version and does not update a 7.0 site. **Do not unpack the zip over the present folder:** the zip has its own `.env`, and the settings of the database and `APP_KEY` of your site would be overwritten. In this order (the site shows a maintenance page meanwhile, not errors):
   1. In the present folder of Exment: `php artisan down --render="errors::503"`.
   2. Unpack the zip somewhere else (the folder in the zip is called `exment`: unpacked beside the present folder, it would overwrite it), and name the folder, for example, `exment_new`.
   3. In `exment_new`, delete `storage`, and copy from the present folder: `storage` as a whole (the plugins and the uploaded files are in it too), `.env`, `app/Exment` and `app/Admin` (if there are), and the files in `public` and `config` that you added or changed (none if you changed nothing). Give the files the same owner and permissions as in the present folder. A site that added packages with composer (SAML, LDAP, S3...) uses the steps for composer above, not the zip.
   4. Empty `exment_new/bootstrap/cache/*.php` (keep the folder).
   5. Rename the present folder to `exment_old`, and `exment_new` to the name of the present folder (`exment`).
   6. In the new folder: `php artisan exment:update` (on a production site, answer the question as in 2), `php artisan migrate:status` (nothing Pending), then `php artisan up`. If you go back to `exment_old`, run `php artisan up` there too.
   7. If you unpacked the zip as root, give all these folders (`storage`, `bootstrap/cache`, `.env`, and also `config`, `app`, `public`, `resources`) to the user of the web server; otherwise the site answers HTTP 500.
   The same steps are in the manual: "D. Replacing the files with the zip" in [Update](/update).
4. Check the version: log in as a system administrator → "System Setting" → "System version information" → "Current Version" shows 7.0.10.
   After the update the dashboard still says that a new version is available: that is not a failure.
5. Sites that come from 7.0.7 or 7.0.8: also check your data as in "Please check" of the release note of [v7.0.9](https://github.com/exceedone/exment/releases/tag/v7.0.9).

PHP 8.2 – 8.4, Laravel 12. No database migration from v7.0.4 or later (there are migrations from older versions).

#### After the update
- After the update, make a backup and check it: open the zip of the backup, and see that none of the `.sql` files at its top is 0 bytes and that the last line of `table_definition.sql` begins with `-- Dump completed`. On the versions before, a failed backup also counted as one of the backups to keep, so good ones may have been deleted. See /backup.
- A backup that was shown as a success until now may be shown as failed after the update (for example when the database user has no `LOCK TABLES` right). It failed before, too, but nothing was said. Correct the reason and make the backup again. The rights needed: /backup#backup-db-rights
- When a backup made by this version is restored into an empty database with an older version (up to 7.0.9), the views are missing and the list of workflow tasks shows an error. Restore it with the same version or a newer one (into the site in use, an older version can restore it, too).

#### Fixes
**Security and data**
- Public forms: the checks when a file or a picture is opened are stricter.
- Notifications: in mails in HTML and in the notices on the page, the values of the data are always shown as text.
- Files: on sites that use the setting to show files in the page (`EXMENT_FILE_DOWNLOAD_INLINE_EXTENSIONS`), only certain types are shown there (see "Changed behaviour").
- Only the system administrators chosen in the system settings can open the backup page (as in 7.3).
- File columns: the checks when a file is deleted are stricter. The files of a read-only column cannot be deleted on the page.
- Operation log: the secret values entered on the settings pages, and the secrets sent to get an API token, are always masked, whatever the list in `config/exment.php` says.
- Public forms: the way the value of a read-only column is handled is corrected (see "Changed behaviour").
- Rows of a child table: a column that the form shows as read-only keeps the stored value in rows that are already there.
- Copying a record with its file column: deleting or replacing the file of the copy could delete the file of the original too, and the other way round. New copies have files of their own.
- When a save does not end successfully, the file the record had before now stays.
- Deleting for good: when it failed on the way, the files could be gone while the record stayed. When it fails now, the record, its child records, attachments and files stay.
- Restore: when the database server does not allow the loading a restore needs (`local_infile`), the restore stops before anything is changed and says why. Before, it could stop on the way and leave tables empty.

**Other fixes**
- Pages with very many fields (a record with very many rows, the role group of a site with very many tables): when a form was cut on the way because PHP's `max_input_vars` (1,000 by default) was exceeded, it could be saved in part, with "saved" on the page, after the menu settings or the notification settings had been opened in the same tab: the last rows were missing, or rights of the last tables were removed. Such a form is no longer saved. The page says that it has expired; the message was not shown before (#3435).

If your site has such pages, please look at records with very many rows and at role groups: raise `max_input_vars` to 10000 or so, then correct and save them again.

- Backup: when the dump of the database (`mysqldump`) fails, the backup now fails and says why, and no backup file is kept. `exment:backup` ends with exit code 1. Before, it was shown as a success, and a file without the data was kept. A failed automatic backup is written to the log (#3490).
- Backup: from this version, the views of the database are not in the backup. Exment's own views are made again at a restore. If you have made views yourself, keep a copy of them separately: they are not there after a restore into an empty database. The database user no longer needs the `SHOW VIEW` right. Before, without this right the table definition was cut off while the backup was shown as a success (#3490).
- Restore: when a database file (`.sql`) in the backup is empty or found to be cut off, the restore now stops before anything is changed and names the file. Before, tables such as the users and the settings could be emptied without an error (#3493). A `table_definition.sql` that is cut off may not be noticed: before the restore, see that its last line begins with `-- Dump completed`. When the data file (`.tsv`) of a table made on the screen or of the users is cut off, this cannot be noticed. After the restore, please check the number of records of your main tables and of the users.
- Restore: a backup made without the `SHOW VIEW` right (its table definition is cut off at the view) no longer removes the workflow tables (#3493).
- If you run `exment:restore` automatically: when the views could not be made again (for example, the database user has no `CREATE VIEW` right) or a folder such as the attachments could not be restored, it now says "Restore finished with errors" and ends with exit code 1. Before, it ended with 0. The data of the database are back. Correct the cause and restore again (#3490).

#### Changed behaviour
- **Sites that show files in the page** (`EXMENT_FILE_DOWNLOAD_INLINE_EXTENSIONS`; empty at first, and then every file is downloaded): only pictures, PDF, text files, video and sound are shown in the page, each with one fixed type for its extension. SVG, HTML, XML and other extensions such as Word, Excel and zip are downloaded, also when they are in the setting. A file whose contents are found not to fit its name is downloaded too. Text files are shown as text.
- On sites that keep the files on the disk of the server, files are no longer kept by servers on the way (a CDN, for example).
- When a picture is missing in a public form, put the picture into this form again. The address of a picture of a public form that is pasted into a mail template or another site may also stop opening: replace it with the address of the picture you put into the form again.
- Your own plugins: to give HTML on purpose as a value of a mail in HTML, pass `new \Illuminate\Support\HtmlString($html)`. A plain string is shown as text, tags included.
- In the "Send email" window, a `'` in a value is seen as `&#039;` when the mail is in HTML. The mail that arrives is right.
- Values in the URL of a public form: for a read-only column, a value that is not among the choices, or that the page cannot show, is stored empty. So are "1,234" for a whole-number column and "foo,bar" (as one value) for a column with several choices.
- Rows of a child table: a value that your own JavaScript puts into a column set to "Read Only" is not saved in rows that are already there. If it should be saved, choose another kind than "Read Only" for the column in the form settings.
- When a plugin that runs at a deletion ends with an error, the error is shown. When the record was to be deleted for good, the record, its child records, attachments and files stay. With an ordinary deletion, the record may already be in the trash (as before; it can be taken back from there).
- Records copied with earlier versions share their files with the original. When the "Data Copy Setting" is deleted, deleting one of the two records for good, or replacing or deleting its file, may also make the file of the other impossible to open. Keep the setting.

#### Known issues
- **Deleting for good:** when a plugin that runs at a deletion passes over an error of the database, the page may say that the data was deleted although it stays, or only the record goes and its child records stay. The files stay. Only sites that made and use a plugin that passes over errors are affected.
  - After a deletion, look at the list. If the data is still there, delete it again. In your own plugins, do not pass over an error of the database: let it go on.
  - On SQL Server, what the same operation saves after the error may not be kept, either.
  - We plan to correct this in a later version.
- After pressing the trash button of a file (also when you choose "Cancel"), reload the page, then make your other changes and save. Without this the record may not be saved, or a change that somebody else made meanwhile may be overwritten without the usual notice.
- When two or more images are pasted at once into a rich text (editor) column, saving may be refused with "The pasted image is no longer available.". Paste the images one at a time: wait until the image is shown, then paste the next one. If saving still fails, paste one image and save, then edit again and paste the next one.
- A choice column that has the choice "0": when a record in which it is empty is opened on the edit page, the choice "0" looks chosen, and saving the record stores "0" (the same when a new record is made).
  - To avoid it: set "Displayed in radio button / check box format" in the settings of the column to YES (the field then stays empty). Without this setting, press the "×" at the right end of the field before you save, each time you edit. For the choices of new columns, use another value than 0.
- A choice column with choices that are the same as a number, such as `1` and `01`: the edit page marks both of them when one is chosen. In a column that takes one choice, saving the record can change the value into the other one (`1` into `01`, or `01` into `1`, by the order of the choices); in a column that takes several choices, both are saved.
  - To avoid it: in a column that takes one choice, set "Displayed in radio button / check box format" to YES (the value then stays). In a column that takes several choices this does not help: take out the choice you did not choose before you save, each time you edit. For the choices of new columns, do not use values that are the same as a number.
- A column changed from several choices to one ("Approval Multiple Select" set to NO; choice, reference, user columns and the like): the setting is saved without a warning. Lists, detail pages and the API still show the values, but the edit page shows the field empty, and saving the record empties it, also when it had only one value. An update of another column by the API keeps only the first value of reference and user columns (as in earlier versions).
  - To avoid it: do not set "Approval Multiple Select" to NO on a column that has data: make a new column and move the data there.
  - If you have already changed it: first set "Approval Multiple Select" back to YES. Records not edited since then are right again with this. For records whose values are gone, go back to the version before in the history of the record ("Restore This Revision"), after you have set the setting back (when the table keeps the history).
- A form with more fields than PHP's `max_input_vars` is not saved, and what was typed may be lost. Set `max_input_vars` to 10000 or so on sites with very large forms.

Full list: https://github.com/exceedone/exment/compare/v7.0.9...v7.0.10

## v7.0.9 (2026/12/22)
- <span class="red bold">If your site ran v7.0.7 or v7.0.8 with forms that have read-only columns, please check your data after the update ("Notes for the update" below).</span> The 7.0 line gets security fixes only; this release is an exception, because data could be lost.
- Take a backup first, then run in the folder of Exment (every 7.0.x, also sites installed from the official zip):

    ```
    php artisan down --render="errors::503"
    composer require --no-update "exceedone/exment:~7.0.9"
    composer update exceedone/exment exceedone/exment-admin-core
    php artisan exment:update
    php artisan migrate:status
    php artisan up
    ```

    - Without `-W`. Not a plain `composer update` (`"^7.0"` would go to 7.3, and a fixed version would not move).
    - On a production site (APP_ENV=production) `php artisan exment:update` asks "Are you sure you want to run this command?". **No is preselected**: press y, see that it shows "● Yes", then Enter. With Enter alone it says "Command cancelled." and the database isn't updated (run it again then).
    - Run `php artisan up` after `php artisan migrate:status` shows nothing Pending. `composer show exceedone/exment` shows the version.
    - With Composer 2.9.0 or 2.9.1, run `composer self-update` first. If `composer update` stops with "security advisories", see "B. By commands" in [Update](/update).
    - The fixes of Laravel and the other packages come with a `composer update` afterwards (it does not go to 7.3).
    - The update batch (ExmentUpdate…): on 7.0, use v1.4.1 or later (with v1.4.0 and older, the update of the database and the rest does not run to the end on 7.0); a site already updated with an older one runs `php artisan exment:update` once more. On Windows: `v1.4.2` or later.
    - There is no database migration from v7.0.4 or later (there are from older versions).
- Sites on 7.0.7 or older that still have `aacotroneo/laravel-saml2` in composer.json update with these lines (without `-W`):

    **If your site signs in with SAML, [contact us](https://exceedone.co.jp/contact-us/) before you update.** These lines take out the SAML packages, so signing in with SAML does not work after them. As of 2026/12/28, the new SAML packages cannot be installed with Composer 2.9 or later.

    ```
    php artisan down --render="errors::503"
    composer remove --no-update aacotroneo/laravel-saml2 onelogin/php-saml robrichards/xmlseclibs
    composer require --no-update "exceedone/exment:~7.0.9"
    composer update exceedone/exment exceedone/exment-admin-core
    php artisan exment:update
    php artisan migrate:status
    php artisan up
    ```

- On servers where commands of composer cannot be used, replace the files with **`exment_v7_0_9.zip`**. <span class="red bold">Do not unpack it over the present folder, nor next to it (its .env would replace yours).</span> Unpack it somewhere else, put the site into maintenance, copy the present `storage`, `.env`, `app/Exment`, `app/Admin` and the files of `public` and `config` you added or changed into it, swap the folders and run `php artisan exment:update`. See "D. Replacing the files with the zip" in [Update](/update). Sites with packages added with composer: use the composer steps. Not `exment.zip`, which is always the latest version and does not update a 7.0 site.
- Until you can update: make read-only calculated columns normal (not read-only) in the form ("display only" does not store the result of the calculation). Set file and image columns to "display only" (the form is then saved, and files are not lost in this way). Meanwhile, after changing a quantity or the like, click outside the field and save only after the amount or total on the page has changed (saving at once may keep the previous amount).
- Known: after pressing the trash button of a file (also when you choose "Cancel"), reload the page, then make your other changes and save (it will be corrected in the next version).
- Known: in a public form that uses values in its URL, a value the page cannot show (such as one that is not among the choices) given for a read-only column may be saved although it is not shown. It will be corrected in the next version.
- If you unpacked the zip as root, give all folders of the table (`storage`, `bootstrap/cache`, `.env`, and also `config`, `app`, `public`, `resources`) to the user of the web server (otherwise HTTP 500). After the update the dashboard still says that a new version is available: that is not a failure.
1. Notes for the update
    - <span class="red bold">Files that are gone</span>: when a record could not be saved and a file or image was replaced in the same save, the file before may have been deleted from the disk (also when files are kept on S3; the record still points to it). Put the file from a backup taken before back at the same path, and the link opens again ([#3368](https://github.com/exceedone/exment/pull/3368))
    - <span class="red bold">Calculated values that are wrong</span>: read-only calculated columns stayed empty on a new record and kept their old value on an edit. Empty ones: open the record and save it (the page still shows it empty). Old values: opening and saving is not enough; type another value in a column the formula reads, then the right one again, see the result change, and save (the same number again is not enough). If the formula reads a value of another table (such as a price), today's value is used: look at records that need the value of their time. Formulas with % or functions and sums over child rows: enter the source value again and save ([#3368](https://github.com/exceedone/exment/pull/3368))
    - <span class="red bold">Empty read-only columns</span>: records that were copied, and records from a public form with values in its URL ([#3368](https://github.com/exceedone/exment/pull/3368))
    - A script to find them (read only): `readonly_check.php` (in the Assets of the [release v7.0.9](https://github.com/exceedone/exment/releases/tag/v7.0.9), SHA-256 `b2c914b551d62df67489231b980d6f6f3d3461d141574d897def174657b78985`). Put it next to `artisan` and run it as the user of the site: `php readonly_check.php files|calc|empty YYYY-MM-DD` (the day the site was updated to v7.0.7 or v7.0.8). The result is CSV (it opens in Excel). `files` lists GONE (the row is there, the file is not), NO ROW (the row is gone too) and UNUSED (files without a record); it lists files missing for any reason, and does not look at the trash. `calc`, after the update, lists DIFFERENT, EMPTY and NOT CHECKED (do not change records whose formula reads another table without looking). `empty` is a hint only. It changes nothing in the database or on the disk
1. Fixes
    - Forms with a read-only file or image column: a record that has a file could not be saved (with a column of several files, also without a file; also new records and public forms). In that failed save, a file of an editable single-file or image column of the same form that was replaced was deleted from the disk. Read-only files themselves and the other values were not affected ([#3368](https://github.com/exceedone/exment/pull/3368))
    - Read-only calculated columns: they kept their old value on an edit and stayed empty on a new record, without an error. When the record is saved, the formula is now worked out again on the server if a value it reads was changed, if the column is empty, and for a new record; otherwise the stored value stays, also when a value in another table has changed since (as before 7.0.7). Formulas that only the page can work out (%, functions such as round()) and sums over child rows are saved as the page sends them ([#3368](https://github.com/exceedone/exment/pull/3368))
    - Copied records and values given in the URL of a public form: read-only columns were stored empty ([#3368](https://github.com/exceedone/exment/pull/3368))
    - Restore: the paths of the executables of the site (`EXMENT_MYSQL_BIN_DIR`, `EXMENT_COMPOSER_PATH`) are no longer overwritten by the values in the backup's `.env` ([#3000](https://github.com/exceedone/exment/pull/3000))

## v7.0.8 (2026/12/13)
- <span class="red bold">Security fixes only.</span> The 7.0 line gets security fixes only, until 2027-03-31. We recommend moving to 7.3 or 8.0.
- Follow "Notes for the update" below, then run `composer update` and `php artisan exment:update` (or replace a zip site). The database is not updated.
1. Security
    - SAML: following upstream security advisories, the SAML library is now `onelogin/php-saml` 4.6 and `robrichards/xmlseclibs` 4.0.2. `aacotroneo/laravel-saml2` is no longer used. The login settings show a warning, with the composer command, when older versions are installed. ([#2966](https://github.com/exceedone/exment/pull/2966))
    - SAML: a SAML response is checked before it is processed, and a user whose login fails sees a general message (the reason is logged and shown by the login test of the login settings). The response size limit is `EXMENT_SAML_RESPONSE_MAX_BYTES` (default 512 KB) ([#2966](https://github.com/exceedone/exment/pull/2966))
1. Notes for the update
    - <span class="red bold">Sites that use SAML, and every site made from exment-boilerplate (also without SAML), must change composer.json before `composer update`.</span> In the folder of Exment, run `composer remove --no-update aacotroneo/laravel-saml2` and `composer require -W onelogin/php-saml:^4.6 robrichards/xmlseclibs:^4.0.2`. While composer.json still asks for the old libraries, `composer update` does not install this version. On a site with `laravel/socialite` 5.31 or later, add `laravel/socialite:5.30.0` to the same command ([Update](/update?id=the-usual-update)).
        - Added on 2026/12/28: with Composer 2.9 or later, these commands now stop. Update with the steps of v7.0.10 instead.
    - If your IdP encrypts assertions with RSA-1.5, switch it to RSA-OAEP before the update (onelogin/php-saml 4.6 does not accept RSA-1.5 by default).
    - With Composer 2.9 or later, run `composer config audit.ignore PKSA-2q83-1815-s24b` once before `composer update` (an advisory of the PDF library stops it; Exment does not use the affected feature).

## v7.0.7 (2026/12/08)
- <span class="red bold">A security release.</span> The 7.0 line gets security fixes only, until 2027-03-31.
- How to update: run `composer update`, then `php artisan exment:update`.
1. Security
    - Sites that sign in with SAML: a fix in the processing of the sign-in.
    - Webhook destinations: a stricter check of the host.
    - Login: the lockout after failed logins lasts as configured.
    - Forms: read-only columns are kept on the server too.

## v7.0.6 (2026/11/23)
- <span class="red bold">This version contains a security fix. We strongly recommend updating now.</span> The same issue as in v7.1.3 is fixed.
- How to update: run `composer update exceedone/exment`, then `php artisan exment:update`.
1. Vulnerability fixes
    - On an installed site, the web installer could be reached while the site could not reach its database ([GHSA-2gm6-xjf3-cqmm](https://github.com/exceedone/exment/security/advisories/GHSA-2gm6-xjf3-cqmm))
- Notes
    - Whether a site is installed is now decided from `EXMENT_INITIALIZE` in `.env` or the file `storage/app/.exment_installed`, which the site writes by itself. Nothing has to be done after updating.
    - To run the web installer again on purpose, delete `storage/app/.exment_installed` and the `EXMENT_INITIALIZE` line in `.env`.

## v7.0.5 (2026/11/22)
- Small fixes after the security release v7.0.4.
- How to update: run `composer update exceedone/exment`, then `php artisan exment:update`, and press Ctrl+F5 (super reload) in the browser.
1. Improvements
    - The notify lists mark a webhook that is not sent since v7.0.4 (the server itself or link-local addresses). The mark and the log say how to allow the host (`EXMENT_NOTIFY_WEBHOOK_ALLOW_HOSTS` in `.env`).
1. Bug fixes
    - Windows: the password zip of mail attachments is made with the 7-Zip command as before v7.0.4 (a path with `%` or `!` could fail), and the password is checked to be only letters and digits.

## v7.0.4 (2026/11/21)
- <span class="red bold">This version contains security fixes. We strongly recommend updating now.</span> The same issues as in v7.1.2 are fixed.
- Requirements: admin panel library "exceedone/exment-admin-core" `^1.0.5` (installed by `composer update`)
- How to update: run `composer update exceedone/exment exceedone/exment-admin-core`, then `php artisan exment:update`, and press Ctrl+F5 (super reload) in the browser.
1. Vulnerability fixes
    - Two-factor authentication and the forced password change could be skipped on the web API routes ([GHSA-8pmx-4cm4-9gww](https://github.com/exceedone/exment/security/advisories/GHSA-8pmx-4cm4-9gww))
    - The second factor could be guessed without limit ([GHSA-w2jf-2q2w-mrq2](https://github.com/exceedone/exment/security/advisories/GHSA-w2jf-2q2w-mrq2))
    - A visitor of a public form could read whole records of the tables the form selects from ([GHSA-vxx2-94gw-6422](https://github.com/exceedone/exment/security/advisories/GHSA-vxx2-94gw-6422))
    - A user who may set one plugin could upload a plugin ([GHSA-9qw4-mj73-r2rm](https://github.com/exceedone/exment/security/advisories/GHSA-9qw4-mj73-r2rm))
    - Views and other table settings could be changed or deleted without their permission ([GHSA-qvhx-427q-cjw2](https://github.com/exceedone/exment/security/advisories/GHSA-qvhx-427q-cjw2))
    - A user who may set the members of role groups could import and delete role groups ([GHSA-v49m-8xmq-m4jc](https://github.com/exceedone/exment/security/advisories/GHSA-v49m-8xmq-m4jc))
    - Stored XSS in the notifications box of a dashboard ([GHSA-24h8-cx9v-4m6g](https://github.com/exceedone/exment/security/advisories/GHSA-24h8-cx9v-4m6g))
    - Two issues of exment-admin-core (fixed in exment-admin-core v1.0.5)
1. Security hardening
    - Permission checks on record actions: copy, file attachments, comments, plugin buttons, workflow users, deleting files.
    - The send-mail dialog fills only the template's words, and attaches only the record's files.
    - Escaping of the user info in the header and of selected records on public forms.
    - Limits on wrong passwords for oauth/token; the API key must belong to the client.
    - SSO login is refused when the provider says the e-mail address is not verified.
    - Webhooks are not sent to the server itself or internal addresses (private addresses can also be refused with `EXMENT_NOTIFY_WEBHOOK_DENY_PRIVATE=true`).
    - X-Frame-Options and X-Content-Type-Options on admin and login pages (`EXMENT_X_FRAME_OPTIONS`).
    - reCAPTCHA on public forms is checked on save too; table and column names are checked.
- Notes
    - Webhook URLs to the server itself or internal addresses (localhost, 169.254.x.x and so on) are refused from this version. To post to a chat server on the same server, list its host name in `EXMENT_NOTIFY_WEBHOOK_ALLOW_HOSTS` in `.env` (comma separated).
    - If your site is shown inside a frame of another site, set `EXMENT_X_FRAME_OPTIONS` in `.env` (an empty value turns the header off). Public forms are not changed.

## v7.0.3 (2026/11/19)
- This version contains bug fixes only. We recommend updating if you use v7.0.2 or lower.
1. Bug fixes
    - After updating to v7.0.1 or later, an empty menu "System Performance Log" showed up at the top of the menu, even when the log was not used ([#1802](https://github.com/exceedone/exment/pull/1802))
        - The update to v7.0.3 removes that menu when the log is off, has no records and the menu is still at the top (the table is kept).
        - Where the log is used, the menu is moved under "Admin Setting".
        - When you turn the log on in the system setting, the table and the menu (under "Admin Setting") are made.
    - On a new install (such as the easy install zip), turning the system performance log on saved nothing ([#1802](https://github.com/exceedone/exment/pull/1802))

## v7.0.2 (2026/11/18)
- This version contains bug fixes only. We recommend updating if you use v7.0.1 or lower.
- The admin panel library "exceedone/exment-admin-core" is updated to v1.0.2.
1. Bug fixes
    - Readonly select fields could be changed in a form ([exment-admin-core#2](https://github.com/exceedone/exment-admin-core/pull/2))
    - A tap could not select a checkbox or radio button on a touch screen such as a Surface tablet ([#1563](https://github.com/exceedone/exment/issues/1563))

## v7.0.1 (2026/11/17)
- This version contains vulnerability fixes only. We recommend updating if you use v7.0.0.
1. Vulnerability fixes
    - Improper access control: a comment or a document of a record the user cannot access could be read, updated or deleted through the data API ([GHSA-3gg5-vgv3-924j](https://github.com/exceedone/exment/security/advisories/GHSA-3gg5-vgv3-924j))
    - Improper authorization: a data update operation (button / bulk) could be run on data the user cannot edit ([GHSA-9583-2rq4-5mv4](https://github.com/exceedone/exment/security/advisories/GHSA-9583-2rq4-5mv4))
    - "Remember me" kept working after the password was changed ([#1734](https://github.com/exceedone/exment/issues/1734))
    - Updated phpoffice/phpspreadsheet to ^1.29.9 for CVE-2025-22131 ([#1564](https://github.com/exceedone/exment/issues/1564))

## v7.0.0 (2026/10/27)

- <span class="red bold">Updating from v6.X.X or lower to v7.0.0 or higher requires a manual update. Please check the contents of [here](/update/v7_0_0) before updating. </span>

1. General
    - Changed the framework used from Laravel10 to Laravel12
    - Changed the supported PHP versions to PHP8.2 or higher (`^8.2.0`)
    - Changed the admin panel library from "exceedone/laravel-admin" to "exceedone/exment-admin-core"
        - <span class="red bold">The namespace has been changed from "Encore\Admin" to "ExmentAdminCore\Admin".</span> Plugins, "config/admin.php", "app/Admin" and the source code you customized yourself need to be corrected. For details, please see [here](/update/v7_0_0)
        - "exceedone/exment-admin-core" is installed automatically as a dependency of Exment, so it does not need to be added to composer.json. For details, please see [here](/update/v7_0_0)
1. Added Features
    - Kanban view. Details [here](/view_kanban)
    - Gantt chart view. Details [here](/view_gantt)
    - Flow designer for workflows. Details [here](/workflow_design)
    - Cell style presets (display settings of the cells in the data list and the kanban). Details [here](/cell_style_preset)
    - Data list tools (switching displayed columns, freezing columns, grouping, inline editing, quick preview, bulk operations, etc.). Details [here](/data_grid_tools)
1. Improvements
    - The mask targets of the values recorded in the operation log can now be changed in the config file. Details [here](/logs)
    - The score threshold can now be set for Google reCAPTCHA v3 of public forms. Details [here](/config?id=score-threshold-of-google-recaptcha-v3)
    - Added "Step3. Notify setting" to the workflow settings, which now consist of Steps 1 to 4. Details [here](/workflow_setting?id=step3-notify-setting)
1. Specification changes
    - <span class="red bold">Changed the Google reCAPTCHA library from "arcanedev/no-captcha" to "google/recaptcha". If you use reCAPTCHA in public forms, you need to run "composer require google/recaptcha".</span> Details [here](/update/v7_0_0)
    - The API rate limit (throttle) is now applied on Laravel 12 as well
    - Passwords hashed with a hashing cost different from the current setting are now re-hashed automatically at login. Details [here](/update/v7_0_0)
    - Changed "Reload" on the data list to "Auto refresh" (off / 30 seconds / 1 minute / 5 minutes). Details [here](/data_grid_tools?id=auto-refresh)
    - Changed the location of the admin library assets (CSS, JavaScript, etc.) from "public/vendor/laravel-admin" to "public/vendor/open-admin". Details [here](/update/v7_0_0)

## v6.2.24 (2026/12/28)
<span class="red bold">Security fixes, and fixes for cases in which data could be lost. Also, a form that is too large for the server is no longer saved in part. On top of v6.2.23. The site stays on 6.2.</span>

**Support:** the 6.2 line gets security fixes only, until 2027-03-31. The fixes for cases in which data could be lost are an exception. We recommend moving to Exment 7.3.

**This version contains security fixes. We recommend that every site updates soon.** **Sites that have used 6.2.23 or earlier have more to do than the update.** Please read "Secret values in the operation log" just below. Sites that use public forms or notification mails in HTML should update especially soon.

**The backup page and "Use Role Management"**
**This notice is for sites on which "Use Role Management" is off (or was off at some time).**

When "Use Role Management" is off, every user who logs in can do every operation: that is how the setting works (details: [Permissions](/permission) in the manual). In v6.2.23 and earlier all of them could use the backup page too, and download backups. With the settings as they are at first, a backup holds the database, the plugins, the attached files, the log files and the settings files (the whole config folder, and `APP_KEY`, the lines that begin with `EXMENT_` and a few others of `.env`). Passwords and keys written directly in the files of the config folder are in it too.

From this version on, only the system administrators chosen in the system settings can open the backup page. **But on a site where "Use Role Management" is off, every user who logs in can change the system settings. To protect your data reliably, turn it on.** When nobody is chosen as system administrator, choose one in the system settings. The commands and the automatic backup at a set time are not changed in this version.

**What to do**
1. **When several people use the site, turn "Use Role Management" on. This is the most important step.** First choose a system administrator in the system settings, and decide the roles (permissions) and give them to the users. Without this, people may not be able to do their work after it is turned on, and nobody may be able to open the settings. A site that cannot update at once should do this first too.
2. Update to this version.
3. **Before you delete the operation log**, look whether somebody you do not expect took a backup. The "Operation log" page (how to open it: [Confirmation Method](/logs#confirmation-method) on the page "Log" of the manual) may still have lines whose path contains `backup/download`. Such a line is a hint who took a backup and when. **But when there is no such line, this does not prove that nobody took one:** on a site where "Use Role Management" is off every user can delete the operation log, and lines removed by the automatic deletion are missing too. If you are worried, do step 4.
4. If somebody may have taken one, renew the secrets saved on the pages of Exment (the password of the mail, the private key of SAML, the OAuth secrets, API keys, Webhook URLs and so on), the keys in the lines of `.env` that begin with `EXMENT_`, and the passwords and keys written directly in the files of the config folder. If you are worried, renew the password of the database too. The passwords of the users are stored in a form that cannot be read as it is; ask the users to change them if you are worried. When `APP_KEY` is changed, encrypted values may become unreadable: contact us before you change it.
5. Delete old backups you do not need.

**Secret values in the operation log: for every site that has used 6.2.23 or earlier**
v6.2.23 and earlier (also versions before 6.2) kept secret values in the "Operation log" that should have been masked.

**Is your site concerned?**
If you use, or have used, 6.2.23 or earlier and any one of these is true, please do the steps under "What to do".
- (a) A secret has ever been saved on a settings page (the mail password, the private key of SAML, the secrets of OAuth and reCAPTCHA, passwords and keys of the database or the API of a plugin, the secret of the API settings, the Webhook URL of the notifications)
- (b) A user has a password with a double quote (") in it
- (c) The API is used

**Sites on 6.1 or earlier**: there is no corrected version. Please update to 6.2.24 or 7.3. Before the update, check the requirements (the version of PHP and so on).
**Sites that came from 6.2 or earlier to 7.x**: the entries from before the update are still there. Update to the latest version of your 7.x line.

**Who could see them**
- System administrators of Exment (on the "Operation log" page)
- People who can open the database or a backup file (who could use the backup page: see "The backup page and "Use Role Management"" above)
- **On a site where "Use Role Management" is off, the menu entries for administrators are shown to every user who logs in. The operation log, too, can be seen by all of them.** From this version on, the secrets are masked in new entries. Who can open the page does not change, so on a site where role management is off the old entries stay visible to all users until you delete them. We recommend turning "Use Role Management" on.

People who are not logged in cannot see them.

**What was kept**
- **Secrets saved on the settings pages** ((a) above)
- **On sites that use the API**: the secret (client_secret) and the API key that other systems send each time they get a token
- **A part of the password of people whose password has a double quote (") in it**. It was kept when they logged in or changed the password. Passwords without a double quote were not kept.

**What to do, in this order**
1. **Update to 6.2.24.** Until the update, a renewed secret is kept in the log again. That is why the update comes first.
2. **Renew those of the secrets above that you use**, so that nobody who has seen the old entries can use them.
    - When you change a secret or a key of the API, change it at the same time in the systems that connect to Exment. Otherwise they can no longer connect.
    - When you change the key of SAML, change the registration at the sign-in service (Entra ID, for example) together with it. Until both fit, nobody may be able to log in, so agree on a time.
3. **Ask the people whose password has a double quote (") in it to change it**. If they use the same password for another service, they should change it there too. Nobody needs to tell the administrator the password.
4. **Delete the old operation log.** After the update, run `php artisan exment:log-clear --force` on the server once. **It deletes all entries, those of today too.** If your company needs them, for an audit for example, ask first. A site on which "Use Role Management" was off should first do step 3 of "The backup page and "Use Role Management"" above.
5. **Look through your backups.** Earlier backups hold the same entries. Delete those you do not need, and keep the others where only few people can open them. If you collect the operation log in another place, by the API or by exports, delete those copies too, or move them to such a place.

**When you cannot update at once**
- Keep only the system administrators you need.
- Choose and delete old entries on the "Operation log" page (a site on which "Use Role Management" was off should first do step 3 of "The backup page and "Use Role Management"" above).
- New entries are kept until the update. After the update, do steps 2 to 5 again.

The steps in full: [Secret values left in the operation log](/operation_log_secrets) in the manual

#### How to update

1. Take a backup (the database and the files: `storage`, and `.env`).
2. **Update with composer:** in the folder of Exment, run these commands. They work from every 6.2 version, for sites installed with composer and for sites installed from the zip:
   ```
   composer require --no-update "exceedone/exment:~6.2.24"
   composer update exceedone/exment exceedone/laravel-admin
   php artisan exment:update
   ```
   Sites that still have the old SAML package (`aacotroneo/laravel-saml2` in composer.json) run this line before the `composer require` line above (it takes out the SAML packages).
   ```
   composer remove --no-update aacotroneo/laravel-saml2 onelogin/php-saml robrichards/xmlseclibs
   ```
   **If your site signs in with SAML, [contact us](https://exceedone.co.jp/contact-us/) before you update.** After this line, signing in with SAML does not work. As of 2026/12/28, the new SAML packages cannot be installed with Composer 2.9 or later, because of a security advisory. Composer suggests a setting that ignores the advisory; do not add it.
   On a production site (APP_ENV=production) it asks "Are you sure you want to run this command?". No is preselected: press `y`, see that it shows "● Yes", then Enter. With Enter alone it says "Command cancelled." and the database is not updated (run it again then). Without a terminal (cron, for example) it does not ask: it says "Command cancelled." and the database is not updated (the exit code is 0). In that case, run `php artisan migrate --force` right after it. Afterwards `php artisan migrate:status` must show no Pending.

   Do not add `-W`. Only Exment and the packages named are updated, not Laravel. The usual `composer update` may stop with newer versions of Composer (security advisories; every version of Laravel 10 is concerned), and on a site installed from the zip it keeps the version it has. A stopped update changes nothing: the site stays on its version. Composer 2.9.0 and 2.9.1 stop here: run `composer self-update` first. At the end Composer lists the known advisories of those packages; the update itself is done.

   The update batch (ExmentUpdate…): on 6.2, use v1.4.1 or later (line 2 of the file shows the version; for Linux, Xserver and Sakura: /update). With v1.4.0 and older, the update of the database and the rest does not run to the end on 6.2: a site updated with one of them runs `php artisan exment:update` once more. On Windows (ExmentUpdateWindows.bat), use only a file whose line 2 says v1.4.2 or later; replace an older file with the new one. After the batch, too, check the version as in the step below.
3. **Or with the zip** (sites installed from the zip): use the zip of this version, **`exment_v6_2_24.zip`** (the 6.2 row of the "maintained versions" table on https://exment.net/download/).
   - **Do not use `exment.zip`**: it is always the latest version and does not update a 6.2 site.
   - **Do not unpack the zip over the present folder, nor next to it:** the zip has its own `.env`, and the settings of the database and `APP_KEY` of your site would be overwritten; the folder in the zip is called `exment`, so unpacking it next to the present `exment` folder overwrites it too.
   - In this order: put the site into maintenance (`php artisan down --render="errors::503"`), unpack the zip in another folder (such as `/tmp`), delete the `storage` of the unpacked folder, copy into it from the present folder `storage` (the whole folder), `.env`, `app/Exment` and `app/Admin` (if they are there), and the files in `public` and `config` you added or changed, and delete `bootstrap/cache/*.php` in the unpacked folder. **Only when everything has been copied,** rename the present folder (for example to `exment_old`) and move the unpacked folder to the old name. Then, in the new folder, run `php artisan exment:update`, `php artisan migrate:status` (nothing Pending) and `php artisan up`.
   - If you go back to the old folder, run `php artisan up` there too.
   - Sites that added packages with composer (SAML, LDAP, S3) use step 2 instead of the zip.
   - Keep the old folder until you have checked the site. The same steps are in the manual: "D. Replacing the files with the zip" in [Update](/update).
4. Check the version: log in as a system administrator → "System Setting" → "System version information" → "Current Version" shows 6.2.24.
5. Sites that come from 6.2.21 or 6.2.22: also check your data as in "Please check" of the release note of [v6.2.23](https://github.com/exceedone/exment/releases/tag/v6.2.23).

PHP 8.2. No database migration from v6.2.14 or later (there are migrations from older versions).

#### After the update
- Sites that update from 6.2.19 or older: make a backup and check it: open the zip of the backup, and see that none of the `.sql` files at its top is 0 bytes and that the last line of `table_definition.sql` begins with `-- Dump completed`. See /backup.
- Sites that have restored a backup with 6.2.23 or older: if your data had emoji or characters such as 𠮷, look for "????" in the data. The new version does not bring back data that has already become "????". If you still have the zip of that backup, restore it again with 6.2.24: the data of the custom tables comes back rightly from backups made by an earlier version too. In the other tables (the settings and so on) these characters may have been lost when the backup was made. A restore replaces the data of today with the data of the backup, so export what was entered since then first.

#### Fixes
**Security and data**
- Public forms: the checks when a file or a picture is opened are stricter.
- Notifications: in mails in HTML and in the notices on the page, the values of the data are always shown as text.
- Files: on sites that use the setting to show files in the page (`EXMENT_FILE_DOWNLOAD_INLINE_EXTENSIONS`), only certain types are shown there (see "Changed behaviour").
- Only the system administrators chosen in the system settings can open the backup page (as in 7.3).
- File columns: the checks when a file is deleted are stricter. The files of a read-only column cannot be deleted on the page.
- Operation log: the secret values entered on the settings pages, and the secrets sent to get an API token, are masked. A password is masked as a whole, whatever characters it has.
- Public forms: the way the value of a read-only column is handled is corrected (see "Changed behaviour").
- Rows of a child table: a column that the form shows as read-only keeps the stored value in rows that are already there.
- Copying a record with its file column: deleting or replacing the file of the copy could delete the file of the original too, and the other way round. New copies have files of their own.
- When a save does not end successfully, the file the record had before now stays.
- Deleting for good: when it failed on the way, the files could be gone while the record stayed. When it fails now, the record, its child records, attachments and files stay.
- Restore: when the database server does not allow the loading a restore needs (`local_infile`), the restore stops before anything is changed and says why. Before, it could stop on the way and leave tables empty.

**Other fixes**
- Pages with very many fields (a record with very many rows, the role group of a site with very many tables): when a form was cut on the way because PHP's `max_input_vars` (1,000 by default) was exceeded, it could be saved in part, with "saved" on the page, after the menu settings or the notification settings had been opened in the same tab: the last rows were missing, or rights of the last tables were removed. Such a form is no longer saved. The page says that it has expired; the message was not shown before (#3436).

If your site has such pages, please look at records with very many rows and at role groups: raise `max_input_vars` to 10000 or so, then correct and save them again.

- Restore: when a database file (`.sql`) in the backup is empty or found to be cut off, the restore now stops before anything is changed and names the file. Before, tables such as the users and the settings could be emptied without an error (#3492). A `table_definition.sql` that is cut off may not be noticed: before the restore, see that its last line begins with `-- Dump completed`. When the data file (`.tsv`) of a table made on the screen or of the users is cut off, this cannot be noticed. After the restore, please check the number of records of your main tables and of the users.
- Restore: the data of the custom tables with emoji or characters such as 𠮷 is restored as it was. Before, on MariaDB these characters could become "????" without an error, and on MySQL 8 the restore stopped with the error 1300 and the custom tables were left empty. The data of the custom tables in the backup itself was right (#3512).

#### Changed behaviour
- **Sites that show files in the page** (`EXMENT_FILE_DOWNLOAD_INLINE_EXTENSIONS`; empty at first, and then every file is downloaded): only pictures, PDF, text files, video and sound are shown in the page, each with one fixed type for its extension. SVG, HTML, XML and other extensions such as Word, Excel and zip are downloaded, also when they are in the setting. A file whose contents are found not to fit its name is downloaded too. Text files are shown as text.
- When a picture is missing in a public form, put the picture into this form again. The address of a picture of a public form that is pasted into a mail template or another site may also stop opening: replace it with the address of the picture you put into the form again.
- Your own plugins: to give HTML on purpose as a value of a mail in HTML, pass `new \Illuminate\Support\HtmlString($html)`. A plain string is shown as text, tags included.
- In the "Send email" window, a `'` in a value is seen as `&#039;` when the mail is in HTML. The mail that arrives is right.
- Values in the URL of a public form: for a read-only column, a value that is not among the choices, or that the page cannot show, is stored empty. So are "1,234" for a whole-number column and "foo,bar" (as one value) for a column with several choices.
- Rows of a child table: a value that your own JavaScript puts into a column set to "Read Only" is not saved in rows that are already there. If it should be saved, choose another kind than "Read Only" for the column in the form settings.
- When a plugin that runs at a deletion ends with an error, the error is shown. When the record was to be deleted for good, the record, its child records, attachments and files stay. With an ordinary deletion, the record may already be in the trash (as before; it can be taken back from there).
- Records copied with earlier versions share their files with the original. When the "Data Copy Setting" is deleted, deleting one of the two records for good, or replacing or deleting its file, may also make the file of the other impossible to open. Keep the setting.

#### Known issues
- **Deleting for good:** when a plugin that runs at a deletion passes over an error of the database, the page may say that the data was deleted although it stays, or only the record goes and its child records stay. The files stay. Only sites that made and use a plugin that passes over errors are affected.
  - After a deletion, look at the list. If the data is still there, delete it again. In your own plugins, do not pass over an error of the database: let it go on.
  - On SQL Server, what the same operation saves after the error may not be kept, either.
  - We plan to correct this in a later version.
- After pressing the trash button of a file (also when you choose "Cancel"), reload the page, then make your other changes and save. Without this the record may not be saved, or a change that somebody else made meanwhile may be overwritten without the usual notice.
- A choice column that has the choice "0": when a record in which it is empty is opened on the edit page, the choice "0" looks chosen, and saving the record stores "0" (the same when a new record is made).
  - To avoid it: set "Displayed in radio button / check box format" in the settings of the column to YES (the field then stays empty). Without this setting, press the "×" at the right end of the field before you save, each time you edit. For the choices of new columns, use another value than 0.
- A choice column with choices that are the same as a number, such as `1` and `01`: the edit page marks both of them when one is chosen. In a column that takes one choice, saving the record can change the value into the other one (`1` into `01`, or `01` into `1`, by the order of the choices); in a column that takes several choices, both are saved.
  - To avoid it: in a column that takes one choice, set "Displayed in radio button / check box format" to YES (the value then stays). In a column that takes several choices this does not help: take out the choice you did not choose before you save, each time you edit. For the choices of new columns, do not use values that are the same as a number.
- A column changed from several choices to one ("Approval Multiple Select" set to NO; choice, reference, user columns and the like): the setting is saved without a warning. Lists, detail pages and the API still show the values, but the edit page shows the field empty, and saving the record empties it, also when it had only one value. An update of another column by the API keeps only the first value of reference and user columns (as in earlier versions).
  - To avoid it: do not set "Approval Multiple Select" to NO on a column that has data: make a new column and move the data there.
  - If you have already changed it: first set "Approval Multiple Select" back to YES. Records not edited since then are right again with this. For records whose values are gone, go back to the version before in the history of the record ("Restore This Revision"), after you have set the setting back (when the table keeps the history).
- A form with more fields than PHP's `max_input_vars` is not saved, and what was typed may be lost. Set `max_input_vars` to 10000 or so on sites with very large forms.

Full list: https://github.com/exceedone/exment/compare/v6.2.23...v6.2.24

## v6.2.23 (2026/12/22)
- <span class="red bold">If your site ran v6.2.21 or v6.2.22 with forms that have read-only columns, please check your data after the update ("Notes for the update" below).</span> The 6.2 line gets security fixes only; this release is an exception, because data could be lost.
- <span class="red bold">Take a backup first, then update every 6.2 site with these three lines in the folder of Exment.</span>

    ```
    composer require --no-update "exceedone/exment:~6.2.23"
    composer update exceedone/exment exceedone/laravel-admin
    php artisan exment:update
    ```

    - Without `-W`. A plain `composer update` may stop because of security advisories (newer versions of Composer), or not move a site whose version is fixed (the official zip).
    - <span class="red bold">On a production site (APP_ENV=production) `php artisan exment:update` asks "Are you sure you want to run this command?".</span> **No is preselected**: press y, see that it shows "● Yes", then Enter. With Enter alone it says "Command cancelled." and the database isn't updated (run it again then).
    - Finally run `php artisan migrate:status`: when nothing is Pending, the update is complete.
    - With Composer 2.9.0 or 2.9.1, run `composer self-update` first.
    - On 6.2, 7.0 and 7.1, use the update batch (ExmentUpdate...) v1.4.1 or later (older ones do not finish the update of the database). If you have used an older one, run `php artisan exment:update` once more. On Windows: `v1.4.2` or later.
    - There is no database migration from v6.2.14 or later (there are from older versions). `php artisan exment:update` may add one menu item (the system performance log).
- Sites that still have `aacotroneo/laravel-saml2` update with these four lines (without `-W`):

    **If your site signs in with SAML, [contact us](https://exceedone.co.jp/contact-us/) before you update.** These lines take out the SAML packages, so signing in with SAML does not work after them. As of 2026/12/28, the new SAML packages cannot be installed with Composer 2.9 or later.

    ```
    composer remove --no-update aacotroneo/laravel-saml2 onelogin/php-saml robrichards/xmlseclibs
    composer require --no-update "exceedone/exment:~6.2.23"
    composer update exceedone/exment exceedone/laravel-admin
    php artisan exment:update
    ```

- Sites installed from the zip replace the files with **`exment_v6_2_23.zip`** (not `exment.zip`, which is always the latest version, 7.3 at present, and does not update a 6.2 site). <span class="red bold">Do not unpack it over the present folder, nor next to it (its .env would replace yours).</span> Unpack it somewhere else, put the site into maintenance, copy the present `storage`, `.env`, `app/Exment`, `app/Admin` and the files of `public` and `config` you added or changed into it, swap the folders and run `php artisan exment:update`. Keep the old folder. See "D. Replacing the files with the zip" in [Update](/update). Sites with packages added with composer: use the composer steps.
- Until you can update: make read-only calculated columns normal (not read-only) in the form ("display only" does not store the result of the calculation). Set file and image columns to "display only" (the form is then saved, and files are not lost in this way). Meanwhile, after changing a quantity or the like, click outside the field and save only after the amount or total on the page has changed (saving at once may keep the previous amount).
- Known: after pressing the trash button of a file (also when you choose "Cancel"), reload the page, then make your other changes and save (it will be corrected in the next version).
1. Notes for the update
    - <span class="red bold">Files that are gone</span>: when a record could not be saved and a file or image was replaced in the same save, the file before may have been deleted from the disk (also when files are kept on S3; the record still points to it). Put the file from a backup taken before back at the same path, and the link opens again ([#3364](https://github.com/exceedone/exment/pull/3364))
    - <span class="red bold">Calculated values that are wrong</span>: read-only calculated columns stayed empty on a new record and kept their old value on an edit. Empty ones: open the record and save it (the page still shows it empty). Old values: opening and saving is not enough; type another value in a column the formula reads, then the right one again, see the result change, and save (the same number again is not enough). If the formula reads a value of another table (such as a price), today's value is used: look at records that need the value of their time. Formulas with % or functions and sums over child rows: enter the source value again and save ([#3364](https://github.com/exceedone/exment/pull/3364))
    - <span class="red bold">Empty read-only columns</span>: records that were copied, and records from a public form with values in its URL ([#3364](https://github.com/exceedone/exment/pull/3364))
    - A script to find them (read only): `readonly_check.php` (in the Assets of the [release v6.2.23](https://github.com/exceedone/exment/releases/tag/v6.2.23), SHA-256 `b2c914b551d62df67489231b980d6f6f3d3461d141574d897def174657b78985`). Put it next to `artisan` and run it as the user of the site: `php readonly_check.php files|calc|empty YYYY-MM-DD` (the day the site was updated to v6.2.21 or v6.2.22). The result is CSV (it opens in Excel). `files` lists GONE (the row is there, the file is not), NO ROW (the row is gone too) and UNUSED (files without a record); it lists files missing for any reason, and does not look at the trash. `calc`, after the update, lists DIFFERENT, EMPTY and NOT CHECKED (do not change records whose formula reads another table without looking). `empty` is a hint only. It changes nothing in the database or on the disk
1. Fixes
    - Forms with a read-only file or image column: a record that has a file could not be saved (with a column of several files, also without a file; also new records and public forms). In that failed save, a file of an editable single-file or image column of the same form that was replaced was deleted from the disk. Read-only files themselves and the other values were not affected ([#3364](https://github.com/exceedone/exment/pull/3364))
    - Read-only calculated columns: they kept their old value on an edit and stayed empty on a new record, without an error. When the record is saved, the formula is now worked out again on the server if a value it reads was changed, if the column is empty, and for a new record; otherwise the stored value stays, also when a value in another table has changed since (as before 6.2.21). Formulas that only the page can work out (%, functions such as round()) and sums over child rows are saved as the page sends them ([#3364](https://github.com/exceedone/exment/pull/3364))
    - Copied records and values given in the URL of a public form: read-only columns were stored empty ([#3364](https://github.com/exceedone/exment/pull/3364))
    - Restore: the paths of the executables of the site (`EXMENT_MYSQL_BIN_DIR`, `EXMENT_COMPOSER_PATH`) are no longer overwritten by the values in the backup's `.env` ([#2999](https://github.com/exceedone/exment/pull/2999))

## v6.2.22 (2026/12/13)
- <span class="red bold">Security fixes only.</span> The 6.2 line gets security fixes only, until 2027-03-31. We recommend moving to 7.3 or 8.0.
- Follow "Notes for the update" below, then run `composer update` and `php artisan exment:update` (or replace a zip site). The database is not updated.
1. Security
    - SAML: following upstream security advisories, the SAML library is now `onelogin/php-saml` 4.6 and `robrichards/xmlseclibs` 4.0.2. `aacotroneo/laravel-saml2` is no longer used. The login settings show a warning, with the composer command, when older versions are installed. ([#2967](https://github.com/exceedone/exment/pull/2967))
    - SAML: a SAML response is checked before it is processed, and a user whose login fails sees a general message (the reason is logged and shown by the login test of the login settings). The response size limit is `EXMENT_SAML_RESPONSE_MAX_BYTES` (default 512 KB) ([#2967](https://github.com/exceedone/exment/pull/2967))
    - SFTP storage: it now uses `league/flysystem-sftp-v3` (phpseclib 3), as Exment 7 does, so a site with SAML and SFTP can update ([#2967](https://github.com/exceedone/exment/pull/2967))
1. Notes for the update
    - <span class="red bold">Sites that use SAML, and every site made from exment-boilerplate (also without SAML), must change composer.json before `composer update`.</span> In the folder of Exment, run `composer remove --no-update aacotroneo/laravel-saml2` and `composer require -W onelogin/php-saml:^4.6 robrichards/xmlseclibs:^4.0.2`. While composer.json still asks for the old libraries, `composer update` does not install this version. On a site with `laravel/socialite` 5.31 or later, add `laravel/socialite:5.30.0` to the same command ([Update](/update?id=the-usual-update)).
        - Added on 2026/12/28: with Composer 2.9 or later, these commands now stop. Update with the steps of v6.2.24 instead.
    - If your IdP encrypts assertions with RSA-1.5, switch it to RSA-OAEP before the update (onelogin/php-saml 4.6 does not accept RSA-1.5 by default).
    - With Composer 2.9 or later, run `composer config audit.ignore PKSA-2q83-1815-s24b` once before `composer update` (an advisory of the PDF library stops it; Exment does not use the affected feature).
    - <span class="red bold">Sites that use the SFTP storage: before `composer update`, run `composer remove --no-update league/flysystem-sftp` and `composer require -W league/flysystem-sftp-v3:~3.0`.</span> Without it, the SFTP storage does not work after this update.

## v6.2.21 (2026/12/08)
- <span class="red bold">A security release.</span> Run `php artisan exment:update` after `composer update` (replace the files when you installed by zip).
1. Security
    - Sites that sign in with SAML: a fix in the processing of the sign-in.
    - Webhook destinations: a stricter check of the host.
    - Login: the lockout after failed logins lasts as configured.
    - Forms: read-only columns are kept on the server too.
    - Laravel's vulnerability (CVE-2026-142612, [GHSA-8h64-cpq2-9h2g](https://github.com/advisories/GHSA-8h64-cpq2-9h2g)): a crafted JSON request body could keep the CPU of the server busy for a long time. Laravel 10, which v6 uses, is past its end of life and gets no fix. Exment now adds up the lengths of the keys of the input (with their nested prefixes) before anything else reads them, and refuses a request with more than 20 MB of keys with 413 (`LimitInputKeyBytes`). Ordinary pages, the API and file uploads are not affected. A request of 4 MB that used 2.5 seconds of CPU is now refused in 6 ms ([#2521](https://github.com/exceedone/exment/pull/2521)).
    - Run `composer update` as well (the latest Laravel 10.48). <span class="red bold">v6 gets security fixes only, until 2027-03-31.</span> We recommend updating to v7.
1. Fixes
    - Backup: only the tables are backed up, not the views (a view whose definer was gone stopped the backup); a view that cannot be read is reported and the backup goes on; a restore makes Exment's views again.

## v6.2.20 (2026/12/02)
- A maintenance release for the 6.2 line. If you take backups with 6.2, we recommend updating and taking a new backup.
1. Improvements
    - Backup: the backup checks that the database dump finished. If `mysqldump` fails, writes nothing, or stops before the end, the backup fails and no zip is kept (before, such a backup could be saved as a success and fail later at restore).
    - Each backup writes its own log (`storage/logs/backup-<date>.log`: versions, times, the dump's exit code and error output, the number of tables and rows, sizes, and the result; passwords and data values are not written). The newest 30 logs are kept.
    - When a backup fails, the screen and the command show where the log is. The backup screen lists the logs, and system administrators can download them.
1. Bug fixes
    - Database names and credentials are passed to `mysqldump` safely, so passwords with spaces or quotes work.
- SQL Server sites are not affected (they do not use `mysqldump`).

## v6.2.19 (2026/11/23)
- <span class="red bold">This version contains a security fix. We strongly recommend updating now.</span> The same issue as in v7.1.3 is fixed.
- How to update: run `composer update exceedone/exment`, then `php artisan exment:update`.
1. Vulnerability fixes
    - On an installed site, the web installer could be reached while the site could not reach its database ([GHSA-2gm6-xjf3-cqmm](https://github.com/exceedone/exment/security/advisories/GHSA-2gm6-xjf3-cqmm))
- Notes
    - Whether a site is installed is now decided from `EXMENT_INITIALIZE` in `.env` or the file `storage/app/.exment_installed`, which the site writes by itself. Nothing has to be done after updating.
    - To run the web installer again on purpose, delete `storage/app/.exment_installed` and the `EXMENT_INITIALIZE` line in `.env`.

## v6.2.18 (2026/11/22)
- Small fixes after the security release v6.2.17.
- How to update: run `composer update exceedone/exment`, then `php artisan exment:update`, and press Ctrl+F5 (super reload) in the browser.
1. Improvements
    - The notify lists mark a webhook that is not sent since v6.2.17 (the server itself or link-local addresses). The mark and the log say how to allow the host (`EXMENT_NOTIFY_WEBHOOK_ALLOW_HOSTS` in `.env`).
1. Bug fixes
    - Windows: the password zip of mail attachments is made with the 7-Zip command as before v6.2.17 (a path with `%` or `!` could fail), and the password is checked to be only letters and digits.

## v6.2.17 (2026/11/21)
- <span class="red bold">This version contains security fixes. We strongly recommend updating now.</span> The same issues as in v7.1.2 are fixed.
- Requirements: admin panel library "exceedone/laravel-admin" `^4.2.3` (installed by `composer update`)
- How to update: run `composer update exceedone/exment exceedone/laravel-admin`, then `php artisan exment:update`, and press Ctrl+F5 (super reload) in the browser.
1. Vulnerability fixes
    - Two-factor authentication and the forced password change could be skipped on the web API routes ([GHSA-8pmx-4cm4-9gww](https://github.com/exceedone/exment/security/advisories/GHSA-8pmx-4cm4-9gww))
    - The second factor could be guessed without limit ([GHSA-w2jf-2q2w-mrq2](https://github.com/exceedone/exment/security/advisories/GHSA-w2jf-2q2w-mrq2))
    - A visitor of a public form could read whole records of the tables the form selects from ([GHSA-vxx2-94gw-6422](https://github.com/exceedone/exment/security/advisories/GHSA-vxx2-94gw-6422))
    - A user who may set one plugin could upload a plugin ([GHSA-9qw4-mj73-r2rm](https://github.com/exceedone/exment/security/advisories/GHSA-9qw4-mj73-r2rm))
    - Views and other table settings could be changed or deleted without their permission ([GHSA-qvhx-427q-cjw2](https://github.com/exceedone/exment/security/advisories/GHSA-qvhx-427q-cjw2))
    - A user who may set the members of role groups could import and delete role groups ([GHSA-v49m-8xmq-m4jc](https://github.com/exceedone/exment/security/advisories/GHSA-v49m-8xmq-m4jc))
    - Stored XSS in the notifications box of a dashboard ([GHSA-24h8-cx9v-4m6g](https://github.com/exceedone/exment/security/advisories/GHSA-24h8-cx9v-4m6g))
    - Two issues of laravel-admin (fixed in laravel-admin v4.2.3)
1. Security hardening
    - Permission checks on record actions: copy, file attachments, comments, plugin buttons, workflow users, deleting files.
    - The send-mail dialog fills only the template's words, and attaches only the record's files.
    - Escaping of the user info in the header and of selected records on public forms.
    - Limits on wrong passwords for oauth/token; the API key must belong to the client.
    - SSO login is refused when the provider says the e-mail address is not verified.
    - Webhooks are not sent to the server itself or internal addresses (private addresses can also be refused with `EXMENT_NOTIFY_WEBHOOK_DENY_PRIVATE=true`).
    - X-Frame-Options and X-Content-Type-Options on admin and login pages (`EXMENT_X_FRAME_OPTIONS`).
    - reCAPTCHA on public forms is checked on save too; table and column names are checked.
- Notes
    - Webhook URLs to the server itself or internal addresses (localhost, 169.254.x.x and so on) are refused from this version. To post to a chat server on the same server, list its host name in `EXMENT_NOTIFY_WEBHOOK_ALLOW_HOSTS` in `.env` (comma separated).
    - If your site is shown inside a frame of another site, set `EXMENT_X_FRAME_OPTIONS` in `.env` (an empty value turns the header off). Public forms are not changed.

## v6.2.16 (2026/11/17)
- This version contains vulnerability fixes. We recommend updating if you use v6.2.15 or lower.
1. Vulnerability fixes
    - Improper access control: a comment or a document of a record the user cannot access could be read, updated or deleted through the data API ([GHSA-3gg5-vgv3-924j](https://github.com/exceedone/exment/security/advisories/GHSA-3gg5-vgv3-924j))
    - Improper authorization: a data update operation (button / bulk) could be run on data the user cannot edit ([GHSA-9583-2rq4-5mv4](https://github.com/exceedone/exment/security/advisories/GHSA-9583-2rq4-5mv4))
    - The password entered on a failed login or password reset was kept in the session and printed in the page ([#1735](https://github.com/exceedone/exment/issues/1735))
    - "Remember me" kept working after the password was changed ([#1734](https://github.com/exceedone/exment/issues/1734))
1. Bug fixes
    - The open select2 list stayed on the screen when a modal was closed ([#1678](https://github.com/exceedone/exment/issues/1678))

## v6.2.15 (2026/10/09)
1. Vulnerability fixes
    - JVN#05318392 (Parent ID): Cross-site scripting vulnerability
    - JVN#47030116: Improper authentication vulnerability
    - JVN#98252843: Directory traversal vulnerability
    - JVN#58391472: Cross-site scripting vulnerability
    - JVN#17048635: Directory traversal vulnerability
    - JVN#92835104: Cross-site scripting vulnerability
    - JVN#32787855: SQL injection vulnerability
    - JVN#20312919: Improper access restriction vulnerability
1. Bug fixes
    - Display issue regarding data display conditions when creating a custom view

## v6.2.14 (2026/09/30)
1. Bug fixes
    - Fixed an issue with the "Unprocessed Items List" feature (introduced in v6.2.13).　Details [here](https://exment.net/docs/#/workflow_task)

## v6.2.13 (2026/09/11)
1. Added Feature
    - Improved workflow list (displays workflows requiring action)

## v6.2.12 (2026/07/03)
1. Bug fixes
    - Fixed a workflow issue identified after the v6.2.10 release.


## v6.2.11 (2026/06/19)
1. Bug Fixes
    - Fixed a bug in version display after the release of v6.2.10
    - Fixed a bug where barcode-related settings were copied when copying tables
    - Fixed a bug where column and form settings were not correctly reflected when exporting a template and importing it to another environment
    - Fixed a bug where an Exception occurred when loading a template with thumbnails
    - Modified templates to allow exporting and importing all settings
    - Fixed a bug where the dialog box would not close when deleting a user template on the initial setup screen after installation

## v6.2.10 (2026/06/11)
1. Added Feature
    - Automatic log deletion. Details [here](/logs)


## v6.2.9 (2026/04/17)
1. Functionality Fixes
    - MySQL 8.4 Support
1. Bug Fixes
    - Fixed a bug where selecting "Vertical Arrangement" for "Header Display Method" would display the header in the input field of the child table on the editing screen
    - Fixed a bug where the value would be replaced with the "Initial Value" when the field type in the form settings was "Display Only"


## v6.2.8 (2026/01/22)
1. Functionality fixes
    - Fixed a bug where if you only have view permissions for the parent table in a parent-child table, you can now edit the child table even if you have edit permissions.
    - Added a parent data retrieval option to the Custom Data Retrieval API.
1. Bug fixes
    - Fixed a bug where the order was incorrect when sorting by grouping or date data in the summary view.
    - Fixed a bug where an error occurred when the action set in the notification settings was email.
    - Fixed a bug where the screen position should return to the record position when returning from the record display screen to the data list screen.


## v6.2.7 (2025/10/08)
1. Feature Fixes
    - Added logging to Laravel.log for performance analysis, please see [here](/system_setting?id=enable-system-performance-log)
    - Added filter functionality to the summary view.
1. Bug Fixes
    - Fixed a workflow bug.
      Event sequence:
      1. Displaying the details screen with the Run Workflow button
      2. Proceeding with a Workflow in a separate screen
      3. Pressing a Workflow button that has already been executed on an unupdated screen (1)
      ⇒ Execution proceeds without any special checks.


## v6.2.6 (2025/07/24)
1. Functionality fixes
     - Fixed to enable SSO authentication (Authenticator) with Microsoft Entra SAML
    - Fixed to enable duplicating views and forms when duplicating custom tables


## v6.2.5 (2025/06/19)
1. Functionality fixes
    - Added comment search to filters
    - Added parent_id to the key column of composite unique keys
    - Added option to inherit viewing permissions to child table
1. Bug fixes
    - Fixed bug where viewing permissions were not inherited to child tables
    - Fixed bug where forms could not be deleted


## v6.2.4 (2025/05/21)
1. Functionality fixes
    - Fixed so that the API limit parameter can be referenced from the env file
    - Added creation date and time to the operation log filter
    - Modified so that the calendar object (Fullcalendar) can be customized with a script plugin
    - PHPStan Level 6 support
    - Added support for excluding SQL Server from unit tests
1. Bug fixes
    - Fixed bugs related to the summary view


## v6.2.3 (2025/03/18)
1. Functionality fixes
    - Fixed so that the "update user name" and "create user name" fields can be displayed and searched when searching through filters
1. Bug fixes
    - Fixed a bug where the "initial value" setting in the custom form settings did not work
    - Fixed a bug where notifications linked to a custom table were not deleted when the table was deleted
    - When a table containing a calendar view was output to a template, the "end date" was output as an ID
    - Bug where the CustomTable function "validatorUnnecessaryColumn" did not function correctly only when called from the CustomValue function "setValueStrictly"
    

## v6.2.2 (2025/02/27)
1. Functionality fixes
    - Added a setting item to allow you to specify Single Sign-Out in the login settings
    - Modified to redirect to the Exment login screen when logging out after SSO login if Single Sign-Out is specified
      *Okta is not included


## v6.2.1 (2025/02/12)
1. Feature fixes
    - Fixed to allow import/export of role group settings
    - Fixed to allow updating to blank or unselected in data update settings
    - Fixed to allow "edit screen transition when row is clicked" for each custom table
    - Fixed to allow specifying display order when showing child tables in custom forms
1. Bug fixes
    - Fixed bug of error during free word search (laravel-admin)
    - Fixed bug of error under certain conditions when changing the number of rows per page (laravel-admin)
    - Fixed bug of export error (when table display name contains certain characters)
    - Fixed bug of error when importing images or files with multiple selections
1. Others
    - JAN barcode support, JS version updated from v0.21.2 to v0.21.3, some text typos fixed
    - Updated the calendar's JS version and made corrections to match the update


## v6.2.0 (2024/12/24)
1. Added features
    - Added JAN barcode function
    - Invoice PDF email sending plugin (standard plugin) For details, click [here](https://github.com/exment-git/plugin-product/tree/main/document/PluginInvoiceDocument)
1. Bug fixes
    - Fixed bug where adding free word search in CRUD plugin did not result in search
    - Fixed bug regarding the position of "custom_value_(table name)" class on the details screen


## v6.1.8 (2024/12/04)
1. Bug fixes
    - Fixed a bug where an SQL error occurs in the summary view targeting workflow status.
    - Fixed a bug where files uploaded to the dashboard editor are not displayed the next day.
    - Fixed a bug where an error occurs when paging through multiple child tables on the parent table details screen. (laravel-admin)
1. Other
    - Added a warning comment in API settings when a Composer error occurs. For details, please see [here](/system_setting?id=use-api)


## v6.1.7 (2024/11/12)
1. Bug fixes
    - Fixed so that columns from other tables cannot be selected in the aggregate view if the columns from other tables referencing the target table are not search indexes.
    - Fixed a bug where it was not possible to upload to a file column from the public form.
    - Fixed a bug where "does not exist" was displayed when there were multiple values.
    - Fixed the input type of the attribute specification of the input element in the login-related form to text.
    - Fixed a bug where a 505 error occurred when trying to reset a password.
    - Fixed a bug where the destination organization was not saved in the notification action settings.


## v6.1.6 (2024/10/11)
1. Bug fixes
    - Fixed a bug that prevented files from being uploaded to the file column after updating to v6.1.5


## v6.1.5 (2024/10/10)
- <span class="red bold">We are addressing the vulnerability in this case. Please be sure to update. </span>

- <span class="red bold">To update from v5.0.X or lower to v6.0.0 or higher, you must update manually. Please check the contents of [here](/update/v6_0_php8) before updating. </span>

1. Vulnerability response
    - Addresses a cross-site scripting vulnerability. For details, please see [here](/weakness/20241010)
    - Addresses a vulnerability that allows unauthorized changes to custom table settings. For details, please see [here](/weakness/20241010_2)


## v6.1.4 (2024/10/02)

1. Feature fixes
    - laravel-admin PHPStan Level 5 & 6 compatible (laravel-admin)
    - Added a setting value that prevents the use of user views in specific tables even if "Use user views" in the system detailed settings is set to YES

1. Bug fixes
    - Fixed a bug that caused an error when installing the composer LDAP module
    - Fixed a bug that caused an error when selecting "Show details of aggregated data" in the aggregate view


## v6.1.3 (2024/09/12)

1. Bug fixes
    - Fixed a bug where forms could not be edited in tables migrated from v5.0.8 to v6.0.4 (laravel-admin)
    - Fixed a bug where the recipient user was not displayed on the notification settings editing screen
    - Fixed a bug where the width of the input field for the column type "Choice" increased with each row when the child table of a form was set to "Table format"
    - Fixed a bug where the Japanese name of the plugin's implementation trigger was "Workflows"


## v6.1.2 (2024/08/20)

1. Function fixes
    - Modifications to improve performance (Workflow, View related)


## v6.1.1 (2024/07/24)

1. Bug fixes
    - Fixed a bug where LDAP was not compatible with PHP8.2
    - Fixed a bug related to the aggregate view


## v6.1.0 (2024/07/02)

1. Added features
    - Added 2D barcode function


## v6.0.4 (2024/06/05)
1. Bug fixes
    - Fixed a bug where the password could not be changed after upgrading (laravel-admin)
    - Fixed a bug where "deleted data" was included in the calculation of the total of the summary view
    - Fixed a bug where the display order input field for the display column was displayed above the up and down buttons for selecting the display column when the display order was displayed on the view editing screen


## v6.0.3 (2024/05/09)
1. Function fixes
    - Adjusting the display order of the view list when switching views.

1. Bug fixes
    - Fix the bug where trying to update columns other than the image column (multiple selections OK) for data with an image column via the API (put-value) results in a 500 error.
    - Fix the malfunction in image deletion via the API.
    - Fix the bug where the condition value does not clear even if the condition item is changed when opening view settings etc. where the condition value is already set.
    - Fix the bug where data linkage does not work in the text editor column.


## v6.0.2 (2024/04/10)
1. General
     - Compatible with Maria DB 10.11 Details [here](/update/v6_0_2)
     - Compatible with PHP Stan Level.4

1. Added functions
     - Added deletion related event function in plugin (event)

1. Function correction
     - Support to maintain view when searching for free words
     - Supported data display conditions such as views so that items included in the conditions are not displayed.

1. Bug fixes
     - Fixed a bug where users with "all table management privileges" could not register or edit custom forms.
     - Fixed a bug where the "Organization hierarchy settings (role group)" in the system settings might not be followed when determining the "login user's role group"
     - Fixed a bug where an error occurred on the server side when attempting to register new data using Excel import for the n-side table in a 1:n relationship, but nothing was displayed on the UI side.
     - Fixed a bug where an exception would occur if a date item was selected in the group column of the summary view and there was null data in the target date item when column type: Day of the week was specified.
     - Fixed a bug where "Field type read-only" was not set when "Display as radio button/check box format" was selected.
     - Fixed a bug that caused an error when running exment:inittest on SQL Server.


## v6.0.1 (2024/03/21)

1. Bug fixes
     - Fixed a bug that caused a restore error if the export of AWS RDS GTID was not turned off.


## v6.0.0 (2024/02/15)

- <span class="red bold">Updating from v5.0.X or lower to v6.0.0 or higher requires a manual update. Please check the contents of [here](/update/v6_0_php8) before updating. </span>

1. General
     - Changed the framework used from Laravel9 to Laravel10
     - Changed the minimum PHP version from PHP8.0 to 8.2 or higher (recommended: PHP8.2)
     - Change the minimum version of MySQL from MySQL5.7 to 8.0 or higher (recommended: MySQL8.0)


## v5.0.13 (2024/10/11)
1. Bug fixes
    - Fixed a bug that prevented files from being uploaded to the file column after updating to v5.0.12


## v5.0.12 (2024/10/10)
- <span class="red bold">We are addressing the vulnerability in this case. Please be sure to update. </span>

1. Vulnerability response
     - Addresses a cross-site scripting vulnerability. For details, please see [here](/weakness/20241010)
     - Addresses a vulnerability that allows unauthorized changes to custom table settings. For details, please see [here](/weakness/20241010_2)


## v5.0.11 (2023/12/14)

1. Bug fixes
     - Fixed a bug where the system dashboard was forced to become the user dashboard when saving on the dashboard settings change screen.
     - Fixed a bug where the child table sheet was output as empty when executing "Export (current page)" on a parent table that has a child table.

1. Functional fixes
     - Fixed so that custom tables can be copied.
     - Corrected the "default redirect destination after saving data" for each custom table.
     
## v5.0.10 (2023/10/30)

1. Bug fixes
     - Fixed a bug that caused an error during import when multiple selections were allowed in custom columns.
     - Fixed a bug where option items were not linked to data

1.Function correction
     - Additional fixes regarding child table display bugs in custom forms
    
1. Added functions
     - Added data replication function
     - Added valid flag to data update settings
     - Added ${login_user:custom column of user table} to the parameter variables that can be used in notification templates, etc.
     
## v5.0.9 (2023/09/29)

1. Bug fixes
     - Re-fixed the bug when upgrading Exment with LDAP authentication
     - Fixed a bug where details were not displayed when dates were summarized in the summary view
     - Fixed a bug caused by the correction to treat unentered items in the calculation formula as 0.

## v5.0.8 (2023/08/30)

1. Functional fix
     - Modified to treat unentered items as 0 in calculation formulas
     - Fixed the number of abbreviated display characters when displaying multiple lines of text when displaying a data list
     - Fixed workflow 404 error when adding ConditionModal

1. Bug fixes
     - Fixed a bug that files uploaded to child tables were not displayed correctly
     - Fixed a bug that the plug-in button was not displayed in the calendar view
     - Fixed a bug when upgrading Exment with LDAP authentication

## v5.0.7 (2023/07/14)

1. Functional fixes
    - Fixed horizontal scrollbar in table permission settings
    - Fixed truncation when calculating

1. Bug fixes
    - Fixed a bug that sorting by the sort icon of the view does not work
    - Fixed a bug that can not be changed to NO when the column type of the table is displayed in check box format by specifying YES / NO
    - Fixed a bug that automatic numbering is not done when creating a new record with the authority to edit assigned data

## v5.0.6 (2023/02/21)

1. Addition of functions
    - Added openLDAP for LDAP authentication. (openLDAP 2.4.44)

1. Functional fixes
    - Modal form display fixes

1. Bug fixes
    - Fix for the top of the callout of items displayed in the calendar view being cut off (month view only)

## v5.0.5 (2023/02/08)

1. Bug fixes
     - Fixed a bug in which batch import of logged-in user information could only import up to 14 items.
     - Fixed a bug that an error may occur in the input dialog.

## v5.0.4 (2022/12/07)

1. Functional fix
     - Fixed Organizations and Role Groups to reflect default view sort order.
     - Fixed the height of the plug-in editing screen (source code display) to fit the screen.

## v5.0.3 (2022/08/17)
- <span class="red bold">We are working on fixing this vulnerability. Please be sure to update.</span>Please check [here](/weakness/20220817)

- <span class="red bold">Updating from v4.4.X or lower to v5.0.0 or higher requires a manual update. Please check [here](/update/v5_0_php8) once and update it.</span>

1. Vulnerability response
    - Supports cross-site scripting and SQL injection that occur on specific screens. [Click here](/weakness/20220817) for details

1. Functional fix
    - Fixed so that even users who do not have login settings can reset with the password reset command.
    - In password (batch), fixed the return value of Plugin's execute function as the return value of the command.

1. Bug fix
    - Fixed a bug that the tooltip may protrude when displaying the month in the calendar view.
    - Fixed a bug that caused an error when displaying the details screen of parent data when many-to-many relation was performed and options (other tables) were set between the tables.


## v5.0.2 (2022/08/01)

- <span class="red bold">Updating from v4.4.X or lower to v5.0.0 or higher requires a manual update. Please check [here](/update/v5_0_php8) once and update it.</span>

1. Other
    - Source formatting of php-cs-fixer (*due to the revision of php-cs-fixer, which was accompanied by a major revision due to the rule change. We performed the version separately)

## v5.0.1 (2022/08/01)

- <span class="red bold">Updating from v4.4.X or lower to v5.0.0 or higher requires a manual update. Please check [here](/update/v5_0_php8) once and update it.</span>

1. Functional fix
    - Addition of processing to set values ​​in Excel by original processing in addition to general parameters in plug-ins (documents)
    - Addition of processing that can collectively obtain relational child data by adding the parameter children=1 when retrieving data with the API.

1. Bug fixes
    - Fixed a bug that files cannot be selected/edited on the plug-in edit screen
    - Fixed a bug that the date at the time of new creation was cleared when updating data if "Register execution date" was set to "YES" in custom column type "Date"
    - Other minor fixes

## v5.0.0 (2022/07/22)

- <span class="red bold">Updating from v4.4.X or lower to v5.0.0 or higher requires a manual update. Please check [here](/update/v5_0_php8) once and update it.</span>

1. General
    - Changed the framework used from Laravel8 to Laravel9
    - Changed the minimum version of PHP from PHP 7.3 to 8.0 or higher (recommended: PHP 8.0)
1. Addition of functions
    - Supports a script that rewrites the display contents of the calendar with a plug-in (script)

1. Bug fix
    - Fixed a bug that emails are not sent when multiple email addresses are registered in the notification settings.
    - Fixed a bug that may not work properly when sharing or deleting data in notifications.


## v4.4.3 (2022/08/17)
- <span class="red bold">We are working on fixing this vulnerability. Please be sure to update.</span>

1. Vulnerability response
    - Supports cross-site scripting and SQL injection that occur on specific screens. [Click here](/weakness/20220817) for details

## v4.4.2 (2022/06/17)
1. Addition of functions
    - Clarified validation development method in plugin (CRUD page)
1. Bug fix
    - Fixed a bug that "Key column at the time of import" and "Key column at the time of export" do not work properly when creating a new custom columns "User" and "Organization".
    - Fixed the problem that if there is a file column that allows multiple selection, even though the file is specified at the time of editing, "Please select a file" is displayed and the file cannot be saved.
    - Fixed a bug that options (other tables) cannot be selected when the form heading display method is other than horizontal display.
    

## v4.4.1 (2022/05/10)
1. Addition of functions
    - Added the function to change the display wording of the placeholder of the file column and the drag and drop item.
1. Bug fix
    - Fixed a bug that emails may not be sent normally when updating from less than v4.4.0 to v4.4.0 or higher.


## v4.4.0 (2022/04/25)

- <span class="red bold">Updating from v4.3.X or lower to v4.4.0 or higher requires a manual update. Please check the contents of [here](/update/v4_4) once and then update.</span>

1. General
    - Changed the framework used from Laravel6 to Laravel8
    - Changed the minimum version of PHP from PHP 7.2 to 7.3
1. Addition of functions
    - Added CRUD page to plugin type. For details, [click here](/plugin_quickstart_crud)
    - Added the function to select the position of the column name of the view by left justification, center, right justification on the view setting screen.
1. Bug fix
    - Fixed a bug that an error occurs when getting the parent data when N: N relation is performed in the parameter setting.
    - Fixed a bug that multiple N-side relations can be registered at the same time for one table with 1: n relations.
    - Fixed a bug that may not be output when trying to output multiple images when outputting images with a plug-in (document)
    - Fixed a bug that the site name (abbreviation) may not be used

## v4.3.5 (2022/04/05)
1. Bug fix
    - Fixed a bug that site favicon (ico) cannot be registered after installation.
    - Fixed a bug that is reflected in all records when an item in the child table is selected from the search button.
    - Fixed a bug that items that should be displayed in the related narrowing options are not displayed on the form setting screen.
    - Fixed a bug that an error may occur when setting the target view when the trigger for executing notification condition setting is "Create new data / Update / Share / Comment" in the notification settings.
    - Fixed a bug that "Match any condition" has the same result as "Match all conditions" when combining view conditions in some custom columns.

## v4.3.4 (2022/03/18)
1. Addition of functions
    - Added a function that allows you to select how to display "ID", "Creator", etc. in custom data from "Top of page", "Bottom of page", and "Hide". You can select from the system settings (details)
1. Bug fix
    - Fixed a bug that some folders have insufficient permissions in the command to set the owner and permissions of the files and folders required to execute Exment.

## v4.3.3 (2022/03/11)
1. Addition of functions
    - Plugin supports file download
1. Bug fix
    - Fixed a bug that notifications are not deleted when deleting public forms
    - Fixed a bug that when deleting an email template, if the email template had already been notified, it could not be deleted due to a related data error.
1. Others
    - Fixed SQL Server automated tests
    - Logic correction of maximum and minimum values ​​of integers and decimals

## v4.3.2 (2022/02/25)
1. Addition of functions
    - Addition of command to set owner / permission of files / folders required to execute Exment mainly in Linux environment
1. Bug fix
    - Fixed a bug that duplication could not be performed normally in the notification of the custom table.
    - Fixed a bug that the edit screen of custom view does not work properly when installing Exment with English Ver. In addition, correction of various deficiencies in the English version
1. Others
    - Fixed permission settings when creating a folder
    - Extended range of php-cs-fixer
    - Fixed syntax errors in TypeScript
    - Updated test.md description when running test

## v4.3.1 (2022/01/27)
1. Addition of functions
    - Added "Post-execution status" and "Implemented action" to the notification condition in the workflow notification.
1. Bug fix
    - Fixed a bug that an error occurs when the workflow type is "general purpose" in the workflow notification.
    - Fixed some display bugs of workflow action conditions

## v4.3.0 (2022/01/26)
1. Addition of functions
    - Added "Get from Execution User" to the user who can execute the action of the workflow. You can dynamically set the execution destination, such as "execute action for user A's superior X" and "execute action for user B's superior Y".
    - Supports workflow deletion
    - Added "View / Edit Personal Information" option to custom column settings in "Users" table. Login users will be able to view and edit their information
1. Others
    - Correcting the layout deviation of the "Search" button for each data
    - Minor modifications to the workflow

## v4.2.8 (2022/01/21)
1. Addition of functions
    - Added "specified user" and "specified organization" to the notification destination. Also, modified so that a specific custom column can be specified as the notification destination of the workflow.
1. Bug fix
    - Fixed a bug that data list using a view other than all views may not be acquired in the custom data list acquisition (view use) API.
    - Fixed a bug that does not hit when the corresponding value is searched for Japanese in a column that allows multiple selection when the database is MySQL (not MariaDB).
    - Fixed a bug that the plugin (view) does not appear in the role group permission list.
    - Fixed the problem that the form is duplicated when the table / column automatically installed by the system is exported as a template and imported again in another environment (it will be solved only when newly installed after this version).
1. Others
    - Fixed so that the endpoint can be changed when the data save destination is S3

## v4.2.7 (2022/01/13)
1. Addition of functions
    - Added avatar acquisition function to API.
    - Added "table name (alphanumerical)" and "table display name" to parameter variable
    - Addition of a function to send the following files by e-mail when the notification is executed
        - Custom columns "File" "Image"
        - Files uploaded to "Document List"
1. Bug fix
    - Fixed a bug that the time cannot be specified and the data is deleted when the date and time are specified in the API "Custom data search (column specification)".

## v4.2.6 (2021/12/23)
1. Bug fix
    - Fixed a bug that does not hit when searching Japanese in a column that does not allow multiple selection when the custom column is "choice" in MySQL.
1. Others
    - Minor fixes for plugins

## v4.2.5 (2021/12/21)
1. Addition of functions
    - Added a function that allows you to set the display position to left-justified, center-justified, or right-justified when displayed on the list screen. Add from custom column settings
    - Added multiple selections of "Include search value" to "Current status" of workflow in the data display condition of custom view.
    - Added the function to add a fixed attachment to the notification template when the notification is executed.
    - Added the function to display the unread list of system notifications on the dashboard. Please add from the dashboard type "System"
    - Added work performer to workflow notification
1. Bug fix
    - Fixed a bug that HTML class of button of data copy setting is not reflected
    - Fixed a bug that "Restore Revision" may not work properly
    - Fixed a bug that no hit is found when searching Japanese in a column that allows multiple selection in MuSQL.
1. Others
    - Fixed so that the relationship type cannot be changed after saving once in the relationship settings.
    - Some bug fixes related to SQL Server
    - Other minor corrections


## v4.2.4 (2021/11/30)
1. Bug fix
    - Fixed a bug that the notification type "Time has passed" may not work properly.
    - Fixed a bug that the 1: n form may not work properly with the "Search" button on the data entry screen.
    - Fixed a bug that child data may not work properly when exporting n: n data when exporting data.
    - Fixed a bug that may not work properly due to validation target when deleting a row on the workflow action setting screen.
    - Fixed a bug that role authority may not work properly when configuring an organization with a very large number of child organizations.
    - Fixed the problem that the previous check remains when the action is taken again after checking the list and taking the action on the data list screen where the authority of the role group is "View assigned data".

## v4.2.3 (2021/10/28)
1. Addition of functions
    - Custom column types of custom columns For "Choice (select from other tables)", "User", and "Organization", you can set multiple initial values ​​by setting "Initial value setting" and comma-separated IDs. Fix
    - Added the function to set the displayed contents when the user icon on the upper right of the page is clicked. You can register from the system setting details screen
    - Added the function to set the number of items displayed on the custom data list screen from .env
    - Added variable "isDelete" to judge whether it is deleted by plug-in (event)
1. Bug fix
    - Fixed a bug that other tables can be managed when the custom table permission "Table management" is added with the role table permission.
    - Fixed a bug that the label of the button on the list screen registered in the data update settings is displayed as "Process name".
    - Fixed a bug that the display disappears when the display is changed to the next month in the calendar view.
    - Fixed a bug that access token cannot be obtained by function LoginService::getAccessToken()
    - Fixed a bug where the sender display name of the email template was not added to the form during installation. If you already have it installed, please add it manually from the email template form.
1. Others
    - For some plug-in types, if there is an error in the plug-in description, the system error will be described and corrected so that it will not be a system error.
    - Other minor corrections

## v4.2.2 (2021/08/19)
1. Addition of functions
    - Added the function to enter the data update value in the dialog in the data update setting.
    - Add "Creator" to the update value of the user column in the data update settings
    - Fixed so that multiple columns can be set as update values ​​when multiple columns are enabled in the data update settings.

1. Bug fix
    - Fixed a bug that an error occurs when accessing API settings
    - Fixed a bug that role group settings could not be deleted
    - Fixed a bug that an error occurs when exporting data when there is a relationship and data sorting is set in SQL Server.
    - Fixed a bug that an error may occur during the sharing dialog in SQL Server.
    - Fixed a bug that the format is not enabled in the data output for child data in the plug-in "Document".
    - Fixed a bug that some links were broken when displaying help for items in the dialog.
    - Fixed a bug that rarely causes an error depending on the data view setting / deletion status when updating to 4.2.1.
    - Other minor cumulative corrections.


## v4.2.1 (2021/07/01)
1. Bug fix
    - Bug fix syntax error Relation table.


## v4.2.0 (2021/07/01)
1. Addition of functions
    - Added various functions of view
        - Fixed so that you can narrow down by specifying the columns of the parent table and related table of the relation in "Data display condition" of the normal view and aggregate view (however, many-to-many relations are excluded).
        - Fixed so that you can sort by specifying the column of the parent table of the relation and the related table in "Data sort" of the all view / normal view (however, many-to-many relations are excluded).
        - Added "Specify" filter "item of view" in all view / normal view. The filter displayed at the top of the view will be able to display the specified columns. You can also narrow down the columns of the parent table and related table of the relationship.
        
    - In the public form "Set initial value from URL", in the custom columns "Choice (select from other tables)" "User" "Organization", you can set the initial value only with suuid (20-digit random character string) Add settings to do so. The setting method is [here](/publicform) "Custom column" Choice (select from other tables) ""User "" Organization ", the initial value can be set only with suuid (20-digit random character string) If you want to do so, please check"
    - Fixed so that "Date" and "Date" columns of the parent table and related table of the relation can be specified in "Time elapsed" of the notification.
    - Fixed so that the "Email" column of the parent table and related table can be specified when the "Email" column is selected in the "Implementation action" of the notification.
1. Bug fix
    - Fixed a bug that the revision function does not delete past revisions when the specified number of revisions is exceeded.
    - Fixed a bug that past images may be deleted when multiple images are inserted in the custom column "Editor".
    - Other minor corrections
1. Other
   - Added maximum character string control as a system in custom columns "Multi-line text" and "Editor". The default value is 63999 characters.
    - We are making major internal refactorings and corrections to the acquisition of the data list. We spend a lot of time testing, but if you have any problems, please contact us via an issue on GitHub.

## v4.1.5 (2021/05/29)
1. Addition of functions
    - Added an option to hide columns whose column item settings are "read-only" and "display-only" on the custom data details screen.
    - Added "Maximum number of POSTs at one time" setting at the time of installation and in "System requirements check" on the system setting screen.
1. Bug fix
    - Fixed a bug that the notification at the time of data update is notified with the value before the update.
    - Fixed a bug that the original column name is displayed on the data input confirmation screen of the public form when the display column name is changed in the form settings.
    - Fixed a bug that "Error CSRF token mismatch." Is displayed in the alert when some browser operations are performed after the login expiration date has expired.
    - Fixed a bug that the choices of the child side column are not narrowed down when the initial value of the parent side column is set on the custom data input screen.
    - Fixed a bug that the "Display data list in this view" button is displayed even if the view type is "Conditional view" on the view setting screen.
    - Fixed a bug that PHP files are not installed properly when there is a subdirectory in the plugin when installing the plugin.
1. Other
    - In the custom form settings, the image insertion is not supported in the "Initial value" item setting of the custom column "Editor".


## v4.1.4 (2021/04/29)
1. Addition of functions
    - Supports image output with a plug-in (document output)
    - Supports export of operation log
1. Bug fix
    - Fixed a bug that an error occurs in the form column setting "Display only"
    - Fixed a bug that an error occurs when editing and displaying the data for which "Allow multiple selection" is registered as NO for the custom columns "File" and "Image" after changing "Allow multiple selection" to YES.
    - Fixed a bug that an error occurs when "#" or space is included in the database password etc. at the time of easy installation.
    - Other minor corrections

## v4.1.3 (2021/04/25)
1. Bug fix
    - Fixed a bug that the image update did not complete normally in the custom column "Editor" except for the administrator.

## v4.1.2 (2021/04/23)
1. Bug fix
    - Fixed a bug that all data search did not work properly when the custom columns "File" and "Image" were set to "Free word search target".
    - Fixed a bug that the custom column "Choice (select from other table)" may be registered as int type when registering data from API etc. From now on, it will always be registered as a string type.
    - Other minor corrections

## v4.1.1 (2021/04/22)
1. Bug fix
    - Fixed a bug that LDAP login may not work properly
    - Fixed a bug that the custom column "Choice (select from other table)" may be registered as int type when registering data from API etc. From now on, it will be registered as a string type. * The conversion method of the already registered data will be announced separately.
    - Fixed a bug that images could not be uploaded in the custom column "Editor"
    - Other minor corrections

## v4.1.0 (2021/04/19)
1. Functional modification
    - Supports public forms. General users (users who are not logged in) can enter data. In the public form, you can share the URL and publish it without having to log in with your ID and password.
    - Update the form setting screen. Main correspondence contents
        - For form columns, you can set the number of columns for each row, such as "1 column, 2 columns, 1 column"
        - Up to 4 columns can be set
        - Column width can be changed
        - The display position of the headline can be set to horizontal, vertical, or non-display. Can be set for the entire form or for each column
        - Form display name, initial value, help can be set separately from custom column setting
        - Images and ruled lines can be set on the form
        - Addition of preview function that allows you to check the input screen while editing the form
        - In addition, change the layout of the form setting screen
    - Custom column updates. Main correspondence contents
        - Supports uploading multiple files with custom columns "Image" and "File"
        - Added the function to set the extension that can be uploaded in the custom column "File"
        - Addition of setting that allows input users to freely input selection items in the custom column "Choice"
        - Addition of setting to display in check box format in custom column "YES / NO"
        - Custom column "Choice" "Choice (value and heading)", added setting to display in radio button (when multiple selection is NO), check box (when multiple selection is YES) format
        - In each custom column setting, the initial value corresponds to the entry method according to the column type
    - Plugin update. Main correspondence contents
        - Added plugin (view).
        - Added mandatory component check function when installing the plugin. If the server does not include the functions required when using the plug-in, an error can be issued during installation.
        - Addition of template import function when installing plugin. Templates that are required when using the plug-in can be added at the time of installation. Click here for details (/ ja / plugin_quickstart # Install template during installation)
    - In the notification action, add "specified email address" and "system administrator" to the notification destination options.
    - Added "View Information Box" to the view settings. By inputting, you can display a message etc. at the top of the view
1. Other
    - Move notification settings to the "Detailed Table Settings" button for custom data, and to "Workflow" for workflows.
    - Fixed to switch to maintenance mode when restoring
    - Correct the behavior of the error content to be displayed by the setting value "app.debug" of Laravel for the error display method.
    - In addition, a large number of minor fixes and bug fixes

## v4.0.10 (2021/04/12)
1. Bug fix
    - Fixed a bug that the "Display Only" column of the form settings may not be saved due to validation when saving data.
    - Fixed a bug that an error occurs when exporting data while entering text in the search bar in a table with a 1: n relation.
    - Fixed a bug that an error may occur when "Current working user" is set in the form display conditions.

## v4.0.9 (2021/03/25)

1. Bug fix
    - In the custom data copy dialog, if the target is "Choice", "Choice (register value / heading)", "Choice (select from the list of values ​​in other tables)", "User", and "Organization" columns, the choices can be narrowed down. Not a bug fix
    - Fixed a bug that options are not included in "User / Organization Settings" of the role group when there are 100 or more users / organizations.
1. Other
    - In template import (Excel), add a patch to return to the normal custom column when the custom column "Choice (select from the value list of other tables)" and the target table are registered as "User" and "Organization".

## v4.0.8 (2021/03/19)
1. Bug fix
    - Fixed a bug that the status other than the status at the start of workflow is not displayed normally in the form priority setting, "Workflow status" and "Include" settings.
    - Fixed a bug where the initial role group was not installed during installation.


## v4.0.7 (2021/03/12)
1. Functional modification
    - Added an option to always make physical deletion when deleting with custom data. For the setting method, see in [here](/config).
    - Added option to physically delete custom data in API. Please check [here](https://exment.net/reference/webapi.html#operation/delete-value)
    - Addition of processing to delete associated files (here, "attached files", "files" and "images" in custom columns) when physically deleting custom data.
1. Bug fix
    - Fixed a bug that an error occurs and the backup ends when the attached file is deleted during the backup.
1. Other
    - In v4.0.6 or lower, added a command to delete files that have already been physically deleted and are no longer linked to any data. Please check [here](/patch/file_deleting)
    - Other minor corrections


## v4.0.6 (2021/03/08)
1. Functional modification
    - Addition of function to output debug log at the time of scheduling.


## v4.0.5 (2021/03/02)
1. Functional modification
    - In the data list screen and the view filter function, the conditions for the custom columns "Choice", "Choice (register values ​​/ headings)", "Choice (select from the value list of other tables)", "User", and "Organization" columns. Fixed to be able to select multiple choices. In that case, it will be judged "whether any of the selected values ​​match".
1. Bug fix
    - Fixed a bug that the summary column is not displayed when the summary view is selected in the dashboard chart.
    - Other minor corrections


## v4.0.4 (2021/02/22)
1. Functional modification
    - Addition of batch command import function for attached files. Check [here](/ja/data_cmd_import_export#import_file) or [here](/ja/data_cmd_import_export#import_document)
    - Added a command to get the version of Exment. Check [here](/command?id=exment-version)
1. Bug fix
    - Fixed a bug that the corresponding plugin is not displayed in the menu when multiple plugin types are included in one plugin and there is a type "page".
    - Fixed a bug that some files such as plug-ins may not be restored normally when restoring from Windows environment to Linux environment.
    - Partially reviewed validation process at the time of SSO certification.



1. Functional modification
    - Addition of operation log acquisition function from API. check [Here](https://exment.net/reference/webapi.html#log/get-logs)
1. Bug fix
    - Fixed a bug that an error that does not exist in the field occurs when adding an administrator on the system setting screen when there are 100 or more users.
    - Fixed a bug that an error occurs when registering a child record of 1: n with "+New" from the parent record screen.

    
## v4.0.3 (2021/02/17)

1. Functional modification
    - Addition of operation log acquisition function from API. check [Here](https://exment.net/reference/webapi.html#log/get-logs)
1. Bug fix
    - Fixed a bug that an error that does not exist in the field occurs when adding an administrator on the system setting screen when there are 100 or more users.
    - Fixed a bug that an error occurs when registering a child record of 1: n with "+New" from the parent record screen.

    
## v4.0.2 (2021/02/13)

1. Functional modification
    - Added "Workflow status" and "Workflow execution user" to the conditions in the form priority setting.
1. Bug fix
    - Fixed a bug that the parent data cannot be selected when the saved child data is edited after setting the 1: n relation later.
    - Fixed a bug that error log is output when searching related data of self-referencing custom table
    - Fixed a bug that loading does not end when trying to delete itself on the user setting screen
1. Others
    - Added test for stability
    - A lot of refactoring is done mainly for condition setting


## v4.0.1 (2021/02/02)

1. Bug fix
    - Fixed a bug that text editor images cannot be inserted by users who do not have system administration privileges.
    - Fixed a bug that an error occurs when the date column of the child table is specified as "specified date" in the summary view of the table with parent-child relationship.
    - Column type Fixed a bug that data cannot be updated if other than yourself is entered in the table and user column that have required items.
    - Fixed a bug that custom table cannot be deleted when setting data copy
    - Fixed a bug that filtering is not executed when the normal view with filtering is specified in "Graph" for the item on the dashboard.
    - Other cumulative bug fixes.
1. Other
    - Added test for stability.


## v4.0.0 (2021/01/21)
1. Functional modification
    - Changed the framework version to Laravel 6.X. Corrected some descriptions associated with it
    - Addition of judgment whether composer version is 2.0.0 or higher in system requirement check
    - Fixed the display method of the current version and the latest version on the system setting screen
1. Bug fixes
    - Fixed a bug that jpg files could not be uploaded when uploading images from a text editor

## v3.9.5 (2021/01/08)
1. Bug fix
    - Fixed a bug that jpg image could not be uploaded in custom column type "image"
    - Fixed a bug that an error occurs when submitting a form containing an array in the setting value "debug mode (request value output)".
    - Fixed a bug that cannot be executed if a custom column is set for the workflow executable user and the column is not registered as data.
1. Other
    - Some minor fixes

## v3.9.4 (2021/01/01)
1. Function addition / improvement
    - Added a command to check the database connection.
    - Fixed so that "Refer all data", "Edit assigned data" and "View assigned data" cannot be set at the same time in the role group setting.
1. Other
    - Some minor fixes

## v3.9.3 (2020/12/28)
1. Function addition 
    - Added the function to check the system requirements from the screen and commands. Click [here](/server) for details
1. Bug fix
    - Fixed a bug that menu cannot be newly registered
    - Fixed some query bugs when using SQL Server
1. Other
    - Refactor the code for data filtering
    - Create automated tests for plugins
    - Optimized the manual for initial setting and installation. The contents are [here](/quickstart)


## v3.9.2 (2020/12/21)
1. Bug fix
    - Fixed a bug that could not be saved normally when there are "Key column at the time of import" and "Key column at the time of export" on the custom column setting screen.
    - Fixed a bug that system columns could not be sorted normally on the data list screen.

## v3.9.1 (2020/12/17)
1. Function addition 
    - Added an option to set the default value of the checkbox to select the transition destination after saving the data. Click [here](/ja/data_form) for details 
1. Bug fix
    - Fixed a bug that could not be saved due to validation error on the plugin setting screen

## v3.9.0 (2020/12/16)
1. Function addition / improvement
    - Formally supports the calculation formula in the input form. Please check [here](/ja/column) for how to set the calculation formula.
1. Bug fix
    - Fixed a bug that the same value is displayed when the same column type is set on the data list screen. Also, fix a bug that causes an error when sorting data.
    - Fixed a bug that comments are displayed when alphabetic characters continue on the data details screen.
1. Other
    - Enhanced validation of input form

## v3.8.0 (2020/12/11)
**There are some points to check when updating to v3.8.0 or higher. Please check the contents of [here](/ja/update/v3_8) once and then update.**
1. Function addition / improvement
    - Improved data import / export performance and memory usage. For details, please check the contents of [here](/ja/update/v3_8).
    - Improvement of screen display contents when import command is executed, modified so that you can see which line is currently being imported.
    - In addition, refactoring of import / export
1. Bug fix
    - Fixed a bug that an error occurs when sorting the list screen by data creation date / time / update date / time, etc.(Remand v3.7.7 fixes)


## v3.7.7 (2020/12/06)
1. Bug fix
     - Fixed a bug that an error occurs when some custom columns are selected in "Display only" of form settings or "Enter only once" of custom columns.
     - Fixed a bug that the email address may not be obtained normally when the notification target is "Choice (refer to other table)" including the email column in the notification settings.
     - Other minor corrections.
1. Other
     - Added the update procedure to composer2. Click [here](/update_composer) for details

## v3.7.6 (2020/11/25)
1. Bug fix
     - Fixed a bug that an error occurs in export (view)
     - Fixed the phenomenon that a problem occurs when N: N relation is performed and the child table side does not have the authority and the data on the parent table side is accessed (and the logged-in user is not an administrator).
     - Corrected an error in the notification executor display when commenting / attaching data. * If you installed with v3.7.5 or lower, please change the settings manually by clicking [here](/patch/mail_template_comment_attachment).

## v3.7.5 (2020/11/24)
1. Addition of functions  
     - Fixed so that the type of validation can be obtained in the plugin (validation). Click [here](/plugin_quickstart_validate) for details
1. Bug fix
     - Fixed a bug that an error occurs when the workflow "status" and "working user" are used as conditions in the notification settings.
1. Other
     - Added the update procedure to composer2. Click [here](/update_composer) for details


## v3.7.4 (2020/11/16)
1. Bug fix
     - Fixed a bug that the same user may be notified twice by notification  
     - Fixed a bug that emails may not be sent normally when the user column is specified in the notification.
     - Fixed a bug that the decimal digits may be incorrect in the custom column "decimal".
     - Fixed a bug that the filter for the current day was not narrowed down properly in the filter related to the custom column "Date".
1. Other
     - The notification email has been refactored.
     - Significantly added test code for notifications. In the future, we will continue to add test code to improve quality, focusing on areas that are likely to cause problems.
     - The source for Lint execution has been prepared.

    
## v3.7.3 (2020/11/10)
1. Function addition / correction  
     - Added an option to specify the extension that can be displayed on the browser when downloading the file. For details, refer to "Changing the extension displayed on the browser when clicking an attached file" in [here](/config).
     - Fixed to be able to copy and paste images in the custom column "Editor"
1. Bug fix
     - Fixed a bug that the custom column set to "Enter only once" cannot be used in the calculation formula.
     - Fixed a bug that an error occurred when setting "This year", "Next year", and "Last year" in the view condition.
     - Other minor corrections
    
## v3.7.2 (2020/10/27)
1. Function addition / correction
    - Supports comparison using system date in "Compare two columns" setting of custom table extension setting.
    - Added "read-only" and "display-only" as separate settings in the form settings. Click [here](/form) for details.
    - Supports data detail screen transition in a separate window on the list screen from the search button.
    - Slightly improved usability on the form settings screen.
    - Added a function that can output a log of request value as a debugging function. For details, refer to "Debug mode (request value output)" in [here](/config).
1. Bug fix
    - Fixed a bug that the filter cannot be executed when the search index is set in the column type "File".
    - Changed the reverse proxy settings to take into account settings such as Nginx. Also, amend the manual. Click [here](/additional_reverse_proxy) for details.
    - Fixed a bug that an error occurs when the column in the corresponding table contains "choices" that can be selected multiple times in the API data update and the corresponding column is not included in the request value.
    - Fixed a bug that users with table administrator authority cannot display the custom form setting screen.

    
## v3.7.1 (2020/10/18)
1. Bug fix
    - Fixed a bug that custom columns of multiple selectable choices could be sorted.
    - Fixed a bug that the custom column display screen does not check even if the free word search target is displayed on the custom column list screen.
    - Fixed a bug that data is not displayed when conditions are set by specifying a month such as "last month" or "this month" in the date item in the custom view condition settings.
    - Fixed improper reverse proxy settings.
1. Other
    - Slightly modified the script on the installation screen.
    
## v3.7.0 (2020/10/16)
1. Addition of functions
    - Added support for SQL Server (backup / restore function is not supported).
    - Added "valid flag" to the notification settings. You can turn off notifications by disabling.
    - Added "Notify work performer" option to notification settings. By setting YES, you can also send a notification to the worker.
    - Added the ability to add mentions to Slack notifications. Click [here](/notify) for details.
    - Regarding the filter function of various list screens, filter items have been added to screens where the item was only "ID".
1. Bug fix
    - Fixed a bug that could not be saved normally when the parent-child form was set and the column of the child table was set to "unique".
    - Fixed a bug that an error may occur when multiple views with workflow status are specified in the same dashboard in the same table.
    - Other cumulative bug fixes.
1. Other
    - Partial refactoring of notification setting method.
    - The entire source has been reviewed due to the implementation of SQL Server.
    - Improved the speed of the dashboard "Data list" and "Exment new information list".
    - Changed the method of retaining version information of Exment from session to cache.
    - Changed "Mail Template" to "Notification Template". * For Exments installed with less than v3.7.0, the notation will remain "Mail template".
    - Other minor corrections.
    
## v3.6.8 (2020/10/07)
1. Functional modification
    - When logging in to SSO, an error message when there is a problem with user information is displayed on the screen.
    - In SSO login, when logging in as a user who has already been added to Exment, the validation rule when the SSO setting "Update user information" is NO has been relaxed.
1. Bug fix
    - Fixed a bug that the file backed up with v3.6.7 did not complete normally when restored to v3.6.7 environment (caused by database view. When restoring to v3.6.7, Please execute [here](/patch/resotre_ignore_view)).
    - Fixed a bug that importing data of a table with multiple n: n relations did not complete normally.
    - Fixed a bug that an error occurs when a user is completely deleted.
    - Other minor corrections.
    

## v3.6.7 (2020/10/05)
1. Addition of functions
    - Added a function to display the data associated with the parent from the data details screen on the child side when the n: n relation is set.
    - Added a function so that the data associated with the parent can be set from the data edit screen on the child side when the n: n relation is set.
    - Added a function to return a value other than true / false in the plugin (import).
1. Bug fix
    - Fixed a bug that was narrowed down by "Match all conditions" even if the workflow "Current status" and "Current working user" were set to "Match any condition" in the view narrowing condition.
1. Other
    - I decided to use the MySQL view because the SQL query became too complicated for some processing.
    - Some comments etc. have been modified to check source consistency with Lint.
    - Other minor corrections.


## v3.6.6 (2020/09/28)
1. Bug fix
    - Fixed a bug that when uploading multiple files in the attached file on the data details screen, reloading may occur during upload depending on the file size.
    - Fixed a bug that a script error occurs when there are multiple custom columns "editors" on the data edit screen.
1. Other
    - Fixed the file name of the uploaded file displayed on the attachment list screen when uploading an image with the custom column "Editor" so that it is displayed with the uploaded file name.
    - Disable preview button in file upload library.
    - Fixed so that the condition view cannot be deleted when the condition view is set in the custom column "Choice (select from the list of values ​​in other tables)" and the notification condition.
    - Fixed the data backup / restore function to display an error message and prevent backup / restore in an environment where backup / restore is not possible due to server settings, etc.
    - Other minor corrections.


## v3.6.5 (2020/09/22)
1. Addition of functions
    - Support for uploading images in the custom column "Editor". * If you want to disable it, please check "Disable the image upload function of the custom column" Editor "" in [here](/config).
    - Fixed so that you can search by file name in the custom columns "File" and "Image".
    - Added the function to search the file attached to the custom data when searching for free words using the header search form. * The default is disabled. If you want to enable it, please check "Disable image upload function of custom column" editor "" in [here](/config).
1. Bug fix
    - Fixed the problem that the association is not performed when the filter is executed in the search dialog after clicking the search button when the "association setting" of the form is set.
    - Fixed a bug that the option may not appear in the input item "Choice (select from the list of values ​​in other tables)" when "Sort setting" is set in the condition view.
    - Fixed a bug that the option does not appear in the search condition "Choice (select from the list of values ​​in other tables)".
1. Other
    - Optimization of plugin editing function.
    - Other minor corrections.


## v3.6.4 (2020/09/12)
1. Bug fix
    - 1: n Fixed a bug when displaying the relation form


## v3.6.3 (2020/09/11)

> <span class = "red bold"> As of 09/11/2020, we have confirmed the phenomenon that composer error occurs when updating Exment. </span>
[This page](/troubleshooting?id=a-composer-error-occurs-during-manual-installation-or-update) describes how to deal with it. If an error occurs in the update, follow the procedure to deal with it. Please go.

1. Addition of functions
    - Added the function to set the background color and background image of the login page. It can be changed from [Login settings](login_setting).
    - Supports password reset command execution. Click [here](/login_setting#password-reset-command) for details.
    - Added the function to use the original driver at the file upload destination. Click [here](/additional_file_saveplace) for details.
    - Added a check box to select the transition destination after saving on the role group workflow setting screen.
    - Added a function to select the type of notification email from HTML and text.
    - Addition of function that can execute plug-in (batch) from the screen
1. Bug fix
    - Fixed a bug that the display view of the menu is not reflected when importing a template
    - - Fixed a bug that the search button does not work properly in the child table in the form with 1: n relation set.
    - Fixed a bug that the search button does not work properly due to view display conditions, etc.
    - Fixed a bug that the data linkage setting does not work properly when the custom column type is "Choice (select from the list of values ​​in other tables), User, Organization" and "Search for choice each time" is enabled.
    - Other fixes for cumulative bugs
1. Other
    - Refactored notification processing. In addition, a reference has been added so that notifications can be executed from plugins. For details, refer to "Notify Service" in [here](/func_reference).
    - Refactoring of new custom data creation / editing screen

## v3.6.2 (2020/09/02)
1. Addition of functions
    - Addition of chunk mode (split output) by command data export. Click [here](/data_cmd_import_export#export_chunk) for details.
    - Added the function to specify and execute a table with the custom data refresh function. Click [here](/refresh_data) for details.
    - Added the function to use the original driver at the file upload destination. Click [here](/additional_file_saveplace) for details.
1. Bug fix
    - Fixed a bug that a validation error occurs when importing csv file, custom column is "1 line text" and only numeric data is imported.
    - Fixed a bug that a format error occurs when importing xlsx depending on the environment.
    - When executing the custom data update API, if the column types "Choice (reference to other table)", "User", and "Organization" are executed without including the column for which "Allow multiple columns" is set to YES, Fixed a bug that caused an error
    - Other cumulative bug fixes
1. Other
    - Making PHP 7.4 tentatively installable
    - Custom column type can no longer be changed after saving custom column
    - Added the process to delete the corresponding custom column data from the target custom data list when deleting the custom column.
    - Added the command list manual. Click [here](/command) for details.


## v3.6.1 (2020/08/25)
1. Addition of functions
    - Added the function to execute the data import / export function by command. Click [here](/data_cmd_import_export) for details.
    - Addition of form copy function on custom form screen
1. Bug fix
    - Fixed a bug that the action for which "Perform previous action selected by user" cannot be executed in the "Workflow executable" user setting in the workflow settings when there are 100 or more users.
    - Fixed a bug that a validation error occurs when executing APIs "Create new data" and "Update data" when the required settings have been made for the custom column type "Image".
    - - Fixed a bug that the search button does not work properly when selecting a parent table when creating a new child table when 1: n relation is set.


## v3.6.0 (2020/08/19)
1. Vulnerability response
    - Cross-site scripting support. Clarification of script execution availability and HTML input in the form that can input HTML. Click [here](/weakness/20200819) for details.
    - Changed the format to download the file instead of displaying the attached file in the browser when clicking the URL of the attached file. Click [here](/weakness/20200819_2) for details.
1. Bug fix
    - Fixed a bug that the table cannot be deleted when there is one or more user views and there is a user view that the logged-in user cannot access.
    - Fixed a bug that the column data of the parent table is not displayed when the column data of the parent table is set to be displayed from the view of the child table when the n: n relation is performed.
    - Fixed a bug that "Data auto sharing setting" of custom table is not exported normally when exporting template
    - Fixed a bug that data is not displayed when "Workflow status" is selected in the calendar view condition settings.
1. Addition of functions
    - Addition of reverse proxy option with SAML authentication (added to the option settings on the SAML setting screen)
1. Other
    - When installing with v3.6.0 or later, change the initial value of the user dashboard / user view from use to not use.
    - When performing a free word search, the request was made for each table, but changed to 5 tables (reduction of the number of simultaneous requests).


## v3.5.4 (2020/08/06)
1. Addition of functions
    - Addition of option to skip notification if the notification target is the logged-in user at the time of notification (default is skip). * For setting changes, refer to "Skip notification if the notification target is a logged-in user" in [here](/config).
1. Bug fix
    - Fixed a bug that the custom view with sorting may not be displayed.
    - Fixed a bug that the form cannot be deleted when the form priority is set.
    - Fixed a bug that the initial value is not set when the initial value setting of the custom column is "0".
    - Other minor corrections


## v3.5.3 (2020/07/30)
* There were some defects at the time of release. Please note that v3.5.0 → 3.5.3.

1. Addition of functions
    - Added the function to automatically set the organization of the logged-in user in the data update settings. Data update settings are [here](/operation)
1. Bug fix
    - Fixed a bug when custom columns of custom columns "User" and "Organization" were specified as group columns in the summary view.
    - Fixed a bug that the field selected from two lists, such as "Organization settings" on the user data edit screen, may not respond even if clicked.
    - Other minor corrections
1. Other
    - Fixed so that the button is not displayed when there is only one menu of "Detailed table settings" on the data list screen.

    
## v3.5.0 (2020/07/28)
1. Addition of functions
    - Added data update settings. A specific trigger such as "click a button" or "create new data" updates the data saved in Exment in a batch. Click [here](/operation) for details.
    - You can now select the screen type in the form priority settings. You can make settings such as "form that is displayed only when creating a new form" and "form that is displayed only on the data details screen". Form priority setting is [here](/form#form-priority-settings)
    - Added the editing function of the plug-in. You can edit, upload new, and delete plug-in files from the screen.
    - Fixed so that the user view / user dashboard can be enabled / disabled from the system settings.
    - Drag and drop is supported for file / image columns. * To disable it, click [here](/config#invalid-file-drag-and-drop).
1. Bug fix
    - Fixed a bug that the radio button is not displayed on another screen after transitioning to the form screen.
    - Other minor corrections

    

## v3.4.3 (2020/07/20)
1. Addition of functions
    - Added a setting to change the color of the graph displayed on the dashboard. Click [here](/config#change-the-color-of-the-dashboard-graph-display) for details.
    - Added the function to control the display / non-display of buttons by logic in "Button" and "Document" of the plug-in. For details, see [here (button)](/plugin_quickstart_button) or [here (document)](/plugin_quickstart_document).
1. Bug fix
    - Fixed a bug that an exclusive control error occurs when data is saved as it is after deleting a file in the custom columns "File" and "Image".
    - Fixed a bug that the "current status" of the workflow is not displayed under certain conditions.
    - Fixed a bug that an error occurs when deleting an image in the table "Basic information"
1. Other
    - Fixed to display a caution statement when restoring backup data
    - Enhanced custom column validation logic, assuming saving data from plugins.
    - Added a function to check validation when setting a value in custom data by plugin. Click here for details (/ ja / func_reference # setValueStrictly)
    - Other minor corrections
    

## v3.4.2 (2020/07/14)
1. Addition of functions
    - Added a setting value that disables the data search dialog function of "Choice (reference to other tables)", "User", and "Organization". For details, refer to "Disable the data search dialog function of" Choice (reference to other tables) "," User "and" Organization "" in [here](/config).
1. Bug fix
    - Fixed a bug that the search button is displayed even when the item is displayed only in the data search dialog of "Choice (reference to other table)", "User", and "Organization".
    - Fixed validation bugs by creating new users and importing data
    - Control correction when an error occurs when the password expires or the password is reset by the first login
    
    

## v3.4.1 (2020/07/13)
1. Addition of functions
    - Added data search dialog function when entering data for "Choice (reference to other tables)", "User", and "Organization". You will be able to search from the list of target tables and select data.
    - Added the function to get the checked data of the list when the button is displayed on the list screen with the plug-in "button". Click [here](/plugin_quickstart_button) for details.
    - Added the function to display your own button with the plug-in "button". Click [here](/plugin_quickstart_button) for details.
    - Addition of setting to synchronize data sharing settings with users / organizations set in columns in automatic data sharing settings for each table
    - Fixed so that multiple files can be uploaded at once in the attached file on the data details screen.
1. Bug fix
    - Fixed a bug that free word search in "Choice (reference to other table)" column does not hit when "Heading column" is registered in 0 in the search destination table.
    - Fixed a bug that import does not complete normally when "Cannot create new / Allow import" is set in the "Cannot change from screen" setting of the table.
    - Fixed a bug that the status name at the start is always displayed when the data list is displayed when "Workflow status" is selected in the group column in the summary view.
1. Other
    - Corrected the internal description of the data list screen and data detail screen.
    - Add an overview manual around roles and privileges. Please check [here](/permission)
    - Other minor corrections
    


## v3.4.0 (2020/07/03)
1. Addition of functions
    - Addition of settings for external portal sites. You can prevent each user from viewing user information outside your organization. Click [here](/multiuser) for details.
    - Added automatic data sharing setting for each table. When saving data, you can automatically share the data with the organization or user that is set as the value. Click [here](/table#data-automatic-sharing-settings) for details.
    - Addition of an option that allows users / organizations who cannot access the table to be displayed as candidate choices in the "User" and "Organization" settings of the custom column.
    - Changed to select the search target column in the header, the search bar on the data list screen, and the data search by API (performance measures)
    - Changed to output the margin by tag when multi-line text is displayed in html and the body contains a half-width space.
    - Fixed the function so that it can be added to the "heading column" when creating a new column.
    - Changed the form decision button from "Submit" to "Save"
    - Changed the function to keep the check box when saving data after checking the "Continue creation" and "Continue editing" check boxes.
1. Bug fix
    - Fixed a bug that caused an error in "Display summary data details" display in the summary view.
1. Other
    - Fixed some judgments about "Is Exment installed?"
    - Lint is being supported (We are preparing for more detailed automatic tests for future error confirmation)
    - Other minor corrections

## v3.3.2 (2020/06/25)
1. Addition of functions
    - Added LIKE search in "Custom data search (column specification)" of API. Also, add OR search. Click [here](https://exment.net/reference/ja/webapi.html#operation/get-values-query) for details.
    - Added API to retrieve data using views. Click [here](https://exment.net/reference/ja/webapi.html#operation/get-view-values) for details.
    - In the case of a table that has a reference to itself, such as an organization, correct it so that it is not included in the registration of the reference destination.
1. Bug fix
    - Fixed a bug that the graph is not displayed on the dashboard of the TOP page.
    - Fixed a bug that an error occurs due to duplicate values ​​and validation that the value of "Unique" column cannot be changed even if the user information is not updated when logging in to SSO.
    - In the form with 1: n relation, when "Choice (reference to other table)" with 100 or more data is added to the child data, the choice is not displayed.
    - Fixed a bug that if there is a column for which required & initial value is set in API, it will be registered empty without becoming a required error even if that column is not included when creating new data.
    - Other minor corrections


## v3.3.1 (2020/06/23)
1. Addition of functions
    - When a custom column (choice to refer to another table) to a table with parent-child / reference relationship exists in the same form, by selecting the parent item, only the child item associated with that parent is automatically automatically Expansion of functions to be narrowed down. Click [here](/form#related-refinement-settings) for details.
    - Changed to call the "Filter" item on the data list screen asynchronously. * Since it takes time to get the option list, the function has been modified to render only when necessary.
1. Bug fix
    - Fixed a cumulative bug related to "Custom column (choice to refer to another table)". In particular, fixed a bug when "Allow multiple selection" was performed.
    - Fixed a bug that the description of the role group was not updated
    - Fixed so that the parent table cannot be deleted when there is a child table
    - Fixed a bug that an error occurs in the "Notification list" display when deleting a custom table that has been notified.
    - Fixed a bug that only the last content is displayed on the detail screen display when items such as "Heading" are set in the form.
    - Other minor corrections


## v3.3.0 (2020/06/14)
1. Addition of features (SSO)
    - Added LDAP authentication and SAML authentication. Click [here](/login_setting) for details.
    - Added function to set SSO login settings from the screen
    - You can now perform a login test in advance with SSO login. Please use for communication confirmation etc.
    - Adding a setting to add a user to Exment when logging in for the first time from SSO, even if you have not added the user in advance
    - Addition of setting to deny login depending on the domain of the logged-in user
    - Added a function to automatically link to the set role group only when logging in for the first time.
    - Added "dot" to "Available characters" option of custom column "1 line text"
1. Addition of functions (others)
    - Addition of setting that requires password change when logging in for the first time with a normal account
    - Added sharing function for [User View](/view) and [User Dashboard](/dashboard)
    - Added a button to display a dialog on the "System Settings" related screen.
    - Many other minor corrections



## v3.2.8 (2020/06/10)
1. Addition of functions
    - Added setting value to hide "Table details" and "Change view" buttons on the custom data screen. Click [here](/config#hide-table-details-button-on-custom-data-page) for details.
1. Bug fix
    - Fixed a bug that Japanese characters in file names are garbled when exporting data in Edge
    - Fixed a bug that an error occurs when the character string "parent table name_small table name" becomes 31 characters or more in total due to the relation setting when exporting data.
    - Fixed a bug that the filter is not filtered properly when the view display condition "Does not include search value" is set in the column type "Choice" and the setting of multiple selection "YES".
    - Other minor corrections
1. Other
    - Modification of template import (Excel)
    

## v3.2.7 (2020/06/01)
1. Bug fix
    - Fixed a bug that the role group list screen was not displayed properly

## v3.2.6 (2020/05/29)
1. Bug fix
    - Fixed a bug that the reference destination of "Choice (select from the list of values ​​in other tables)" for which the search index was not set was displayed on the setting screen of the summary view.
    - Fixed a bug that did not work effectively when the workflow status was selected in the "Match any condition" setting in the view condition.
    - Fixed a bug that "Display count" in view settings is not valid
    - Fixed a bug in importing CSV and numerical values ​​in the YES column and the option column where "Allow multiple columns"
1. Other
    - Added a process to redirect to the edit screen when the URL is directly entered on some endpoints.
    - Added a manual for batch import function of logged-in users. Click [here](/user) for details.


## v3.2.4 (2020/05/22)
1. Addition of functions
    - BOM can now be added when exporting csv data. (The characters are not garbled even if opened in Excel.) The setting method is [here](/config#add-bom-when-exporting-in-csv-format) (BOM is added when exporting in).
1. Bug fix
    - Fixed a bug that backup loading did not end when "Keep backup generation" was set when backing up data.


## v3.2.3 (2020/05/18)
1. Bug fix
    - Fixed a bug when two or more plugins are installed and the plugin button, trigger, batch export is executed.


## v3.2.2 (2020/05/14)
1. Addition of functions
    - Added the function to change the backup file name
    - Performance improvement when importing data
    - When importing data, if there is already a target image in the "files" table in the URL of the file / image column, the function is corrected so that it is automatically linked at the time of import (optimization at the time of data migration)
    - Added the function to display an error in MySQL 8.0.0 or higher during easy installation.
1. Bug fix
    - Fixed a bug that the status name at the start is always displayed when the dashboard is displayed when "Workflow status" is selected in the group column in the summary view.
    - Fixed a bug that an error occurs when displaying "Display summary data details" from the data list when the group column "Workflow status" is selected in the summary view.
    - Fixed a bug that backup did not complete normally in some versions of mysqldump v8.0.X. [Reference](https://serverfault.com/questions/912162/mysqldump-throws-unknown-table-column-statistics-in-information-schema-1109)
    - Fixed a bug where workflows that were not enabled could be selected as notification targets in the notification settings.
    - Fixed a bug that the display wording of the target data may be corrupted on the notification bar details screen.
1. Other minor corrections


## v3.2.1 (2020/05/07)
- Fixed to add column name class to td tag of dashboard data list table
- When importing data, if the target file of the URL exists in "File" and "Image" of the custom column, it can be imported.
- Fixed a bug that an error occurs when saving a role group if the plugin is not installed.
-Fixed a bug that an error occurred when executing the extension: publish command during development with [Develop](https://github.com/exceedone/exment/blob/master/Develop.md).
- Other minor corrections

## v3.2.0 (May 05, 2020)
- Added a function so that "Match any condition" can be selected in the view display condition, form switching condition, and workflow action setting condition.
- Added a function that allows you to set binary comparison validation from the screen when saving data. Click [here](/table?id=compare-two-columns)
- Changed "Detailed table settings", "Import / export", and "Change view settings" to a dialog display format.
- Added the role authority management function of the plugin. Click [here](/plugin) for details.
- Added "Export" to the plugin type. Click [here](/plugin_quickstart_export) for details.
- Deprecated "Trigger" in the plugin type, and added [Button](/plugin_quickstart_button) and [Event](/plugin_quickstart_event) instead.
- Added "When screen is loaded" and "When dashboard is loaded" events in the plug-in type "Script". Click [here](/plugin_quickstart_script) for details
- Changed not to get "label" value by default when getting API data list
- Added the function to add your own options in the setting "Available characters" of the custom column type "1 line text". Click [here](/additional_available_characters) for details.
- Other minor corrections.


## v3.1.14 (2020/05/01)
-(Version numbering error. The contents are the same as v3.1.13.)

## v3.1.13 (2020/05/01)
- Fixed a bug that an error occurs when the custom column type is "File" and "Image" and the "Required" setting is set and the file is not attached when updating the data.
- Fixed a bug that the cache is not refreshed when "Role group" is set on the "User" screen when the cache is enabled.
- Fixed a bug that the plug-in type "script" is not loaded at runtime with F5
- Enhanced validation of custom column setting "Enter only once"
- Other minor corrections


## v3.1.12 (2020/04/20)
- Added an option to give edit permission to "Next Working User" when executing a workflow. It has been added to the action setting screen.
- Added "Get custom column information by specifying table name / column name" to API
- Fixed a bug in permissions other than the administrator in the plugin (page). And optimization of authority processing
- Fixed file path when running Linux with bulk insert function
- Other minor corrections

## v3.1.11 (2020/04/10)
- Corrected the output format when the column type is "Date" or "Date" in the parameter settings.
- Fixed a bug that the button name setting is not valid in the plug-in type "Document".
- In addition, carry out detailed refactoring, etc.

## v3.1.10 (2020/04/05)
- Addition of exclusive control. When updating data from the screen or API, an error message will be displayed if another user has updated it.
- Added "API key" to API authentication method. When authenticating from batch, API can be executed without using ID / password. Click [here](/api) for details.
- Added "Get document (attached file) list" and "Delete file" to API. Also, for "File Download", add an endpoint with a specified file name.
- Added "Overall API App Management" and "API App Management" to the authority of the role group.
- Added an option to hide "ID", "Created date" and "Updated date" in the filter of the data list screen to the system setting screen.
- Changed the file path character string for Windows from "\" to "/" (unified with Linux). In addition, patching of the data registered so far
- In addition, carry out detailed refactoring, etc.

## v3.1.9 (2020/04/02)
- Supported to search for values ​​such as "Select (other table)" in the header search bar and custom data list search form.
- Supports large amount of data registration (bulk insert). Click [here](/data_bulk_insert) for details.
- Variable form display conditions on the data details screen
- Other bug fixes

## v3.1.8 (2020/03/27)
- Fixed to display an error if PHP7.4 was used during installation
- Fixed a bug that a non-administrator user would get an error when logging in when the user who was set in the menu deleted the table (occurs when the table was deleted in the past version)
- Fixed a bug that an error occurs when editing when "Enter only once" is set in the custom column setting and not "hidden field" is set in the custom form.
- Fixed a bug when deleting multiple data by deleting custom data of API
- Other minor corrections

## v3.1.7 (2020/03/25)
- Fixed a bug that cross-site scripting occurs when the system administrator inputs a script tag in the custom view, notification, and workflow list screens.
- When importing data, set the maximum number of items that can be imported at one time (Since the content was very inquired, we set a limit of 1000 items.)
- Added a query to change the format of the acquired data when acquiring API data
- Other minor corrections

## v3.1.6 (2020/03/22)
- Added "HTML" and "Editor" boxes to the dashboard. It can be set by setting "System" from the "Dashboard" settings. Click [here](/dashboard) for details.
- Support for delayed execution in the notification function. Click [here](/additional_queue) for details * This is a function for advanced users.
- Fixed a bug in the list screen when the workflow was aggregated.
- Fixed a bug when the number of lines on the dashboard is set to 5 or more.
- Other minor corrections

## v3.1.5 (2020/03/18)
- Added export function using the displayed view on the data list screen. Click [here](/data_import_export) for details.
* Currently, the data export / import menu is very long. If there are unnecessary items, they can be hidden by [Setting value](/config#import-export).
- Fixed the notification to the right of the header so that the bell sways when a notification is added
- Strengthen deletion check for table deletion when performing relations and table references
- Other minor corrections

## v3.1.4 (2020/03/07)
- Changed the number of search indexes so that it can be changed from config
- Changed the number of filter items on the data list screen to balance left and right.
- Other minor corrections

## v3.1.2 (2020/03/02)
- Performance improvement on the data list screen <br /> * If the column "label" is used in the data list acquisition API, it will not be possible to acquire it by default after 2020/04/30. For details, follow [here](/additional_api_label) to add.
- Added "now" to [Parameter](/params)
- Fixed a bug that data cannot be saved when the date system custom column is required, input only once, and the execution date and time is registered at the time of creation.
- Fixed a bug that an error occurs when the data list screen is displayed without setting the target table after uploading the "trigger" of the plug-in.


## v3.1.1 (2020/02/26)
- Addition of notification before and after execution to the trigger condition of plugin (trigger)
- Along with that, "Notification name (alphanumeric characters)" was added to the notification item.

## v3.1.0 (2020/02/22)
- Added the function to restore logically deleted data. Click [here](/deleted_data) for details.
- Added a file save function to image / file columns using the data API. Click [here](https://exment.net/reference/ja/webapi.html#operation/post-values) for details.
- Supports the function to import templates from Excel files. Click [here](/template#import) for details.
- Changed the system setting screen to be divided into "basic settings" and "detailed settings"
- Other minor corrections

## v3.0.22 (2020/02/21)
- Added test mail sending function. Click [here](/mailsend_setting) for details.
- Fixed a bug that the unique key is not imported normally when the unique key is set in the custom column when importing the data.
- Other minor corrections

## v3.0.21 (2020/02/16)
- In the data export, in the case of "Parent data ID", "User", "Organization", and "Choice (select from the value list of other tables)", the function to output the value other than id has been added. Click [here](/data_import_export?id=data-export) for details.
- Added setting to disable file type csv, xlsx in data import / export. Click [here](/config#import-export) for details.
- Other minor corrections

## v3.0.20 (2020/02/12)
- Fixed a run-time scope bug in the plugin API

## v3.0.19 (2020/02/10)
- Fixed a bug that an error occurs on the data list screen when multiple selections are allowed when the column is "Choice" or "Choice (register value / heading)".
- Fixed a bug that an error occurs on the workflow action setting screen when a user / organization is specified as an action target in a workflow action and then the user / organization is deleted.
- Fixed to output log when template list could not be acquired normally
- Fixed a bug that unnecessary contents were displayed on the setting screen at the time of initial installation (contents managed on the system setting screen)
- Fixed a bug that an error message may be displayed even though the backup was completed normally when executing the backup.
- Other minor corrections


## v3.0.18 (2020/01/30)
- Added the function to specify the parent data (parent_id) when registering the data of the table on the n side with the relation of 1: n in the "Add new data" function of API. Click [here](https://exment.net/reference/ja/webapi.html#operation/post-values) for details.
- Fixed the parameter so that the value of the referenced table in the column "Choice (select from the list of values ​​in other tables)" can be displayed.
- Fixed plugin scripts, styles and pages to load js and css at the end of HTML loading
- Fixed to display even if you are not in expert mode from "Executable setting from screen" of table extension setting
- Fixed a bug that password policy and IP filter settings are not displayed when "Use organizational management" in the system settings is set to NO.
- Fixed a bug that the condition view may not work properly with the notification function.
- Fixed a bug that the notification function does not notify normally when registering data from a situation where you are not logged in.
- Other minor corrections

## v3.0.17 (2020/01/24)
- Fixed a relation bug when "User" and "Organization" were in the form at the same time.
- Fixed a bug that parent-child form remains when the relation is deleted after registering the form.
* If the form remains in the relation deleted in the past, delete it with [here](/patch/remove_deleted_relation).
- Fixed a bug that an error occurs when linking settings are made in the user column and organization column.
- Fixed a bug that images could not be acquired normally when SSO login was performed with a Google account. Click [here](/patch/sso_google) for details.

## v3.0.16 (2020/01/17)
- Fixed custom view sort settings

## v3.0.15 (2020/01/16)
- Fixed a bug in uploading and restoring files
- Fixed a bug when deleting a custom column
- Fixed a bug that plugins (pages, documents) may not be displayed properly
- Other minor corrections

## v3.0.14 (2020/01/09)
- Partially modified dialog specifications (with Docurain support)


## v3.0.13 (2019/12/27)
- Added an option to set the login user to the initial value when the column type is "User".
- API custom data deletion supports multiple deletions.
- Other minor fixes.

## v3.0.12(2019/12/23)
- Fixed deleting old backup files.
- Other minor fixes.

## v3.0.11(2019/12/17)
- Fixed a bug that HTTP logs were not saved.
- Fixed a bug that password reset email was not sent properly.
- When restoring, if the target is local, nothing is executed and the process ends.
- "Process to reduce line feed code in HTML response" is added as an option. Click [here](/config#line-feed-code-removal-in-http-response) for details.

## v3.0.10(2019/12/12)
- Added option to not show latest version of dashboard. Click [here](/config#disable-latest-version-display-of-dashboard) for details. 
- Added processing to save execution log when executing API.
- Fixed a bug that history is not displayed properly when creating / updating custom data with API. Click [here](/patch/api_revision) for details.
- Fixed a bug that workflow parameters were not displayed correctly in workflow email notifications.
- Other minor fixes.

## v3.0.9(2019/12/09)
- Disable "Process to reduce line feed code in HTML response". Some problems occurred, such as the line break in the text editor could not be done.
- Improve performance when users belong to multiple organizations.

## v3.0.8(2019/12/07)
- Support uploading files to other services (FTP, SFTP, AWS S3, Azure Blob) instead of local server. Click [here](/additional_file_saveplace) for details.
- Supports Web server redundancy.
- Added IP filter setting function. Executable IP addresses can be registered as whitelists on the Web screen and API. Click [here](/additional_ip_filter) for details.
- Add workflow and notification function to API.
- Added custom data search (column specification) to API.
- Added "expand" option to collectively retrieve child data list in some APIs.
- Options added to some APIs.
- Added processing to reduce line feed code in HTML response.
- Add "Before Workflow Execution" and "After Execution" to trigger type in "Trigger" of plugin.
- Fixed a bug that the search value by the magnifying glass remained when the filter was executed after searching by the magnifying glass in the custom data list.
- Add processing to delete uploaded template file.
- Added automatic testing of some functions.
- Other minor fixes.

## v3.0.7(2019/11/29)
- Fixed an issue where an error may occur when saving custom data when the custom column is a user.

## v3.0.6(2019/11/28)
- Fixed a bug that file download was not completed normally.

## v3.0.5(2019/11/28)
- Fixed an issue where an error occurred when opening the dashboard setting screen after deleting a view on the dashboard.
- When one-many form has automatic calculation and-+ button at the same time, when the-+ button was clicked, the automatic calculation was executed on another line.
- Fixed a bug where unexpected error occurred when clicking a button in plug-in "Trigger".
- Fixed a bug that the form could not be sent if the column type was required in "Text Editor".
- Fixed the problem that the selected item is not displayed correctly when the setting is displayed again after saving on the setting screen of the calendar view.
- Fixed missing multilingual translations, and added command to get list of untranslated items.
- Other minor fixes.

## v3.0.4(2019/11/25)
- Added a setting that is automatically shared to the login user's organization when saving custom data. Click [here](/organization#kyouyu_jidou) for details.
- Added the setting of whether to refer to parent organization and child organization in sharing of organization of custom data organization when setting organization hierarchy. Click [here](/organization#kaisou_syurui) for details.
- Added [organization manual](/organization).
- Other minor fixes.

## v3.0.3(2019/11/22)
- Improved performance when exporting large amounts of data.
- Logic modification of timeout.
- Fixed a bug that search conditions are not displayed in custom view settings.
- Fixed a bug that the order page may be duplicated on the next page when orderby is specified in API of custom data list.

## v3.0.2(2019/11/20)
- Added processing to delete cache when listing.
- The URL number of characters that can be registered in the menu, the better to first install the Exment a modified.  
※ v3.0.1 to up to 50 characters to → 2000 characters, [here](/patch/menu_uri_length) we need your help with modification.
- Fixed a bug that data creator ID and updater ID were not registered when registering data by API.
- Fixed a problem that the menu is not displayed properly depending on the setting when displayed.

## v3.0.1(2019/11/15)
- Fixed a bug that template could not be output.
- Fixed a bug where an error occurred in multiple column primary key validation.
- Fixed a bug that the user / organization did not support the data linkage setting on the custom form setting screen.
- Fixed the problem that layout collapse occurred on data detail screen and edit screen. And smartphone optimization.

## v3.0.0(2019/11/13)
- **Added support for workflow function.** Click [here](/workflow_setting) for details.
- Supports multiple form settings. You can switch the usage form depending on the conditions.
- Added support for cache settings. Click [here](/additional_cache) for details.
- Change the display method such as ID and update date on the data detail screen and data edit screen.
- "Validation" added to plugin.
- Added a setting that does not perform page transition when clicking a row in the list.
- Performance improvement. Added processing to remove unnecessary white space etc. in HTML response.
- Changed to return error message and error code when an error occurs during API execution.
- Added a function to enable / disable import / export for each table. Expert mode setting is required.
- "Extended HTML" added to the form. Other values ​​can be embedded in HTML.
- Addition of memory release processing when exporting data.
- Fixed a problem that an error occurs when saving on the form setting screen when there is an n: n relation.
- Fixed a bug where saved values ​​were not selected and empty on the data edit screen when "Narrow options" was set to YES in column settings.
- Other minor fixes.


## v2.1.12(2019/11/02)
- Added a function to display an error when accessing with IE11.
- When importing data, fixed an error that may cause an error in "Choices (select from a list of values ​​in another table)".
- Fixed a bug that failed to export data when the first character is "=".
- Other minor fixes.

## v2.1.11(2019/10/28)
- Added option to hide "hidden fields" on data detail screen.
- Added option to prevent attachments from being deleted only by uploaders.
- Partially optimized processing during data import.

## v2.1.10(2019/10/25)
- Changed to duplicate the custom column from the default view if all views do not exist in the view list.
- Fixed a bug that data search could not be performed on the search form in the custom data list.

## v2.1.9(2019/10/17)
- Fixed a bug that data cannot be searched.

## v2.1.8(2019/10/16)
- Fixed a bug where a non-administrator user has no permission error when entering a URL to create new custom data in the menu.
- Fixed timeout issue when exporting large amounts of data.
- When importing data, if a custom column is a table reference, an error occurs if it is not a required item and data is not entered.
- Performance improvement. Reduced access to database.
- Other minor fixes

## v2.1.7(2019/10/02)
- Add password policy. Added a control to prevent registration of past passwords and a function to force password change after a certain date.
- Added filter function for only "empty (no value)" data in data list filter.
- "API usage" and "data search method (prefix / partial match)" can be changed from the system setting screen.
- Modified to be able to get the access token of the provider when performing OAuth authentication.
- Fixed a bug that required write permission for custom data list acquisition of API.
- Fixed a bug that error occurs when totaling by date / month / day of the week for date column.
- Fixed a bug that the sorting setting did not work properly on the dashboard screen in the data list display of the custom view.
- Fixed a bug that narrowing down within the same date when narrowing down "Create date / time" / "Update date / time" of data list.
- When importing data, if the custom column contained "Choices (select from a list of values ​​in another table)", "User", and "Organization", the performance was affected very slowly.
- Fixed a bug that "findKeys" was not executed correctly when "customKey" was "User" or "Organization" when creating / updating custom data of API.
- Other minor fixes

## v2.1.6(2019/09/24)
- Fixed a bug where values ​​were not saved properly when "Allow multiple columns" was selected.

## v2.1.5(2019/09/20)
- Fixed a bug where the operation log might not be displayed.
- Addition of processing that generates an error when saving more than a certain number of records when creating new custom data of API.
- Correction of wrong key of setting value.
- Other minor fixes.

## v2.1.4(2019/09/18)
- Slack and Microsoft Teams support for notification destinations.
- Added a function to send a zip with password when sending a file with notification.
- Added the function to display as a percentage when the custom column is decimal.
- Added "Dashboard" and "Import" to plug-in types.
- Fixed internal processing of plug-in type "Trigger".
- Changed multiple plug-in types to be executed by one zip file.
- API settings can be changed from the screen.
- Added the function to display the operation log list in the administrator function. You can add from the menu.
- Added "count" and "orderby" to API custom data list acquisition.
- Supports batch creation of custom API data.
- Added support for changing the date display format.
- Modified so that the system administrator can change the created user view / user dashboard to the system view / system dashboard.
- Added a function to prevent user views or user dashboards from being created depending on the settings.
- Calculation formulas correspond to the total value of items in the child table.
- On the organization list page, change the hierarchy display to off by default. If you turn it on, please do this setting.
- Fixed a problem that occurred in data copy.
- Fixed the bug that the view that was displayed on the dashboard is always displayed when displaying the data list from the menu when the view was displayed on the dashboard.
- Fixed a bug that updating was not performed correctly when the primary key was changed during import.
- Fixed a bug that caused an error when editing the menu name on the menu screen.
- Fixed a bug where drag & drop could not be performed normally when "Add to all items" was performed on the form setting screen.
- Other minor fixes.

## v2.1.3(2019/09/09)
- Fixed a bug where a non-administrator user would see an error under certain conditions when viewing the user list.
- Corrected some wording in role group settings.

## v2.1.2(2019/09/06)
- Modified so that selection table can be selected as a candidate in "calculation" setting of custom column setting.
- Fixed a bug that was not required in the data form when custom column settings were "required" and "can be registered only once".
- Fixed a bug that the notification screen could not be opened when the table itself was deleted in the custom table for which notification settings were made. * If you have not opened it already, please execute [here](/patch/remove_deleted_table_notify).
- Other minor fixes

## v2.1.1(2019/09/03)
- Fixed a bug where an error may occur when checking notifications
- Fixed a bug that attachments cannot be sent by email notification

## v2.1.0(2019/08/24)
- Supports "script" and "style" plug-ins. Also, the specification change of the plug-in "Page".
- Supports batch update of data. Multiple data can be updated simultaneously from the check box on the list screen.
- Corresponds to the column width setting on the data list screen. Also supports screen display by horizontal scrolling.
- On the data list screen, added processing to shorten if the character string is too long.
- In the data view, if the custom column is "Choice (select from the list of values ​​in other tables)", the reference column can be displayed.
- Change the file path for uploading plugins and templates. Made changes in storage folder.
- Correction of copy processing bug when there is a parent-child relationship table in data copy setting.
- Remove packages required for two-factor authentication from dependencies (change to manual package installation method).
- Other minor fixes.

## v2.0.6(2019/08/22)
- Fixed a bug where the menu "Custom URL" does not show anyone other than the system administrator.

## v2.0.5(2019/08/20)
- Fixed the problem that an error occurs when the view is displayed depending on the input string when the custom column is "Editor", "Multiline text", etc.

## v2.0.4(2019/08/08)
- If the custom column is "User" "Organization" "Options (reference to other table)" and the number of cases is 100 or more, the option is not displayed in "Filter" of the data list.

## v2.0.3(2019/08/08)
- Added a setting to display the value of data saved in the past as input candidates when the custom column is "1 line text".
- Added setting that can be entered only once in custom column setting. Once entered and saved, it can no longer be edited.
- Change "User code", "Organization code" and "Mail key" to non-editable.
- When the custom column is "Choice (Table)", the setting to always search from the database without displaying the initial selection candidate is added.
- Enhanced validation, error message, and initial value settings when importing data.
- When exporting data, if the column type is "Image" or "File", change the method to output the URL to download the file.
- Change the way headings are displayed in dashboard charts.
- Add "include" and "do not include" in the display condition filter of custom view.
- Change javascript from ES5 to ES6.
- Add euro to currency.
- Supports Japanese language display of choice library.
- Fixed a bug where n: n relations could not be searched in the data filter.
- Fixed a bug that data export of 1: n relation was not performed correctly when exporting data.
- Fixed a bug that favicons are rarely displayed after login when registering favicons.
- Correction of a bug that an error occurs when sorting by parent table on the data list screen of the child table.
- Fixed a bug that all users are not displayed in the user list option of the form even if authority management is not used.
- Fixed a bug that some error messages are in English.
- Other minor fixes.

## v2.0.2(2019/08/01)
- If the custom column is "User", "Organization", "Choices (reference to other tables)", and the number of records is 100 or more, the data will not be displayed unless you have the editing authority of the reference table.

## v2.0.1(2019/07/31)
- Fixed a bug that the date, time, and date / time columns are registered with the current time even if they are registered in the blank.
- Fixed a bug that can be registered with a value other than date in date type and date / time type.
- Modified so that custom columns can be set as condition view in "User" and "Organization".
- Fixed a bug that was not displayed as an option even if "Browse all data" was set to YES in the custom table settings.
- Fixed a problem that the setting contents are not maintained at the time of a mandatory error in the 1: n form on the custom form screen.
- Other minor fixes

## v2.0.0(2019/07/26)
- Changed role / authority management method to role group management. Click [here](/role_group) for details.
- Added a function to display notifications in the upper right corner of the header. Click [here](/notify) for details.
- Added a reload button at the top right of the header.
- Added a function that can execute a notification when commenting / attaching to data.
- Added the ability to share data.
- Modified to be able to add data update notification on custom table creation screen.
- Changed to be able to set login user / department / role group settings on "User" edit screen.
- Changed to be able to set role groups on "Organization" edit screen.
- Add all views. Used in data search screen.
- Add a condition view. When the custom column is "Choices (select from a list of values ​​in another table)", the options to be displayed can be narrowed down by the condition view.
- Added the function to perform required checks on custom forms. Also, display optimization.
- When the custom column is "Date", the format at importing may be in "yyyy / MM / dd" format.
- Fixed a bug that import by CSV did not complete normally.
- Fixed a bug that restore may not be performed normally when uploading a restore file from the screen.
- Other minor fixes

## v1.4.2(2019/07/19)
- Fixed the problem of document attachment by data attachment and plugin.

## v1.4.1(2019/07/17)
- Fixed a bug that memory overflow error occurs when backup / restore file is large file.
- Fixed a bug that uploading files and images to child table does not work properly.

## v1.4.0(2019/07/11)
- Compatible with two-step authentication. Click [here](/login_2factor_setting) for details.
- Added the function to send an email from the data details screen to the target user or email address. Click [here](/notify) for details.
- Modified to be unable to log in for a certain period of time after a certain number of failed logins.
- Added the function to configure the SMTP setting of mail on the system setting screen.
- Support duplicate notification.
- Add email address, etc. to items that can be set as notification destination.
- Modified so that you cannot change your email address on the user settings screen.
- Fixed a bug where some screens could be deleted even for tables and columns installed in the system.
- Fixed a bug where only one item could be obtained on some screens even if multiple options were allowed.
- Fixed a bug that custom table could be deleted by check box on the screen.
- Changed to save .env file when backing up.
- Changed to replace some values ​​in .env file when listing.
- Fixed a bug that occurred when exporting / importing "chart" of dashboard.
- Other minor fixes.

## v1.3.4(2019/07/01)
- Fixed a bug where an error occurs when changing authority management from NO to YES in the system settings

## v1.3.3(2019/06/30)
- Data aggregation setting supports grouping by child table items.
- Data heading supports output of values ​​by parameter setting.
- When custom column is "1 line text", it supports validation by regular expression. ※ Expert mode setting is required.
- Changed to return to the list screen from the data edit screen or data detail screen while maintaining the filter while setting the filter on the data list screen.
- Fixed a bug that event of child table form does not work properly when relation is registered in parent-child relationship.
- Fixed a bug that Linux characters are garbled when Japanese names are included when saving images and files.
- Fixed a bug where custom columns could be grouped even in "time" in data view settings.
- Fixed a bug that system setting image and user banner could not be deleted.
- Fixed a bug that the thumbnail is not displayed when the custom column is "Image".
- Fixed a bug that some fields did not become read-only even if it was set to "display only" in form setting.
- Fixed a bug that [data link setting](/form) did not work properly.
- Fixed a bug that 500 error occurred when changing custom column type on custom column setting screen.
- Fixed a bug that the setting screen was not displayed when the plug-in setting was "Function".
- Other minor fixes

## v1.3.2(2019/06/28)
- Fixed a bug that the calendar view was not displayed

## v1.3.1(2019/06/27)
**v1.3.1 requires special steps. [Here](/patch/index_hyphen) in the procedure, please do the update.**
- Fixed a problem that data could not be saved properly when the search index was set to YES with the column name including a hyphen in the custom column settings.

## v1.3.0(2019/06/22)
- Supports simple installation. At the time of new installation, you will be able to configure settings from the screen.
- Distribution of update batch started.
- Added search function on custom data screen. Free word search can be performed for each table.
- Modified so that rows can be swapped with "↑" and "↓" buttons in custom view settings.
- Specification change to change table heading setting from custom table extension setting.
- Changed the extension setting of custom table so that it can transition from the data modification screen.
- Added a function to display the update history of Exment as a dashboard part.
- When displaying the list screen from data search, changed to be displayed in a narrowed state in advance.
- Modified to allow communication from outside server to be changed from the screen (can be changed from the system setting screen).
- Modified to be able to change the default number of display items for free word search and dashboard display (can be changed from system setting screen).
- Fixed the bug that the summary view was not selected when the summary view was selected in the dashboard data list.
- Other minor fixes

## v1.2.12(2019/06/22)
- Preparations for updating to v1.3.0 or higher (for convenience of version control system)

## v1.2.11(2019/06/20)
- When restoring data for which "Database" has not been checked in the backup settings, the restoration cannot be performed normally.

## v1.2.10(2019/06/15)
- In the group column of the aggregation view, it is possible to aggregate in units such as "every year", "every month", "every month, day", "every day".
- Added support for exporting summary views.
- Fixed so that data list can be displayed from "Calendar" and "Chart" of dashboard.
- Fixed a bug that the key column specification at the time of data import cannot be selected normally when the column type is user-department.
- Fixed the bug that the URL of the manual always becomes the dashboard when the prefix is ​​left blank from "admin".
- Other minor fixes

## v1.2.9(2019/06/13)
- Fixed a bug that the "parent organization" setting of the organization could not be set normally.
- Fixed the problem that the same result is displayed when searching for organizations.
- Fixed a bug that the view different from the selected view setting is displayed in the calendar view.

## v1.2.8(2019/06/11)
- Added processing to save backup destinations externally, such as FTP, SFTP, and Amazon S3.
- "Batch" function added to plugin.
- When importing data, added a function that allows you to specify the values ​​of "Customer ID", "Options (select from the list of values ​​in other tables)", "User", and "Organization" in the custom column of the reference destination
- Changed to display the maximum size when uploading files.
- Changed to delete unnecessary custom data table when restoring backup.
- Fixed an error when editing "chart" on dashboard.
- Other minor fixes

## v1.2.7(2019/06/04)
- Compatible with user dashboard. Non-admins can add their own dashboards.
- Supports user view. Non-admins can add their own views.
- Supports multiple unique keys. Can raise an error when all column values ​​are the same.
- Added view duplication function.
- List required, index and unique in custom column list.
- Fixed screen display logic of login user setting.
- When importing data, the values ​​entered in "Choices (register values ​​/ headings)", "Choices (select from a list of values ​​in other tables)", "YES / NO", "Choice of two values", and "Parent id" are automatically Function to convert the data.
- In the form, when there are two or more "selct_table" items in a row and they are in a parent-child relationship, narrowing down is performed when selecting a parent option.
- Added processing to input "delete me" in confirmation dialog when deleting table.
- Fixed a bug that filter conditions were not output even when performing a filter search in data output.
- Corrected the problem that the formula was not set correctly when "calculation formula" was modified again in custom column setting.
- Other minor fixes

## v1.2.6(2019/06/04)
- Fixed a bug that the column type was "integer", "decimal number" or "currency" and the value was not correctly aggregated when the value including comma was saved.

## v1.2.5(2019/06/01)
**※ Updating from v1.0.X or v1.1.X to v1.2.X requires special procedures. [Here](/update/v1_2) in the procedure, please do the update.**
- Fixed bug that MariaDB cannot be installed.

## v1.2.4(2019/05/26)
- Corrected the problem that a new installation could not start due to an error in the configuration file.

## v1.2.3(2019/05/25)
- Add "week" and "day" in calendar view.
- Added an option to automatically set the current date and time when creating or saving a new date, time, and date and time settings in custom columns.
- Added "Display Number" of the list for the whole system. When the list is displayed, the data of the set number is displayed.
- Added "Display Number" of list to view setting. When the view is displayed, the set number of data is displayed.
- Improved search performance for search from header.
- Changed to notify when comment / attach if notification setting for new creation / update of data.
- Changed to not notify the person who performed the action when notifying new data or updating data.
- Added a function to log executed SQL when saving "EXMENT_DEBUG_MODE = 1" in .env file.
- When displaying "Create user" and "Update user" in the view, the detailed information of the user is displayed in a dialog.
- Modified to return error message when authentication error occurs in API.
- When "Add to default view" is set to YES in custom column settings, the column is added to the last view displayed instead of the default view.
- Fixed the problem that the setting disappears when the "calculation" column setting of custom column is performed again.
- Fixed a bug that a permission error occurs when a user who is not a system administrator refers to another user.
- Fixed a bug that was unable to save correctly when using custom date and time in Linux environment.
- Fixed a bug that non-existent columns in the form are deleted when saving json type columns in the database.
- Other minor fixes.

## v1.2.2(2019/05/22)
- Fixed a bug where the time zone might not be valid.

## v1.2.1(2019/05/21)
- Fixed a bug where plug-in buttons might not be displayed properly.

## v1.2.0(2019/05/18)
- Supports calendar view. Data can be displayed in calendar format.
- Revised data structure for deletion. Change logical delete to physical delete in some tables.
- Fixed a bug that occurred when importing a template, etc. due to the above deletion key modification.
- Simplified initial setup.
- Pre-compliant with SQL Server (restricted. Currently backup / restore is not possible).
- Review the data display condition settings in the view settings. Correspondence to be able to select target data more appropriately.
- Corresponding to have the number of generations to keep during automatic backup.
- Support favicon (icon) display of site.
- Fixed multilingual omission.
- Fixed a bug that API authentication cannot be performed by anyone other than the administrator.
- Other minor fixes.

## v1.1.8(2019/05/15)
**※Updating from v1.0.X to v1.1.X requires special procedures. [Here](/update/v1_1) in the procedure, please do the update.**
- Due to the update of the related library (laravel-admin), the display of data and the "change form" that did not work properly were corrected.

## v1.1.6(2019/05/04)
- Fixed an issue where data details could not be displayed correctly when uploading plugins.

## v1.1.5(2019/05/03)
- Fixed a bug that PHP7.3 cannot be executed normally.

## v1.1.4(2019/05/02)
- Added comment function. Comments can be added to the saved data.
- Enhanced search function. If you have related data, you can view a list of that data.
- If the form is set in two columns, it will be displayed in two columns even on the data detail screen.
- Fix to be able to change the display order of custom tables and columns.
- Tables where custom columns are referenced in "Choices (select from list of values ​​in other tables)" cannot be deleted.
- Deleted the "unique column" setting of the database except for the suuid column (because problems frequently occurred when deleting data).
- Fixed versioning of css and js from the date and time of the call to the version of exment.
- Bug fix of input form when data is 100 or more.
- Fixed a bug that error display was not performed correctly when an error occurred during data import.
- Fixed dashboard design crash on Safari.
- Fixed a bug that occurred when repeating the page transition on the custom form screen.
- Fixed a bug that banner of login user cannot be deleted.
- Menu screen design modification.
- Other minor design fixes and bug fixes.

## v1.1.3(2019/04/17)
- Performance measures were taken. Reduced useless access to the database.
- Fixed an error when displaying parent data of table with parent table in view setting.
- Fixed the problem that the frame goes out when registering a logo larger than a certain size.

## v1.1.2(2019/04/16)
- Fixed an issue where logo could not be deleted in system settings.

## v1.1.1(2019/04/16)
- Fixed a bug that related data cannot be searched.
- Fixed a bug that an error occurs when rearranging data on the screen, when creating or updating user.
- Fixed bug where template search was not completed.
- Source code refactoring.

## v1.1.0(2019/04/15)
- Aggregate view support. Calculate and display the sum of the amount and numerical value based on the registered data.
- Graph display on dashboard.
- REST API fully open. Easy linkage with external systems.
- Supports URL subdirectories. URLs like " [http://foobar.com/sub](http://foobar.com/sub) " can be used.
- Increased data memory retention, reduced access to DB → improved performance.
- Many other minor corrections

## v1.0.12(2019/04/11)
- Fixed an issue where an error icon was displayed in Backup & Restore despite success.

## v1.0.11(2019/04/11)
- Modified so that users who do not have all data editing authority do not display the authority registration item when editing data.
- Review how to create URL endpoints to improve performance.
- Fixed bug where roles could not be deleted.
- Fixed a bug that an error occurs when "Create user" and "Update user" are specified in the data filter.
- Fixed a bug that "The latest version is available" is displayed on the TOP page even if the latest version is installed.
- Fixed a bug that the password change screen was not displayed on the user setting screen.
- Fixed a bug that email was not sent when automatically generating a password on the login user screen.
- Changed to display a message on the login user screen when an email is not sent due to incomplete email settings.
- Tooltips are displayed for some items in the list screen, such as backup screen icons, when the mouse is on the mouse. It is fully supported when v1.1.0 is supported.
- Pre-supported API. Specifications will be posted when v1.1.0 is released.
- Corrected some URLs from relative paths to absolute paths. It is fully supported when v1.1.0 is supported.
- Other minor fixes.

## v1.0.10(2019/03/27)
- Added PDF format to document output (manual will be revised soon).
- Fixed a problem that did not work with PHP7.3.
- Added rules so that up to 10 custom column search indexes can be registered for each table.
- Added optional mandatory check on custom column registration screen.
- Fixed so that only image can be selected in column type "Image" of custom column.
- Fixed a problem that "Data linkage setting" of custom form could not be registered normally.
- Changed so that if there is data registered as a table option when deleting data, it cannot be deleted.
- Fixed a problem where a script error occurred on the initial setting screen.
- Fixed an issue where a system error occurred when obtaining the latest version information of Exment failed.
- Addition of a mode that does not connect to an external server.
- Fixed an issue where the "exment: install" and "exment: update" commands did not correctly distribute public, lang, and views folders.
- Delete unused classes (including classes used in the implementation verification. I'm sorry).
- Other, refactoring, etc.

## v1.0.9(2019/03/14)
- Added exment: update command. Reduced commands that need to be executed when updating.
- Reduced commands required when installing Exment.
- Fixed a bug that occurred when multiple permissions were set in the permission setting.
- Modified internal processing of authority setting (change of class name, etc.).
- Added a link to the manual located on the page.
- Remove manual pages and images from the package. Manuals have been moved to another package.
- Other minor fixes.

## v1.0.8(2019/03/08)
- Changed to be able to set the number of form lines when custom column is "Multiline Text" or "Editor".
- When creating a new table, redirect to the custom column page of the table.
- Modified to display a message on the system administrator's dashboard when there is an update.
- Modified to be able to output parent table data when outputting data.
- Fixed a bug where relations could be set indefinitely (example: If you set "Organization → User → Organization", you will not be able to start).
- Fixed a bug where data copy settings could not be deleted.
- Fixed an issue where some environments did not complete successfully during backup.
- Other minor fixes

## v1.0.7(2019/02/17)
- Fixed a bug that 404 occurs on the backup page when changing the route from "admin".
- Fixed an error that caused an error after deleting a table.
- Fixed a bug that custom columns and forms cannot be deleted.
- Fixed update history (revision) logic.
- Other minor fixes

## v1.0.6(2019/02/05)
- Fixed a bug that the default view includes "Delete date".
- Fixed broken design of dashboard.
- Added a function that can be added to the menu at the same time when creating a new table.
- Added the ability to add columns to the default form and view at the same time a new column is created.

## v1.0.5(2019/01/28)
- Fixed a bug that menu settings could not be set normally

## v1.0.4(2019/01/16)
- Fixed a problem that some templates cannot be imported correctly when importing templates

## v1.0.3(2019/01/10)
- Fixed an issue where custom forms could not be saved properly

## v1.0.2(2019/01/09)
- Fixed a bug that an error occurs when the column type of the custom column is "decimal" "currency", "numeric comma character string" is set to YES, and if you try to save a value of 4 digits or more in the item
- Added the function to display version information on the system
- Other minor fixes

## v1.0.1(2019/01/08)
- Fixed bug where password reset could not be performed

## v1.0.0(2019/01/07)
- Official release