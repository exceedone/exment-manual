# Dashboard
The dashboard is the screen shown when you log in to Exment, or when you click "HOME" or "the site name shown at the top left".  
You can freely arrange data lists, charts, calendars and so on, so that the information managed in Exment can be seen at a glance.  
This page is for people who build dashboards (system administrators for the ones everyone sees).

<figure class="dg" data-dg="dashboard" role="group" aria-label="How a dashboard is built">
<div class="dg-row">
<div class="dg-node c-teal"><i class="dg-i i-table"></i><div class="dg-t"><b>Tables, views</b><small>the data to show</small><small>(narrowed by views)</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group c-blue wide3"><div class="dg-title"><i class="dg-i i-home"></i>Dashboard (rows x columns)</div><div class="dg-node c-blue sm main"><i class="dg-i i-search"></i><div class="dg-t"><b>Filter bar (dashboard filter)</b></div></div>
<div class="dg-row keep">
<div class="dg-node c-green sm"><i class="dg-i i-list"></i><div class="dg-t"><b>Data list</b><small>a view as a list</small></div></div>
<div class="dg-node c-green sm"><i class="dg-i i-chart"></i><div class="dg-t"><b>Chart</b><small>18 chart types</small></div></div>
</div>
<div class="dg-row keep">
<div class="dg-node c-green sm"><i class="dg-i i-calendar"></i><div class="dg-t"><b>Calendar</b><small>month or list</small></div></div>
<div class="dg-node c-green sm"><i class="dg-i i-window"></i><div class="dg-t"><b>System</b><small>guide, HTML...</small></div></div>
</div></div>
</div>
<figcaption>Data of tables and views is shown by items placed in the rows and columns of a dashboard (data list, chart, calendar, system); the filter bar at the top narrows all charts together</figcaption>
</figure>

This page has the following contents.

| What you want to do | Where to look |
|---|---|
| Create a dashboard | Creating a new dashboard, Dashboard settings |
| Put lists, charts and so on on the dashboard | Select items to display |
| Decide what is shown on the horizontal and vertical axes of a chart | Chart settings details |
| Show it to other users and organizations | Sharing the dashboard |
| Filter, switch charts and sort on the screen | Using the dashboard |
  
### Dashboard display example
![Dashboard screen](img/dashboard/dashboard_sample.png)

<!-- mv:dashboards -->
**Watch the video (41 seconds)**  
From an empty dashboard to a list and a chart on one screen.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/dashboards_en.webp" width="1280" height="720" aria-label="Dashboard" style="max-width:100%;height:auto"><source src="/media/howto/dashboards_en.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="en" label="English" src="/docs/media/howto/dashboards_en.vtt?v=b1"></video>

<small>Voice: Kokoro (synthetic voice). Data and names on the screens are fictional.</small>
<!-- /mv:dashboards -->

## Creating a new dashboard
1. Click "Create Dashboard" at the top right of the dashboard screen.
![Dashboard screen](img/dashboard/dashboard_grid1.png)

2. Set the necessary items. For the meaning of the items, see "Dashboard settings" below.  
![The page for a new dashboard](img/dashboard/dashboard_grid2.png)


## Dashboard settings
#### Dashboard name (alphanumeric)
The name of the dashboard.  
It cannot be changed after saving.

#### Dashboard display name
The name shown on the screen when a dashboard is selected.  
Japanese can also be used. It can be changed after saving.

#### Dashboard type
Select either "System Dashboard" or "User Dashboard".

- <span class="heading_smaller_than_h5">"System Dashboard"</span>  
Only system administrators can set it. All users can use this dashboard.  

- <span class="heading_smaller_than_h5">"User Dashboard"</span>  
Users other than system administrators can also set it. Only the user who created it can use this dashboard.    

Note: a "System Dashboard" cannot be changed to a "User Dashboard" later.  
**A "User Dashboard" created by a system administrator** can be changed to a "System Dashboard" later.  
Note: when [User dashboard disabled](/config?id=user-dashboard-disabled) is set, general users can no longer create dashboards.


#### default
Select either "YES" or "NO".  
When there are several dashboards, the dashboard shown first when the dashboard is opened is the one set to "YES".  
Note: a dashboard set to "NO" can also be shown by selecting it from the list.  
Note: "Default" can be "YES" for only one dashboard.  
When "YES" is set for two or more dashboards, all except the one set to "YES" last change to "NO".

