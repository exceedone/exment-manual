# Custom column management
This page is for making, changing and deleting the columns of a custom table ("custom columns"). A column is one item of the data, such as "Customer name", "Zip code" or "Address".  

- How to make a column: read "Settings screen" → "Add new column" → "Save" below, in this order.
- What types of columns there are: see "Column type" below.
- The explanation of each item: see "Entry details (common)" and "Detailed explanation of entry items (by column type)" below.

> **New to Exment?** The [example below](?id=example-add-a-status-column) uses the "Customer" table made on an earlier page. If you have not made it yet, see [Example: make a customer table](/table#example-make-a-customer-table) first.

Columns are made by system administrators and by people who have the "Table" permission for the table.

<!-- mv:columns -->
**Watch the video (53 seconds)**  
Add a column with choices to the customers table.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/columns_en.webp" width="1280" height="720" aria-label="Custom column management" style="max-width:100%;height:auto"><source src="/media/howto/columns_en.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="en" label="English" src="/docs/media/howto/columns_en.vtt?v=b1"></video>

<small>Voice: Kokoro (synthetic voice). Data and names on the screens are fictional.</small>
<!-- /mv:columns -->

## Which column type to choose

<figure class="dg" data-dg="column" role="group" aria-label="What you enter and the column type">
<div class="dg-group c-gray"><div class="dg-title"><i class="dg-i i-pencil"></i>What you want to enter</div><div class="dg-row keep">
<div class="dg-node c-teal sm h"><i class="dg-i i-idcard"></i><div class="dg-t"><b>Name</b><small>Sample Store</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm main"><div class="dg-t"><b>One-Line Text</b></div></div>
</div>
<div class="dg-row keep">
<div class="dg-node c-teal sm h"><i class="dg-i i-chart"></i><div class="dg-t"><b>Amount</b><small>120,000</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm main"><div class="dg-t"><b>Currency</b></div></div>
</div>
<div class="dg-row keep">
<div class="dg-node c-teal sm h"><i class="dg-i i-calendar"></i><div class="dg-t"><b>Due date</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm main"><div class="dg-t"><b>Date</b></div></div>
</div>
<div class="dg-row keep">
<div class="dg-node c-teal sm h"><i class="dg-i i-list"></i><div class="dg-t"><b>Fixed list</b><small>Doing</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm main"><div class="dg-t"><b>Select (From Static Value)</b></div></div>
</div>
<div class="dg-row keep">
<div class="dg-node c-teal sm h"><i class="dg-i i-table"></i><div class="dg-t"><b>Customer</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm main"><div class="dg-t"><b>Select (From Table)</b></div></div>
</div>
<div class="dg-row keep">
<div class="dg-node c-teal sm h"><i class="dg-i i-check"></i><div class="dg-t"><b>Yes or no</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm main"><div class="dg-t"><b>YES/NO</b></div></div>
</div></div>
<figcaption>Choose the column type by what you enter: short text is One-Line Text, an amount is Currency, a date is Date, a fixed list is Select (From Static Value), data of another table is Select (From Table), yes or no is YES/NO</figcaption>
</figure>

| What you want to enter | Column type |
| --- | --- |
| Short text, such as a name or a code | One-Line Text |
| Long text, such as notes | Multiple-Line Text (Text Editor when you also need bold text or tables) |
| Numbers and amounts | Integer, Decimal, Currency (to calculate from other columns, use a [calc formula](#calc-formula)) |
| Dates and times | Date, Time, Date and Time |
| One of a fixed list | Select (From Static Value); Select (Save Value and Label) when the saved value and the shown text differ |
| Data of another table (e.g. a customer) | Select (From Table) (see also how it differs from [relation settings](/relation)) |
| Yes or no | YES/NO; Select 2-value to change the saved values and the texts |
| The person or department in charge | User, Organization |
| A number given automatically | Auto Number |
| Files and photos | File, Image |

> The column name and the column type cannot be changed later. If you are not sure, try it in a test table first.

## Settings screen
- In the custom table list, check one table you want to set, and press "Table Detail Setting" at the top right.
  You can also press the list icon ("Custom Column") at the right of the row in the custom table list. The URL is `/column/(table name)`.
![Custom column screen](ja/img/column/column_grid4.png)
- Or, after selecting the table you want to set from the menu, press "Table Detail Setting" at the top right in the same way.  
Note: the setting that shows the table in the menu is needed beforehand.  
![Custom column screen](ja/img/column/column_grid5.png)
- On the Table Detail Setting screen that appears, press the icon of the custom columns.
![Custom column screen](ja/img/column/column_grid6.png)

- Now the list of the columns of that custom table appears.  
![Custom column screen](img/column/column_grid3.png)

## Add new column
- On the "Column Detail Setting" screen, press the [New] button at the top right of the page.

- The screen for adding a new custom column appears. Enter the necessary items.
![Custom column screen](img/column/column_new1.png)

## Save
After entering the settings, press [Save].

## Example: add a status column
This example adds a column to "Customer" where you choose from fixed choices. The examples on the later pages do not use this column. You can skip this example.

1. In the data list of "Customer", click the gear icon ("Table Detail Setting") at the top right and choose "Column Detail Setting".
2. Click [New] at the top right.
3. Enter `status` in "Column Name" and "Status" in "Column View Name", and choose "Select (From Static Value)" in "Column Type".
4. In "Select Choice", enter "To do", "In progress" and "Done", one on each line.
5. Set "Index Enabled" and "Add to the Default View" to YES, and press [Save].

## Edit
When you want to change a column, press the [Edit] icon (a pencil) of its row.  
![Custom column screen](img/column/column_edit.png)

## Delete
<span class="red bold">When you delete a column, the values entered in it are deleted from all the data. They cannot be restored from the screen.</span> The column in forms and views, and the settings that use it, such as the conditions, sort order and totals of views, are deleted as well.

Before you delete it, save the data with [export](/data_import_export) and take a [backup](/backup). Also check that the column is not used in calculation formulas, notifications and so on.

When you want to delete a column, press the [Delete] icon (a trash can) of its row.  
![Custom column screen](img/column/column_delete.png)
**<span style="color: red; ">Note: however, the columns installed by the system cannot be deleted.</span>**


## Column names
- Column Name (alphanumeric): the name of the column used in the system. Enter it with alphanumeric characters, "-" or "\_". It can be set only once and cannot be changed.  
**Note: the following names cannot be used.**  
id,suuid,parent_id,parent_type,created_at,updated_at,deleted_at,created_user,updated_user,deleted_user

### Column View Name
The name of the column shown on the screen.

### Names in other languages (v7.3.0 or later)
The column settings page has the field "Names in other languages", with one field for each language a user can choose (not the language of the site).  
A user who has chosen a language sees the name in that language. When it is empty, the name entered above is shown.  
See [Names in each language](/name_locales).

## Column type
The type of the column. The type chosen here decides the shape of the input field when data is entered.

> For the detailed system specification of each custom column, see the [Custom column reference](/column_reference).

#### One-Line Text
One-line text (a text box).  
![Custom view screen](ja/img/column/column_type1.png)
#### Multiple-Line Text
Multiple-line text (a text area).  
![Custom view screen](ja/img/column/column_type2.png)
#### Text Editor
Data can be entered with a text editor.
![Custom view screen](ja/img/column/column_type3.png)
#### URL
A form where a URL can be entered.  
![Custom view screen](ja/img/column/column_type4.png)
#### Email
A form where an email address can be entered.  
![Custom view screen](ja/img/column/column_type5.png)
#### Integer
A form where only integers can be entered. Also, when data is entered, [+] and [-] buttons can be shown on the left and right of the item, and clicking them moves the value up and down.  
![Custom view screen](ja/img/column/column_type6.png)
#### Decimal
A form where only decimals can be entered. When "Show as Percent" is YES, the data is shown with %.  
![Custom view screen](ja/img/column/column_type7.png)
#### Currency
A form where a currency amount can be entered. The display format can be chosen from four types (￥, 円, ＄, €).
![Custom view screen](ja/img/column/column_type8.png)
#### Date
A date form. When data is entered, the date can be changed from a calendar.  
![Custom view screen](ja/img/column/column_type9.png)
#### Time
A time form. When data is entered, the time can be changed from a clock.  
![Custom view screen](ja/img/column/column_type10.png)
#### Date and Time
A date and time form. When data is entered, the date and time can be changed from a calendar and a clock.  
![Custom view screen](ja/img/column/column_type11.png)
#### Select (From Static Value)
**Before you take out a choice that is in use:** when a record with that value is opened and saved later, the field may become empty. Until the corrected version is released, leave the choice in the settings, or correct the records that have the value before you take it out.

A form of options. It is a list of options whose value and label are the same.  
![Custom view screen](ja/img/column/column_type12.png)
#### Select (Save Value and Label)
A form of options. It is a list of options whose value and label are different.  
![Custom view screen](ja/img/column/column_type13.png)
#### Select (From Table)
A form of options. It makes options that are the items of another table.  
![Custom view screen](ja/img/column/column_type14.png)
#### YES/NO
Makes a switch between "YES" and "NO". When data is saved, YES is saved as 1 and NO as 0.  
![Custom view screen](ja/img/column/column_type15.png ':size=332')
#### Select 2-value
Makes a switch between two values. The values saved with the data can also be changed.  
![Custom view screen](ja/img/column/column_type16.png ':size=328')
#### Auto Number
Makes a value such as a UUID or a random string when the data is created.  
![Custom view screen](ja/img/column/column_type17.png ':size=479')
#### Image
A form for uploading an image.  
Note: on the data list screen and the data detail screen, an image is shown with a link. The link (a tag) has the class "image-link", so with a [plugin (script)](/plugin_quickstart_script) or a [plugin (style)](/plugin_quickstart_style) you can change the behavior or the look of the image links only.
![Custom view screen](ja/img/column/column_type18.png)
#### File
A form for uploading a file.  
![Custom view screen](ja/img/column/column_type19.png)
#### User
Options for selecting a user of the system.  
![Custom view screen](ja/img/column/column_type20.png)
#### Organization
Options for selecting an organization of the system.
Note: you can choose it only when "[Use organizational management](/system_setting#use-organizational-management)" is YES in the system settings.
![Custom view screen](ja/img/column/column_type21.png)

## Entry details (common)
- ##### Column Name (alphanumeric)
The name of the column used in the system. Enter it with alphanumeric characters, "-" or "_". It can be set only once and cannot be changed.  
**Note: the following names cannot be used.**  
id,suuid,parent_id,parent_type,created_at,updated_at,deleted_at,created_user,updated_user,deleted_user

- ##### Column View Name
The name of the column shown on the screen.

- ##### Column Type
From the [list of column types](/column?id=column-type), select the column used for entering data.

- ##### Required
Choose whether this column is required. When YES, it is a required item on the data entry screen, and an error appears if it is not entered.  

- ##### Index Enabled
See "[Search index](/column?id=search-index)" below.  

- ##### Freeword Search Target
Shown when Index Enabled is YES.  
See "[Freeword Search Target](/column?id=freeword-search-target-detail)" below.  

- ##### Unique
When YES, a value that is the same as another data cannot be saved when data is saved. When you want to prevent duplicates by a combination of several columns, see [Composite unique key setting](/table?id=composite-unique-key-setting).  

- ##### Input Only Once
When YES, the column can be entered only when the data is newly added. When the data is edited, it is only shown.

- ##### Default Value
The value put in the input field from the start.  

- ##### PlaceHolder
The text shown in pale letters while the input field is empty (the placeholder).  

- ##### Help
The content shown under the input field as an explanation.

- ##### Order
Sets the display order on the list screen of the custom columns.

- ##### Add to the default form and view
On the screen these are two items, "Add to the Default Form" and "Add to the Default View". When YES, the column is also added to the default form or the default view when the column is newly made. It can be set only when the column is newly made. To change it later, change it on the [form screen](/form) and the [view screen](/view).

- ##### Add to the Table Label
The custom column you make can be added to the heading columns.  
Note: this setting appears only when the custom column is newly made. To change it later, change it in the [Headline display column setting](/table?id=heading-display-column-setting).

- ##### Cell appearance
Sets with what look (color, tag, badge and so on) the value of this column is shown in the data list.  
Select from "Appearance preset". See [Cell style presets](/cell_style_preset) for details.

## Detailed explanation of entry items (by column type)
- ##### Max Length (One-Line Text, Multiple-Line Text)
The upper limit of the number of characters that can be entered. Over it, there is an error.  

- ##### Available Characters (One-Line Text)
Only the types of characters you check can be entered.
When none is checked, all types of characters can be entered.
![Custom column screen](ja/img/column/available_characters.png)

- ##### Suggest Input (One-Line Text)
From the values already saved in the same custom column, the ones that fit what was entered are shown as input candidates.
![The candidates that match the entered text](img/column/suggest.png)

- ##### Regular expression (One-Line Text)
What was entered can be checked with a regular expression (a way of writing a rule for the order of characters). See [Regular expression](/column?id=regular-expression) for details.

- ##### Min Number (Integer, Decimal)
The minimum value that can be entered. When a smaller value is sent, there is an error. When empty, the minimum is not checked.  

- ##### Max Number (Integer, Decimal)
The maximum value that can be entered. When a larger value is sent, there is an error. When empty, the maximum is not checked.  

- ##### Calc Formula (Integer, Decimal, Currency)
See [Calc formula](/column?id=calc-formula) below for details.

- ##### Select Choice (Select (From Static Value), Select (Save Value and Label))
Register the options shown as candidates in the input field. Register one per line, separated by line breaks.  
When the column type is "Select (Save Value and Label)", separate with a comma and write the value in the first column and the label in the second.  
![Custom column screen](img/column/column_select_valtext1.png)
↓  
![Custom column screen](img/column/column_select_valtext2.png)  
When data is saved in the form, the value of the first column is saved in the database.  

- ##### <span id="radio_buttom"> Displayed in radio button / check box format (YES/NO, Select (From Static Value), Select (Save Value and Label))</span>
<span style="text-decoration: underline">For a Select (From Static Value) or Select (Save Value and Label) column where multiple select is NO</span>, it can be shown in the form in radio button format.
![Custom column screen](ja/img/column/radio_buttons.png) 

<span style="text-decoration: underline">For a YES/NO column</span>, or <span style="text-decoration: underline">for a Select (From Static Value) or Select (Save Value and Label) column where multiple select is YES</span>, it can be shown in the form in check box format.
![Custom column screen](ja/img/column/checkbox.png)

- ##### Make it freely input (Select (From Static Value))
When YES, options that are not registered in the column settings can also be entered freely and saved.  

<video muted playsinline controls preload="metadata" width="1150" height="200" aria-label="Custom column screen" style="max-width:100%;height:auto"><source src="/media/column/free_input_en.mp4" type="video/mp4"><track kind="captions" srclang="en" label="English" src="/docs/media/column/free_input_en.vtt" default></video>

>When [Displayed in radio button / check box format](/column#radio_buttom) is YES, this setting cannot be used.

- ##### Initial value type (Date, Time, Date and Time, User)
You can decide the type of the initial value when data is newly added.  
- For Date columns, [Specified date] or [Data entry date]; for Time columns, [Specified time] or [Data entry implementation time]; for Date and Time columns, [Specified date and time], [Data entry date and time (including time)] or [Data entry date (time is 00:00:00)] can be set as the initial value.  
- For User columns, [Specified user (currently ID must be specified)] or [Login user] can be set as the initial value.

- ##### Select Target Table (Select (From Table))
Decide the table shown as the candidates of the options.  

>The text shown in the list as an option can be changed in the [Headline display column setting](/table?id=heading-display-column-setting).

- ##### Narrow down the choices (Select (From Table), User, Organization)
Usually, the options on the data edit screen show all the candidates in a list when the screen is loaded.  

![A choice that lists all the candidates](img/column/select_table_1.png)

When this setting is YES, the options are not loaded at first; the data is searched with what the user enters, and the candidates are narrowed down.  

![Custom column screen](ja/img/column/select_table_2.png)

When text is entered in the input form, the data is searched on the server and the results are shown as candidates.

![Custom column screen](ja/img/column/select_table_3.png)

> Regardless of this setting, when the total number of data is 100 or more, the narrowing down is used, for better performance.  
This upper limit can be changed by a [setting value](/config?id=custom-data).  


- ##### Auto Number Type (Auto Number)
Select the type of numbering done when data is saved.
- <span class="heading_smaller_than_h5">Format</span>  
The number is saved in the format given by the user.
- <span class="heading_smaller_than_h5">Random(25-Length)  </span>  
A random string of 25 characters, 5 characters x 5, is saved.
- <span class="heading_smaller_than_h5">Random(UUID)</span>  
A random string of 32 digits in total is saved.

- ##### Auto Number Length (Auto Number)
The number of digits saved as data at auto numbering. The missing digits are filled with 0.  

- ##### Display users/organizations without permission (User, Organization)
Decide whether to show only the users and organizations that have access permission to the table, or all users and organizations.

- ##### Show an "assign to me" button (User)
When YES, the [Assign to me] button is shown next to this column on the data create and edit screens. Clicking the button selects the logged-in user.  
Note: when "Approval Multiple Select" is YES, the logged-in user is added to the users already selected.

- ##### Accept images pasted from the clipboard (Image, File)
When YES, an image (a screenshot and so on) pasted with Ctrl+V on the data create and edit screens is added as a file of this column. The file name is "paste-(date)-(time)-(sequence number)".  
Note: when "Approval Multiple Select" is YES, it is added to the files already selected. When NO, it is replaced by the pasted image.  
Note: when pasted inside a text editor, it goes into the text as before. Also, text pasted into a text box is not added as a file.  
Note: when the screen has several columns with this setting YES, it is added to the first column.

- ##### Approval Multiple Select
Set it to YES when you want several to be selectable in items of images, files and the option types.

### Other items
Depending on the column type, these items also appear.

| Item | Column types | What it does |
| --- | --- | --- |
| Rows | Multiple-Line Text, Text Editor | The height of the input box (rows) |
| +- Button | Integer | Shows [+] and [-] buttons beside the input box |
| Use Number Comma String | Integer, Decimal, Currency | Shows the value with thousands separators |
| Number of decimal places | Decimal, Currency | How many digits after the decimal point are kept |
| Show as Percent | Decimal | Shows the value as % |
| Calc Formulas Without Values | Integer, Decimal, Currency (with a calc formula) | Calculates even when a column it uses is empty |
| Currency Format | Currency | ¥, yen, $, € and so on |
| Register execution date when saving / when creating | Date, Time, Date and Time | Puts in the date and time of saving (or creating) automatically; users can no longer enter it |
| Target view | Select (From Table) | Narrows the choices with a [condition view](/view#condition-view) |
| Key column when importing / exporting | Select (From Table) | The column used instead of the id on import and export ([details](/data_import_export#changing-the-method-of-specifying-parent-table-data)) |
| Show an "add new" button | Select (From Table) | Shows [Add new] beside the choices, so that a record of the other table can be made with just its name (not shown to people who cannot add data there) |
| Select1 / Select2 Value and Label | Select 2-value | The saved values and the texts on the screen |
| Required YES | YES/NO | The data cannot be saved unless it is YES (for an agreement check and so on) |
| Extensions that allow uploading | File, Image | e.g. `docx,pdf,xlsx` (no dot, separated by commas) |
| Title for drag and drop zone | File, Image | The pale text shown in the upload area |
| Column Min / Max Width, Align of custom view | All | The width (px) and the alignment of the column in the data list |
| Viewing / Editing personal information | Columns of the user table | Whether the user can see or change this column on the user settings screen |

<a id="auto-number-format-of-the-role"></a>

## Automatic numbering format rules
When the column type is "Auto Number" and the Auto Number Type (Auto Number) is "Format", numbers can be given automatically by a rule you decide.  

(For advanced users) The parameter variables that can be used in the format (text that is replaced with the date, a number and so on) are on the following page.  
[Parameter variables](/params)

## Search index
A "search index" is something set in the database in advance to make data search faster.  
In Exment, some features can be used only on columns whose Index Enabled is YES.
!["Index Enabled" in the column setting](img/column/column_index.png)    

When YES, the following features work.  
- It is shown in "Condition Item" of the "View Filter" setting of a [custom view](/view)  
!["Condition Item" of View Filter](img/column/custom_view_filter.png)    

- It is shown in "View target column" of the "Sort data" setting of a [custom view](/view)  
!["View target column" of Sort data](img/column/custom_view_sort.png)    

- It is shown in the items of the "Filter" setting of the [data list](/data_grid)  
![The columns shown in "Filter" of the data list](img/column/data_filter.png)    

- The icon for "sorting" in the [data list](/data_grid) is shown
![The sort icons in the header of the data list](img/column/data_sort.png)    

- When a user enters a word in the search bar at the top of the page, the column is a target of the data search. Set it to YES for columns you want searched on the search screen, such as codes and names.  

- <span id="freeword-search-target-detail">**Freeword Search Target**</span> can be set.  
When YES, the column is a search target when text is entered in the search bar and a search is done.

Note: when very many "search indexes" are set on one table, creating and updating data can become slow.  
The "search indexes" that can be set on one table are up to 10 as a recommendation and up to 20 as the maximum.  
Note: the upper limit of search indexes can be changed by a [setting value](/config?id=number-of-search-indexes).


## Store encrypted (7.3.0)

A one-line text, multi-line text, email or URL column can keep its values encrypted in the database. The database or a backup file alone cannot read them.

### Before you use it
1. Run `php artisan exment:data-key generate` on the server and put the line it prints in `DATA_ENCRYPTION_KEYS` of `.env`. Then run `php artisan config:cache` ([Apply the change](/config#apply-the-change)).
    - The key is not in the database and not in a backup. **If the key is lost, the encrypted values cannot be read again.** Keep a copy of it in a safe place apart from the server.
2. Turn on "Encrypted columns" in Feature management (off at first).
3. Set "Store encrypted" of the column to YES. The values already there are encrypted in the background (to do it at once: `php artisan exment:encrypt-column table_name column_name`). NO converts them back.
    - Switch it (YES or NO), and run this command, in [maintenance mode](/maintenance), while nobody saves records: what is saved during the conversion may be replaced by the former value. Do not save records of that table on the edit page until the conversion has ended (the value of the column can become empty; 7.3.0 to 7.3.21). For the steps, see [Encrypted columns](/column_encrypted).

### What it cannot do
An encrypted column cannot be used for a partial search, sorting, totals, charts, formulas or the full-text search, and cannot be used with "Search index", "Unique" or "Multiple".

### How it is shown
- Lists, the detail page, revisions, the API, AI (MCP), notifications and exports show it masked, as `****1234` (0 to 4 last characters, a setting of the column).
- A user with the role group permission "Show encrypted values" gets an eye button that shows the real value for a while. Each time is recorded in the data access log. The API has `GET api/data/{table}/{id}/reveal/{column}` (the same permission and log).
- The edit form never shows the real value. Left empty, the value stays as it is.

### Export and import
- An exported file has the masked values (`****1234`). **Importing it again changes nothing** (a masked value equal to the masked form of the value there now is taken as "not changed").
- **To change a value, enter the whole new value.** A masked value that is not the masked form of the value there now (such as `****0000`) makes that row an error.

### Rotating the key
Make a new key with `exment:data-key generate`, put it first in `DATA_ENCRYPTION_KEYS`, run `php artisan config:cache`, and then run `php artisan exment:data-key rotate`: the values of the old keys are encrypted again with it. `php artisan exment:data-key status` shows how many values each key has. Do not remove an old key right away, even when it has 0 (see "Before you remove the old key" below). However, to restore a backup made earlier, you also need the old key of that time (put the current key first in `DATA_ENCRYPTION_KEYS`, and the old key after it). A backup does not contain the keys. While you keep older backups, keep the old key in a separate safe place.

**Before you remove the old key:** The secrets of two-step authentication, login settings, notifications, share links and others are encrypted with the same keys. `data-key status` does not count them, so the old key may still be needed even at 0. Make a [backup](/backup), and run `php artisan exment:app-key migrate`. Check that "to move", "not read" and "failed" of `php artisan exment:app-key status` are all 0 and that `php artisan exment:data-key status` shows 0 values for the old key. Even then, do not remove it yet: run `php artisan exment:data-key rotate` again and check that no warning containing "left as they are" appears. Then remove the old key and run `php artisan config:cache` again. If the old key does not show 0 values, or if this warning appears, keep the old key: without it, some values could no longer be read. If you are not sure what to do, please [contact us](https://exment.net/en/inquiry/).

Run the `rotate` command in [maintenance mode](/maintenance) too, while nobody saves records: what is saved while it runs may be replaced by the former value.

### Where the keys are
Besides `.env`, the keys can be kept in AWS KMS, Secrets Manager or HashiCorp Vault, so the files of the server alone do not give them. See "[Where the encryption keys are](/data_key_provider)".

## Use in labels
> In v1.3.0, this setting method was changed to the [extended settings of the custom table](/table?id=heading-display-column-setting).

## Regular expression
> (For advanced users) This setting appears only if you have enabled [expert mode](/additional_expert).

When the custom column type is "One-Line Text", what is entered can be checked with a regular expression.  

![Regular expression](img/column/column_regex1.png)  

#### Regular expression example
~~~
# Phone number (with hyphens, e.g. 03-1234-5678, 090-1234-5678, 0120-000-000)
^0\d{1,4}-\d{1,4}-\d{3,4}$

# Phone number (without hyphens, e.g. 0312345678, 09012345678)
^0\d{9,10}$

# Postal code  
^\d{3}-\d{4}$

# Hiragana only
^[ぁ-んー]+$

# Katakana only
^[ァ-ヴー]+$
~~~


#### Other
- When a regular expression is set, "Available Characters" is not used.  
- The check of regular expressions uses a PHP function. When you look for examples of regular expressions, look for PHP regular expressions.  
- The "/" put at the beginning and the end, and the "u" at the end, are not needed.  
- The content of regular expressions is outside our inquiries. Thank you for your understanding.



## Calc formula
When the custom column type is "Integer", "Decimal" or "Currency", a calc formula can be set.  
When items are entered on the data entry screen, the value is calculated automatically by the formula you set.  

### Setting method
- When the custom column type is "Integer", "Decimal" or "Currency", the "Calc Formula" item is shown. Click [Change].  
![The [Change] button of "Calc Formula" in the column setting](img/column/calc1.png)    

- The dialog for the calc formula appears.  
![The Calc Formula dialog](img/column/calc2.png)  

- Enter the formula. Enter it by pressing the buttons in the right column, or by hand.
Note: the variables that can be entered are described later.
![Search index](ja/img/column/calc3.png)  

- When you have finished entering, press the "Validate Formula" button to confirm the input.
![Search index](ja/img/column/calc4.png)  

- Note: when the formula you entered has a mistake, an error appears and it cannot be set.
![Search index](ja/img/column/calc5.png)  

- After entering a correct formula, press the "Setting" button. The dialog closes and the formula is set.
![Search index](ja/img/column/calc6.png)  

- After the setting, the formula runs on the data entry screen. (In the example below, column 1 × column 2 is set on column 3)
<video muted playsinline controls preload="metadata" width="670" height="470" aria-label="Search index" style="max-width:100%;height:auto"><source src="/media/column/calc7_en.mp4" type="video/mp4"><track kind="captions" srclang="en" label="English" src="/docs/media/column/calc7_en.vtt" default></video>  


### Formulas and variables that can be used

#### Ordinary operators
- +, -, *, /  
Note: enter them in half-width characters. Take care that multiplication is not "×" and division is not "÷".

- Parentheses ()


#### Variables
Note: we recommend putting in variables with the buttons in the right column of the "Calc Formula" dialog.

- The value of another column
- A column value of the referenced table
- A column value of the parent table
- The total of a column of the child table
- The number of data of the child table


| Item | Example | Explanation |
| ---- | ---- | ---- |
| ${value:(column name)} | ${value:mitsumori_zeigaku} | Another value in the same table is set.<br />(Example: when the quotation amount ${value:mitsumori_zeigaku} is written for the quotation detail table, the value entered in the item "Quotation amount" is set)  |
| ${select_table:(column name).(column name of the referenced table)} | ${select_table:client.client_shikiri} | For the column types "Select (From Table)", "User" and "Organization" in the same table, the value of a column of the referenced data is set.<br />(Example: when the "Contract information (contract)" table has a "Customer (client)" column that refers to the "Customer information (client)" table, with ${select_table:client.client_shikiri} the value entered in the customer wholesale rate (client_shikiri) of the "Customer information (client)" table is set)  |
| ${parent:(column name)} | ${parent:mitsumori_value} | Another value of the parent table is set.<br />(Example: when the quotation table and the quotation detail table have a 1:n relation, and the quotation amount of the parent table column ${parent:mitsumori_value} is written for a column of the quotation detail table, the value of the column "Quotation amount" entered in the parent data "Quotation amount" is set)  |
| ${sum:(child table name).(column name of the child table)} | ${sum:mitsumori_detail.mitsumori_zeigaku} | When there is a 1:n relation and the form enters parent and child data at the same time, the total of the values of the given column of the child table is set.<br />(Example: when the quotation table and the quotation detail table have a 1:n relation, and the quotation detail amount of the child table column ${sum:mitsumori_detail.mitsumori_zeigaku} is written for a column of the quotation table, the total of the values entered in the child data "Quotation amount" over all data is set)  |
| ${count:(child table name)} | ${count:mitsumori_detail} | When there is a 1:n relation and the form enters parent and child data at the same time, the number of data of the child table is set.<br />(Example: when the quotation table and the quotation detail table have a 1:n relation, the number of data of the child table is set)  |



### When the formulas are circular
With settings like the following, the calculation never ends.    

- Column calc1: formula "${value:calc2} + 2"
- Column calc2: formula "${value:calc1} + 2"

"Enter the value of column calc1" → "the value of calc1 + 2 is put in column calc2" → "the value of calc2 + 2 is put in column calc1" → "the value of calc1 + 2 is put in column calc2" ... and the calculation does not finish.  

When such formulas are set and a value is entered on the data entry screen, an alert like the following appears.  
In that case, review the settings of the formulas.
![Search index](ja/img/column/calc8.png)  


### When division by zero happens
Depending on the formula, division by zero can happen.  
In that case, the result item is left empty.


### Other
The calc formula logic works when data is entered on the screen.  
At present it does not work when data is saved by features such as the API and plugins. Thank you for your understanding.

## Common problems
| Problem | Where to look |
| --- | --- |
| You want to change the column name or the column type | They cannot be changed later. Make a new column, move the values with [import and export](/data_import_export), then delete the old column |
| A column is not offered in the conditions or sorting of a view | Set the [search index](#search-index) of the column to YES |
| A required column was saved empty | Is the column on the form? Required columns that are not on the form are not checked ([custom form](/form#form-preferences)) |
| A new column is not on the entry screen | If you made it with "Add to the Default Form" set to NO, add it to the [form](/form) |
| The choices are many and slow | Set "Narrow down the choices" to YES |
| A calc formula does not work | It is calculated only when data is entered on the screen; import and the API do not calculate it (see "Other" in [Calc formula](#calc-formula)) |

## Next
- **New to Exment? Go on to**: [Data](/data)
- [Relation settings](/relation)
- [Custom form](/form)
- Details of each column type: [Custom column reference](/column_reference)
