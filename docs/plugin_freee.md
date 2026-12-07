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
