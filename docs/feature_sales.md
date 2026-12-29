# Sales (CRM / SFA)
A feature that adds, at once, the tables, views, dashboard, menu and more to manage customers, deals, quotes, contracts and activities. It is a row of [Feature Management](/feature).

Note: this feature is in Exment v7.3.0 and later.  
Note: it is off at first. Turning it on makes what is listed under "What it adds" on the site.

## Turn it on
Turn it on in one of these ways.

- **In Feature Management**: log in as a system administrator and open "Settings: System" ("Admin Setting" on sites used since older versions) → "[Feature Management](/feature)". Set "Sales (CRM / SFA)" under "Features of Exment" to "Use" and save.
- **On the initial setting screen**: on the [initial setting screen](/first_setting) of a new installation, check "Use Sales (CRM / SFA)?" in "Use from the start" under "Feature Management". It is added after the initial setting is saved. You can also turn it on later in Feature Management.

When it is added, the message "The tables, views, dashboard, menu and more of "Sales (CRM / SFA)" were added. Add the users to its role group." is shown.  
Then add the users to the role group "Sales" on the [role group](/role_group) page.

Note: the "Who" column of Feature Management says "Set by the role groups it adds (the role group page)". Who may use it is set by the role group "Sales" (the permissions of the tables), not on this page.  
Note: the "Menu" column says "The menu it adds can be moved or removed on the menu page."

## What it adds

### Tables
| Table | Table name | Main columns |
| --- | --- | --- |
| Customers | `sales_customer` | Customer, type (prospect, customer, former customer), address, phone, email, website, owner |
| Customer contacts | `sales_customer_contact` | Name, department, title, phone, email (lines of a customer) |
| Deals | `sales_deal` | Deal, customer, stage (lead, proposal, quote, won, lost), expected amount, expected close date, probability, owner |
| Quotes | `sales_quote` | Subject, customer, deal, quote date, valid until, total |
| Quote lines | `sales_quote_detail` | Item, quantity, unit, unit price, amount (lines of a quote) |
| Contracts | `sales_contract` | Contract, customer, deal, contract date, start date, end date, auto renewal, amount, contract document |
| Activities | `sales_activity` | Type (visit, call, mail, next step), subject, date and time, customer, deal, owner (the login user by default), notes |

The tables "Items", "Orders", "Order lines", "Delivery notes", "Delivery note lines", "Invoices", "Invoice lines", "Receipts", "Invoice schedules" and "Invoice schedule lines" are added too.

### Views
- **Kanban by stage** (deals): a [kanban view](/view_kanban) of the deals by stage, with the sum of the expected amounts of each stage. Moving a card changes its stage.
- The views used by the dashboard (its 5 boxes, below)

### Sales dashboard
"Sales dashboard" is added as the first item of the menu "Sales & customers". It shows:

- Expected orders by month (a bar chart)
- Open deals by owner: the number of deals and the expected amounts
- Activities this month
- Quotes expiring soon (14 days)
- Contracts ending soon (30 days)

### Menu
The menu "Sales & customers" is added, with the sales dashboard (first), customers, deals, quotes, contracts and activities. It can be moved or removed on the [menu](/menu) page.  
Note: the internal name of the dashboard is `exment_sales_dashboard`, so it is made apart from a dashboard named `sales_dashboard` that the site made itself.  
Note: if the site pointed the menu item "Sales dashboard" to another dashboard, installing again points it back to the sales dashboard (a link changed to something that is not a dashboard stays).

### Notice
"Contract ending soon (30 days before)": at 9:00, 30 days before the end date of a contract, the user who made the contract and the users who may see it get a notice in Exment. The days and more can be changed on the [notify](/notify) page.

### Role group "Sales"
A role group that may see, make and edit all the data of the tables above. Add the users to it.

