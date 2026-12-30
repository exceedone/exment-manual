# Watching the logs (alerts, tamper detection, reads and writes of the data)
Three features that do more than keep the logs: they watch them.

- **Alerts of the logs**: find what looks wrong in the logs and tell the system administrators.
- **Tamper detection of the logs**: find changes and deletions of the logs with a chain of keyed hashes.
- **The list of the reads and writes of the data**: "who did what to which data of which table", one sentence a row.

This page is for system administrators and for the people who manage the server.

Note: This feature is available in Exment v7.3.3 or later.  
Note: "Alerts of the logs" and "Tamper detection of the logs" are off at first. A system administrator turns them on in "Settings: System" > "[Feature Management](/feature)". Both are for the system administrators only ("Who may use it" is not set for them).  
Note: The list of the reads and writes of the data does not need to be turned on in Feature Management.

For how to read the logs themselves, see [Log](/logs).

## Alerts of the logs
Every hour, the logs of the hour before are read. When one of the following is found, the system administrators are told by the bell (the notice at the top of the page) and by mail.

| Alert | Found when (the values at first) | Log read |
|---|---|---|
| Many exports | One person exported 10 times or more in an hour | Reads and writes of the data |
| Many reads | One person opened records 500 times or more in an hour | Reads and writes of the data |
| Night | Someone signed in or exported at night (22:00 to 6:00) | Login record, reads and writes of the data |
| A change of the permissions of the system | The "System" permission of a role group was changed, or the members of a role group with the "System" permission were changed | History of the role groups |
| Failed sign-ins (per person) | The sign-in of one person failed 5 times or more in an hour | Login record |
| Failed sign-ins (per IP address) | Sign-ins from one IP address failed 20 times or more in an hour | Login record |
| Lock | A sign-in was locked (even once) | Login record |

- The night alert has no lowest count. One sign-in or one export at night makes one alert for that person.
- Whether an hour is at night is decided by the start of the hour. When the night is "22 to 6", it is from the 22:00 hour to the 5:00 hour.
- "Many reads" and "Many exports" count the log of the reads and writes of the data. "Read", "List" and "Export" are kept only when "What the operation log keeps" of Log Management is "Every request (as before)". With "Only the requests that change something", these two alerts are not made.
- When the same person opens the same data again within a short time (10 minutes), the log has it once.
- An alert tells only the user name and user code, the count and the IP address. No values of the data. The IP address is shown as "IP address in the logs" of Log Management says (shortened or hashed when it is set so).

### Start using it
1. In "Settings: System" > "[Feature Management](/feature)", turn on "Alerts of the logs", turn on "Show" under "Menu", and press [Save].
2. Open "Settings: System" > "Alerts of the logs" (see "Open the page" below).
3. Check the "Conditions", change them if needed, and press [Save].
4. To get the mail, give the system administrators an email address and finish the [mail send setting](/mailsend_setting).

### Open the page
Only system administrators can open the page of the alerts. The URL is `/log_alerts`.

> Note: This URL is for the standard setting without "/admin". When `ADMIN_ROUTE_PREFIX` of `.env` has a value (sites installed with an older version have "admin"), add it, as in `/admin/log_alerts`. See [Changing or removing "admin" in the URL](/additional_prefix).

- Open it from "Settings: System" > "Alerts of the logs" in the menu. On sites used since older versions, it is under "Admin Setting".
- The menu row is shown when "Show" under "Menu" of "Alerts of the logs" is turned on in Feature Management and saved.
- The link in the mail of the alerts also opens it.
- While "Alerts of the logs" is off, it cannot be opened.

The page has two parts: "Conditions" and "Alerts".

![Alerts of the logs (Japanese screen)](ja/img/log_watch/l01_alerts_page.png)

### Conditions
| Item | At first | Values |
|---|---|---|
| Exports in an hour (per person) | 10 | 0 to 100000 |
| Records opened in an hour (per person) | 500 | 0 to 1000000 |
| Failed sign-ins in an hour (per person) | 5 | 0 to 10000 |
| Failed sign-ins in an hour (per IP address) | 20 | 0 to 100000 |
| Night (hours) | 22 to 6 | 0 to 23 (start and end) |
| Treat the weekend as night too | Off | On, off |
| Hours to group the same alert | 6 | 1 to 168 |

- A count set to **0** is not used (that alert is not made).
- When the start and the end of the night are the same number, no night alert is made.
- With "Treat the weekend as night too" on, Saturday and Sunday are night all day.
- "A change of the permissions of the system" and "Lock" have no conditions. They are always looked for.

