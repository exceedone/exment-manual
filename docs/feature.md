# Feature Management
Decide which features and plugins are used, who may use them, and whether their menus are shown.  
This page is for system administrators. Exment is used by many sites, so a new feature is off at first. Until a system administrator turns it on, it is not in the menu, and its pages cannot be opened even by their URL. Updating Exment does not change the pages or the menu of your site.

Note: this screen is available in Exment v7.2.1 or later.

## The page
1. Log in as a system administrator and open "Settings: System" → "Feature Management" (on sites used since older versions, "Admin Setting" → "Feature Management"; the URL is `/feature`). Only system administrators can open this page.
2. Turn on "Use" of the feature you want, and decide "Who may use it" and "Menu".
3. Press [Save] at the bottom of the page.

![Feature Management (Japanese screen)](ja/img/feature/feature1.png)

The page has three parts: "Features of Exment" at the top, "Plugins" below it, and "Free official plugins (bundled with Exment)". The "Manual" link of each row opens the manual of that feature.

### Categories (tabs)
* Exment v7.3.3 or later.

There are many features, so "Features of Exment" is shown in four tabs. A tab with no feature is not shown.

| Tab | Features in it |
| --- | --- |
| Core | The features of Exment itself (file sharing, Studio, the trash, log management and more) |
| Integrations | The features that connect to other services (notifications to Teams, LINE WORKS, Chatwork and webhooks, data sync, the API). Data goes outside the site: check where it goes before you turn one on. |
| AI | The features that give data to an AI, or let an AI read and write data (the AI assistant, AI-OCR, MCP and more). Data is sent to the AI service. |
| Plugins | The plugins installed, and their features |

- The choices of every tab are saved together by [Save].
- A tab changed and not saved yet is marked.
- The search above looks in the features of every tab (all the tabs show their contents meanwhile).
- The tab you opened is remembered while the browser tab is open. `#core`, `#integration`, `#ai` and `#plugin` in the URL open that tab.
- Plugin developers can choose the tab of their feature with `category` of `Features::register()` ([For plugin developers](/feature?id=for-plugin-developers)).

### Example: let only the sales department use file sharing
1. In "Features of Exment", turn on "Use" of "File sharing".
2. In "Who may use it", choose "Users of the chosen role groups" and choose the role group of the sales department.
3. Turn on "Show" under "Menu" and press [Save].
4. "File sharing" appears in the menu of the people in sales. Then create a workspace on the file sharing page and add members (only system administrators can create one). Others do not see the menu; opening the URL shows "You do not have permission to use this feature."

### Groups and headings (v8.0.0 or later)
- The tabs with many features show headings by area (business apps, packs and documents, data and files, screens, security and logs, operation and maintenance, notifications, API and integrations). Click a heading to fold its group. The browser remembers it.
- Features that are off are dimmed.
- The browser remembers the "used / not used" filter.
- Every row of the features of Exment has a "Manual" link.
- The counts on the tabs follow the search.
- On a site newly installed with v8.0.0, this page is in "Admin: Settings" → "Feature Management".

## Features of Exment
New features of Exment itself:

