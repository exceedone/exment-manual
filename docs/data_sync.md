# Data sync
Import the data of other services into Exment tables on a schedule. You can also use it to move from another service to Exment.  
From v7.3.1 you can also connect with OAuth, let a person decide on data that could not be matched for sure (waiting for review), and send Exment data to the other service (send).  
This page is for system administrators who set up the data sync.

Note: The data sync is available in Exment v7.3.0 or later. "Connect with OAuth", "Waiting for review" and "Send" are available in Exment v7.3.1 or later.  
Note: It is off at first. A system administrator turns on "Data sync" in "Settings: System" > "[Feature Management](/feature)".  
Note: Only system administrators can use it.  
Note: The part for each service is added by a plugin (a connector). For the Misoca and freee accounting connectors, see [Data sync connectors (Misoca, freee)](/data_sync_connectors).

## How it works
The data sync has three parts.

| Part | Description |
|---|---|
| Connector | The part that talks to the other service. It is added by a plugin. Without a connector, the data sync cannot be used |
| Connection | A connection to the other service. It keeps the account ID, the secret and the tokens |
| Mapping | Which "unit" of the service (for example contacts, invoices) goes to which Exment table. A connection can have many mappings |

- Once an item is imported, its ID in the service is linked to the Exment record. However many times you run it, the same item never becomes two records.
- Only items changed in the service are read. Values that are the same as before are not written again.
- Records written by the data sync send no notifications.

## Open the data sync page
1. Log in as a system administrator.
2. Open "Settings: System" > "Data sync" (on a site used since an older version, "Admin Setting" > "Data sync"; the URL is `/sync`).

![the data sync page (a list with one connection and two mappings)](ja/img/data_sync/01_list.png)

At the top of the page there is a button for each connector you can use (for example [+ Misoca]). If there is no button and "No connector is available." is shown, install a connector plugin.

## Make a connection
1. On the data sync page, press the button of the connector.
2. Enter the following.

   | Item | What to enter |
   |---|---|
   | Name | A name to tell it apart on the screens (100 characters at most) |
   | (Settings of the connector) | Different for each connector. Settings that are not secret |
   | (Secrets of the connector) | Application ID, secret, API key, and so on. Different for each connector |
   | On | "Use this connection". When it is off, the scheduled sync does not run |

3. Press [Save].
4. Press [Connection test] in the list and check that "Connected." is shown.

### Secrets
- Secrets are kept encrypted. After you save them, they are never shown on a page or written to a log. The page shows only "Set (not shown)" or "Not set".
- To change one, enter the new value and save. If you save with the box empty, the current value is kept. To remove it, check "Clear" and save.
- If `DATA_ENCRYPTION_KEYS` (the encryption key) is not set in `.env`, secrets are encrypted with `APP_KEY`. `APP_KEY` is in a backup, so the secrets can be read from a backup. A yellow notice is shown on the page. We recommend setting `DATA_ENCRYPTION_KEYS`. <!-- Check: add a link to the page that explains DATA_ENCRYPTION_KEYS (encrypted columns)? -->

## Connect with OAuth (v7.3.1 or later)
For connectors that use OAuth 2.0 (Misoca, freee accounting, and others), you connect from the connection page. The steps are the same for every connector.

1. The "Connect (OAuth)" part of the connection page shows the **Callback URL**.

   `https://<Exment URL>/admin/sync/oauth/callback/<key of the connector>`

   (for example `.../callback/misoca` for Misoca, `.../callback/freee` for freee accounting. If the URL of the admin screens does not end with `/admin`, use that name instead)
2. Make an app on the other service and register this callback URL as its "redirect URI".
3. Enter the application ID (Client ID) and the secret the service gave you into the connection, and press [Save]. If "Save the connection first, then connect." is shown, save it first.
4. Open [Edit] of the saved connection. At the bottom, choose the scopes to ask for (for example "read only" or "read and write"), and press [Connect].
5. You are taken to the screen of the service. Log in there and allow the app.
6. You come back to Exment and "Connected." is shown. The connection page shows "Connected: … (scopes: …)".

!["Connect (OAuth)" on the connection page (callback URL, connected time, scope check boxes, (Connect) button)](ja/img/data_sync/02_connect_freee.png)

- The tokens are kept encrypted, like the secrets. They are not put in the settings.
- Allow the app within 10 minutes after pressing [Connect], and finish in the same browser.
- To change the scopes, or when the connection was lost, press [Connect again].

