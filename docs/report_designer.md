# Report designer

Arrange custom table data on a page and print a PDF. For example, show one row per order line and calculate separate totals for sales and payments. Existing [document layouts](/document_layout) continue to work.

**Use the existing [document layout](/document_layout) if you need numbered documents or a retained copy of each issue.** It supports invoice numbering, issue records and totals by tax rate. Report designer export history does not replace an issued copy.

Keep using existing layouts without migration. Use Report designer when you want to arrange fields on the page and repeat details from several tables.

## Access

An administrator enables Report designer in [feature management](/feature) and selects the role groups that can use it. It is off by default. Check read and export access to the source and each related table. Designers also need permission to manage system views on the source table.

Under Reports, set role groups separately for viewing, using data sources, creating, editing, deleting, publishing, duplicating, printing, batch export, scheduling, output history and template export. Allow viewing, data sources and printing for print operators. Add batch export for multiple records and scheduling for jobs. Opening a draft requires editing. Designers can read the definition in their browser. Keep sensitive information out of fixed text and images.

### Check access as a print operator

1. In feature management, restrict Report designer to the print operators’ role group and save. This restriction also applies to every individual operation.
2. Sign in as a non-administrator in that group and print a published report. For example, suppose each of 100 source records has one matching record, but the operator can read only ten matches.
3. When keeping all source rows, check that counting the matched IDs gives 10 and counting the source IDs gives 100. Amounts from the other 90 matches must also be absent from totals.

### Server setup

For Japanese text, set `EXMENT_DOCUMENT_FONT_FILE` to a TrueType font licensed for embedding and refresh the configuration cache. Only PDF backgrounds require running `composer require setasign/fpdi:^2.6.12` in the application directory. Scheduled output requires the Laravel scheduler and writable private storage.

## Print order lines

1. Select orders in the list, open Report designer, click **New** and enter a report name.
2. Click a blank part of the sheet. Set the paper size, orientation and margins in millimetres.
3. Set the page header to 25 mm, the page footer to 12 mm and the final section to 20 mm. Set the detail height to 9 mm last, as changing other sections adjusts it.
4. Expand the order lines in the field tree and choose them as the repeating detail. Expand products, parts and materials to select more fields.
5. Drag headings into the page header, product, quantity and price into the detail, and the page number into the footer. Drag the handles to resize.
6. Add a formula to the detail. Focus the expression box and insert fields from the tree to build an expression such as `[Quantity]*[Price]`.
7. Use **PDF preview** to check row counts, totals and page breaks. Click **Save draft**, then **Publish**. Further edits stay in draft until you publish again.
8. Select the report and choose **Print published version** for one PDF or **ZIP of individual PDFs** for one file per source record. Without a selection or view, all visible records are included.

## Totals and layout

- Use `GROUPSUM([Amount])` in a group subtotal for that group or in the final section for the report. Use `PAGESUM([Amount])` for the current page. Reference sales and payment amount fields separately. A calculation involving a parent amount inside the sum evaluates that amount once per detail row.
- Add a bar chart to the final section. Group rows by product and use sales amount as the value. For a cross-tabulation also choose a column category. Use up to 40 row and 16 column categories.
- Add a subreport to the detail, select a published report and match the corresponding fields on each side. Circular references are rejected.
- For a printed form, choose a PNG, JPEG or PDF background. PDF backgrounds require FPDI on the server. Match the paper size and orientation to the original. Page one repeats on every sheet. Check PDF preview and print at actual size.
- Choose a barcode format and supply a field or fixed text. Use EAN8 or EAN13 for JAN codes. Omit the check digit to calculate it automatically. Test a physical print with the intended scanner.

Set the four page margins independently in millimetres. Align the tops and heights of adjacent subreports. Elements below move down to accommodate the longest one. Parent amounts count toward the page on which the parent line starts.

## Scheduling and troubleshooting

Set Records per file to 1–100 and choose Queue in parts. With no selection the system takes all visible records in ID order at scheduling time, up to 2,000 files. An explicit selection or saved view accepts up to 2,000 records. Each part has independent page numbers and totals. Passwords and email are unavailable for this option. Refresh jobs to see progress and download finished files. Parts with no matches count as processed. Retry failed parts or cancel the remainder. If one file exceeds 100 pages, schedule fewer records per file.