## Notes
- **If it fails partway**: what was made stays. The message "\"Sales (CRM / SFA)\" could not be added. Turn it on and save again; the log has the details." is shown, and the row is off again. Turning it on and saving again makes only what is missing (also the missing parts of a view or the dashboard made partway). If it fails on the initial setting screen, the initial setting still finishes; turn it on later in Feature Management.
- **If it stopped partway while on** (a timeout, for example): while a table or the dashboard is missing, the row in Feature Management says "Part of what it adds (a table or the dashboard) is missing. Saving adds what is missing." Saving then adds what is missing. If that fails, the row stays on; the next save tries again.
- **Turning it on any number of times** never makes the same thing twice. What the site changed (the names of the tables and views, the labels, the days of the notice, the role group, the menu) stays as it is.
- **What you deleted is not made again by saving**: after a complete install, tables, views, dashboards and menus that the site deleted on purpose are not made again when Feature Management is saved. Turning the row off (save) and then "Use" again (save) makes the missing ones again, including what you deleted.
- **Turning it off deletes nothing and hides nothing**: the tables, data, views, dashboard, menu, notice and role group stay, and the menu is still shown. To stop using it, remove it from the [menu](/menu) or remove the users from the role group.
- **If the site has tables with the same names**: if the site already has its own tables with the same names as the sales tables (`sales_customer`, `sales_deal` and the others starting with `sales_`), no new table is made; the missing columns are added to those tables. Their columns and data stay as they are.
- **Sites that installed the old sales template**: on a site that installed the old [template](/template) "Sales pack", only what is missing is added, as above. The stage column of the deals keeps its old name (「状態」 in Japanese; on a new installation it is 「段階」). To change it, use the [custom column](/column) page.

## Enter the lines of an invoice schedule
The page of "Invoice schedules" does not show a place for the lines. Enter them as follows.

Note: to make invoices from the schedules, also set "Invoice schedules" to "Use" in [Feature Management](/feature). It is off at first.

1. Open "Sales & customers" > "Invoice schedules" in the menu, and press "New". Enter "Schedule name", "Customer" and "Start date", check "Invoice day" and "Every how many months", and save.
2. In the list, open the details of that schedule. Press "Search Relation Data" at the top right.
3. Press the blue "+" to the right of "Invoice schedule lines".
4. In "Invoice schedules" at the top, choose the name of the schedule made in step 1.
5. Enter "Item name", "Quantity" and "Unit price". "Amount" is filled in automatically. Check "Tax rate" and press "Save".
6. For more than one line, repeat steps 3 to 5.

**Enter the lines right after you save the schedule.** Without lines, an invoice with a total of 0 is made as a draft on the day the invoice is made, and it uses up an invoice number (it is not sent automatically). The invoice is made as many days before the invoice date as "Made how many days before" says (0: on the invoice date). Look at the lines before that day.

People in the role group "Sales" can do all of these steps. On a site where you set the permissions yourself, the permission to edit "Invoice schedules" and "Invoice schedule lines" and to view "Customers" is needed. "Search Relation Data" is not shown to a person without permission for the lines. If the person who made the schedule may not create invoices, no invoice is made, and that person gets a notice.

The lines you entered are shown on the "Search Relation Data" page of step 2. The field of step 4 is empty when the page opens: a clear "Schedule name" helps you choose the right one.

## Lock it on the server
With `sales` in `EXMENT_FEATURES_LOCKED` of the server's `.env`, this feature stays off and is not shown on the initial setting screen either. See [Lock features on the server](/feature?id=lock-features-on-the-server).

## Totals and numbers: what to watch
This concerns the versions up to v7.3.23. Until the corrected version is released, please do the following.

- **Quotations, orders, delivery notes and invoices that have only a total typed by hand, and no lines (or only lines with empty or 0 amounts) (since v7.3.0):** the next save makes the total 0 (also when only the note is changed). Put in one line first: any item name (for example "Set"), quantity 1, the former subtotal (without tax) as the unit price, and the former tax rate. Then check the total (it may differ by 1 yen). Use the total as the unit price with the tax rate "0% (exempt)" only when no tax applies (otherwise the tax on the paper is 0, and the invoice is wrong).
- **Documents that have lines and whose total was changed by hand (since v7.3.0):** the next save sets the total back to the one calculated from the lines. The total on the printed paper and in the mail is the calculated one even before that save. Enter a discount or the like as a line.
- **Sites that come from 7.2 or older and use the quotations of the sales template:** when the total typed by hand differs from the total of the lines, the next save replaces it with the one calculated from the lines (with tax when the lines have a tax rate; an empty tax rate counts as 0%). The update alone changes nothing. If you want to keep an amount, write it down before you save the quotation.
- **To see the total it had before:** open the document and press an earlier date and time in "Update History" at the bottom. This can sometimes show it. Correct the lines so that they give that amount. Do not use "Restore This Revision" (everything changed after it is undone, too).
- **Quotations, orders, delivery notes and invoices restored from the trash:** when the lines have amounts, the total becomes 0. Open the document and save it once: the total is calculated again from the lines (a total retyped by hand does not come back). When there are no lines, the total is still there, but the next save makes it 0: put in one line before you save. When the amounts of all lines are empty or 0, the total becomes 0 and does not come back by saving.
- **Documents that get their number automatically, such as quotations and invoices:** when several people save them at the same time, one may be left without a number (mostly at the beginning of a month). Look in the list for documents without a number (for invoices: open "Filter", tick "Empty" of "Invoice No." and press "Search"). Open such a document and save it: it gets the next number of the month of its date (the order of the numbers then differs from the order in which the documents were made).
- **Sites whose unit price column in the lines takes decimals:** the unit price is rounded to whole yen before it is multiplied by the quantity, so the amount may be wrong (for example, 10.5 yen × 100 becomes 1,100 yen). Please check the amounts of the lines (also in the invoices made by "Invoice schedules"). This does not happen on sites whose unit prices are whole numbers only (the setting at first). We plan to correct this in a later version.

