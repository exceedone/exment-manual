# Official plugins
The official plugins are free plugins of Exment, made, tested and supported by Exceed One. Their source code is public ([exceedone/exment-plugins](https://github.com/exceedone/exment-plugins), GPL-3.0).  
This page is for system administrators who install and update the official plugins.

| Plugin | What it does |
| --- | --- |
| [Project Management](/plugin_pm) | Projects and issues (tickets), boards, Gantt charts, wiki and files |
| [Support Desk](/plugin_support_desk) | A help desk: requests by mail, a form or phone as tickets, with their progress shared with the customer without login |
| [Groupware](/plugin_groupware) | Web mail, and opening and editing Office files of File sharing in the browser |
| [Assets](/plugin_assets) | The numbers of assets, lending and returning, stocktakes (QR), maintenance dates (being prepared for release) |
| [Requests and approvals](/plugin_requests) | Your requests, the approval inbox (the workflow of Exment), expense totals (being prepared for release) |
| [HR](/plugin_hr) | A directory with limited fields, the page of an employee (personal fields only for self, manager and HR), HR numbers and procedures (being prepared for release) |
| [General affairs](/plugin_ga) | The deadlines of contracts, documents, inspections and asset maintenance on one home (being prepared for release) |

## Install
### Exment v7.2.1 or later
1. Open "Admin Setting" > "Feature Management".
2. In "Free official plugins (bundled with Exment)", click [Use (install)] for the plugin you want.
3. Click OK on the confirmation; the plugin is installed. Some plugins then need their first-time setup (see the page of each plugin, such as [Project Management](/plugin_pm#_3-first-time-setup)).
4. Make its settings on the "[Plugin](/plugin)" page (after "Use", the plugin is shown there too).

The official plugins come with Exment. A system administrator presses "Use (install)" in "[Free official plugins (bundled with Exment)](/feature?id=free-official-plugins-bundled-with-exment)" of "Admin Setting" > "Feature Management". Nothing is installed or loaded until then.

- Exment 7.2.1 comes with Project Management (ExmentPM) 1.7.15, Support Desk (ExmentITSupport) 1.0.9 and Groupware (ExmentGroupware) 0.4.7 (package exceedone/exment-plugins-release 7.2.14).
- A bundled plugin is installed only after its signature by Exceed One is checked.
- A newer version is only shown. "Update to this version" updates it, and "Back to the previous version (...)" puts it back.
- When a newer version includes a security fix, the system administrators are told. See [Feature Management](/feature?id=notices-of-security-fixes).
- Groupware makes the "Mail" menu in the side menu when it is installed.
- To get a newer version without waiting for an Exment update, download the zip and the .json of the same name (the release information) from the place where it is published, and use "Install a downloaded version" in the same box with [Check and install]. The signature is checked first, and the previous version is kept. Uploading on the "Plugin" page does not check the signature and does not keep the previous version.
- Updating Exment brings the new bundled versions, but the plugins in use are not switched by themselves ([Updates and the bundled official plugins](/update?id=updates-and-the-bundled-official-plugins)).

### Older Exment
Download the zip from [Releases](https://github.com/exceedone/exment-plugins/releases) on GitHub and upload it in "Admin Setting" > "[Plugin](/plugin)". Do not unzip it (do not use the green "Code → Download ZIP" button).

### Exment SaaS
On Exment SaaS (`*.exments.com`) too, when the system administrator of the tenant presses "Use" in Feature Management, the install and the first-time setup are done automatically. The operators update them to new versions, together with the data structure update and the like.

## Common problems
| Problem | Where to look |
| --- | --- |
| There is no "Free official plugins" box | Is Exment v7.2.1 or later? Before that, upload the zip |
| It says the key is not trusted, or the signature is not right | Download the zip and the .json again, both of the same version, from the place where they are published |
| It says the version is not newer than the installed one | To go back, use "Back to the previous version (...)" |
| It is installed, but not in the menu or it does not open | Did you put the users in role groups? (See "Getting started" on the page of each plugin) |
| It says it cannot be used with this Exment or PHP version | [Update](/update) Exment first |

## Related
- [Plugin](/plugin)
- [Feature Management](/feature)

## Next
[Project Management](/plugin_pm)
