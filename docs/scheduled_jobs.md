# Scheduled jobs
The jobs that the cron of the server (`php artisan schedule:run`) runs at set times. Open it from "Settings: System" → "Scheduled Jobs" (URL `/scheduled_jobs`).  
It is for system administrators. Here you can check that notifications, the automatic backup and the batches of plugins run.

Note: this screen is available in Exment v7.2.6 or later.  
Note: only system administrators can see this screen.

## Turn it on
1. In [Feature Management](/feature), set "Scheduled jobs" to "Use" and press [Save]. It is off at first. While it is off, the page cannot be opened (404).
2. Open "Settings: System" → "Scheduled Jobs".
3. In the cron part, check that the cron runs.
4. In the list of jobs, look at "Last run" and the recent runs of the job you want to check.

The runs are kept only while the feature is used.

## Cron
Shows when `schedule:run` last ran. When it has not run for more than 10 minutes, a warning is shown: notifications, automatic backups and plugin batches have stopped. Add this line to the cron of the server (the [Tuning](/tuning) page checks it too):

~~~
* * * * * cd /var/www/exment && php artisan schedule:run >> /dev/null 2>&1
~~~

## The jobs
| Item | What is shown |
|---|---|
| Job | The name of the Exment job and its command ("Plugin batch: name" for a batch plugin) |
| When | In words, such as "Every 5 minutes", "Every hour", "Every day at 3:30" |
| Next run | In your time zone |
| State | Why a job is not run (e.g. "Safety check" is not used) |
| Last run, recent runs | Start, end, duration, result, exit code, who ran it, the last 4 KB of its output |

The last 20 runs of each job are kept. Change the number with `EXMENT_SCHEDULED_JOBS_KEEP_RUNS` in `.env`.

### Many sites on one server (v7.3.1 or later)
When many sites run on one server (a SaaS, for example), they all start their daily jobs at the same second. With `EXMENT_SCHEDULE_SPREAD_MINUTES=10` in `.env` (0, the default, is off), the daily and hourly jobs of each site start 0 to 10 minutes later (at most 59).
- The shift of a site is always the same. It comes from `APP_URL`, or from `EXMENT_SCHEDULE_SPREAD_SEED` when it is set.
- The jobs every few minutes or every minute, and the batches of plugins, are not shifted.
- This list shows the shifted times.
- A daily job set near midnight can start after midnight, on the next date. None of Exment's daily jobs is after 23:00.

## When a job keeps failing
A job that failed 3 times in a row is shown in red, and the system administrators are told once, by a notice at the top of the page and a mail. A successful run resets it, and the next run of failures is told again. Change the number with `EXMENT_SCHEDULED_JOBS_ALERT_FAILURES` in `.env`.

## Run now
"Run now" starts the job at once, in the background. A job that is running cannot be started again.

But for a job without overlap protection (the hourly `exment:schedule` and plugin batches), the scheduled run does not wait for "Run now": pressing it just before the job is due (such as on the hour) may run the two at the same time. Do not press it close to the time the job runs.

The button is disabled (with the reason) in these cases; cron still runs the jobs:
- servers where PHP cannot start commands (no `proc_open`, as on some shared hosts)
- demo mode

## Command
~~~
php artisan exment:schedule-status          # a table of the jobs
php artisan exment:schedule-status --json   # per job: the last run and the failures in a row, as JSON
~~~

On a SaaS, each tenant sees only its own jobs and runs.

## Common problems
| Problem | Where to look |
|---|---|
| It says the cron has never run schedule:run | The cron of the server is not set. Set it as in [Task Schedule](/additional_task_schedule) |
| The cron runs, but a job is "Not run" | The reason is shown (for example, its feature is not used). Check [Feature Management](/feature) |
| "Run now" cannot be pressed | PHP's `proc_open` cannot be used on this server. The cron still runs the jobs |
| A job ends in "Failed" | Look at the output (the last 4KB) of the recent run and at `storage/logs/laravel.log` |

## Next
- [Task Schedule](/additional_task_schedule)
- [Tuning](/tuning)
