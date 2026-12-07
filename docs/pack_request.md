# Requests and approvals pack
A pack to manage requests for ringi (approval requests), expense claims, business trips, payments and leave, and their approval (Exment 7.3 and later). Set "Requests and approvals" to "Use" in "Admin Setting" → "Feature Management" to add it. For how to add, update and undo it, see [Packs](/pack).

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
```
Applicant: make a request (ringi, expense claim and its lines, business trip, payment, leave) → submit it (submitted)
Approver: get a notice → read it and approve / send it back
  → if sent back, the applicant fixes it and requests it again
Accounting / general affairs: see the approved expense claims and payment requests and process them
```

## First settings
1. Put the people who make requests in the role group "Applicants" and the people who approve in "Approvers".
2. To fit the approvers and steps to your company, change "Requests and approvals (standard)" in "Admin Setting" → "[Workflow](/workflow_setting)".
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
