# Copy, put together and make documents every month
Copy the documents of [Sales (CRM / SFA)](/feature_sales) (quotes, orders, delivery notes, invoices, receipts) into the next document, and have the monthly invoices made for you.  
This page is for people who write the documents, and for system administrators who set them up.

Note: This feature is available in Exment v7.3.3 or later.  
Note: Turn on "Sales (CRM / SFA)" in [Feature Management](/feature). For the monthly invoices, also turn on "Invoice schedules".  
Note: What this page marks "ExmentSales" needs the official plugin "Exment Plugin Sales" (ExmentSales, being prepared for release). The rest is in Exment itself.

| What | Where |
|---|---|
| Copy into the next document (quote → order → delivery note → invoice → receipt) | Exment |
| Change an issued document and issue it again | Exment |
| Put delivery notes into one invoice | ExmentSales |
| Make the monthly invoices | Exment (the button that makes a schedule from an invoice is ExmentSales) |

## Copy into the next document
The data page of a document has buttons that make the next document. Pressing one makes the next document with the customer, the subject, the lines and so on copied.

| From | Button | Makes | What is copied |
|---|---|---|---|
| Quote | Make an order | Order | Customer, deal, subject, note, lines. The quote in "Quote" |
| Quote | Make an invoice | Invoice | Customer, subject, note, lines |
| Order | Make a delivery note | Delivery note | Customer, subject, note, lines. The order in "Order" |
| Order | Make an invoice | Invoice | Customer, subject, note, lines. The order in "Order" |
| Delivery note | Make an invoice | Invoice | Customer, subject, note, lines. The delivery note and its order in "Delivery note" and "Order" |
| Invoice | Make a receipt | Receipt | Customer, the invoice in "Invoice", the amount (the invoice's total, tax included), "For" (the invoice's subject) |

The lines are copied with their item, item code, item name, quantity, unit, unit price, amount, tax rate, line type, note and order.

### How to copy
1. Open the data page of the document to copy from (a quote, for example).
2. Press "Make an order" (or another button) at the top right.
3. Press OK on the confirmation.
4. The new document (an order) is made and its page opens.
5. Check it, and change it with [Edit] if needed.

![the data page of a quote with the "Make an order" and "Make an invoice" buttons at the top right](ja/img/sales_documents/06_quote_copy.png)

- The number (Q-202612-0001...), the subtotal, the tax and the total are given by Exment when the new document is saved.
- The dates (order date, delivery date, invoice date...) are not copied. The new document is made with its date empty. Enter the date with [Edit] and save (on the edit page, it cannot be saved without the date).
- The year and month of the number are those of the day of the copy. Entering the date later does not change the number.
- The buttons can be pressed by people who can see the document and make the next one.
- After the copy, the two documents are separate data. Changing one does not change the other.
- The button labels show in the user's language ("受注にする" in Japanese, "Make an order" in English...). A label the site changed stays as the site wrote it.
- What is copied, and the buttons, can be changed in [Data copy settings](/copy). The lines are copied by the copies named "Copy the lines", used by the copies of the documents.
- A site that used "Sales (CRM / SFA)" on v7.3.0 gets these copies once when it is updated to v7.3.3. A copy the site removed is not put back.

### Copy with ExmentSales
The ExmentSales editor shows "Make an order", "Make a delivery note", "Make an invoice" and "Make a receipt" at the top. Pressing one makes the next document and opens it in the editor ("Copied. Check it and save it.").  
"Save and make the invoice" in the editor of a quote, an order or a delivery note also makes an invoice with the same customer, subject, note and lines.

## Change an issued document
An issued document (its PDF) **stays as it was issued**. Changing the record afterwards does not change the issued PDF, the mails sent or the [receiving page](/sales_documents_send).

To correct it and issue it again:

1. Change the document with [Edit] on its data page (in ExmentSales, in the editor) and save it.
2. Check the change with "Documents" > "Preview".
3. Issue it again with "Documents" > "Issue and keep as an attachment". A new PDF is added to the attachments; the PDFs issued before are kept.
4. To send it again, open "Documents" > "Send by mail" and send from the box of the new issue.
5. The links sent before still give the old PDF. If they are not needed, press [Stop the link] in the box of the old issue.