| Name | Content | Key |
| --- | --- | --- |
| File sharing | Workspaces, folders, versions and share links. Turning it off does not remove the files ([File sharing](/file_server)) | `file_server` |
| Studio | The list of screens, making screens, and the phone app (/app) ([Studio](/studio)) | `studio` |
| API keys of the users | The users of the chosen role groups make API keys of their own ([API keys](/api_key)) | `api_keys` |
| API for the members of organizations and role groups | Read and change the users of an organization and the users and organizations of a role group with the API | `api_members` |
| MCP (connect from an AI) | An AI such as Claude searches and reads the data the person may see ([MCP server](/mcp)) | `mcp` |
| BYO AI: AI agents | In a step of a workflow (or from a plugin), the AI people already use writes drafts; people check them and move on. v8.0.0 or later ([BYO AI: AI agents](/byo_ai)) | `ai_agent` |
| Safety check | Asks whether the users are safe, as after an earthquake ([Safety check](/safety_check)) | `safety_check` |
| Data maintenance | Tidy the data of a table at once (for now: delete the attachments at once). (v7.2.6 and later) [Data maintenance](/data_maintenance) | `data_maintenance` |
| Teams notifications (personal chat) | Notifications to a person's Teams chat through a Teams workflow ([Teams personal chat](/notify_teams)) | `teams_notify` |
| Tuning | The check of the settings that make the site faster ([Tuning](/tuning)). **On from the start** | `tuning` |
| Maintenance mode | Only the system administrators get in, for example while you move data ([Maintenance mode](/maintenance)) | `maintenance_mode` |
| Scheduled jobs | The jobs the cron runs, their runs and "Run now" ([Scheduled jobs](/scheduled_jobs)) | `scheduled_jobs` |
| Temporary raise of the API rate limit | Lets a user or an API client make more API requests per minute until a time. From v8.0.0, also a limit without an end ([settings added in v8.0](/api_rate_limit_more)) | `api_rate_raise` |
| Menu favorites | A ☆ on the items of the left menu to put them at the top, a search of the menu, and groups kept open (v7.3.2 or later) ([Menu](/menu)) | `menu_favorites` |
| Sales (CRM / SFA) | Turns on and adds the tables, views, dashboard, menu and role group for customers, deals, quotes, contracts and activities. Who may use them is set by the role group it adds. (v7.3.0 and later) [Sales (CRM / SFA)](/feature_sales) | `sales` |
| Trash | See the deleted data of all tables on one page, restore it or delete it for good. For those with the "View deleted data" permission and so on. (v7.3.0 and later) [Trash](/trash) | `trash` |
| Phones and tablets | With the "Modern" screen design, screens narrower than 768px (phones, tablets held upright) are easier to use, with the lists as cards ([Phones and tablets](/mobile)). (v7.3.2 and later) | `mobile_layout` |
| Access by country | Lets in only the access from the countries chosen, by the country of the IP address ([Access by country](/country_filter)) | `country_filter` |
| Review of accounts not used | Tells the users who have not signed in for a long time, and stops the account if it is still not used. Also stopping and bringing back by hand, and leaving dates (v7.3.2 or later) ([Accounts not used](/account_inactivity)) | `account_inactivity` |
| Periodic review of permissions | The people chosen for each organization review the users' role groups, organizations and so on: keep, remove or change (v7.3.2 or later) ([Review of permissions](/access_review)) | `access_review` |
| Alerts of the logs | Every hour, reads the logs of the hour before and tells the system administrators by the bell and by mail of many exports or reads, sign-ins or exports at night, changes of the permissions of the system, and repeated failed sign-ins or locks. (v7.3.2 and later) [Watching the logs](/log_watch) | `log_alerts` |
| Tamper detection of the logs | Chains the logs of operations, sign-ins, role group changes and data reads and writes with a keyed hash, so that a change or a deletion is found. The key and where the copies go are set on the server. (v7.3.2 and later) [Watching the logs](/log_watch) | `log_integrity` |
| Site design (stage 1) | Separates the admin screens from the site screens and splits the left menu in two. In "Appearance", set the theme of the site screens and the logos, the skin and the screen design. For system administrators. (v7.3.3 and later) [Site design (Appearance and themes)](/site_theme) | `site_theme` |
| Storage usage | The breakdown of the storage the site uses (database, attachments, backups, logs, temporary files), the largest tables and folders, and the deletion of the old temporary files left behind. For system administrators. (v8.0.0 and later) [Storage usage](/storage_usage) | `storage_usage` |

Note: File sharing is shown only in versions that have it.

For each feature, decide these three.

| Item | Content |
| --- | --- |
| Use | Whether the feature is used on this site. It is off at first (only Tuning is on). |
| Who may use it | "All users" or "Users of the chosen role groups". With none chosen, only the system administrators can use it. System administrators can always use it. Some features do not ask it here (see the note below). |
| Menu | Whether to "Show" it in the menu. It is shown only to those who may use it. When there is no menu row, "Not in the menu. Saving adds it at the end of "Settings: System"." is shown. |

The "Use / Don't use" column shows:

| Status | Meaning |
| --- | --- |
| New | No one has decided on the feature yet (it is off). |
| Active | It is on and can be used. |
| Not available in this environment | The server keeps it off ([Lock features on the server](/feature?id=lock-features-on-the-server)). It cannot be turned on from this page. |
| It cannot be used because a feature it needs is off. | A feature that works only with another feature ("Only while "..." is used." is shown), and that feature is off. |

Note: the list and the making of screens in Studio: only those chosen here who may set tables. The phone app: those chosen here.  
Note: some features do not ask who may use them. Data maintenance: the users who may set the table. The API for the members: system administrators and those who may manage role groups. Tuning, maintenance mode, scheduled jobs, the temporary raise of the API rate limit and the review of accounts not used: system administrators only. The periodic review of permissions: system administrators and the people who have users to review. Teams notifications do not ask it either.  
Note: whether the API, the public forms and others are used is in the [System setting](/system_setting) as before.

