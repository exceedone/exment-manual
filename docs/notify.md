# Notification / Email sending settings
This page explains how to set up notifications: Exment tells users, or given email addresses, by mail and other channels when a condition you choose is met.  
It is for administrators who set up tables.

<!-- mv:notifications -->
**Watch the video (53 seconds)**  
Make a notification that arrives at the bell when data changes.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/notifications_en.webp" width="1280" height="720" aria-label="Notification / Email sending settings" style="max-width:100%;height:auto"><source src="/media/howto/notifications_en.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="en" label="English" src="/docs/media/howto/notifications_en.vtt?v=b1"></video>

<small>Voice: Kokoro (synthetic voice). Data and names on the screens are fictional.</small>
<!-- /mv:notifications -->

## How a notification works
A notification is made of three things.

<figure class="dg" data-dg="notify" role="group" aria-label="How a notification works">
<div class="dg-row">
<div class="dg-node c-amber"><i class="dg-i i-clock"></i><div class="dg-t"><b>Notify trigger</b><span class="dg-chips"><span>when</span></span><small>time, save, button and more</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal"><i class="dg-i i-list"></i><div class="dg-t"><b>Target view</b><span class="dg-chips"><span>which data (optional)</span></span><small>narrowed by a filter view</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue main"><i class="dg-i i-bell"></i><div class="dg-t"><b>Notify action</b><span class="dg-chips"><span>how, and to whom</span></span><small>email, alert, Slack and more</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet"><i class="dg-i i-mail"></i><div class="dg-t"><b>Template</b><span class="dg-chips"><span>subject and body</span></span><small>variables for the data</small></div></div>
</div>
<div class="dg-foot">One notification can have several actions (for example email and an in-system alert)</div>
<div class="dg-foot box">Email needs the mail setting first. Notifications by due date need the task schedule first.</div>
<figcaption>The trigger decides when, the target and the action decide who and how, and the template gives the subject and body</figcaption>
</figure>