![The conditions of the alerts (Japanese screen)](ja/img/log_watch/l02_conditions.png)

### Grouping the same alert
The same kind of alert of the same person (or the same IP address) is told once within "Hours to group the same alert".

- An alert grouped is still in "Alerts", with "(kept, not told (quiet hours))".
- Within those hours, an alert is told all the same when its count is 5 times the one told before or more.
- "A change of the permissions of the system" and "Lock" are never grouped. They are told every time.

### How they are told
- **Bell**: each system administrator gets one notice for each alert. The subject is "Alert of the logs". When one run has more than 10 alerts, the rest are one notice "and N more (on the page of the alerts)".
- **Mail**: one mail a run to each system administrator. A mail has 10 alerts at most; when there are more, it says "and N more (on the page of the alerts)". The mail has a link to the page of the alerts.
- They go to the system administrators of "System Setting". Those without an email address get no mail.

An alert reads like this (examples):

~~~
2027-01-21 23:00〜00:00 (night): Taro Yamada (t001) signed in or exported (2 times)
2027-01-22 10:00〜11:00: sign-ins from the IP address 192.0.2.10 failed 25 times
~~~

### Mail template
When the first mail of the alerts is sent, the [mail template](/mail) "Alerts of the logs" (key `log_alerts`) is made. Its subject and body can be changed on the page of the mail templates. The body can use these variables.

| Variable | Content |
|---|---|
| `${alerts}` | The alerts (one a line, 10 at most) |
| `${page_url}` | The URL of the page of the alerts |

### Alerts
The lower part of the page lists the latest 300 alerts, newest first. The columns are "When" and "What".

![The records of the alerts (Japanese screen)](ja/img/log_watch/l03_records.png)

The alerts kept are deleted by the log retention of "Log Management", oldest first. The kind is "Alerts of the logs". They are kept 365 days at first. Change the days with "Alerts of the logs: days kept" in the settings of Log Management.

!["Alerts of the logs: days kept" in log management (Japanese screen)](ja/img/log_watch/l10_alert_retention.png)

### Scheduled job
| Job | Command | When |
|---|---|---|
| Logs: alerts (every hour) | `php artisan exment:log-alerts` | Every hour at :05 |

- The cron of the server (`php artisan schedule:run`) runs it. It is also on the page of the [scheduled jobs](/scheduled_jobs).
- While "Alerts of the logs" is off, it does nothing.
- Hours the job did not run are read later, but only the last 24 hours. So after the feature was off for a long time, the first run may bring the alerts of 24 hours at once.

## Tamper detection of the logs
The rows of these four logs are chained with a keyed hash (HMAC-SHA256). When a row is changed or deleted afterwards, the chain no longer fits, so it is found.

- Operation log
- Login record
- History of the role groups
- Reads and writes of the data

The key and where the copies of the logs go are set on the server (`.env`). No page can set them, and no page shows them.

### How it works
1. **Seal**: every 5 minutes, the rows not chained yet are chained, log by log. A row is taken a minute after it is written. For each row, the hash of its content and the hash of the chain up to it are kept.
2. **Send copies**: each row sealed is also sent where the server says (syslog, a file).
3. **Check**: every night at 5:10, the chain is checked. The [Check now] button on the page checks too.
4. **Tell**: when a change or a deletion is found, the system administrators are told by the bell.

- A row that came late, such as a row written after the response or by a transaction that ended later, is still sealed by the next run when it came within 2 hours.
- One run seals 5,000 rows a log at most.

### Start using it
1. Make a key. Run this command on the server. It prints one line starting with `k1:`.

    ~~~
    php -r "echo 'k1:'.base64_encode(random_bytes(32));"
    ~~~

2. Write the key in `.env` ([Config](/config)).

    ~~~
    EXMENT_LOG_INTEGRITY_KEYS="k1:(what step 1 printed after k1:)"
    ~~~

