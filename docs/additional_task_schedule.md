# Task schedule
This setting makes Exment run processes automatically at fixed times (the task schedule).  
It needs additional settings on the server side. The steps differ between Linux and Windows.

The task schedule is used for the following.

- Back up the database and files every day at a fixed time.  
- Following the notification settings, send mail at a fixed time to the people related to the data that matches the conditions.
- Check earthquake information every minute and, if there is an earthquake that matches the conditions, send a [safety check](/safety_check) automatically (the "exment:safetywatch" command).
- When the full-text search engine (Meilisearch) is used, repair the difference between the database and the index automatically once a day (the "exment:meili-reconcile" command).  
Note: It runs at the time of "MEILISEARCH_REPAIR_AT", only when "MEILISEARCH_REPAIR_ENABLED" is true. For details, see [the page of the full-text search engine (Meilisearch)](/additional_meilisearch).

<figure class="dg" data-dg="cron_how" role="group" aria-label="How the task schedule works">
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-i i-clock"></i><div class="dg-t"><b>Timer of the server</b><small>Linux: cron</small><small>Windows: Task Scheduler</small></div></div>
<div class="dg-arrow"><span>Every minute<em>schedule:run</em></span></div>
<div class="dg-node c-violet main"><i class="dg-i i-box"></i><div class="dg-t"><b>Exment</b><small>Checks whether there is something to run now</small></div></div>
<div class="dg-arrow"><span>At the fixed time</span></div>
<div class="dg-col wide">
<div class="dg-node c-green sm"><i class="dg-i i-data"></i><div class="dg-t"><b>Auto backup</b><small>Every day at a fixed time</small></div></div>
<div class="dg-node c-green sm"><i class="dg-i i-bell"></i><div class="dg-t"><b>Notification mail</b><small>To the people related to the matching data</small></div></div>
<div class="dg-node c-green sm"><i class="dg-i i-warn"></i><div class="dg-t"><b>Safety check</b><small>When an earthquake matches the conditions</small></div></div>
</div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Run it as the same user as the web server</b><span class="dg-chips"><span>Good</span></span><small>Example: www-data on Ubuntu</small><small>On a rental server: your own user</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>Run it as another user</b><span class="dg-chips"><span>Avoid</span></span><small>The web screens may become unable to write to files such as the logs</small></div></div>
</div>
<figcaption>On the server you only set “call Exment every minute”. Exment decides what to run and when</figcaption>
</figure>

### Setup steps(Linux)
Run it as the same user as the web server. With another user, the web screens may become unable to write to files such as the logs. For example: `www-data` on Ubuntu (`sudo crontab -u www-data -e`), your own user on a rental server.

**(1) Run the following command.**

~~~
crontab -e
~~~

**(2) The Cron setting screen appears. Write the following.**

With this, the artisan schedule command runs every minute. After that, Exment runs the tasks at the fixed times.  
Note: The lines below are an example. The way of writing and the settings can differ by OS and service.

~~~
# Ordinary Linux
* * * * * cd /(Exment root directory) && php artisan schedule:run >> /dev/null 2>&1

# Xserver (the same PHP version as the one chosen on the control panel, by its full path; PHP 8.3 here)
* * * * * cd /(Exment root directory) && nice -n 15 /usr/bin/php8.3 artisan schedule:run >> /dev/null 2>&1

# Sakura Internet
* * * * * cd /(Exment root directory); php artisan schedule:run >> /dev/null 2>&1
~~~

> **On a rental server (Xserver, etc.)**: `php` in cron can be the default PHP of the server, not the one chosen on the control panel. Write the full path of the same PHP version as the control panel ([rental server](/install_rental)).

### Setup steps(Windows)
- Run the following command and copy the place (path) of the php.exe file.  

~~~
where php
// C:\xampp\php\php.exe
~~~

- In the Windows menu, enter "task" and start the Task Scheduler.  
![Windows Task Scheduler settings](img/quickstart/task_windows2.png)

- In the Task Scheduler, click "Create Task".
![Windows Task Scheduler settings](img/quickstart/task_windows6.png)

- On the "General" tab, set as follows. ("Name" can be any name you like)
![Windows Task Scheduler settings](img/quickstart/task_windows1.png)

- Click the "Triggers" tab. Create two triggers.  
    (1) Click the "New" button.  
    Then enter the following.  
    - Begin the task: At startup
    - Repeat task every: 1 minute
    - For a duration of: Indefinitely
    - Check "Enabled"  
    Click "OK" when done.  
![Windows Task Scheduler settings](img/quickstart/task_windows3_1.png)

    (2) Click the "New" button again.  
    Then enter the following.  
    - Begin the task: At task creation/modification
    - Repeat task every: 1 minute
    - For a duration of: Indefinitely
    - Check "Enabled"  
    Click "OK" when done.  
![Windows Task Scheduler settings](img/quickstart/task_windows3_2.png)

