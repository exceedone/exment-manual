# Insights
Insights count the logs and show, on one page, how the site is used and how it runs: who uses it and how much, the tables used the most, the login failures, the calls of API keys and AI (MCP), the failures of mails and webhooks, the slow pages and more, in charts and tables for the period you choose.  
There is also "My insights", where each person sees only their own use ([below](#my-insights)).

Note: This page is available in Exment v7.3.1 or later.  
Note: It is off at first. To use it, turn it on in "Feature Management" ([Settings](#settings)).

## Who can see it
| Page | Who can see it | What they see |
|---|---|---|
| Insights | The system administrators, and the users of role groups with the "Audit" permission | The numbers of the whole site. The details by person are shown only to the users with the "Audit" permission |
| My insights | The users allowed in the feature management (chosen by role group) | Their own numbers only. The numbers of the other users (administrators included) are not shown |

The "Audit" permission is given in the "System" permissions of a role group (it lets the user read the logs and the IT audit report, not change them).

## Settings
1. Open "Settings: System" > "Feature Management".
2. Turn on "Insights". To use My insights too, also turn on "My insights" and choose the users who can use it by role group.
3. Save. "Insights" appears in "Settings: System" of the menu (the URL is `/insights`).

![Insights and My insights in the feature management (Japanese screen)](ja/img/insights/insights_settings.png)

### How it is counted
- Every night at 4:50, the logs up to the day before are counted into a small table (`insight_daily`). The page reads this table, so it shows quickly even on a site with many logs.
- On the first night after it is turned on, the 30 days before are counted too.
- For today, only what is quick to count is shown.
- The counting runs as a scheduled job. Check that the task scheduler of the server (cron) runs ([Scheduled jobs](/scheduled_jobs)).
- The counting does not change the data. While Insights is off, the nightly counting does not run either.

To count now, or to count again for the days you choose, run this on the server.

~~~
# count the days not counted yet (up to yesterday)
php artisan exment:insights

# count again for the days chosen (runs even while Insights is off)
php artisan exment:insights --from=2026-11-01 --to=2026-11-30
~~~

When "The table of the insights is not there yet" is shown, run `php artisan exment:update`.

## How to use it
1. Open "Settings: System" > "Insights".
2. Choose the period: "Last 7, 30, 90 or 365 days", or enter the dates from and to and press "Show".
3. The page has four parts, from the top: "Use", "Safety", "Security" and "Health". "Source log" at the top right of a card opens the log its numbers come from (the operation log, the logins, the records of the API and so on).
4. To save a table as CSV, press "CSV".

![Insights (Japanese screen)](ja/img/insights/insights1.png)

| Part | Cards | What you can see |
|---|---|---|
| Use | Users, tables, most used views, by person (Audit), data growth, file storage | The users a day, a week and a month, the most and the least used tables, how the data and the attachments grow |
| Safety | Login failures and lockouts / changes of settings and permissions / API keys / AI (MCP) | Login failures and lockouts, the changes on the settings pages and of the permissions (with a link to the IT audit report), the calls and the refusals of API keys and AI |
| Security | Checks of the settings, logins, administrators, accounts, API keys and AI, backups, plugins and encryption keys | The result of the security check, the IP addresses that failed and the logins from new places, the people with the system administration permission and its changes, two-factor authentication and password expiry, API keys with a long expiry, usable from any IP or not used, the last successful backup, plugins installed by hand, and more |
| Health | Mails and webhooks, errors of pages and requests, slow pages, schedule and queue, features and plugins used | Mails and webhooks not sent, errors in the browsers, pages that took 3 seconds or more to show, failures of the schedule and the state of the queue |

![Use (Japanese screen)](ja/img/insights/insights2.png)

- The security cards are checked and shown one by one. The results are kept for 10 minutes. "Check again" makes them again.
- From "Least used tables" and the large tables, you can open the settings of the [archive](/log_management) (as a system administrator, when the archive is used).
- When there are "Slow pages", see the suggestions (indexes and more) on the [Tuning](/tuning) page. The errors of the browsers and the slow pages come from the [browser log](/log_management).

![Security (Japanese screen)](ja/img/insights/insights_security.png)

## My insights
A page where users see only their own use. Open it from "Settings" in the user menu at the top right > "My insights" (the URL is `/auth/insights`).

![My insights (Japanese screen)](ja/img/insights/my_insights1.png)

| Card | What you can see |
|---|---|
| Logins | The days you logged in, the logins by hour, the browsers you log in with |
| Safety | Login failures with your name, logins from new places (IP addresses not used before) |
| Data used often | The tables you read often, the views you open often |
| Data made and changed | The rows you made and changed, the approvals waiting for you, your requests (in progress) |
| File sharing | The files you opened and uploaded, the share links you made |
| API keys and AI (MCP) | Your API keys and their warnings (usable from any IP, not used for 90 days, long expiry), and the calls AI made as you |

When there are login failures or logins from new places you do not know of, change your password and tell your administrator.

## FAQ
### No numbers, or "Not counted yet" is shown
The counting at 4:50 every night has not run yet. On the day Insights is turned on, the numbers are shown from the next morning. To see them now, run `php artisan exment:insights`. When nothing is shown after some days, check the task scheduler of the server (cron) and the result of `exment:insights` on the "Scheduled jobs" page.

### The details by person are not shown
The details by person are shown only to the users with the "Audit" permission. Even a system administrator sees only the totals without the "Audit" permission.

### Does the counting make the server slow?
The counting runs at night, one day at a time, and the page reads only the table counted. It does not change the speed of the pages in the daytime.

### What happens to the numbers when old logs are deleted?
The table counted (`insight_daily`) stays, so the numbers of the days already counted do not change. When you count again for some days after deleting logs, only the logs left then are counted.
