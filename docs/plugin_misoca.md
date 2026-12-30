# Misoca import (ExmentMisoca, official plugin)
A plugin that imports the contacts, items, estimates, invoices and delivery slips of Misoca into the tables of Exment's [sales pack](/feature_sales) (a connector of [Data sync](/sync)). From Exment 7.3.1, it can also send Exment's contacts, items and documents to Misoca. It is free.

Note: being prepared for release (0.1.0). Once released, it is installed like the other official plugins, from "Free official plugins" of Feature Management or from [GitHub Releases](https://github.com/exceedone/exment-plugins/releases) ([Official plugins and packs](/plugin_official)).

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
<figure class="dg" data-dg="plugin_misoca" role="group" aria-label="The flow when you set it up the first time">
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-cloud"></i>Misoca</div><div class="dg-row">
<div class="dg-node c-teal sm main"><i class="dg-i i-window"></i><div class="dg-t"><b>Register an app</b><small>(callback URL)</small></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-server"></i>Exment</div><div class="dg-row">
<div class="dg-node c-blue sm"><i class="dg-i i-link"></i><div class="dg-t"><b>Make the Misoca connection</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-check"></i><div class="dg-t"><b>Allow it with [Connect]</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-flow"></i><div class="dg-t"><b>Make the import mappings</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-import"></i><div class="dg-t"><b>Customers → items → documents</b></div></div>
</div></div>
<figcaption>The flow when you set it up the first time</figcaption>
</figure>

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
