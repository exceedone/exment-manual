# Requests and approvals pack
A pack to manage requests for ringi (approval requests), expense claims, business trips, payments and leave, and their approval (adding it from "Feature Management" is available from 8.0). Set "Requests and approvals" to "Use" in "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management" to add it. For how to add, update and undo it, see [Packs](/pack).

> **With the current Exment 7.3, choose "Request pack" on the [template screen](/template) to add it.** Adding it from "Feature Management" and the page "Expense outlook" are available from 8.0. The pack of 7.3 may have fewer columns than the table on this page.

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
<figure class="dg" data-dg="pack_request" role="group" aria-label="Flow of the work">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-user"></i>Applicant</div><div class="dg-row">
<div class="dg-node c-blue sm main"><i class="dg-i i-pencil"></i><div class="dg-t"><b>Make a request</b><small>(ringi, expenses…)</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-upload"></i><div class="dg-t"><b>Submit it</b></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-shield"></i>Approver</div><div class="dg-row">
<div class="dg-node c-teal sm"><i class="dg-i i-bell"></i><div class="dg-t"><b>Gets a notice</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-check"></i><div class="dg-t"><b>Approve / send back</b></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-chart"></i>Accounting, GA</div><div class="dg-row">
<div class="dg-node c-green sm"><i class="dg-i i-eye"></i><div class="dg-t"><b>See the approved ones</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green sm"><i class="dg-i i-gear"></i><div class="dg-t"><b>Process them</b></div></div>
</div></div>
<div class="dg-foot box">If sent back, the applicant fixes it and submits it again</div>
<figcaption>Flow of the work</figcaption>
</figure>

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
