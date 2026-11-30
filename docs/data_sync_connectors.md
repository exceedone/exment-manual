# Data sync connectors (Misoca, freee)
Official plugins that connect the [data sync](/data_sync) with **Misoca** (an invoicing service) and **freee accounting** (an accounting service). They import contacts, items and documents of the service into the sales tables (customers, items, quotes, invoices, and so on). They can also send Exment records to the service.  
This page is for system administrators who set up the connectors.

Note: The Misoca connector (Exment Plugin Misoca) is available in Exment v7.3.2 or later. <!-- Check: the plugin README says both "Exment 7.3.2 or later" and "with 7.3.1 or later it can also send". Is 7.3.2 right? -->  
Note: The freee accounting connector (Exment Plugin freee) is available in Exment v7.3.1 or later. <!-- Check: freee uses the invoice table (sales_invoice). Align with the version in which the sales pack has the invoice and item tables (Misoca says 7.3.2)? -->  
Note: Before using either, turn on "Data sync" and "[Sales (CRM / SFA)](/feature_sales)" in "[Feature Management](/feature)". <!-- Check: /feature_sales is another page not published yet. Publish in the right order -->  
Note: Only system administrators can use them.

## Install
The connectors are [plugins](/plugin). When the plugin is installed and enabled, the data sync page shows a button to make a connection ([+ Misoca], [+ freee 会計]). <!-- Check: how to install (bundled with Exment, from the marketplace, or by uploading a zip). Add them to the list of official plugins (/plugin_official)? -->

Each plugin has its own page (`/plugins/exment_misoca` for Misoca, `/plugins/exment_freee` for freee accounting). The page shows how to start, the callback URL, and a button that makes the mappings in one go.

## Common to both
- Connecting, importing, dry runs, the schedule, records, waiting for review and sending all use the [data sync](/data_sync).
- The mappings made by the button on the plugin page do not run on the schedule ("Sync on the schedule" is off, the interval is one day). Looking for deleted items is off too.
- In these mappings the connector writes the records itself. The mapping page does not show "Field mapping".
- Import in this order: **contacts → items → documents**. A document is skipped while its contact has not been imported.
- Send **the contact first** too. A document whose contact is not in the service yet cannot be sent.
- When a customer with the same name (or registration number) as a contact of the service is already in Exment, they are not merged by themselves. The contact is shown in "Waiting for review" on the mapping page. If you choose that customer, its current values are kept and only the empty ones are filled from the service.
- The secrets of the service (application ID, secret, tokens) are kept encrypted by the data sync. They are never shown on a page or written to a log.
- The service is called 30 times a minute at most.

## Misoca
### What goes where
| Misoca | Exment | Import | Send |
|---|---|---|---|
| Contacts | Customers | Yes (waits for review when a customer of the same name is there) | Yes (create only) |
| Items | Items | Yes | Yes (create only) |
| Estimates | Quotes + quote lines | Yes | Yes (create only) |
| Invoices (except the ones in the trash) | Invoices + invoice lines | Yes | Yes (create only; the "submitted" and "paid" states are matched) |
| Delivery slips | Delivery slips + delivery lines | Yes | Yes (create only) |
| Receipts | — | No (Misoca has no API for them) | No |

### Rules of the import
- Numbers, dates, subjects and notes are kept as in Misoca. The number is saved with the record, so Exment does not give a number.
- The tax rate comes from the tax type of Misoca (10 %, reduced 8 %, 8 %, 5 %, exempt). An unknown tax type leaves the rate of that line empty, and this is written in the run.
- The amount of each line and the subtotal, tax and total of a document are computed by Exment when it is saved. If the total differs from Misoca's, this is written in the run (the import goes on). Check how fractions are rounded.
- The PDF of Misoca is kept as an attachment of the document, "Misoca_<number>.pdf". The same PDF is not kept twice.
- The state of an invoice comes from "submitted" and "paid" in Misoca. If the current state in Exment means the same, it is kept.

### How to start
1. Register an application on Misoca. The callback URL is (also shown on the plugin page):

   `https://<Exment URL>/admin/sync/oauth/callback/misoca`

2. In "Data sync" of Exment, press [+ Misoca], enter a name, the **application ID** and the **secret**, check "On", and press [Save].
3. Open [Edit] of the connection, choose the scope, and press [Connect]. Allow it on Misoca.
   - **Read only (import)**: to import only
   - **Read and write (export too)**: to send from Exment to Misoca
4. On the plugin page, press [Make the import mappings]. Five mappings are made: contacts, items, estimates, invoices and delivery slips.
5. On the data sync page, run [Dry run] first, in this order: contacts, items, estimates, invoices, delivery slips. Check the numbers and the errors, then press [Sync now].
6. To keep importing, check "Sync on the schedule" on the mappings.

<!-- Screenshot: the Misoca plugin page (how to start, callback URL, [Make the import mappings]) -->

