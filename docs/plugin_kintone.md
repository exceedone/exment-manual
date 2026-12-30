# kintone link (ExmentKintone, official plugin)
A plugin that imports the records of a kintone app into an Exment table at set times (a connector of [Data sync](/sync)). You can also use it to move from kintone to Exment. It is free.

Note: being prepared for release (0.1.0). Once released, it is installed like the other official plugins, from "Free official plugins" of Feature Management or from [GitHub Releases](https://github.com/exceedone/exment-plugins/releases) ([Official plugins and packs](/plugin_official)).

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
<figure class="dg" data-dg="plugin_kintone" role="group" aria-label="The flow when you set it up the first time">
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-cloud"></i>kintone</div><div class="dg-row">
<div class="dg-node c-teal sm main"><i class="dg-i i-key"></i><div class="dg-t"><b>Prepare the API tokens</b></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-server"></i>Exment</div><div class="dg-row">
<div class="dg-node c-blue sm"><i class="dg-i i-puzzle"></i><div class="dg-t"><b>Install, turn on data sync</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-link"></i><div class="dg-t"><b>Make the kintone connection</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-table"></i><div class="dg-t"><b>Make tables from the apps</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-update"></i><div class="dg-t"><b>Dry run → Sync now</b></div></div>
</div></div>
<figcaption>The flow when you set it up the first time</figcaption>
</figure>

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
