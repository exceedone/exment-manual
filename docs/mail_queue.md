# Failed mails and queue
A page to send again the mails that could not be sent, and to check the state of the queue (the work run later). Open it from "Settings: System" > "Failed Mails and Queue" (the URL is `/mail_queue`).

Note: This page is available in Exment v7.3.0 or later.  
Note: Only the system administrators can use it.  
Note: It is off at first. To use it, turn it on in "Feature Management" ([Settings](#settings)).

## What you can do
| Part | What you can do |
|---|---|
| Queue | Check the connection of the queue (`QUEUE_CONNECTION`), the jobs waiting, the failed jobs, and whether the queue worker runs |
| Failed jobs | See the last failed jobs, and retry or forget them one by one |
| Failed mails | Send again, one by one or chosen together, the mails that could not be sent after some tries |

## Settings
1. Open "Settings: System" > "Feature Management".
2. Turn on "Failed mails and queue", and save.
3. "Failed Mails and Queue" appears in "Settings: System" of the menu.

### Days the failed mails are kept
- While this page is used, the mails that could not be sent are kept encrypted, so they can be sent again. They are kept for 30 days.
- To change the days, write `EXMENT_MAIL_QUEUE_KEEP_DAYS` in `.env` (for example `EXMENT_MAIL_QUEUE_KEEP_DAYS=14`).
- The mails that failed while the page was off are not kept.

### When the queue is used
Without a queue (`QUEUE_CONNECTION=sync`), the mails and the jobs are sent while the page is answered. The "Queue" part of this page only shows that no queue is used.  
To use a queue, set `QUEUE_CONNECTION` in `.env` to `database` (or `redis`, `sqs`), and run a queue worker ([Delayed execution of notifications](/additional_queue)).

## How to use it
### Check the state of the queue
1. Open "Settings: System" > "Failed Mails and Queue".
2. In the "Queue" part, check the numbers of the jobs waiting and the failed jobs, and the state of the queue worker.

| State of the worker | Meaning |
|---|---|
| Running | A worker ran the last check job |
| Not running | No worker ran the check job for 15 minutes after it was queued. Start a worker (the page shows an example of the command) |
| Not known yet | No check job has been queued yet |
| Not needed (no queue) | No queue is used (`QUEUE_CONNECTION=sync`) |

Whether a worker runs is checked with a job the scheduler (cron) puts in the queue every five minutes. Also check that the task scheduler of the server (cron) runs ([Scheduled jobs](/scheduled_jobs)).

### Retry or forget a failed job
1. Open "The last failed jobs".
2. Check the time it failed, the job, the connection / queue and the error.
3. To run it again, press "Retry". When it is not needed, press "Forget". A job forgotten cannot be retried later.

### Send a failed mail again
1. In the "Failed mails" part, choose the period and the mail template, and press "Search".
2. Check the address, the subject and the tries.
3. To send one mail again, press "Send again" on its row. To send some together, select the rows and press "Send the selected mails again".
4. The mails sent again are put in the queue again. Once sent, they are in the "Mail send log". The person who sent it again and the time are shown on the row as "Sent again".

## Mails that cannot be sent again
The following mails cannot be sent again from this page, because their body is not kept. The reason is shown on the row. Send them again from where they were sent (the notification, the workflow, the password reset and so on).

| Reason | Description |
|---|---|
| It failed while this page was not used | While the page is off, the mails are not kept |
| A mail whose body is not kept | The security mails (two-factor authentication, password reset and so on), and the mails whose body the log settings do not keep |
| A mail with its files in a zip with a password | The password is not kept, so the body is not kept either |
| Past the days kept | Deleted after 30 days (`EXMENT_MAIL_QUEUE_KEEP_DAYS`) |
| The key of the application changed | The mail kept cannot be read |
| The attached file is no longer there | The file was deleted |
| The service of the encryption keys was not reached | The body could not be encrypted, so it was not kept |
| Sent again already | The same mail can be sent again only once |

## FAQ
### "Not running" is shown
The queue worker has stopped. Start a worker on the server, and make it start again by itself when it stops (systemd or supervisor on Linux, the Task Scheduler on Windows). About 5 minutes after it starts, "Running" is shown.

### A mail sent again does not arrive
A mail sent again is put in the queue again. Check that the queue worker runs and that the mail settings are right ([Email sending settings](/mailsend_setting)). When it fails, it appears on this page again.

### Is it safe to keep the failed mails?
The body is kept encrypted, and deleted after the days kept. What must not be kept, such as the security mails, is not kept.
