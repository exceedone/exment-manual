# Requests and approvals (Exment Plugin Requests)
An official plugin that shows, in one app, the status of your requests, the approval inbox and expense totals, on the tables of the request pack (ringi, expense claims, business trips, payments, leave). Approvals stay the workflow of Exment: the app has no approval flow of its own.

- Source code and description: [exceedone/exment-plugins (requests)](https://github.com/exceedone/exment-plugins/tree/main/requests)
- Name: Exment Plugin Requests (Requests and approvals). The internal name is `ExmentRequests`.

## What it can do
| Screen | What it can do |
| --- | --- |
| Home | Buttons for new requests, the number waiting for approval and the number of your requests by status, your expense claims of this month and last month, the approval inbox (the first 10), and your requests |
| Approval inbox | The list of requests you can approve or send back now |

## Good for
- Companies where both applicants and approvers want to see "what I should do" on one screen.
- Companies where applicants want to see their own expense totals of this month and last month, and approvers the totals of all.

## Flow of the work
<svg class="flow" viewBox="0 0 760 174" role="img" aria-label="Flow of the work">
<title>[New requests]on the home → Enter itand submit → See the statuson the home → Approval inboxon the home → [Open] → Approve /send back</title>
<defs><marker id="wf2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">Applicant</text>
<rect class="box main" x="160" y="22" width="150" height="50" rx="8"/>
<text x="235" y="38" style="font-size:13px">[New requests]</text>
<text x="235" y="56" style="font-size:13px">on the home</text>
<rect class="box" x="340" y="22" width="150" height="50" rx="8"/>
<text x="415" y="38" style="font-size:13px">Enter it</text>
<text x="415" y="56" style="font-size:13px">and submit</text>
<path class="line" marker-end="url(#wf2)" d="M310 47H338"/>
<rect class="box" x="520" y="22" width="150" height="50" rx="8"/>
<text x="595" y="38" style="font-size:13px">See the status</text>
<text x="595" y="56" style="font-size:13px">on the home</text>
<path class="line" marker-end="url(#wf2)" d="M490 47H518"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">Approver</text>
<rect class="box" x="160" y="100" width="150" height="50" rx="8"/>
<text x="235" y="116" style="font-size:13px">Approval inbox</text>
<text x="235" y="134" style="font-size:13px">on the home</text>
<rect class="box" x="340" y="100" width="150" height="50" rx="8"/>
<text x="415" y="125">[Open]</text>
<path class="line" marker-end="url(#wf2)" d="M310 125H338"/>
<rect class="box" x="520" y="100" width="150" height="50" rx="8"/>
<text x="595" y="116" style="font-size:13px">Approve /</text>
<text x="595" y="134" style="font-size:13px">send back</text>
<path class="line" marker-end="url(#wf2)" d="M490 125H518"/>
<path class="line" marker-end="url(#wf2)" d="M595 72V86H235V98"/>
</svg>

## Find by what you want to do
| What you want to do | Where to look |
| --- | --- |
| Put it in for the first time | [Install](/plugin_requests?id=Install) |
| Submit a request, see its status | [Home](/plugin_requests?id=Home) |
| Approve or send back | [Approval inbox](/plugin_requests?id=Approval-inbox) |
| Know the request types (ringi, expenses…) | [Request and approval pack](/pack_request) |
| Update, or undo | [Update and undo](/plugin_requests?id=Update-and-undo) |
| Something does not work | [FAQ](/plugin_requests?id=FAQ) |

## Requirements
- Exment 7.3.0 or later (PHP 8.2 or later)
- [Requests and approvals pack](/pack_request) ("Requests and approvals" in Feature Management)

## Install
Note: being prepared for release (0.1.0). Once released, it is installed like the other official plugins, from "Free official plugins" of Feature Management or from [GitHub Releases](https://github.com/exceedone/exment-plugins/releases) ([Official plugins and packs](/plugin_official)).

1. In "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management", set "Requests and approvals" to "Use" to add the [Requests and approvals pack](/pack_request). Put the people who make requests in the role group "Applicants" and the people who approve in "Approvers".
2. Install the plugin and turn on "Request app" in "Settings: System" → "Feature Management" (off at first).
3. When an administrator opens the home of the app, the role groups of the pack that do not have the permission yet are shown, with a button "Give these role groups the permission" (administrators only). After you press it and confirm, the members of those role groups can use the app, and it is written to the operation log. To change it later, use the role group page. Only opening the home changes no permission.

![The permission button](img/plugin_apps/requests_r5-access-button.png)

## Home
Shows buttons for new requests, the number waiting for your approval, the numbers of your requests that are submitted, sent back and approved, and the totals of your expense claims of this month and last month. Those who may see more expense claims than their own (approvers, for example) also see the totals of all the expense claims they may see. Every number counts only the rows the person has the permission to see.

![Home](img/plugin_apps/requests_r1-home-approver.png)

## Approval inbox
The list of requests you can approve or send back now. It is the same list as the workflow icon in the header of Exment, limited to the tables of the request pack. A request you may not see is not listed.

![Approval inbox](img/plugin_apps/requests_r2-inbox.png)

"Open" opens the data page of Exment. Approve or send back with the workflow buttons on that page.

![The workflow buttons](img/plugin_apps/requests_r3-core-workflow.png)

## Update and undo
- Update to a new version from the notices in Feature Management ([Official plugins and packs](/plugin_official)).
- When you move to a version of Exment that adds tables or columns to the requests and approvals pack, add them with [Update the pack] in Feature Management ([Packs](/pack)).

## FAQ
| Problem | Where to look |
| --- | --- |
| The approval inbox is empty | Only the requests you can approve or send back now are shown. Check the settings of the approvers in the workflow, and the status of the request |
| The expense total is smaller than expected | Every number counts only the rows the person has the permission to see |
| There is no approve or send back button in the app | Approve or send back with the workflow buttons on the data page opened with [Open] |

## Related
- [Requests and approvals pack](/pack_request)
- [Packs](/pack)
- [Workflow settings](/workflow_setting)