<!-- Screenshot: one row of a feature of Exment (Use, Who may use it, Menu) (img/feature/feature_core.png). After #1861 is merged -->

### New in v8.0 (off at first)
| Feature | What it does | Key |
| ---- | ---- | ---- |
| Plugins in templates | A template carries the plugins its tables need ([Template](/template)) | `template_plugins` |
| Public site | Public forms also open at `forms` under the prefix of the public site (`EXMENT_PUBLIC_ROUTE_PREFIX`), e.g. `/forms/...`. The URLs `/publicform/...` keep working | `public_site` |
| Automations | With the creation or update of data, a workflow, a set time or a button as the trigger, updates values, makes data, and sends notifications and webhooks automatically. Only system administrators can use it. [Automations](/automation) | `automations` |
| Physical columns (storage conversion) | On MySQL and MariaDB, on from v8.0. See below | `storage_conversion` |

#### Physical columns (storage conversion)
The single-valued columns of a table can be kept in ordinary columns instead of JSON, so that search, sort and totals can use indexes. On MySQL and MariaDB, this feature is on from v8.0, also on sites updated to v8.0 that had not chosen the storage of new tables yet: tables created after that are made with physical columns. Existing tables stay in JSON until you convert them with the steps below. On SQL Server, tables stay in JSON.

1. On MySQL and MariaDB, nothing needs to be set in `.env`. With `EXMENT_STORAGE_CONVERSION_ENABLED=false` in `.env`, the feature is stopped: it is not listed, its page cannot be opened, and new tables are made in JSON.
2. Run a queue worker that takes the storage queue, e.g. `php artisan queue:work --queue=exment-storage,default`. A queue worker is required. With `QUEUE_CONNECTION=sync`, the "Prepare physical columns" button is disabled. If the same worker also runs other jobs, add `exment-storage` to `--queue=` ([Delayed execution of notification processing](/additional_queue)).
3. On this page, check that "Physical columns (storage conversion)" is on (turn it on if it is off).
4. Open "Table Storage Conversion" (in "Admin: Settings") and convert a table step by step (prepare, copy, verify, switch, clean up). Each step can go back to JSON.

- <span class="red bold">Take a backup before converting.</span>
- Columns with more than one value stay in JSON. On MariaDB, filters on select columns are not faster yet.
- `EXMENT_STORAGE_NEW_TABLE_MODE` (`column` or `json`) in `.env` takes priority over System setting. While the feature is off, new tables are made in JSON.
- Before the copy ("Start backfill"), tick every box of "Confirmation that direct writers are stopped or excluded" and fill in "What was done". If anything is missing, the step does not go on. The same applies to the switch and to going back to reading from JSON.
- A rough guide to time and disk: on one test server (MySQL 8), a table of about 500,000 rows took about 12 minutes in all (the copy about 608 seconds). A table in physical columns also keeps the JSON copy, so its data takes about 1.8 times the disk space (after the conversion too; from v8.0.0, tables created new keep no copy with the default setting: see "Physical columns only (no JSON copy)" below). These are rough figures measured on one test server; they vary with the server and the data.
- From v8.0, new tables are created with physical columns on MySQL 8 and MariaDB. Existing tables do not change. In [System setting](/system_setting), "Storage of new tables" can switch new tables back to JSON. If your own plugins or other systems read or write the JSON of the values directly with SQL, choose JSON.

> **Large tables and the DB buffer pool**: A table in physical columns keeps the JSON values as they are and also keeps the same values in physical columns. So the table becomes about 1.8 to 2 times as large as with JSON (measured example: a table of 100,000 rows grew from 71 MB to 146 MB). Before putting a large table in physical columns (when converting it, or when creating a large table new), check that the DB buffer pool (`innodb_buffer_pool_size` on MySQL and MariaDB) has room for it. When the data of the table does not fit, totals and dashboards that read every row can become slower (measured example: on MariaDB with a 128 MB buffer pool, totals took about 20% longer). As a guide, the data and indexes of the tables you use often together should fit in the buffer pool; for tables in physical columns, plan for about 1.8 to 2 times their size with JSON. After the conversion, rebuilding the table (`OPTIMIZE TABLE <table name>` on MySQL and MariaDB) removes the free space left by the conversion and makes the table 20 to 30% smaller. The rebuild copies the table, so it takes time (measured example: about 20 seconds for 100,000 rows) and adds load to the DB. Do it at a quiet time.

#### Physical columns only (no JSON copy)
Note: Exment v8.0.0 or later. MySQL and MariaDB only.
<!-- Draft (8.0.0): exment #3324, #3325 and #3321 merged as part of #3328. To be aligned with the release notes on 12/23 -->

