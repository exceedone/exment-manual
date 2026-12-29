# Backup and Restore (SQL Server)
These are the steps to back up and restore (put back) the Exment data by hand when the database is SQL Server.  

## Overview
If you are using SQL Server, you cannot back up and restore from the Exment screen. Do the following two by hand.

| Target | How |
| ---- | ---- |
| Database | Back up and restore with Microsoft SQL Server Management Studio (SSMS) |
| Files (the four below) | Save each folder to another place with Explorer or similar. Put them back when needed |

- Plugin files
- Attachments
- Log files
- Setting files

<figure class="dg" data-dg="bsql_what" role="group" aria-label="What to back up with SQL Server">
<div class="dg-row">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-data"></i>1. Database</div>
<div class="dg-node c-blue"><i class="dg-i i-window"></i><div class="dg-t"><b>Back up with SSMS</b><small>You cannot do it from the Exment screen</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-file"></i><div class="dg-t"><b>The .bak file</b><small>Check that it has been made</small></div></div>
</div>
<div class="dg-group c-violet"><div class="dg-title"><i class="dg-i i-folder"></i>2. Files</div>
<div class="dg-node c-violet"><i class="dg-i i-folder"></i><div class="dg-t"><b>Copy the whole folders</b><small>Attachments, plugins</small><small>Logs, settings, .env</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-download"></i><div class="dg-t"><b>Another folder or external media</b><small>With Explorer or similar</small></div></div>
</div>
</div>
<div class="dg-foot box">The attachments and plugins go together with the data in the database. Back up both at the same time.</div>
<figcaption>You need both the database and the files</figcaption>
</figure>

## Database backup
This is the procedure for backing up SQL Server.  
You can run it at any time.  

- Start Microsoft SQL Server Management Studio (SSMS).  
**Note: be sure to log in as a member of the sysadmin server role, or of the db_owner or db_backupoperator database role.**
![Backup screen](img/backup/sqlserver1.png)  

- Right-click the database to back up and select Tasks → Back Up.  
![Backup screen](img/backup/sqlserver2.png)  

- On the Back Up Database screen, select "Backup type: Full" and click Add for the backup destination.  
![Backup screen](img/backup/sqlserver3.png)  

- The Select Backup Destination dialog appears. Decide a folder and a file name you like and click the OK button.  
![Backup screen](img/backup/sqlserver4.png)  

- Return to the Back Up Database screen and click the OK button. The backup starts. When it is finished, a message appears.   
![Backup screen](img/backup/sqlserver5.png)  

- Check that a backup file (.bak) has been made in the backup destination you decided.

## Backup of various files
The following files are in fixed folders on the server. Using Explorer or similar, save each folder to another folder or to external media.
  
~~~
Plugin files     : (Project root directory)/storage/app/plugins
Attachments      : (Project root directory)/storage/app/admin
Archive files    : (Project root directory)/storage/app/data_archive (if you use [Data archive])
Log files        : (Project root directory)/storage/logs
Setting files    : (Project root directory)/config
.env file        : (Project root directory)/.env
~~~
    
**Note: the .env file holds important Laravel settings. We recommend backing it up. But do not replace it as it is when restoring**.

## Database restore

<figure class="dg" data-dg="bsql_restore" role="group" aria-label="Order of the restore">
<div class="dg-row">
<div class="dg-node c-red h main"><i class="dg-n corner">1</i><i class="dg-i i-data"></i><div class="dg-t"><b>Back up the current state</b><small>The database and the files, under another name</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h"><i class="dg-n corner">2</i><i class="dg-i i-check"></i><div class="dg-t"><b>Check the file name and date</b><small>And that nobody is using Exment</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-restore"></i><div class="dg-t"><b>Restore the database</b><small>With SSMS</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">4</i><i class="dg-i i-folder"></i><div class="dg-t"><b>Put the files back</b><small>Those backed up at the same time</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">5</i><i class="dg-i i-update"></i><div class="dg-t"><b>If the version differs, update</b><small>php artisan exment:update</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Save the log files under another name</b><span class="dg-chips"><span>Good</span></span><small>The current logs are kept</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>Replace .env as it is</b><span class="dg-chips"><span>Avoid</span></span><small>It holds important settings</small></div></div>
</div>
<figcaption>A restore removes the data entered after the backup. Always start with step 1</figcaption>
</figure>

