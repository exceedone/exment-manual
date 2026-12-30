# Official plugins and packs
The official plugins are free plugins of Exment, made, tested and supported by Kajitori. Their source code is public ([exceedone/exment-plugins](https://github.com/exceedone/exment-plugins), GPL-3.0).  
A pack is a set of business tables, views and dashboards that comes with Exment itself. It is added when you turn it on in "Feature Management". Many official plugins are business apps that work on top of a pack.  
This page is for system administrators who choose, install and update the official plugins and packs.

> **With the current Exment 7.3, the sales pack is the only pack you can add from "Feature Management".** For the other packs, see the start of the [Packs](/pack) page. The contract pack and the general affairs pack are available from 8.0.

## Choose by what you want to do
| What you want to do | What to use |
| --- | --- |
| Run projects and issues (tickets) as a team | [Project Management](/plugin_pm) |
| Take questions, requests and incidents at one desk | [Support Desk](/plugin_support_desk) |
| Use mail, Office files, chat and calendars inside Exment | [Groupware](/plugin_groupware) |
| Get Exment notices on LINE, and approve from LINE | [LINE integration](/line) (Exment itself) |
| Send messages to customers on LINE (broadcasts, step messages) | [SNS tool](/plugin_sns) |
| Keep sales deals, quotes and invoices together | The sales pack, with [Sales](/plugin_crm) and [Documents](/plugin_sales) |
| Run requests and approvals | The request pack, with [Requests](/plugin_requests) |
| Bring in data from kintone, Misoca, freee or Backlog | [Data sync](/sync), and the "Sync and integration" table below |

## How to choose
Choose by the work you want to do. For a business app plugin, add its pack first (this is written in "Getting started" of the plugin).

<figure class="dg" data-dg="plugin_official" role="group" aria-label="The order to put in official plugins and packs">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-search"></i>Decide</div><div class="dg-row">
<div class="dg-node c-blue sm main"><i class="dg-i i-flag"></i><div class="dg-t"><b>Decide the work to do</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-list"></i><div class="dg-t"><b>Choose in the tables below</b></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-gear"></i>System admin</div><div class="dg-row">
<div class="dg-node c-teal sm"><i class="dg-i i-zip"></i><div class="dg-t"><b>Put in the pack</b><small>(Feature Management)</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-puzzle"></i><div class="dg-t"><b>Put in the business app plugin</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-users"></i><div class="dg-t"><b>Put the users in role groups</b></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-violet"><div class="dg-title"><i class="dg-i i-link"></i>To connect</div><div class="dg-row">
<div class="dg-node c-violet sm"><i class="dg-i i-plug"></i><div class="dg-t"><b>Put in the sync or integration plugin</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet sm"><i class="dg-i i-check"></i><div class="dg-t"><b>Run it and check</b></div></div>
</div></div>
<div class="dg-foot box">Plugins that need no pack (Project Management, Support Desk, Groupware) skip the pack</div>
<figcaption>The order to put in official plugins and packs</figcaption>
</figure>

## Business apps
| Plugin | What it does | Pack it uses | Version | Price |
| --- | --- | --- | --- | --- |
| [Project Management](/plugin_pm) (ExmentPM) | Projects and issues (tickets), boards, Gantt charts, wiki, files, import from Backlog | None (it makes its own tables) | 1.15 | Free |
| [Support Desk](/plugin_support_desk) (ExmentSupportDesk) | A desk for IT support and inquiries. Requests by mail, progress shared without login, a customer portal, SLA, knowledge, an intake for monitoring alerts | None (it makes its own tables) | 1.3 | Free |
| [Groupware](/plugin_groupware) (ExmentGroupware) | Web mail, opening and editing Office files in the browser, chat (calls), calendar links (ICS, Google, Microsoft 365) | None | 0.6 | Free |
| [SNS tool](/plugin_sns) (ExmentSns) | Messages to customers through your SNS accounts (LINE Official Account today; Meta, X and Google coming soon): friends, tags, templates, a message to one friend, broadcasts narrowed by tags, step messages, opt-out, logs, a dashboard | None (it makes its own tables) | Being prepared for release (Exment 7.3.3 or later) | Free |
| [Sales](/plugin_crm) (ExmentCRM) | Home, pipeline, deal details, today's visits and follow-ups, budget and actual | Sales pack | Being prepared for release | Free |
| [Documents](/plugin_sales) (ExmentSales) | Make quotes, order confirmations, delivery notes, invoices and receipts: enter on the left and see the A4 page on the right | Sales pack | Being prepared for release | Free |
| [Assets](/plugin_assets) | The numbers of assets, lending and returning, stocktakes (QR), maintenance dates | Asset pack | Being prepared for release | Free |
| [Requests and approvals](/plugin_requests) (ExmentRequests) | The status of your requests, the approval inbox (the workflow of Exment), expense totals | Request pack | Being prepared for release (Exment 7.3.0 or later) | Free |
| [HR](/plugin_hr) (ExmentHR) | A directory with limited fields, the page of an employee (personal fields only for self, manager and HR), HR numbers and procedures | HR pack | Being prepared for release (Exment 7.3.0 or later) | Free |
| [General affairs](/plugin_ga) (ExmentGA) | A home with the deadlines of contracts, documents, inspections and asset maintenance | Contract pack, general affairs pack, asset pack | Being prepared for release (Exment 7.3.0 or later) | Free |

## Packs (Exment itself)
| Pack | What it adds | Business apps that use it | Page |
| --- | --- | --- | --- |
| Sales pack | Customers, deals, quotes, orders, deliveries, invoices, payments, activities | Sales, Documents | [Sales (CRM / SFA)](/feature_sales) |
| Asset pack | Assets, lending, stocktakes, maintenance | Assets, General affairs | [Asset pack](/pack_asset) |
| HR pack | Employee directory, joining and leaving procedures, tasks | HR | [HR pack](/pack_hr) |
| Request pack | Approval requests, expense claims, business trips, payments, leave | Requests and approvals | [Request and approval pack](/pack_request) |

For how to add, update and undo a pack, see [Packs](/pack).

## Sync and integration
| Plugin or feature | Direction | What it does | Page |
| --- | --- | --- | --- |
| Data sync (Exment 7.3 itself) | Both | A common way to connect an outside service and a table with a connector (every 5 minutes, test run, waiting for a check) | [Data sync](/sync) |
| kintone link (ExmentKintone) | kintone → Exment | Imports the records of a kintone app into a table of Exment | [kintone link](/plugin_kintone) |
| Misoca import (ExmentMisoca) | Both | Brings the contacts, items, estimates, invoices and delivery slips of Misoca into the sales pack. Sends from Exment to Misoca | [Misoca import](/plugin_misoca) |
| freee (ExmentFreee) | Both | Exchanges contacts and items with freee Accounting, sends invoices as sales deals, and imports the payment status | [freee](/plugin_freee) |
| Backlog import (ExmentPMBacklog of Project Management) | Backlog → Exment | Brings issues, comments, attachments, wiki and shared files into Project Management | [Backlog import](/plugin_pm_backlog) |
| Monitoring alerts and asset sync (Support Desk) | Monitoring → Exment | Alerts of Zabbix, Mackerel and others as tickets, and hosts as IT assets | [Support Desk](/plugin_support_desk) |
| LINE integration (Exment itself) | Both | Sends Exment notices to LINE. Approve with the buttons on the LINE card | [LINE integration](/line) |
| Users and organizations (Exment itself) | Outside → Exment | With LDAP, Active Directory, OAuth (Microsoft 365 / Entra ID, Google) or SAML, makes or updates the user at login (there is no sync of organizations, and no sync at set times) | [SSO login settings](/login_sso) |

## Look and tools
| Plugin | What it does | Version | Page |
| --- | --- | --- | --- |
| Corporate theme (ExmentThemeCorporate) | A look for company sites and in-house portals (dark blue, a navy left menu, a two-column login screen) | Being prepared for release | [Corporate theme](/plugin_theme_corporate) |
| Bulk download of attachments (ExmentAttachmentExport) | From the data list, puts the attachments in one folder per data, all in one zip | Being prepared for release | [Bulk download of attachments](/plugin_attachment_export) |

The versions are the released versions when this page was written (December 2026). You can check the version installed now in "Settings: System" ("Admin Setting" on sites used since older versions) → "[Plugin](/plugin)".

## Install
### Exment v7.2.1 or later
1. Open "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management".
2. In "Free official plugins (bundled with Exment)", click [Use (install)] for the plugin you want.
3. Click OK on the confirmation; the plugin is installed. Some plugins then need their first-time setup (see the page of each plugin, such as [Project Management](/plugin_pm)).
4. Make its settings on the "[Plugin](/plugin)" page (after "Use", the plugin is shown there too).

The official plugins come with Exment. A system administrator presses "Use (install)" in "[Free official plugins (bundled with Exment)](/feature)" of "Settings: System" → "Feature Management". Nothing is installed or loaded until then.

- Exment 7.2.1 comes with Project Management (ExmentPM) 1.7.15, Support Desk (ExmentITSupport) 1.0.9 and Groupware (ExmentGroupware) 0.4.7 (package exceedone/exment-plugins-release 7.2.14).
- A bundled plugin is installed only after its signature by Exceed One is checked.
- A newer version is only shown. "Update to this version" updates it, and "Back to the previous version (...)" puts it back.
- When a newer version includes a security fix, the system administrators are told. See [Feature Management](/feature).
- Groupware makes the "Mail" menu in the side menu when it is installed.
- To get a newer version without waiting for an Exment update, download the zip and the .json of the same name (the release information) from the place where it is published, and use "Install a downloaded version" in the same box with [Check and install]. The signature is checked first, and the previous version is kept. Uploading on the "Plugin" page does not check the signature and does not keep the previous version.
- Updating Exment brings the new bundled versions, but the plugins in use are not switched by themselves ([Updates and the bundled official plugins](/update)).

### Older Exment
Download the zip from [Releases](https://github.com/exceedone/exment-plugins/releases) on GitHub and upload it in "Settings: System" → "[Plugin](/plugin)". Do not unzip it (do not use the green "Code → Download ZIP" button).

### Exment SaaS
On Exment SaaS (`*.exments.com`) too, when the system administrator of the tenant presses "Use" in "Feature Management", the install and the first-time setup are done automatically. The operators update them to new versions, together with the data structure update and the like.

## Common problems
| Problem | Where to look |
| --- | --- |
| There is no "Free official plugins" box | Is Exment v7.2.1 or later? Before that, upload the zip |
| It says "It is signed with a key that is not trusted" or "The signature is wrong" | Download the zip and the .json again, both of the same version, from the place where they are published |
| It says "It is not newer than the installed version" | To go back, use "Back to the previous version (...)" |
| It is installed, but not in the menu or it does not open | Did you put the users in role groups? ("Getting started" on the page of each plugin) |
| It says "It cannot be used with the versions of Exment or PHP of this site" | [Update](/update) Exment first, then install it |

## Related
- [Plugin](/plugin)
- [Feature Management](/feature)

## Next
[Project Management](/plugin_pm)
