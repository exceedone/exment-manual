# Data sync
A feature of Exment itself that imports the data of other services (kintone, Misoca, freee, Backlog, Mackerel, Zabbix and others) into Exment tables at set times (Exment 7.3.0 or later). From Exment 7.3.1, it can also send Exment data to the other service (export).  
The part for each service (the connector) is added with an official plugin. This page is for system administrators who set up data sync.

## List of connectors
| Connector | Direction | Page |
| --- | --- | --- |
| kintone (ExmentKintone) | kintone → Exment | [kintone link](/plugin_kintone) |
| Misoca (ExmentMisoca) | Both | [Misoca import](/plugin_misoca) |
| freee Accounting (ExmentFreee) | Both | [freee](/plugin_freee) |
| Backlog (ExmentPMBacklog of Project Management) | Backlog → Exment | [Backlog import](/plugin_pm_backlog) |
| Mackerel, Zabbix (Support Desk) | Monitoring tools → Exment | [Support Desk](/plugin_support_desk) |

If no connector is installed, "No connector is available" is shown.

## Find by what you want to do
| What you want to do | Where to look |
| --- | --- |
| Bring in records of a kintone app | [kintone integration](/plugin_kintone) |
| Put Misoca quotes and invoices into the sales pack | [Misoca import](/plugin_misoca) |
| Send invoices to freee Accounting, and see the payments | [freee](/plugin_freee) |
| Move Backlog issues to Project Management | [Importing from Backlog](/plugin_pm_backlog) |
| Bring in IT assets from monitoring tools | [Support Desk](/plugin_support_desk?id=Importing-IT-assets-from-monitoring-tools-(data-sync)) |
| Run it on a schedule, or right now | [Interval and running by hand](/sync?id=Interval-and-running-by-hand) |
| Stop it, see the results | [How to stop it, and the log](/sync?id=How-to-stop-it,-and-the-log) |
| Something does not work | [FAQ](/sync?id=FAQ) |

## How it works
<figure class="dg" data-dg="sync" role="group" aria-label="Setting up data sync, and how it runs">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-gear"></i>System admin</div><div class="dg-row">
<div class="dg-node c-blue sm main"><i class="dg-i i-key"></i><div class="dg-t"><b>Make a connection</b><small>(service and key)</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-flow"></i><div class="dg-t"><b>Mapping</b><small>(where it goes)</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-play"></i><div class="dg-t"><b>Dry run</b><small>(writes nothing)</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-update"></i><div class="dg-t"><b>Sync now</b></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-server"></i>Exment (automatic)</div><div class="dg-row">
<div class="dg-node c-teal sm"><i class="dg-i i-clock"></i><div class="dg-t"><b>Checks the time every 5 minutes</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-import"></i><div class="dg-t"><b>Takes only what changed</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-help"></i><div class="dg-t"><b>When it cannot tell if it is the same</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-list"></i><div class="dg-t"><b>"Waiting to confirm"</b></div></div>
</div></div>
<div class="dg-foot box">Sending (Exment to the service) runs only when someone presses [Send] on the data screen</div>
<figcaption>Setting up data sync, and how it runs</figcaption>
</figure>
- One sync takes only what changed since the last time, little by little (split into jobs).
- Data sync remembers the link between the data of the service and the data of Exment. However many times it runs, it does not make the same thing twice.
- Data written by a sync sends no notifications.

## Settings
1. In "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management", turn on "Data sync". Install the connector plugin too.
2. Open "Data sync" in the menu (`/sync` in the URL; on an older site with the admin prefix, `/admin/sync`).
3. Make a "Connection". Enter a name, the address of the service and the keys (an API token, an ID and secret, and so on), and press [Connection test]. For a service connected with OAuth (Misoca, freee), register the "Callback URL" shown in the app settings of the service (the redirect URI) first, then press [Connect].
4. In "Add a mapping", choose the object of the service, the Exment table and how the fields match. Fields not chosen are not imported. Users are matched by email address.
5. With [Dry run], see the numbers of rows created, updated, unchanged, skipped, waiting for review, and errors.
6. Import with [Sync now]. If it is right, turn on "Sync on the schedule" of the mapping and set the interval.

## What is synced in which direction
| Action | Direction | When |
| --- | --- | --- |
| Import | Service → Exment | At the set interval (automatic), and [Sync now] |
| Export (7.3.1 or later, depends on the connector) | Exment → service | Only when a person checks and presses [Send] on the data screen |

Before sending, a test first shows "Creates a new one / Updates the one in the service / Unchanged" and the difference from the values sent last time. Nothing is sent until you press [Send].

## Interval and running by hand
- The server schedule (`php artisan exment:sync`) runs every 5 minutes and runs the mappings whose time has come. The [task schedule](/additional_task_schedule) is needed.
- The interval of each mapping is set as "Every ... minutes". When it keeps failing, the interval gets longer.
- To run it at once, press [Sync now]. Only one run of a mapping works at a time ("Running" is shown).

## When changes collide, and when things are deleted
| Case | Choices |
| --- | --- |
| Changed on both sides | The service wins (overwrites changes in Exment) / Exment wins (changes made in Exment are not overwritten) / The newer one |
| Deleted in the service (found once a day) | Mark only (keep the data in Exment) / Delete the data in Exment too (to the trash) |
| It cannot tell whether it is the same data (such as contacts with the same name) | It is put in "Waiting for review". When a person chooses which data it is the same as, or to create a new one, and saves, the next sync writes it |

## How to stop it, and the log
- To stop one: turn off "Sync on the schedule" of the mapping.
- To stop a whole connection: set the connection to "Off".
- To stop everything: turn off "Data sync" in Feature Management. The imported data stays.
- Results: see "Last run" of the mapping and the list "Not imported or to fix by hand". When it fails or has errors, system administrators get a bell.
- The links between the data of the service and the data of Exment can be exported with [Link table (CSV)].

## Keys and permissions
- System administrators can use the data sync screens.
- The secrets of a connection (API tokens, passwords, secrets, tokens) are stored encrypted and are not shown on the screen or in the logs ("Set (not shown)").
- The encryption key is `DATA_ENCRYPTION_KEYS` in `.env`. Without it, `APP_KEY` is used. `APP_KEY` goes into backups, so set `DATA_ENCRYPTION_KEYS` (the screen also shows a warning). Make the key with `php artisan exment:data-key generate` on the server. If the key is lost, the saved secrets can no longer be read, so also keep a copy in a safe place outside the server.
- If read-only rights are enough for the key of the service, make it read-only (give write rights only when you use export).

## FAQ
| Problem | Where to look |
| --- | --- |
| "No connector is available" is shown | Did you install a connector plugin? |
| It does not sync automatically | Is "Sync on the schedule" of the mapping on? Is the [task schedule](/additional_task_schedule) running? |
| "Cannot connect" is shown | The keys and the address. Can the server connect to the service by https? |
| Some data is not imported | The reason in "Not imported or to fix by hand". Is it still in "Waiting for review"? |

## Related
- [Official plugins and packs](/plugin_official)
- [Feature Management](/feature)