This is the procedure for restoring a SQL Server backup.  
Be sure to check that no users are using Exment before you do this.  

<span class="red bold">When you restore, the current data is replaced with the data at the time of the backup. Data entered or changed after the backup is lost.</span>

Before you restore, do the following.

1. **Take a backup of the current state.** Save both the [database backup](?id=database-backup) and the [backup of various files](?id=backup-of-various-files) above under a different name. If something goes wrong, restore it to return to the current state.
2. **Check the name and date of the file to restore, and the name of the database to restore to.**

- Start Microsoft SQL Server Management Studio (SSMS).  
**Note: be sure to log in as a member of the sysadmin or dbcreator server role, or as the database owner (dbo).**
![Backup screen](img/backup/sqlserver1.png)  

- Right-click the database to restore and select Tasks → Restore → Database.  
![Backup screen](img/backup/sqlserver6.png)  

- On the Restore Database screen, select "Source: Device" and click "..." to open the Select backup devices dialog.  
![Backup screen](img/backup/sqlserver7.png)  

- Click the Add button. The Locate Backup File dialog appears. Select the backup file you want to restore and click OK.  
![Backup screen](img/backup/sqlserver8.png)  

- Check that the selected file has been added to the Select backup devices dialog, and click OK again.  
![Backup screen](img/backup/sqlserver9.png)  

- You return to the Restore Database screen. Select "Select a page: Options" to open the Options tab. Check "Restore options: Overwrite the existing database" and "Server connections: Close existing connections to destination database", and click OK.  
![Backup screen](img/backup/sqlserver10.png)  

- When the restore is finished, a message appears.  
![Backup screen](img/backup/sqlserver11.png)  


### Notes on Restoration
- If the version of Exment at the time of the backup and the version of Exment installed now are different, the database must be updated after the restore.  
Example: Version at the time of backup: v1.1.6 Current version: v1.2.0 → the database must be updated  
In that case, run the following command after the restore.  

~~~
php artisan exment:update
~~~
    
**Note: a database backed up with a newer version of Exment cannot be restored to an older version of Exment**.


## Restore of various files
Using Explorer or similar, put the saved files back folder by folder.  

- Plugin files and attachments are linked with the data in the database. Restore the ones backed up at the same time, together with the database.
- We recommend that you do not overwrite log files as they are, but save them with a different name in the same folder.
- When you restore to another server, set `APP_KEY` in the `.env` of that server to the same value as in the former `.env`. If you use column encryption, set `DATA_ENCRYPTION_KEYS` to the same value, too. With different values, encrypted data cannot be read.
  
~~~
Plugin files     : (Project root directory)/storage/app/plugins
Attachments      : (Project root directory)/storage/app/admin
Archive files    : (Project root directory)/storage/app/data_archive (if you use [Data archive])
Log files        : (Project root directory)/storage/logs
Setting files    : (Project root directory)/config
~~~

## Do not use the data archive (SQL Server)
With the present version, data stored with [Data archive] cannot be restored when the database is SQL Server. **Do not use the archive until a corrected version is out.** The data is still in the archive files, even when the screen says "The archive file is not there." We plan to correct this in a later version. After the update to the corrected version, the data can be restored from the archive files you have now.

- Clear the days in "Archive automatically (older than days)" for every source and press [Save]. For the data of a table, open [Change the settings] in the list, clear the days there and press [Save]. While days are left, rows are archived every night.
- Keep the archives you already have; do not put them in the trash ([To the trash]) either. For those already in the trash, press [Back from the trash] before the day in "Purged on".
- Copy the folder of the archive files (`storage/app/data_archive`) in your backups too.
