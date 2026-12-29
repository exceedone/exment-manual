# When Exment feels slow: what to check, in order
This page shows where to look, and in which order, when Exment feels slow. It is for system administrators.  
For the details of each screen, follow the links to their pages.

Note: this page is written for the screens of Exment v7.3.0 and later. Older versions do not have some of the screens and items.  
Note: "Insights", "Data archive", "Database upkeep" and "Browser log" are off at first. To use them, turn them on in [Feature Management](/feature).

## The order at a glance
| Step | What to check | Where |
| --- | --- | --- |
| 1 | What is slow, for whom, since when | System Performance Log, Insights |
| 2 | The settings for speed and the state of the data | "Settings: System" > "Tuning" |
| 3 | The upkeep of the database | "Database upkeep" on the Tuning page |
| 4 | How the site is used, how the data grows | "Settings: System" > "Insights" |
| 5 | Old data and logs | Data archive, Log Management, Trash |
| 6 | Search | The full-text search engine (Meilisearch) |
| 7 | Views, columns and permissions | The settings of the table |
| 8 | The server settings | `.env`, php.ini, cron, queue |
| 9 | When you ask for help | What to collect |

## 1. Find out what is slow
First, write down these three things.

- **Where**: which screen and which action (opening a list, saving, searching, a dashboard, an import, and so on). Note the URL of the slow screen.
- **For whom**: for everyone, or for some people only? For all tables, or for one table only?
    - When only one table or only some people are slow, the cause is often in [7. Views, columns and permissions](?id=_7-review-views-columns-and-permissions).
    - When every screen is slow, start with [2. Tuning](?id=_2-look-at-the-tuning-page) and [8. The server settings](?id=_8-check-the-server-settings).
- **Since when**: was something changed just before (an update, a plugin, the settings of a view or a column, an import of data)? Did the data grow suddenly?

Two places help you find the slow screens.

- **System Performance Log**: when "Enable System Performance Log" in [System Setting](/system_setting?id=enable-system-performance-log) is YES, slow screens (3 seconds or more by default) and slow SQL (1 second or more by default) are saved. See them in "Settings: System" > "System Performance Log". Set it back to NO after the investigation (the Tuning page also shows it under "Logs for investigation").
- **"Slow pages" in Insights**: see [4. Insights](?id=_4-see-how-the-site-is-used-in-insights).

## 2. Look at the Tuning page
- **Where**: "Settings: System" > "Tuning" (the URL is `/tuning`). Only the system administrators can see it.
- **What to look at**:
    - The items shown as "Not set (recommended)".
    - "Settings Exment can make by itself": check them and press [Make the checked settings]; Exment makes them.
    - The data items (from 7.3.0): Amount of data (tables), Revisions, Deleted data, Attachments, Database settings (MySQL, MariaDB), Columns without a search index, Heavy views, Size of the logs. The data is counted every night at 4:30. When it is not counted yet, you can count it with "Run now" on the [Scheduled Jobs](/scheduled_jobs) page.
- **What to do**:
    - For the columns under "Columns without a search index", choose them and press [Add a search index to the chosen columns (in the background)].
    - For the views under "Heavy views", see [7. Views, columns and permissions](?id=_7-review-views-columns-and-permissions).
    - Ask the server administrator for the items of the server settings, such as php.ini and `.env` ([8. The server settings](?id=_8-check-the-server-settings)).
    - After a change, restart PHP, open the page again, and check that the item is "Already set".

For details, see [Tuning](/tuning).

## 3. Take care of the database
Deleting rows does not make the files of the database tables smaller (the space stays as free space). And after many rows are added or deleted, the database may not choose a fast way to read them.

