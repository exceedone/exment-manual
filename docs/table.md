# Custom table settings
In Exment, data is kept and managed in "custom tables". You make a table for each thing you want to manage, such as customers, quotations and tasks.  
This page explains how to make, change and delete a table, and the settings of each table (the features that can be used with its data, permissions and so on).

- **When you make a table for the first time**: follow [Example: make a customer table](#example-make-a-customer-table) below.
- To look up what an item means: [Details of setting items](#details-of-setting-items)
- Settings that use several columns, such as the duplicate check and the text shown in search suggestions: [Extended settings](#extended-settings)

Tables are made by system administrators, and by people who have the "Table" permission in a role group.

## How tables, columns, forms and views fit together
A table has columns, forms and views. After you make a table, set them up in this order.

<svg class="flow has-tall" viewBox="0 0 760 300" role="img" aria-label="How a table, its columns, forms, views and data fit together">
<title>A table holds columns. A form places columns on the entry screen, a view places columns on the list. Data entered with a form is seen in a view</title>
<defs><marker id="tb1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="10" y="10" width="300" height="280" rx="10"/><text class="left" x="26" y="32">Custom table (e.g. Customer)</text>
<rect class="box main" x="30" y="50" width="260" height="96" rx="8"/><text x="160" y="72">Custom columns</text><text class="sub" x="160" y="98">name, phone, owner...</text><text class="sub" x="160" y="120">type and input rules of each item</text>
<rect class="box" x="30" y="170" width="260" height="96" rx="8"/><text x="160" y="192">Data</text><text class="sub" x="160" y="218">each customer</text><text class="sub" x="160" y="240">attachments, comments, history</text>
<rect class="box" x="450" y="30" width="300" height="80" rx="8"/><text x="600" y="56">Custom form</text><text class="sub" x="600" y="82">entry screen: which columns, what layout</text>
<rect class="box" x="450" y="190" width="300" height="80" rx="8"/><text x="600" y="216">Custom view</text><text class="sub" x="600" y="242">list: which columns, which filters</text>
<path class="line" marker-end="url(#tb1)" d="M290 80H448"/>
<path class="line" marker-end="url(#tb1)" d="M290 120C370 120 370 230 448 230"/>
<path class="line" marker-end="url(#tb1)" d="M600 110V150H160V168"/>
<text class="sub" x="380" y="142">enter</text>
<path class="line" marker-end="url(#tb1)" d="M290 250H448"/>
<text class="sub" x="370" y="266">see</text>
</svg><svg class="flow-tall" viewBox="0 0 360 381" role="img" aria-label="How a table works"><rect width="360" height="381" rx="12" fill="#ffffff"/><rect x="14" y="14" width="332" height="80" rx="10" fill="#eef4ff" stroke="#127f8e" stroke-width="1.5"/><text x="26" y="39" font-size="16" fill="#0f2150" font-weight="700">Custom form</text><text x="26" y="61" font-size="14" fill="#0f172a">The entry screen</text><text x="26" y="82" font-size="14" fill="#0f172a">Which columns, in which order</text><path d="M180 97V109" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 107h14l-7 9z" fill="#0f2150"/><text x="194" y="111.0" font-size="14" fill="#0f2150" font-weight="700">Enter</text><rect x="14" y="118" width="332" height="59" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><text x="26" y="143" font-size="16" fill="#0f2150" font-weight="700">Custom table (e.g. Customer)</text><text x="26" y="165" font-size="14" fill="#0f172a">Where the data is kept</text><rect x="14" y="183" width="161" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><text x="26" y="208" font-size="16" fill="#0f2150" font-weight="700">Custom column</text><text x="26" y="230" font-size="14" fill="#0f172a">Items such as</text><text x="26" y="251" font-size="14" fill="#0f172a">name and phone</text><rect x="185" y="183" width="161" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><text x="197" y="208" font-size="16" fill="#0f2150" font-weight="700">Data</text><text x="197" y="230" font-size="14" fill="#0f172a">One customer each</text><text x="197" y="251" font-size="14" fill="#0f172a">(1 row = 1 record)</text><path d="M180 266V278" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 276h14l-7 9z" fill="#0f2150"/><text x="194" y="280.0" font-size="14" fill="#0f2150" font-weight="700">See</text><rect x="14" y="287" width="332" height="80" rx="10" fill="#eef4ff" stroke="#127f8e" stroke-width="1.5"/><text x="26" y="312" font-size="16" fill="#0f2150" font-weight="700">Custom view</text><text x="26" y="334" font-size="14" fill="#0f172a">The list screen</text><text x="26" y="355" font-size="14" fill="#0f172a">Which columns, on which conditions</text></svg>

| Order | Setting | Page |
| --- | --- | --- |
| 1 | Make the table (this page) | Custom table |
| 2 | Add the items (columns) | [Custom columns](/column) |
| 3 | Link it to other tables (when needed) | [Relation settings](/relation) |
| 4 | Arrange the entry screen | [Custom form](/form) |
| 5 | Make the ways to see the list | [Custom view](/view) |
| 6 | Decide who can use it | [Role groups](/role_group) |

> You can also make a table, its columns, a form and a view together by placing parts on a screen ([Studio](/studio)).
> For common work, a [template](/template) saves you from building it from scratch.

## Example: make a customer table
This example makes a "Customer" table and enters one record.

<div><svg class="flow-tall" viewBox="0 0 360 582" role="img" aria-label="Make the first table and enter one record"><rect width="360" height="582" rx="12" fill="#ffffff"/><rect x="14" y="14" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="34" r="13" fill="#1d5fd6"/><text x="36" y="39" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">1</text><text x="58" y="39" font-size="16" fill="#0f2150" font-weight="700">Make a new table</text><text x="58" y="61" font-size="14" fill="#0f172a">"Custom Table" in the left menu</text><text x="58" y="82" font-size="14" fill="#0f172a">→ [New] at the top right</text><path d="M180 97V109" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 107h14l-7 9z" fill="#0f2150"/><rect x="14" y="118" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="138" r="13" fill="#1d5fd6"/><text x="36" y="143" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">2</text><text x="58" y="143" font-size="16" fill="#0f2150" font-weight="700">Enter the names</text><text x="58" y="165" font-size="14" fill="#0f172a">Table Name: customer</text><text x="58" y="186" font-size="14" fill="#0f172a">Table View Name: Customer</text><path d="M180 201V213" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 211h14l-7 9z" fill="#0f2150"/><rect x="14" y="222" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="242" r="13" fill="#1d5fd6"/><text x="36" y="247" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">3</text><text x="58" y="247" font-size="16" fill="#0f2150" font-weight="700">Show it in the menu and save</text><text x="58" y="269" font-size="14" fill="#0f172a">Set "Add Menu" to YES</text><text x="58" y="290" font-size="14" fill="#0f172a">→ press [Save]</text><path d="M180 305V317" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 315h14l-7 9z" fill="#0f2150"/><rect x="14" y="326" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="346" r="13" fill="#1d5fd6"/><text x="36" y="351" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">4</text><text x="58" y="351" font-size="16" fill="#0f2150" font-weight="700">Add columns</text><text x="58" y="373" font-size="14" fill="#0f172a">[New] → customer name, phone ...</text><text x="58" y="394" font-size="14" fill="#0f172a">Column type: "One-Line Text"</text><path d="M180 409V421" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 419h14l-7 9z" fill="#0f2150"/><rect x="14" y="430" width="332" height="80" rx="10" fill="#eef4ff" stroke="#127f8e" stroke-width="1.5"/><circle cx="36" cy="450" r="13" fill="#127f8e"/><text x="36" y="455" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">5</text><text x="58" y="455" font-size="16" fill="#0f2150" font-weight="700">Enter one record</text><text x="58" y="477" font-size="14" fill="#0f172a">"Customer" in the left menu → [New]</text><text x="58" y="498" font-size="14" fill="#0f172a">→ enter the values and [Save]</text><text x="14" y="534" font-size="14" fill="#0f172a">The alphanumeric names and the column</text><text x="14" y="555" font-size="14" fill="#0f172a">types cannot be changed later.</text></svg></div>

**1. Open the screen to make a table**

Open "Settings: Data & Screens" → "Custom Table" in the left menu and press [New] at the top right (on sites used since older versions, "Admin Setting" → "Custom Table").

**2. Enter the names**

| Item | Value |
| --- | --- |
| Table Name | `customer` (cannot be changed later) |
| Table View Name | `Customer` |

![The screen to make a custom table: "Table Name" and "Table View Name" at the top](img/table/table_new2.png)

**3. Show it in the menu and save**

Go down the screen, set "Add Menu" to YES and press [Save]. You can leave the other items as they are.  
After saving, the "Custom Column" screen opens.

**4. Add columns**

Add these columns one by one with [New] at the top right.

| Column name | Column view name | Column type | Other settings |
| --- | --- | --- | --- |
| `customer_name` | Customer name | One-Line Text | Required; Index Enabled set to YES |
| `tel` | Phone | One-Line Text | |
| `owner` | Owner | User | Show an "assign to me" button |

If you set "Add to the Default Form" and "Add to the Default View" to YES, the column appears on the entry screen and in the list right away.

**5. Enter one record**

Open "Customer" in the left menu and press [New] at the top right. Enter the customer name and so on, and press [Save].  
When the list has one more row, you are done.

Note: if "Customer" is not in the left menu, reload the browser.

**What to do next**

- Change how the list looks: [Views](/view)
- Decide who can use it: [Role groups](/role_group)
- Enter data from Excel or CSV at once: [Import and export of data](/data_import_export)

## List
Press "Custom Table" in the menu (the URL is `/table`).
On a newly installed site it is under "Settings: Data & Screens"; on a site used since an older version it is under "Admin Setting".
The list of the custom tables that exist now appears.

The icons at the right of each row open these screens:

| Icon | Opens |
| --- | --- |
| Pencil | Edit the table |
| Gears (Extended Settings) | [Extended settings](#extended-settings) |
| List (Custom Column) | [Custom columns](/column) |
| Database (Data List) | The data list of the table |
| Copy (This Table's Copy) | [Copy a table](#copy-a-table) |

The other settings (forms, views, relations and so on) open from "Table Detail Setting" at the top right, after you select one row.

![Custom table screen](img/table/table_grid.png)

Note: "Basic information", "User", "Organization", "Notification template", "Email sending history", "Notice"  
These tables are there from the time Exment is installed.  
Tables imported by a template also appear in this list.  

## Create New

- Press the [New] button at the top right of the list screen.
![Custom table screen](img/table/table_new1.png)  
  
- The table creation screen appears. Enter the necessary items. The items are explained in "Details of setting items" below.
![Custom table screen](img/table/table_new2.png)

## Details of setting items

#### Table name (alphanumeric) ※ required
- The name of the table. (Examples: user, information, estimate)  
- The alphanumeric name decided here is used in the URL when the table is opened and so on. (Example: http(s)://(Exment URL)/data/user)  
- You can use half-width alphanumeric characters and the symbols "-" and "_".
- A table name used by another table cannot be used.  
- The table name must be 30 characters or less and must begin with a letter.  
- It can be decided only when the table is newly made. It cannot be changed after saving.  

> Note: the URLs are for the default without "/admin" (a site newly installed with v7.2.1 or later). If `ADMIN_ROUTE_PREFIX` in `.env` has a value (a site installed with an older version has "admin"), add it after the URL of the site (e.g. `http(s)://(Exment URL)/admin/data/user`). For details, see [Change / delete "admin" included in URL](/additional_prefix).

![Custom table screen](img/table/table_detail1.png)

####  Table display name ※ required
- The name shown on the screen. Japanese can also be used. (Examples: User, Notice, Quotation)  

![Custom table screen](img/table/table_detail2.png)  

#### Names in other languages (v7.3.0 or later)
The table settings page has the field "Names in other languages", with one field for each language a user can choose (not the language of the site).  
A user who has chosen a language sees the name in that language. When it is empty, the name entered above is shown.  
See [Names in each language](/name_locales).

#### Description
- A description of the table.

![Custom table screen](img/table/table_detail3.png)
- The description you enter is shown to the right of the table display name on the data screen, as in the image below.  

![Custom table screen](img/table/table_detail3_sample.png)

#### Display order
- The display order on the list screen of the custom table settings.  
- Enter a half-width number, or set the number with the [-] [+] buttons on the left and right.

![Custom table screen](img/table/table_detail4.png)

#### Color
- Decide the color of the table. This color is used in search suggestions and so on.

![Custom table screen](img/table/table_detail5.png)

- Press the current color, and the screen for choosing a color appears.

![Custom table screen](img/table/table_detail5_choice.png)

#### Icon
- Decide the icon of the table. This icon is shown in the menu and in search results.  

![Custom table screen](img/table/table_detail6.png)

- Press the current icon, and the screen for choosing an icon appears.

![Custom table screen](img/table/table_detail6_choice.png)

#### Searchable
- Decide whether this table is a target of the search when you [search](/search) from the search bar. The default is YES.  
Set it to NO when you do not want it in the search results, for example for a table you want to keep hidden.


![Custom table screen](img/table/table_detail7.png)

#### Use ID for labels
- In the search suggestions shown in the search bar, the ID of the data can be put at the head of the label. See [Heading display column setting](/table?id=heading-display-column-setting) for details. The default is NO.  


![Custom table screen](img/table/table_detail8.png)

#### Only one can be registered
- Set it to YES for a table where only one data can be saved, not many. The default is NO.  

![Custom table screen](img/table/table_detail9.png)

#### Use attachments
- Set it to YES to let users upload [attachments](/data_details?id=attachment) to the data of the table. The default is YES.  

![Custom table screen](img/table/table_detail10.png)

#### Use comments
- Set it to YES to let users write [comments](/data_details?id=comment) on the data of the table. The default is YES.  

![Custom table screen](img/table/table_detail11.png)

#### Use data change history
- Set it to YES when you want to keep, as revisions (history), who updated the data and with what content. The default is YES.  

![Custom table screen](img/table/table_detail12.png)

#### Change history version number
- When "Use Data Revision" is YES, enter as an integer how many change histories are kept (the number of versions).  
If you enter "200", the first change history is deleted at the 201st update. The default is 100; you can enter 0 to 500.  

![Custom table screen](img/table/table_detail13.png)

#### Days to keep deleted data
- Enter, as a number, how many days after deletion the data is deleted for good. Empty or 0 means it is never deleted automatically. The default is empty.
- When you enter days, data deleted more than that many days ago is saved in an archive and then deleted for good every night.
- User, organization, comment and document tables do not have this setting.
- For details, see [Trash](/trash).

Note: available in v7.3.0 and later.

#### Data Submit Redirect
- Which screen opens after data of this table is saved, by default: "Match system settings", "List", "View", "Continue editing" or "Continue creating". The default is "Match system settings".
- The default for the whole system is set in [System settings](/system_setting#data-submit-redirect). On the data entry screen, the user can still choose each time.

#### Optimize list display
- When YES, the data list screen is shown first, and its rows are loaded automatically after that. For a table with many data or many columns, it shortens the time until the list screen appears. The default is NO.
- It is a setting that draws the rows later. It does not reduce the queries to the database.
- The setting applies when you open the data list again.

![Optimize list display](ja/img/table/table_lazy_grid.png)

Note: available from v7.1.0.

#### Editable by all users

> For an overview of table permissions, please see the [Overview of Roles / Permissions in Exment](/permission) page first.

- When YES, all users can edit all the data of this table. You no longer need to give permissions to each user. The default is NO.  

![Custom table screen](img/table/table_detail14.png)

#### Visible to all users

> For an overview of table permissions, please see the [Overview of Roles / Permissions in Exment](/permission) page first.

- When YES, all users can view all the data of this table. You no longer need to give permissions to each user. The default is NO.  

Note: when Exment is installed, only the "Notice" table has "All Users Can View" set to YES at first. This is so that all users can view the notices.  
On the other hand, only administrators can edit the notices.

![Custom table screen](img/table/table_detail15.png)

#### Available to all users

> For an overview of table permissions, please see the [Overview of Roles / Permissions in Exment](/permission) page first.

- When YES, all users can refer to all the data of this table. You no longer need to give permissions to each user. The default is NO.  

Note: when only "All Users Can Access" is YES, the table cannot be shown in the menu or on the list screen, but it can be referred to from other tables.  

Example: the "Consumption tax" table does not need to show its list screen to general users, but they need to choose "Consumption tax" as an option. For such a table, set "All Users Can Access" to YES.  

![Custom table screen](img/table/table_detail16.png)

#### Viewable with permissions of parent data

> For an overview of table permissions, please see the [Overview of Roles / Permissions in Exment](/permission) page first.

- When YES, the data can be viewed with the permissions of the parent data (1:N). However, the user must have a permission on this table itself, such as viewing as a person in charge. The default is NO.  

Note: this option is shown only for the child table of a 1:N relation.  

Note: even with the edit permission of the parent data, the child data cannot be edited. It can only be viewed.  

![Custom table screen](img/table/table_detail19.png)

#### Need Edit permission for parend data

> For an overview of table permissions, please see the [Overview of Roles / Permissions in Exment](/permission) page first.

- When YES, the edit permission of the parent data (1:N) is needed to edit the data of this table. The default is YES.  

Note: this option is shown only for the child table of a 1:N relation.  

![Custom table screen](img/table/table_detail20.png)

#### Add to menu
- When YES, the table is added to the menu together with saving the table. The default is NO.  

Note: this item appears only when the table is newly made. To change the menu settings after it is added to the menu, do it on the [Menu](/menu) screen.  

![Custom table screen](img/table/table_detail17.png)

#### Parent menu to add to
- This item appears when "Add Menu" is YES. Select the name of the menu that becomes the parent of the menu to add.  

Example: when you newly make a "Manual" table and select "Admin Setting" as the parent menu, the menu of the "Manual" table is made at the bottom inside "Admin Setting", as in the images.

![Custom table screen](img/table/table_detail17_sample.png)
![Custom table screen](img/table/table_detail17_sample2.png)

#### Add to notification
- When YES, a notification setting is added together with saving the table. It is a setting that sends an in-system notification to the users with permission when data is created, updated or shared and when a comment is written.  

Note: this item appears only when the table is newly made. To change the notification settings after it is added, do it on the [Notification](/notify) screen.  ![Custom table screen](img/table/table_detail18.png)

## Save
- Press the [Save] button. The settings are saved, and the table is made with them.

- When you newly made a table, the screen changes to the [custom column list screen](/column) after saving.  
Go on to register custom columns.

## Edit
- In the custom table list, press the [Edit] button of the table you want to change.  
The screen changes to the edit screen, where you can change the settings.  

![Custom table screen](img/table/table_edit.png)


## Delete
- When you want to delete a table, first open the edit screen by the same steps as "Edit" above.

- Next, press the [Delete] button at the top right of the edit screen.  

![Custom table screen](img/table/table_delete.png)  

- A confirmation screen like the image below appears. Enter delete me in the text area and press the [Confirm] button, and the table is deleted.  
**<span style="color: red; ">Note: however, tables of the following kinds cannot be deleted.<br />- Tables installed by the system<br />- Tables set as the child of a relation</span>**

![Custom table screen](img/table/table_delete2.png)

## Copy a table
You can make a new table from an existing one. This helps when you need several similar tables.

1. In the custom table list, press the copy icon ("This Table's Copy") in the row of the table to copy.
2. On the "Copy custom table" screen, enter the new "Table Name" (up to 30 characters) and "Table View Name" (up to 40 characters).
3. To copy the views and forms too, set "Include custom view" and "Include custom form" to YES.
4. Press [Submit].

- The normal settings, the extended settings and the custom columns are copied. Views and forms are copied only when you choose them.
- Relations, workflows, notifications, permissions and the other settings are not copied. Set them by hand afterwards.
- Views that use items of relations or workflows, and user views, are not copied. Child table blocks of forms, form priority settings and public forms are not copied either.
- System master tables, such as "User" and "Organization", cannot be copied.


## Extended settings
Here you make the settings that use several columns of a table (the duplicate check, comparing columns, the heading, automatic sharing of data and so on).

- In the custom table list, press the [Extended Settings] button of the table you want to set.  

- The screen changes to the setting screen.

![Custom table screen](img/table/table_extended_setting1.png)  



### Composite unique key setting
When several columns together are made a unique key (a combination that may not be duplicated), saving the same combination of values twice is prevented when new data is added.  

- Select two or three columns whose combination you want to keep from being duplicated.
- When new data is added, it is an error if, for all the selected columns, the values to be saved are the same as values already saved.  

Example: when "Next scheduled date" and "Name" are the unique key as in the image below, the same name cannot be saved several times for the same next scheduled date.  
![Custom table screen](img/table/table_extended_setting2.png)

Note: when you want to prevent duplicates in one column only, set Unique of that column to YES in the [custom column settings](/column).

Note: with a 1:N relation (see [Relation settings in Exment](/relation)), when you set a composite unique key on the child table, the parent table can also be selected as one of the unique keys.  
This way, duplicates are checked only inside the same parent data.

### Compare two columns
Two columns are compared when data is created and updated. The data can be saved only when the values of the columns meet the condition you set. When they do not, an error message is shown.  
You can use it in cases like the following.  

- It can be saved only when the "start date" is on or before the "end date".
- It can be saved only when the value of "X" is greater than or equal to the value of "Y".
- It can be saved only when the "person in charge" and the "checker" are different.

![Compare two columns](img/table/compare1.png)    

#### Handling when not entered
When one or both of the items are not entered, the result depends on the selected condition.  
Here, "true" means it can be saved and "false" means it is an error.

- **Match at A and B**: true when both values are not entered. false when only one of them is not entered.
- **Not Match at A and B**: true when only one of the values is not entered. false when both are not entered.
- **Others**: <span class="red">always true.</span> This is because dates and numbers usually cannot be compared when a value is empty.  
If you do not want them left empty, make them required in the custom column settings or the custom form settings.

#### Handling by column type
- The size comparisons (A is greater than B, A is less than B, A is greater than or equal to B, A is less than or equal to B) can be done only with the following column types.
    - Integer
    - Decimal
    - Currency
    - Date
    - Time
    - Date and Time

- When you try a size comparison with other column types, it is always true.

- When the column types are not the same, sizes cannot be compared (for example "Integer" and "Date and Time"). Strictly, this should be an error when this setting is saved.  
However, at present this check is not done at saving. Select two columns whose types fit.

#### Other
- When you want a comparison of the values of three or more columns, a comparison with special conditions, a comparison with the values of another table and so on, make a [validation plugin](/plugin_quickstart_validate).



<a id="headline-display-column-setting"></a>

### Heading display column setting
This setting decides from which columns' values the text (heading) shown in the suggestions of the search bar and in lists of options is made.  
  
For example, suppose there is a table called "Customer information" like the one below.  
The customer information table has columns such as "Customer code", "Customer name", "Phone number" and "Email address".  
![Heading display column setting](img/table/label1.png)    

When you enter a search word in the search bar, search suggestions appear.  
Suppose you want the suggestions shown like this.  
"(Customer code) (Customer name)"  
![Heading display column setting](img/table/label2.png)    
  
In that case, on the extended settings screen of the custom table, register the columns you want in the heading as follows.  
![Heading display column setting](img/table/label3.png)  
  
With this, when you enter text in the search bar at the top of the page, the suggestions appear as follows.  
The text of a suggestion follows the order of the columns registered from the top on the extended settings screen.  
![Heading display column setting](img/table/label5.png)  
  
When you also want to show the "Email address", add the "Email address" column.  
![Heading display column setting](img/table/label4.png)  
![Heading display column setting](img/table/label6.png)  
  
The custom table settings also have the item "Use ID as Label".
![Heading display column setting](img/table/label7.png)  
When this is YES, the text "#(id)" is added at the head of the label.  
![Heading display column setting](img/table/label8.png)  

#### Other
- When this heading display column setting is not registered, the value of the first column of the custom column settings is shown.
- When the value of the first column of the custom column settings is empty, the ID is shown.
- The ID can be added only at the head of the label. It cannot be added in other places.  



<a id="data-share-setting"></a>

### Data automatic sharing settings

> For data sharing settings, first check the [Overview of Roles / Permissions in Exment](/permission) page.

When data is saved, it can be shared automatically with the organizations and users in the values of its columns.  
You can use it in cases like the following.  

- When data of "Contract information" is newly created, the edit permission is added automatically to the user assigned in the column "Main person in charge".  
- When data of "Contract information" is updated, the view permission is added automatically to the organization assigned in the column "Related organization".  
- When data of "Task management" is newly created, the edit permission is added automatically to the user assigned in the column "Person in charge".  

Note: the custom table needs, beforehand, a column whose column type is "User" or "Organization".

#### Example  
When the "Customer management" table has column settings like these,

![Custom table screen](img/table/table_extended_share3.png)

make the setting 'At "Created", add the "Edit" permission to the user assigned in the column "Person in charge"'.
![Custom table screen](img/table/table_extended_share1.png)

After that, when data whose person in charge is the user "user1" is newly created,
![Custom table screen](img/table/table_extended_share2.png)

this data is shared with the user "user1" with the edit permission.

![Custom table screen](img/table/table_extended_share4.png)

#### Setting method

- ##### Trigger
The timing at which the data is shared.  
You can select "Created" or "Updated".  

- ##### Target column
The user or organization the data is shared with.

- ##### Target authority
Select whether to share with the edit permission or the view permission.


#### Share sync settings
With the first settings, when the trigger is "Updated", changing the user or organization of the target column does not remove the sharing with the user or organization that was there before; the data stays shared with them.  

![Custom table screen](img/table/table_extended_share5.png)

By changing the setting, the users and organizations other than "the users and organizations in the column" and "the user who updated" can be removed from the sharing when the data is updated.

![Custom table screen](img/table/table_extended_share6.png)

To do so, set "Sync automatic data Sharing settings When Updating" in the option settings to YES.

![Custom table screen](img/table/table_extended_share7.png)


### Non-executable setting from the screen

Set this when you do not want creating, editing and deleting data, or import and export, to be done from the screen.  
When it is set, those buttons no longer appear on the screen.  

- The "Cannot changed from display" item is shown.

![Change / Non-executable setting from screen](img/table/ignore2.png)  

- Setting example: when "Export" is hidden

![Change / Non-executable setting from screen](img/table/ignore3.png)  

![Change / Non-executable setting from screen](img/table/ignore1.png)  

### System values display position

Decide where the system values are shown on the data edit screen and the data detail screen.  
You can select from "Adjust to system settings", "Displayed at the top", "Displayed at the bottom" and "Hide". (The initial value is "Adjust to system settings")  
Note: the display position for the whole system can be changed in the system settings.  

![System values display position](img/table/system_display1.png)  

### Screen transition when row is clicked

Decide which screen opens when a row is pressed on the data list screen.  
You can select from "Match Default", "Data Edit", "Data Detail" and "No transition". (The initial value is "Match Default")  
Note: the default for the whole system is "Data Detail", but it can be changed by setting values in .env (`EXMENT_GRIDROW_SELECT_EDIT`, `EXMENT_GRIDROW_SELECT_DISABLED`. [Setting values](/config?id=list-grid)).  

![Screen transition when row is clicked](img/table/row_click1.png)  

<a id="headline-format-setting"></a>

### Heading format settings
> This setting appears only if you have enabled [expert mode](/additional_expert).

With parameter variables, you can decide the value shown as the heading in a free form.  

- Enable expert mode and open the extended settings screen.

- The "Headline format string" input item is shown.  

![Heading format column setting](img/table/label_format1.png)  

- To show values saved in the data in the heading, use [parameter variables](/params).  
Example: to show "User name&lt;admin@admin.admin&gt;" for user information  
${value:user_name}&lt;${value:email}&gt;  
![Heading format column setting](img/table/label_format2.png)  

- By entering it this way, you can decide the items shown in the heading.  
![Heading format column setting](img/table/label_format3.png)  


#### Other
- When this heading display format setting is set, the "Heading display column setting" is not used.

## Common problems
| Problem | Where to look |
| --- | --- |
| You want to change the table name | "Table Name" cannot be changed later; the view name can. If you really need another name, make a new table with [Copy a table](#copy-a-table) |
| A table cannot be deleted | System tables, and tables that are the child of a relation, cannot be deleted. Delete the [relation](/relation) first |
| A new table is not in the menu | Did you set "Add Menu" to YES? To add it later, use [Menu](/menu). It appears after you reload the browser |
| Other users cannot open the table | Did you give rights in a [role group](/role_group), or set "All Users Can View" or a similar option to YES? |
| The search bar does not find the data | Is "Search Enabled" YES, and is the [search index](/column#search-index) of the column YES? |
| You want to change the text shown when data is chosen | [Heading display column setting](#heading-display-column-setting) |

## Next
- [Custom columns](/column)
- [Relation settings](/relation)
