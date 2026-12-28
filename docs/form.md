# Custom form
This page decides the items shown on the [data form screen](/data_form) of Exment (the screen where data is entered) and how they are arranged. You can change the placement of the items (the layout of the boxes), hidden fields, the data linkage settings and so on.  
What you set here is reflected in the [data form screen](/data_form) of each table.

- How to open the screen: "Page display" and "Form editing" below
- How to arrange the items: "Custom form settings" below
- Copying the values of data chosen from another table: "Data linkage settings" below
- Narrowing down other options by the chosen value: "Related refinement settings" below
- Switching the form used by conditions: "Form priority settings" below

Forms are made and changed by system administrators and by people who have the form setting permission for the table.
To change a form just by placing parts, you can also use the [Studio](/studio).

## What you want and the setting to use
| What you want | Setting |
| --- | --- |
| Put items in 2 or 3 columns | The boxes of [Form items](#form-items) |
| Enter child table data (detail lines) on the same screen | "Available" in [Form block settings](#form-block-settings) |
| Add headings and explanations | "[Other](#other)" in the candidate list |
| Show a value without letting users change it | [Field Type](#field-type) such as "View Only" |
| Fill in the address of the chosen customer automatically | [Data linkage settings](#data-linkage-settings) |
| Offer only the contacts of the chosen customer | [Related refinement settings](#related-refinement-settings) |
| Use another form for each department or role | [Form priority settings](#form-priority-settings) |
| Let people outside the company enter data | [Public form](/publicform) |

## Example: put the items in two columns

<svg class="flow" viewBox="0 0 760 270" role="img" aria-label="Custom form and the data form screen"><title>In the custom form, drag items from the candidate list into the boxes of Form items. The data form screen gets the same layout</title><defs><marker id="fm1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"></path></marker></defs><text x="230" y="16">Custom form (setting)</text><rect class="box group" x="10" y="34" width="150" height="226" rx="10"></rect><text class="sub" x="85" y="56">Candidate list</text><rect class="box" x="24" y="72" width="122" height="32" rx="5"></rect><text class="sub" x="85" y="88">Customer name</text><rect class="box" x="24" y="116" width="122" height="32" rx="5"></rect><text class="sub" x="85" y="132">Phone</text><rect class="box" x="24" y="160" width="122" height="32" rx="5"></rect><text class="sub" x="85" y="176">Owner</text><rect class="box" x="24" y="204" width="122" height="32" rx="5"></rect><text class="sub" x="85" y="220">Heading</text><rect class="box group" x="200" y="34" width="250" height="226" rx="10"></rect><text class="sub" x="325" y="56">Form items</text><rect class="box main" x="214" y="72" width="222" height="34" rx="5"></rect><text class="sub" x="325" y="89">Heading</text><rect class="box" x="214" y="118" width="106" height="84" rx="5"></rect><rect class="box" x="330" y="118" width="106" height="84" rx="5"></rect><rect x="217" y="126" width="100" height="28" rx="4" style="fill:var(--vp-c-brand-soft);stroke:none"></rect><text class="sub" x="267" y="140">Customer name</text><rect x="217" y="164" width="100" height="28" rx="4" style="fill:var(--vp-c-brand-soft);stroke:none"></rect><text class="sub" x="267" y="178">Phone</text><rect x="333" y="126" width="100" height="28" rx="4" style="fill:var(--vp-c-brand-soft);stroke:none"></rect><text class="sub" x="383" y="140">Owner</text><text class="sub" x="325" y="226">Drag into the boxes</text><path class="line" marker-end="url(#fm1)" d="M146 88C185 88 180 140 218 140"></path><path class="line" marker-end="url(#fm1)" d="M450 150H518"></path><text x="635" y="16">Data form (input)</text><rect class="box main" x="520" y="34" width="230" height="226" rx="8"></rect><text class="left" x="536" y="60">Basic information</text><path d="M536 74H734" style="stroke:var(--vp-c-divider);stroke-width:1.5"></path><text class="sub left" x="536" y="94">Customer name</text><rect x="536" y="106" width="92" height="24" rx="4" style="fill:var(--vp-c-bg);stroke:var(--vp-c-divider);stroke-width:1.2"></rect><text class="sub left" x="536" y="150">Phone</text><rect x="536" y="162" width="92" height="24" rx="4" style="fill:var(--vp-c-bg);stroke:var(--vp-c-divider);stroke-width:1.2"></rect><text class="sub left" x="642" y="94">Owner</text><rect x="642" y="106" width="92" height="24" rx="4" style="fill:var(--vp-c-bg);stroke:var(--vp-c-divider);stroke-width:1.2"></rect><rect x="664" y="220" width="70" height="26" rx="5" style="fill:var(--vp-c-brand-1)"></rect><text class="sub" x="699" y="234" style="fill:var(--vp-c-bg)">Save</text></svg>

1. In the form list, press [Edit] of the default form.
2. Press "+" beside the box of "Form items" to make two columns.
3. Drag items from "Table column" in the candidate list into the left and right boxes (e.g. "Customer name" and "Phone" on the left, "Owner" on the right).
4. Drag "Heading" from "Other" in the candidate list to the top, and enter "Basic information" with its gear icon.
5. Press [Save] at the bottom of the page. Open the screen for new data and check the layout.

## Page display
- In the custom table list, check the table you want to set and press "Table Detail Setting" at the top right.  
![Custom form page](img/form/form_grid3.png)
> Note: you can also open it directly from the data list screen or the data entry screen of that custom table. In that case too, press "Table Detail Setting" at the top right.  
![Custom form page](img/form/form_grid4.png)
- On the Table Detail Setting screen that appears, press the icon of the form setting, and the list of forms appears.  
Note: one default form is made for each table from the start.
![Custom form page](img/form/form_grid5.png)
![Custom form page](img/form/form_grid6.png)

## Form editing
To change a form, press the [Edit] link of that form.  
![Custom form page](img/form/form_edit.png)

## Custom form settings
![Custom form page](img/form/form.png)

### Form preferences
Enter the basic information of the form.

- ##### Form display name
Enter the name of the form.  

- ##### Default form
Set it to YES to make this form the default form.  
When the [Form priority settings](/form?id=form-priority-settings) are set, they take priority.

- ##### Check the required columns not on this form
When YES, a new record made with this form is not saved while a required column that is not on the form is empty. When NO, it is saved with those columns empty. The default is NO.
When required columns are not placed on the form, the form settings screen shows "Some required columns are not placed". Use NO for a form that has only some of the columns, such as a public form.

- ##### Detailed screen display method
Choose how the items are shown on the [data detail screen](/data_details): matching the layout of rows and columns decided on this screen, or in a simple single vertical column.  

![Custom form page](img/form/basic_configuration.png)

- ##### Heading display method
Decide how the heading of each item is shown.  
Note: this is the setting for the whole form. To change it for each item, change the setting of each item.

### Form block settings
Set the blocks of the form.  
A block is a group of data; usually there is one per table.  
However, when there is a 1:n relation setting, the data of the child table can also be entered on the same screen. Check "Available" of the child table block and set it.

![Custom form page](img/form/form_block0.png)

#### Form block items
Note: the following are all setting items of child tables.

- ##### Make the form in table form  
The input fields of the child table are shown in the form of a table.

- ##### Optimize loading of child-table data  
When YES, the rows of this child table are loaded automatically after the edit screen is shown. For data with many child table rows, it shortens the time until the edit screen appears. The default is NO.  
It can be used, when existing data is edited, in a one-to-many block where "Make the form in table form" is YES. You cannot save until the loading is finished.  
When "Make the form in table form" is set to NO and the form is saved, this setting also becomes NO.  
Note: available from v7.1.0.

![Optimize loading of child-table data](ja/img/form/form_lazy_load.png)

- ##### Form block name  
The name shown on each block of the form.  

- ##### Form Block Display Order  
When there are several child tables, you can decide the order in which they are shown.  


#### Form items
Choose and arrange the items shown on the input form.  
The items can be chosen from the "Form item candidate list" below.

![Custom form page](img/form/item_candidate_list.png)

On a form you can place boxes of 1 to 4 columns.  
You place the form items inside these boxes.

![Custom form page](img/form/form_box.png)

With a box, you can do the following.  

- Press the "+" button next to a box to add a new column to the current row.  
![Custom form page](img/form/right_box.png)

- Press the "+" button under a box to add a new row. (When the next row already exists, a new column is added to that row)  
![Custom form page](img/form/bottom_box.png)

- Drag and drop the margin on the right side of a box to change the size of the box.  
![Custom form page](img/form/box_size.png)

- Press the trash can icon at the top right of a box to delete the box.  
![Custom form page](img/form/box_delete.png)

By adding and removing rows and columns of boxes and changing their width, you can make layouts like the following, for example.  

- 1 column - 2 columns
![Custom form page](img/form/column1-2.png)

- 3 columns - 1 column
![Custom form page](img/form/column3-1.png)

- 1 column - 2 columns - 1 column
![Custom form page](img/form/column1-2-1.png)


### Form item candidate list:  
The candidates of the items that can be added to the form.  
There are two kinds: "Table Column" and "Other".  

![Custom form page](img/form/item_candidate_list.png)

#### Table column  
The items of the custom columns set on the custom table.  
Drag and drop one into a box of "Form Items", and it is placed on the data form. The behavior differs by the type of the custom column and the settings of [Form item details](/form?id=form-item-details), but usually the value of the item can be edited or shown.
> Note: removing a column from a form does not hide its value (it can still be seen through the API, CSV export, documents and so on). To hide a value, use [encrypted columns (from 7.3)](/column_encrypted) or [permissions](/permission).  

#### Other  
Items that are only shown on the form and are not connected to data, such as headings, explanations and HTML.  
Drag and drop one into a box of "Form Items", and it is placed on the data form.

- ##### Heading:
Shown on the form in the form of a heading.

- ##### Explanatory text:
Shows an explanation on the form. HTML cannot be used.

- ##### HTML:
Shows HTML on the form.  
Note: for safety, the `<script>` and `<iframe>` tags and the `id` attribute are not output (v6.2.15 or later). To run a script on the screen, use a [script plugin](/plugin_quickstart_script).  

- ##### Extended HTML：
In addition to HTML, strings in the format given by [parameters](/params) can be used. When the screen is drawn, they are replaced with the values of the saved data to make the HTML.  
Note: as with "HTML", the `<script>` and `<iframe>` tags and the `id` attribute are not output (v6.2.15 or later).  
Example:
```
<h4>ID: ${id}, Company code: ${value:company_code}</h4>
```
Note: the column values are replaced only when the screen is drawn. Please note that even if you edit the value of the column on the data edit screen, the value does not change along with it.  

- ##### Image：
Shows an image on the form.

- ##### Hairline：
Shows a ruled line on the form.



#### Form item details
An item added to a box appears with a label like the following.  
- An item made required in the custom column settings has a red mark next to its name.  
- Press the trash can icon to the right of the label to remove the item from the box.  
- Press the gear icon to the right of the label to show the detail setting dialog.  

![Custom form page](img/form/item_details_button.png)

![Detail setting dialog](img/form/item_details_dialog.png)

##### Heading display format
You can decide how the heading is shown for each item.
(It takes priority over the setting of the whole form)

##### Field Type
Decide how the item is shown on the data form screen. There are the following five (the default is "Standard").

| Type | How it looks on the screen | The user changes the value | Used from calculated fields and data linkage settings |
|---|---|---|---|
| Standard | Shown as a normal input field | Can | Can |
| Read Only | Shown grayed out | Cannot | Can |
| View Only | Shown as text | Cannot | Cannot |
| Hidden Field | Not shown (added as a hidden field) | - | Can |
| Internal | Not shown (added inside the system just before saving) | - | - |

- Read Only:  
When checked, the user cannot change the value. The value can be changed and read only from the system, calculated fields and the [Data linkage settings](/form?id=data-linkage-settings).  
When set, it is shown grayed out on the form, as below.  
![Custom form page](img/form/read_only.png)  
- View Only:  
When checked, the user cannot change the value. The value cannot be changed or read from the system, calculated fields or the [Data linkage settings](/form?id=data-linkage-settings) either.  
When set, it is shown as text on the form, as below.  
![Custom form page](img/form/view_only.png)  
A calculated column set to "View Only" shows its stored value: the form neither works it out nor saves it (it stays empty in a new record). To save the result, set it to "Read Only".  
- Hidden Field:  
When checked, the item is not shown on the screen and is added as a hidden field.  
Use this setting when you want to use the item in calculated fields and the [Data linkage settings](/form?id=data-linkage-settings) but do not want to show it on the screen.  

- Internal:  
When checked, the item is not added to the screen. It is added inside the system just before the data is saved.  
Because it is not on the screen, it cannot be used in calculated fields or data linkage settings.  
Use this setting for items you do not want tampered with or changed, such as internal parameter values.


##### Data linkage settings (item)  
See [Data linkage settings](/form?id=data-linkage-settings).  

##### Related refinement settings (items)  
See [Related refinement settings](/form?id=related-refinement-settings).  


<a id="data-linkage-setting"></a>

## Data linkage settings
When the form has an item that chooses data of another table, the content of the chosen data can be copied to another item of the form.  
Example: when "Customer" is chosen in the "Contract" form, the value of "Customer name" in the "Customer" data is copied to "Customer name" in the "Contract" form.

![Custom form page](img/form/form_changedata1.png)
The "Contract" form has a "Customer" option and a "Customer name" one-line text,  
  
![Custom form page](img/form/form_changedata2.png) 
and when "Customer" is chosen, 

![Custom form page](img/form/form_changedata3.png)
the value is set automatically in the "Customer name" text  

![Custom form page](ja/img/form/dataconnection.png)
<br />  

#### Procedure
- Open the custom form screen.  
Press the setting icon of "Customer name" in the form items.  
![Custom form page](img/form/form_changedata_manual1.png)

- The dialog that opens has the "Data Linkage Setting" item.  
![Custom form page](img/form/form_changedata_manual2.png)

- In "Select Column", choose the custom column that is the trigger of the copy.  
**Note: you can choose columns in the same form whose column type is "Select (From Table)", "User" or "Organization".**
In this example, choose "Customer".  
![Custom form page](img/form/form_changedata_manual3.png)

- When "Select Column" is chosen, the options of the second item "Select Link Column" appear.  
The custom columns of the table chosen in "Select Column" appear as a list.  
In this example, choose "Customer name".  
![Custom form page](img/form/form_changedata_manual4.png)

- Finally, press the [Setting] button.  
The dialog closes, and "Already Setting" appears next to the [Data Linkage Setting] button.  
![Custom form page](img/form/form_changedata_manual5.png)

- Press the [Save] button at the bottom of the page to save the settings.



<a id="relation-filter-setting"></a>

## Related refinement settings
When the column type is "Select (From Table)", "User" or "Organization", the options are narrowed down by what is chosen in another item of the same form. It can be set only when a column of the parent table or of a referenced table of the target table exists in the same form.  

#### Example
The "Customer information" table and the "Contact person information" table have a 1:n relation, and the "Contract information" table has a "Customer" column and a "Contact person" column.  
When the "Customer" column is chosen, you want to narrow down the option candidates of the "Contact person" column to only the contact persons whose parent is the chosen "Customer".

![Custom form page](ja/img/form/1.n.png)  

With data like the following,
![Custom form page](img/form/relation_filter2.png)  

on the contract information screen,
![Custom form page](img/form/relation_filter3.png) 

when "Company A" is chosen in "Customer", the contact persons who belong to Company A become the option candidates,
![Custom form page](img/form/relation_filter4.png)  

and when "Company B" is chosen in "Customer", the contact persons who belong to Company B become the option candidates.
![Custom form page](img/form/relation_filter5.png)  

#### Procedure
- Open the custom form screen.  
Press the setting icon of the "Contact person" column in the form items.  
![Custom form page](img/form/relation_filter6.png)

- The dialog that opens has the "Relation Filter Setting" item.  
The options shown are the list of the columns, in the same form, that are the parent of the chosen column.  
In this example, the column of the "Customer" table, which is the parent table of the "Contact person" table, is shown in the options.  
Note: the "Relation Filter Setting" button is shown when the custom column is "Select (From Table)", "User" or "Organization".
![Custom form page](img/form/relation_filter7.png)

- After setting, press the "Setting" button.  


#### Specifications less than v3.3.1
<span class="small">In versions lower than v3.3.1, this setting screen was not shown, and the options were narrowed down in all fields with a 1:n parent-child relation or a reference relation.  
As a result, it sometimes caused unneeded narrowing down and unexpected problems, so in v3.3.1 a setting was added so that you can choose whether to narrow down.  
When updating from a version lower than v3.3.1 to v3.3.1 or higher, the setting "narrow down the options in all fields with a 1:n parent-child relation or a reference relation" is carried over, to keep compatibility.  
See [here](/patch/relation_filter) for the details of the specification at the update.</span>


## Form priority settings
By deciding conditions and priorities, the form used for creating data and on the data detail screen can be switched by conditions.  

### Create New
Make one with the [New] button to the right of Form Display Condition Setting.
![Form priority](img/form/form_display_conditions.png)

### Setting Page
![Form priority](img/form/form_priority.png)

##### Target Form  
Choose the form you want to use when the conditions are met.

##### Priority  
Decide the priority with which the form is used.
For data that meets several form display conditions, the screen is shown with the form of the highest priority.

##### Condition Item  
The column used as the display condition.

##### Search Condition  
Choose the content of the condition.
What you can choose changes by the type of the column chosen in "Condition Item" ("Date", "User" and so on).

##### Condition Value  
Enter the value compared with the search condition.

##### ［Delete］button  
Deletes a display condition of the form.

##### ［New］button  
Adds a new display condition of the form.

## Common problems
| Problem | Where to look |
| --- | --- |
| A column you added is not on the entry screen | Did you place it in the "Form items" of this form? |
| A required column was saved empty | The required check works only on the columns placed on the form. Place the column, or set "[Check the required columns not on this form](#form-preferences)" to YES |
| A form with many items cannot be saved | PHP's `max_input_vars` may be too small ([additional php.ini settings](/additional_php_ini)) |
| Some files are not saved when more than 20 files are attached at once | With PHP's default, one save can send at most 20 files. Make `max_file_uploads` larger ([additional php.ini settings](/additional_php_ini)) |
| The detail lines do not appear | Did you check "Available" for the child table block? (A [relation](/relation) is needed first) |
| Different users get different forms | Check the conditions of the [form priority settings](#form-priority-settings) |
| Data linkage does not fill in the value | Is the column chosen in "select column" on the same form? |

## Next
- [Custom view](/view)
- [Data registration](/data_form)
