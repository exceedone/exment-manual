# Asset management pack
A pack to manage the assets of a company, such as PCs, desks and machines, and their lending, stocktakes, requests and maintenance (Exment 7.3 and later). Set "Assets" to "Use" in "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management" to add it. For how to add, update and undo it, see [Packs](/pack).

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
<svg class="flow" viewBox="0 0 760 252" role="img" aria-label="Flow of the work">
<title>Register an asset(photo, maintenance) → Lend it(planned return) → Return it / a noticethe day after late → &quot;Asset request&quot; → Approval → Make astocktake → Found, not found,wrong place</title>
<defs><marker id="wf6" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">Assets</text>
<rect class="box main" x="160" y="22" width="150" height="50" rx="8"/>
<text x="235" y="38" style="font-size:13px">Register an asset</text>
<text x="235" y="56" style="font-size:13px">(photo, maintenance)</text>
<rect class="box" x="340" y="22" width="150" height="50" rx="8"/>
<text x="415" y="38" style="font-size:13px">Lend it</text>
<text x="415" y="56" style="font-size:13px">(planned return)</text>
<path class="line" marker-end="url(#wf6)" d="M310 47H338"/>
<rect class="box" x="520" y="22" width="150" height="50" rx="8"/>
<text x="595" y="38" style="font-size:13px">Return it / a notice</text>
<text x="595" y="56" style="font-size:13px">the day after late</text>
<path class="line" marker-end="url(#wf6)" d="M490 47H518"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">To get one</text>
<rect class="box" x="160" y="100" width="150" height="50" rx="8"/>
<text x="235" y="125">&quot;Asset request&quot;</text>
<rect class="box" x="340" y="100" width="150" height="50" rx="8"/>
<text x="415" y="125">Approval</text>
<path class="line" marker-end="url(#wf6)" d="M310 125H338"/>
<rect class="box group" x="6" y="170" width="748" height="66" rx="10"/>
<text class="left" x="18" y="203">Stocktake</text>
<rect class="box" x="160" y="178" width="150" height="50" rx="8"/>
<text x="235" y="194" style="font-size:13px">Make a</text>
<text x="235" y="212" style="font-size:13px">stocktake</text>
<rect class="box" x="340" y="178" width="150" height="50" rx="8"/>
<text x="415" y="194" style="font-size:13px">Found, not found,</text>
<text x="415" y="212" style="font-size:13px">wrong place</text>
<path class="line" marker-end="url(#wf6)" d="M310 203H338"/>
<path class="line" marker-end="url(#wf6)" d="M595 72V86H235V98"/>
<path class="line" marker-end="url(#wf6)" d="M415 150V164H235V176"/>
</svg>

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
