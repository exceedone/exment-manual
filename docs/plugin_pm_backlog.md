# Backlog import (ExmentPMBacklog, official plugin)
A plugin that takes the issues, comments, attachments, wiki, shared files and pull requests of a Backlog project into a project of [Project Management](/plugin_pm) (ExmentPM) at a set interval. Backlog is the master, and it is one way, from Backlog to Exment. You can also use it to move from Backlog to Exment. It is free.

- Name: Exment Plugin PM Backlog link. The internal name is `ExmentPMBacklog` (0.2.2).
- Source code: [exceedone/exment-plugins (project-management/ExmentPMBacklog)](https://github.com/exceedone/exment-plugins/tree/main/project-management/ExmentPMBacklog)

## Companies it fits
- Those who want to move from Backlog to Project Management of Exment. Those who want to use both for a while and move to Exment step by step.

## What is synced in which direction
| Backlog | Direction | Exment (Project Management) | Condition |
| --- | --- | --- | --- |
| Issues (subject, details, status, type, priority, category, milestone, assignee, start date, due date, estimated and actual hours, resolution, parent issue) | → | Issues | |
| Custom attributes | → | Custom attributes of the issue (fields with the same name) | ExmentPM schema 31 or later |
| Comments | → | Comments | |
| Attachments (up to 20 MB) | → | Attachments of the issue. `![image][name]` in the body is rewritten to point to that attachment | |
| Wiki | → | The project's wiki (a name like "parent/child" becomes parent and child pages) | "Wiki" of the project is on |
| Shared files (up to 20 MB) | → | The "Backlog" folder in the project's files (a changed file becomes a new version) | "Files" of the project is on |
| Git pull requests | → | Pages under "Git: repository name" in the wiki (the diffs are not kept) | "Wiki" of the project is on |

- Nothing is written from Exment to Backlog. What you change in Exment is overwritten with Backlog's content at the next import.
- The created time, the updated time and the creator are Backlog's. Backlog's creator and so on are also kept in "Migrated from" of the issue.
- The import sends no notifications (an @ in a comment does not notify either).
- Git repositories (code) are not imported. The connection screen shows the commands to move them to another Git service (`git clone --mirror`, `git push --mirror`) and a field to write where you moved them.

## Requirements
- Project Management (ExmentPM) 1.7.7 or later
- To run at set times, the [task schedule](/additional_task_schedule) (`php artisan schedule:run` every minute) is needed. Without it, [Sync now] and the command still work.
- The server can connect to the Backlog space by https

## Settings
<svg class="flow" viewBox="0 0 760 174" role="img" aria-label="The flow when you set it up the first time">
<title>Prepare theAPI key → Install theplugin → Add aconnection → Match statusesand users → Sync now →automatic</title>
<defs><marker id="pmc1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">Backlog</text>
<rect class="box main" x="160" y="22" width="128" height="50" rx="8"/>
<text x="224" y="38" style="font-size:13px">Prepare the</text>
<text x="224" y="56" style="font-size:13px">API key</text>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">Exment</text>
<rect class="box" x="160" y="100" width="125" height="50" rx="8"/>
<text x="222" y="116" style="font-size:13px">Install the</text>
<text x="222" y="134" style="font-size:13px">plugin</text>
<rect class="box" x="315" y="100" width="125" height="50" rx="8"/>
<text x="378" y="116" style="font-size:13px">Add a</text>
<text x="378" y="134" style="font-size:13px">connection</text>
<path class="line" marker-end="url(#pmc1)" d="M285 125H313"/>
<rect class="box" x="470" y="100" width="125" height="50" rx="8"/>
<text x="532" y="116" style="font-size:13px">Match statuses</text>
<text x="532" y="134" style="font-size:13px">and users</text>
<path class="line" marker-end="url(#pmc1)" d="M440 125H468"/>
<rect class="box" x="625" y="100" width="125" height="50" rx="8"/>
<text x="688" y="116" style="font-size:13px">Sync now →</text>
<text x="688" y="134" style="font-size:13px">automatic</text>
<path class="line" marker-end="url(#pmc1)" d="M595 125H623"/>
<path class="line" marker-end="url(#pmc1)" d="M224 72V86H222V98"/>
</svg>

1. Install the plugin ([Official plugins and packs](/plugin_official)). The plugin's tables `pmbl_connections`, `pmbl_links` and `pmbl_runs` are made.
2. Open "Backlog link" (`/plugins/exment_pm_backlog`) and press [Add a connection]. Enter the URL of the Backlog space, the API key, the project key, the Exment project to import into, and the interval (30 minutes at first, 5 minutes or more).
3. In "Mapping", match Backlog's statuses, types, priorities, categories, milestones, resolutions and users to Exment's. You can also use [Reload and make the missing statuses, types, categories and milestones]. Users are matched by email address; for people who do not match, choose on the screen.
4. Try [Sync now] (up to 100 issues at a time), and if it is right, turn on "Import automatically at the set interval".

On Exment 7.3.0 or later, [Move to Data sync] in the list of connections moves a connection to Exment's [Data sync](/sync) (only once). Data sync then runs the moved connection at set times.

If you used the older sync tool (backlog_sync), you can take over state.json and mapping.json on the settings screen. Issues, comments and attachments already imported are not added twice.

## Interval and running by hand
- Only the issues changed since the last time are taken. Up to 300 at a time ([Sync now]: up to 100), and the rest goes on at the next run.
- Only one run of the same connection works at a time (the lock is released after 60 minutes). When it keeps failing, the interval gets longer (up to 1 day).
- You can also run it with a command.

```
php artisan exment:batch --name=ExmentPMBacklog                                  # the connections whose time has come
php artisan exment:batch --name=ExmentPMBacklog --param1=<connection id> --param2=<count>   # that connection, now
```

## When changes collide, and when things are deleted
- Backlog is the master. Issues, wiki pages and files changed in Exment are overwritten with Backlog's content when they change in Backlog.
- An assignee who is not in Exment, or not a member of the project, is left empty, and the name is kept in "Source assignees".
- When a parent issue cannot be linked, such as in a project that cannot use child issues, the issue is imported without a parent and this is written in the log.
- Once a day, all the issue numbers in Backlog are compared.
  - An issue deleted in Backlog is not deleted from Exment. It is marked and a comment is left on it.
  - An issue moved to another project in Backlog: if that project also has a connection, the Exment issue is moved too at the next sync. If not, it is only marked and a comment is left.
- Shared files and pull requests removed in Backlog stay in Exment.

## How to stop it, and the log
- To stop it, turn off "Import automatically at the set interval" of the connection. The imported issues stay.
- The records of the last 200 runs are kept and shown on the settings screen. A failure of one issue affects only that issue, and it is taken again at the next run.
- System administrators get a bell when the sync starts failing and when it works again (not at each failure).

## Keys and permissions
- Only system administrators can use the "Backlog link" screen.
- A Backlog API key is needed (its owner must be able to see the project). The key is stored encrypted and is not shown on the screen, in the records, in the logs or in notices.

## FAQ
| Problem | Where to look |
| --- | --- |
| It is not imported automatically | Is "Import automatically at the set interval" on? Is the [task schedule](/additional_task_schedule) running? |
| The assignee is empty | Is there a user in Exment with the same email address as the Backlog user? Is the user a member of the project? The name is kept in "Source assignees" |
| The wiki or shared files do not come | Are "Wiki" and "Files" on in the settings of the Exment project? |
| What I changed in Exment goes back | Because Backlog is the master. Change things in Exment after the move is over and the import is stopped |

## Related
- [Project Management](/plugin_pm)
- [Data sync](/sync)