Until now, a table in physical columns keeps the values of its single-valued columns twice: in the physical columns and in the JSON of the values (the copy). "Physical columns only" keeps the values of the single-valued columns in the physical columns only and writes no JSON copy (a value whose form would change in a physical column, such as "1.50" or "007", also keeps its original form in the backup column of the physical columns). Columns with more than one value stay in JSON as before.

- The values shown on the screens, in the API, in CSV and Excel import and export, and in the history are the same with or without the copy.
- The same value is not kept twice, so the table is smaller by the size of the copy. The figures above ("about 1.8 times", "about 1.8 to 2 times") are for tables with the copy.

**Which tables keep physical columns only**

| Table | Storage |
| ---- | ---- |
| Tables created in physical columns from v8.0.0 (the table screen, copy, templates, packs, Studio, MCP) | Physical columns only from the start. The state on the conversion page is "JSON cleaned". |
| Tables a plugin creates | Physical columns only only when the plugin declares that it is ready (`storage_physical_only_ready`, "Plugins" below). The official plugins made for v8.0.0 (Project Management, Support Desk, HR, CRM, Sales, Groupware, SNS, Applications and Attachment export) declare it, so their new tables keep physical columns only. Tables of a plugin without the declaration keep the copy |
| System tables (also those of a new site) | Keep the copy. In v8.0.0 only user tables and the tables of plugins that declare that they are ready keep physical columns only |
| Existing tables in physical columns (with the copy, state "Reading physical columns") | Do not change. Taking the copy out with the command below makes them physical columns only |
| Existing JSON tables | Do not change. To make one physical columns only, convert it to physical columns with the steps above (up to the switch), then take the copy out with the command below |
| An existing empty JSON table made again in physical columns on the conversion page | Keeps the copy |

- **SQL Server:** not concerned (tables stay in JSON). The command below cannot be used either.
- When JSON is chosen with `EXMENT_STORAGE_NEW_TABLE_MODE=json` in `.env` or with "Storage of new tables" in System setting, new tables are made in JSON.
- A table created new in physical columns is in the state "Initializing" (being prepared) for a few seconds after it is created. A page of the table opened meanwhile shows "This table is being prepared." and opens again automatically after a moment. The API and ajax get HTTP 503 with a `Retry-After` header (5 seconds).
- A table created by a template import stays being prepared until the import ends: a request that reads or writes its data during the import gets HTTP 503 with a `Retry-After` header. When the import screen answers, the table takes data.

**Setting (`.env`)**

`EXMENT_STORAGE_PHYSICAL_ONLY` (default `true`)

- `true` (also when it is not written): tables created in physical columns from now on keep physical columns only.
- `false`: tables created in physical columns keep the copy, as before. If your own plugins or other systems read or write the JSON of the values (`value`) directly with SQL, set `false`.
- Either way, existing tables do not change. After changing it, run `php artisan config:clear`.

**The command to take the copy out and write it back**

To take the copy out of an existing table in physical columns, or to write it back, use the following command. In v8.0.0, the conversion page has no button for it: it is done with the command.

Only tables put in physical columns before (tables with the copy) need it. Tables created new from v8.0.0 have no copy from the start, so they do not need it.

```
php artisan exment:storage-clean {table name or id} [--all] [--dry-run] [--rehydrate] [--repair] [--take=typed|json] [--rows=ID,ID,...] [--force]
```

| Option | Meaning |
| ---- | ---- |
| (none) | Takes the copy out of the table named (name or id) |
| `--all` | Every table in a state the command can take |
| `--dry-run` | Takes the snapshot before (below) and shows what would be done. Changes nothing. With `--repair`, it only lists each cell to be rewritten as old → new |
| `--rehydrate` | Writes the copy back (physical columns only → with the copy) |
| `--repair` | When the verification finds values that differ only in form (for example a number stored as JSON in a text column), aligns the JSON values with the current value of their column (the value shown on screen), then verifies again. Cells whose JSON was changed outside Exment and now really differs from the physical column are not fixed by `--repair` alone, and the table is not cleaned (`--take`) |
| `--take=typed` | With `--repair`: also for cells that really differ, keeps the value shown on screen (the physical column) and rewrites the JSON |
| `--take=json` | With `--repair`: also for cells that really differ, takes the JSON value and rewrites the physical column. The value shown on screen changes, and the row's change history records it |
| `--rows=ID,ID,...` | With `--repair` (and `--dry-run`): only the rows with the listed ids, so different rows can take different sides |
| `--force` | Goes on without the question. In production (`APP_ENV=production`) it is required, except with `--dry-run`. It also takes the copy out of a table whose text columns do not have the right collation yet, with a warning (below) |

