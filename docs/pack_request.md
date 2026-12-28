# Requests and approvals pack
A pack to manage requests for ringi (approval requests), expense claims, business trips, payments and leave, and their approval (Exment 7.3 and later). Set "Requests and approvals" to "Use" in "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management" to add it. For how to add, update and undo it, see [Packs](/pack).

## What it adds
| Table | Contents |
| --- | --- |
| Ringi (request_ringi) | Subject, amount, wanted date, contents and reason, attachments |
| Expense claims (request_expense) | Subject, request date, total, notes, department |
| Expense lines (request_expense_detail) | Date, account, paid to, amount, receipt (child of an expense claim) |
| Business trip requests (request_trip) | Destination, purpose, start date, end date, transport, estimated cost, notes |
| Payment requests (request_payment) | Pay to, amount, payment due date, invoice, contents |
| Leave requests (request_leave) | Leave type, start date, end date, days, reason |

Role groups: "Applicants", "Approvers".  
Workflow: "Requests and approvals (standard)" (submitted → approved / sent back).  
Notices: requests, approvals and sending back are told.

## Good for
- Companies that pass ringi forms, expense forms and leave forms around on paper or in Excel, and do not know where they are stuck now.
- Companies that want to keep the record of approvals and the attached receipts and invoices, so they can be found later.

## Flow of the work
<svg class="flow" viewBox="0 0 760 278" role="img" aria-label="Flow of the work">
<title>Make a request(ringi, expenses…) → Submit it → Gets anotice → Approve /send back → See theapproved ones → Process them</title>
<defs><marker id="wf10" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">Applicant</text>
<rect class="box main" x="160" y="22" width="150" height="50" rx="8"/>
<text x="235" y="38" style="font-size:13px">Make a request</text>
<text x="235" y="56" style="font-size:13px">(ringi, expenses…)</text>
<rect class="box" x="340" y="22" width="150" height="50" rx="8"/>
<text x="415" y="47">Submit it</text>
<path class="line" marker-end="url(#wf10)" d="M310 47H338"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">Approver</text>
<rect class="box" x="160" y="100" width="150" height="50" rx="8"/>
<text x="235" y="116" style="font-size:13px">Gets a</text>
<text x="235" y="134" style="font-size:13px">notice</text>
<rect class="box" x="340" y="100" width="150" height="50" rx="8"/>
<text x="415" y="116" style="font-size:13px">Approve /</text>
<text x="415" y="134" style="font-size:13px">send back</text>
<path class="line" marker-end="url(#wf10)" d="M310 125H338"/>
<rect class="box group" x="6" y="170" width="748" height="66" rx="10"/>
<text class="left" x="18" y="194">Accounting,</text>
<text class="left" x="18" y="212">GA</text>
<rect class="box" x="160" y="178" width="150" height="50" rx="8"/>
<text x="235" y="194" style="font-size:13px">See the</text>
<text x="235" y="212" style="font-size:13px">approved ones</text>
<rect class="box" x="340" y="178" width="150" height="50" rx="8"/>
<text x="415" y="203">Process them</text>
<path class="line" marker-end="url(#wf10)" d="M310 203H338"/>
<path class="line" marker-end="url(#wf10)" d="M415 72V86H235V98"/>
<path class="line" marker-end="url(#wf10)" d="M415 150V164H235V176"/>
<text class="sub" x="380" y="264">If sent back, the applicant fixes it and submits it again</text>
</svg>

## First settings
1. Put the people who make requests in the role group "Applicants" and the people who approve in "Approvers".
2. To fit the approvers and steps to your company, change "Requests and approvals (standard)" in "Settings: Data & Screens" ("Admin Setting" on sites used since older versions) → "[Workflow](/workflow_setting)".
3. Change the choices of the expense accounts and leave types to fit your company.

## Outlook page and business apps
- **Expense outlook** (Exment itself, "Expense outlook" in Feature Management): on one page, this month's expense claims and their amounts, what waits for approval, and this month's amounts by department and by account. Applicants see their own; approvers see all.
- **[Requests and approvals](/plugin_requests)** (official plugin): the status of your requests, the approval inbox and expense totals, on one home.

## FAQ
| Problem | Where to look |
| --- | --- |
| Approvers do not get a notice | Are the approvers in the role group "Approvers"? The settings of the approvers in the workflow |
| The request button is not shown | Is the person who makes requests in the role group "Applicants"? |

## Related
- [Packs](/pack)
- [Requests and approvals (official plugin)](/plugin_requests)
- [Workflow](/workflow_setting)