- On the "Actions" tab, click the "New" button.  
Then enter the following.
    - Action: Start a program
    - Program/script: the path to php that you copied earlier
    - Add arguments: (Exment root directory)/artisan schedule:run
![Windows Task Scheduler settings](img/quickstart/task_windows4.png)

- On the "Settings" tab, check "Run task as soon as possible after a scheduled start is missed".
![Windows Task Scheduler settings](img/quickstart/task_windows5.png)

- On a laptop, on the "Conditions" tab, uncheck "Start the task only if the computer is on AC power". 
![Windows Task Scheduler settings](img/quickstart/task_windows9.png)

- When the settings so far are done, click OK.  
A screen to enter the user credentials appears, so enter your password.  
![Windows Task Scheduler settings](img/quickstart/task_windows7.png)

- Finally, in the "Task Scheduler Library", select the task you made and click "Run". 
![Windows Task Scheduler settings](img/quickstart/task_windows8.png)

This completes the settings.


## Checking when it does not work (v4.0.6 or later)
When it does not work, find where the cause is by the following two ways.

| Way | What you learn |
| ---- | ---- |
| Log output | Whether the schedule is called from cron or the Task Scheduler |
| Run the command directly | Whether the notification and backup settings themselves are correct |

<figure class="dg" data-dg="cron_check" role="group" aria-label="How to check when it does not work">
<div class="dg-row">
<div class="dg-node c-blue h main"><i class="dg-n corner">1</i><i class="dg-i i-file"></i><div class="dg-t"><b>Output the log</b><small>Add this line to .env</small><small>EXMENT_DEBUG_MODE_<wbr>SCHEDULE=true</small><small>Look at storage/logs/laravel.log</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-group c-red"><div class="dg-title"><i class="dg-i i-clock"></i>No log every minute</div>
<div class="dg-node c-red"><i class="dg-i i-gear"></i><div class="dg-t"><b>Check the settings of cron or the Task Scheduler</b><small>Exment is not being called</small></div></div>
</div>
<div class="dg-group wide c-green"><div class="dg-title"><i class="dg-i i-check"></i>There is a log every minute</div>
<div class="dg-node c-blue"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>Run the command directly</b><small>php artisan exment:schedule</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-amber"><i class="dg-i i-pencil"></i><div class="dg-t"><b>It does not work as you expect</b><small>Check the settings of the notification or the backup</small></div></div>
</div>
</div>
<div class="dg-foot box">When you run the command directly, notifications that match are really sent, and the backup really starts. Do it at a time that has little effect on the users.</div>
<figcaption>First check whether Exment is called every minute. If it is, check the settings of the notification or the backup</figcaption>
</figure>

### Log output
We recommend checking while writing logs.  
v4.0.6 added debug logs for the schedule run. Check by the following steps.

#### How to set the log output
- Add the following to the .env file and save it.

~~~
EXMENT_DEBUG_MODE_SCHEDULE=true
LOG_LEVEL=debug
~~~

If there is already a `LOG_LEVEL` line, change that line. This log is not written when `LOG_LEVEL` is `error` or similar (in the zip for easy installation, the default is `error`).

- Run the following command so that the settings are read.

~~~
php artisan config:clear
~~~

- With this, logs are written to /storage/logs/laravel.log when the schedule is defined and when it runs.  
If the task schedule is set correctly, a log is written every minute.


#### Contents of the logs

Check them from the top of this table.

| Log | When it is written | What to check |
| --- | --- | --- |
| `Exment schedule debug defined.` | When the definition of the schedule is finished | If it is not written, the schedule may not be called correctly. Review the settings of cron or the Task Scheduler |
| `Exment schedule debug everyMinute called.` | Every minute | Same as above |
| `Exment schedule debug hourly called.` | At minute 0 of every hour (the same definition as the real schedule command of Exment) | Look for this log first. If it is written every hour, the schedule works correctly |
| `Exment schedule command called.` | When the schedule command of Exment starts to run | If this log is written but notifications or backups do not run as you expect, review the settings of the notifications or backups |


#### Notes
This log cannot tell "a run from the schedule" from "a run of an ordinary command". A log is also written when you run an ordinary command.  
When you have finished checking, remove the setting value EXMENT_DEBUG_MODE_SCHEDULE, put `LOG_LEVEL` back to its value before, and run `php artisan config:clear` again (`php artisan config:cache` if you use the cache of the settings).


### Run the command directly
When notifications or backups do not work correctly, you can also run the schedule command of Exment yourself to check.  
**When you run it, notifications that match are really sent, and the backup really starts.** Run it at a time that has little effect on the users.

Run the following command.

```
php artisan exment:schedule
```

This command does the following. Normally both run only at minute 00, but when you run the command directly, they run at once.

- Runs the notifications (The Passage of Time) whose "Notification Time" matches.
- Runs the auto backup when "Auto Backup Start Time(hour)" matches.

If it works as you expect with this command, the schedule (cron or the Task Scheduler) may not be working correctly for some reason.  
Use this when you look for the cause.



[←Back to list of additional settings](/quickstart_more)
