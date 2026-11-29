# Maintenance mode
Lets only system administrators into the site while data is moved or plugins are installed. Switch it in "Settings: System" > "Maintenance Mode" (the URL is `/maintenance`).  
This page is for system administrators.

Note: this screen is available in Exment v7.2.1 or later.  
Note: only system administrators can use this screen. Turn on "Maintenance mode" in Feature Management.

![Maintenance mode (Japanese screen)](ja/img/maintenance/maintenance1.png)

## During maintenance
- Only **system administrators, the one who started it, and the "IP addresses that get in"** get in.
- The others see the maintenance page with the "Message" and the planned end (HTTP 503). Logged-in users are logged out.
- Starts, ends and changes go to the operation log.

## Settings
| Item | What it does |
|---|---|
| Start | Empty for no plan (to start now, press "Start the maintenance now"). With a time, logged-in users see a notice at the top of the page until it starts |
| End | It ends by itself when the time passes (so it is not left on). Empty: it goes on until the end button is pressed |
| Message (ja, en) | The text shown on the maintenance page |
| IP addresses that get in | One per line. Ranges such as `192.168.0.0/24` are allowed. The page shows your IP address as the server sees it |
| API (OAuth, API keys) | "System administrators only", "Stop" or "Do not stop" |
| Stop the pages from outside | Stops public forms, share links, the safety check answer page, and approvals and answers in LINE |
| Stop the scheduled jobs | Stops the schedule and plugin batches. They run once after the end (a task at a set time, like the automatic backup, waits for its next time) |
| Stop the queue | Stops mails and other background work. It goes on from where it was after the end |

## An example
To stop the site tonight from 20:00 to 22:00 while you move data:

1. In [Feature Management](/feature), set "Maintenance mode" to "Use" (only the first time).
2. Open "Settings: System" → "Maintenance Mode".
3. Enter 20:00 tonight in "Start" and 22:00 in "End".
4. Enter a message such as "From 20:00 to 22:00 the site is closed to move data."
5. If someone works from the office network, enter its IP address in "IP addresses that get in".
6. Press [Save]. Until it starts, the logged-in users see a notice at the top of the screen.
7. At 20:00 the maintenance starts. If the work ends early, press [End the maintenance]. Otherwise it ends by itself at 22:00.

To stop the site right away, press [Start the maintenance now].

## Command
When the page cannot be opened, or from work on the server, a command can switch it too.

~~~
php artisan exment:maintenance status
php artisan exment:maintenance on --until="2026-12-01 09:00" --message="Under maintenance" --allow-ip=192.168.0.0/24
php artisan exment:maintenance off
~~~

`php artisan down` (used by the update from the page and by the restore) is separate and works as before.

## Related
- [Feature Management](/feature)
- [Backup](/backup)

## Common problems
| Problem | Where to look |
|---|---|
| You cannot get in yourself | System administrators and the one who started it get in. If you still cannot, run `php artisan exment:maintenance off` on the server |
| It says the server's operator is doing maintenance, and you cannot end it | The operator of the server started it. It cannot be ended from this page |
| The "under maintenance" page does not go away (after an update and so on) | That is the maintenance of `php artisan down`. See "Release maintenance mode" in [Troubleshooting](/troubleshooting) |
