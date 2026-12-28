# Packs
A pack is a feature of Exment itself that adds, at once, the tables, columns, forms, views, dashboards, menus, notices and role groups used for a kind of work (Exment 7.3 and later). Turn it on ("Use") in "Settings: System" ("Admin Setting" on sites used since older versions) → "[Feature Management](/feature)" to add it.  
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
<svg class="flow" viewBox="0 0 760 174" role="img" aria-label="Flow of the work">
<title>Set it to &quot;Use&quot;(Feature Mgmt.) → Only what ismissing is added → Put the usersin the role group → Install the app(if needed) → &quot;Update the pack&quot;is shown → Check what it adds,then press it → If it does not fit,undo it</title>
<defs><marker id="wf5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">First time</text>
<rect class="box main" x="160" y="22" width="125" height="50" rx="8"/>
<text x="222" y="38" style="font-size:13px">Set it to &quot;Use&quot;</text>
<text x="222" y="56" style="font-size:13px">(Feature Mgmt.)</text>
<rect class="box" x="315" y="22" width="125" height="50" rx="8"/>
<text x="378" y="38" style="font-size:13px">Only what is</text>
<text x="378" y="56" style="font-size:13px">missing is added</text>
<path class="line" marker-end="url(#wf5)" d="M285 47H313"/>
<rect class="box" x="470" y="22" width="125" height="50" rx="8"/>
<text x="532" y="38" style="font-size:13px">Put the users</text>
<text x="532" y="56" style="font-size:13px">in the role group</text>
<path class="line" marker-end="url(#wf5)" d="M440 47H468"/>
<rect class="box" x="625" y="22" width="125" height="50" rx="8"/>
<text x="688" y="38" style="font-size:13px">Install the app</text>
<text x="688" y="56" style="font-size:13px">(if needed)</text>
<path class="line" marker-end="url(#wf5)" d="M595 47H623"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="116">After an</text>
<text class="left" x="18" y="134">Exment update</text>
<rect class="box" x="160" y="100" width="150" height="50" rx="8"/>
<text x="235" y="116" style="font-size:13px">&quot;Update the pack&quot;</text>
<text x="235" y="134" style="font-size:13px">is shown</text>
<rect class="box" x="340" y="100" width="150" height="50" rx="8"/>
<text x="415" y="116" style="font-size:13px">Check what it adds,</text>
<text x="415" y="134" style="font-size:13px">then press it</text>
<path class="line" marker-end="url(#wf5)" d="M310 125H338"/>
<rect class="box" x="520" y="100" width="150" height="50" rx="8"/>
<text x="595" y="116" style="font-size:13px">If it does not fit,</text>
<text x="595" y="134" style="font-size:13px">undo it</text>
<path class="line" marker-end="url(#wf5)" d="M490 125H518"/>
<path class="line" marker-end="url(#wf5)" d="M688 72V86H235V98"/>
</svg>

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
