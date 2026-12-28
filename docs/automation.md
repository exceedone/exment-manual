# Automations
With an event such as the saving of data as the "trigger", Exment updates values, makes data, sends notifications and sends to webhooks automatically, in the order you decide.  
For example, the same handwork every time, such as "when a deal is won, make the contract data and notify the person in charge" or "every morning at 9, mark the data that is past due", can be made automatic.

Note: This feature can be used in Exment v8.0.0 and later.  
Note: Only system administrators can use it.


## First: set the feature to "Use"
Only updating Exment leaves this feature "not used".

1. Log in as a system administrator and open "Settings: System" → "[Feature management](/feature)".
2. In "Automations" of "Features of Exment", turn "Use" ON and press [Save].
3. "Automations" appears in the menu "Settings: System" (the URL is `/automations`).


## Important
- **An automation runs as the system administrator who made it.** It writes even to tables that the person who saved the data may not write to. When the person who made it can no longer log in, or is no longer a system administrator, the automation stops running (the reason is shown in "Runs").
- **A new automation is "Not used".** Check it with "Test run", then set it to "Used" in the list. Until it is "Used", it does not run even when the trigger happens.
- The values of encrypted columns ([Encrypted columns](/column_encrypted)) are not sent out by a webhook (they are sent empty, and this is recorded).


## The list of automations
Open "Automations" to see the list of automations.

![The list of automations](ja/img/automation/5-list-on.png)

|Item|Contents|
|---|---|
|Name|The name of the automation. Press it to open the page to edit it.|
|Trigger|When it runs, shown as a sentence.|
|Last run|The date and time of the last run and its result (Success, Failed, Not run, Invalid definition). A test run shows "(test)".|
|Use|Press to switch. A confirmation appears when you set it to "Used".|
|Runs|Opens the runs of this automation.|
|Delete|Deletes the automation and its runs.|

In "Webhook destinations" at the bottom of the page, register the destinations that webhooks may be sent to ([Webhook destinations](#webhook-destinations)).


## Make an automation
Press [New] in the list.

![The page to make an automation](ja/img/automation/8-builder-saved.png)

In "Build by choosing" at the top left of the page, choose the trigger and the actions from the lists. They write the "Definition (JSON)" below. When you press [Save], "As sentences" on the right says what the automation does.

1. Enter the "Name" (up to 200 characters).
2. Choose the "Trigger" ([Triggers](#triggers)).
3. Add actions with [+ Update values], [+ Create a record], [+ Send a webhook] and [+ Send a notification]. The actions run from the top in order (up to 20).
4. Press [Save]. After saving it stays "Not used".

You can also write the JSON directly. When the JSON cannot be read, it is not saved, and the place is shown.

![An error in the JSON](ja/img/automation/2-json-error.png)

### Triggers
An automation has one trigger.

|Trigger|When it runs|What you set|
|---|---|---|
|A record created or updated|When data of a table is created or updated|The table, and "created" or "updated" (or both)|
|A workflow status changed|When a workflow moves to a status|The table and the status (if none is chosen, it runs whichever status it moves to)|
|At a set time|At the time set in the cron format|Five fields: minute, hour, day, month, day of the week. Example: `0 9 * * 1-5` is 9:00 on weekdays|
|A button on the record page|When a button shown on the page of the data is pressed|The table and the name of the button (up to 50 characters)|

Note: "At a set time" is checked every 5 minutes. It may run up to about 5 minutes after the time set.  
Note: "At a set time" needs the [task schedule](/additional_task_schedule) to run (`php artisan schedule:run` every minute by cron). It is shown in the list of [Scheduled jobs](/scheduled_jobs) as "Automations: run the scheduled ones".  
Note: "A button on the record page" asks for confirmation before it runs. Whoever presses it, it runs as the system administrator who made it.

### Actions
|Action|What it does|
|---|---|
|Update values|Changes the values of columns of the data of the trigger. It cannot be used with the trigger "At a set time" (there is no data of the trigger).|
|Create a record|Makes one record in the table chosen.|
|Send a notification|Sends a mail, an Exment notice (or both) with a mail template of the [notification templates](/template). Choose the recipients from "the person who made the record", "the person who changed the record last", users, organizations, and the user and organization columns of the data (up to 50). After organizations and the like are expanded, one action sends to up to 200 people.|
|Send a webhook|Sends the contents you set as JSON to a registered destination.|

When "goes on after a failure" is ON for an action, the next action runs even if that action fails. When it is OFF (the default), the automation stops there.

### What can be written in values
In the values and the contents to send, you can write the following. Open "What can be written" on the right of the page to see the names of the tables and the columns.

|Written as|Means|
|---|---|
|`${value:column name}`|The value of that column of the data of the trigger|
|`${id}`|The ID of the data of the trigger|
|`${prev:id}`|The result of the action just before (the `id`, `table`, `status` and so on of the data made)|
|`${action.1:id}`|The result of the first action (counted from 1)|

Example: "Checked (${id})" becomes "Checked (15)" for the data whose ID is 15. What cannot be read becomes empty.


## Test run
With "Test run" on the right of the edit page, you can see what each action would do **without changing or sending anything**. When a table is the trigger, enter the ID of the data to try it on, then press [Test run].

![The result of a test run](ja/img/automation/4-test-run.png)

"Would do" shows the values that would be changed and the contents that would be sent. The result is also kept in "Runs" as "(test)".


## Runs
Open them with [Runs] in the list or on the edit page. Up to 50 are shown, newest first. Runs are deleted after 90 days. No values are kept; only what was done is kept.

![Runs](ja/img/automation/6-runs.png)

When an automation did not run, the "Result" shows the reason.

|Reason|Meaning|
|---|---|
|Not run: the flow is turned off.|Set it to "Used" in the list.|
|Not run: the person who made it may not log in.|Check the account of the person who made it, or have another system administrator save it again.|
|Stopped: too many automations in a chain (up to 3 levels).|Data made by an automation ran another automation, and so on, beyond 3 levels.|
|Stopped: too many runs from one trigger (up to 20).|Too many automations ran from one trigger.|
|Stopped: the same flow would run again on the same record.|An automation was stopped from running itself again and again.|


## Webhook destinations
"Send a webhook" can send only to the destinations registered at the bottom of the list page (up to 20). A URL cannot be written directly in an automation.

|Item|Contents|
|---|---|
|Name|Letters, digits and `_`. An automation chooses the destination by this name.|
|URL|Only `https://` URLs that are not internal addresses (such as private addresses) can be registered.|
|Signing secret|When entered, the contents sent are signed (header `X-Exment-Signature`). The receiver can check that they came from Exment. It is not shown after it is saved. When saved empty, the secret before is kept.|

When a destination is deleted, the automations that use its name can no longer send.


## Limits
|Item|Limit|
|---|---|
|Actions of one automation|20|
|Values of one action|100|
|Length of one value|5,000 characters|
|Chain of automations|3 levels|
|Runs from one trigger|20|
|Recipients of a notification|50 in one action (200 people after expansion)|
|Webhook destinations|20|
|Runs|90 days (the page shows the newest 50)|
