# (For advanced users) Auto update
The setting for updating Exment by itself when a new version comes out.  
You register on the server a job that runs every day at a fixed time (the periodic update job).

- For the usual way to update, and how far the version goes up, see [Update](/update).

> <span class="red bold">If your auto update uses an update batch downloaded before December 14, 2026</span>: it may have stopped just before the last step, the database update. Overwrite the update batch with the new one (line 2 says `v1.4.0` or later; `v1.4.1` or later for sites on Exment 6.2, 7.0 and 7.1) and run it once yourself. See [If you update automatically](/update_auto_force). On Windows: `v1.4.2` or later.

> <span class="red bold">Sites on Exment 6.2, 7.0 and 7.1</span>: use an update batch whose line 2 says `v1.4.1` or later for the auto update. If you have already updated with an older batch, run `php artisan exment:update` once more (answer yes if it asks for a confirmation), and check that `php artisan migrate:status` shows no Pending. On Windows: `v1.4.2` or later.

## Specification of the auto update
Every time it runs, the registered job does the following.

- Calls a Web API and gets the latest version of Exment (1)
- Gets the version of the installed Exment (2)
- If (1) is newer than (2), runs the update batch
- If (2) is a version that starts with "dev", no update is done

## How to set up
The steps are different for Linux and Windows.

| Server | Where to look | What is used |
|---|---|---|
| Linux (including Sakura Internet and XServer) | Setup steps (Linux) | The update batch, ExmentAutoUpdate.bash, jq, cron |
| Windows | Setup steps (Windows) | The update batch (run it by hand) |

### Setup steps (Linux)
**(1) Put the update batch in place**

Download the [update batch](/update) and put it in the project folder of Exment.  
Download the file that fits your environment.

- For Sakura Internet : ExmentUpdateLinuxSakura.sh
- For XServer : ExmentUpdateLinuxXserver.sh
- For others : ExmentUpdateLinux.sh

> The shell that does the update has been updated. Please check [Update](/update) and replace your file.  
Please check that the second line of the shell file shows the version "v1.4.0" or higher (from v1.4.0, it updates the database without stopping on a production site too; see [If you update automatically](/update_auto_force)). On sites with Exment 6.2, 7.0 or 7.1, use "v1.4.1" or higher (from v1.4.1, it updates the database on these versions too; on 6.2, when a newer Composer (2.9 or later) stops `composer update`, it updates Exment alone). On Windows: `v1.4.2` or later.

**(2) Download the batch that checks for updates**

Run the following commands in the root directory of the Exment project.

~~~
wget https://exment.net/downloads/cmd/ExmentAutoUpdate.bash
chmod 775 ExmentAutoUpdate.bash
~~~

**(3) Install "jq"**

A library called "jq" is used. Check with the following command whether the "jq" command is installed.

```
jq --help
```

- If something like "command not found" is shown, the jq command is not installed.  
Install the jq command in [the way of the official document](https://jqlang.org/download/).

**(4) Write the place of composer in the update batch**

Look up the path of composer. Run the following command in any path and copy the result.

```
which composer
# Example result
# /home/xxx/usr/local/bin/composer
```

Edit the downloaded ExmentUpdateLinux.sh (or ExmentUpdateLinuxSakura.sh, ExmentUpdateLinuxXserver.sh).  
Change the value of composer_path in the file to the result of "which composer".

```
# composer_path=''
# Change it as below
composer_path='/home/xxx/usr/local/bin/composer'
```

**(5) Register it in cron**

Run the following command.

~~~
crontab -e
~~~

The Cron setting screen appears. Write the following.

~~~

###Add the lines below
(minute to run) (hour to run) * * * cd /(root directory of Exment); bash ExmentAutoUpdate.bash >> storage/logs/ExmentAutoUpdate.log 2>&1
# Example: to run the Exment under the path /var/www/exment every day at 3:00
0 3 * * * cd /var/www/exment; bash ExmentAutoUpdate.bash >> storage/logs/ExmentAutoUpdate.log  2>&1
~~~


#### For XServer, also do the following

- Run the following command to look up the HOME path.

```
echo $HOME
# Example result
# /home/xxx
```

- Then edit the downloaded ExmentUpdateLinuxXserver.sh.  
Change the value of home_path to the result of "echo $HOME".

```
# home_path=''
# Change it as below. Do not put "/" at the end
home_path='/home/xxx'
```


#### Setup complete
- Now ExmentAutoUpdate.bash runs every day at the fixed time. If there is a newer version, it is installed automatically.
- The log of the auto update is kept in storage/logs/ExmentAutoUpdate.log.
- On the morning after an auto update, check the log and the [version of Exment](/update?id=1-check-your-current-version). If something went wrong, you can go back with the steps of [Go back to the version before the update](/update?id=go-back-to-the-version-before-the-update).




### Setup steps (Windows)
On Windows, there is no file for running the update automatically. Please do it by hand as follows.

1. Download the [update batch ExmentUpdateWindows.bat](https://exment.net/downloads/cmd/ExmentUpdateWindows.bat) and put it in the project folder of Exment.

2. In the Command Prompt, go to the project folder of Exment and run `ExmentUpdateWindows.bat`. See [Update](/update) for details.

> If you registered ExmentAutoUpdate.exe in Task Scheduler before, please stop that task. ExmentAutoUpdate.exe may not find new versions (it checks an old address).