- **Before you use it**: turn on "Database upkeep" in [Feature Management](/feature). It works with MySQL, MariaDB and SQL Server. Only the system administrators use it.
- **Where**: the "Database upkeep" part of the Tuning page.
- **What to look at**: for each table, "Rows (about)", "Size", "Free" and "Statistics taken"; and "Search indexes nothing used" (the search indexes not used once since the database started; MySQL only).
- **What to do**:
    - **[Refresh the statistics]** is light. Press it after many rows were added or deleted, for example by an import or an archive.
    - **[Compact]** rebuilds the table and gives the free space back to the disk. It copies the table to rebuild it, so it needs time and free disk space, and the table is locked for a short time at the start and at the end. Before you press it, the time it takes and the space it needs are shown. Do it when few people use the site.
    - Compacting does not run when no [backup](/backup) succeeded in the last 7 days, or when the disk does not have enough free space. Take a backup first.
    - With "Run at a set hour", the statistics and compacting run every day at that hour. Without it, nothing runs automatically.
    - A search index nothing uses only slows down writing. If you do not need it, remove it in the settings of the [column](/column?id=search-index).
    - If you do not want people to use the site during long work, you can use [Maintenance mode](/maintenance).

You can also run it from the command line (`php artisan exment:db-maintenance status`, `analyze`, `optimize --table=(table name)`).

<!-- 確認: The Tuning page of the manual does not describe the database upkeep yet (the "?" of the feature opens the Tuning page). Link it from here when it is added. -->

## 4. See how the site is used in Insights
- **Before you use it**: turn on "Insights" in [Feature Management](/feature). The system administrators and the people with the "Audit" permission can see it. The logs are counted every night at 4:50 (to count them now: `php artisan exment:insights`).
- **Where**: "Settings: System" > "Insights" (the URL is `/insights`). You can choose the period, and download it as CSV.
- **What to look at**:
    - **Data growth**: the rows of each table and how many were added. For a table that grew suddenly, check that an import or an automatic process is not running again and again. The "Archive old rows" link takes you to the [Data archive](?id=data-archive).
    - **File storage**: the size of the attachments and of the file sharing.
    - **Tables**: the most used and the least used tables. A table nobody uses can be archived as a whole.
    - **Slow pages**: the pages that took 3 seconds or more to show. They are shown only when "Pages opened" is kept in the settings of the [browser log](/log_management?id=browser-log). The link takes you to the index suggestions on the Tuning page.
    - **Scheduled jobs and queue**: the successes and failures of the scheduled jobs and of the queue jobs, and whether the queue worker runs.

## 5. Reduce old data and logs
When data and logs pile up, lists, aggregation, saving and backups get slower. Move what is old and no longer used out of the database.

### Data archive
<span class="red bold">Up to v7.3.23, when an error occurs during the archive, for example, the exported file, the deleted rows, attached files and comments may be lost. Until the corrected version is released, turn off "Data archive" in [Feature Management](/feature) (the automatic archive at night then does not run, either). The same happens when you run it by hand.</span>

Keeps old data in compressed files and deletes it from the database. The rows are deleted only after the file is read again and checked where it is stored. You can restore them from the screen.

**Do not use the data archive when the database is SQL Server.** With the present version, data stored with [Data archive] cannot be restored when the database is SQL Server. **Do not use the archive until a corrected version is out.** The data is still in the archive files, even when the screen says "The archive file is not there." We plan to correct this in a later version. After the update to the corrected version, the data can be restored from the archive files you have now.

- Clear the days in "Archive automatically (older than days)" for every source and press [Save]. For the data of a table, open [Change the settings] in the list, clear the days there and press [Save]. While days are left, rows are archived every night.
- Keep the archives you already have; do not put them in the trash ([To the trash]) either. For those already in the trash, press [Back from the trash] before the day in "Purged on".
- Copy the folder of the archive files (`storage/app/data_archive`) in your backups too.

- **Before you use it**: turn on "Data archive" in [Feature Management](/feature). The system administrators use it (the people with the "Audit" permission can only see it).
- **Where**: the [Data archive] button on the [Log Management](/log_management) page (the URL is `/data_archive`). You can also open it from the links in Insights.
- **What can be archived**:
    - System tables that tend to grow: revisions, notifications (bell), mail send records, operation records, API, data access records, MCP records, login records, browser records and so on.
    - The rows of ordinary tables: for each table, choose the date that tells the age and, if you like, the filter of a view. The attachments, documents and comments are archived with them. Deleted rows, rows with child rows (1:n) and rows with n:n relations are not archived.
    - A whole table that is no longer used (its definition, data, attachments, revisions and so on). This is refused when another table depends on it.