If a deleted field prevents opening a report, the author of the last saved revision can open it and select replacement fields. Resolve all references, preview, save and publish again. Contact an administrator if access to the source has changed.

Schedule a published report for a particular time. Recurring jobs need the server scheduler. Scheduling a saved view selects its records at scheduling time. Files expire one day after generation. Generate a new copy if data or access has changed.

- Monthly jobs use the last day only when the requested day is missing. A job set for January 31 runs on February 28 (29 in a leap year) and March 31. Choose the end-of-month option to always use the last day.
- If the owner is suspended or their guest access has expired when a job runs, their pending jobs are cancelled. Schedule them again after access is restored.
- Each user can have up to 25 waiting or running jobs, excluding split jobs. Manual scheduling shows a warning at the limit. For automatic exports triggered by a save or approval, open the report and choose **Refresh jobs** to see when and why an export could not be scheduled. Choose **Retry** when a slot opens.

Each run accepts at most 2,000 source records, 100 pages per PDF and 50 records per ZIP. Related data and the number of items also have limits. Narrow the selection, check permissions and publication, and look for missing fields or large images. Exported designs include images and fixed text. Check field mappings before using a design in a different installation.

## Reusing a design

Set a field, comparison and value in the filter panel. Give a comparison a print-time label such as “Start date” to request that value at print time. Add another comparison on the same field for the end date. Fixed filters stay in effect.

Open the designer from the list without selecting rows to carry over the current search. Clear the IDs to use a saved view instead. ZIP by group splits on the combination of group fields. Group page breaks and keeping rows together apply to the outermost group. A long group repeats its headings across pages.

Choose a record save, workflow completion or an action from the table's workflow for automatic export. Choose the corresponding action for a submission or return. The operator's account queues the published revision. The scheduler uses the data at execution time. These events cannot prompt for values or send email. Seals require access to document layouts and permission to print the [issuer's seal](/document_issuer).

Export the design, then import it on the destination site. Review the tables and fields. Missing or ambiguous names require an explicit selection. Import and publish any subreports first. Check fixed text, backgrounds and automatic export settings before saving.

## Formula reference

Use square brackets for fields and double quotes for text. Combine functions with arithmetic or compare values with `=`, `<>`, `<`, `<=`, `>` and `>=`.

| Purpose | Functions and examples |
| --- | --- |
| Totals and range | SUM, AVG, MIN, MAX. Try `SUM([Payments].[Amount])` |
| Counting | COUNT and COUNTDISTINCT for all or distinct values |
| Conditional aggregates | `SUMIF([Type],"A",[Amount])` and `COUNTIF([Type],"A")`. Use fields in matching row order |
| Rounding | ROUND, ROUNDUP and ROUNDDOWN take the decimal places as the second argument. Try `ROUND([Amount]*0.1,0)` |
| Numbers | FLOOR and CEILING round toward negative and positive infinity. ABS gives the magnitude, MOD the remainder and POWER a power |
| Conditions | `IF([Stock]<1,"Out of stock","")`. Use IFS for pairs of conditions and results, SWITCH for cases, AND, OR and NOT for logic, ISNULL and COALESCE for missing values |
| Text | CONCAT joins strings, LEN counts characters, TRIM removes surrounding whitespace, UPPER and LOWER change case |
| Extract or replace | LEFT and RIGHT take a length. MID and REPLACE take a one-based position and length. SUBSTITUTE replaces matching text |
| Dates | TODAY(), NOW(), YEAR, MONTH, DAY, DATE, WEEKDAY (Sunday is 1). DATEDIFF counts days, DATEADD adds days and EOMONTH returns month end after a month offset |
| Position | PAGE(), TOTALPAGES(), ROWNUMBER(). PREVIOUS and NEXT reference the adjacent rows |
| Scope | GROUPSUM, GROUPCOUNT, PAGESUM, RUNNINGSUM (through the current row) |

To round down tax for a ten percent rate, put `FLOOR(GROUPSUM(IF([Rate]=10,[Amount],0))*0.1)` in the final section. Adjust rounding and the rate units to your accounting rules.
