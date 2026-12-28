# kintone link (ExmentKintone, official plugin)
A plugin that imports the records of a kintone app into an Exment table at set times (a connector of [Data sync](/sync)). You can also use it to move from kintone to Exment. It is free.

- Name: Exment Plugin kintone link. The internal name is `ExmentKintone`.
- Source code: [exceedone/exment-plugins (kintone)](https://github.com/exceedone/exment-plugins/tree/main/kintone)
- It is under development (0.1.0).

## What it does
- Imports the records of an app into an Exment table. Only the records changed since the last time (by updated time and record number) are imported.
- Attachments become attachments of the data. Users are matched by login name (email address).
- On the plugin screen, you can make an Exment table from the definition of the app (a column per field, choices, required), and a mapping with all the fields matched.

What it cannot do yet: tables inside a record (subtables), related records, process management, copying lists and permissions, and sending from Exment to kintone.

## Companies it fits
- Those who want to total or show kintone data together with other Exment data.
- Those who are moving from kintone to Exment and want to move their data.

## What is synced in which direction
| kintone | Direction | Exment |
| --- | --- | --- |
| Records of the app | → | Rows of the chosen table |
| Attachments | → | Attachments of the row |
| Users (login name) | → | User columns (matched by email address; empty if there is no such user) |

Nothing is written from Exment to kintone.

## Requirements
- Exment 7.3.0 or later. "Data sync" is on in Feature Management.
- The server can connect to the kintone subdomain by https.

## Settings
<svg class="flow" viewBox="0 0 760 174" role="img" aria-label="The flow when you set it up the first time">
<title>Prepare theAPI tokens → Install, turn ondata sync → Make the kintoneconnection → Make tablesfrom the apps → Dry run →Sync now</title>
<defs><marker id="kic1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">kintone</text>
<rect class="box main" x="160" y="22" width="128" height="50" rx="8"/>
<text x="224" y="38" style="font-size:13px">Prepare the</text>
<text x="224" y="56" style="font-size:13px">API tokens</text>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">Exment</text>
<rect class="box" x="160" y="100" width="125" height="50" rx="8"/>
<text x="222" y="116" style="font-size:13px">Install, turn on</text>
<text x="222" y="134" style="font-size:13px">data sync</text>
<rect class="box" x="315" y="100" width="125" height="50" rx="8"/>
<text x="378" y="116" style="font-size:13px">Make the kintone</text>
<text x="378" y="134" style="font-size:13px">connection</text>
<path class="line" marker-end="url(#kic1)" d="M285 125H313"/>
<rect class="box" x="470" y="100" width="125" height="50" rx="8"/>
<text x="532" y="116" style="font-size:13px">Make tables</text>
<text x="532" y="134" style="font-size:13px">from the apps</text>
<path class="line" marker-end="url(#kic1)" d="M440 125H468"/>
<rect class="box" x="625" y="100" width="125" height="50" rx="8"/>
<text x="688" y="116" style="font-size:13px">Dry run →</text>
<text x="688" y="134" style="font-size:13px">Sync now</text>
<path class="line" marker-end="url(#kic1)" d="M595 125H623"/>
<path class="line" marker-end="url(#kic1)" d="M224 72V86H222V98"/>
</svg>

1. Install the plugin, and turn on "Data sync" in "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management".
2. Make a connection in "Data sync" > "kintone". Enter the subdomain, the app ID, and either API tokens (one per app, separated by commas) or a user's login name and password, and press [Connection test].
3. On the screen of this plugin (`/plugins/exment_kintone`), make a table from an app, or add a mapping to an existing table in "Data sync". A mapping made by the plugin has automatic sync turned off.
4. [Dry run] → [Sync now] → turn on automatic sync of the mapping.

## Interval, collisions, deletions and how to stop it
It follows the rules of data sync ([Data sync](/sync)).
- The interval is "Every ... minutes" of the mapping. To run it at once, use [Sync now].
- For records deleted in kintone, depending on the mapping settings, the data is only marked, or the Exment data is deleted too (to the trash).
- To stop it, turn off automatic sync of the mapping. See the results and errors on the data sync screen.

## Keys and permissions
- The API token needs the "View records" permission of the app.
- Exment stores the key values encrypted, and does not show them on the screen or in the logs.

## FAQ
| Problem | Where to look |
| --- | --- |
| It cannot connect | The subdomain, the app ID and the API token. Can the server connect to kintone by https? |
| User columns are empty | Is there a user in Exment with the same kintone login name (email address)? |
| Subtables are not imported | This is not possible yet |

## Related
- [Data sync](/sync)
- [Official plugins and packs](/plugin_official)
