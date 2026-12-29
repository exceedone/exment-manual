# Command list
A list of the main commands available in Exment.  
It includes commands used inside the system and commands for development.  
Where an item has a link to a detailed explanation, please check the linked page too.

## Installation / Update

### Install

This is a command to install Exment manually.  
Please check [here](/quickstart_manual) for details.  
※Installation needs other work besides this command. When you install, basically follow the steps of the page linked above.

```
php artisan exment:install
```

### Update
This is a command to update Exment manually.  
Please check [here](/update) for details.  
For what to run on each version, see [Updating Exment](/update_vs_upgrade).  
※An update needs other work besides this command. When you update, basically follow the steps of the page linked above.

```
php artisan exment:update
```

From 7.3.12 and 7.2.16, it goes on without asking. To run an earlier version from a script or cron, see [Updating Exment](/update_vs_upgrade).

### Publish css / js files, etc.
Publishes the set of css, js and image files, configuration files, etc. in the package to the default paths of laravel.

```
php artisan exment:publish
```

### Initial file / folder settings when setting up the server
Mainly for a Linux environment. Sets the owner and the permissions of the files and folders required to run Exment.  
Please check [here](/server?id=automatic-generation-of-initial-folders) for details.  

```
php artisan exment:setup-dir {--user=} {--group=} {--easy=0} {--easy_clear=0}
```

### Check system requirements
Checks whether the system requirements for running Exment are met, such as the PHP version, the PHP extensions and the write permissions of the folders, and displays the result.  
For details, see "Check system requirements" [here](/server).

```
php artisan exment:checkrequire
```

### Check forms and views broken by a template import
On a site that, up to 7.3.5, imported the same template again (with other table names), the forms and views of the earlier table may have moved to the new table, and their columns may be lined up two or three times. The administrator of such a site should run the following command after updating to 7.3.6 or later.

```
php artisan exment:check-template-views {--fix} {--table=table_name}
```

- `php artisan exment:check-template-views` only checks; it changes nothing. For each table, it shows the rows that point to a column of another table, the rows where the same column is repeated, and the tables with columns that have no form or no "All data" view (system tables are not shown; when a form or view of another table holds the columns of such a table, it is shown as where its form or view probably is). When there is no problem, it shows "No problems found."
- With `--fix`, it fixes only what can be fixed safely. It deletes the rows that point to a column of another table and the repeated rows (the first one is kept), and creates the missing forms and "All data" views in the same way as for a new table. What it fixed is shown on the screen and written to the log. Take a backup first. `--table=table_name` limits it to one table.
- Forms and views that moved to the new table are not moved back to the original table, because it is not clear which table they belonged to. They are shown as "needs a person" (something a person must check), with their number, their name and the table they probably came from. After `--fix` they are no longer shown, so keep what was shown, and if needed, make the forms and views again in the original table.



## Data import / export / data deletion

### Data export
Exports data from a command.  
Please see [here](/data_cmd_import_export?id=data-export) for details.

```
php artisan exment:export (table name)
```