## Make a mapping
1. On the data sync page, press [+ Add a mapping] of the connection.
2. Choose "Unit of the service" and "Exment table" (the page reloads when you choose).
3. Set the following and press [Save].

| Item | Description |
|---|---|
| Name | The name of the mapping (100 characters at most) |
| (Settings of the connector) | Some connectors have settings for each mapping |
| Field mapping | Choose the column each field of the service goes to. A column of the same name is chosen at first. A field not chosen is not imported. Users are matched by mail address. When the connector writes the records itself (Misoca, freee accounting, and others), this part is not shown |
| Direction | "Import (service → Exment)" only. To send, use "Send from Exment" below |
| Interval | Every 15, 30, 60, 180, 720 or 1440 minutes |
| Changed on both sides | "The service wins (overwrites changes in Exment)", "Exment wins (changes made in Exment are not overwritten)", "The newer one" |
| Deleted in the service | "Mark only (keep the data in Exment)", "Delete the data in Exment too (to the trash)". With "Look for deleted items once a day", items deleted in the service are looked for once a day |
| Other | "Keep the created and updated times of the service", "Sync on the schedule" |

![the mapping page (unit, table, field mapping, interval, rules)](ja/img/data_sync/04_mapping_invoices.png)

- A value that cannot be read (a user not in Exment, a date that is not a date) is left empty, and this is written in the run.
- If an item of the service has attachments, they are kept as attachments of the record. A file of the same name is not added twice.
- For a mapping whose connector writes the records itself (Misoca, freee accounting and so on), "Changed on both sides" is not used. What happens to records changed in Exment follows the rules of the connector (see [Data sync connectors (Misoca, freee)](/data_sync_connectors)).

## Dry run and sync
Each mapping row in the list has buttons.

| Button | What it does |
|---|---|
| [Dry run] | Goes through the items without writing anything. You see the numbers created, updated and unchanged, and what cannot be written (with the reason). It reads 1,000 items at most |
| [Sync now] | Imports now |
| [Link table (CSV)] | Downloads a CSV of the ID in the service, the URL in the service, the Exment ID, the Exment URL and when the item was gone from the service. Use it to match old URLs with new ones after a move |

**At first, always run [Dry run] before you press [Sync now].**

You are taken to the page of the run. While it runs, reload the page to see how far it is.

| Number | Meaning |
|---|---|
| Created | New records |
| Updated | Records written again |
| Unchanged | The same as before, so not written |
| Skipped (Exment wins) | Changed in Exment, so not imported, as the rule says |
| Waiting for review | Waiting for a person to decide (see "Waiting for review" below) |
| Gone from the service (marked) | Gone from the service, so marked |
| Deleted | Gone from the service, so moved to the trash |
| Errors | Could not be written. "Not imported or to fix by hand" shows the ID in the service and the reason |

![the page of a run (the table of numbers and "Not imported or to fix by hand")](ja/img/data_sync/06_run_invoices.png)

- A run ends as "Succeeded", "Partly failed" or "Failed".
- An item that could not be written is read again by the next run.
- A mapping runs one at a time. If you press while it runs, "This mapping is running." is shown.
- Up to 500 reasons are kept for a run.

## Run on a schedule
1. Check "Sync on the schedule" on the mapping and choose the "Interval".
2. Check that "On" is checked on the connection.

- The scheduled sync starts the mappings whose time has come, every 5 minutes. The server's cron (`schedule:run`) must be running. "Data sync: run the mappings whose time has come" is shown on the "[Scheduled Jobs](/scheduled_jobs)" page.
- A run is split into parts of 200 items and runs on the queue. Without a queue worker (`QUEUE_CONNECTION=sync`), it runs to the end inside the page or the command. Then the page where you pressed [Sync now] waits until the run ends. When there are many items, we recommend running a queue worker (see [Delayed execution of notification processing](/additional_queue)).
- When runs fail in a row, the wait until the next run gets longer (one day at most). It goes back after a run succeeds.
- When a run ends as "Failed" or "Partly failed", the system administrators get a notification (the bell). For a dry run, only "Failed" sends it.
- You can also run it with a command: `php artisan exment:sync` (starts the mappings whose time has come).

## Waiting for review (v7.3.1 or later)
When a connector cannot tell for sure whether an item is the same as a record, it does not merge them by itself: the item is **waiting for review**.  
Example: a customer with the same name as a contact of the service is already in Exment.

