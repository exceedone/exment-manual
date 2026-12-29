# Data registration
This page explains the form screen used when creating new data and when editing data.  
It is for the people who enter data. Administrators who want to change the shape of the form, see [custom forms](/form).

- The items shown on the form are decided by the settings of the [custom column setting](/column), the custom form and the [related tables](/relation).  
- When they are not shown as you expect, correct the settings on the pages above.  

## Functions list
![Data screen](img/data/data_form1.png)  

##### [Move to page] button  
Switches to the screens for changing the settings of the custom table now shown.  
On the screen it reads "Table Detail Setting". It is shown only to people who may change the table, columns, forms, views and so on.

##### [List] button
Switches to the data list screen.  
Note: from v7.1.0, you can also go back with the [← Back to the list] button at the right of the heading row. See [Back to the list](/data_details?id=back-to-the-list) for details.

##### [View] button  
Switches to the screen for viewing the data.

##### [Delete] button
Deletes the data shown.  
Note: deleted data can be restored from [Deleted data](/deleted_data).

##### Form items  
Change the values of the data.  
The items shown are decided by the settings of the [custom column setting](/column), the custom form and the [related tables](/relation).  
When they are not shown as you expect, correct the settings on the pages above.  

##### Child table  
The data of linked tables, such as "Contract" and "Contract details", can also be added and changed together. See "Child table" below for details.


## detail of function

### Child table
The data of linked tables can be added and changed on the same screen (when the administrator has set 1:n or n:n in the [related tables](/relation)).  
Example: when the table shown is "Contract" and the child table is "Contract details", the detail data of the contract can be added and changed at the same time as the billing date and the customer information are registered.  
![Child table screen](img/data/data_form2.png)  
  
Note: there are two ways to show the data of a child table: the "normal form format" and the "table format".  
The format is switched on the custom form screen.  
  
##### [New] button  
Adds one record of the child table.  
  
##### [Delete] button  
Deletes the selected record of the child table.  


### Data Submit Redirect
![Child table screen](img/data/data_submit_redirect1.png)  
Checkboxes are shown to the left of the save button.  
Checking one changes the screen opened after the data is saved.

| Check | Screen opened after saving |
|---|---|
| List | The list screen of that data (the list screen too when nothing is checked) |
| View | The details screen of that data |
| Continue creating | The screen for creating new data of that table |
| Continue editing | The edit screen of that data (it is shown again) |

- After saving with "Continue creating" or "Continue editing" checked, "Continue creating" or "Continue editing" is already checked the next time the form is shown.  
- From v3.9.1, the default value of the checks can be specified. See [Data Submit Redirect](/system_setting?id=data-submit-redirect) for details.

## Common problems
| Problem | Where to look |
| --- | --- |
| An item you want is not on the form | Add that column to the form in the [custom form](/form) |
| Saving shows a "required" error | Fill in the items marked as required. Which items are required is set in the [custom columns](/column) |
| The child table part is not shown | Check that the [relation](/relation) is 1:n or n:n, and that the child table is on the form |
| After saving, you always go to the same screen | Change the check boxes left of the save button (see the redirect after saving, above) |

## Next
- **New to Exment? Go on to**: [Custom view](/view)
- [Deleted data](/deleted_data)