## Check invoices with "Tax included"
From v7.3.0 to v7.3.21, when "Tax" of an invoice was "Tax included", the tax was added a second time in the amounts on the printed paper and in the mail (the total on the screen is right). **This is corrected in v7.3.22. After the update you can use "Tax included" as it is.** Please check the amounts of the invoices with "Tax included" you have already sent, as described below (also those made by "Invoice schedules", which make the invoices of every month). When a document layout says tax excluded (`exclusive`) by hand, that setting is still used after the update.

Examples: 11,000 on the screen and 12,100 on the paper (10%), 10,800 and 11,664 (8%), 16,000 and 17,100 (lines with 10% and 0%).

### Make the invoices with "Tax excluded"
This is for versions up to v7.3.21, while you cannot update yet. From v7.3.22 on it is not needed.

- Change "Tax" to "Tax excluded" and **correct the unit prices to the prices without tax, too** (example: unit price 11,000 → 10,000). If you only change it to "Tax excluded", the total on the screen becomes too large as well.
- Leave the unit prices of lines with "0% (exempt)" as they are.
- With some amounts, "Tax excluded" is off by 1 yen, and the same total cannot be made (for example 1,000 yen with 10% tax included). In this case wait until the corrected version is installed, or make the invoice in another way.

### Find the invoices with "Tax included"
The "Filter" of the list cannot be used for this. (The amount of tax is also called "Tax". Look for the column whose values are "Tax included" and "Tax excluded".)

- **When there are few:** show the column in a view (you need the right to make views).
    1. In the list of invoices, open "View : List" at the top right → "Open Setting" → "Duplicate current view".
    2. Enter a name in "View display name". In "Select view columns", press "New", choose "Tax" and press "Save".
    3. The list then shows "Tax included" or "Tax excluded" for each invoice.
- **When there are many:** "Import/Export" → "Export(All System/Custom Columns)" → "All". In the file, look for the value `inclusive` in the column `value.price_mode` ("Tax" in the second line). For CSV, open the file `sales_invoice.csv` in the zip.

### See whether the amount was wrong
- Open an invoice with "Tax included", and compare "Total (tax incl.)" on the screen with the total in the PDF you sent (among the attachments of the invoice). If they differ, the amount you sent was wrong.
- Do not compare with a new preview or print, but with the PDF you sent.
- An invoice changed after it was issued also differs. Look in "Update History" for the total at the time it was issued.
- Invoices that have only lines with "0% (exempt)", and documents whose document layout is set to tax included, show the right amounts (the screen and the PDF are the same).

If the amount you sent was wrong, please tell the receiver the right amount. Correcting the invoice does not change the PDF you sent. Correct the invoice as described above, issue it again with "Documents" → "Issue and keep as an attachment", and send the new PDF ([Change an issued document](/sales_documents_flow)). The links to receive the document that you made before keep showing the old amount, also after you correct the invoice or issue it again. Stop them with "Stop the link" on the page "Send by mail", and send a new link. From v7.3.22 on, leave the invoice on "Tax included" and issue it again without changing it to "Tax excluded".

## Related
- [Feature Management](/feature)
- [Role group](/role_group)
- [Kanban view](/view_kanban)
- [Dashboard](/dashboard)
- [Menu](/menu)
- [Notify](/notify)
