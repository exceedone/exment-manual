# Data import / export  
This page explains the screens for putting the data of a table out to a file (csv, xlsx) (export) and for putting data in from a file (import).  
It is for people who want to move data from Excel and other places into Exment, and for those who want to use Exment data in a spreadsheet.

| What you want to do | Where to look |
|---|---|
| Put data out to a file (all columns) | [Data export](/data_import_export?id=data-export) |
| Put data out to a file in the shape of the view you are looking at | "Data export (view)" |
| Put data in from a file | "Data import" |
| Import and export by command | [Data import / export by command](/data_cmd_import_export) |
| Put in a large amount of data at once by command | [Bulk data insert](/data_bulk_insert) |

## Which way to put data in
| Way | When it fits | How many | Checks |
| --- | --- | --- | --- |
| Import on the screen (this page) | Usually this. No login to the server needed | Up to 5,000 records at a time | The same checks as the screen. The rows with errors are shown |
| [Import by command](/data_cmd_import_export) | More than 5,000 records, or at a set time | Many (it takes time) | The same checks as the screen |
| [Bulk data insert](/data_bulk_insert) | Tens of thousands of new records, quickly | Very many | Almost none. It cannot update |

Both file formats can be imported.

| Format | When it fits |
| --- | --- |
| Excel (xlsx, recommended) | Importing parent and child tables (1:n) together, or using [Changing the method of specifying parent table data](#changing-the-method-of-specifying-parent-table-data) |
| CSV | Importing one table only, or using a file made by another system |

## The flow of an import
<svg class="flow has-tall" viewBox="0 0 760 170" role="img" aria-label="The flow of an import on the screen">
<title>Output the template, write the data, import, and if there are errors fix them and import again</title>
<defs><marker id="ie1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="24" width="160" height="72" rx="8"/><text x="90" y="48">1. Template output</text><text class="sub" x="90" y="72">CSV or Excel</text>
<rect class="box" x="200" y="24" width="160" height="72" rx="8"/><text x="280" y="48">2. Write the data</text><text class="sub" x="280" y="72">from the 3rd row</text>
<rect class="box main" x="390" y="24" width="160" height="72" rx="8"/><text x="470" y="48">3. Import</text><text class="sub" x="470" y="72">choose the primary key</text>
<rect class="box" x="580" y="24" width="170" height="72" rx="8"/><text x="665" y="48">4. Check the result</text><text class="sub" x="665" y="72">the list is reloaded</text>
<path class="line" marker-end="url(#ie1)" d="M170 60H198"/>
<path class="line" marker-end="url(#ie1)" d="M360 60H388"/>
<path class="line" marker-end="url(#ie1)" d="M550 60H578"/>
<path class="line" marker-end="url(#ie1)" d="M470 96V140H280V98"/>
<text class="sub" x="375" y="158">If an error message is shown, fix those rows and import again</text>
</svg><svg class="flow-tall" viewBox="0 0 360 447" role="img" aria-label="The flow of an import"><rect width="360" height="447" rx="12" fill="#ffffff"/><rect x="14" y="14" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="34" r="13" fill="#1d5fd6"/><text x="36" y="39" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">1</text><text x="58" y="39" font-size="16" fill="#0f2150" font-weight="700">Output the template</text><text x="58" y="61" font-size="14" fill="#0f172a">[Import/Export] on the list</text><text x="58" y="82" font-size="14" fill="#0f172a">Choose CSV or Excel</text><path d="M180 97V109" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 107h14l-7 9z" fill="#0f2150"/><rect x="14" y="118" width="332" height="59" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="138" r="13" fill="#1d5fd6"/><text x="36" y="143" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">2</text><text x="58" y="143" font-size="16" fill="#0f2150" font-weight="700">Write the data</text><text x="58" y="165" font-size="14" fill="#0f172a">From the 3rd row, one record a row</text><path d="M180 180V192" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 190h14l-7 9z" fill="#0f2150"/><rect x="14" y="201" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="221" r="13" fill="#1d5fd6"/><text x="36" y="226" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">3</text><text x="58" y="226" font-size="16" fill="#0f2150" font-weight="700">Import</text><text x="58" y="248" font-size="14" fill="#0f172a">Choose the file and the primary key</text><text x="58" y="269" font-size="14" fill="#0f172a">Up to 5,000 records at a time</text><path d="M180 284V296" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 294h14l-7 9z" fill="#0f2150"/><rect x="14" y="305" width="332" height="59" rx="10" fill="#eef4ff" stroke="#127f8e" stroke-width="1.5"/><circle cx="36" cy="325" r="13" fill="#127f8e"/><text x="36" y="330" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">4</text><text x="58" y="330" font-size="16" fill="#0f2150" font-weight="700">Check the result</text><text x="58" y="352" font-size="14" fill="#0f172a">The list is loaded again</text><rect x="14" y="374" width="332" height="59" rx="10" fill="#ffffff" stroke="#0f2150" stroke-width="1.5" stroke-dasharray="5 4"/><text x="26" y="399" font-size="16" fill="#0f2150" font-weight="700">When there is an error</text><text x="26" y="421" font-size="14" fill="#0f172a">Fix those rows and do 3 again</text></svg>

## Types of data export / import functions
- Currently, the export and import functions are of the following kinds.
    - <span class="heading_smaller_than_h5">Export</span>  
    Exports (outputs) the data of the saved table, for all columns.  

    - <span class="heading_smaller_than_h5">Export (view)</span>  
    Exports (outputs) the data of the table in the shape of the view now shown.  

    - <span class="heading_smaller_than_h5">Import</span>  
    Imports (inputs) the data of a table from a csv or xlsx file.  

- Click the [Import/Export] button on the data list screen of a table to show the following menu.
![Data screen](img/data/data_export_import_button1.png)  

>Items you do not use can be hidden with the [setting values](/config?id=import-export).


## Data export
Exports (outputs) the data of a table to a file.  
The file format is csv or xlsx (recommended).  

### Method of operation
- Show the data list screen.
![Data screen](img/data/data_grid1.png)  

- The [Import/Export] button is shown at the top right of the page. Click it.  
![Data screen](img/data/data_export1.png)  


- A menu is shown. Select the item you want to output.  
![Data screen](img/data/data_export2.png)  
    - <span class="heading_smaller_than_h5">All</span>  
    Outputs all the data of that table.  
    Note: however, **data the logged-in user has no permission for is not output.**  
    
    - <span class="heading_smaller_than_h5">Current page</span>  
    Outputs the data list of the page now open.

    - <span class="heading_smaller_than_h5">All (with comments)</span>  
    Outputs all the data of that table and the comments of each record.  
    The comments are output to the sheet "comment" in the Excel format, and to the file "comment" in the CSV format.  
    Note: shown only for tables where "Use Comment" of the custom table setting is YES.  
    Note: the comment output is for reading. On import, the "comment" sheet (file) is not taken in.

- Click the [CSV] or [Excel] button to download the data as a file.  
![Export file](img/data/data_export3.png)

### Output item list
##### ID  
A positive integer numbered automatically in sequence when the data is registered.

##### System ID (20 digits)
20 alphanumeric characters given automatically when the data is registered. It is seldom shown on the screen. It is used to tell the data apart.  

##### Parent Data ID  
The id of the parent table, when that table is registered as the n of a "1:n" relation setting. Blank when there is no relation setting.  

##### Parent Data Table Name  
The parent table name (alphanumeric), when that table is registered as the n of a "1:n" relation setting. Blank when there is no relation setting.  

##### Custom columns  
The values registered as custom columns are output, column by column.  

##### Created date, updated date, deleted date  
The date and time the data was created, updated and deleted are each output.  

### Export 1: n relation  
- When you export data on a table registered as the "1" of a "1:n" relation setting, **the data list of the related "n" is exported at the same time.**  

Example: a relation setting is saved with "Contract information" as 1 and "Contract detail information" as n  
![1:n relation](img/data/data_export4.png)  
- When the data export is run on the "Contract information" screen (note: the "customers" in the image are test data)  
![1:n relation](img/data/data_export5.png)  
- The data of both "Contract information" and "Contract detail information" is output.
![1:n relation](img/data/data_export6.png)  
![1:n relation](img/data/data_export7.png)  
- "Parent Data ID" and "Parent Data Table Name" of the "n" data list hold the ID and the table name of the related parent table.

### Export n: n relation
- When you export data on a table registered as the original n of an "n:n" relation setting, **the link information with the related "n" is exported at the same time.**  

Example: a relation setting is saved with "Organization information" and "User information" as n:n  
![n:n relation](img/data/data_export8.png)  
- When the data export is run on the "Organization information" screen,  
![n:n relation](img/data/data_export9.png)  
- the data of "Organization information" is output. In addition, the data that links "User information" and "Organization information" is output.
![n:n relation](img/data/data_export10.png)  
![n:n relation](img/data/data_export11.png)  
- "parent_id" holds the ID of the parent organization information, and "child_id" the ID of the child user information.  


### other noteworthy things
- In both the CSV format and the Excel format, the first row is the column name (alphanumeric) and the second row is the column display name. Please note that the CSV format also has two header rows.  
- A file output in the CSV format has the character code UTF-8, the line break code LF, and no BOM. If Excel shows broken characters, write `EXMENT_EXPORT_APPEND_CSV_BOM=true` in the `.env` of the server to add a BOM.  
- Choosing "Export with the date and times in your time zone (...)" in the export menu gives the date and times in your own time zone instead of the time zone of the site ([language and time zone of each user](/user_locale)).  
- When several sets of data are output because of relation settings, the Excel format has several sheets, and the CSV format puts several csv files into a zip.  
- For a table with many rows, export in the CSV format. The Excel format (xlsx) is built wholly in memory before it is written, so a very large table can run out of memory.  


### Changing output values when exporting
On export, the columns "Parent Data ID", "Select (From Table)", "User" and "Organization" usually hold the ID of the data of the referenced table. This can be **changed to the value of a custom column of the referenced table.**  
The steps are written below.  


#### For parent_id (Parent Data ID)
1. Open the relation setting screen.

2. In "Key column when exporting", set the custom column you want to output on export, and save.  
![Data screen](img/data/data_import_column1.png)

3. When you export data after that, the output value is the value of the selected custom column instead of the id. 

Usually:
![Data screen](img/data/data_import_column2.png)  
  
With "Key column when exporting" specified:
![Data screen](img/data/data_import_column3.png)  

#### For "Select (From Table)", "User" and "Organization"
1. Open the custom column setting screen of that column.

2. In "Key column when exporting", set the custom column you want to output on export, and save.  
![Data screen](img/data/data_export_column1.png)

3. When you export data on the referring table after that, the output value is the value of the selected custom column instead of the id. 

Usually:
![Data screen](img/data/data_export_column2.png)  
  
With "Key column when exporting" specified:
![Data screen](img/data/data_export_column3.png)  







## Data export (view)
Exports (outputs) the data of a table to a file, in the shape of the view now shown.  
The file format is csv or xlsx (recommended).  

### Method of operation
- Show the data list screen.
![Data screen](img/data/data_grid1.png)  

- The [Import/Export] button is shown at the top right of the page. Click it.  
![Data screen](img/data/data_export1.png)  


- A menu is shown. Select the item you want to output.
![Data screen](img/data/data_viewexport1.png)  
    - <span class="heading_smaller_than_h5">All</span>  
    Outputs all the data of that table.  
    Note: however, **data the logged-in user has no permission for is not output.**  

    - <span class="heading_smaller_than_h5">Current page</span>  
    Outputs the data list of the page now open.

- Click the [CSV] or [Excel] button to download the data as a file. The items of the view now shown are output as they are.  
![Export file](img/data/data_viewexport2.png)






## Data import
Imports (inputs) the data of a table from a file.  
The file format is csv or xlsx (recommended). The data must be prepared beforehand in the format Exment defines.

The flow is as follows.

1. Output the template ("Template output")  
2. Write the data you want to take in into the template ("List of import items")  
3. Run the import ("Execute data import")

> Currently, for performance reasons, up to 5000 records can be imported at a time (`EXMENT_IMPORT_MAX_ROW_COUNT` in the `.env` of the server changes it).  
To register more than 5000 records at a time, consider the [bulk data insert](/data_bulk_insert).

### Method of operation

#### Template output
Output the template file for taking data in.

- Show the data list screen.
![Data screen](img/data/data_grid1.png)  

- The [Import/Export] button is shown at the top right of the page. Click it.  
![Data screen](img/data/data_export1.png)  

- Under the template output of the import, click [CSV] or [Excel].
![Data screen](img/data/data_import1.png)  

- The CSV or Excel file for taking data in is downloaded.  
![Data screen](img/data/data_import2.png)  
Note: the file format is the same as when output with "Export".  
The template is output with 0 records.

- Write the data you want to take in into the output template.

### List of import items
##### ID  
A positive integer numbered automatically in sequence when the data is registered.  
Write it only when you want to decide this ID yourself on import.  
When you do not need to decide it, leave it blank. The system enters a value automatically on import.  

##### System ID (20 digits)  
20 alphanumeric characters given automatically when the data is registered. It is seldom shown on the screen.  
Write it only when you want to decide this system ID yourself on import.  
When you do not need to decide it, leave it blank. The system enters a value automatically.  

##### Parent Data ID  
Usually, leave it blank.  
When the table to import is registered as the n of a "1:n" relation setting, enter the id of the parent table.  
![Data screen](img/data/data_import11.png)  
Note: by default the ID of the data of the parent table is specified, but **a custom column can also be specified for the import**. See "[Changing the method of specifying parent table data](#changing-the-method-of-specifying-parent-table-data)" for details.  

##### Parent Data Table Name  
Usually, leave it blank.  
When that table is registered as the n of a "1:n" relation setting, enter the parent table name (alphanumeric).  
![Data screen](img/data/data_import12.png)  

##### Custom columns  
Write the values to register as custom columns.  
Note: how to write a value differs with the column type. Check "[Custom column input method when importing](#custom-column-input-method-when-importing)" below.

##### Created date, updated date, deleted date  
Usually, leave them blank.  
Write them only when you want to decide the date and time the data was created, updated and deleted yourself.  
When blank, the system enters the values automatically on import.


### Execute data import
Run the import from the screen.

- Show the data list screen.
![Data screen](img/data/data_grid1.png)  

- The [Import/Export] button is shown at the top right of the page. Click it.  
![Data screen](img/data/data_export1.png)  

- Under "Import (CSV)" or "Import (Excel)", click "Import".
![Data screen](img/data/data_import6.png)  

- The import dialog is shown.  
![Data screen](img/data/data_import7.png)  

- In "Import File", select the import template file in which you wrote the data.  
  **When there is a row of only commas (`,,,,`) or only blanks in the middle of the file, the rows after it may not be imported.** No error is shown: the screen just says "Success Import!". Saving a sheet that has empty rows as CSV in Excel can make rows of only commas. Delete the empty rows in the middle before you import, and check the number of records after the import.

- In "Promary Key" (primary key), select the primary key used to tell new data from updated data on import.  
For details, check "Primary key type" below.

- When the settings are done, click [Submit] of the dialog.

- You can also choose the following.

  | Item | Content |
  | --- | --- |
  | Error Handling | When some rows have errors, choose "Do not capture all data." (import nothing) or "Normal data is captured, but error data is not imported." |
  | Time zone of the date and times of the file | Choose whether the date and times in the file are in the time zone of the site or in your time zone. Columns of only a date do not change |
  | Import Plugin | To import a file of your own format, choose an [import plugin](/plugin_quickstart_import) uploaded beforehand |

- When there is a problem in the import data, "Error Message" shows the row number after the header and the contents of the error.
![Import error](img/data/data_import8.png)
Note: the import does not succeed when an item set as "[Required](/column?id=entry-details-common)" in the custom column setting has no value. Check that nothing is missing in the import template file.
- When the import ends correctly, the dialog closes and the data is loaded again.


### When you import a file exported from another site
Do not import a file exported from another site as it is into a table that already has data. Each site has its own ID numbers, so data that has nothing to do with it may be overwritten, or the ID of existing data may change and its detail records may lose their parent. Even when data is overwritten, no error may be shown: the screen may just say "Success Import!". Always take a backup before you import.

You can import it into empty tables with "ID" as the primary key (when the detail tables, the partner tables of "n:n" and the trash are empty too). Import the referenced tables first. File columns are not imported. Columns that select a user may show another person, because the numbers differ from site to site.

To move a whole site to another environment, see [Backup and Restore](/backup). To move only the settings of the tables, use a [template](/template), and import the data into the empty tables it creates.

### Judgment method for newly added data and updated data
On import, each row is judged to be data to add newly or data that updates existing data.  
This is how it is judged.

- On the import screen, specify the "primary key" column used for the judgment. (Here it is "ID".)  
Note: the primary key is selected at import. See "Primary key type" below.

- On import, the system looks at the value of the ID column of the import data.
![Data screen](img/data/data_import3.png)  

    - When the ID of the import data is blank, it is treated as data to add newly.
![Data screen](img/data/data_import4.png)  

    - When the ID of the import data has a value, the system looks for data with the same ID among the data already registered.  
![Data screen](img/data/data_import5.png)  
    If there is data with the same ID, that data is updated with the contents of the import data.  
    If there is none, the import data is added newly. Its ID is then the ID of the import data.  


### Primary key type

- ##### ID (recommended)  
An integer the system gives automatically. It is also used for relations with other tables and so on.  
It is easy to use, and easy to fill in beforehand. However, because it is numbered automatically, the numbers differ from site to site. Before you import a file exported from another site, see "[When you import a file exported from another site](?id=when-you-import-a-file-exported-from-another-site)".

- ##### System ID (20 digits)  
20 alphanumeric characters the system gives automatically when the data is saved.  
Before you import a file exported from another site, see "[When you import a file exported from another site](?id=when-you-import-a-file-exported-from-another-site)".  

- ##### Unique column  
A column set to YES for both "Unique" and "Index Enabled" in the custom column setting can be selected as the primary key. (Example: e-mail address, user code, customer code)    

### Custom column input method when importing
How to write a value on import differs with the kind of the custom column.  
Check the contents below.

**An empty cell means "make it empty".** When a registered record is updated and a cell is empty, the present value is erased. For a file or image column, the file is taken off the record.  
Delete the whole column from the file to import when its values should not change. A column that is not in the file keeps its present values.

##### Select (Save Value and Label)  
Enter the "value" registered in the database, or the "label" shown on the screen.  

##### Select (From Table), User, Organization  
Enter the **ID of the referenced table**.  
![Data screen](img/data/data_import10.png)  
Note: by default the ID of the data of the referenced table is specified, but **a custom column can also be specified for the import**. See "[Changing the method of specifying parent table data](#changing-the-method-of-specifying-parent-table-data)" for details.  

##### YES/NO  
Enter "YES" or "NO", or "1" or "0".  

##### Select 2-value  
Enter the display text or the value of the "Select 2-value" entered on the custom column screen.  
![Data screen](img/data/data_import9.png)  

##### Others  
Enter the value to register as it is.  

### Changing the method of specifying parent table data
<a id="change-of-specification-method-of-data-of-parent-table"></a>
On import, the columns "Parent Data ID", "Select (From Table)", "User" and "Organization" usually hold the ID of the data of the referenced table. This can be **specified by the value of a custom column instead.**  
The steps are written below.  


#### If parent_id (parent data ID)
1. Open the relation setting screen.

2. In "Key column when importing", set the custom column used to look up the value on import, and save.  
Note: only columns specified as "Index Enabled" (search index) in the custom column setting can be specified.  
![Data screen](img/data/data_import13.png)

3. After that, download the Excel file for import on the child table. The "##setting##" sheet holds the child table name, "parent_id", and the custom column name of the parent table you specified.  
![Data screen](img/data/data_import14.png)  

4. Without changing the contents of this sheet, write the import data in the sheet of the child table.  
In the "parent_id" column, write the value of the custom column registered in **Key column when importing**.  
In the example below, the value of "Contract code" of the parent table "Contract information" is entered.
![Data screen](img/data/data_import15.png)  
![Data screen](img/data/data_import16.png)  

5. After that, run the import.

#### For "Choices (select from a list of values ​​in another table)", "User", or "Organization"
1. Open the custom column setting screen of that column.

2. In "Key column when importing", set the custom column used to look up the value on import, and save.  
Note: only columns specified as "Index Enabled" (search index) in the custom column setting can be specified.  
![Data screen](img/data/data_import17.png)

3. After that, download the Excel file for import on the referring table. The "##setting##" sheet holds the referring table name, "value." + the custom column name of the referring table, and the custom column name of the referenced table.  
![Data screen](img/data/data_import18.png)  

4. Without changing the contents of this sheet, write the import data in the sheet of the referring table.  
In the custom column of the referring table, write the value of the custom column of the referenced table registered in **Key column when importing**.  
In the example below, the value of "Customer code" of the referenced table "Customer master" is entered.
![Data screen](img/data/data_import19.png)  
![Data screen](img/data/data_import20.png)  

5. After that, run the import.

#### important point
- Only import in the Excel format is supported. The CSV format is not supported at present.

## Example: import a customer list from CSV
Say the "Customer" table (table name `client`) has the columns "Customer code" (`client_code`, Unique and Index Enabled are YES) and "Customer name" (`client_name`).

1. In the list of "Customer", press [Import/Export] → [CSV] of the import template output.
2. Open the downloaded CSV. Row 1 is the column names and row 2 the display names. Keep these two rows and write from row 3. Leave the system columns such as ID empty.

   ~~~
   id,suuid,parent_id,parent_type,value.client_code,value.client_name,created_at,updated_at,deleted_at
   ID,System ID(20-length),Parent Data ID,Parent Data Table Name,Customer code,Customer name,Created At,Updated At,Deleted At
   ,,,,C001,Sample Corporation,,,
   ,,,,C002,Sample Trading,,,
   ~~~
   Note: the number and order of the custom columns differ for each table. Always use a template you output yourself.

3. Save it in UTF-8.
4. Press [Import/Export] → "Import" and choose the saved CSV in "Import File".
5. Choose "Customer code" as the primary key and press [Submit]. If data with the same customer code exists it is updated; if not, it is added.
6. If errors are shown, fix the rows with the numbers in "Error Message" and import again.

## Common problems
| Problem | Where to look |
| --- | --- |
| Broken characters on import, or in the exported file | Save the CSV to import in UTF-8. For exports, see the BOM setting above |
| An error "Row … : …" is shown | The number counts the rows after the two header rows. Check that required columns are not empty and that choice values match |
| The column you want as the primary key is not offered | Set "Unique" and "Index Enabled" of that column to YES ([custom columns](/column)) |
| The same data was added twice | When the primary key column is empty, the row becomes new data. Fill in the primary key first |
| More than 5,000 records cannot be imported | Split the file, or use [import by command](/data_cmd_import_export) or [bulk data insert](/data_bulk_insert) |
| CSV or Excel is not in the menu | Check that the [settings](/config#import-export) do not hide them |

## Next
- [Data import / export (command)](/data_cmd_import_export)
- [Bulk data insert](/data_bulk_insert)
