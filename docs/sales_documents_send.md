# Send documents by mail
Send issued quotes, invoices, delivery notes, receipts and other documents to your customers by mail. The mail does not carry the PDF: it carries a **link to receive the document**. The receiver opens the link, sees the document and downloads its PDF, with no sign-in. When it was opened and downloaded is recorded in Exment.  
This page is for people who send documents, and for system administrators who turn the feature on.

Note: This feature is available in Exment v7.3.3 or later.  
Note: It is off at first. A system administrator turns on both "Document layouts" and "Send documents by mail" in "Settings: System" ("Admin Setting" on sites used since older versions) → "[Feature Management](/feature)".  
Note: Only documents **issued** from the "Documents" button can be sent. A document only previewed cannot.

## The flow
1. On the data page (an invoice, for example), press "Documents" > "Issue and keep as an attachment" to issue the document.
2. Press "Send by mail" in the same "Documents" button.
3. Enter the mail address and the rest, and press [Send].
4. The receiver gets the mail, opens the receiving page from its button and downloads the PDF.
5. Check the state of what you sent (opened, downloaded...) on the "Send by mail" page.

## Send
1. Open the data page of the document.
2. Press the "Documents" button at the top right and choose "Send by mail".  
   "Send by mail" shows only when at least one document of the record has been issued, and only to people who may change the record.
3. The page "Send documents by mail" lists the documents issued from the record, in the order they were issued. In the box of the document to send, enter:

| Field | What to enter |
|---|---|
| Mail address to send to | Required. One address |
| Name of the receiver | The name in the mail. Empty: the addressee of the document |
| CC | Other addresses, separated by commas, up to 10 |
| Subject | Empty: "You have received an invoice from &lt;company&gt;." |
| Days the link can be used | 30 at first; 1 to 365. The link works until the end of the last day |

4. Press [Send]. "Sent to (address)." shows.

![the "Documents" button of a data page opened, with "Issue and keep as an attachment" and "Send by mail"](ja/img/sales_documents/01_document_buttons.png)
![the "Send documents by mail" page (the box of an issued document, the fields, and the table of sendings below)](ja/img/sales_documents/02_send_by_mail.png)

- Only people who may change the record can send (the same people who can issue).
- One [Send] mails one receiver and the CC. To send to someone else, send again. Each sending has its own link.

## The mail the receiver gets
The sender name of the mail is the issuer of the document (your company name). The mail has:

- "You have received (invoice) from (company)."
- A button "Open the (invoice)" (in a text mail, the words and the URL)
- A summary: To, From and the main fields of the document (the total...)
- The last day the link can be used

You can change the mail in the [mail template](/mail) "Sending a document". The template is made the first time a document is sent. Its variables:

| Variable | Value |
|---|---|
| `${document_to}` | Name of the receiver |
| `${document_from}` | Name of the issuer |
| `${document_title}` | Name of the document (Invoice...) |
| `${document_button}` | The "Open the (document)" button |
| `${document_url}` | URL of the receiving link |
| `${document_summary}` | Summary of the document (a table) |
| `${document_expires}` | Last day the link can be used |

- Whether the mail is HTML or text follows the mail format in [System Setting](/system_setting).
- The link works as a key, so the body of the mail is not kept in the mail send log.

![the mail the receiver gets ("You have received an invoice from...", the "Open the invoice" button, the summary table)](ja/img/sales_documents/03_mail_log.png)

## The receiving page (what the receiver sees)
When the receiver presses the button in the mail, the receiving page opens. Its URL looks like `https://<Exment URL>/receive/<key>`. No sign-in is needed.

- At the top: "You have received (invoice) from (company)" and the summary (To, From, the main fields of the document).
- The button "Download the (invoice)" downloads the PDF.
- "This link can be used until (date)." shows.
- Below, the document (A4) is shown as it is.

![the receiving page (summary table, download button, the date, the A4 document below)](ja/img/sales_documents/04_receive_page.png)

Note: in the screenshot the frame of the A4 document at the bottom is white (the tool that took it does not draw a PDF inside a page). The real page shows the document.

A link that has expired or was stopped shows "This link cannot be used" and "The link has expired or was stopped. Please ask the sender." Nothing of the document is shown.

### The page and the PDF stay as issued
- The summary in the mail and on the page has **the values of when the document was issued**. Changing the record afterwards does not change them, so they always agree with the PDF.
- The PDF given is the very PDF that was issued; it is not made again. If the issued PDF file is gone or changed, the receiving page does not open.
- To change the record and send it again, see [Change an issued document](/sales_documents_flow?id=change-an-issued-document).