- **What to do**:
    1. Press [Estimate] to see the number of rows and the size.
    2. Press [Archive].
    3. When you enter days in "Archive automatically (older than days)", the rows older than that are archived every night.
    4. After many rows are deleted, you can give the free space back to the disk with "Compact" in [3. Take care of the database](?id=_3-take-care-of-the-database).
- When there are very many rows, the screen does not archive them and shows a command to run on the server instead.

#### Whether it has already happened
On the page "Data archive", tab "Archives", look for runs whose "Status" is "Failed". In such a run, data may have been lost. Also in a run shown as "Deleted from DB", attached files that could not be read and changes made during the archive may have been lost. The page cannot be opened while the feature is off, so look before you turn it off.

<!-- 確認: The manual has no detailed page for the data archive yet (the "?" of the feature opens the Log Management page). -->

### Log Management
In "Settings: System" > "Log Management", set how many days each kind of log is kept. A scheduled job deletes the old logs every day at 3:40. Before they are deleted, they can be put together in one gzip file per month.

- When the Tuning page shows "Size of the logs", set the days to keep here.
- When the logs in the database are large, you can put them in another database (`EXMENT_LOG_DB_CONNECTION` in `.env`, and `php artisan exment:log-db --copy`). The data and its backups get lighter.
- The automatic deletion of the operation log is set on the [Operation log](/logs) page.

For details, see [Log Management](/log_management).

### Deleted data, revisions and attachments
When these appear in the data items of the Tuning page, fix them as follows.

| Item shown | What to do | Details |
| --- | --- | --- |
| Deleted data | Set "Days to keep deleted data" in the settings of the table; the oldest are then deleted for good every night (they are kept in an archive) | [Trash](/trash), [Deleted data](/deleted_data) |
| Revisions | Make "Data Revision Versioning Count" in the settings of the table smaller. When a record is saved, its oldest revisions are deleted | [Custom table](/table) |
| Attachments | To free disk space, delete the attachments of a table at once | [Data maintenance](/data_maintenance) |

## 6. Make search faster (Meilisearch)
- The normal search looks in the database. At first it is "Forward" (forward match). When "Data search method" in [System Setting](/system_setting) is "All" (partial match), the search may be slow when there is a lot of data ([Search](/search)).
- When there is a lot of data, or you want to search by partial match, the full-text search engine "Meilisearch" makes the search fast. You also get filters, highlights, sorting and saved searches.
- **What it costs**:
    - A Meilisearch server (a program that runs all the time). Do not open it to the internet.
    - A queue (`QUEUE_CONNECTION` set to `database` or `redis`), a queue worker and the scheduler.
    - It cannot run inside a rental server. Put it on another server.
    - With a lot of data, building the index takes time.
- Only the tables with "Search Enabled" YES and a column with "Freeword Search Target" YES are indexed.

For details, see [Using the full-text search engine (Meilisearch)](/additional_meilisearch).

## 7. Review views, columns and permissions
These are common causes when only one table or only some people are slow.

| What you notice | What to do | Details |
| --- | --- | --- |
| Filtering or sorting is slow; the columns or views appear in "Columns without a search index" or "Heavy views" on the Tuning page | Add a "Search index" to the columns used. But very many search indexes in one table slow down saving (10 recommended, 20 at most) | [Custom column](/column?id=search-index), [Tuning](/tuning) |
| A view that aggregates a child table appears in "Heavy views" | Review the conditions of the view | [Custom view](/view) |
| The list is slow for a person who sees very much data through data sharing | Give "View All Data" in the role group to the people who may see all of it | [Permissions overview](/permission) |
| A select (from table), user or organization column has many choices and is slow | Set "Narrow down the choices" of the column to YES | [Custom column](/column) |
| A kanban view is slow | Use "Cards loaded per column", "Board columns to leave out" and the "View Filter" | [Kanban view](/view_kanban) |
| A chart of a list view is heavy | Make charts of large tables with a summary view (`EXMENT_CHART_LIST_MAX_ROWS` also sets a limit) | [Tuning](/tuning) |
| The summary charts of a dashboard are heavy | `EXMENT_DASHBOARD_CACHE_SECONDS` keeps the results for the set number of seconds | [Tuning](/tuning) |
| The keyword search is slow | Keep "Data search method" as forward match, or use Meilisearch | [6. Search](?id=_6-make-search-faster-meilisearch) |