| What to decide | Contents | Where to look |
|---|---|---|
| Notification trigger | When to notify (when data is created, when a date comes near, and so on) | [Notification type](#notification-type) |
| Notification action | How to notify (email, in-system alert, Slack and so on) and whom to notify (the notify target) | [Types of notification actions](#types-of-notification-actions) |
| Notification template | The subject and body | [Notification template](/mail) |

**Note: to send mail with this feature, set up the [mail settings](/system_setting?id=system-mail-settings) first.**

## Which one to choose
| You want to | Notify Trigger | Notify Action (examples) |
| --- | --- | --- |
| Be told when a renewal date or a deadline comes near | The Passage of Time | Email, In-system alert |
| Be told when data is created, changed or commented on | Data Create/Update | In-system alert, Slack |
| Send a message only when someone presses a button | Button | Email |
| Tell the next person at each step of a request | Workflow (made in Step 3 of the [workflow settings](/workflow_setting)) | Email, In-system alert |
| Be told when someone sends a public form | Made inside the public form settings ([Public form settings](/publicform)) | Email |

| Where it arrives | Notify Action |
| --- | --- |
| The person's mailbox | Email |
| The bell icon at the top right of Exment | In-system alert |
| A Slack or Teams channel | Slack, Microsoft Teams (needs the [webhook settings](/notify_webhook)) |
| The person's Teams chat | Teams (personal) ([Teams personal chat](/notify_teams)) |
| The person's LINE | LINE (needs [LINE integration](/line)) |
| A LINE WORKS talk room, or the person's LINE WORKS | LINE WORKS (channel), LINE WORKS (personal) ([Notify LINE WORKS](/notify_lineworks)) |
| A Chatwork room | Chatwork ([Notifications to Chatwork](/notify_chatwork)) |
| Any URL (Zapier, n8n, Power Automate, your own program, and so on) | Webhook (JSON) ([Settings for notifying Webhook](/notify_webhook)) |

## Notification type
A notification trigger is what starts a notification: "when to notify". There are these types.

### Passage of time
Exment notifies on the day that is a set number of days before (or after) a date saved in the data.  
Example: when the contract renewal date is "7/31" and you set "10 days before", the mail is sent on "7/21".  
**Note: this needs the [task schedule](/additional_task_schedule) (a command the server runs at fixed times) to be set up first.**

### Create / update / share / comment new data
Exment notifies at the following times. Use it when you want to know about changes quickly. Check boxes decide which of them notify.

- Create: data is created
- Update: data is updated
- Delete: data is deleted
- Share: data is shared
- Comment: a comment is added
- Attachment: a file is attached

Note: by default the logged-in user who made the change is not notified. To notify that person too, set "Notify the worker" to YES in the notification.  
Note: nothing is sent when data is imported, because that could send a very large number of notifications and mails.  
Note: Exment does not notify about the same data again within 5 minutes (change it with `EXMENT_NOTIFY_SAVED_SKIP_MINUTES` in `.env`).

### Button
A notification button is shown on the data details screen.  
Press it to send a message to the chosen users and email addresses.  
You can also attach saved files.

![Notification](img/notify/notify_button1.png)  
![Notification](img/notify/notify_button3.png)  

### Workflow execution
When a workflow action runs, Exment can notify the creator of the data or the next work user.  
The notify target of this notification is chosen from "Administrator", "Create User", "Next Work User" (the user who runs the next action), "Action execution user" (the user who ran the action), "Specified user" and "Specified organization". "Have the Role User" cannot be chosen.  
You make this notification in Step 3 of the [workflow settings](/workflow_setting).

### Public form: when data registration is completed, and on error
When someone outside enters data on a public form, or an error happens, Exment can notify that person or the administrator.  
You make this notification inside the public form settings. See [Public form settings](/publicform).

## Types of notification actions
A notification action is "how to notify". There are these types.  
On the notification screen you also set the "Notify Target": whom to notify.

### Email
Sends a mail.

#### Notify Target (required)
| Notify Target | Sent to |
| --- | --- |
| Administrator | The system administrators |
| Have the Role User | Users who have rights to the data |
| Create User | The user who created the data |
| Specified email address | The addresses you enter, one per line |
| Specified user | The users you choose. Only users with rights to the table are offered |
| Specified organization | The organizations you choose. Shown only when organizations are used; only those with rights to the table are offered |
| (a column name) | The address in an "Email" column of the data. For a "User" column or a "Select (From Table)" column, the email column of the chosen data. Email columns of the parent table can be chosen too |

### In-system alert
When the target user logs in, an alert is shown on the notification icon at the top right of the page.  
![Notification](img/notify/notify_navbar1.png)  

#### Notify Target (required)
| Notify Target | Sent to |
| --- | --- |
| Administrator | The system administrators |
| Have the Role User | Users who have rights to the data |
| Create User | The user who created the data |
| Specified user, Specified organization | The users or organizations you choose (only those with rights to the table) |
| (a "User" column name) | The user chosen in that column |

### Slack
Sends a notification to Slack (Notify Action "Slack").  
Note: you need a webhook URL. See [Settings for notifying a webhook](/notify_webhook) for how to get one.

#### Mention settings
You can add mentions (naming people) to a Slack notification.

| Setting | What it does |
| --- | --- |
| Notify all members | Adds "@here", which tells every active member of the channel |
| Notify Target | Adds a mention for each chosen person. Their Slack user IDs must be saved in the user data first ([How to set the Slack ID](/notify_webhook?id=how-to-set-the-slack-id)) |

#### Mention target
Choose from Administrator, Have the Role User, Create User and "User" columns.  
You can choose them only after "Slack ID Setting Column(User)" is set in the system settings.

### Microsoft Teams
Sends a notification to a Microsoft Teams channel (Notify Action "Microsoft Teams").  
Note: you need a webhook URL. See [Settings for notifying a webhook](/notify_webhook) for how to get one.  
Note: Microsoft Teams notifications cannot have mentions.  
Note: from v7.3.3, the webhook URL can also be the URL of a Teams workflow (Power Automate). See [URL of a Microsoft Teams workflow](/notify_webhook?id=url-of-a-microsoft-teams-workflow).  
Note: to send to a person's own Teams chat, use the action "Teams (personal)". See [Notify a personal Teams chat](/notify_teams).

### LINE
Sends a notification from a LINE official account to the user's LINE. It can also be sent as a card (Flex Message).  
Note: the users who receive it must link their LINE account first. See [LINE integration](/line) for preparing the official account and linking accounts.

#### Notify Target (required)
As for the in-system alert, choose from Administrator, Have the Role User, Create User, "User" columns, Specified user, Specified organization and so on.  
Note: users who have not linked a LINE account receive nothing.

## List screen display
Where you open the notification settings depends on the trigger (the place changed in v4.2.0).

- The Passage of Time, Data Create/Update, Button  
→ On the custom table's "Table detail settings", press the [Notify Setting] button.
![Notification](ja/img/notify/notify_moved1.png)  

- Workflow  
→ Set it in Step 3 of the workflow settings.
![Notification](ja/img/notify/notify_moved2.png)  

## Create New
1. Press the [New] button at the top right of the notification list.
2. On the new notification screen, enter what is needed.  
   See "[Setting item details](#setting-item-details)" below.
3. Press [Save]. The notification is created.

## Edit
- Click the [Edit] link of the row you want to change.  
The edit screen opens and you can change the settings.

![Notification](img/notify/notify_edit.png)  

## Duplication
- Click the [Copy] link of the row you want to copy.  
The new screen opens with the settings of that row filled in.

![Notification](img/notify/notify_copy.png)  

## Delete
To delete a notification, click the [Delete] link of its row.

![Notification](img/notify/notify_delete.png)  

## Example: mail the person in charge 3 days before the due date
Say a "Deals" table has a date column "Due date" and a user column "Person in charge". Exment mails that person at 8:00, 3 days before the due date.

1. First set up the [task schedule](/additional_task_schedule) on the server, and the [mail settings](/system_setting?id=system-mail-settings).
2. On "Table detail settings" of "Deals", press [Notify Setting], then [New].
3. Enter:

   | Item | Value |
   | --- | --- |
   | Notify Name | `deal_limit_3days` |
   | Notify Display Name | 3 days before the due date |
   | Notify Trigger | The Passage of Time |
   | Notify Target Date Column | Due date |
   | Notification date | 3 |
   | Before and After Notification | Before |
   | Notification Time | 8 |
   | Notify Action | Email |
   | Notify Target | Person in charge |
   | Notify Mail Template | the template to use (make one first in [Notification template](/mail) if there is none) |

4. Press [Save].
5. To try it at once, run `php artisan exment:notify --name=deal_limit_3days` on the server (see "[Running a notification (passage of time) by command](#running-a-notification-passage-of-time-by-command)" below).

> To skip deals that are already done, make a [condition view](/view?id=condition-view) such as "status is not done" and choose it in "Target view".

## Setting item details
Set the "Notify Name", the "Notify Trigger Setting" (when to notify) and the "Notify Action Setting" (how to notify).

### Notification name setting
![Notification](ja/img/notify/notify_name.png)

#### Notify Name
- The name of the notification used by the system.  
It is used, for example, by plugins (trigger) to run just before or after a notification.
- Use half-width letters and numbers, "-" and "_".
- Up to 30 characters. A name used by another notification cannot be used.

#### Notify Display Name
- The name of the notification shown on the screen.

### Notification condition setting

![Notification](img/notify/notify_form1.png)  

#### Enforcement trigger
Choose what starts the notification ("Notify Trigger"). See [Notification type](#notification-type) above.

#### Target view
Choose a [condition view](/view?id=condition-view) to narrow the data to notify about. Make the filter view first on the custom table settings.

### Notification condition setting (elapsed time)

#### Date target column
Choose the date column that decides when to notify ("Notify Target Date Column").  
Columns of type "Date" and "Date and time" can be chosen, also from the parent table.  
Note: if the table has no "Date" or "Date and time" column, there is nothing to choose.

#### Notification date
Enter how many days before (or after) to notify. "0" notifies on the day itself.

#### Before and after notification
Choose whether to notify "Before" or "After" the saved date.  
Example: with "Notification date" 7 and "Before", Exment notifies 7 days before that date.

#### Notification time
The hour to notify, from 0 to 23.  
Example: "6" notifies at 6:00.

### Notification condition setting (data creation / update / share / comment)

#### Notification condition setting
Check the operations that notify (create, update, delete, share, comment, attachment).  
With "Notify the worker" set to YES, the person who made the change is notified too when they are a target.
![Notification](img/notify/notify_saved.png)  

### Notification condition setting (button)

#### Button display name
Enter the name of the button shown on the screen (up to 40 characters).

### Notification condition setting (workflow)

#### Executed Status
Choose the statuses that send the notification. The status after the action is used. If empty, all statuses are used.

#### Execute Action
Choose the actions that send the notification. If empty, all actions are used.

### Notification action settings

Choose the actions of the notification. You can add several.  
See [Types of notification actions](#types-of-notification-actions) for each action.

![Notification](ja/img/notify/notify_action1.png)  

### LINE Flex template
When the action is "LINE", choose the card template to send to LINE. If none is chosen, plain text is sent.  
See [LINE integration](/line?id=line-flex-templates) for making templates.

### Mail template
Choose the template of the notification ("Notify Mail Template"). To use a new template, make it first on the notification template screen.  
See [Notification template](/mail).

>  **When a notification has attached files, setting up [encryption of attached files](/notify_encript) encrypts them.**

## When notification takes time
Sending notifications, by mail or webhook, can take a long time.  
With [delayed notifications](/additional_queue) (for advanced users), Exment goes on without waiting for the notification to finish.

## Running a notification (passage of time) by command
A notification with the trigger "The Passage of Time" can be run by a command whenever you like, whatever its "Notification time".  
Run one of these commands.

~~~
# Specify the notification ID
php artisan exment:notify 1

# Specify notify_name (Notify Name)
php artisan exment:notify --name=task_limit_date_notify
~~~

## Common problems
| Problem | Where to look |
| --- | --- |
| A notification with the trigger "The Passage of Time" does not come | Is the task schedule (cron) running on the server ([task schedule](/additional_task_schedule))? Has the "Notification time" come? You can test with the command above |
| Mail does not arrive | The [mail settings](/system_setting?id=system-mail-settings) and [mail sending settings](/mailsend_setting). Look in the spam folder too |
| You changed the data yourself and got nothing | By default the person who made the change is not notified. Set "Notify the worker" to YES |
| Imported data sends nothing | Imports never notify |
| A user is not offered in "Specified user" | Does that user have rights to the table ([role groups and permissions](/role_group))? |
| You cannot choose Slack mention targets | Set "Slack ID Setting Column(User)" in the system settings |
| "This URL cannot be notified" | Exment does not send to its own server or internal addresses. To allow one, put its host name in `EXMENT_NOTIFY_WEBHOOK_ALLOW_HOSTS` in `.env` |

## Next
- [Notification template](/mail)
- [Parameter variables](/params) (values you can put in the subject and body)
- [Settings for notifying a webhook](/notify_webhook)
