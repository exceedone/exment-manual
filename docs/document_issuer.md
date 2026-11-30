# Issuers
Set the information of your company printed on quotes, invoices and other documents: the company name, address, phone, the registration number of a qualified invoice, the bank account, the logo and the seal.  
The issuer set here is the one the "issuer" blocks of the [document layouts](/document_layout) print.  
This page is for the system administrators who set the issuer.

Note: This feature is available in Exment v7.3.0 or later.  
Note: It is off at first. A system administrator turns on "Document layouts" in "[Feature Management](/feature)". While it is off, the issuer page cannot be opened. The issuer already saved is kept.

## Open the issuer page
Only system administrators can open the issuer page.

1. Sign in as a system administrator.
2. Open the "System Setting" page and press the [System Setting] button at the top right.
3. In the list, press "Document issuer" (the URL is `/admin/document_issuer`).

<!-- Check: is it opened from the [System Setting] button (the tile list) at the top right of the System Setting page? It is not in the left menu -->

The page shows "What each document still needs" at the top and "Document issuer" under it.

- There is one issuer now (the default issuer). The first one saved is the default issuer.
- Every layout uses this default issuer.

<!-- Check: only one issuer now (code "default"). A layout may name another code in "issuer", but a second one cannot be made on the screen. Is this wording right for the manual? -->
<!-- Screenshot: the Document issuer page ("What each document still needs" at the top, the fields under it) -->

## What each document still needs
For each kind of document, the page shows what the issuer does not have yet. A document issued without it shows that item empty.

| Kind of document | Needs |
|---|---|
| Quote | Name, Address |
| Order confirmation | Name, Address |
| Delivery note | Name, Address, Registration number |
| Invoice | Name, Address, Registration number, Bank account |
| Receipt | Name, Address, Registration number |

It shows "Ready" when all are there, and "Missing: …" otherwise.

## Set the issuer
1. On the issuer page, fill in the items below.
2. Press [Save].

<!-- Check: the label of the save button (the default button of WidgetForm: [Submit] or [Save]?) -->

### Company
| Item | What it is |
|---|---|
| Name | The name of the company (required, up to 200 characters) |
| Postal code | Up to 16 characters |
| Address | Up to 500 characters |
| Phone | Up to 32 characters |
| Fax | Up to 32 characters |
| Email | Up to 255 characters |

### Qualified invoice
| Item | What it is |
|---|---|
| Registration number | T and 13 digits (e.g. T1234567890123). Printed on invoices, delivery notes and receipts |
| Bank account | Printed on invoices (up to 2000 characters). Up to 3 lines is best (bank, branch, type, number, holder) |
| Payment term | The due date given to an invoice saved without one, from its invoice date: End of next month, End of the month after next, End of this month, or 30 days (default: End of next month) |

- The payment term is used by the invoice table of "Sales (CRM / SFA)" ([Sales (CRM / SFA)](/feature_sales)). When the customer has its own payment term, that one is used first.
- A due date entered by a person or a plugin is never changed.

<!-- Check: the payment term and closing day of the customer (sales_customer) come before the term of the issuer (DocumentAutoValues), while the help on the screen says "the terms of each customer come in a later step". Which should the manual follow? -->

### Logo and seal
| Item | What it is |
|---|---|
| Logo | The logo of your company at the top of the documents |
| Seal | The seal printed next to the issuer. Only the role groups below can make documents with the seal |
| Role groups that may use the seal | The role groups that can make documents with the seal. None: the system administrators only |

- Images are PNG or JPEG, up to 2 MB.
- Only the system administrators can open these images by their URL.
- After an image is set, its file name and a "Remove the Logo" / "Remove the Seal" switch show. Turn the switch on and save to remove the image.
- When you set a new image or remove it and save, the file of the old image is deleted.
- A PNG with a transparent background is best for the seal (the invoice and receipt presets press the seal over the name, a little transparent).

<!-- Check: "a transparent PNG is best for the seal" is advice, not a rule of the code (an overlapping seal is drawn a little transparent with opacity). OK to keep? -->
<!-- Screenshot: "Logo and seal" of the Document issuer page (logo, seal, role groups that may use the seal) -->

## Which layout uses which issuer
- The "issuer" block (`issuer`) and the seal block (`seal`) of a layout print the default issuer.
- Write `"issuer": "code"` in the JSON of a layout to use the issuer of that code. It can be written for each block too. Without it, the default issuer is used.
- Which fields of the issuer are printed is set by `show` of the `issuer` block (see "Blocks" in [Document layouts](/document_layout)).
- In a layout made from a preset, the fields follow the kind of document.

| Kind of document | Fields printed (preset) |
|---|---|
| Quote, Order confirmation | Name, Postal code, Address, Phone, Email |
| Delivery note, Receipt | Name, Postal code, Address, Phone, Registration number |
| Invoice | Name, Postal code, Address, Phone, Email, Registration number. The bank account below |

## Permissions
| Action | Who |
|---|---|
| Open and edit the issuer page | System administrators |
| Open the logo and seal images by their URL | System administrators |
| Make a document with the seal (preview and issue) | System administrators, and the people in the "Role groups that may use the seal" |

## Troubleshooting
| Problem | What to check |
|---|---|
| The issuer page returns 404 | Is "Document layouts" on ([Feature Management](/feature))? |
| The issuer page returns 403 | Are you signed in as a system administrator? |
| "A registration number is T and 13 digits." | Only a capital T and 13 digits (no hyphens or spaces) |
| An image cannot be saved | Is it PNG or JPEG, up to 2 MB? |
| A document shows "There is no issuer. Register one." | Save the issuer |
| A document shows "You have no permission to use the seal of the issuer "…"." | Add the person's role group to "Role groups that may use the seal". Or remove the seal block from the layout |
| The registration number, bank account and so on are empty on the documents | See "What each document still needs" and fill in the missing items. Does `show` of the layout's `issuer` block have the field? |
| No logo or seal | Was the image saved? Does the layout have an `issuer` block with `logo` in `show`, and a `seal` block? |

## Related topics
- [Document layouts](/document_layout)
- [Feature Management](/feature)
- [Sales (CRM / SFA)](/feature_sales)
- [Send documents by mail](/sales_documents_send)
- [Role group / Authority setting](/role_group)
