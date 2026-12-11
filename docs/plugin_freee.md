# freee (ExmentFreee, official plugin)
A plugin that connects freee Accounting and Exment's [sales pack](/feature_sales) with [Data sync](/sync) (Exment 7.3.1 or later). It exchanges contacts and items, sends invoices as sales deals, and imports the payment status. It is free.

- The internal name is `ExmentFreee`.
- Source code: [exceedone/exment-plugins (freee)](https://github.com/exceedone/exment-plugins/tree/main/freee)
- It is under development (0.1.0).

## What is synced in which direction
| freee Accounting | Exment (sales pack) | Import (freee → Exment) | Send (Exment → freee) |
| --- | --- | --- | --- |
| Partners | Customers | Yes (partners that may be existing customers go to "Waiting for review") | Created, then updated |
| Items | Items | Yes (freee has only the name) | Created, then updated |
| Deals (income) | Invoices | The payment status of the deals sent from Exment (settled → paid, partly → partly paid) | Sends the invoice as a sales deal. Updated until it is settled |

- Sending happens only when a person tests it and presses [Send].
- freee is changed only when partners, items and deals are created or updated. Payments are not registered or deleted.
- The account item of a deal is "Sales" (売上高). The tax category is decided from the company's tax categories (taxable sales 10%, reduced 8%).

## Companies it fits
- Companies that make quotes and invoices with Exment's sales pack and do accounting in freee. Those who want to stop entering invoices twice.

## Requirements
- Exment 7.3.1 or later. "Data sync" and "Sales (CRM / SFA)" are on in Feature Management.

## Settings
<svg class="flow" viewBox="0 0 760 174" role="img" aria-label="The flow when you set it up the first time">
<title>Make an app(callback URL) → Make the freeeconnection → Choose the officewith [Connect] → Make themappings → Test, then[Send]</title>
<defs><marker id="frc1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">freee</text>
<rect class="box main" x="160" y="22" width="128" height="50" rx="8"/>
<text x="224" y="38" style="font-size:13px">Make an app</text>
<text x="224" y="56" style="font-size:13px">(callback URL)</text>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">Exment</text>
<rect class="box" x="160" y="100" width="125" height="50" rx="8"/>
<text x="222" y="116" style="font-size:13px">Make the freee</text>
<text x="222" y="134" style="font-size:13px">connection</text>
<rect class="box" x="315" y="100" width="125" height="50" rx="8"/>
<text x="378" y="116" style="font-size:13px">Choose the office</text>
<text x="378" y="134" style="font-size:13px">with [Connect]</text>
<path class="line" marker-end="url(#frc1)" d="M285 125H313"/>
<rect class="box" x="470" y="100" width="125" height="50" rx="8"/>
<text x="532" y="116" style="font-size:13px">Make the</text>
<text x="532" y="134" style="font-size:13px">mappings</text>
<path class="line" marker-end="url(#frc1)" d="M440 125H468"/>
<rect class="box" x="625" y="100" width="125" height="50" rx="8"/>
<text x="688" y="116" style="font-size:13px">Test, then</text>
<text x="688" y="134" style="font-size:13px">[Send]</text>
<path class="line" marker-end="url(#frc1)" d="M595 125H623"/>
<path class="line" marker-end="url(#frc1)" d="M224 72V86H222V98"/>
</svg>

1. Make an app on the developer screen of the freee app store (permission: read and write). The callback URL is the "Callback URL" shown on the connection screen of data sync (for example `https://(site)/sync/oauth/callback/freee`).
2. In "Data sync", make a connection to "freee Accounting", and enter the Client ID and the Client Secret.
3. Press [Connect], and choose the office in freee. The office ID is filled in automatically.
4. On the plugin screen, press [Make the mappings].

## When changes collide, and when things are deleted
- Partners that may be existing customers (with the same name and so on) are not put together automatically; they go to "Waiting for review". When a person chooses and saves, the next sync writes them.
- Data in freee is never deleted.

## Interval, how to stop it, and the log
It follows the rules of data sync ([Data sync](/sync)).

## Keys and permissions
- The tokens are stored encrypted in the connection. The refresh token, which freee renews each time, is also saved again each time.

## FAQ
| Problem | Where to look |
| --- | --- |
| The payment status does not change | Only the invoices (deals) sent from Exment are covered |
| Partners are not imported | Are they still in "Waiting for review"? |

## Related
- [Data sync](/sync)
- [Sales (CRM / SFA)](/feature_sales)