Taking the copy out (without `--rehydrate`):

1. The tables taken are those in the state "Reading physical columns" (a table left in "Cleaning JSON" by a stopped run goes on from where it stopped).
2. First, the command takes a snapshot: the number of rows (deleted rows included), a checksum of the values of every row, and a checksum of the first 1,000 rows read through the model.
3. It runs the verification that the physical columns and the JSON hold the same values. If it does not pass, the command stops.
4. The state becomes "Cleaning JSON", and from each row only the keys of the single-valued columns are taken out of the JSON. The physical columns, their backup column, the columns with more than one value and keys Exment does not know are not changed. It goes on in batches; if it stops, running the command again goes on from where it stopped.
5. At the end the state becomes "JSON cleaned". The command takes the snapshot again and compares it with the one before; any difference is reported (exit code 1).

- When a row's JSON value differs from its physical column (the row was written from outside Exment), that row is not changed and the command stops with the ids of the rows and the columns. The table stays in "Cleaning JSON". Repair the rows, or choose which value to take with `--repair` and `--take` (below), and run the command again; or write the copy back with `--rehydrate`.
- When the verification finds differences, the command describes each cell (without its value: the JSON key, `null` or type, whether the physical column is empty, the backup column) and what to do. Values written by SQL or a script that differ only in form can be repaired by running the command with `--repair`.
- If a JSON value was changed outside Exment and now differs from its physical column, `--repair` alone does not guess which one is right: the table is not cleaned and the command lists the cells. Choose explicitly and run the command again:
  - `--repair --take=typed` keeps the value shown on screen and rewrites the JSON.
  - `--repair --take=json` takes the JSON value and rewrites the physical column; the row's change history records it.
  - `--rows=ID,ID,...` limits the choice to the listed rows, so different rows can take different sides. Rows not listed are left as they are; the table is cleaned once no row differs.
  - With `--dry-run`, every cell is listed as old → new and nothing is written. Check with `--dry-run` first.
- For each table it does not clean, the command says why and what to do, and it ends with a summary per table (state and reason).
- The command refuses when: the state does not fit, the database is SQL Server, or an active plugin that uses the table has not declared that it is ready ("Plugins" below).
- It also refuses a table whose text physical columns do not have the right collation yet (a table converted before, on which `php artisan exment:storage-text-collation` has not been run): once the copy is gone, the search of text columns reads the physical columns. Run `php artisan exment:storage-text-collation {table name}` first. With `--force`, the command goes on anyway and warns that search results may change (full and half width, hiragana and katakana, voiced marks).
- While it runs, nothing outside Exment (plugins, scripts, SQL) may write `value` of the table. Without `--force`, the command asks you to confirm this and that a backup was taken.
- Tables in "Cleaning JSON" and "JSON cleaned" can still be viewed and saved. A row whose JSON holds a key of a single-valued column (written from outside Exment) cannot be saved.
- On a table in "JSON cleaned", columns can be added, changed and deleted. While a table is in "Cleaning JSON" or "Writing the JSON copy back", columns cannot be added or deleted.

Writing the copy back (`--rehydrate`):

1. The tables taken are those in the states "JSON cleaned", "Cleaning JSON" and "Writing the JSON copy back".
2. The state becomes "Writing the JSON copy back", and the JSON copy of each row is written back from the physical columns. If it stops, running the command again goes on from where it stopped.
3. At the end the state goes back to "Reading physical columns" (with the copy) and the verification runs. The snapshots before and after are compared too.
4. To go back to a JSON table, go back to JSON on the conversion page afterwards, as before.

- Keys whose JSON value was `null` are written back only while `EXMENT_STORAGE_JSON_NULL_AS_TEXT` ("Empty values" below) is `true`. With `false`, they are written back as values without a key (empty).

**Plugins**

A plugin that reads or writes the JSON of the values (`value`) directly would see the single-valued columns of a table in physical columns only as empty, or have its saves refused. So a plugin declares that it is ready with `"storage_physical_only_ready": true` in its config.json ([Plugin reference](/plugin_reference)).

- The new tables a plugin creates keep physical columns only only when both `storage_column_ready` and `storage_physical_only_ready` are `true`. Otherwise they keep the copy.
- The official plugins made for v8.0.0 (Project Management, Support Desk, HR, CRM, Sales, Groupware, SNS, Applications and Attachment export) declare both. The new tables they create keep physical columns only.
- The copy of a table that an active plugin uses (a target table of the plugin, or a table it created) cannot be taken out while that plugin has not declared it (the command refuses and names the plugin).