## Sendings and their state
The table under each document on the "Send documents by mail" page lists its sendings, the newest first.

| Column | Shows |
|---|---|
| Mail address to send to | The CC addresses too, when there are any |
| Sent at | |
| State | Sent, Opened, Downloaded, Expired, Stopped |
| Opened | When it was first opened, and how many times |
| Downloaded | When it was first downloaded, and how many times |

- "Opened" is counted when the receiving page is shown in the receiver's browser. A mail virus scanner that reads the link first is not counted.
- Each opening and download is recorded with its time and where it came from (IP address and browser). The IP address is kept as the setting "IP address in the logs" of [Log Management](/log_management#personal-data-in-the-logs) says.
- Only people who may change the record can open this page, since it shows the receivers' addresses and when they opened.
- The "Status" column of the record (Sent...) does not change by itself when you send. Change it by hand if needed.

## Stop a link
Stop a link sent by mistake, or replaced by a new sending.

1. On the "Send documents by mail" page, press [Stop the link] on its row.
2. Press OK on "Stop this link? The receiver can no longer open it."

A stopped link cannot be turned back on. To send again, make a new sending.

## Send from the documents plugin (ExmentSales)
Everything above is in Exment itself. With the official plugin "Exment Plugin Sales" (ExmentSales, being prepared for release) you can also:

- **Send from the editor**: "Send by mail" at the top of the editor opens the "Send documents by mail" page above.
- **Send many from the list**: check the documents in the list and press "Send the chosen by mail".
  - They go to the customer's "Billing email", or else to the customer's "Email".
  - A document issued before is sent as its latest issue. A document not issued yet is issued first.
  - The documents that could not be sent (no mail address, no permission...) are listed by number.
  - CC, subject and days cannot be entered: the subject is the default one and the link lasts 30 days.
  - Up to 100 can be chosen at once.
- **The state in the list**: the list can be narrowed to Draft, Issued, Sent, Opened and Paid. A document whose last sending was opened or downloaded is "Opened".

![the list of documents in ExmentSales (the state buttons, the checkboxes, "Send the chosen by mail")](ja/img/sales_documents/05_sales_list.png)

## Settings for administrators
- **Sending mail**: make sure Exment can send mail ([Mail send setting](/mailsend_setting)).
- **Document layouts and issuer**: to issue documents, a document layout must be active and the issuer (company name and so on) registered. See [Document layouts](/document_layout) and [Issuers](/document_issuer).
- **URL of the receiving page**: the receiving page is at `/receive/`, outside the admin pages (`/admin`). Receivers open it from the internet, so do not block this URL in the web server, reverse proxy or WAF. Exment's IP address restriction of the screens does not apply to this page.
- The `receive` part can be changed with `EXMENT_DOCUMENT_RECEIVE_PATH` in `.env`.
- The receiving page is returned so that search engines do not list it.
- During [maintenance mode](/maintenance), the maintenance page shows instead of the receiving page, as for public forms and share links.

## Rules and limits
| Item | Rule |
|---|---|
| CC | Up to 10 a sending |
| Days the link can be used | 30 at first, 1 to 365 |
| Sending | Up to 30 times a minute per user |
| Receiving page | Up to 60 times a minute from the same place |
| Who can send | People who may change the record |

## Common problems
| Problem | What to check |
|---|---|
| "Send by mail" is not in the "Documents" button | Both "Document layouts" and "Send documents by mail" are on. A document of the record has been issued. You may change the record |
| "No document has been issued yet." shows | Issue one first with "Documents" > "Issue and keep as an attachment" |
| "This document was issued before documents could be sent. Issue it again, then send it." shows | It was issued before v7.3.3. Issue it again and send the new one |
| "The file of the issued document is not there." shows | The issued PDF (attachment) is gone. Issue it again |
| "At most 10 addresses in CC." shows | Use 10 CC addresses or fewer |
| "The mail address "…" is not valid." shows | Fix the address or the CC |
| The receiver says "This link cannot be used" | The link expired or was stopped. Send it again |
| The mail does not arrive | Check the [Mail send setting](/mailsend_setting) and the mail send log. Ask the receiver to look in the spam folder |
| It does not become "Opened" | The receiver has not opened the receiving page, or the page did not finish loading in the browser |

## Related
- [Copy, put together and make documents every month](/sales_documents_flow)
- [Sales (CRM / SFA)](/feature_sales)
- [Feature Management](/feature)
- [Mail template](/mail)
- [Mail send setting](/mailsend_setting)