- Only people who may change the record can issue. People who can only see it can still preview.
- The "Status" column of an invoice has "Canceled". You can use it to mark the invoice that was replaced (it does not change by itself).

## Put delivery notes into one invoice
Note: This is a feature of ExmentSales.

Choose some delivery notes of one customer and put them into one invoice (a draft). Use it when you deliver several times a month and bill once at the end of the month.

1. In ExmentSales, open the list of delivery notes.
2. Narrow by the period or the customer, and check the delivery notes to put together.
3. Press "Put the chosen delivery notes into one invoice".
4. The invoice is saved as a draft and opens in the editor. Check it, save it if you change it, then issue it.

![the list of delivery notes in ExmentSales, with delivery notes checked and "Put the chosen delivery notes into one invoice"](ja/img/sales_documents/07_delivery_merge.png)
![the lines of the invoice made (a line "Delivered 2026/12/05 (D-202612-0003)" with the lines of that delivery note under it)](ja/img/sales_documents/08_merged_lines.png)

The invoice made:

| Field | Value |
|---|---|
| Customer | The customer of the delivery notes |
| Subject | The subject of the earliest delivery note |
| Invoice date | The day it was made |
| Status | Draft |
| Note | "Delivery notes D-…, D-… put together" |
| Lines | For each delivery note, by date (then by number), a text line "Delivered 2026/12/05 (D-202612-0003)" and the lines of that delivery note |

- Only delivery notes of **one customer**, **2 to 50** of them, can be put together.
- You need the permission to make invoices. Only the delivery notes you can see can be chosen.
- The delivery notes stay as they are; their status does not change.
- The "Delivery note" field of the invoice stays empty (several are put together). The note and the heading lines show which delivery notes were put together.

| Message | What to do |
|---|---|
| Choose two delivery notes or more. | Choose 2 or more |
| At most 50 at once. | Split them into groups of 50 or fewer |
| Only delivery notes of one customer can be put together. | Narrow by the customer first |

## Make the monthly invoices
With an "Invoice schedules" record, a **draft** invoice is made on a set day every month. Use it for maintenance fees, monthly fees and other bills that are the same every month.

- Only drafts are made. **They are sent only when a person checks them and sends them.**
- When an invoice is made, the person who made the schedule is told in the notices at the top of the screen.

### Getting started (system administrators)
1. In "Settings: System" ("Admin Setting" on sites used since older versions) → "[Feature Management](/feature)", turn on "Sales (CRM / SFA)" and "Invoice schedules", and save. They are off at first.
2. Make sure the server's cron is running ([Scheduled jobs](/scheduled_jobs)).
3. Put the people who make schedules in the role group "Sales" ([Role groups](/role_group)). "Sales" can see, make and change both "Invoice schedules" and "Invoices". With another role group, give it the permission to make data in these two tables.

While "Invoice schedules" is off, schedules can still be written, but no invoice is made.

### Make a schedule
1. Open "Sales & customers" > "Invoice schedules" in the menu and press [New].
2. Fill in the fields below.
3. In "Invoice schedule lines", enter the lines of every month (item name, quantity, unit price, tax rate...).
4. Save.

![the form of "Invoice schedules" (schedule name, customer, start date, invoice day, every how many months, due date, and the lines below)](ja/img/sales_documents/09_schedule_edit.png)

| Field | What to enter |
|---|---|
| Schedule name | Required. Shown in the notices |
| Customer | Required. The customer of the invoices |
| Contract | The contract it is for (optional) |
| Invoice subject | The subject of the invoices. Empty: the schedule name |
| Start date | Required. Invoices are made from this date |
| End date | No invoice is made for an invoice date after it. Empty: no end |
| Invoice day | 1 to 28, or the end of the month. The end of the month at first |
| Every how many months | 1 to 12. 1 (every month) at first |
| Due (months after) | How many months after the invoice date's month. 1 (the next month) at first. Empty: from the customer's payment terms, as for an invoice saved on the screen |
| Due (day) | 1 to 28, or the end of the month. The end of the month at first |
| Made how many days before | How many days before the invoice date it is made. 0 (on the day) at first |
| Active | Off: nothing is made |
| Tax | Tax excluded or included |
| Note | The note of the invoices |
| Next invoice date | Filled in by itself (see below) |
| Last invoice made, Last made at | Filled in by itself |