3. Write where the copies of the logs go in `.env` (see "Send copies of the logs" below). It is recommended.
4. Run `php artisan config:cache` in the Exment folder. Until then, the change does not apply. See [Apply the change](/config#apply-the-change) for details.
5. In "Settings: System" > "[Feature Management](/feature)", turn on "Tamper detection of the logs", turn on "Show" under "Menu", and press [Save].
6. Open "Settings: System" > "Tamper detection of the logs" and check that "Key" says "Set (1)".

<span class="red">Note: The key is a secret. Do not show it to anyone, and do not paste it in a chat or a mail.</span>

### The key (EXMENT_LOG_INTEGRITY_KEYS)
| Item | Content |
|---|---|
| Form | `ID:key in base64`. Several keys are separated by commas |
| ID | Letters, digits, `_` and `-`, up to 32 characters |
| Length of the key | 32 bytes or longer when the base64 is decoded |
| At first | Empty (no key) |

- The key is **not APP_KEY**. Make it apart from APP_KEY.
- The key is not in the database nor in a backup. It is never shown on a page, written in a log, or sent with the copies.
- A key in a wrong form, or too short, is treated as no key. With no key, the logs are not chained, and the page says "There is no key."
- If the key is lost, the rows chained with it cannot be checked. Keep a copy of the key in a safe place outside the server too.

#### Replace the key
1. Make a new key and write it **first**. Keep the old key after it.

    ~~~
    EXMENT_LOG_INTEGRITY_KEYS="k2:(new key),k1:(old key)"
    ~~~

    When you have written it, run `php artisan config:cache` ([Apply the change](/config#apply-the-change)).

2. The rows chained from now on use the first key (k2). The rows chained before are checked with the old key (k1).

- Which key chained which row is kept by its ID.
- When the old key is removed, the rows chained with it cannot be checked, and they are counted as "Old key needed". They are counted apart from the changes, but the result is not "No problem". Keep the old key until those rows are deleted by the retention.

### Send copies of the logs (EXMENT_LOG_FORWARD_*)
Each row sealed is also sent out of the site, where the site cannot change it. Even when both the logs and the chain were changed, the copy shows it.

| Setting | Content | At first |
|---|---|---|
| `EXMENT_LOG_FORWARD_DRIVER` | `none` (not sent), `syslog` or `file` | `none` |
| `EXMENT_LOG_FORWARD_HOST` | The host of a syslog server. Empty: the syslog of this server | Empty |
| `EXMENT_LOG_FORWARD_PORT` | The port of the syslog server | `514` |
| `EXMENT_LOG_FORWARD_PATH` | The path of the file, for `file` | Empty |

Example (the syslog of this server):

~~~
EXMENT_LOG_FORWARD_DRIVER=syslog
~~~

Example (a syslog server):

~~~
EXMENT_LOG_FORWARD_DRIVER=syslog
EXMENT_LOG_FORWARD_HOST=syslog.example.com
EXMENT_LOG_FORWARD_PORT=514
~~~

Example (a file):

~~~
EXMENT_LOG_FORWARD_DRIVER=file
EXMENT_LOG_FORWARD_PATH=/mnt/log-copy/exment-log.log
~~~

- Where the copies go can be set only on the server. A page that could set it would be a way to send the logs anywhere.
- The page shows only the kind (Not sent, syslog, File), not the host or the path.
- One line a row: the table of the log, the ID of the row, the content of the row and the hash of the chain. The content is the log as it is kept (values hidden by Log Management stay hidden).
- The file of `file` is made so that only its owner can read and write it (0600). A place the site cannot easily change, such as another disk or a mount, is recommended.
- A syslog server is sent to over UDP: not encrypted, and long lines may be cut. Over an outside network, send to the syslog of this server (leave `EXMENT_LOG_FORWARD_HOST` empty) and send from there over TLS.
- A value other than `none`, `syslog` or `file` means not sent. `file` with an empty path is not sent either.
- A copy that cannot be sent does not stop the seal.

### Open the page
Only system administrators can open the page of the tamper detection. The URL is `/log_integrity` (when `ADMIN_ROUTE_PREFIX` has a value, add it, as in `/admin/log_integrity`).

- Open it from "Settings: System" > "Tamper detection of the logs" in the menu. On sites used since older versions, it is under "Admin Setting".
- The menu row is shown when "Show" under "Menu" of "Tamper detection of the logs" is turned on in Feature Management and saved.
- While "Tamper detection of the logs" is off, it cannot be opened.

The page has three parts: "State", "Result of the last check" and "Cuts".

![Tamper detection of the logs (Japanese screen)](ja/img/log_watch/l04_integrity_page.png)

#### State
| Item | Shown |
|---|---|
| Key | "Set (N)" or "Not set". The key itself is never shown |
| Where the copies of the logs go | "Not sent", "syslog" or "File" |
| Last check | The date and time of the last check, or "Not checked yet" |

- When the copies are not sent ("Not sent"), a warning "The copies of the logs are not sent out. ..." is shown.
- With syslog, a note about UDP is shown.
- When there is a key, the [Check now] button is shown. It seals the rows not chained yet, then checks.

![The state (Japanese screen)](ja/img/log_watch/l05_status.png)

#### Result of the last check
Next to the heading, one of these is shown.

| Shown | Meaning |
|---|---|
| No problem | Everything was read and nothing was found |
| Partway (N left; the next run goes on) | Not everything was read yet. Nothing was found so far |
| Changed or deleted rows found | Something in the table below was found |

- One run reads up to 200,000 entries and rows a log. The next run (the next night, or [Check now]) goes on from there.
- "No problem" is shown only when everything was read and nothing was found.

The table has these columns, a row for each log.

| Column | Meaning |
|---|---|
| Log | Operation log, Login record, History of the role groups, Reads and writes of the data |
| Rows checked | How many were checked |
| Changed | The content of the row no longer gives the hash kept |
| Deleted | The chain has the row, but the row is gone |
| Chain changed | The chain itself does not follow from the entry before |
| Old key needed | Rows chained with a key that is no longer set |
| Old rows not chained | Rows written more than 2 hours ago, before the end of the chain, that are not chained: put in afterwards, or written very late. Rows after the end of the chain are "Rows not chained yet" and are not counted |
| Last rows deleted | The last rows were deleted together with their chain |
| Left | How many are not read yet |
| IDs of the rows found (first 20) | The IDs of the rows found |

- While the rows already there are being chained after starting, the rows not sealed yet are not counted, so a check raises no alarm.
- Only the counts and the IDs are kept and shown, never the content of the rows.
- When something is found, the system administrators get the bell ("A change or a deletion of the logs was found"). While it is still found, every check tells them again.

![The result of the last check (Japanese screen)](ja/img/log_watch/l06_last_check.png)

#### Cuts
When old rows are deleted by the retention of Log Management, a "cut" is left at that place. The check goes on from the cut, so a deletion by the retention is not taken as a deletion.

- The page lists the latest 50 cuts, newest first. The columns are "When", "Log" and "Deleted up to this ID".
- A cut you do not know may mean that someone deleted old rows. Compare with the copies sent out of the server.
- A cut is left when rows are deleted by the retention of Log Management, or by the automatic deletion of the operation log (including `php artisan exment:log-clear`).
- The cuts themselves are never deleted.

![Cuts (Japanese screen)](ja/img/log_watch/l07_checkpoints.png)

### What it finds and what it cannot find
**It finds**

- A row changed
- A row deleted
- The chain changed
- The last rows deleted (even with their chain: the end of the chain is also kept in the database of the data)
- Old rows put in afterwards (rows with a time more than 2 hours before)

**It cannot find (limits)**

- A row added **with the current time** by someone who can write to the log database looks like a real one. It is chained like the others. Only the copies sent out show it.
- Someone who can change the log database, the data database and the server could delete the latest rows together with their chain and the end kept. Without copies sent out, this is not found (the page says so).
- Someone who has both the database and the key of the server can make the chain again. Then too, only the copies can be compared.
- Old rows deleted together with a fake cut look like the retention. Check the list of the cuts and the copies.
- This feature **finds** changes of the logs. It does not **stop** them.

### Scheduled jobs
| Job | Command | When |
|---|---|---|
| Seal of the logs (chain the new rows) | `php artisan exment:log-seal` | Every 5 minutes |
| Check of the chain of the logs | `php artisan exment:log-verify` | Every day at 5:10 |

- 5:10 is after the deletion of the old logs by Log Management (every day at 3:40).
- While "Tamper detection of the logs" is off, or while there is no key, they do nothing.
- `exment:log-verify` prints the result of each log. When a change, a deletion or the like is found, it ends with the exit code 1.

## The list of the reads and writes of the data
The log of the reads and writes of the data is listed newest first, one sentence a row.

Example:

~~~
Taro Yamada (t001) — Changed — Sample Inc. (#12) of "Customers"
~~~

### Open the page
1. Open "Settings: System" > "Log Management" (the URL is `/log_management`).
2. On the row "Reads and writes of the data", press "See the list" (the URL is `/log_management/data_access`).

- The system administrators and the people of a role group with the "Audit" permission can open it.
- It does not need to be turned on in Feature Management.

!["Reads and writes of the data" in log management (Japanese screen)](ja/img/log_watch/l08_log_management_row.png)
![The list of reads and writes (Japanese screen)](ja/img/log_watch/l09_data_access.png)

### What the list shows
| Column | Content |
|---|---|
| Date and time | When it was read or written |
| What was done | "Who did what to which data of which table", as a sentence. The IP address is under it |
| Way | Page, API, MCP or System |
| (Links) | "Open the data", "History of this data" |

- The kinds are: Read, List, Export, Made, Changed, Deleted, Restored, Deleted for good, Encrypted value shown.
- For "Encrypted value shown", the column is shown too.
- The name of the data is its name **now**. Data in the trash keep their name. Data deleted for good show only their ID (such as #12).
- A read or a write without a user, such as by a job of the system, shows "System".
- The IP address is shown as "IP address in the logs" of Log Management says.
- "History of this data" opens the page of who read and who changed that data.
- 100 rows a page. Move with "Previous" and "Next".
- "Read", "List" and "Export" are kept only when "What the operation log keeps" of Log Management is "Every request (as before)".

### Filter
| Item | Content |
|---|---|
| From, to | `YYYY-MM-DD` or `YYYY-MM-DD HH:MM`. A date only in "to" means to the end of that day |
| User (code, name) | A part of the user code or the user name |
| Table | All tables, or one table |
| Data ID | A number |
| Kind | All kinds, or one kind |
| Way | All ways, or Page, API, MCP, System |

### CSV
"CSV (what is found)" downloads what the filter found as a CSV.

- The newest 100,000 rows at most.
- UTF-8 with a BOM, so Excel opens it as it is.
- The columns are: Date and time, User code, User name, Kind, Table, Data ID, Data, Column, Way, IP address.
- A value starting with `=`, `+`, `-` or `@` is written as text, so that a spreadsheet does not read it as a formula.
- The download itself is kept in the operation log (who, when, the conditions, how many rows).

## Limits
- Only system administrators can open the pages of the alerts and of the tamper detection.
- The page of the alerts shows only the latest 300 alerts.
- The alerts read back the last 24 hours at most.
- The key and where the copies go of the tamper detection can be set only in `.env` of the server.
- The tamper detection does not stop changes of the logs. It only finds them (see "It cannot find" above).
- A syslog server is sent to over UDP only (not encrypted).
- The CSV of the list of the reads and writes of the data has 100,000 rows at most.

## Common problems
| Problem | What to check |
|---|---|
| The page of the alerts or of the tamper detection does not open | The feature is turned on in Feature Management. You signed in as a system administrator |
| The alerts or the tamper detection are not in the menu | "Show" under "Menu" is on in Feature Management. On sites used since older versions, they are under "Admin Setting". The URL (`/log_alerts`, `/log_integrity`) also opens them |
| The mail of the alerts does not come | The system administrators have an email address. The [mail send setting](/mailsend_setting). Whether the bell came |
| No alert at all | The scheduled jobs (cron) run. No condition is set to 0 |
| "Many reads" or "Many exports" never come | "What the operation log keeps" of Log Management is not "Only the requests that change something" |
| The alert of the same person comes only once | Within "Hours to group the same alert", alerts are grouped. They are in "Alerts" |
| Many alerts came right after turning it on again | The logs of the time it was off (the last 24 hours at most) were read at once |
| "There is no key." is shown | `EXMENT_LOG_INTEGRITY_KEYS` of `.env`: the form (`ID:base64`) and the length (32 bytes or longer). The configuration cache was made again |
| It stays "Partway" | With many logs, one run does not read everything. It goes on every night. [Check now] also moves it on |
| "Old key needed" is shown | The old key was removed when the key was replaced. Write the old key back after the new one |
| "Deleted" is shown, and you know why | Rows deleted by other means than the retention or the automatic deletion of the operation log (a batch plugin, SQL...) leave no cut, so they are found as deleted |
| "Old rows not chained" is shown | Inside the chain, there are rows put in afterwards or written very late. While the rows already there are being chained after starting (5,000 a log every 5 minutes), the rows not sealed yet are not counted |
| The copies do not arrive | The value of `EXMENT_LOG_FORWARD_DRIVER`. For `file`, the path and the permission to write. For a syslog server, the host, the port, and that UDP gets through |
| The list of the reads and writes does not open | You are a system administrator, or in a role group with the "Audit" permission |
| "Read", "List" and "Export" are not in the list | "What the operation log keeps" of Log Management is "Every request (as before)" |
| The data shows only a number such as "#12" | That data was deleted for good |
| Tamper detection shows operation logs as "Deleted" (deleted by a plugin or SQL) | Deleting by the log retention or exment:log-clear leaves a cut and is not "Deleted". Deleting directly with a plugin (such as a batch deleting the operation log) or SQL leaves no cut, so it shows as "Deleted" |

## Related
- [Log](/logs)
- [Feature Management](/feature)
- [Scheduled jobs](/scheduled_jobs)
- [Mail template](/mail)
- [Mail send setting](/mailsend_setting)
- [Role group](/role_group)
- [Config](/config)
- [Changing or removing "admin" in the URL](/additional_prefix)