**Empty values and the search of text columns**

A row whose JSON got a `null` written from outside Exment (directly with SQL, for example) is treated as the text "null" by a search that reads the JSON: it is not in the "empty" filter, it is in the "not equal" filter, and it is sorted at the place of "n". A search that reads the physical columns treats such a cell, with the default setting, as a cell without a value: it is in "empty", not in "not equal", and sorted with the empty values. Values emptied on Exment's screens, through the API or by CSV and Excel import leave no key in the JSON, so they are "empty" either way and do not change.

The following settings and command are available (MySQL and MariaDB only; after changing `.env`, run `php artisan config:clear`).

- `EXMENT_STORAGE_JSON_NULL_AS_TEXT` (default `false`): with `false`, a search that reads the physical columns also treats rows whose JSON got a `null` from outside as "empty". Exment itself never saves a `null` into the JSON, so ordinary data gives the same results. With `true`, the results are the same as before (the text "null"), except that the "empty" and "not empty" filters of a column without the search index can still differ (a search that reads the JSON counts a JSON `null` as empty). It works only while `EXMENT_STORAGE_TEXT_ON_PCOL` is `true`.
- `EXMENT_STORAGE_TEXT_ON_PCOL` (default `true`): with `true`, the text columns (text, select, e-mail, file and so on) of tables in physical columns are searched, sorted and grouped on the physical columns. With `false`, the text columns are read from the JSON, as in the earlier versions. This setting is for MySQL and MariaDB only (SQL Server reads the JSON).
- `php artisan exment:storage-text-collation [table name or id ...] [--dry-run]`: fixes the collation of the text physical columns of tables converted before (one `ALTER TABLE` per table). Without a table, it fixes every table with physical columns. While `EXMENT_STORAGE_JSON_NULL_AS_TEXT` is `true`, it also rewrites the rows written before whose JSON is `null`. Until you run it, a table converted before reads its text columns with the search index from the JSON (so nothing changes for that table until then). It runs only when you run it. It rebuilds each table, so it takes time on a large table. `--dry-run` only shows what would be done.

**Search indexes on physical columns**

Search-index columns of tables without the JSON copy (physical columns only) get a database index on their physical column when the table is created, when a column is added, and when the search index is turned on. Tables converted or cleaned with an earlier 8.0 release candidate may be missing these indexes. To add them:

```
php artisan exment:storage-reindex --all --dry-run   # shows the indexes to make
php artisan exment:storage-reindex --all
```

- Instead of `--all`, a table name or id takes only that table.
- Adding indexes does not change any values, and tables stay usable while an index is built.
- On tables with many rows this can take some time, so check with `--dry-run` first.

**Backups and going back**

- <span class="red bold">Take a backup of the database before taking the copy out.</span> We recommend checking the tables and their states with `--dry-run` first, and running it once on a test environment before production.
- To write the copy back, use `--rehydrate`. The last resort is to restore the backup taken before.
- A backup of a site with tables in physical columns only carries a storage format marker (`storage_format`) and the names of those tables. A backup in a newer format that this version cannot read is refused at restore (a message is shown). To go back to an earlier version of Exment, write the copy back with `--rehydrate` first, then take a new backup.
- While a table is in "Cleaning JSON" or "Writing the JSON copy back", a restore is not possible.

**Releasing a table left "Initializing"**

In an earlier 8.0 release candidate, a new table whose creation in physical columns stopped on the way could be left in the state "Initializing". Such a table refuses all reading and writing of its data for ever (HTTP 503, "being prepared"). The following command returns such a table to an ordinary table with the JSON copy (it takes data again). The conversion page also shows this command for a table that has been "Initializing" for a long time.

```
php artisan exment:storage-release [table name or id ...] [--all] [--older-than=10] [--dry-run] [--force]
```

| Option | Meaning |
| ---- | ---- |
| (no table and no `--all`) | Only lists the user tables in "Initializing" (stuck ones and ones being prepared now). Changes nothing |
| table name or id | Releases the named tables that are stuck |
| `--all` | Releases every stuck table. Tables changed recently are skipped |
| `--older-than` | A table counts as stuck when its last storage change is older than this many minutes. The default is 10 |
| `--dry-run` | Only shows what would be released. Changes nothing |
| `--force` | Required in production (`APP_ENV=production`), except with `--dry-run`. A table named explicitly is released even when its last change is recent |