### The invoices made
The job of 5:00 every day (`exment:invoice-schedule`) looks for the schedules whose day has come and makes their invoices.

- Invoice date: the invoice day of the schedule (December 31, for example)
- Due date: the "Due (day)" of the month "Due (months after)" after the invoice date (the end of the next month: January 31)
- Customer, subject, note, tax and lines: from the schedule
- Status: Draft
- Number, subtotal, tax and total: given by Exment, as for an invoice saved on the screen
- Made by: the person who made the schedule

After that, the schedule's "Next invoice date" moves on to the next time (January 31), and "Last invoice made" shows the invoice.

The person who made the schedule is told in the notices (the bell) at the top: "An invoice was made: (schedule name)". Open the invoice from the link, check it, issue it and [send it by mail](/sales_documents_send).

![the notices at the top of the screen with "An invoice was made: …"](ja/img/sales_documents/10_notice.png)

### The first invoice date
- While "Next invoice date" is empty, the first one is the invoice day in the month of the start date. If that day is before the start date, it is the invoice day of the next month.  
  Example: start date December 10, invoice day 5 → the first is January 5.
- When you enter a date in "Next invoice date", invoices are made from that date.

### When nothing is made
| When | What happens |
|---|---|
| "Active" is off | Nothing is made |
| The next invoice date is after the end date | Nothing is made (the schedule has ended) |
| The schedule is in the trash | Nothing is made |
| The person who made the schedule may not make invoices or see the schedule | Nothing is made. That person is told "An invoice was not made: (schedule name)". Not told again while that notice is unread |
| "Invoice schedules" or "Sales (CRM / SFA)" is off | Nothing happens |

- Invoices are made with the permissions of the person who made the schedule. If that person leaves, for example, someone with the permissions should make the schedule again.
- Two invoices are never made for the same time, even when the job runs late or two jobs run at once.

### When the job did not run for a while
If several invoice days passed (the server was stopped, for example), **only the invoice of the latest time** is made. The earlier ones are not made, and the notice says "(… earlier periods whose day had passed were not made; make them by hand if they are needed)". Many invoices are never made at once.

### Checking the job (system administrators)
- The [Scheduled jobs](/scheduled_jobs) page lists "Sales: invoice schedules", with its last run and result. While "Invoice schedules" is off, it does not run.
- To run it by hand, use the command below. It prints how many were made and how many failed.

~~~
php artisan exment:invoice-schedule
~~~

### Make a schedule with ExmentSales
"Make every month" in the ExmentSales editor of an invoice makes a schedule from that invoice.

- The customer, subject, tax, note and lines are copied. The schedule name is the invoice's subject (or its number).
- The start date is one month after the invoice date; the invoice day is the day of the invoice date (the end of the month when it is after the 28th or the last day of its month); every month; due the end of the next month.
- The schedule is made **stopped ("Active" off)**. Its page opens: check it, turn "Active" on and save.

## Common problems
| Problem | What to check |
|---|---|
| "Make an order" and the other buttons do not show | "Sales (CRM / SFA)" is on. You may make the next document. The copies are still in [Data copy settings](/copy) |
| The date of a copied document is empty | Dates are not copied. Open it and enter it |
| No invoice is made | "Invoice schedules" is on. cron runs ([Scheduled jobs](/scheduled_jobs)). "Active" is on. The end date has not passed. Check "Made how many days before" |
| "An invoice was not made" was told | The person who made the schedule may make invoices and see the schedule |
| Last month's invoice is missing | The times while the job was stopped are not made. Make it by hand |
| A made invoice was not sent | Nothing is sent by itself. Check it, issue it, then send it |

## Related
- [Send documents by mail](/sales_documents_send)
- [Sales (CRM / SFA)](/feature_sales)
- [Data copy settings](/copy)
- [Scheduled jobs](/scheduled_jobs)
- [Feature Management](/feature)
- [Official plugins](/plugin_official)