<!-- 確認: Whether calculated columns or filter conditions such as "contains" make views slow is not written in the manual or the code, so it is not written here. -->

## 8. Check the server settings
Most of them appear on the Tuning page. Check them with the server administrator.

| Item | Setting | Details |
| --- | --- | --- |
| OPcache | Turn it on in php.ini and make the memory and file limits large | [Tuning](/tuning) |
| Exment cache | `EXMENT_USE_CACHE=true` in `.env` | [Enable caching](/additional_cache) |
| Where the cache and sessions are kept | When Redis is available, `CACHE_DRIVER=redis` and `SESSION_DRIVER=redis` | [Driver change of session cache](/additional_session_cache_driver) |
| Debug mode, logs for investigation | `APP_DEBUG=false` in production. Turn off `EXMENT_DEBUG_MODE_*` and the System Performance Log after the investigation | [Tuning](/tuning) |
| Config cache | `php artisan config:cache`. Make it again after you edit `.env` by hand | [Tuning](/tuning) |
| Queue | Set `QUEUE_CONNECTION` to something other than `sync` and run a queue worker. From 7.3.0, the notifications on saving are made in the queue or after the response (`EXMENT_NOTIFY_MODE`, `auto` at first) | [Delayed execution of notification processing](/additional_queue) |
| PHP-FPM | Fit `pm` and `pm.max_children` to the memory of the server | [Tuning](/tuning) |
| Memory of the database | `innodb_buffer_pool_size` of MySQL and MariaDB | [Tuning](/tuning) |
| Slow query log | Turn on the slow query log of MySQL and MariaDB to find the slow queries | [Tuning](/tuning) |

### Spread the scheduled jobs
When `schedule:run`, which cron runs every minute, is heavy, the screens get less CPU.

- "Scheduled tasks (schedule:run, cron)" on the Tuning page shows the longest time in a minute and the heavy tasks.
- In 7.3.0, these jobs run at night (only those of the features in use).

| Time | Job |
| --- | --- |
| 3:40 | Logs: delete the old ones |
| 3:50 | Trash: delete old deleted data for good (kept in an archive) |
| 4:00 | Data archive |
| 4:10 | IT audit report |
| 4:30 | Speed: count the data (tuning) |
| 4:50 | Insights: count the logs |
| The set hour | Database upkeep |

- Choose times when few people use the site for the automatic backup, the database upkeep and the batches of plugins, and do not let them overlap with other heavy jobs.
- On the [Scheduled Jobs](/scheduled_jobs) page, check the last runs and the recent records.

## 9. When you ask for help
If it is still slow, collect these before you ask.

1. The URL, the action and the time of the slow screen, and for whom it is slow (everyone, or some people). Remove personal information from the URL.
2. Since when it is slow, and what was changed just before.
3. The versions: "Current version" in "System version information" at the bottom of [System Setting](/system_setting). The copy button copies them all at once.
4. The result of the Tuning page: a screenshot, or the output of "== Tuning (optional) ==" from `php artisan exment:checkrequire` (OPcache and similar values are those of the command-line PHP).
5. The System Performance Log at that time (the URL of the screen, the time taken and the SQL; the SQL values stay as "?").
6. When there is an error, the part of `storage/logs/laravel.log` at that time ([FAQ and troubleshooting](/troubleshooting)).
7. When you use Insights, its CSV for that period.

Note: do not send `.env`, passwords, `APP_KEY` or the contents of your data.

## Related pages
- [Tuning](/tuning)
- [Scheduled Jobs](/scheduled_jobs)
- [Maintenance mode](/maintenance)
- [Log Management](/log_management)
- [Data maintenance](/data_maintenance)
- [Using the full-text search engine (Meilisearch)](/additional_meilisearch)
- [Feature Management](/feature)
- [System Setting](/system_setting)
