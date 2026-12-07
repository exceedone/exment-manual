# Packs
A pack is a feature of Exment itself that adds, at once, the tables, columns, forms, views, dashboards, menus, notices and role groups used for a kind of work (Exment 7.3 and later). Turn it on ("Use") in "Admin Setting" → "[Feature Management](/feature)" to add it.  
This page is for system administrators who add, update and undo packs. For the business apps (official plugins) that work on the packs, see [Official plugins and packs](/plugin_official).

## List of packs
| Name in Feature Management | What it adds | Business apps that work on it |
| --- | --- | --- |
| [Sales (CRM / SFA)](/feature_sales) | Customers, contacts, deals, quotes, orders, deliveries, invoices, payments, activities, the sales dashboard | [Sales (ExmentCRM)](/plugin_crm), [Documents (ExmentSales)](/plugin_sales) |
| [Assets](/pack_asset) | Assets, lending, stocktakes, requests, maintenance | [Assets](/plugin_assets), [General affairs](/plugin_ga) |
| [Contracts](/pack_contract) | Contracts, revisions and memorandums, deadlines to end and cancel | [General affairs](/plugin_ga) |
| [General affairs](/pack_general) (Exment 7.4) | Bookings of rooms and equipment, inspection schedules, deadlines of filings and renewals | [General affairs](/plugin_ga) |
| [HR](/pack_hr) | Employee directory, joining and leaving procedures, tasks | [HR](/plugin_hr) |
| [Requests and approvals](/pack_request) | Ringi (approval requests), expense claims, business trips, payments, leave | [Requests and approvals](/plugin_requests) |

Besides the packs, Exment itself has pages that count and show the tables of the packs ("Sales outlook", "Asset outlook", "HR outlook", "Expense outlook", "General affairs outlook", "Contract deadlines and totals"). Turn these on in Feature Management too.

## Flow of the work
```
System administrator: set the pack to "Use" in Feature Management and save
  → only what is missing is added (tables, views, dashboards, menus, notices, role groups)
  → put the users in the role group of the pack (e.g. "Sales")
  → if needed, install the business app (official plugin) that works on it
When Exment is updated: if "Update the pack" is shown in Feature Management, check what it adds and press it
  → if it does not fit well, "Undo the last update"
```

## Add
1. Open "Admin Setting" → "Feature Management".
2. Set the row of the pack you want to "Use", and save.
3. When "The tables, views, dashboard, menu and more of "..." were added. Add the users to its role group." is shown, put the users in the role group of the pack in "Admin Setting" → "Role group".

- However many times you add it, only what is missing is added. When a table, column, form, view, dashboard, menu or role group of the same name is there, it stays as it is (what the site changed also stays).
- To a role group that was there before, only the permissions for the tables just made are added. Other permissions are not changed.
- No data (sample data) is added.
- On a new setup, you can also choose "Use from the start" on the [initial setting](/quickstart) screen.

## Turn it off
Setting a pack to "Not Use" in Feature Management deletes nothing. The tables and the data stay. To remove it from the menu, use "Admin Setting" → "Menu". To hide it from people, use the permissions of the role groups.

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
| "... could not be added" is shown | Set it to "Use" again and save. If it goes on, look at the logs ("Admin Setting" → "Log Management") |
| "Part of what it adds (a table or the dashboard) is missing" is shown | Saving adds what is missing (a table or the dashboard) |
| The tables of the pack are not in the menu | Did you put the users in the role group of the pack? |
| Worried that columns or views you changed will be put back | Adding and updating only add what is missing. What is there is not changed |
| You want to stop using a pack | Set it to "Not Use". The data stays. To delete the data too, delete the tables (this cannot be undone) |

## Related
- [Feature Management](/feature)
- [Official plugins and packs](/plugin_official)
- [Template](/template)