- Only tables whose last storage change is older than `--older-than` minutes (default 10) are released. A table being prepared right now is left alone unless it is named with `--force`.
- A released table becomes an ordinary table with the JSON copy (a JSON table that takes data again). Its empty physical columns are dropped when the physical columns feature is available. The release is kept in the storage history.
- System tables are never touched (not even when named with `--force`).
- <span class="red bold">Take a backup of the database before running it.</span>

## Plugins
The installed plugins are on the same page.  
The page does not keep a second copy of their settings: it shows the settings they already have.

| Item | Content |
| --- | --- |
| Use | The same as the active flag of the plugin. When it is inactive, "Inactive" is shown. To change it, use "Change it in the plugin settings" and change it on the [Plugin](/plugin) page. |
| Who may use it | The same as the "Access" permission of the plugin in the role groups. Changing it here changes the permission of the role groups too ([Role group](/role_group)). |
| Menu | Whether it is shown in the menu. |

Note: a plugin of a type everyone can use, or a plugin set to "all users can use it", says so.  
Note: when a plugin has registered features of its own (as a web mail), each of them has a row under the plugin. A feature in a plugin is off at first too. Of those who may use the plugin, the users chosen here can use it.

<!-- Screenshot: a plugin row and the rows of the features in it (img/feature/feature_plugin.png). After #1861 is merged -->

## Free official plugins (bundled with Exment)
Exment comes with free official plugins (Project Management, Support Desk and Groupware). Install them from "Free official plugins (bundled with Exment)" on Feature Management. See [Official plugins](/plugin_official).

- Nothing is installed or loaded (no tables are made) until you press "Use (install)".
- Pressing it checks the plugin, installs it and makes it active. The main features of the plugin are turned on too. After that, it is also listed under "Plugins" above, where you choose who may use it and its menu.
- When a newer version is there, "Version ... is available." is shown. It is never installed by itself: "Update to this version" updates it (settings, menus and permissions stay).
- The version before the update is kept: "Back to the previous version (...)" puts it back.
- Updating Exment does not switch the plugins in use by itself. See [Updates and the bundled official plugins](/update?id=updates-and-the-bundled-official-plugins).
- A plugin installed manually before stays as it is (it is not installed again). Only when the bundled one is newer, it is shown. Once it is replaced by the bundled version, you cannot go back to the manual one.
- A bundled plugin is installed only after its signature by Exceed One is checked. A plugin whose signature does not match is not listed.
- **To get the newest version right away**: download the zip of the plugin and the .json of the same name (the version information) from where they are published, upload them in "Install a downloaded version" and press [Check and install]. The signature is checked first. Uploading on the Plugins page does not check the signature and does not keep the previous version.
- On a site where the provider changes the versions (as a SaaS), "The versions are changed by the provider of this site." is shown without the buttons (`EXMENT_BUNDLED_PLUGINS_UPDATES=false` in `.env`).

#### Notices of security fixes
When a newer version of an installed official plugin includes a security fix, the system administrators are told.

- "Update available for an official plugin (...)" on the home of the system administrators. The row in Feature Management shows a "Security fix" badge and "This version includes a security fix. Press "Update to this version"."
- A bell notification, and mail on a site that can send mail, with the same subject and text, once.
- Other users see nothing. The plugin is updated only when a system administrator presses "Update to this version".
- Going back to a version without the security fix asks once more.

#### Notices of new features
After Exment is updated, when there are new features no one has decided on, the system administrators get a notice on the home and a bell notification, once ("There are new features (...). They are off at first. ..."). No mail is sent. A new installation shows none.

<!-- Screenshot: the free official plugins section (img/feature/feature_bundled.png). After #1867 is merged -->

## When a feature is off
- It is no longer in the menu (the menu row is hidden, not removed).
- Its pages and its API cannot be used, even when the URL is opened directly.
- Its data (workspaces, files, screens and so on) stays. Turning it on again brings everything back.
- When you save a change that stops some users from using a feature (turning it off, or choosing fewer role groups), the page asks "Some users will no longer be able to use the following. Save?".

## Messages when a feature cannot be used
Opening the URL of a feature that cannot be used shows one of these messages.

| Message | When |
| --- | --- |
| This feature is not used on this site. | The feature is off (or the server keeps it off). System administrators also get an "Open Feature Management" link; others see "If you need it, please contact your administrator." |
| You do not have permission to use this feature. Please contact your administrator. | The feature is on, but the user is not one of those who may use it. |

Both have a "Back to home" link. From the API, the same message comes back as JSON (404 when the feature is not used, 403 without permission).

<!-- Screenshot: the "This feature is not used on this site." page (img/feature/feature_not_used.png). After #1861 is merged -->