1. On the data sync page, open [Edit] of the mapping.
2. "Waiting for review (count)" at the bottom shows the items waiting.
3. Choose a "Decision" for each.

   | Choice | Meaning |
   |---|---|
   | Later | Do not decide now |
   | `#ID name` | It is this record of Exment |
   | Create a new one | It is another one: make a new record |

4. Press [Save]. ":count decided. The next run writes them." is shown.
5. Press [Sync now], or wait for the schedule. The items decided are written and leave the list.

!["Waiting for review" on the mapping page (items and the "Decision" select)](ja/img/data_sync/05_reviews_misoca.png)

- An item decided shows "Decided" until the next run.
- After a decision, the next run reads the mapping again from the start. Items with the same values as before are "Unchanged" and not written again.
- A dry run counts the items waiting for review but does not add them to the list.
- What is written when you choose a record already in Exment depends on the connector. With Misoca and freee accounting, the current values of that record are kept, and only the empty ones are filled from the service.

## Send from Exment (v7.3.1 or later)
Send Exment records to the other service, one at a time. **A record is sent only when a person checks it and presses [Send].** Nothing is sent automatically.

1. Open the details page of the record to send.
2. At the top right, choose [Send] > "Send to "name of the mapping"".
3. The trial page is shown. **Nothing has been sent yet.** Check the following.
   - What it does: "Creates a new one", "Updates the one in the service", "Unchanged", "Not sent", "Waiting for review"
   - A summary of what is sent (depends on the connector)
   - Yellow notes (why it cannot be sent, things to be careful about)
4. If it is right, press [Send]. You go back to the record, and a message such as "Sent (created in the service)." is shown.

![the (Send) button on the record details page, with its menu open](ja/img/data_sync/07_record_send.png)
![the trial page ("Creates a new one", the summary table, the (Send) button)](ja/img/data_sync/08_export_try_misoca.png)

- The [Send] button is shown only for "Creates a new one" and "Updates the one in the service".
- A record sent keeps its ID in the service. From the second time, the one in the service is updated (not made again). If the values are the same as last sent, nothing is sent.
- A record that was imported also keeps its ID in the service. Sending it updates the one in the service.
- If the service would make a record sent before again, it stops ("Stopped: the record was sent before, and the service would have made it again.").
- A record can be sent only once at a time.
- Trials and sends are kept as runs of the mapping ("Last run" on the data sync page).

### When the [Send] button is shown
- You are logged in as a system administrator.
- The data sync is turned on.
- The table of the record has a mapping, and its connector can send. It is shown even for a mapping whose "Sync on the schedule" is off.
- The connector does not say it cannot send now (for example, Misoca allowed to read only).

## What you cannot do
- The direction of a mapping is "Import" only. Exment cannot send records on a schedule. Records are sent one at a time, when a person presses the button.
- What can be imported or sent, and where, depends on the connector.

## Records
- Changes and runs made on the data sync page are written in the operation log of [Log](/logs).
- The result of each run opens from "Last run" on the data sync page.

## Common problems
| Problem | What to check |
|---|---|
| "Data sync" is not in the menu | Are you a system administrator? Is "Data sync" turned on in "Feature Management"? |
| "No connector is available." is shown | Is the connector plugin installed and enabled? |
| "Cannot connect: …" is shown | Are the ID, the secret and the URL right? For OAuth, did you connect? |
| "The connection could not be confirmed" is shown | Did more than 10 minutes pass after [Connect]? Did you finish in the same browser? Press [Connect] again |
| "The service did not allow it" is shown | Did you press "Allow" on the service? Is the redirect URI of the app the same as the callback URL? |
| It does not run on the schedule | Are "Sync on the schedule" and "On" of the connection checked? Is the server's cron running? Did runs fail in a row, so the wait is longer? |
| Items waiting for review do not go away | After choosing a "Decision" and pressing [Save], did you run the sync? |
| The [Send] button is not shown | See "When the [Send] button is shown" above |
| "The same as sent before: not sent." is shown | The values have not changed since the last send |
| "The encryption key (DATA_ENCRYPTION_KEYS) is not set" is shown | Set `DATA_ENCRYPTION_KEYS` in `.env` |

## Related
- [Data sync connectors (Misoca, freee)](/data_sync_connectors)
- [Feature Management](/feature)
- [Scheduled Jobs](/scheduled_jobs)
- [Log](/logs)
- [Plugin](/plugin)
- [Data import / export](/data_import_export)
