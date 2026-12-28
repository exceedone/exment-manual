# Support Desk (official plugin)
"Support Desk" is an **official plugin** of Exment for IT support and help desks. Requests from customers (mail, a request form, phone) and problems found by monitoring or error logs are managed as "tickets", and **their progress is shared with the customer without login**. It is free.  
This page is for the system administrators who install and set up Support Desk, and for the agents who answer tickets every day.

- Source code and docs: [exceedone/exment-plugins (support-desk)](https://github.com/exceedone/exment-plugins/tree/main/support-desk)
- License: GPL-3.0 (the same as Exment)
- Name in the plugin list: Exment Plugin Support Desk (Support Desk). The internal name is `ExmentSupportDesk` and the URL is `/plugins/exment_support_desk`.

![The agent's boxes](ja/img/plugin_support_desk/sd_desk.png)

## What it does
| Area | What it does |
| --- | --- |
| Agent screen | A dedicated **box screen** (the kinds of boxes with counts, the ticket list, and the conversation and fields: 3 columns). Switching tickets does not reload the page. Keyboard shortcuts (`J`/`K` up and down, `R` reply, `N` internal note, `Ctrl+Enter` send, `A` assign to me, `E` resolve, `?` list), drafts saved automatically, dark mode, phone layout |
| Intake | **Mail** (received by IMAP every 5 minutes; ISO-2022-JP, Shift_JIS and attachments are supported), a **request form** (no login; FAQ is shown first), **phone and visits** (entered by agents), **monitoring and error logs** (API; the same error becomes one ticket with a count), **IT asset dates** (a ticket is made automatically when the end of maintenance, a license, a domain or a certificate comes near) |
| Conversation | A reply to the customer reaches them by mail, and when the customer replies to that mail, it is added to the same ticket. Quoted text is removed automatically. **Internal notes** are not shown to the customer. **Templates** and **knowledge suggestions** are shown beside the reply box |
| No double work | When another agent is writing a reply to the same ticket, the screen shows it |
| Sharing with customers | **Links without login** (only that one ticket can be seen; expiry and revoking; a record of views). For important tickets, a **verification code** (6 digits by mail). Customers who log in can use the **customer portal** (a company's administrator can see all the company's tickets) |
| SLA | Set the targets for the first reply and for resolution per customer and per priority. **It is counted with business hours and holidays**, and **the clock stops while waiting for the customer's reply**. Agents are told when a due time is near or past |
| Automation | Assigns automatically to the agent of each kind, or to the agent with the fewest open tickets. A reminder while waiting for a reply → resolved automatically → closed automatically. When a ticket is resolved, the customer is asked for a rating (5 levels) |
| Knowledge (FAQ) | Published articles are shown on the FAQ page for customers and on the request form. You can make a draft article from a ticket with one click |
| IT assets | Register the customer's PCs, servers, licenses and more, and link them to tickets |
| Reports | Intake, resolution, SLA rate, time to first reply, satisfaction and more. **Work time per customer compared with the contract hours** (for monthly reports), CSV |
| Search | Partial match on subject, body, conversation, mail and number. A space means AND; for tags you can choose AND or OR |
| Customizing | Every table is an Exment table, so fields, screens, lists, workflows and the API can be changed on Exment's screens. A ticket board (kanban) is also included |

## Companies and teams it fits
- In-house IT departments, and companies that look after the IT of their customers (MSPs, maintenance companies), that want to take questions, requests and failures at one desk.
- Teams where requests by mail get lost, nobody knows who answered, or it is hard to tell customers the progress.
- Teams that want to see the alerts of monitoring (Zabbix, Mackerel and others) and the customers' IT assets (PCs, servers, licenses) together with the tickets.

## Flow of the work
<svg class="flow" viewBox="0 0 760 356" role="img" aria-label="The flow of work in Support Desk">
<title>Asks by mail, therequest form or phone → Monitoring alertscome in too → Makes aticket → Sets the type, customer,SLA and assignee → Replies, writesinternal notes → Waits for thecustomer → Resolves it → Sees progress by thelink or the portal → Answers thesatisfaction → Closedautomatically later</title>
<defs><marker id="sd0" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">Customer</text>
<rect class="box main" x="160" y="22" width="280" height="50" rx="8"/>
<text x="300" y="38" style="font-size:13px">Asks by mail, the</text>
<text x="300" y="56" style="font-size:13px">request form or phone</text>
<rect class="box" x="470" y="22" width="280" height="50" rx="8"/>
<text x="610" y="38" style="font-size:13px">Monitoring alerts</text>
<text x="610" y="56" style="font-size:13px">come in too</text>
<path class="line" marker-end="url(#sd0)" d="M440 47H468"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="116">Support Desk</text>
<text class="left" x="18" y="134">(automatic)</text>
<rect class="box" x="160" y="100" width="280" height="50" rx="8"/>
<text x="300" y="116" style="font-size:13px">Makes a</text>
<text x="300" y="134" style="font-size:13px">ticket</text>
<rect class="box" x="470" y="100" width="280" height="50" rx="8"/>
<text x="610" y="116" style="font-size:13px">Sets the type, customer,</text>
<text x="610" y="134" style="font-size:13px">SLA and assignee</text>
<path class="line" marker-end="url(#sd0)" d="M440 125H468"/>
<rect class="box group" x="6" y="170" width="748" height="66" rx="10"/>
<text class="left" x="18" y="203">Agent</text>
<rect class="box" x="160" y="178" width="177" height="50" rx="8"/>
<text x="248" y="194" style="font-size:13px">Replies, writes</text>
<text x="248" y="212" style="font-size:13px">internal notes</text>
<rect class="box" x="367" y="178" width="177" height="50" rx="8"/>
<text x="455" y="194" style="font-size:13px">Waits for the</text>
<text x="455" y="212" style="font-size:13px">customer</text>
<path class="line" marker-end="url(#sd0)" d="M337 203H365"/>
<rect class="box" x="573" y="178" width="177" height="50" rx="8"/>
<text x="662" y="203">Resolves it</text>
<path class="line" marker-end="url(#sd0)" d="M543 203H571"/>
<rect class="box group" x="6" y="248" width="748" height="66" rx="10"/>
<text class="left" x="18" y="281">Customer</text>
<rect class="box" x="160" y="256" width="177" height="50" rx="8"/>
<text x="248" y="272" style="font-size:13px">Sees progress by the</text>
<text x="248" y="290" style="font-size:13px">link or the portal</text>
<rect class="box" x="367" y="256" width="177" height="50" rx="8"/>
<text x="455" y="272" style="font-size:13px">Answers the</text>
<text x="455" y="290" style="font-size:13px">satisfaction</text>
<path class="line" marker-end="url(#sd0)" d="M337 281H365"/>
<rect class="box" x="573" y="256" width="177" height="50" rx="8"/>
<text x="662" y="272" style="font-size:13px">Closed</text>
<text x="662" y="290" style="font-size:13px">automatically later</text>
<path class="line" marker-end="url(#sd0)" d="M543 281H571"/>
<path class="line" marker-end="url(#sd0)" d="M610 72V86H300V98"/>
<path class="line" marker-end="url(#sd0)" d="M610 150V164H248V176"/>
<path class="line" marker-end="url(#sd0)" d="M662 228V242H248V254"/>
<text class="sub" x="380" y="342">Admin: sees intake, resolution, SLA rate and work time per customer in the reports</text>
</svg>

## Find by what you want to do
| What you want to do | Where to look |
| --- | --- |
| Put it in for the first time | [Install](/plugin_support_desk?id=Install) |
| Turn mail requests into tickets | [Mail intake](/plugin_support_desk?id=Mail-intake) |
| Reply to a ticket, write internal notes | [Boxes](/plugin_support_desk?id=Boxes), [Replies and internal notes](/plugin_support_desk?id=Replies-and-internal-notes) |
| Set due times for the reply and the fix (SLA) | [Due times (SLA)](/plugin_support_desk?id=Due-times-(SLA)) |
| Let customers see the progress | [The customer side](/plugin_support_desk?id=The-customer-side) |
| Show answers on the FAQ page | [Templates and knowledge](/plugin_support_desk?id=Templates-and-knowledge) |
| Turn monitoring alerts into tickets | [Tickets from monitoring and error logs](/plugin_support_desk?id=Tickets-from-monitoring-and-error-logs) |
| Bring in IT assets from monitoring tools | [Importing IT assets from monitoring tools (data sync)](/plugin_support_desk?id=Importing-IT-assets-from-monitoring-tools-(data-sync)) |
| Something does not work | [Common problems](/plugin_support_desk?id=Common-problems) |


## Requirements
- Exment 7.2 or later (PHP 8.2 or later; Support Desk 1.3.5 or later). No extra PHP extension is needed.
- To receive mail, a mailbox for requests (IMAP) is needed. Sending uses Exment's [Email sending settings](/mailsend_setting).
- The automatic jobs (receiving mail, SLA, waiting for replies, closing, asset dates) run every 5 minutes. Set up the [task schedule](/additional_task_schedule).
- The screens are in Japanese, English, German, Spanish, Korean, Vietnamese and Simplified Chinese, following the Exment language of each user (English from 1.2.0, the others from 1.3.0).

## Install
1. Install the plugin. On Exment v7.2.1 or later, install it from "Feature Management"; on older versions, upload the zip. See [Official plugins and packs](/plugin_official).
2. On Exment v7.2.1 or later, turn on "Support Desk: agent desk" in "Settings: System" ("Admin Setting" on sites used since older versions) → "[Feature Management](/feature)" (while it is off, the setup screen does not open either). You can choose the role groups that may use the agent screen. To use the customer portal (`/support`), mail intake and tickets from monitoring, also turn on "Support Desk: customer portal" (it works only while the agent screen is on).
   - On a newly installed site, both are off at first. On sites that used Support Desk before Feature Management came, both stay on.
   - When the agent screen is set to "Not in use", "Support Desk" is not shown in the menu either. The tables (tickets and so on) stay as data, and can be opened as ordinary Exment tables by URL (such as `/data/sd_ticket`) or from "Settings: Data & Screens" → "Custom Table". To show them in the menu, add the tables in "Settings: Data & Screens" → "Menu". To hide them, remove the table permissions in the role groups.
3. Open "Support Desk" in the menu (or `/plugins/exment_support_desk`) and click "Set up". Tables, menus, permissions, SLA, kinds and templates are made, and also sample FAQ.
   - The left menu has only one item, "Support Desk" (it opens the boxes). The ticket table, knowledge, customers, contacts, IT assets and templates open from the menu at the top of the boxes, and every table (ticket kinds and SLA too) opens from "Tables and permissions" in "Settings".
   - The "ITサポート" (IT support) folder of 1.0.6 and before (the boxes and 8 tables) is put together into one item the first time the boxes are opened after the update to 1.0.7. Menus an administrator added stay.
4. In "Settings", enter the mailbox for requests (IMAP) and the address of the desk, save, and click "Test the IMAP connection". To receive mail, also enter "Sender check" and "Receiving server name" (the first name in Authentication-Results of received mail). Until you enter them, tickets from mail are marked "possible spoofing".
5. Add the agents to the role group "Support Desk agents" (サポートデスク 担当者). Add customers who log in to "Support Desk customers" (サポートデスク お客様), and link them with "Exment user" of "Customer contacts".
6. Tell the customers the URL of the desk (`https://your-exment/support`).

## How to use

### Boxes
Open "Support Desk" in the menu to see the boxes. The screen has 3 columns.

| Column | Content |
| --- | --- |
| Left | The kinds of boxes with counts: To do, Mine, Unassigned, Customer replied, SLA at risk / breached, Waiting for customer, On hold, Monitoring / errors, Resolved, Closed, All. At the bottom: whether mail intake is on or off, and when the automatic jobs last ran |
| Middle | The ticket list. Search by subject, body, conversation, mail and number. You can choose filters (status, priority, assignee, customer, kind, tags) and the order (due soonest, priority, newest, oldest, last updated). Select several tickets to change their status, priority or assignee at once |
| Right | The conversation of the selected ticket and the reply box. To the right of them: the fields (status, priority, assignee, kind, customer, tags, "Show to the customer", "Verification code to open"), SLA, the customer, the customer link, knowledge, files, tickets of the same customer, and merging |

| Key | Action |
| --- | --- |
| `J` / `K` | Next / previous ticket |
| `/` | Search |
| `R` | Reply to the customer |
| `N` | Internal note |
| `Ctrl` + `Enter` | Send |
| `A` | Make yourself the assignee |
| `E` | Resolve |
| `\` | Open or close the right column |
| `?` | List of shortcuts |
| `Esc` | Close, or leave the input |

Requests by phone or visit and problems found in-house are entered from "Tickets" in the menu at the top (choose "Confirmation mail" to send the customer the ticket number and the link).

### The ticket flow
There are these 6 statuses.

New → Open → Waiting for customer / On hold (internal) → Resolved → Closed

<svg class="flow" viewBox="0 0 760 170" role="img" aria-label="The flow of ticket statuses">
<title>New goes to Open. Open goes to Waiting for customer or On hold, and comes back to Open. Open goes to Resolved, and Resolved becomes Closed after 7 days. When the customer writes, it goes back to Open</title>
<defs><marker id="sd1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="20" width="120" height="60" rx="8"/><text x="70" y="44">New</text><text class="sub" x="70" y="64">mail, form</text>
<rect class="box main" x="180" y="20" width="130" height="60" rx="8"/><text x="245" y="44">Open</text><text class="sub" x="245" y="64">an agent replies</text>
<rect class="box" x="180" y="110" width="130" height="50" rx="8"/><text x="245" y="130">Waiting / on hold</text><text class="sub" x="245" y="148">remind 3 d, resolve 7 d</text>
<rect class="box" x="370" y="20" width="130" height="60" rx="8"/><text x="435" y="44">Resolved</text><text class="sub" x="435" y="64">asks for a rating</text>
<rect class="box" x="560" y="20" width="130" height="60" rx="8"/><text x="625" y="44">Closed</text><text class="sub" x="625" y="64">7 days after resolved</text>
<path class="line" marker-end="url(#sd1)" d="M130 50H178"/>
<path class="line" marker-end="url(#sd1)" d="M225 80V108"/>
<path class="line" marker-end="url(#sd1)" d="M265 108V82"/>
<path class="line" marker-end="url(#sd1)" d="M310 50H368"/>
<path class="line" marker-end="url(#sd1)" d="M500 50H558"/>
<path class="line" marker-end="url(#sd1)" d="M435 20V8H245V18"/>
<text class="sub" x="340" y="14">the customer writes: back to Open</text>
</svg>

- Tickets from mail and the request form are "New". When an agent replies to the customer, the ticket becomes "Open". Tickets entered by agents are "Open" from the start.
- With "Status after sending" in the reply box, you can change the status when you send (for example, set "Waiting for customer" after you ask the customer a question).
- When the customer writes on a ticket that is "Waiting for customer", "Resolved" or "Closed", it goes back to "Open". If they write more than 14 days after it was closed, a new ticket is made that points to the old ticket.
- If there is no answer while the ticket is "Waiting for customer", a reminder mail is sent 3 days after the last reply, and the ticket is set to "Resolved" after 7 days.
- You can also set "Resolved" with the `E` key, with the status in the right column, or with "It is solved" on the customer's link. When it is resolved, the customer is asked for a rating (5 levels).
- 7 days after "Resolved", the ticket becomes "Closed".
- The numbers of days can be changed in "Automation" in "Settings" (0 means it does not move on automatically).

### Replies and internal notes

![The conversation of a ticket (the customer's message, internal note, reply)](ja/img/plugin_support_desk/sd_ticket.png)
- What you send with "Reply to customer" in the reply box reaches the customer by mail. The ticket number is put at the head of the subject (for example `[SUP-00012]`), and the progress link is included. You can also add CC.
- An "Internal note" is not shown to the customer, and no mail is sent.
- For each reply, you can enter the work time (minutes). It is added up per customer and compared with the contract hours.
- When the customer simply replies, the mail is added to the same ticket, found by the ticket number in the subject or by which mail it answers (Message-ID). Quoted text is removed. Mail from someone who is not the requester, a CC or a person of the same company is not added to the ticket.
- When another agent is writing a reply to the same ticket, the screen shows it.

### Assignment
- Choose in "Assignee" in the right column. The `A` key makes you the assignee. When you send a reply or an internal note on a ticket with no assignee, the user who sent it becomes the assignee.
- To assign automatically, choose in "How the assignee is chosen" in "Settings".
    - The "first assignee" of each category (default): the assignee set for each kind of ticket.
    - If the category does not decide, the person with the fewest open tickets: in the role group "Support Desk agents", the agent with the fewest tickets that are not closed.
    - Do not choose automatically

### Due times (SLA)
- Each ticket has a "First reply due" and a "Resolution due". The targets are set in the "SLA" table, per priority (Urgent, High, Normal, Low). The first reply is in minutes, and resolution is in hours.
- When the customer has no SLA, the SLA marked "Default" is used. The setup makes "Standard" (counts business hours only) and "Premium (24 hours)".
- An SLA with "Count business hours only" is counted with the business days, hours and holidays in "Business hours (SLA clock)" in "Settings". Japanese holidays for this year and next year are added at setup. Add the New Year holidays and so on by hand.
- While the ticket is "Waiting for customer", the clock stops, and the resolution due time is moved later by the time it was stopped.
- When little time is left (less than a quarter of the whole time, or less than 30 minutes) and when the due time has passed, the assignee is told by bell and mail. When there is no assignee, all agents are told.

### Templates and knowledge
- Choose from "Templates…" in the reply box to put the text in the body. `{name}` (the customer's name), `{ticket_no}`, `{subject}` and `{link}` are replaced with the values of the ticket. If the template has a status, "Status after sending" changes too. Add templates from "Templates" in the menu at the top.
- "Knowledge" in the right column shows articles that match the subject. You can also search. Click an article to put it in the reply: the title and link for a published article, the body for others.
- "Make knowledge from this ticket" makes a draft article.

### The customer side
The customer portal is `https://your-exment/support` (when both "Support Desk: customer portal" and "Use" in "Customer portal (no login)" in "Settings" are on).

| URL | Content |
| --- | --- |
| `/support` | The top page of the portal. Search the FAQ, make a request, and check your requests |
| `/support/request` | The request form (no login). Name, email address, subject and content are required. Up to 5 files (up to 10 MB each) |
| `/support/faq` | The published knowledge (FAQ) |
| `/support/mine` | Check your requests. Enter your email address, and a link to the list of your requests comes by mail (valid for 7 days) |
| `/support/t/…` | The page of one ticket. Open it from the link in the mail |

- On the ticket page, the customer sees how far it has got (received, open, resolved, closed) and the conversation (internal notes are not shown). They can send a reply and files, and click "It is solved".
- The link stops opening 30 days after the ticket is closed ("Link expiry" in "Settings").
- A ticket with "Verification code to open" on in the right column opens only after entering a 6-digit code sent to the registered email address.
- When a customer who logs in (role group "Support Desk customers") opens "Support Desk", they see the list of their requests (`/plugins/exment_support_desk/my`). A customer contact who is a "Customer administrator" sees all the requests of the company.

### Mail intake
- In "Receive mail (IMAP)" in "Settings", turn on "Receive", and enter the IMAP server, port, encryption (SSL/TLS or STARTTLS), user name, password and folder. The password is stored encrypted.
- Mail is received every 5 minutes (up to 50 mails at a time). You can also receive by hand with "Receive now". Unread mail is taken in and marked as read.
- Mail in ISO-2022-JP and Shift_JIS, and attachments (up to 20 per mail), can be taken in.
- A new mail becomes a "New" ticket, and the customer gets a confirmation mail (ticket number and link). "Re:" and the like are removed from the subject. If the body has words such as 「至急」, 「緊急」 or 「止まって」 (urgent, emergency, stopped), the priority is set to "High".
- If the sender's address is a registered contact, the ticket belongs to that customer. If not, it goes to the customer whose "Mail domains" match the domain of the address, and a contact is made. For mail from unknown senders, choose in "Unknown senders" whether to make a ticket (with no customer) or not to take it in.
- For how reply mail and mail that may be spoofed are handled, see "Replies and internal notes" above and "Rules for safety" below.

## Tickets from monitoring and error logs
Tickets are made from the notices of Zabbix, Mackerel, Prometheus Alertmanager and Azure Monitor, and from the error logs of applications (from 1.1.0). The same problem is put into one ticket with a count, and a recovery notice can also close it.

```
A monitoring tool sends an alert
  → /support/intake/alert (received with the key of the sender)
  → If an open ticket for the same problem exists, count and write a note / if not, a new ticket (not shown to the customer at first)
  → Link the IT asset by host name or IP address (the asset's customer becomes the ticket's customer)
  → A recovery notice writes a "Recovered" note (resolved or closed, depending on the settings)
```

There is one URL to send to: `https://your-exment/support/intake/alert`. It works only while both "Support Desk: agent desk" and "Support Desk: customer portal" are on in Feature Management (404 while they are off).

### 1. Make a sender

![The senders of "Tickets from monitoring and error logs" in the settings](ja/img/plugin_support_desk/sd_source.png)
1. In "Settings" of Support Desk > "Tickets from monitoring and error logs" > "Senders", choose the monitoring tool, enter a name, and press [Add sender].
2. The "Key" and the "Signing secret" are shown only once. Write them down. Support Desk keeps only their hashes. If you lose them, press [Make the key again].
3. Decide the settings of the sender, set it to "Use" and save. A sender just made is "Not in use".

| Setting | What it is | First value |
| --- | --- | --- |
| Use | Whether to receive with this key | Not in use |
| Recovery notices | Only write "Recovered" / write it and set "Resolved" / write it and set "Closed" | Only write |
| Flapping | If it happens again within these minutes after resolved or closed, open the same ticket again instead of making a new one (tag "Flapping"). 0 turns this off | 30 minutes |
| IT assets | Find the IT asset by host name or IP address and link it to the ticket | Link |
| Signature | Do not accept notices without a signature (generic and Zabbix only) | Also accept without a signature |
| Sender IP | Accept only from the addresses and ranges written (for example `192.0.2.0/24`). If empty, from anywhere | Empty |

- There are 4 ways to send the key: the header `X-SD-Key`, `Authorization: Bearer`, Basic authentication in the URL (`https://sd:key@your-exment/support/intake/alert`), and `?key=` in the URL. A key in the URL may stay in the access log, so also limit the sender IP.
- When you delete a sender, its key stops working at once. The tickets already made stay.
- The same problem is put into one ticket, and a note is written at the 2nd, 10th, 100th and 1000th time.

### 2. Zabbix (6.0 or later)
1. In Zabbix "Alerts" > "Media types" > "Create media type", choose the type "Webhook", and paste the content of the plugin's `support-desk/tools/zabbix/exment-support-desk-webhook.js` into the script.
2. In the parameters, enter `sd_url` (the URL above), `sd_key` (the key), `sd_secret` (the signing secret; empty if not used), and `{EVENT.VALUE}`, `{EVENT.ID}`, `{TRIGGER.ID}`, `{ALERT.SUBJECT}`, `{ALERT.MESSAGE}`, `{HOST.HOST}`, `{HOST.IP}`, `{EVENT.SEVERITY}`, `{EVENT.NSEVERITY}`, `{EVENT.TAGS}`, `{EVENT.OPDATA}` and so on (for the list of names, see [the plugin's docs](https://github.com/exceedone/exment-plugins/tree/main/support-desk#2-zabbix60-以降)). When the customer is fixed, put the customer code in `customer`.
3. When "Process tags" is on, the Zabbix problem gets the tag `sd_ticket` (the ticket number).
4. Make "Problem" and "Problem recovery" in the message templates, and send them with "Operations" and "Recovery operations" of an action.

What counts as the same problem: the trigger ID.

### 3. Mackerel
1. In Mackerel "Channels" > "Notification groups", make a Webhook channel.
2. In the URL, enter `https://sd:key@your-exment/support/intake/alert` (Basic authentication) or `…/support/intake/alert?key=key`. The Mackerel Webhook has no signature, so it is safer to write Mackerel's sending addresses in the sender IP.
3. The content to notify is "Alerts". Other notices, such as tests, do nothing when received.

What counts as the same problem: the host (when there is no host, such as for external monitoring, the kind of alert) and the name of the monitor. A notice with `status` `ok`, or with `isOpen` `false`, counts as a recovery.

### 4. Prometheus Alertmanager
```yaml
receivers:
  - name: exment-support-desk
    webhook_configs:
      - url: https://your-exment/support/intake/alert
        send_resolved: true
        http_config:
          authorization:
            type: Bearer
            credentials: key
```
The alerts in one notice (up to 50) are handled one by one. What counts as the same problem is the `fingerprint` of the alert. The host is read from the label `instance` (without the port), `host`, `hostname` or `nodename`; the subject from the annotation `summary` (`alertname` if there is none); the severity from the label `severity`; and the customer from the label `customer`.

### 5. Azure Monitor
1. Add a Webhook action to an "Action group". The URI is `https://your-exment/support/intake/alert?key=key`. Set "Enable the common alert schema" to "Yes".
2. Use that action group in the alert rule.

What counts as the same problem: the alert rule and the target resource. A notice with `monitorCondition` `Resolved` counts as a recovery. The severity is Sev0 → Urgent, Sev1 → High, Sev2 → Normal, Sev3 and Sev4 → Low.

### 6. Generic (JSON) and application logs
~~~sh
curl -X POST https://your-exment/support/intake/alert \
  -H "X-SD-Key: key" \
  -H "Content-Type: application/json" \
  -d '{"title":"Disk full on web01","source":"web01.example.co.jp","severity":"error","detail":"/var 98%"}'
~~~

| Field | Meaning |
| --- | --- |
| `title` (required) | Subject (`message` is also accepted) |
| `source` | Where it happened (host name, URL). If its domain is the same as a customer's "Mail domains", the ticket belongs to that customer. It is also used to find the IT asset |
| `ip` | IP address (used to find the IT asset) |
| `severity` | critical, error, warning, info and so on. It becomes the priority |
| `status` | `resolved`, `ok`, `recovered` and so on count as a recovery |
| `fingerprint` | A mark to put the same problem together (when missing, it is made from the source and the subject without numbers) |
| `detail` | Body |
| `customer` | Customer code |
| `url` | The URL of the monitoring screen (http and https only) |

### 7. Signature (generic and Zabbix)
When "Signature" of the sender is on, notices without these 2 headers, notices that do not match, and notices more than 5 minutes before or after are not accepted.
- `X-SD-Timestamp`: the time of sending (UNIX time in seconds)
- `X-SD-Signature`: `sha256=` and the hex of the HMAC-SHA256 of "time + `.` + body" with the signing secret

### 8. Linking IT assets
When the "Name" of an IT asset is the same as the host name or the first part of the host name (`web01` of `web01.example.co.jp`), or when the IP address or the host name is written as one word in "Location / IP address", that asset is linked to the ticket.

### The older shared key
The single key of 1.0.9 and before ("Shared key" in the settings) is used for the mail intake `/support/intake/mail`. It can be POSTed from a system that can send the original mail as it is, such as a Postfix pipe. On sites that used it before, alerts are still accepted as before (without the new behavior such as recovery). "Do not accept alerts with the shared key" stops this. On a newly set up site, they are not accepted from the start.

## Importing IT assets from monitoring tools (data sync)

![A data sync connection (Mackerel → IT assets)](ja/img/plugin_support_desk/sd_asset_sync.png)
With "Data sync" of Exment 7.3 or later, the hosts of Mackerel and Zabbix can be imported as IT assets (from 1.1.0; it does not appear on Exment 7.2).

### What is synced in which direction
| Tool | Direction | What is imported | Fields of the IT asset |
| --- | --- | --- | --- |
| Mackerel | Mackerel → Exment | Hosts (services and roles too) | Only what the tool knows, such as name, IP address, OS, model, serial and sync state |
| Zabbix | Zabbix → Exment | Hosts (host groups too) | The same |

Fields written by people, such as customer, user and notes, are not changed. Nothing is written from Exment to the tools.

### Settings
1. In "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management", turn on "Data sync".
2. On the data sync screen, make a "Connection". Mackerel needs an API key, and Zabbix needs the URL and an API token. Read-only rights are enough for both (the key values are not written in the manual; make them on the admin screen of each tool).
3. Make a "Mapping" and set its target to the IT asset table.
4. First, check with "Dry run" which assets it links to, then set it to "Use".

### How it links, when changes collide, and when things are deleted
- The first setting is "Link only" to the IT assets that already exist. The order of search is: the asset linked before → serial number → asset number → name (the FQDN, or its first part) → IP address.
- When 2 or more assets match, it does not link and writes this in the result of the sync. A person should fix it.
- With "Make new IT assets", an asset is made for a host that matches no asset. The customer can be decided with a table of "group = customer code" (host groups in Zabbix, services in Mackerel).
- The asset of a host removed from the tool (including hosts turned off in Zabbix and retired in Mackerel) is not deleted; it gets the mark "Sync state: Retired".

### Interval, running by hand, stopping and the log
- The sync runs every 5 minutes, following the rules of data sync (the [task schedule](/additional_task_schedule) is needed). To run it at once, press [Sync now] on the data sync screen.
- To stop it, set that mapping to "Not in use". To stop everything, turn off "Data sync" in Feature Management. The imported assets stay.
- The results (the number imported, assets not linked, errors) can be seen in the run records on the data sync screen.

## Rules for safety
- Customer links use long strings that cannot be guessed, and only their hashes are stored in the database. A link shows only that one ticket (internal notes, other customers and the agents' email addresses are not shown).
- A verification code is valid for 10 minutes, can be entered up to 5 times, and can be used only once. Per link, codes can be sent up to 5 times an hour, and wrong entries are allowed up to 10 times a day (beyond that, the code of that link cannot be used until the next day).
- Even if a ticket number is in the subject, mail from someone who is not the requester, a CC or a person of the same company is not added to that ticket.
- The default (recommended) of the sender check is "Trust only mail that passed the receiving server's check (DMARC, or DKIM / SPF aligned with the From domain)". Mail that cannot be checked is taken in as "possible spoofing": no Cc is added and no contact is made. A reply to an existing ticket becomes an internal note that the customer cannot see (tag "要確認", needs checking). The setting can be changed to "Suspect only mail that failed the check".
- The request form does not show the link on the page after sending; it sends the link by mail to the address entered. Until that link is opened, the ticket has the tag "メール未確認" (mail not confirmed), and no contact is made.
- Auto-replies, bounces and mail from its own address are not taken in.
- Only opening a satisfaction link does not save an answer.
- Only users with the permission "Edit all data" on the ticket table (such as the role group "Support Desk agents") can use the agent screen. The permission "Edit own data" is not enough.

### About pages without login
For safety, Exment does not let a plugin's `config.json` make pages without login. A help desk needs an entrance for customers who have no account, so this plugin registers the `/support/...` pages by itself when Exment starts. It is the same idea as Exment's public forms: only what can be opened with the secret value in the URL is shown.

## Common problems
| Problem | What to check |
| --- | --- |
| The setup screen does not open, or it is not in the menu | Is "Support Desk: agent desk" on in Feature Management? Is your role group chosen? |
| Mail does not become tickets | Is "Receive" on in "Settings"? Does "Test the IMAP connection" pass? Is the [task schedule](/additional_task_schedule) running (mail is received every 5 minutes)? |
| Tickets from mail are marked "possible spoofing" | Did you enter "Sender check" and "Receiving server name" in "Settings"? |
| `/support` does not open | Are both "Support Desk: customer portal" and "Use" in "Customer portal (no login)" in "Settings" on? |
| An agent cannot use the boxes | Is the agent in the role group "Support Desk agents"? Does the agent have the permission "Edit all data" on the ticket table? |
| An SLA due time is later than expected | An SLA with "Count business hours only" is counted with business hours and holidays. The clock stops while "Waiting for customer" |
| A customer link does not open | Have 30 days passed since it was closed ("Link expiry" in "Settings")? Does the ticket need a verification code? |

## Related
- [Official plugins](/plugin_official)
- [Plugin](/plugin)
- [README (GitHub)](https://github.com/exceedone/exment-plugins/blob/main/support-desk/README.md)

## Next
[Groupware](/plugin_groupware)