## Sites that are updated
Updating Exment keeps what the site used.

- The features the site used before the update are on, and look as before.
  - File sharing: the site has at least one workspace
  - Studio: someone has opened the pages of Studio or the phone app (checked in the operation log)
  - Safety check: the site had the safety check before
- A feature that only had a menu and was not used is off.
- The active flag of the plugins and the permissions of the role groups do not change.
- The features a plugin already had stay on in the sites that had the plugin before.
- A new installation starts with everything off except Tuning.
- A "Feature Management" menu is added under "Settings: System" (or "Admin Setting").

## Lock features on the server
With `EXMENT_FEATURES_LOCKED` in the `.env` of the server, features stay off whatever the system administrators of the site choose.  
Use it for a service that does not offer them (as a SaaS). Write the keys from the "Key" column of the table in [Features of Exment](/feature?id=features-of-exment), separated by commas.

~~~
EXMENT_FEATURES_LOCKED=file_server,studio
~~~

A locked feature shows "Not available in this environment" on this page.

Note: after changing `.env` on a server that caches its configuration, run `php artisan config:clear` (or `php artisan config:cache`).

## The order of the rules
Whether a feature can be used is decided from the top. A lower rule never opens more than the one above it.

<svg class="flow" viewBox="0 0 760 120" role="img" aria-label="The order in which Feature Management decides">
<title>The server, Use on the site, who may use it, then the permissions inside the feature; only when all pass can it be used</title>
<defs><marker id="ft1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="24" width="150" height="72" rx="8"/><text x="85" y="48">1. Server</text><text class="sub" x="85" y="72">FEATURES_LOCKED</text>
<rect class="box" x="186" y="24" width="150" height="72" rx="8"/><text x="261" y="48">2. Use</text><text class="sub" x="261" y="72">this page</text>
<rect class="box" x="362" y="24" width="150" height="72" rx="8"/><text x="437" y="48">3. Who may use it</text><text class="sub" x="437" y="72">role groups</text>
<rect class="box" x="538" y="24" width="120" height="72" rx="8"/><text x="598" y="48">4. Inside</text><text class="sub" x="598" y="72">table rights etc.</text>
<rect class="box main" x="684" y="24" width="66" height="72" rx="8"/><text x="717" y="60">Allowed</text>
<path class="line" marker-end="url(#ft1)" d="M160 60H184"/>
<path class="line" marker-end="url(#ft1)" d="M336 60H360"/>
<path class="line" marker-end="url(#ft1)" d="M512 60H536"/>
<path class="line" marker-end="url(#ft1)" d="M658 60H682"/>
</svg>

1. **The server**: the features in `EXMENT_FEATURES_LOCKED` cannot be used.
2. **Use on the site**: no one can use a feature that is off.
3. **Who may use it**: all users, or the users of the chosen role groups (system administrators always may).
4. **The settings of the feature itself**: the permissions of the tables for Studio, the permissions of a workspace for File sharing, and so on.

## For plugin developers
A plugin can register its own features and get a row on this page. A registered feature is off at first.

~~~php
use Exceedone\Exment\Services\Features;

// Register it, as in the constructor of the plugin class. The key starts with the uri of the plugin
Features::register('exment_groupware.mail', [
    'label' => 'Web mail',
    'endpoints' => ['plugins/exment_groupware/mail'],
]);

// Check it in the pages of the plugin
if (!Features::allowed('exment_groupware.mail')) {
    return Features::deny('exment_groupware.mail');
}
~~~

- The pages in `endpoints` show the messages above when the feature cannot be used.
- With `existing => true`, the feature stays on in the sites that had the plugin before (for a feature the plugin already had).
- With the key of another feature in `requires`, the feature cannot be used while that one is off.
- With a page of the manual (or an https:// URL) in `manual`, the row on this page and the help of its pages open it.

## Common problems
| Problem | Where to look |
| --- | --- |
| It is on, but it is not in the menu | Is "Show" under "Menu" on? Is the logged-in user among "Who may use it"? |
| It says "Not available in this environment" and cannot be changed | `EXMENT_FEATURES_LOCKED` in the `.env` of the server keeps it off. Ask the server administrator |
| Saving says "The form was cut on the way, so nothing was saved" | PHP's `max_input_vars` is too small ([Changing PHP settings](/additional_php_ini)) |
| A new version of an official plugin does not appear | It arrives when Exment is updated ([Updates and the bundled official plugins](/update?id=updates-and-the-bundled-official-plugins)) |

## Related
- [System setting](/system_setting)
- [Plugin](/plugin)
- [Role group](/role_group)
- [Menu](/menu)
