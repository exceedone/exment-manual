# Log Management

"Settings: System" ("Admin Setting" on sites used since older versions) → "Log Management" manages the logs of the site in one page (Exment 7.3.0 or later).
The system administrators and the role groups with **Audit** see it. Only the system administrators change the settings and download the files and the archives.

## Kinds of logs

| Kind | Where | Kept (default) |
|---|---|---|
| Operation log | database | as its own automatic deleting (the "Operation Log" page) |
| Login records | database | 365 days |
| Application log | storage/logs | the daily files 90 days (one laravel.log is never deleted) |
| System performance log | database | until deleted, as before (the days kept can be set from v7.3.3) |
| Browser log (only when it is used) | database | 30 days |

The scheduled job "Logs: delete the old ones" (`php artisan exment:log-maintenance`, every day at 03:40) deletes the old logs. 0 days: kept until deleted.

## Settings

- **Days the login records / the daily files of the application log are kept**
- **System performance log: days kept** (v7.3.3 or later): the rows older than this are deleted by the same nightly job. Empty or 0: kept until deleted (as before). They are not archived first: they measure the speed of the site, not who did what
- **Level of the application log**: the lowest level written (debug, info, notice, warning, error). Empty: LOG_LEVEL of the site
- **One file of the application log a day**: laravel-YYYY-MM-DD.log, deleted after the days kept
- **What the operation log keeps**: every request (as before), or only the requests that change something

## Login records

Filter by dates, login name and result (success, failure, locked out, logout) and download as CSV. A failure has its reason (wrong password, unknown user, 2-step verification failed).

## Browser log

To answer the questions of the users, such as "the page looks wrong" or "nothing happens when I press the button", Exment keeps what happened in their browsers.

- **Script error**: an error of a script of the page (the message, and the file and the line)
- **Request failed**: a request from the page that failed (the status and the time it took). When something in front of the site, such as a firewall, answered in place of Exment, a note of it is kept too ([When a firewall or a proxy stops a save](/troubleshooting_firewall))
- **Page opened** (only when chosen in the settings): the page opened, and the time it took to show

No value typed, no text of the page, no body sent, no value of a URL, no cookie and no token is kept. Mail addresses and the like in the messages are hidden.

### Start using it
It is off at first.

1. As a system administrator, open "Settings: System" > "[Feature Management](/feature)".
2. Turn on "Browser log", choose the role groups whose users send it, and press [Save].

Only the browsers of the users in the role groups chosen send it, together every few seconds. The other browsers send nothing. The rows of one user have a limit (300 rows in 10 minutes); the rows over it are not kept.

### Open the page
In the list of "Settings: System" > "Log Management", press "Open" on "Browser log" (the URL is `/log_management/browser`).

- The system administrators and the people with "Audit" in a role group can see it.
- The newest first, 100 rows a page. You can narrow it by date and time (from, to), user (code or name), kind, and path or message.
- The columns are: date and time, user, kind, page / request, detail (status, time, message), and browser (the browser, the OS, the size of the screen, the language, the mark of the tab). The mark of the tab tells you what happened one after another in the same tab.

### Settings
A system administrator sets them in "Settings of the browser log" at the bottom of the same page.

| Item | Description |
|---|---|
| Pages opened | On: the pages opened and their time are kept too (more rows). Off (default): the errors and the failed requests only |
| Kept | The days kept. Empty: 30 days. 0: never deleted |

- The old rows are deleted by the scheduled job "Logs: delete the old ones", as the other logs. When the archive is used, they are put in the archive before they are deleted.
- When "Pages opened" is kept, the pages that took 3 seconds or more to show appear in "Slow pages" of Insights ([When Exment feels slow](/performance)).

### Use it for a question
1. Narrow it to the user who asked, and about the date and time.
2. Look at "Script error" and "Request failed". The rows with the same mark of the tab show what was done before it happened.
3. When the status of a failed request is 403, 419, 5xx or the like, also look at the application log (`storage/logs`) at the same time.

## Archive

With "Put the old logs in a gzip file a month before they are deleted", the old logs go to one file a month and a kind (`log_archive/<kind>/<kind>-YYYY-MM.csv.gz`, `.log.gz` for the application log) before they are deleted.

- Where: this server (storage/app/log_archive, 600) or where the backups go (S3 when the backups are on S3; encrypted by S3)
- "Encrypt the archive with APP_KEY": the months written from then on are encrypted. **If APP_KEY is lost, the archive cannot be read.**
- The years the archive is kept

## Personal data in the logs

Logs can be stolen. From Exment 7.3.0 the logs keep as little personal data as they need.

- **Keep the input in the logs** (off by default): off, the operation log (pages, API, MCP) keeps the keys of what was sent with the values as `***`, and the application log masks mail addresses and the values in SQL. On: the values as before (passwords, tokens and secret keys are still masked)
- **IP address in the logs**: as it is (default), shortened (IPv4 /24, IPv6 /64), or hashed (the same address gives the same text). Audits usually need the address as it is
- **Do not keep the body in the mail send log** (off by default: the body is kept as before)
- A failed login keeps no typed text (it may be a password typed in the wrong field)
- New log files are made 0640 (`EXMENT_LOG_FILE_PERMISSION` in `.env`; 0660 when cron runs as another user of the group). `php artisan exment:setup-dir` makes storage/logs 02770/0640 and the archive 02700/0600
- The request debug mode (`EXMENT_DEBUG_MODE_REQUEST`) never writes the cookies nor the credentials

The [security check](/security_check) item "Logs and personal data" warns when the input is kept, when a debug mode is on, or when the files of the logs can be read by everyone.

## Updating to 7.3.0

<span class="red bold">From 7.3.0 the operation log keeps no values of what was sent (only the keys), the application log masks mail addresses and the values in SQL, and new log files are 0640. To keep the values as before, turn on "Keep the input in the logs" in Log Management.</span>
`php artisan exment:update` says this once.
