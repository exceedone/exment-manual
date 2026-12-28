# Sales outlook
See the deals, orders and invoices of the sales pack on one page. It gathers what sales people look at every day: the deals going on, this month's orders, the invoices not paid, and what to do next.

Note: This feature can be used in Exment v8.0.0 and later. It is off at first. In "[Feature management](/feature)", set "Sales outlook" to "Use".  
Note: It works on a site where "Sales (CRM / SFA)" (the sales pack) is used in Feature management.

## How to open
Press [Sales outlook] on the list page of the orders or the invoices (the URL is `/sales_board`). The deals open in the kanban at first, so open it from the list of the orders or the invoices.

## The page
![The Sales outlook page](ja/img/sales_app/sales_app1.png)

| Panel | Contents |
|---|---|
| Counts | The deals going on (number and expected amount), the total of this month's orders, the total of the invoices not paid, the invoices past due (number and amount) |
| Stages of the deals | The count and the expected amount of each stage (lead, proposal, quote) as bars, and the deals won this month |
| Deals with a next action within 7 days | The nearest "next action date" comes first. Past dates are shown in red |
| Invoices past due | The oldest payment due date comes first. The days late are shown too |
| Orders | The monthly totals of the last 6 months (bars) |

- The orders are totaled without the canceled ones.
- The invoices not paid are those whose status is "Issued", "Sent", "Partly paid" or "Overdue".
- Only the data that the viewer may read is counted (as the permissions of each table say). The panels of the tables the viewer may not read are not shown.
