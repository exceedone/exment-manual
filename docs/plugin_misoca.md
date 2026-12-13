# Misoca import (ExmentMisoca, official plugin)
A plugin that imports the contacts, items, estimates, invoices and delivery slips of Misoca into the tables of Exment's [sales pack](/feature_sales) (a connector of [Data sync](/sync)). From Exment 7.3.1, it can also send Exment's contacts, items and documents to Misoca. It is free.

- Name: Exment Plugin Misoca import. The internal name is `ExmentMisoca`.
- Source code: [exceedone/exment-plugins (misoca)](https://github.com/exceedone/exment-plugins/tree/main/misoca)
- It is under development (0.1.0). It has not been checked with the real Misoca yet.

## What is synced in which direction
| Misoca | Direction | Exment (sales pack) |
| --- | --- | --- |
| Contacts | ⇄ | Customers |
| Items | ⇄ | Items |
| Estimates | ⇄ | Quotes + quote lines |
| Invoices (all except those in the trash, processed ones too) | ⇄ | Invoices + invoice lines |
| Delivery slips | ⇄ | Delivery notes + delivery note lines |
| Receipts | — | Cannot be imported (Misoca has no API for them) |

- Import (Misoca → Exment) runs at the set interval or with [Sync now]. Sending (Exment → Misoca) happens only when a person checks and presses [Send].
- The number, date, subject and notes stay as in Misoca. They are saved with the number, so Exment does not give a number.
- The tax rate is decided from Misoca's tax category (10%, reduced 8%, 8%, 5%, not taxable).
- The amounts of the lines, and the subtotal, tax and total of the document, are calculated by Exment when it saves. When they differ from Misoca's total, this is written in the log (the import does not stop).
- The original PDF is kept as an attachment of the document, named "Misoca_number.pdf".

## Companies it fits
- Those who make estimates and invoices in Misoca, and want to manage customers and deals in Exment.

## Requirements
- Exment 7.3.1 or later (data sync and the document tables of the sales pack). "Data sync" and "Sales (CRM / SFA)" are on in Feature Management.

## Settings
<svg class="flow" viewBox="0 0 760 174" role="img" aria-label="The flow when you set it up the first time">
<title>Register an app(callback URL) → Make the Misocaconnection → Allow it with[Connect] → Make theimport mappings → Customers → items→ documents</title>
<defs><marker id="mic1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">Misoca</text>
<rect class="box main" x="160" y="22" width="128" height="50" rx="8"/>
<text x="224" y="38" style="font-size:13px">Register an app</text>
<text x="224" y="56" style="font-size:13px">(callback URL)</text>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">Exment</text>
<rect class="box" x="160" y="100" width="125" height="50" rx="8"/>
<text x="222" y="116" style="font-size:13px">Make the Misoca</text>
<text x="222" y="134" style="font-size:13px">connection</text>
<rect class="box" x="315" y="100" width="125" height="50" rx="8"/>
<text x="378" y="116" style="font-size:13px">Allow it with</text>
<text x="378" y="134" style="font-size:13px">[Connect]</text>
<path class="line" marker-end="url(#mic1)" d="M285 125H313"/>
<rect class="box" x="470" y="100" width="125" height="50" rx="8"/>
<text x="532" y="116" style="font-size:13px">Make the</text>
<text x="532" y="134" style="font-size:13px">import mappings</text>
<path class="line" marker-end="url(#mic1)" d="M440 125H468"/>
<rect class="box" x="625" y="100" width="125" height="50" rx="8"/>
<text x="688" y="116" style="font-size:13px">Customers → items</text>
<text x="688" y="134" style="font-size:13px">→ documents</text>
<path class="line" marker-end="url(#mic1)" d="M595 125H623"/>
<path class="line" marker-end="url(#mic1)" d="M224 72V86H222V98"/>
</svg>

1. Register an app on the Misoca screen (Applications). The callback URL is the "Callback URL" shown on the connection screen of data sync (for example `https://(site)/sync/oauth/callback/misoca`).
2. In "Data sync", make a connection to "Misoca", and enter the application ID and the secret.
3. Press [Connect] on the connection screen, and allow it on the Misoca screen. For import only, use read only (`read`); to also send, use `read write`.
4. On the plugin screen (`/plugins/exment_misoca`), press [Make the import mappings]. 5 mappings are made: contacts, items, estimates, invoices and delivery slips (automatic sync is off).
5. First see the numbers with [Dry run], then import in this order: contacts → items → documents.

## When changes collide
- Contacts and customers are first matched by the link of the Misoca ID.
- When there is no link and a customer with the same name (or registration number) already exists, they are **not put together automatically**. It appears in "Contacts to check" on the plugin screen, so choose "that customer" (the customer's current values stay, and only empty fields are filled) or "A new customer".
- A document whose contact is not decided yet is skipped, and this is written in the log. Run it after deciding, and it is imported.
- However many times you run it, nothing is doubled. Only what changed in Misoca is written again.

## Interval, deletions, how to stop it, and the log
It follows the rules of data sync ([Data sync](/sync)). Misoca is limited to 30 calls per minute, and when there are too many calls (429), it waits for the number of seconds Misoca says.

## Keys and permissions
- The application ID, the secret and the tokens are stored encrypted by data sync, and are not shown on the screen or in the logs.
- Only a logged-in system administrator can use the callback.

## FAQ
| Problem | Where to look |
| --- | --- |
| Documents are not imported | Is that contact decided in "Contacts to check"? |
| The total is different from Misoca | It is saved with Exment's calculation (rounding per tax rate). It is written in the log, so compare it with the original PDF |
| There are no receipts | Misoca has no API for them, so they cannot be imported |

## Related
- [Data sync](/sync)
- [Sales (CRM / SFA)](/feature_sales)
- [Documents (Sales)](/plugin_sales)