### Data export (chunk mode)
Exports data (chunk mode, split output) from a command.  
Please see [here](/data_cmd_import_export#export_chunk) for details.

```
php artisan exment:chunkexport (table name)
```


### Data import
Imports data from a command.  
Please see [here](/data_cmd_import_export?id=data-import) for details.

```
php artisan exment:import {folder name}
```


### Data import - Import attachments for images and file columns
You can register attachments in a batch in the columns of the Exment custom column types "Image" and "File".  
Please see [here](/data_cmd_import_export#import_file) for details.

```
php artisan exment:file-import {folder name}
```


### Data import - Document (Attachment) List
You can register files in a batch in the documents (attached files) of the specified custom data.  
Please see [here](/data_cmd_import_export#import_document) for details.

```
php artisan exment:document-import {folder name}
```


### Large amount of data batch input
Inserts a large amount of data in a batch from a command.  
Please see [here](/data_bulk_insert) for details.

```
php artisan exment:bulkinsert {folder name}
```


### Refresh custom data
Refreshes (deletes in a batch) the custom data registered in Exment.  
Use it, for example, when you want to delete the test data and keep only the table definitions.  
<span class="red">Note: deleted data cannot be brought back. Make a [backup](/backup) first.</span>  
Please check [here](/refresh_data) for details.

```
php artisan exment:refreshdata
```


### Refresh custom data (specified table)
Of the custom data registered in Exment, refreshes (deletes in a batch) the data of the specified table.  
Use it, for example, when you want to delete the test data and keep only the table definitions.  
<span class="red">Note: deleted data cannot be brought back. Make a [backup](/backup) first.</span>  
Please check [here](/refresh_data) for details.

```
php artisan exment:refreshtable (table name)
```


### Delete operation logs
Deletes the data of the [operation logs](/logs). You can specify the following options.

- --keep-days=(Number of days. Deletes the operation logs older than 0:00 of the day the specified number of days ago (with 1: those before 0:00 of yesterday). Specify an integer of 1 or more. If not specified, all operation logs are deleted)
- --force(If specified, runs without displaying the confirmation message before deletion)

<span class="red">※Please note that all operation logs are deleted if "--keep-days" is not specified.</span>  
※In an environment where the confirmation message cannot be displayed (cron, etc.), nothing is deleted unless "--force" is specified.

```
php artisan exment:log-clear {--keep-days=} {--force}

# To delete the operation logs older than 180 days without displaying the confirmation message
php artisan exment:log-clear --keep-days=180 --force
```


### Numeric index of number columns
(v7.3.15 or later)  
Adds a numeric column and its index to each number column (integer, decimal, currency; single value) that has the search index. Sorting by a number column and range filters on it then use the index and become faster. It works on MySQL 8.0 and later and MariaDB 10.11 and later (on older versions and SQL Server it refuses, and the sort stays as before).

- {table}(Table name or table ID. For every table, give --all instead)
- --column=(Column name. Can be given more than once. If omitted, every number column of the table that has the search index)
- --dry-run(Shows the rows and the time to expect per column, and changes nothing)
- --drop(Removes the numeric columns and indexes that were added)
- --allow-lock(When the server refuses to make the index while writes go on, makes it with the table locked. Use it at a quiet time)

<span class="red">※Start with "--all --dry-run" to check the columns and the time to expect.</span>  
※The index is made while writes go on. A busy table is skipped; run the command again later.  
※A number column whose search index is turned on in v7.3.15 or later gets the numeric column at once. Columns that had the search index before get it only from this command.  
※With the numeric column, the REST API also sorts the column as numbers and compares `gt`, `gte`, `lt` and `lte` as numbers. To bring the old behaviour back, write `EXMENT_SORT_NUMBER_CAST=true` in `.env`, or run with `--drop`.

```
php artisan exment:index-numeric {table?} {--column=*} {--all} {--dry-run} {--drop} {--allow-lock}

# To check what would change on every table
php artisan exment:index-numeric --all --dry-run

# To run it on every table
php artisan exment:index-numeric --all

# To run it on one table
php artisan exment:index-numeric <table name>
```







## Backup / Restore

### Backup
Runs an Exment backup. It does the same as the backup function run from the screen.  
Please see [here](/backup?id=backup_command) for details.  

```
php artisan exment:backup
```

### Restore
Runs an Exment restore. It does the same as the restore function run from the screen.  
<span class="red">Note: the current data is replaced with the contents of the backup.</span> With `--backup-first`, a backup of the current data is made first.  
Please see [here](/backup?id=restore_command) for details.  

```
php artisan exment:restore (zip file name)
```


## Batch Schedule
### Plugin batch execution
Runs a batch registered in Exment.  
Specify the plugin to run by the plugin ID ("1" in the example below), by "--name=(plugin name)" or by "--uuid=(uuid of the plugin)".  
Please check [here](/plugin_quickstart_batch) for details.

```
php artisan exment:batch 1
```


### Schedule execution
Runs the jobs according to the scheduler registered in Exment.  
Please check [here](/additional_task_schedule) for details.

```
php artisan exment:schedule
```


### Execute notification (elapsed time)
Runs a notification whose Notify Trigger is "The Passage of Time" immediately, regardless of its "Notification Time" setting.  
Specify the notification by its ID, by "--name=(Notify Name)" or by "--suuid=(suuid of the notification)".  
※A notification whose Active Flg is NO is also run.  
Please check [here](/notify) for details.

```
php artisan exment:notify {id?} {--name=} {--suuid=}

# Example: run the notification whose ID is 3
php artisan exment:notify 3
```


### Execute notifications (elapsed time) according to the notification time
Of the notifications whose Notify Trigger is "The Passage of Time" and whose Active Flg is YES, runs those whose "Notification Time" matches the current time (hour).  
※Normally you do not need to run this command by itself, because "Schedule execution" (exment:schedule) does the same process.

```
php artisan exment:notifyschedule
```


### Safety check (checking earthquake information)
Gets earthquake information and, if there is an earthquake that meets the conditions for automatic sending, sends a [safety check](/safety_check).  
It is run every 5 minutes (the default; `EXMENT_SAFETY_CHECK_WATCH_INTERVAL` changes it) by the [task schedule](/additional_task_schedule).  
※Nothing is run when "Auto-send on Earthquake" in the system setting is NO.

```
php artisan exment:safetywatch
```



## Full-text search engine (Meilisearch)
These are the commands for when you use the full-text search engine "Meilisearch".  
Please check [here](/additional_meilisearch) for details of each command.

|Command|Description|
|---|---|
|php artisan exment:meili-index {--fresh} {--force}|Creates the index from the contents of the database. If "--fresh" is specified, the whole index is created again. Please check [here](/additional_meilisearch?id=recreating-the-index) for details.|
|php artisan exment:meili-reconcile {--dry-run} {--table=}|Repairs the difference between the database and the index. Please check [here](/additional_meilisearch?id=repairing-the-difference) for details.|
|php artisan exment:meili-settings {--show}|Applies the index settings (language, synonyms, stop words, etc.). If "--show" is specified, the current settings are displayed. Please check [here](/additional_meilisearch?id=reflecting-only-the-settings) for details.|
|php artisan exment:meili-health {--failed}|Displays the connection status with Meilisearch and the number of registered documents. If "--failed" is specified, the number of jobs waiting to be synced and the number of jobs that failed to sync are also displayed.|
|php artisan exment:meili-search (keyword) {--limit=10} {--table=} {--highlight} {--facets}|Searches with Meilisearch and displays the search results and the processing time. This is a command for checking the operation. Please check [here](/additional_meilisearch?id=operation-check) for details.|



## Others for development

### Exment Version
Displays the version of Exment that is currently installed.

```
php artisan exment:version
```


### Password reset
Resets an Exment login password from a command.  
Please check [here](/login_setting?id=password-reset-command) for details.

```
php artisan exment:resetpassword --email=(target user's email address) --password=(new password)
```

### List API clients
Displays the list of the clients registered in the [API settings](/api). For each client, the name, the type, the user ID, the Client ID, the Client Secret and the redirect URL are displayed.  
<span class="red">※The Client Secret is displayed. Handle the output with care.</span>

```
php artisan passport:clientlist
```

### Resetting workflow data
You can reset the data of a workflow in progress. Run it when a workflow cannot proceed for some reason.  
<span class="red">Note: the history of the actions is deleted too and cannot be brought back. It runs at once, without asking.</span>  
Please check [here](/workflow_execution?id=resetting-the-workflow-of-data) for details.

```
php artisan exment:workflow-clear (table name) (ID)
```


### Issuing a LINE link code
Issues a link code and a link URL (deep link) for linking the LINE account of the specified user.  
Open the link URL on a smartphone that has added the LINE Official Account as a friend, and send the message shown. The link is then complete.  
※Normally, each user should link their own account on the [LINE integration](/line?id=linking-a-line-account) screen.  
※For "user ID", specify the ID (number) of the user data, not the user code.  
<span class="red">※If you run this command for a user who has already linked a LINE account, the current link is removed.</span>

```
php artisan exment:line-linkcode (user ID)
```



### Test data creation
Creates a set of Exment test data.  
<span class="red">Note: this deletes every table of the database and installs again. Not only the data but also the table settings, users and system settings are deleted. Do not run it on a site in use.</span>

```
php artisan exment:inittest
```


### Email sending test
Does an email sending test according to the email settings set in Exment.  
Please check [here](/mailsend_setting?id=execute-from-command) for details.

```
php artisan exment:notifytest --to=(mail destination)
```

### Language file support omission confirmation
Checks for languages and words in the Laravel language files that are not yet reflected in the package.

```
php artisan exment:checklang
```


### Data patch
This command is run when the data registered in the database needs to be corrected.  
※Basically, it is run automatically when the data is updated.  
※For the actions, please check the source "src/Console/PatchDataCommand.php" directly.

```
php artisan exment:patchdata {action}
```



### Database connection check
Checks whether the database is connected.  
Prints "Connected" and exits with code 0 if connected; prints "Not Connected" and exits with a non-zero code (1) if not connected.  
(From v7.3.13. Up to v7.3.12 it was the other way around: 1 if connected, 0 if not.)

```
php artisan exment:check-connection
```
