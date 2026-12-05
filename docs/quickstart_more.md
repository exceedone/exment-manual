# Additional settings
When the [installation procedure](/quickstart) is finished, Exment runs.  
However, some features need additional settings. This page is for the infrastructure staff and administrators who have finished the installation.  
From the list below, open the page of the feature you want to use and set it up by following the steps.

## Needed on every site
### Task Schedule
Notifications, the automatic backup, schedules, the batches of plugins and so on run at fixed times. For that, the cron of the server (the Task Scheduler on Windows) must run `php artisan schedule:run` every minute.

~~~
* * * * * cd /(root directory of Exment) && php artisan schedule:run >> /dev/null 2>&1
~~~

- For the detailed steps (Linux, Windows, rental servers), see [Task Schedule](/additional_task_schedule).
- You can check that it runs on the [Scheduled jobs](/scheduled_jobs) page, or in "Scheduled tasks (schedule:run, cron)" of [Tuning](/tuning).

## List of settings
| What you want to do | Page |
| --- | --- |
| Change or remove the value, such as "/admin", in front of the URLs (a new installation of v7.2.1 or later has none by default) | [Change / delete "admin" included in URL](/additional_prefix) |
| Run processes at fixed times, such as the automatic backup and deadline notifications | [Task Schedule](/additional_task_schedule) |
| Stop communication from the server to outside servers, such as getting the update information of Exment | [Server external communication off](/additional_disable_outside_api) |
| Cache the definitions of tables, columns, views, workflows and so on, to make it faster | [Enable Caching](/additional_cache) |
| Save files to FTP, AWS S3 and so on instead of the local server | [Change File Save Location](/additional_file_saveplace) |
| Change the upload size of attached files, the memory of PHP and the timeout | [Changing PHP settings](/additional_php_ini) |
| Limit the web pages and the API by IP address | [IP filter](/additional_ip_filter) |
| Let in only the access from chosen countries | [Access by country](/country_filter) |
| The API returns 429 Too Many Requests | [When 429 error occurs in API](/additional_429_too_many) |
| Add a "label" column to the results of the data API | [Add label column with data acquisition API](/additional_api_label) |
| Add your own options to "Available Characters" of "One-Line Text" | [Add original option in the setting "Available Characters" of column type "One-Line Text"](/additional_available_characters) |
| Run some processes, such as notifications, later (queue) | [Delayed execution of notification processing](/additional_queue) |
| Run Exment behind a reverse proxy | [Reverse proxy settings](/additional_reverse_proxy) |
| Search fast with the full-text search engine "Meilisearch" when there is a lot of data | [Using the full-text search engine (Meilisearch)](/additional_meilisearch) |
| Show more detailed setting items on the screen | [Expert mode](/additional_expert) |

## Check speed and safety
- [Tuning](/tuning): the settings for speed
- [Security check](/security_check): the settings for safety
- [Email sending settings](/mailsend_setting): the settings for sending email

## Next
- [Task Schedule](/additional_task_schedule)
- [Tuning](/tuning)
