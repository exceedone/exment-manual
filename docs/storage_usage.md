# Storage usage
A page to see how the storage of the site is used (the database, attachments, backups, logs, temporary files and others) and to delete the old temporary files a process left behind. Open it from "Admin: Tools" → "Storage usage" (on a site updated from v7.3, "Settings: System" or "Admin Setting" → "Storage usage" until you arrange the menu into the groups of 8.0; the URL is `/storage_usage`).

* This page is available in Exment v8.0.0 and later.  
* Only system administrators can open this page.

## Getting started
1. In [Feature Management](/feature), turn on "Storage usage" (key `storage_usage`) and press [Save]. It is off at first. While it is off, it is not in the menu and opening its URL does not work either (404).
2. Open "Settings: System" → "Storage usage". The menu item is right after "Log Management".

## Breakdown

![Storage usage](img/storage_usage/storage_usage1.png)

The storage the site uses is shown by these items, with their sizes and the total.

| Item | What it is |
| --- | --- |
| Database | The data and the indexes of the tables together. |
| Attachments | The attachments of records and the files of file and image columns. |
| Backups | The backup files kept. |
| Plugins and templates | The files of the plugins and templates installed. |
| Logs | The log files of the application. |
| Temporary files | Files made during an import, an export, a backup or an upload (see "Temporary files" below). |
| Other (cache, sessions, ...) | The files in none of the items above. |

- **Database**: the sizes are read from `information_schema` on MySQL and MariaDB, and from the system tables on SQL Server. When the privilege to read them is missing or the database does not give them, the page says so. The other items are still shown.
- **Folders on the server**: PHP walks the folders and counts the sizes. Links (symbolic links) are not followed.
- **Object storage** (S3, Azure and others): the files are counted from their list. A folder name with ":" is a folder of an object storage.
- With very many files, the count stops at a time limit (8 seconds) and an entry limit (300,000), and what could be counted is shown as "only what could be calculated in time". The actual size may be larger.
- The result is kept for 10 minutes. [Calculate again now] calculates it again at once.

Under the breakdown, the page shows the **largest tables (top 10)** and the **largest folders (top 10)**. The rows of a table are an estimate from the statistics of the database.

## Temporary files
These 4 folders are shown as "temporary files", each with its size, number of files, oldest file, the part that can be deleted, and its largest entries.

| Folder | What it holds |
| --- | --- |
| `admin_tmp` | Working files (import, export, backup, restore) |
| `tmpupload` | Uploads not saved yet |
| `public_form_tmp` | Files of public forms not sent |
| `ai_ocr_temp` | Files read by AI-OCR not saved yet (only when the attachments are on the server and this folder exists) |

When a process stops midway (a time or memory limit, a stopped worker...), these files can remain and keep using the disk.

## Deleting the old temporary files

![Confirming the deletion of old temporary files](img/storage_usage/storage_usage2.png)

Press [Delete the old temporary files (about ...)] and confirm. <span class="red bold">Deleted files cannot be brought back.</span>

Only what meets all these conditions is deleted:

- **Only inside the 4 folders above**: files in other folders are not deleted. Saved backups, attachments and data are never deleted. Each folder must be a real folder (not a link) inside `storage/` or the folder of the attachments on the server.
- **Only files not changed for a while**: at first, files not changed for 24 hours (1440 minutes) or more, so the files of an import, an export or a form being filled are kept. Change the time with `EXMENT_STORAGE_TMP_MIN_AGE_MINUTES` (minutes) in `.env` (not less than 60).
- **Links are neither followed nor deleted.**
- **The files of a running backup or restore are not deleted**: while a backup or a restore is waiting or running, nothing in `admin_tmp` is deleted. Press the button again after it ends.

After the files, the folders left empty are deleted too. The 4 folders themselves and `.gitignore` / `.gitkeep` are kept. When the deletion does not finish in time, the page says so; press the button again to go on.

```
EXMENT_STORAGE_TMP_MIN_AGE_MINUTES=1440
```

## Operation log
A deletion is written to the [operation log](/log_management) with the path `storage_usage/clean`: for each folder, the number of files and the bytes deleted, what was kept, whether a backup or a restore was busy, and whether it finished in time. The names of the files are not written.

## For applications built on Exment
`CoreExtensions::addStorageUsageSection(Closure)` adds a section at the top of this page (the quota bar of a SaaS, for example). The closure receives the breakdown and returns an HTML string.
