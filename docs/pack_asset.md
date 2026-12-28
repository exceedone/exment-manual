# Asset management pack
A pack to manage the assets of a company, such as PCs, desks and machines, and their lending, stocktakes, requests and maintenance (adding it from "Feature Management" is available from 8.0). Set "Assets" to "Use" in "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management" to add it. For how to add, update and undo it, see [Packs](/pack).

> **With the current Exment 7.3, choose "Asset pack" on the [template screen](/template) to add it.** Adding it from "Feature Management" and the page "Asset outlook" are available from 8.0. The pack of 7.3 may have fewer columns than the table on this page.

## What it adds
| Table | Contents |
| --- | --- |
| Assets (asset_item) | Asset number, name, category, location, managing department, user, purchase date, purchase price, status, photo, notes, warranty end, next maintenance date |
| Asset requests (asset_request) | Subject, type, asset, amount, wanted date, reason |
| Stocktakes (asset_stocktake) | Stocktake name, date, person in charge, notes |
| Stocktake lines (asset_stocktake_detail) | Asset, result, place found, notes |
| Lendings (asset_lending) | Asset, borrower, lending date, planned return date, return date, notes |

Notices:
- A lending past its planned return date is told the next day.
- The request, approval and sending back of an asset request are told.

## Good for
- Companies that keep the asset list in Excel and want to see, at any time, who uses what and where it is.
- Companies that want fewer items not returned after lending (PCs, projectors, company cars and so on).
- Companies that want to do the stocktake once or twice a year on the screen (QR), not on paper.

## Flow of the work
<figure class="dg" data-dg="pack_asset" role="group" aria-label="Flow of the work">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-box"></i>Assets</div><div class="dg-row">
<div class="dg-node c-blue sm main"><i class="dg-i i-pencil"></i><div class="dg-t"><b>Register an asset</b><small>(photo, maintenance)</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-share"></i><div class="dg-t"><b>Lend it</b><small>(planned return)</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-bell"></i><div class="dg-t"><b>Return it / a notice the day after late</b></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-user"></i>To get one</div><div class="dg-row">
<div class="dg-node c-teal sm"><i class="dg-i i-form"></i><div class="dg-t"><b>"Asset request"</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-check"></i><div class="dg-t"><b>Approval</b></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-list"></i>Stocktake</div><div class="dg-row">
<div class="dg-node c-green sm"><i class="dg-i i-play"></i><div class="dg-t"><b>Make a stocktake</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green sm"><i class="dg-i i-search"></i><div class="dg-t"><b>Found, not found, wrong place</b></div></div>
</div></div>
<figcaption>Flow of the work</figcaption>
</figure>

## First settings
1. Put the users in the role group of the pack ("Settings: Users & Permissions" → "Role group").
2. Change the choices of category, location and managing department to fit your company (in the settings of the columns of the table).
3. If you have an asset list now, [import](/data_import_export) it into the assets table.

## Outlook page and business apps

![Asset outlook](ja/img/pack/asset_board.png)
- **Asset outlook** (Exment itself, "Asset outlook" in Feature Management): on one page, the assets and their status, what is lent and what is late to return, the warranty ends and maintenance coming soon, and the number and amount by category. It counts only the rows the person can see.
- **[Assets](/plugin_assets)** (official plugin): pages for lending and returning, stocktakes (QR) and maintenance deadlines.
- **[General affairs](/plugin_ga)** (official plugin): shows the maintenance deadlines on its home, with contracts and inspections.

## FAQ
| Problem | Where to look |
| --- | --- |
| The notice of a late return does not come | Is the [task schedule](/additional_task_schedule) running? (The notices are sent by the daily job) |
| Will a column you added be removed by an update? | An update of the pack only adds missing tables and columns. What is there is not changed |

## Related
- [Packs](/pack)
- [Official plugins and packs](/plugin_official)
