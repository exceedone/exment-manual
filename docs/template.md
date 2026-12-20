# Template
A "template" puts the settings of tables, columns, forms, menus, dashboards and so on together in one file. This page explains how to import and export templates.

| What you want to do | Where to look |
|---|---|
| Let other users use the tables and so on made in this system | Export |
| Take in a template made by someone else, or a template prepared by Exment | Import |
| Add a mechanism for requests and approvals all at once | Bundled template: Request pack |
| Write in Excel and create several tables at once | Import - Excel template |

When you import a template, you do not need to create custom tables and so on from scratch.  
This page is for system administrators who set up tables.

<svg class="flow" viewBox="0 0 760 170" role="img" aria-label="Exporting and importing a template">
<title>Export tables and more from one Exment as a zip and import it into another Exment to get the same tables and menus; bundled templates and Excel files can be imported too</title>
<defs><marker id="tp1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="20" width="200" height="80" rx="8"/><text x="110" y="46">Source Exment</text><text class="sub" x="110" y="72">tables, menus, workflows...</text>
<rect class="box" x="280" y="20" width="200" height="80" rx="8"/><text x="380" y="46">Template (zip)</text><text class="sub" x="380" y="72">settings only, no data</text>
<rect class="box main" x="550" y="20" width="200" height="80" rx="8"/><text x="650" y="46">Target Exment</text><text class="sub" x="650" y="72">gets the same settings</text>
<rect class="box group" x="280" y="120" width="200" height="40" rx="8"/><text class="sub" x="380" y="140">bundled templates, Excel</text>
<path class="line" marker-end="url(#tp1)" d="M210 60H278"/><text class="sub" x="244" y="50">export</text>
<path class="line" marker-end="url(#tp1)" d="M480 60H548"/><text class="sub" x="514" y="50">import</text>
<path class="line" marker-end="url(#tp1)" d="M480 140C520 140 540 100 560 100"/>
</svg>

## Page display
- Select "Template" in the left menu.  
Or open the following URL.  
http(s)://(URL of Exment)/template  
The template screen is displayed.  
![Template screen](img/template/template1.png)  

> Note: the URLs are written without a prefix. On a site newly installed on the setup screen of v8.0, add `/app` (e.g. `http(s)://(URL of Exment)/app/template`). On a site installed before v7.2.1, add `/admin` (e.g. `http(s)://(URL of Exment)/admin/template`). A site installed with v7.2.1 to v7.3 uses them as they are. An update does not change the URLs. See [Change / delete "admin" included in URL](/additional_prefix).


## Export
Fill in the necessary items in "Export" toward the top of the page and click "Submit". A zip file containing the settings is output.  
![Template screen](img/template/template_export0.png)  

##### Template Name  
The name used inside the system. Enter it with half-width alphanumeric characters, "-" or "_".  
Use a name that does not overlap with other template files.

##### Template View Name  
Enter the template name shown on the template screen.

##### Template Description  
Enter the description shown on the template screen.

##### Thumbnail  
Upload the thumbnail shown on the template screen. The recommended size is 256px*256px.  
When you do not upload one, the "No Image" image is shown on the template screen.

##### Export Target  
Select what to put in this template. When the template is imported, the items selected here are taken into the system.  
The targets you can select are "Table", "Menu", "Dashboard", "Role group", "Workflow" and "Notify". "Table" and "Menu" are chosen at first.  
Note: "Workflow" can be selected in v7.0.0 or later.  
Note: a template holds settings only, not the data you saved. Move data with [data import and export](/data_import_export).  
![Template screen](img/template/template_export1.png)  

##### Target Tables
When "Table", "Menu", "Role group" or "Workflow" is selected in "Export Target", only the contents related to the tables selected here are exported.  
Select them when you want to make a template only from the contents related to the tables you created.  
Note: when nothing is selected, all items are exported.
![Template screen](img/template/template_export2.png)  

##### Save
When you have finished entering, click [Submit]. The template file is exported with the entered contents. The data format is a zip file.


## Import
There are currently the following three kinds of templates that can be imported.
- Templates prepared by Exment
- Templates uploaded from the screen
- Templates uploaded to the system in the past (they can be imported again)
![Template screen](img/template/template_import0.png)  

Do the import in one of the following ways.

- ##### Install Template:
A list of the templates prepared by Exment and the templates uploaded in the past is shown.  
Select the template you want to import from it.

- ##### Template upload (zip):
Upload the Exment template file you have from the screen.  
The file format is zip.

