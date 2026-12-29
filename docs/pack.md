# Packs
A pack is a feature of Exment itself that adds, at once, the tables, columns, forms, views, dashboards, menus, notices and role groups used for a kind of work (the sales pack from Exment 7.3, the other packs from 8.0). Turn it on ("Use") in "Settings: System" ("Admin Setting" on sites used since older versions) → "[Feature Management](/feature)" to add it.  
This page is for system administrators who add, update and undo packs. For the business apps (official plugins) that work on the packs, see [Official plugins and packs](/plugin_official).

> **With the current Exment 7.3, the sales pack is the only pack you can add from "Feature Management".** Add the asset, HR and request packs from the [template screen](/template) (choose "Asset pack", "HR pack" or "Request pack"). Adding them from "Feature Management", "Update the pack", undoing the last update, and the pages that count the tables, such as "Sales outlook", are available from 8.0.

## List of packs
| Name in Feature Management | What it adds | Business apps that work on it |
| --- | --- | --- |
| [Sales (CRM / SFA)](/feature_sales) | Customers, contacts, deals, quotes, orders, deliveries, invoices, payments, activities, the sales dashboard | [Sales (ExmentCRM)](/plugin_crm), [Documents (ExmentSales)](/plugin_sales) |
| [Assets](/pack_asset) | Assets, lending, stocktakes, requests, maintenance | [Assets](/plugin_assets), [General affairs](/plugin_ga) |
| [HR](/pack_hr) | Employee directory, joining and leaving procedures, tasks | [HR](/plugin_hr) |
| [Requests and approvals](/pack_request) | Ringi (approval requests), expense claims, business trips, payments, leave | [Requests and approvals](/plugin_requests) |

Besides the packs, Exment itself has pages that count and show the tables of the packs ("Sales outlook", "Asset outlook", "HR outlook", "Expense outlook", "General affairs outlook", "Contract deadlines and totals"). Turn these on in Feature Management too.

## Flow of the work
<figure class="dg" data-dg="pack" role="group" aria-label="Flow of the work">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-rocket"></i>First time</div><div class="dg-row">
<div class="dg-node c-blue sm main"><i class="dg-i i-gear"></i><div class="dg-t"><b>Set it to "Use" (Feature Mgmt.)</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-zip"></i><div class="dg-t"><b>Only what is missing is added</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-users"></i><div class="dg-t"><b>Put the users in the role group</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-puzzle"></i><div class="dg-t"><b>Install the app (if needed)</b></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-update"></i>After an Exment update</div><div class="dg-row">
<div class="dg-node c-teal sm"><i class="dg-i i-bell"></i><div class="dg-t"><b>"Update the pack" is shown</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-check"></i><div class="dg-t"><b>Check what it adds, then press it</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-restore"></i><div class="dg-t"><b>If it does not fit, undo it</b></div></div>
</div></div>
<figcaption>Flow of the work</figcaption>
</figure>

## Find by what you want to do
| What you want to do | Where to look |
| --- | --- |
| Add a pack | [Add](/pack?id=Add) |
| Stop using it | [Turn it off](/pack?id=Turn-it-off) |
| Update the pack after an Exment update | [Update](/pack?id=Update) |
| Undo a pack update | [Undo](/pack?id=Undo) |
| Choose a business app that runs on it | [Official plugins and packs](/plugin_official) |
| Something does not work | [FAQ](/pack?id=FAQ) |

## Add
1. Open "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management".
2. Set the row of the pack you want to "Use", and save.
3. When "The tables, views, dashboard, menu and more of "..." were added. Add the users to its role group." is shown, put the users in the role group of the pack in "Settings: Users & Permissions" → "Role group".

- However many times you add it, only what is missing is added. When a table, column, form, view, dashboard, menu or role group of the same name is there, it stays as it is (what the site changed also stays).
- To a role group that was there before, only the permissions for the tables just made are added. Other permissions are not changed.
- No data (sample data) is added.
- On a new setup, you can also choose "Use from the start" on the [initial setting](/quickstart) screen.

## Turn it off
Setting a pack to "Not Use" in Feature Management deletes nothing. The tables and the data stay. To remove it from the menu, use "Settings: Data & Screens" ("Admin Setting" on sites used since older versions) → "Menu". To hide it from people, use the permissions of the role groups.

## Update
When Exment is updated, tables or columns may have been added to a pack.

1. The row of the pack in Feature Management shows "The pack lacks tables or columns" and what will be added (table "...", column ... of "..."). It also shows the version of the pack (the version on this site).
2. Check what will be added, and press [Update the pack].
3. Only the missing tables and columns are added. The tables, columns, forms and views that are there are not changed. An added column goes at the end of the form of its table.

## Undo

![The row of a pack in Feature Management](ja/img/pack/pack_feature.png)
If an update causes trouble, press [Undo the last update] on the row of the pack.

- Of what the last update added, the columns and tables with no data are deleted. Those with data stay, and their names are shown as "Kept, as they hold data".
- What was undone is not made again by itself at the next update of Exment. If you want it again, press [Update the pack].
- The version of the pack also goes back by one.

## FAQ
| Problem | Where to look |
| --- | --- |
| "... could not be added" is shown | Set it to "Use" again and save. If it goes on, look at the logs ("Settings: System" → "Log Management") |
| "Part of what it adds (a table or the dashboard) is missing" is shown | Saving adds what is missing (a table or the dashboard) |
| The tables of the pack are not in the menu | Did you put the users in the role group of the pack? |
| Worried that columns or views you changed will be put back | Adding and updating only add what is missing. What is there is not changed |
| You want to stop using a pack | Set it to "Not Use". The data stays. To delete the data too, delete the tables (this cannot be undone) |

## Related
- [Feature Management](/feature)
- [Official plugins and packs](/plugin_official)
- [Template](/template)
