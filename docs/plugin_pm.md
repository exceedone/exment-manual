# Project Management (official plugin)

"Project Management" is an **official plugin** of Exment, made, tested and supported by Kajitori.  
It manages projects and tickets (issues) on Exment's own tables. It is free.  
This page is for the system administrators who install and set it up, and for the people who run projects with it. If you are new, read [Install](#install) → [Getting started](#getting-started) → [How to use](#how-to-use) in this order.

- Source code and docs: [exceedone/exment-plugins (project-management)](https://github.com/exceedone/exment-plugins/tree/main/project-management)
- License: GPL-3.0 (the same as Exment)
- Product page: [Project Management (exment.net)](https://exment.net/project-management/)
- Name in the plugin list: Exment Plugin PM (Project Management). The zip and internal name is `ExmentPM` (`PmPortal` up to 1.2.0, `ExmentPluginPM` in 1.3.0).

![The Project Management dashboard](img/plugin_pm/pm_dashboard.png)

## What it does

| Feature | Content |
| --- | --- |
| Projects | Each project has its issues, board, Gantt chart, wiki and files. Members are of 3 kinds: administrators, members and viewers (on Exment's role groups). |
| Issues | A list with filters and quick filters, a parent / child tree, inline editing in the list, bulk update and attachments. The body is written in Markdown, and images can be pasted. After a save, the list and the detail are drawn again in place, without reloading the whole page (from 1.6.5). Parent and child issues can go up to 5 levels (from 1.7.18 / needs Exment 7.2.6). |
| Roles on an issue | Besides the assignee: sub-assignees, managers, reviewers, and a difficulty (easy, normal, hard). The issue detail also shows who raised it. Sub-assignees, managers and reviewers get the update notices like the assignee (from 1.6.0). |
| Milestones | Issues per milestone, and a burndown chart. |
| Board and Gantt chart | Shows the issues on a board by status, or on a Gantt chart. |
| Wiki and files | Share the documents of the project with a wiki and files. The "Files" tab can use a workspace of Exment's file server (from 1.7.18 / needs Exment 7.2.6). |
| Word, Excel and PowerPoint | "View" on the files of issues, comments, wiki pages and the project opens them on the screen without downloading. Those who may edit can edit and save them there (from 1.7.0 / 1.7.1; needs [Groupware](https://github.com/exceedone/exment-plugins/tree/main/groupware) 0.4.0 or later and a browser with WebGPU). Without it, the files download as before. |
| Comments | Comment on an issue. Name the users to notify (mentions) or ask for a review. |
| Read / unread | See who has read an issue. Issues you have not seen are colored in the list. |
| Notifications | Bells on the screen, and mail on a new issue, a comment, or with the "Notify by email" button (sent with Exment's mail settings). Each person can also get them by mail, by Teams or both (from 1.7.18 / needs Exment 7.2.6). |
| Settings | In ⚙ Settings: the portal settings and the update of the data structure. System administrators can use "Data migration": export projects with comments, change history and attachments to a ZIP and import it into another Exment (check first, then write). Imported issues also show their issue key, URL and author at the source, and their custom attributes (from 1.5.0). |

## Companies and teams it fits
- Teams that share the work of issues (tickets) among several people, such as in-house system development, web production and system rollout projects.
- Companies that want to bring their issue lists from Backlog, Redmine or Excel into Exment (issues can be imported from Backlog).
- Companies that want to see and total the issue data in the same place as other Exment tables (customers, deals, assets and so on).

## Flow of the work
<svg class="flow" viewBox="0 0 760 278" role="img" aria-label="The flow of work in Project Management">
<title>Put it in fromFeature Management → First-timesetup → Put the usersin role groups → Make aproject → Add themembers → Statuses, types,milestones → Make anissue → Move it onthe board → Comment, askfor a review → Close it</title>
<defs><marker id="pm1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="38">System</text>
<text class="left" x="18" y="56">admin</text>
<rect class="box main" x="160" y="22" width="177" height="50" rx="8"/>
<text x="248" y="38" style="font-size:13px">Put it in from</text>
<text x="248" y="56" style="font-size:13px">Feature Management</text>
<rect class="box" x="367" y="22" width="177" height="50" rx="8"/>
<text x="455" y="38" style="font-size:13px">First-time</text>
<text x="455" y="56" style="font-size:13px">setup</text>
<path class="line" marker-end="url(#pm1)" d="M337 47H365"/>
<rect class="box" x="573" y="22" width="177" height="50" rx="8"/>
<text x="662" y="38" style="font-size:13px">Put the users</text>
<text x="662" y="56" style="font-size:13px">in role groups</text>
<path class="line" marker-end="url(#pm1)" d="M543 47H571"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="116">Project</text>
<text class="left" x="18" y="134">manager</text>
<rect class="box" x="160" y="100" width="177" height="50" rx="8"/>
<text x="248" y="116" style="font-size:13px">Make a</text>
<text x="248" y="134" style="font-size:13px">project</text>
<rect class="box" x="367" y="100" width="177" height="50" rx="8"/>
<text x="455" y="116" style="font-size:13px">Add the</text>
<text x="455" y="134" style="font-size:13px">members</text>
<path class="line" marker-end="url(#pm1)" d="M337 125H365"/>
<rect class="box" x="573" y="100" width="177" height="50" rx="8"/>
<text x="662" y="116" style="font-size:13px">Statuses, types,</text>
<text x="662" y="134" style="font-size:13px">milestones</text>
<path class="line" marker-end="url(#pm1)" d="M543 125H571"/>
<rect class="box group" x="6" y="170" width="748" height="66" rx="10"/>
<text class="left" x="18" y="203">Members</text>
<rect class="box" x="160" y="178" width="125" height="50" rx="8"/>
<text x="222" y="194" style="font-size:13px">Make an</text>
<text x="222" y="212" style="font-size:13px">issue</text>
<rect class="box" x="315" y="178" width="125" height="50" rx="8"/>
<text x="378" y="194" style="font-size:13px">Move it on</text>
<text x="378" y="212" style="font-size:13px">the board</text>
<path class="line" marker-end="url(#pm1)" d="M285 203H313"/>
<rect class="box" x="470" y="178" width="125" height="50" rx="8"/>
<text x="532" y="194" style="font-size:13px">Comment, ask</text>
<text x="532" y="212" style="font-size:13px">for a review</text>
<path class="line" marker-end="url(#pm1)" d="M440 203H468"/>
<rect class="box" x="625" y="178" width="125" height="50" rx="8"/>
<text x="688" y="203">Close it</text>
<path class="line" marker-end="url(#pm1)" d="M595 203H623"/>
<path class="line" marker-end="url(#pm1)" d="M662 72V86H248V98"/>
<path class="line" marker-end="url(#pm1)" d="M662 150V164H222V176"/>
<text class="sub" x="380" y="264">Everyone: gets notices by the bell and mail, and sees progress in the Gantt chart and burndown</text>
</svg>

## Find by what you want to do
| What you want to do | Where to look |
| --- | --- |
| Put it in for the first time | [Install](/plugin_pm?id=Install) → [Getting started](/plugin_pm?id=Getting-started) |
| Add users | [1. Put the users in role groups](/plugin_pm?id=1.-Put-the-users-in-role-groups) |
| Make a project and add the members | [2. Make a project](/plugin_pm?id=2.-Make-a-project), [3. Add the members to the project](/plugin_pm?id=3.-Add-the-members-to-the-project) |
| Make issues, narrow down the list | [Issues](/plugin_pm?id=Issues) |
| Split a large issue into child issues | [Parent and child issues](/plugin_pm?id=Parent-and-child-issues) |
| See progress on the board or Gantt chart | [Board, Gantt chart, milestones and burndown](/plugin_pm?id=Board,-Gantt-chart,-milestones-and-burndown) |
| Get notices by mail or Teams too | [Notifications](/plugin_pm?id=Notifications) |
| Share files and the wiki with the members | [Files and wiki](/plugin_pm?id=Files-and-wiki) |
| Move from Backlog | [Importing from Backlog](/plugin_pm_backlog) |
| Something does not work | [FAQ and common problems](/plugin_pm?id=FAQ-and-common-problems) |


## Requirements
- Exment 7.0 or later (PHP 8.2 or later)
- To send notices by mail, Exment's mail sending settings are needed ([Email sending settings](/mailsend_setting)). Bell notices alone need no settings.
- The screens are in the user's language in Exment (Japanese, English, German, Spanish, Korean, Vietnamese, Simplified Chinese).
- The script and style of the screens are files under `public/exment-pm/` that browsers keep a year (the plugin writes a `.htaccess` and a `web.config` there). Apache needs mod_headers or mod_expires (Ubuntu: `sudo a2enmod headers && sudo systemctl reload apache2`). With nginx, add `location /exment-pm/ { expires 1y; }` to its config.

## Install
※From Exment v7.2.1, Project Management comes with Exment. No download or upload is needed: press "Use (install)" in "Free official plugins" of "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management", then go on to "[3. First-time setup](/plugin_pm)". Right after installing from Feature Management, there is no "Project Management" in the left menu yet (it appears after the first-time setup). See [Official plugins](/plugin_official) for details.


### 1. Download
Download the newest zip from [Releases](https://github.com/exceedone/exment-plugins/releases) on GitHub. Do not unzip it.

- The latest version is `ExmentPM-(version).zip` under "ExmentPM-v(version)" in [Releases](https://github.com/exceedone/exment-plugins/releases).

※Do not use the green "Code → Download ZIP" button. It is a zip of the whole repository, and Exment cannot read it.

※On Exment SaaS (`*.exments.com`) you do not need to download anything. See [On Exment SaaS](/plugin_pm).

### 2. Upload
- Log in to Exment as a system administrator.
- Open "Settings: System" → "Plugin", choose the downloaded zip in "Plugin Upload" and press "Upload". See [Plugin](/plugin) for details.

![Plugin upload](img/plugin_pm/pm_upload.png)

- When "ExmentPM" appears in the list below, the upload is done. No tables or menus exist yet.

### 3. First-time setup
- As a system administrator, open `/plugins/exment_pm` (on a site whose URL has "/admin", `/admin/plugins/exment_pm`).
- The "Initial setup" screen opens. Check the list of tables to be made and press "Create tables".

![First-time setup](img/plugin_pm/pm_setup.png)

- If a table with the same name already exists, it is shown in red. Enter a "Table name prefix" (for example `pm2_`) to make the tables under other names. The names on the screen stay the same.
- When it is done, the Project Management dashboard opens. One "Project Management" item is added to the left menu (from 1.4.1). You normally open it from there.
- The first-time setup also makes these:
    - Role groups: Project administrators group, Project members group, Project viewers group
    - A notification: "Issue created/updated notification" (bell)
    - Priorities (Urgent, High, Normal, Low) and resolutions (Fixed, Won't fix, Invalid, Duplicate, Cannot reproduce, On hold)

※Only a system administrator can run the first-time setup.  
※No sample projects or issues are made.

## Getting started

The first time, set things up in this order.

1. Put the users in role groups
2. Make a project
3. Add the members to the project
4. Change the statuses, types and so on to fit the project (you can also use them as they are)
5. Check the notifications

### 1. Put the users in role groups
Everyone who uses Project Management must be in one of its role groups. For a user who is not, "Project Management" is not shown in the menu, and opening it shows "You do not have the permission." (System administrators can use it without this.)

In "Settings: Users & Permissions" ("Admin Setting" on sites used since older versions) → "Role group", add users or organizations to the following groups made by the first-time setup. See [Role group](/role_group) for details.

| Role group | Name (alphanumeric) | What it allows |
| --- | --- | --- |
| Project administrators group | `pm_admin_group` | See and edit every project and issue. Can also edit the lists of statuses, types, priorities and so on. |
| Project members group | `pm_member_group` | Add and edit issues in the projects they take part in. |
| Project viewers group | `pm_viewer_group` | Only see the projects they take part in. |

![Role groups](img/plugin_pm/pm_role_group.png)

※Being in a role group alone does not show any project. Also do "3. Add the members to the project".

### 2. Make a project
- On the Project Management dashboard, press "+ Add project" (it is also in the "Projects" menu at the top of the screen).
- Enter "Project name" and "Project key", and press "Create".
    - The project key comes before the issue numbers (for example `WEB` gives `WEB-1`). It starts with an uppercase letter, has only uppercase letters, digits and `_`, and is up to 32 characters.
    - Choose a "Parent project" to put projects in a tree.

![Add a project](img/plugin_pm/pm_project_add.png)

- After that, the "Settings" tab of the project opens. The person who made the project becomes its project manager (the person in charge).

※A project can be made by anyone who can add data to the project table (system administrators, the Project administrators group, and so on).

### 3. Add the members to the project
In the "Settings" tab of the project > "Participants", choose who takes part, and press "Save".

| Field | Content |
| --- | --- |
| Project manager | The person in charge of the project. Can add and edit issues, and change the project settings. |
| Members (edit) | Can add and edit issues. |
| Viewers (read only) | Can only see. |
| Member organizations (edit), Viewer organizations (view) | When you add an organization (team), everyone in it takes part with the same rights. |

![Participants](img/plugin_pm/pm_members.png)

- A person taken off the list cannot open the project (including its issues and wiki) from the moment you save.
- System administrators and the people of the Project administrators group can open every project, even if they are not on this list.
- The project settings can be changed by the project manager and the people of the Project administrators group (and system administrators).

### 4. Lists of statuses, types and so on (masters)
The lists you choose from on issues work as they are. You can change their names, colors and order to fit the project.

| List | Set per | Where to change it | First values |
| --- | --- | --- | --- |
| Status | Project | The project's "Settings" > "Statuses" | Open, In progress, In review, Resolved, Closed |
| Issue type | Project | The project's "Settings" > "Issue types" | Task, Bug, Request, Improvement, Other |
| Category | Project | The project's "Settings" > "Categories" | (none) |
| Milestone | Project | The project's "Settings" > "Milestones" | (none) |
| Priority | Shared by all projects | ⚙ Project Management settings > "Issue options" | Urgent, High, Normal, Low |
| Resolution | Shared by all projects | ⚙ Project Management settings > "Issue options" | Fixed, Won't fix, Invalid, Duplicate, Cannot reproduce, On hold |

- When "Counts as closed" is ticked on a status, issues in that status are counted as closed in the burndown and in the overdue check.
- A row that is in use cannot be deleted.

![Statuses](img/plugin_pm/pm_status.png)

**⚙ Project Management settings** opens from "⚙ Settings" at the top right of the Project Management screen. It is the screen of the settings shared by all projects, and only system administrators can open it (others do not see "⚙ Settings").

![Project Management settings](img/plugin_pm/pm_settings.png)

### 5. Notifications
There are two kinds of notifications: the bell at the top right of the screen, and mail.

**Bell (arrives without doing anything)**
- When an issue is created or updated, or gets a comment, the bell goes to the assignee, the people in "Notify users", and the person who made the issue. It does not go to the person who made the change.
- It also goes to the people chosen in "Users to notify" when writing a comment, and to the people who "Watch" the issue.
- Write `@` and a member's name in a comment to notify that person (mention).
- Tick "Request review" to send a "[Review request]" notice to the people chosen. When one of them presses "Reviewed", the person who wrote the comment gets a notice.
- People who cannot see the issue get nothing.

![Comment and users to notify](img/plugin_pm/pm_comment.png)

![Bell notifications](img/plugin_pm/pm_bell.png)

**Mail (chosen when you send)**  
Mail is not sent by itself. Send it in one of these ways.
- Tick "Also notify by email" when you register an issue or a comment. The people who get the bell also get the same content by mail.
- On the issue screen, open "… More" > "Notify by email", choose the people to send to, and press "Send". It goes only to people who can see the issue. A part of the body and a link to the issue are included.

![Notify by email](img/plugin_pm/pm_mail.png)

- Mail is sent with Exment's mail sending settings. Set up [Email sending settings](/mailsend_setting) first.
- A user without an email address gets no mail.
- The bell notification "Issue created/updated notification" can be seen on Exment's [Notification settings](/notify) screen.

### 6. AI and Git (only if you use them)
Both are off at first. Project Management works fine without them.

**AI auto-fill**  
The issue screen gets an "Autofill with AI" button. Press it, and the AI fills the empty "Issue type", "Category" and "Priority". People can check and change the values before saving.
- The AI is TypeSafe (an outside service). The subject and the details of the issue are sent to TypeSafe's server. Email addresses and phone numbers are hidden before sending.
- A system administrator enters the API key in "AI autofill (TypeSafe)" on the settings screen of "Settings: System" → "Plugin" > "Exment Plugin PM" (if the server environment variable `TYPESAFE_KEY` is set, it is used instead).
- In the project's "Settings" > "AI auto-fill", tick "Use AI auto-fill" and save. "Test connection" checks whether it can connect.
- With "Also auto-fill the assignee" on, an empty assignee is filled too. The assignee is chosen by a rule, not by the AI: the default assignee of the category, otherwise the member with the fewest open issues.

![AI auto-fill (project settings)](img/plugin_pm/pm_ai.png)

![AI auto-fill (plugin settings)](img/plugin_pm/pm_ai_plugin.png)

**Git repository**  
Each project can have a Git repository (Gitea or Forgejo) made for it and use it.
- The server administrator sets the Git server to connect to in the server environment variables (`PMPORTAL_GIT_PROVIDER`, `PMPORTAL_GIT_API_URL`, `PMPORTAL_GIT_API_TOKEN` and so on). It cannot be set on the screen.
- In the project's "Settings" > "Git repository", press "Enable Git". The project manager enters "Repository name" and presses "Request repository". If no Git server is set, it stays "Pending".
- When the repository is made, each person presses "Issue HTTP clone password" to get a password. The password is shown only once.

![Git repository](img/plugin_pm/pm_git.png)

## How to use
This section describes the screens of 1.7.18. A project has the tabs "Home", "Board", "Issues", "Gantt chart", "Burndown", "Wiki", "Files" and "Settings". The wiki, files, charts (Gantt chart and burndown) and parent and child issues can be turned off in the project's "Settings" > "Enabled features". Turning one off only hides the tab; no data is deleted.

### Issues
**The list (the "Issues" tab)**
- The top row filters by status ("All", "Not closed" and each status of the project, with counts).
- The quick filters below it narrow the list to Overdue, Today, Tomorrow, Created by me, Watching, Unread and Awaiting review.
- You can also filter by keyword, assignee, type, milestone, category, read or unread, priority and your own issues. "Save filters" opens the list with the same conditions next time. You can also keep named sets in "Saved filters".
- "CSV" downloads all the filtered issues.
- Select rows to change them together ("Bulk update"). You can also edit in the list itself.
- Issues closed 30 days ago or more are hidden from the list (archive). "Show" shows them.

**Making an issue**
- Use "Add issue" at the top. The issue number is the project key and a number (for example `WEB-1`).

**Body, comments and attachments**
- The body and comments are written in the project's "Formatting rule" (Markdown or Backlog notation; Markdown at first). There are buttons for headings, bold, lists, checklists, tables, links and more, and "Preview".
- An image pasted with `Ctrl+V` is attached as it is. Attach files by dropping them or with "Attach file".
- Write a comment from "Add comment" at the bottom of the issue screen. With the comment, you can also change fields with "Change status" and "Change issue". `Ctrl+Enter` posts it.
- Type `@` to pick a member, `#` an issue and `~` an attachment.
- "Comments and change history" can be switched to "Comments only".

**Read and unread**
- Issues you have not read are shown as unread (bold) in the list. Opening an issue marks it read. Right-click a row to mark it read or unread by hand. The issue screen shows who has read it.
- From 1.7.18: an issue you opened from the list stays read when you go back to the list. What you marked yourself (opened, or marked by hand) stays for one minute, even when the list is refreshed. After that, the server's answer is used.

### Parent and child issues
- In the issue editor, press "Set parent issue" and search by key or subject. "Add child issue" on the issue screen also makes one.
- A parent shows a "Child issues" box with how many are closed. The "Tree" of the list also shows them as parent and children.
- The parent must be an issue of the same project.
- Parent and child issues go up to **5 levels** (an issue, its child, the child of that one ...) (from 1.7.18 / needs Exment 7.2.6). Before, there was one level only.
- The number of levels can be changed in the plugin settings: "Issues" > "Levels of issues", from 2 to 10. The default is 5.
- A parent cannot be set only in two cases: when it makes a loop (putting an issue under one of its own children), and when the issue (or the deepest issue under it) goes past the number of levels. The message tells you which. The screen for choosing a parent shows only the issues that can be a parent.
- An issue with children can also be moved under another issue of the same project. Its children move with it (only if they fit in the number of levels). Moving it to another project is still not possible.
- If you lower the number of levels, issues that are already deeper stay as they are. Only a new parent is checked.
- The "Tree" of the list shows every level (indent, open / close). An issue with children shows "Progress of children" N% next to its own progress rate. It is the average progress rate of the issues under it that have no children (a closed one counts as 100%). It is for display only and is not saved.
- The Gantt chart shows the deeper levels indented with Exment 7.2.6. The board does not change (a card shows its parent issue).
- An issue with children cannot be deleted or moved to another project. Remove the parent from the child issues first.
- When "Parent and child issues" is turned off for the project, no parent can be set.

### Board, Gantt chart, milestones and burndown
- **Board**: the issues in one column per status. Drag a card to change its status. The columns are made from the project's list of statuses. It uses Exment's [kanban view](/view_kanban).
- **Gantt chart**: a bar from the start date to the due date. The color is the status, the progress is the progress rate, and the bars are grouped by milestone. It uses Exment's [Gantt chart view](/view_gantt).
- The board and the Gantt chart use the views of the issue table made by the first-time setup ("Kanban (by status)" and "Gantt chart"). If a view is deleted, the tab shows how to make one.
- **Milestones**: make them in the project's "Settings" > "Milestones" and set them on issues. "Home" shows the days left for each milestone.
- **Burndown**: choose a milestone to see the number of remaining issues as a plan line, an actual line and a forecast. It also shows whether the current pace meets the due date. It is not shown when no issue has the milestone. Issues in a status with "Counts as closed" are counted as closed.

### Notifications
- For the rules of the bell and mail, see "5. Notifications" above. The bell comes without doing anything, and mail is sent with "Also notify by email" or "Notify by email".
- **By mail or Teams too (for each person)** (from 1.7.18; Teams needs Exment 7.2.6): in "Notices" in the top bar of the portal, each person chooses how to get the notices of issues (new issue, change, comment): by mail, by Teams, or both, besides the bell. For people who have not chosen yet, the plugin setting "Default way to receive" is used (bell only at first).
- The mail and the Teams message look the same: the title with the issue key in bold (Issue updated (KEY)), the link to the issue, the subject, and a numbered list of what changed. Mail is HTML (with a text part) or text, following Exment's mail settings. "Also notify by email" still sends mail to everyone who gets the bell, as before. It looks the same.
- Teams needs Exment 7.2.6 or later. Turn on "Teams notifications (personal chat)" in [Feature Management](/feature), and enter the address of the Teams workflow in the system settings (see "[Notifications to a person's Teams chat](/notify_teams)"). On an older Exment, only mail is available.

### Files and wiki
- **Files**: the attachments of the issues, the wiki and the project in one list (name, updated by, updated on, location). Files dropped here are saved as attachments of the project.
- **Workspace of the file server** (from 1.7.18 / needs Exment 7.2.6): the "Files" tab can use the project's workspace instead of the list of attachments. It is Exment's [file server](/file_server) (folders, upload, share links, versions, search, copy link, open in Office). It is not used until a system administrator turns on "Files of project management (file server)" in [Feature Management](/feature). The file server must be available.
- The project's administrator makes a workspace in the project's "Settings" > "File server", or chooses one they manage. One project has one workspace. On a site where only system administrators can make workspaces, a system administrator makes one and gives the administrator the right to manage it, and the administrator chooses it.
- The top permissions follow the project: administrators manage, members and member organizations edit, viewers and viewer organizations view. They are set again each time the people of the project change. The button "Match the permissions to the project again" also sets them again. Permissions set on a folder by itself in the file server stay as they are.
- The tab shows the file server's screen as it is. "Open in the file server" opens it large. The attachments of issues, wiki and project are still shown under it, as before. They are not moved. Removing the link does not delete the workspace or its files.
- Word, Excel and PowerPoint files open with "View" when [Groupware](https://github.com/exceedone/exment-plugins/tree/main/groupware) is installed (see the table in "What it does").
- **Wiki**: make the project's pages with "Add". A page with a parent page is shown under its parent in the tree on the left. Pages have "Edit", "History" and "Attachments", and can have tags.

### Importing from Backlog (ExmentPMBacklog)
A separate plugin, "Exment Plugin PM Backlog link" (`ExmentPMBacklog`), takes the issues, comments, attachments, wiki, shared files and pull requests of a Backlog project into a Project Management project at a set interval. Backlog is the master, and it is one way, from Backlog to Exment. For the settings, the sync direction, the interval, what happens when something is deleted, and how to stop it, see [Backlog import](/plugin_pm_backlog).

## Update
- Download the zip of the newer version and upload it the same way as the install. The plugin is replaced; your data stays.
- As a system administrator, open "⚙ Settings" in Project Management and look at "Data structure update". When an update is needed, only administrators see "Data structure update available" at the top of the screen (from 1.6.4). Pressing it opens the settings screen.
    - If it says "The structure is already up to date.", there is nothing to do.
    - If it says "A data structure update is required.", back up the database, then press "Run update". This update cannot be undone.

![Data structure update](img/plugin_pm/pm_upgrade.png)

- If you installed it from "Feature Management" on Exment v7.2.1 or later, "Feature Management" tells you when a new version is there. "Update to this version" updates it, and if it does not work well, "Back to the previous version (...)" puts it back ([Official plugins and packs](/plugin_official)). After you run the data structure update, the structure does not go back.

※On Exment SaaS, also see [On Exment SaaS](/plugin_pm).

### Moving to 1.4.0 (if you have PmPortal or ExmentPluginPM)
In 1.4.0 the internal name became `ExmentPM` and the address became `/plugins/exment_pm`. On an Exment that already has PmPortal (up to 1.2.0) or ExmentPluginPM (1.3.0), uploading the zip as it is stops with "UUID exists, but the plug-in name is incorrect". Do the steps in ["Moving to ExmentPM" in the README](https://github.com/exceedone/exment-plugins/blob/main/project-management/README.md#moving-to-exmentpm-from-pmportal-or-exmentpluginpm--exmentpm-への移行) once. Links and bookmarks to the old address (`/plugins/pm_portal/...`) stop working.

※On Exment SaaS, the operators do it for everyone, so users have nothing to do.

※From v1.2.0, data migration is part of this plugin. If you installed the separate data migration plugin with an older version, you can delete it in "Admin Setting" > "Plugin" after the update.

## Moving from another Exment
You can move projects with their issues, wiki, comments, change history and attachments to another Exment.  
Use "Data migration" in "⚙ Project Management settings" on both the source and the target. **Only system administrators** can use it.

![Data migration](img/plugin_pm/pm_migrate.png)

### Before you start
- Install this plugin on both the source and the target, and finish the first-time setup. Use the same version on both if you can.
- On the target, the tables of projects, issues, wiki, milestones, categories and so on must be **empty** (to keep the numbers as they are). It is meant for moving into a newly prepared Exment.
- Make the users on the target first.
- Only MySQL and MariaDB are supported for the database.
- Back up the target database.

### 1. Export (run on the source)
- Tick the projects to move. For parent and child projects, choose the parent too.
- Press "Export a ZIP". `pm-migrate-date-time.zip` is downloaded.
- Git passwords and AI logs are not exported.

### 2. Import (run on the target)
1. Choose the exported ZIP in "Migration file (ZIP)".
2. In "User mapping", write which target user each source user becomes. One person per line, written as `old user code=new user code`. A line `*=user code` is used for everyone not written.
    ```
    yamada=t.yamada
    sato=h.sato
    *=admin
    ```
    Assignees, members, comment authors, the people who ran the changes in the history and so on are replaced here. A user code that does not exist on the target is an error.
3. In "Masters (statuses, issue types, priorities, resolutions)", choose what happens when the target has rows with different content.
    - Stop if the target has rows with different content (the default)
    - Delete the target's rows and replace them with the source's content
4. Press "Check only (no writes)". The number of rows to be written, and errors and warnings are shown.
5. If there is no problem, tick "I have backed up the destination database and confirmed …" and press "Run (write data)".
    - If there is an error, nothing is written.
    - If it fails on the way, everything is undone.

※`@user names` written in comments are not rewritten.  
※Organization permissions are not moved. Check the project's "Participants" on the target.

## On Exment SaaS
On Exment SaaS (`*.exments.com`), no zip download or upload is needed.

1. The system administrator of the tenant presses "Use (install)" for Project Management in "Free official plugins" of "Settings: System" ("Admin Setting" on sites used since older versions) → "[Feature Management](/feature)". The install and the first-time setup (making the tables) are done automatically.
2. Open "Project Management" in the left menu (`/plugins/exment_pm`). After that, it is the same as [Getting started](/plugin_pm).

- The address is `https://(tenant name).exments.com/plugins/exment_pm` (without `/admin`).
- The operators update the plugin to new versions. They also run the data structure update when they do it, so the tenant administrator does not need to press "Run update".

## FAQ and common problems

### "Project Management" is not in the menu, or "You do not have the permission." is shown
The user is not in a Project Management role group. A system administrator should add the user to the Project administrators group, the Project members group or the Project viewers group in "Settings: Users & Permissions" ("Admin Setting" on sites used since older versions) → "Role group" ([Put the users in role groups](/plugin_pm)).

### The screen opens, but the project is not shown
The user is not in the project's "Participants". The project manager or a system administrator should add the user in "Settings" > "Participants" and save.

### There are two "Project Management" items in the menu
A new install of 1.4.0 or earlier also made a folder "Project Management" that opens the tables inside (projects, issues, milestones, categories). After updating to 1.4.1 and pressing "Data structure update", this folder and the menus made by the plugin are removed (menus added by an administrator stay). The table screens and the data stay as they are.

### I cannot find "⚙ Settings"
"⚙ Settings" (Project Management settings) is shown only to system administrators. The settings of each project are in the project's "Settings" tab.

### After an update, the screen looks wrong or new features do not appear
Check "⚙ Settings" > "Data structure update". If it says "A data structure update is required.", back up the database and press "Run update". From 1.6.4, when an update is needed, only administrators see "Data structure update available" at the top of the screen.

### Mail does not arrive
- Mail is not sent by itself. Tick "Also notify by email", or send with "Notify by email".
- Check that Exment's [Email sending settings](/mailsend_setting) are done and that the user has an email address.

### Tables are shown in red in the first-time setup
Tables with the same names already exist. Enter a "Table name prefix" to make them under other names.

### Old links do not open after 1.4.0
In 1.4.0 the address changed from `/plugins/pm_portal` to `/plugins/exment_pm` (on a site whose URL has "/admin", from `/admin/plugins/pm_portal` to `/admin/plugins/exment_pm`). Links and bookmarks to the old address end in "404 not found". The menu, the bells and newly sent mail use the new address. Links written in issue bodies, comments and wiki pages can be rewritten with `tools/rewrite-old-links.php` in the [README](https://github.com/exceedone/exment-plugins/blob/main/project-management/README.md).

### The plugin has a different name (PmPortal, ExmentPluginPM)
It is the same plugin. Its name changed from PmPortal (up to 1.2.0) → ExmentPluginPM (1.3.0) → ExmentPM (from 1.4.0). To bring an Exment that still has an old name to 1.4.0, see [Moving to 1.4.0](/plugin_pm).

## Related
- [Plugin](/plugin)
- [Role group](/role_group)
- [Email sending settings](/mailsend_setting)
- [Notification](/notify)
- [README (GitHub)](https://github.com/exceedone/exment-plugins/blob/main/project-management/README.md)

## Next
[Support Desk](/plugin_support_desk)