- ##### Template upload (Excel):
Upload the Excel template file you made from the screen.  
The file format is xlsx.  
Note: for details, see ["Excel template"](#import-excel).

##### Save  
After doing one of the above, click "Submit". The selected template, or the uploaded template, is imported into the system.  
The information of the tables, forms, views, dashboards and so on defined in the template is installed in the system.

From v8.0.0, when the import creates tables in physical columns, those tables are being prepared until the import ends. A page or API request that reads or writes their data during the import gets HTTP 503 with a `Retry-After` header. They can be used once the import ends (see [Feature Management](/feature)).<!-- 要確認: #3325 open -->


### Plugins in templates (v8.0.0 or later)
When "Plugins in templates" (`template_plugins`) is turned on in [Feature Management](/feature) (off at first):

- **Export**: choose the plugins the tables use (event plugins and so on). They are put in the zip.
- **Import**: the plugins in the zip are listed. They are installed only when a system administrator checks "Install the plugins too" and confirms the list (signed official plugins too). With the command: `php artisan exment:template-import (zip file) --with-plugins`.
- A plugin is a program that runs on the site. Install plugins that are not signed only from a template you trust.
- Nothing is installed where plugin uploads are off (`EXMENT_PLUGIN_UPLOAD_ENABLED=false`). The import says which plugins were left out.
- A plugin whose version on the site is the same or newer is not installed again.

### Bundled template: Request pack
(From v7.2.1) A template that adds approval requests (ringi), expense claims, business trip requests, payment requests and leave requests, together with an approval workflow. Select "Request pack" in "Install Template" and import it.

| What it adds | Contents |
|---|---|
| Tables | Approval request (ringi), Expense claim (lines: date, account, paid to, amount, receipt; from v7.3.0 also a **total** of the lines), Business trip request, Payment request, Leave request |
| Workflow "Requests and approvals (standard)" | Shared by the five requests. "下書き" (Draft) → [申請] (Apply) → "申請中" (Applying) → [承認] (Approve) → "承認済み" (Approved; it can no longer be edited) / [差し戻し] (Send back; comment required) → "差し戻し" (Sent back) → [再申請] (Apply again) → "申請中" (Applying) |
| Role groups | Applicants (make and edit their own requests), Approvers (see all requests) |
| Menu | Requests & approvals ▸ Pending tasks, Approval request (ringi), Expense claim, Business trip request, Payment request, Leave request |

#### After importing
1. In "Role group", put the staff who make requests in **Applicants** and the people who approve in **Approvers**.
2. The "Requests & approvals" menu is shown only to the applicants and approvers (and system administrators) ([Role groups that see it](/menu?id=role-groups-that-see-it)). Right after importing there are no applicants, so it is shown only to system administrators.

#### From a request to its approval
1. An applicant makes an "Approval request (ringi)" or another request, saves it, and presses [申請] (Apply). At this time, the applicant **chooses the person who approves**.
2. It goes into the "Pending tasks" of the chosen person. That person looks at the contents and presses [承認] (Approve) or [差し戻し] (Send back).
3. When it is sent back, the applicant fixes it and presses [再申請] (Apply again).

Note: the approver is chosen at the time of the request. It is not decided by role group (the permissions of a workflow are decided by user, organization, created user or column). To have fixed people approve, change who executes the "承認" (Approve) and "差し戻し" (Send back) actions in "[Workflow](/workflow_setting)".  
Note: the tables, forms and workflow can be changed in the same way as ordinary custom tables and workflows.

### Bundled template: Sales pack
(From v7.3.0.) Customers, deals, quotes and contracts. Import "Sales pack" from "Install template".

| What it adds | Contents |
|---|---|
| Tables | Customers (lines: contacts), deals (stage: lead → proposal → quote → won / lost, expected amount, expected close date, probability), quotes (lines: item, quantity, unit, unit price, amount), contracts (start, end, auto renewal, amount, document) |
| Calculation | The **amount** of a quote line is quantity × unit price; the **total** of a quote adds up its lines (filled in as you type) |
| Role group | Sales (see, make and edit everything) |
| Menu | Sales & customers ▸ Customers, Deals, Quotes, Contracts (shown only to Sales and system administrators) |

Note: from v7.3.2 the sales pack also has activities, items, orders, delivery notes, invoices, receipts and scheduled invoices (orders, delivery notes, invoices and scheduled invoices with lines).

After importing, put the sales staff in **Sales** in "Role Group".

### Bundled template: Asset pack
(From v7.3.0.) A register of assets and equipment, requests to buy, move or dispose of them, stocktaking and lending.

| What it adds | Contents |
|---|---|
| Tables | Assets (asset no., category, location, managing department, user, purchase date and price, status, photo), asset requests (purchase / transfer / disposal), stocktaking (lines: asset, result found / missing / damaged), lending (lent on, due, returned on) |
| 2D barcodes | The asset table uses 2D barcodes (QR). Make them with [二次元バーコード新規作成] on the list and stick them on the assets; scanning one opens its asset ([2D barcode](/2d_barcode)) |
| Workflow "資産の申請（標準）" | Asset requests only. The same flow as the Request pack; the approver is chosen when submitting |
| Role groups | Asset managers (see, make and edit everything), Asset users (see assets and lending, make asset requests) |
| Menu | Assets ▸ Assets, Asset requests, Stocktaking, Lending (shown only to the two role groups and system administrators) |

※An approved request does not change the status of the asset by itself; an asset manager updates it.

### Bundled template: HR pack
(From v7.3.0.) A staff list and the procedures for joining, leaving and transfers.

| What it adds | Contents |
|---|---|
| Tables | Staff (staff no., user, department, position, employment type, joined on, extension, work location, status active / on leave / left), joining & leaving (type, person, date, status to do / in progress / done; lines: task, assignee, due, done) |
| Role groups | HR & general affairs (see, make and edit everything), Staff (see the staff list) |
| Menu | HR & general affairs ▸ Staff, Joining & leaving (shown only to the two role groups and system administrators) |

The staff list is a table of its own linked by a "User" column; no column is added to the login users. For someone without a user yet (before joining), write the name in "Person".

<h3 id="import-excel"><a href="#import-excel" data-id="import-excel" class="anchor"><span>Import - Excel template</span></a></h3>

You can fill in the necessary items in an Excel template file and import table settings and so on.  
Unlike creating them one by one on the screen, several tables and so on can be created at once.

![Template screen](ja/img/template/template_import_excel1.png)  


#### How to do it
- Download the [Excel template file](https://exment.net/downloads/template/exment_template.xlsx) and open it.

- Enter the setting values in the template file. The settings and the matching sheet names are as follows.
    - Custom table: custom_tables
    - Custom column: custom_columns
    - Custom table (extended settings): custom_column_multisettings
    - Relation settings: custom_relations
    - Menu: admin_menu

- After filling it in, select the Excel file you made in the "Upload (Excel)" item of the template screen and upload it.

![Template screen](ja/img/template/template_import_excel2.png)  

#### Notes
- At present, the following settings can be imported with an Excel template file. Set the other settings (forms, views and so on) from the screen.
    - Custom table
    - Custom column
    - Custom table (extended settings)
    - Relation settings
    - Menu

- Among custom columns, the "Calc Formula" setting is not supported.  
Do this setting from the screen.

- <span class="red">To add "User" and "Organization" columns as custom columns, write "user" and "organization" in column D "column_type" (column type) of the sheet "custom_columns".</span>  
When column D "column_type" is "select_table" and column AD "options.select_target_table_name" (the target table name of the options) is "user" or "organization", it does not work correctly.  
If you have already imported it that way, do the update on the [page of the fix steps](/ja/patch/select_table_user_org) (Japanese).

- Do not change the sheet names of the Excel file. Also, do not add Excel columns.  
(Adding sheets is no problem.)

- At present, the import process does not do validation (checking of the entered contents).  
We recommend trying it in a test environment first and then importing it into the production environment.

#### Template and sample
- [Excel template file](https://exment.net/downloads/template/exment_template.xlsx)

- [Excel template file - sample](https://exment.net/downloads/sample/template/exment_template_sample.xlsx)

## Example: move customer tables to another Exment
1. On the source Exment, open "Template".
2. Under "Export", enter:
   - Template name: `customer_manage`
   - Template display name: Customer management
   - Export Target: "Table" and "Menu"
   - Export target tables: "Customer" and "Customer contact"
3. Press [Submit]. A zip file is downloaded.
4. On the target Exment, open "Template", choose the zip in "Template upload (zip)" under "Import", and press [Submit].
5. The tables "Customer" and "Customer contact", with their columns, forms and views, and the menu are made. Role groups were not included, so give rights in [role groups](/role_group).

## Common problems
| Problem | Where to look |
| --- | --- |
| The import did not bring any data | A template holds settings only. Move data with [data import and export](/data_import_export) |
| A table with the same name exists | Importing adds the settings to the table with the same table name. Try it in a test environment first |
| Some settings are missing after the import | Set the items in the "not imported" list on the screen by hand |
| The Excel template gives an error | Did you change sheet names or columns? Make "calculation" columns on the screen (see the notes above) |
| Other users cannot open an imported table | Give rights in [role groups](/role_group) |

## Next
- [Menu](/menu)
- [Role groups and permissions](/role_group)
