# Thinning of versions
When you replace an attachment or a file of the file server, the earlier file stays as an "older version". The thinning of versions removes these older versions little by little every night by the rules you set (a policy), to keep the storage small (it works like the "version history limits" of SharePoint).

* This feature is available in Exment v7.3.3 or later.  
* It is off at first. Nothing is removed and it is not in the menu until a system administrator turns on "Automatic thinning of older file versions" in [Feature management](/feature).  
* Only the system administrators use it.

## How it works
- Every night (04:25), the older versions the policy no longer needs go to the **trash**. A version in the trash is not in the list of older versions and cannot be opened.
- After a set number of days in the trash (30 at first), they are deleted for good, with their files. Until then they can be put back.
- These versions are never removed, by any policy:
  - the current version (the one the file server uses now)
  - the newest older version
  - a version marked "keep"
  - the versions of a file under a legal hold, or still in the retention period, in the file server
- The number removed in one night has a limit (2,000 versions at first). When there are more, it goes on over several nights.

## The page of the thinning of versions
Open "Settings: System" → "Thinning of versions" (the URL is `/admin/version_thinning`).

### Policy
The policy of the whole site.

![The page of the thinning (policy)](ja/img/version_thinning/top.png)

| Item | Description |
|---|---|
| Mode | One of the three below |
| Count | The number of older versions kept in the mode "By count" |
| Days | In the mode "By age", versions older than this are removed. 0 removes none |
| Maximum | The most older versions kept for one file. When a file is replaced, the ones beyond it are deleted for good at once (they do not go to the trash and cannot be brought back) |
| Removed in a night | The most versions moved to the trash in one night |
| Days in the trash | After this many days, they are deleted for good with their files |
| Days before a cheaper S3 class | Shown only when the files are on S3. See "The cheaper storage of S3" below |

Modes:

| Mode | Versions kept |
|---|---|
| Automatic (recommended) | Dense for the recent ones and sparse for the old ones: all within 30 days, one an hour up to 60 days, one a day up to 180 days, one a week before that |
| By count | The newest "Count" |
| By age | Only those newer than "Days" |

When you save a policy that removes more versions than now, it first shows how many will be removed. Check the number, tick the box, and save again.

### Policies of the tables
A table can have its own policy over the one of the site. For example, the table of contracts keeps all its older versions.

![Policies of the tables](ja/img/version_thinning/tables.png)

| Choice | Behavior |
|---|---|
| As the site | Follows the policy above |
| Keep all | The older versions of the attachments of that table are never removed (and have no maximum) |
| Automatic, By count, By age | A policy of that table only (its own count, days and maximum) |

The policy of a table goes into a template with the settings of the table.

When several tables are saved at once, the check comes up whenever a version that stays now would be removed, even if another table is made looser in the same save.

### Preview (dry run)
"Preview" shows first how many versions of how many files, and how much storage, the policy of now would remove (and how many nights it takes). Nothing changes. Attachments and the file server are counted apart. When nothing would be removed, it says "No version would be removed."

![Preview](ja/img/version_thinning/preview.png)

"Run now" runs the night's work once, now.

### Trash
Shows the number of versions in the trash and the day the oldest one is deleted for good. "Bring all back from the trash" returns them all to the lists of older versions.

### Storage
How much storage the older versions use. It is counted every night, and also by "Count now".
- The number and size of the older versions of attachments and of the file server, and of those in the trash
- The size by table, by workspace and by who made them (largest first). "Unknown" is for versions whose maker is not recorded, or whose user is deleted for good
- A record by month (versions moved to the trash and their size, deleted for good, put back)

![Storage](ja/img/version_thinning/storage.png)

The sizes of older versions made before v7.3.3 are read a little every night. Until that ends, the number of "versions whose size is not read yet" is shown.

### Record
The record of the nights, and of the runs and the putting back done by hand (when, how many, how much, who). The column "By whose policy" shows by which policy the versions were removed (the site, the name of a table, folders) and how many.

![Record](ja/img/version_thinning/log.png)

## The mark "keep"
Mark "keep" an important version, or one the law tells you to keep. A marked version is never removed by any policy.
- **Attachments**: on the page of the data, click "Version n" of the attachment to open the list of older versions, and click "Keep". Those who may delete the data can mark it.
- **File server**: in the list of "Versions" of the file, click the pin button. Those who may manage the file can mark it.

![Older versions of an attachment and "keep"](ja/img/version_thinning/attachment_versions.png)

## Policies of the folders of the file server
In the file server, a folder can have its own policy. In the "Rules" of the folder, choose "Older versions of the files in this folder" and save (the choices are the same as for a table).

![The policy of a folder](ja/img/version_thinning/folder_policy.png)

Only the system administrators set it (as the legal hold and the retention: it removes the versions of the files of everyone in the folders below). The managers of the workspace see it read only. Each change is in the audit log of the file server as "settings", with the policy before and after.

It applies to the folders inside too. The nearest folder above a file that has a policy decides. With none, the policy of the site applies.

## The cheaper storage of S3
When the files are on S3, older versions older than a set number of days can move to STANDARD_IA (infrequent access) of S3, which costs less to keep.
- With "Days before a cheaper S3 class" at 1 or more, they move every night. 0 (at first) moves none. 90 days is recommended.
- Files smaller than 128 KB, versions in the trash and the current versions do not move.
- A moved version opens as before. Each opening costs a little.

## The maximum when a file is replaced
While the thinning is used, the number of older versions kept when a file is replaced is the "Maximum" of the policy (when it is not used, the number as before). With "Keep all" for the table or the folder, there is no maximum.