### Send to Misoca
- The connection must be connected with "Read and write (export too)". With "Read only", the [Send] button is not shown.
- The Misoca API **only creates**. A record sent once, or imported from Misoca, is not sent again (a note says it was sent to Misoca before). Make changes in Misoca.
- For an invoice, though, the "submitted" and "paid" states of Misoca can be set or removed to match the state in Exment. "State" on the trial page shows what is done (for example "mark as paid").
- A document needs an issue date to be sent. A contact or an item needs a name.
- A line whose tax rate is not one of Misoca's types is made with the default type of Misoca (the trial page shows a note).

### Things to know
- When Misoca says there are too many calls, the connector waits as long as Misoca says. When run from a page it does not wait long, and says that Misoca is busy. Wait a little and try again.
- The tokens are renewed automatically. If they cannot be renewed, "The connection to Misoca has ended." is shown. Press [Connect again] on the connection page.
- "Contacts to check" on the plugin page is for older Exment. From v7.3.1, use "Waiting for review" on the mapping page.
- If you connected from the plugin page on an older Exment, connect again with [Connect again] on the connection page after upgrading to v7.3.1 or later. Change the callback URL to the one above, too.

<!-- Check: the plugin README says it has not been checked against the real Misoca yet (names of the contact fields, meaning of the document states, rounding). Will that be done before publishing? -->

## freee accounting
### What goes where
| freee accounting | Exment | Import | Send |
|---|---|---|---|
| Partners | Customers | Yes (waits for review when a customer of the same name is there) | Yes (create, update) |
| Items | Items | Yes (freee keeps names only. An item of the same name is linked to it) | Yes (create, update) |
| Deals (income) | Invoices | Only the payment state of deals sent from Exment | Yes (an invoice is sent as a deal of sales. It can be updated while it has no payment) |

- The only changes made in freee are creating and updating partners, items and deals. No payment is registered and nothing is deleted.
- When importing, a record already linked in Exment keeps its current values; only the empty ones are filled.
- Items deleted in freee are not deleted in Exment.

### Rules for sending an invoice
- The account item "売上高" (sales) is used. If the company does not have it, the invoice cannot be sent.
- The tax code comes from the company's taxes (taxable sales at 10 % and the reduced 8 %). If none fits, the invoice cannot be sent.
- Each line is sent with its amount including tax. If rounding makes the total differ, the largest line is adjusted (the total stays as in Exment). The trial page shows a note.
- The trial page shows the reference number, the date, the number of lines and the total (with tax).
- A deal with a payment in freee (even part of it) is not changed from Exment. Make changes in freee.
- An invoice without an invoice date, or without a line with an amount, cannot be sent.

### Importing the payment state
When the deals mapping imports, the state of the invoices sent from Exment follows the payments in freee.
- Settled in freee → the invoice becomes paid (`paid`).
- Partly paid → partially paid (`partially_paid`). <!-- Check: the names of the states shown on the screen (the display names of "status" of the invoice table of the sales pack) -->
- Deals not sent from Exment are not imported (a note is written in the run).

### How to start
1. Make an app on the developer screen of the freee app store, with the "read and write" permission. The callback URL is (also shown on the plugin page):

   `https://<Exment URL>/admin/sync/oauth/callback/freee`

2. In "Data sync" of Exment, press [+ freee 会計], enter a name, the **Client ID** and the **Client Secret**, check "On", and press [Save]. You can leave "Company id" empty.
3. Open [Edit] of the connection and press [Connect]. Choose the company on freee and allow it. The company ID is set by itself.
4. On the plugin page, press [Make the mappings]. Three mappings are made: partners, items and deals (sales).
5. To import, first check the numbers with [Dry run], then press [Sync now].
6. To send, use [Send] on the details page of a customer, an item or an invoice (send the customer first).

<!-- Screenshot: the freee accounting plugin page (how to connect, callback URL, [Make the mappings]) -->

### Things to know
- Do not change the company ID after connecting. If records are linked with the previous company, a message says the company ID has changed since you connected, and it cannot be used. Set it back, or make another connection.
- freee limits the calls a day by the plan.
- The tokens are renewed automatically. If the connection was lost, a message says so. Press [Connect] again on the connection page.

## Common problems
| Problem | What to check |
|---|---|
| [+ Misoca] or [+ freee 会計] is not shown | Is the plugin installed and enabled? Is "Data sync" turned on? |
| The plugin page says the sales pack (the document tables) is missing | Is "Sales (CRM / SFA)" turned on in "Feature Management"? |
| A message asks you to enter the ID and the secret first | Did you enter and save the application ID (Client ID) and the secret (Client Secret) on the connection page? |
| "The service did not allow it" when connecting | Is the callback URL registered in the app of the service the same as the URL above? |
| Documents are skipped | Did you import the contacts first? Is the contact still waiting for review? |
| [Send] is not shown for Misoca | Did you connect with "Read and write (export too)"? |
| A message asks you to send the contact first | Send the customer of the document to the service first, or import it from the service |
| Misoca shows "Not sent" | It was sent to Misoca before. Make changes in Misoca |
| freee says it is not sent because there is a payment | Make changes in freee |

## Related
- [Data sync](/data_sync)
- [Feature Management](/feature)
- [Plugin](/plugin)
- [Official plugins](/plugin_official)
- [Scheduled Jobs](/scheduled_jobs)