#### Dashboard Row (n)
Select the number of columns shown in each row of the dashboard.  
Up to 4 columns can be shown in one row.  
Note: when the number of columns increases, the display area of each one becomes smaller.

#### Dashboard Row (n) Max Height(px)
The maximum height, in pixels, of the items shown in that row. It can be set for each row.  
When the contents of an item exceed this height, the item scrolls inside.  
Enter an integer from 150 to 3000. When empty, it is 400px.

### Example of displaying four columns in one line
![Dashboard screen](img/dashboard/dashboard_grid3.png)  

## Dashboard filter settings
A "filter bar" that filters all charts at once can be shown at the top of the dashboard.  
Instead of creating a view for every condition (region, product, sales rep...), one dashboard lets you switch the condition and see the results.  
Note: See [Filtering with the filter bar](#filtering-with-the-filter-bar) for how to use it.

![Dashboard screen](img/dashboard/dashboard_filterbar_setting.png)

#### Filter source table
Select the table the filter choices are taken from.  
When left empty, the filter bar is not shown.

#### Filter items
Set the items shown on the filter bar, one per row. Add rows with "New".

| Setting | Description |
|---|---|
| Column | The column of the filter source table used for filtering. |
| Display name | The name shown on the filter bar. The column name is used when empty. |
| Default value | The value selected when the dashboard opens. For an item selected from a list, enter stored values separated by commas; for an item specified as a "from" / "to" range, enter "min~max" (either side may be left empty). Nothing is selected when empty. |
| Target boxes | The charts this filter applies to. When empty, every chart whose table has a column of the same name is filtered. Only saved charts are listed, so add the charts first and then select them on the settings screen. |

> Only charts whose table has **a column with the same name as the filter item** are filtered.  
> Other charts show "Not affected by filters".

> For a smooth experience on large tables, enable "Index Enabled" in [custom column settings](/column?id=search-index) for the columns used as filter items.

> When a dashboard is exported / imported with a [template](/template), its filter bar settings (target boxes included) are carried over as they are.

# Select items to display
Select the item you want to display from [New] at the top right of each column of the created dashboard. There are four types of items: "Data List", "System", "Chart" and "Calendar".  
Note: If a [plugin (dashboard)](/plugin_quickstart_dashboard) is installed, "Plugin" can also be selected.

![The kinds of items under [New] on the dashboard](img/dashboard/dashboard_grid4.png)  

After this, set what is displayed for each item.

## List of data
Select a table and a view, and the list of that data is displayed on the dashboard.

### Display example of data list
![A data list on the dashboard](img/dashboard/dashboard_detalist1.png)

### Data list setting items
![The settings of a data list](img/dashboard/dashboard_detalist2.png)

#### Item display name
Enter the name of the item to be displayed on the screen.  

#### display
Select how many data to display at one time.  

#### Target table
Select the target to be displayed from the created tables in [Custom table settings](/table).

#### Target view
Select the target to be displayed from [View](/view) in the selected target table.  
Note: Calendar views, kanban views, Gantt chart views and filter views cannot be selected. For a system dashboard, only system views can be selected.  

## system
Displays information about the system on the dashboard.  
Note: currently, "Guidelines", "Exment Latest News List", "Editor", "HTML", "Notify list" and "2D/JAN Barcode" can be displayed.

### System settings
![Dashboard screen](img/dashboard/dashboard_system2.png)

#### Item display name
Enter the name of the item to be displayed on the screen. 

#### Display Items
Select the items you want to view.

- ##### Guidelines
It can display information about the system.  
![Dashboard screen](img/dashboard/dashboard_system1.png)

- ##### Exment Latest News List
The latest information is obtained and displayed from the Exment official website.
![Dashboard screen](img/dashboard/dashboard_system3.png)

- ##### Editor
Enter the text freely and display it on the screen.
![Dashboard screen](img/dashboard/dashboard_system4.png)

- ##### HTML
Enter the content in HTML format and display it on the screen. *Scripts will also be executed. Do not paste HTML from an unknown source; enter only content you have checked.
![Dashboard screen](img/dashboard/dashboard_system5.png)

- ##### 2D/JAN Barcode  
Displays the button for 2D/JAN barcode scanning.  
The display name of the "2D/JAN Barcode Scan" button can be customized in the `.env` file by modifying the `EXMENT_TEXT_SCAN_BUTTON_JA/EN` variable.  

![Dashboard Screen](img/dashboard/dashboard_system6.png)

## chart
Data managed by Exment views (normal views, all-data views, summary views, etc.) can be displayed on the dashboard as one of 18 chart types, including bar, line and pie charts.  
A displayed chart can be filtered, switched to another chart type and sorted on screen (see [Using the dashboard](#using-the-dashboard)).  
Note: See [Chart settings details](#chart-settings-details) for details.

### Bar graph display example

![Dashboard screen](img/dashboard/dashboard_chart1.png)

### Display example of line graph
![Dashboard screen](img/dashboard/dashboard_chart2.png)

### Display example of pie chart
![Dashboard screen](img/dashboard/dashboard_chart3.png)

### Chart setting items
![The settings of a chart](img/dashboard/dashboard_chart4.png)

#### Item display name
Enter the name of the item to be displayed on the screen.

#### Chart type
Select one of the following 18 chart types.

| Category | Chart types |
|---|---|
| Basic | Bar, Line, Pie |
| Single series | Horizontal bar, Area chart, Doughnut chart, Radar chart, Funnel chart, Gauge, Scatter |
| Multi-series | Grouped bar, Stacked bar, Multi-line, Heatmap, Stacked area, Treemap, Sunburst, Boxplot |

A multi-series chart displays multiple data series for each category on the horizontal axis (for example, monthly sales by product).

To use a multi-series chart, the summary view must be grouped by two or more columns. Among the group columns, the column selected in [Series column](#series-column-multi-series) (the second column by default) defines the series, and the first of the other columns defines the horizontal axis.

<div class="row">
<div class="col-sm-4">

![Dashboard screen](img/dashboard/dashboard_chart_type_hbar.png)
<p class="small" style="text-align:center;margin-top:-1.5em">Horizontal bar</p>

</div>
<div class="col-sm-4">

![Dashboard screen](img/dashboard/dashboard_chart_type_area.png)
<p class="small" style="text-align:center;margin-top:-1.5em">Area chart</p>

</div>
<div class="col-sm-4">

![Dashboard screen](img/dashboard/dashboard_chart_type_doughnut.png)
<p class="small" style="text-align:center;margin-top:-1.5em">Doughnut chart</p>

</div>
<div class="col-sm-4">

![Dashboard screen](img/dashboard/dashboard_chart_type_radar.png)
<p class="small" style="text-align:center;margin-top:-1.5em">Radar chart</p>

</div>
<div class="col-sm-4">

![Dashboard screen](img/dashboard/dashboard_chart_type_funnel.png)
<p class="small" style="text-align:center;margin-top:-1.5em">Funnel chart</p>

</div>
<div class="col-sm-4">

![Dashboard screen](img/dashboard/dashboard_chart_type_gauge.png)
<p class="small" style="text-align:center;margin-top:-1.5em">Gauge</p>

</div>
<div class="col-sm-4">

![Dashboard screen](img/dashboard/dashboard_chart_type_scatter.png)
<p class="small" style="text-align:center;margin-top:-1.5em">Scatter</p>

</div>
<div class="col-sm-4">

![Dashboard screen](img/dashboard/dashboard_chart_type_mbar.png)
<p class="small" style="text-align:center;margin-top:-1.5em">Grouped bar</p>

</div>
<div class="col-sm-4">

![Dashboard screen](img/dashboard/dashboard_chart_type_sbar.png)
<p class="small" style="text-align:center;margin-top:-1.5em">Stacked bar</p>

</div>
<div class="col-sm-4">

![Dashboard screen](img/dashboard/dashboard_chart_type_mline.png)
<p class="small" style="text-align:center;margin-top:-1.5em">Multi-line</p>

</div>
<div class="col-sm-4">

![Dashboard screen](img/dashboard/dashboard_chart_type_heatmap.png)
<p class="small" style="text-align:center;margin-top:-1.5em">Heatmap</p>

</div>
<div class="col-sm-4">

![Dashboard screen](img/dashboard/dashboard_chart_type_sarea.png)
<p class="small" style="text-align:center;margin-top:-1.5em">Stacked area</p>

</div>
<div class="col-sm-4">

![Dashboard screen](img/dashboard/dashboard_chart_type_treemap.png)
<p class="small" style="text-align:center;margin-top:-1.5em">Treemap</p>

</div>
<div class="col-sm-4">

![Dashboard screen](img/dashboard/dashboard_chart_type_sunburst.png)
<p class="small" style="text-align:center;margin-top:-1.5em">Sunburst</p>

</div>
<div class="col-sm-4">

![Dashboard screen](img/dashboard/dashboard_chart_type_boxplot.png)
<p class="small" style="text-align:center;margin-top:-1.5em">Boxplot</p>

</div>
</div>

#### Target table
Select the target to be displayed from the created tables in [Custom table settings](/table).  
Note: Tables you have permission to view are shown as options.

#### Target view
Select the target to be displayed from the views (List views, All data views, Summary views, etc.) in the selected target table.  
Note: Calendar views, kanban views, Gantt chart views and filter views cannot be selected. For a system dashboard, only system views can be selected.  
Note: To use a multi-series chart, select a summary view.  

#### X-axis item
Select the X axis (horizontal axis) to be displayed as a graph.  
Note: See [Chart settings details](#chart-settings-details) for details.  

#### Y-axis items
Select the Y axis (vertical axis) to be displayed as a graph.  
Note: See [Chart settings details](#chart-settings-details) for details.  

#### Series column (multi-series)

This setting is shown only when a multi-series chart type is selected.

Select the column to use for the series from the group columns of the summary view. If none is selected, the second group column is used as the series.

![Dashboard screen](img/dashboard/dashboard_chart_series_setting.png)

#### Chart filter fields

Select the columns to use as filters for this chart only. Multiple columns can be selected.

The selected columns appear under the chart's **Filter** button (see [Filtering one chart](#filtering-one-chart)).

If no columns are selected, the **Filter** button is not displayed.

![Dashboard screen](img/dashboard/dashboard_chartfilter_setting.png)

#### Other chart-specific options

![Dashboard screen](img/dashboard/dashboard_chart5.png)

The selected options are applied to the chart.

Note: **Show axis label**, **Show axis name**, and **Start at zero** are available only for Bar and Line charts.

## Calendar
Displays the data of a calendar view of Exment on the dashboard. The display format can be chosen from two types: "Monthly" and "List".
>The displayed text can be changed in [Headline display column setting](/table?id=heading-display-column-setting).

### Monthly display example
![Dashboard screen](img/dashboard/dashboard_calendar1.png)  

### List display example
![Dashboard screen](img/dashboard/dashboard_calendar2.png)  

### Calendar settings
![Dashboard screen](img/dashboard/dashboard_calendar3.png)  

#### Item display name
Enter the name of the item to be displayed on the screen.

#### Calendar type
Select the calendar you want to display from the two types "Monthly" and "List".

#### Target table
Select the target to be displayed from the created tables in [Custom table settings](/table).
Note: Only the tables for which the calendar view is set are displayed as options.

#### Target view
Select the target to be displayed from the calendar views in the selected target table.  


## Chart settings details
The X-axis and Y-axis items set for a chart (graph) depend on the target view.  

### When the target view is an all-data view or a normal view

#### X-axis item
The following 2 kinds of choices are shown for the X axis. Select one of them.

- The "Chart Label" item.  
![Dashboard screen](img/dashboard/setting_x1.png)  

When selected, the [heading display column setting of the custom table](/table?id=heading-display-column-setting) is shown on the X axis.  

![Dashboard screen](img/dashboard/setting_x2.png)  


- The items shown in ["Select view columns" of the custom view settings](/view?id=display-column-selection). When selected, the values of the selected column are shown on the X axis.  
![Dashboard screen](img/dashboard/setting_x4.png)  


#### Y-axis items
Only the following choice is shown for the Y axis.

- Among the items shown in ["Select view columns" of the custom view settings](/view?id=display-column-selection), the columns of the following types. When selected, the values of the selected column are shown on the Y axis.
    - Integer
    - Decimal
    - Currency

### When the target view is a summary view

#### X-axis item
Only the following choice is shown for the X axis.

- The "Chart Label" item.  
![Dashboard screen](img/dashboard/setting_x1.png)  

When selected, the values set in ["Select grouping columns" of the custom view settings](/view?id=group-column-selection) are shown on the X axis.  
![Dashboard screen](img/dashboard/setting_x5.png)  
![Dashboard screen](img/dashboard/setting_x6.png)  

#### Y-axis items
The following 2 kinds of choices are shown for the Y axis. Select one of them.

- Among the items shown in ["Select grouping columns" of the custom view settings](/view?id=group-column-selection), the columns of the following types. When selected, the values of the selected column are shown on the Y axis.
    - Integer
    - Decimal
    - Currency

![Dashboard screen](img/dashboard/setting_x5.png)  

![Dashboard screen](img/dashboard/setting_x8.png)  


- The items shown in ["Select summary columns" of the custom view settings](/view?id=calculation-column-selection). When selected, the values of the selected column are shown on the Y axis.

![Dashboard screen](img/dashboard/setting_x7.png)  

![Dashboard screen](img/dashboard/setting_x9.png)  

## Sharing the dashboard
Share a dashboard you created with other users and organizations.  
Note: Only "User Dashboard" can be shared. ("System Dashboard" is open to all users from the start.)  

#### How to share
1. Click the "Share" button on the dashboard settings screen.  
Note: This button is not shown when creating a new dashboard.
![Data screen](img/dashboard/dashboard_share1.png)  

2. The dashboard sharing dialog is displayed.
![The Share dialog of a dashboard](img/dashboard/dashboard_share2.png)  

3. Add the users or organizations to share with, and click "Submit". The dashboard is now shared.  
![Data screen](img/dashboard/dashboard_share3.png)  

# Using the dashboard

You can filter charts, switch between chart types, and sort chart data directly on the dashboard. Except for changing colors, these operations do not change the dashboard settings, chart settings, or underlying data.

![Dashboard screen](img/dashboard/dashboard_filterbar1.png)

| Operation | What it does | Scope |
|---|---|---|
| [Filter bar](#filtering-with-the-filter-bar) | Applies filters to charts across the dashboard | Whole dashboard |
| [Clicking a chart](#filtering-by-clicking-a-chart) | Selects a value in the filter bar | Whole dashboard |
| [Chart filter](#filtering-one-chart) | Filters a single chart | One chart |
| [Chart type switch](#switching-the-chart-type) | Displays the same data using a different chart type | One chart |
| [Options menu (⋯)](#options-menu) | Sorts data, displays data labels, and exports data | One chart |
| [Colors](#changing-chart-colors) | Changes the colors of bars, slices, and other chart elements | One chart |

## Filtering with the filter bar

When [dashboard filter settings](#dashboard-filter-settings) are configured, a filter bar appears at the top of the dashboard.

Selecting a value in the filter bar applies the corresponding condition to every chart targeted by that filter.

Note: The filter bar is not shown to users who do not have view permission on the filter source table.

![Dashboard screen](img/dashboard/dashboard_filterbar_item.png)

#### Selecting values

Click a filter item and select a value from the list. You can select multiple values.

Once a value is selected in another filter, the list shows only values that have data matching it. For example, after selecting the region "Kanto", the sales representative filter lists only representatives associated with that region.

![Dashboard screen](img/dashboard/dashboard_filterbar2.png)

Date and datetime columns are specified as a "from" / "to" range instead of a list. Number columns also switch to a range when they have too many values to list.

> If a filter contains too many values to display, narrow down the results by selecting a value in another filter first.

#### Clearing the filter

Click "Reset" to restore the [default filter values](#filter-items).

If no default values are configured, all filters are cleared.

#### Charts not affected by the filter

Charts that are not affected by the filter bar display "Not affected by filters". Charts to which some filter items do not apply display "Filters not applied here".

These messages help you understand how the selected filters affect the displayed data.

![Dashboard screen](img/dashboard/dashboard_filter_badge.png)

> The filter conditions are stored in the URL. You can use the browser's Back and Forward buttons to return to previous filter conditions. Sharing the URL allows others to view the dashboard with the same filter conditions.

> The last selected conditions are remembered for each user and restored the next time the dashboard is opened.

## Filtering by clicking a chart

Clicking a bar, slice, or other chart element selects the corresponding value in the filter bar and filters the other charts accordingly.

The clicked chart continues to display all values. The selected value is highlighted in full color, while the other values appear faded.

![Dashboard screen](img/dashboard/dashboard_chart_click.png)

| Action | Result |
|---|---|
| Click a value | Selects only that value. |
| Click the selected value again (when it is the only selected value) | Clears the selection. |
| Ctrl + click (⌘ + click on Mac) | Adds the value to the selection. If the value is already selected, clicking it again removes only that value from the selection. |

**Notes:**

- This feature is available when the chart's horizontal-axis column is included in the filter bar.
- Available only for charts of a summary view. Not available when the horizontal-axis column is an item specified as a "from" / "to" range (such as a date column) or a multiple-value column.
- This feature is not available for Radar chart, Gauge, Treemap, Sunburst and Boxplot.
- When a value is selected in the filter bar, a chart whose horizontal axis corresponds to that filter item is not filtered by that selection. Instead, the selected value is highlighted.

## Filtering one chart

The chart filter applies only to the current chart. Other charts are not affected.

When [chart filter fields](#chart-filter-fields) are configured for a chart, a "Filter" button appears in the top-right corner of the chart.

![Dashboard screen](img/dashboard/dashboard_chart_toolbar.png)

Click "Filter" and select the values you want to display.

The button indicates the number of active filter fields. Click "Reset" to clear the chart filter conditions.

If a field contains more than 8 values, a search box appears above the list to help you find the values you need.

Date and datetime columns are specified as a "from" / "to" range instead of a list. Number columns also switch to a range when they have too many values to list.

![Dashboard screen](img/dashboard/dashboard_chartfilter1.png)

**Notes:**

- Chart filters can be used together with the filter bar. In this case, both sets of filter conditions are applied.
- Chart filter selections are cleared when you reload the page (F5).

## Switching the chart type

Use the chart type selector in the top-right corner of a chart to display the same data using a different chart type.

The selected chart type is remembered for each user and is used the next time that user opens the dashboard.

Selecting the original chart type clears the chart type switch and restores the original type.

**Note:** Single-series charts can only be switched to other single-series chart types, and multi-series charts only to other multi-series chart types. For example, a bar chart can be switched to a doughnut chart or a scatter chart, but not to a stacked bar chart (multi-series).

## Options menu

Click "⋯" in the top-right corner of a chart to open the options menu.

![Dashboard screen](img/dashboard/dashboard_chart_menu.png)

| Menu | Description |
|---|---|
| Sort by | Sorts data by a horizontal-axis item or by value, in ascending or descending order. |
| Data labels | Displays values on each bar, point, or other supported chart element. Shown only for Bar, Line, Pie, Horizontal bar, Area chart, Scatter, Grouped bar, Stacked bar, Multi-line and Stacked area. |
| Export data | Downloads the displayed data as a CSV file. |
| Reset colors | Restores the original colors. Shown only to users who can change colors, and only when colors have been changed. |
| Reset | Restores the default sorting and data label settings. |

**Notes:**

- Sorting and data label settings are remembered for each user.
- "⋯" is not shown on a chart that has no menu items available.

## Changing chart colors

Users with dashboard editing permissions can right-click a bar, slice, or other supported chart element to change its color.

Choose a color from "Theme colors" or "Standard colors", select "More colors..." to choose a custom color, or select "Automatic" to restore the original color.

For bar charts, pie charts, and similar chart types, colors can be changed for individual bars or slices. For single-color chart types, such as line and area charts, and for multi-series charts, colors can be changed for each series.

![Dashboard screen](img/dashboard/dashboard_chart_color.png)

Selecting "More colors..." opens a color palette where you can choose a custom color.

Click a color in the palette or enter RGB values. Use the ↕ control to switch between HSL and HEX formats, then click "OK" to apply the color.

![Dashboard screen](img/dashboard/dashboard_chart_color2.png)

**Notes:**

- Changed colors are saved in the chart settings and are visible to all users.
- Users with view-only permissions cannot change chart colors.
- Heatmap and Boxplot charts do not support color changes.

## Example: a bar chart of sales per month
Show the monthly total of a "Sales" table (a date column "Sales date" and a currency column "Amount") as a bar chart.

1. In the "Sales" table, make a [summary view](/view). Choose "Sales date" (year and month) as the group column and the sum of "Amount" as the summary column.
2. On the dashboard, press [New] at the top right of the column and choose "Chart".
3. Enter the following and save.
   - Item display name: Sales per month
   - Chart Type: Bar chart
   - Target Table: Sales
   - Target View: the summary view from step 1
   - Axis X: Sales date
   - Axis Y: the sum of Amount
4. The bar chart appears. Click a bar to filter by that month ([Filtering by clicking a chart](#filtering-by-clicking-a-chart)).

## Common problems
| Problem | Where to look |
| --- | --- |
| The view you want is not in "Target View" | Calendar, kanban, Gantt chart and condition views cannot be chosen. A system dashboard can use system views only |
| A chart is empty or not what you expected | The X and Y axis items and the kind of view ([Chart settings details](#chart-settings-details)). Use a summary view to add things up |
| Others cannot see your dashboard | A user dashboard is seen only after you share it ([Sharing the dashboard](#sharing-the-dashboard)) |
| A data list looks empty to someone | Does that person have rights to the table? Only the data they may see is shown |
| You cannot change chart colors | You need edit rights. Heatmaps and box plots cannot change colors |

## Next
- [Custom view](/view)
- [Menu](/menu)
