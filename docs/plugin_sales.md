# Documents (ExmentSales, official plugin)
"Documents" is a screen to make quotes, order confirmations, delivery notes, invoices and receipts. You enter on the left while you see the A4 page on the right as you type. The data is saved in the tables of the sales pack of Exment, so the normal lists, API, search, permissions and workflow work as they are. It is free.  
This page is for system administrators who install and set up the documents screen, and for people who make documents every day.

Note: being prepared for release (0.1.0). Once released, it is installed like the other official plugins, from "Free official plugins" of Feature Management or from [GitHub Releases](https://github.com/exceedone/exment-plugins/releases) ([Official plugins and packs](/plugin_official)).

- Source code and description: [exceedone/exment-plugins (sales)](https://github.com/exceedone/exment-plugins/tree/main/sales)
- Name: Exment Plugin Sales (documents). The internal name is `ExmentSales`, and the URL is `/plugins/exment_sales`.
- It is under development. What it has now is the screen to make and edit, and the list of recent ones.

## What it can do
| Function | What it can do |
| --- | --- |
| Enter on the left, A4 on the right | Each time you type, the A4 page drawn with the document layout of Exment is shown on the right (it is not saved). On a phone, switch with the "Input" and "Preview" tabs |
| Lines | When you enter the item name, quantity, unit, unit price and tax rate, the amount (quantity × unit price, less than 1 yen cut off) is shown at once. Choose "From the items" to fill in the item code, item name, unit, unit price and tax rate |
| Subtotal, tax, total | The fraction is cut off only once for each tax rate. These are the same numbers Exment writes when it saves, so they do not change before and after saving |
| Simple / More | It is "Simple" at first. "More" shows the item, item code, line type, line notes, deal, status and so on |
| Number and payment due date | Exment gives the number when it is saved (such as INV-202612-0001). If you save an invoice with the payment due date empty, it is filled from the closing day and payment terms of the customer (if none, the end of the next month) |
| Check of your company's information | If your company's information that the document needs is missing (for an invoice, the registration number, bank account and so on), ▲ is shown |
| Make the invoice too | From a quote, order confirmation or delivery note, makes and opens an invoice with the same customer, subject, notes and lines |
| PDF | After saving, "PDF" at the top opens the PDF of the document |

## Good for
- Companies that make quotes and invoices in Excel or Word and do not want mistakes in the numbers or the tax.
- Companies that want to keep invoices that meet the Japanese invoice system (registration number, tax for each tax rate) together with the customer and deal data.

## Flow of the work
<figure class="dg" data-dg="plugin_sales" role="group" aria-label="Flow of the work">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-user"></i>Sales, office</div><div class="dg-row">
<div class="dg-node c-blue sm main"><i class="dg-i i-file"></i><div class="dg-t"><b>Make a quote</b><small>(check the A4)</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-box"></i><div class="dg-t"><b>When won: order confirm., delivery</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-zip"></i><div class="dg-t"><b>"Save and make the invoice"</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-check"></i><div class="dg-t"><b>Check the PDF and issue it</b></div></div>
</div></div>
<div class="dg-foot box">The issued document is kept as an attachment of the data</div>
<figcaption>Flow of the work</figcaption>
</figure>

## Find by what you want to do
| What you want to do | Where to look |
| --- | --- |
| Put it in for the first time | [Install and first settings](/plugin_sales?id=Install-and-first-settings) |
| Make a quote | [Make a quote](/plugin_sales?id=Make-a-quote) |
| Make an invoice | [Make an invoice](/plugin_sales?id=Make-an-invoice) |
| Update, or undo | [Update and undo](/plugin_sales?id=Update-and-undo) |
| Something does not work | [FAQ](/plugin_sales?id=FAQ) |

## Requirements
- Exment 7.3.1 or later (the document tables of the sales pack, and [Document layouts](/document_layout))

## Install and first settings
1. Update Exment to 7.3.1 or later.
2. In "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management", set "Sales (CRM / SFA)" and "Document layouts" to "Use".
3. On the "Document layouts" screen, press [Make the documents of the sales pack], check the contents, then press [Make active] (needed for the A4 on the right).
4. In "Document issuer", enter the company name, address, registration number, bank account and seal.
5. Install this plugin ([Official plugins and packs](/plugin_official)), and open `/plugins/exment_sales`.

Who may use it is decided by the permissions of Exment as they are. People with the permission to make data in a table can make that document; people who can edit the data can edit it. Only the customers and items the person can see can be chosen.

## How to use
### Make a quote

![Editing a quote (enter on the left, A4 on the right)](ja/img/plugin_sales/sales_editor.png)
1. On the documents screen, choose the type "Quote" and make a new one.
2. On the left, enter the customer, subject and lines. Choose "From the items" to enter the lines faster.
3. On the A4 on the right, check the look and the amounts.
4. Save. The number is given.

### Make an invoice

![Invoice (guide to the payment due date)](ja/img/plugin_sales/sales_invoice.png)
1. On the screen of a quote, order confirmation or delivery note, press [Save and make the invoice].
2. On the invoice screen that opens, check the payment due date (if you save it empty, it is filled from the customer's terms. The screen shows a line such as "By the terms of this customer: 2027-01-31.").
3. Save, and check it with "PDF" at the top.
4. To issue it and keep it as an attachment, use the "Documents" button on the data page.

## Update and undo
- Update to a new version from the notices in Feature Management ([Official plugins and packs](/plugin_official)).
- When you move to a version of Exment that adds tables or columns to the sales pack, add them with [Update the pack] in Feature Management ([Packs](/pack)).

## FAQ
| Problem | Where to look |
| --- | --- |
| The A4 on the right is not shown | Did you make the documents of the sales pack in "Document layouts" and make them active? |
| ▲ is shown | Did you enter your company's information that the document needs (registration number, bank account and so on) in "Document issuer"? |
| The amount changed after saving | The screen and the save use the same calculation, so it should not change. If it changes, check the setting of the tax calculation (tax included or not) |
| Customers or items cannot be chosen | Does the person have the permission to see the customers and items tables? |

## Related
- [Sales (CRM / SFA)](/feature_sales)
- [Sales (ExmentCRM)](/plugin_crm)
- [Document layouts](/document_layout)
- [Packs](/pack)
