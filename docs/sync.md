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
<svg class="flow" viewBox="0 0 760 200" role="img" aria-label="Setting up data sync, and how it runs">
<title>Make a connection(service and key) → Mapping(where it goes) → Dry run(writes nothing) → Sync now → Checks the timeevery 5 minutes → Takes onlywhat changed → When it cannot tellif it is the same → &quot;Waiting toconfirm&quot;</title>
<defs><marker id="sy1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="38">System</text>
<text class="left" x="18" y="56">admin</text>
<rect class="box main" x="160" y="22" width="125" height="50" rx="8"/>
<text x="222" y="38" style="font-size:13px">Make a connection</text>
<text x="222" y="56" style="font-size:13px">(service and key)</text>
<rect class="box" x="315" y="22" width="125" height="50" rx="8"/>
<text x="378" y="38" style="font-size:13px">Mapping</text>
<text x="378" y="56" style="font-size:13px">(where it goes)</text>
<path class="line" marker-end="url(#sy1)" d="M285 47H313"/>
<rect class="box" x="470" y="22" width="125" height="50" rx="8"/>
<text x="532" y="38" style="font-size:13px">Dry run</text>
<text x="532" y="56" style="font-size:13px">(writes nothing)</text>
<path class="line" marker-end="url(#sy1)" d="M440 47H468"/>
<rect class="box" x="625" y="22" width="125" height="50" rx="8"/>
<text x="688" y="47">Sync now</text>
<path class="line" marker-end="url(#sy1)" d="M595 47H623"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="116">Exment</text>
<text class="left" x="18" y="134">(automatic)</text>
<rect class="box" x="160" y="100" width="125" height="50" rx="8"/>
<text x="222" y="116" style="font-size:13px">Checks the time</text>
<text x="222" y="134" style="font-size:13px">every 5 minutes</text>
<rect class="box" x="315" y="100" width="125" height="50" rx="8"/>
<text x="378" y="116" style="font-size:13px">Takes only</text>
<text x="378" y="134" style="font-size:13px">what changed</text>
<path class="line" marker-end="url(#sy1)" d="M285 125H313"/>
<rect class="box" x="470" y="100" width="125" height="50" rx="8"/>
<text x="532" y="116" style="font-size:13px">When it cannot tell</text>
<text x="532" y="134" style="font-size:13px">if it is the same</text>
<path class="line" marker-end="url(#sy1)" d="M440 125H468"/>
<rect class="box" x="625" y="100" width="125" height="50" rx="8"/>
<text x="688" y="116" style="font-size:13px">&quot;Waiting to</text>
<text x="688" y="134" style="font-size:13px">confirm&quot;</text>
<path class="line" marker-end="url(#sy1)" d="M595 125H623"/>
<path class="line" marker-end="url(#sy1)" d="M688 72V86H222V98"/>
<text class="sub" x="380" y="186">Sending (Exment to the service) runs only when someone presses [Send] on the data screen</text>
</svg>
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
- The encryption key is `DATA_ENCRYPTION_KEYS` in `.env`. Without it, `APP_KEY` is used. `APP_KEY` goes into backups, so set `DATA_ENCRYPTION_KEYS` (the screen also shows a warning).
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
