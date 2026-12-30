# Custom views
A view is "how the [data list screen](/data_grid) looks". Each view decides which columns are shown, which data is shown, and in what order.  
This page explains the kinds of views, how to make a view, and its setting items.

> **New to Exment?** The [example below](?id=example-see-only-the-customers-you-own) uses the "Customer" table made on an earlier page. If you have not made it yet, see [Example: make a customer table](/table#example-make-a-customer-table) first.

The flow of the setting is as follows.

1. Open the list of views ("Page display")  
2. With [New], choose the kind of view you want to make ("Add new view")  
3. Enter the setting items and save with [Save]

"System views", which everyone can use, are made by system administrators and by people who have the "Table" or "View" setting permission for the table. Personal "user views" can be made by others only when they are turned on (see "View permissions" below).

<!-- mv:views -->
**Watch the video (55 seconds)**  
When to use the list, kanban, calendar, Gantt chart and summary views.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/views_en.webp" width="1280" height="720" aria-label="Custom views" style="max-width:100%;height:auto"><source src="/media/howto/views_en.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="en" label="English" src="/docs/media/howto/views_en.vtt?v=b1"></video>

<small>Voice: Kokoro (synthetic voice). Data and names on the screens are fictional.</small>
<!-- /mv:views -->

## View type
Currently, there are the following kinds.

| Kind | Use |
|---|---|
| View (normal view) | See the data as a list |
| Summary view | See totals, counts and so on for each group |
| Calendar view | See the data as a calendar |
| Kanban view | See the data as cards, in one column per state |
| Gantt chart view | See the data as horizontal bars from the start date to the due date |
| All data view | A view of the same shape as the normal view, made automatically by the system |
| Filter view (condition view) | Used only for narrowing down, for example in the conditions of a notification |
| Unique view | A view of your own, made with a [view plugin](/plugin_quickstart_view) (only when such a plugin is installed) |

### Which one to choose

<figure class="dg" data-dg="view" role="group" aria-label="View type">
<div class="dg-node c-blue main"><i class="dg-i i-data"></i><div class="dg-t"><b>The same data</b></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green"><i class="dg-i i-list"></i><div class="dg-t"><b>Normal view</b><small>See the data as a list</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-chart"></i><div class="dg-t"><b>Summary view</b><small>Totals and counts for each group</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-calendar"></i><div class="dg-t"><b>Calendar view</b><small>Plans and due dates as a month</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-green"><i class="dg-i i-kanban"></i><div class="dg-t"><b>Kanban view</b><small>Cards, in one column per state</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-gantt"></i><div class="dg-t"><b>Gantt chart view</b><small>The period of work as bars</small></div></div>
</div>
<figcaption>The same data can be seen as a list (normal view), totals and counts (summary view), a month (calendar view), cards by state (kanban view) or bars (Gantt chart view)</figcaption>
</figure>

| What you want | Kind |
| --- | --- |
| See a table, and sort and filter it | Normal view |
| See counts per person in charge, or monthly totals | Summary view (it can also be a chart on the dashboard) |
| See plans and due dates as a month | Calendar view |
| See and move the data by state, such as "To do", "Doing" and "Done" | Kanban view |
| See the period of work as bars | Gantt chart view |
| Narrow down notifications or choices by conditions (not shown as a list) | Filter view |

### View (normal view)
![Custom view screen](img/view/view_sample1.png)
This is the ordinary view: a data list. On the screen its type is shown as "List view".  
It lists the registered data.

### Summary view
![Custom view screen](img/view/view_sample2.png)
It puts the registered data into groups and shows summary values such as the total, the count and the maximum.  
On the dashboard, it can be shown as a chart.

### Calendar view
![Custom view screen](img/view/view_sample3.png)
It shows the registered data as a calendar.

### Kanban view
![Custom view screen](img/view_kanban/kanban_board.png)
It shows the registered data as cards, in one column per state.  
Dragging a card to another column changes the value of that item.  
See [Kanban view](/view_kanban) for details.

### Gantt chart view
It shows the registered data in time order, each record as a horizontal bar from its start date to its due (end) date.  
See [Gantt chart view](/view_gantt) for details.

### All view
It is basically the same as the normal view, but differs in these points.  
- The system makes it automatically.  
- Only one is made. Users cannot make a new one or delete it.  
- It is used when a list is shown on the [search](/search) screen.  
- It is used when the detail data is shown from a summary view.

### Condition view
A view used only for narrowing down. It is used for the notification conditions of a [notification](/notify), and for narrowing down when the column setting of a custom column is "Select (From Table)".  
- It has no setting for display columns.  
- It is not shown on the data list screen.  
- Only administrators can set it. General users cannot.


## Page display
- In the custom table list, check one table you want to set, and click "Table Detail Setting" at the top right.  
![Custom view screen](ja/img/view/view_grid3.png)  
- Or choose the table you want to set from the menu, and click "Table Detail Setting" (the gear icon) at the top right in the same way.  
Note: the table must be shown in the menu beforehand.  
![Custom view screen](ja/img/view/view_grid4.png)  
- On the Table Detail Setting screen, click the icon of the view setting.  
![Custom view screen](ja/img/view/view_grid5.png)

- The list of views of that custom table is now shown.  

## Add new view
- On the "Custom view setting" screen, click the [New] button at the top right of the page.
![The [New] button at the top right of the list of views](img/view/view_new1.png)
In the dialog, click the button of the kind you want to make.  
![Custom view screen](ja/img/view/view_new7.png)  
- The screen for adding a new view is shown. Enter the necessary items.
![The page for adding a normal view](img/view/view_new2.png)

## View settings
#### View display name
Enter the name of the view.  

#### Names in other languages (v7.3.0 or later)
The view settings page has the field "Names in other languages", with one field for each language a user can choose (not the language of the site).  
A user who has chosen a language sees the name in that language. When it is empty, the name entered above is shown.  
See [Names in each language](/name_locales).

#### View permissions
Decide who can use this view: System View or User View.

- <span class="heading_smaller_than_h5">System View</span>
It can be set by system administrators and by people who have the "Table" or "View" setting permission for the table.
All users who have access permission to the table can use this view.

- <span class="heading_smaller_than_h5">User View</span>  
A view that can be set even by someone who is not the system administrator.  
Only the user who made it can use this view.

Note: a System View cannot be changed to a User View later.  
A **User View made by the system administrator** can be changed to a System View later.  
Note: user views can be used only when "Use User View" is YES in the [system settings](/system_setting). It is NO at first.
Note: [User view disabled](/config?id=user-view-disabled) is the setting of older versions.


#### Displayed results
Select how many records are shown per page in the data list.

#### default
When there are several views, the view set to "YES" is the one shown first when a user opens the data list.  
Note: a view set to "NO" can also be shown by choosing it from the list of views.  
Note: "Default" can be "YES" for only one view in one custom table.  
If you set "YES" on two or more views, all but the one set to "YES" last change to "NO".


#### Use View Infobox
When set to [YES], an information box can be shown above the view.  
Enter a title and a body to show what the work is about, or a message to the users.
![Custom view screen](ja/img/view/view_information_box.png)

<a id="display-column-selection"></a>

#### Select view columns
The setting of the columns shown in the view.  
The columns set here are shown on the data list screen and so on.
![Example of Select view columns](img/view/view_columns.png)

##### View target column
The column shown in the view.  
  
##### Alias display name  
The view shows the column under the name entered here.  

##### Cell appearance preset  
Choose how the column looks in this view.  
Note: this has priority over the custom column setting. See [Cell style presets](/cell_style_preset) for details.  

##### [↓] button  
Moves the item shown in the view to the right.  

##### [↑] button  
Moves the item shown in the view to the left.  

##### [Delete] button  
Deletes the item from the view.

##### [New] button  
Adds a new display column to the view.


<a id="data-display-conditions"></a>

#### View Filter
The conditions that narrow down the data shown in the view.  
Note: if the column you want is not offered in "Condition Item", set the [search index](/column#search-index) ("Index Enabled") of that column to YES.  
Add a condition when you want to narrow down, such as "show only the ones within a period" or "show only the ones of a certain status".  
Note: apart from this setting, the data is narrowed down so that only the data the logged-in user has permission for is shown. Data without permission is not shown, whatever this setting is.
![Example of View Filter](img/view/view_filter.png)
>When the column type of the condition item is Select (From Table), the words shown as the condition value can be changed in the [Headline display column setting](/table?id=heading-display-column-setting).

##### Condition Item
The column used for the narrowing condition.  
  
##### Search Condition
Select the content of the condition.  
For details, see [About search conditions](/view?id=about-search-conditions).  

<a id="filter-condition-value"></a>

##### Condition Value
Enter the value to compare with the condition.  
  
##### [Delete] button
Deletes the display condition of the view.
  
##### [New] button
Adds a new display condition to the view.

##### Condtion Join
With "Match All Condition", the data that matches all the conditions is shown.  
With "Match Any Condition", the data that matches at least one condition is shown.

##### Condtion Reverse
When "Reverse condition" is checked, the data that does not match the conditions is shown.  
Note: the summary view cannot use the reversal of conditions.

#### About search conditions
The choices of the condition change with the kind of the column selected in "Condition Item" ("Date", "User" and so on).  
Only the search conditions that need an explanation are written here.

<a id="when-the-target-column-type-is-date"></a>

##### When the type of the condition item is "Date"
- After the date X days ago  
- After the date X days later  
- Before the date X days ago  
- Before the date X days later  
The data is shown in the view when its date is in that range.  

Example: the current date is 1/15 and the condition value is registered as "8"  
![Custom view screen](img/view/view_filter_day.png)

<a id="when-the-target-column-type-is-user"></a>

##### When the type of the condition item is "User"
- Match Login User  
The data is shown in the view when its value is the same as the logged-in user.  

- Not Match Login User    
The data is shown in the view when its value is different from the logged-in user.  

<a id="data-sorting"></a>

#### Sort data
Set the sorting (display order) of the data shown in the view.  
Note: if the column you want is not offered in "View target column", set the [search index](/column#search-index) ("Index Enabled") of that column to YES.  
![Example of Sort data](img/view/view_sort_order.png)
 
##### Target Column  
The column used for sorting.  

##### Sorting  
Specify whether to sort in "ascending order (smallest first)" or "descending order (largest first)".  

##### [↓] Button  
Lowers the priority in the sort order.  

##### [↑] Button  
Raises the priority in the sort order.  

##### [Delete] Button  
Deletes the data sorting from the view.  

##### [New] Button
Adds a new data sorting.

<a id="specifying-filter-items-in-the-view"></a>

#### View filter item setting

Specify the columns offered as choices in the "Filter" shown above the view.
![Example of View filter item setting](img/view/view_filter2.png)  

##### Target Column  
The column shown in the "Filter".  

##### [↓] Button  
Moves the item down in the "Filter".  

##### [↑] Button  
Moves the item up in the "Filter".  

##### [Delete] Button  
Deletes the item from the "Filter" of the view.  

##### [New] Button
Adds a new display column to the "Filter" of the view.  

## Add new summary view
- On the "Custom view setting" screen, click "Create Summary View" under [New] at the top right of the page.
![Custom view screen](img/view/view_new3.png)

- The screen for adding a new summary view is shown. Enter the necessary items.
![The page for adding a summary view](img/view/view_new4.png)

## Aggregation view settings

#### View display name, view authority, default
These are the same setting items as [View settings](/view?id=view-settings) above.

<a id="group-column-selection"></a>

#### Select grouping columns
The data is put into groups by the value of the column selected here, and summarized.  
When several columns are set, the data is divided and summarized by each combination of those items.
![Example of Select grouping columns](img/view/view_group_column.png)


##### View target column  
The column the grouping is based on.  

- Example 1: when two target columns are set, the data is grouped by the combination of the two columns and summarized, as in the image.  
Note: "Sales amount" is not a group column; it is set as a summary column.

![Custom view screen](img/view/view_group_column_sample1.png)  

- Example 2: when only the "Sales month" column is a group column, the data that was divided by the "Employee name" column too in Example 1 is put together into groups of one column and summarized.  

![Custom view screen](img/view/view_group_column_sample2.png)  

##### Alias display name
The view shows the column under the name entered here.  

##### Column type
Only when the custom column type of the target column is "Date" or "Date and Time", you can choose from the following.  
"Year" "Year-Month" "Year-Month-Day" "Month" "Day" "Weekday"  
The target column is grouped by the unit of date chosen here.  
Note: the images of Examples 1 to 3 show the case where the column type of the sales month is "Year-Month".

##### Sort order
The setting of the order in which the summary view shows the data.  
It decides the priority of the columns: which column's values are looked at first when the data is ordered.  
The numbers are given across both "Select grouping columns" and "Select summary columns".  

- Example 3: Example 2 above is the display when "Sales month" is 1 and "Sales amount" is 2 in the sort order. When "Sales month" is 2 and "Sales amount" is 1, the order gives priority to the values of the "Sales amount" column, as in the image below.  

![Custom view screen](img/view/view_group_column_sample3.png)  

##### Sort  
Set whether the target column is ordered from the smallest value or from the largest value.  
Choose "ascending order (smallest first)" or "descending order (largest first)".  

- Example 4: Example 3 above is the display when "Sales amount" is in descending order. In ascending order, it looks like the image below.  

![Custom view screen](img/view/view_group_column_sample4.png)  

##### [Arrow] buttons
Set the order of the columns in the summary view.  
The higher an item is in "Select grouping columns", the further left it is shown in the summary view.  

##### [Delete] button  
Deletes the group column of the view.

##### [New] button  
Adds a new group column to the view.

<a id="calculation-column-selection"></a>

#### Select summary columns
The values of the column selected here are summarized.  
![Example of Select summary columns](img/view/view_summary_column.png)
<a id="view-target-column-3"></a>

##### View target column  
The column whose values are summarized.  

##### Summary type  
"Summary" "Count" "Min" "Max"  
Choose from these four summary types. The result of the chosen summary is shown in the target column of the view.

##### Alias display name  
The view shows the column under the name entered here.  

##### [Delete] button  
Deletes the summary column of the view.
  
##### [New] button  
Adds a new summary column to the view.

<a id="display-condition"></a>

#### View Filter
The conditions that narrow down the data shown in the view.  
Add a condition when you want to narrow down, such as "show only the ones within a period" or "show only the ones of a certain status".  
Note: apart from this setting, the data is narrowed down so that only the data the logged-in user has permission for is shown. Data without permission is not shown, whatever this setting is.
![Example of View Filter](img/view/view_filter.png)
>When the column type of the condition item is Select (From Table), the words shown as the condition value can be changed in the [Headline display column setting](/table?id=heading-display-column-setting).

<a id="view-target-column-4"></a>

##### Condition Item
The column used for the narrowing condition.  
  
<a id="filter-condition"></a>

##### Search Condition
Select the content of the condition.  
For details, see [About search conditions](/view?id=about-search-conditions).  
  
<a id="filter-condition-value-1"></a>

##### Condition Value
Enter the value to compare with the condition.  
  
##### [Delete] button  
Deletes the display condition of the view.
  
##### [New] button  
Adds a new display condition to the view.


## New calendar view added

- On the "Custom view setting" screen, click "Calendar view new creation" under [New] at the top right of the page.

![Custom view screen](img/view/view_new5.png)

- The screen for adding a new calendar view is shown. Enter the necessary items.
![The page for adding a calendar view](img/view/view_new6.png)

## Calendar view settings

#### View display name, view authority, default
These are the same setting items as [View settings](/view?id=view-settings) above.

<a id="display-column-selection-1"></a>

#### Select view columns
The setting of the columns shown in the view.  
In the calendar view, when a start date and an end date are set, the data of the date columns can be shown as a period.  
Note: to show the data on one day only, specify only the start date.

![Custom view screen](img/view/view_calendar_filter.png)

##### Start date  
Set the column used as the start date of the period.  
Note: when no end date is set, the data is shown on one day only, on the day of the column set as the start date.

##### End date  
Set the column used as the end date of the period.

##### Display color  
Set the background color of the data shown in the view.

##### Letter color  
Set the text color of the data shown in the view.

##### [Delete] button  
Deletes the item from the view.

##### [New] button  
Adds a new display column to the view.

<a id="display-condition-1"></a>

#### View Filter
The conditions that narrow down the data shown in the view.  
Add a condition when you want to narrow down, such as "show only the ones within a period" or "show only the ones of a certain status".  
Note: apart from this setting, the data is narrowed down so that only the data the logged-in user has permission for is shown. Data without permission is not shown, whatever this setting is.
![Example of View Filter](img/view/view_filter.png)
>When the column type of the condition item is Select (From Table), the words shown as the condition value can be changed in the [Headline display column setting](/table?id=heading-display-column-setting).

<a id="view-target-column-5"></a>

##### Condition Item
The column used for the narrowing condition.  
  
<a id="filter-condition-1"></a>

##### Search Condition
Select the content of the condition.  
For details, see [About search conditions](/view?id=about-search-conditions).  
  
<a id="filter-condition-value-2"></a>

##### Condition Value
Enter the value to compare with the condition.  
  
##### [Delete] button  
Deletes the display condition of the view.
  
##### [New] button  
Adds a new display condition to the view.

#### Headings in calendar view
As in the example of the image, the calendar view shows a heading at the date of each record.  

![Custom view screen](img/view/view_calender_heading.png ':size=270')
- The heading shown is the one set in the [Headline display column setting](/table?id=heading-display-column-setting).

- Also, when a column whose custom column type is "Date and Time" is set as the start date of the display column selection, the time of the data is shown at the beginning of the heading.  

## Save
After entering the settings, click [Save].

## Preview
On the screen for creating or editing a view, click the [Preview] button at the top right of the page to check, in a separate window, how the data looks (data list, kanban, gantt chart) with the settings being entered.  
You can check the look before saving the settings.

- The [Preview] button is shown for the normal view, the all data view, the kanban view and the gantt chart view. It is not shown for the summary view, the calendar view, the condition view and so on.  
- The preview does not save the settings. To refresh the display after changing the settings, click the [Preview] button again on the original screen.  
- Rows of "Select view columns", "View Filter" and "Sort data" whose target column or condition is not chosen are not reflected in the preview. In that case, the preview screen shows "N row(s) are left out of this preview: their column or condition is not chosen yet."

## Edit
To edit a view, click the edit icon (a pencil) under "Action" in that row.  
![The edit icon in the list of views](img/view/view_edit.png)

## Delete
To delete a view, click the delete icon (a trash can) under "Action" in that row.  
![The delete icon in the list of views](img/view/view_delete.png)

## Duplicate custom view
Click the copy icon under "Action" in that row (two overlapping squares; "This View's Copy" appears when you point at it) to make a view with the same settings and only the view display name left blank.
![The copy icon in the list of views](img/view/view_duplicate.png)

## Data list display
Click the data list icon under "Action" in that row (a cylinder; "List data in this view" appears when you point at it) to show the data list with the settings of that view.
![The data list icon in the list of views](img/view/view_list.png)

## Sharing a custom view
Share a custom view you made with other users and organizations.  
Note: only a "User View" can be shared. (A "System View" is open to all users with permission from the start.)  
Note: only users or organizations that have access permission to the table can be chosen as the share target.  

#### How to share
1. Click the "Share" button on the edit screen of the custom view.  
Note: this button is not shown when creating a new view.  
![The [Share] button on the edit page of a view](img/view/view_share1.png)

2. The dialog for sharing the custom view is shown.  
![The Share dialog of a view](img/view/view_share2.png)

3. Add the users or organizations you want to share with, and click "Submit". The view is now shared.  
![The [Submit] button of the Share dialog, with a user and an organization added](img/view/view_share3.png)  

## Example: see only the customers you own
In the "Customer" table from [Example: make a customer table](/table#example-make-a-customer-table), make a view that shows only your own customers, in the order of the customer name.

1. Check that the [search index](/column#search-index) ("Index Enabled") of the columns "Customer name" and "Owner" is YES (they are used in the condition and the sorting).
2. In the list of views of "Customer", press [New] and then "Create View".
3. Enter "My customers" as the "View display name".
4. In "Select view columns", add Customer name, Phone and Owner.
5. In "View Filter", add the condition item "Owner" with the search condition "Match Login User".
6. In "Sort data", add the target column "Customer name" and "Ascending".
7. Check how it looks with [Preview] at the top right, then press [Save].
8. On the data list screen, switch the view at the top right to "My customers". Only the customers whose owner is you are shown.

## Common problems
| Problem | Where to look |
| --- | --- |
| A column is not offered as the "Condition Item" of the filter or the "View target column" of the sorting | Set the [search index](/column#search-index) of the column to YES |
| Other people cannot see a view you made | A user view belongs to the person who made it. [Share](#sharing-a-custom-view) it, or make a system view |
| General users cannot make views | Set "Use User View" to YES in the [system settings](/system_setting) |
| You set "default" to YES but another view opens | Only one view per table can be the default. The one set to YES last is used |
| There is no [Preview] button | Summary, calendar and filter views have no preview |

## Next
- **New to Exment? Go on to**: [Search](/search)
- [Kanban view](/view_kanban)
- [Gantt chart view](/view_gantt)
- [Data list](/data_grid)
