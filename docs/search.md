# Search
This page explains how to find data in Exment. It is for everyone who uses data, and for administrators who set up the search. There are two main ways to search.

| Way to search | Range searched |
|---|---|
| The search bar at the top of the page | All tables that are set as search targets |
| The search on the data list screen (search bar, filter) | The table now open |

> **New to Exment?** The [example below](?id=example-search-for-a-customer) uses the "Customer" table made on an earlier page. If you have not made it yet, see [Example: make a customer table](/table#example-make-a-customer-table) first.

- **At first, the search is a forward match** (it finds data that begins with the characters entered). For how to change to a partial match, see "(Supplement) Switch data search to partial match" below.
- To narrow down by the same conditions every time, save them in a [custom view](/view) instead of searching.

For data to be found, the administrator sets the following.

| Setting | Where | What it does |
| --- | --- | --- |
| Search Enabled | [Custom table](/table) | The search bar at the top of the page searches that table |
| Index Enabled | [Custom column](/column) | The column can be used in filters, view conditions and related data search |
| Freeword Search Target | [Custom column](/column) (when Index Enabled is YES) | The search bar searches the values of that column |

## Search with the search bar (free word search)
At the top of each page is a search bar.  
![Search 1](img/search/search1.png)  
Enter a word in this search bar to search the data registered in Exment.  
There are two kinds of search: "word search" and "Search Relation Data".  

### Word search
This is the ordinary search. Data that begins with the entered text is shown in the results (with the first settings).  
![Search 2](img/search/search2.png)  
Note: the picture shows the Japanese screen. The customer table in the picture has different columns from "Customer" in the example of this page (it has a customer code).  

Enter a word in the search bar and click the search button to search.  
First the list of the tables to be searched is shown, and then the matching data is looked for.

**What is searched**

- Tables: the tables where "Search Enabled" is YES in the custom table setting.  

- Custom columns: the columns where "Index Enabled" (search index) is YES and "Freeword Search Target" is also YES in the custom column setting.  
Note: a table with no custom column whose "Index Enabled" is YES is not shown in the search results.  


- Only the tables the user has permission to view are searched.  

**Search results**

The data of the search results has the icons [View], [Edit] and [Search Relation Data].  
![Search 3](img/search/search3.png)  
Note: the picture shows the Japanese screen. The customer table in the picture has different columns from "Customer" in the example of this page (it has a customer code).  
Click the [Search Relation Data] icon to do the "Search Relation Data" below.  

### Related data search
The related data search is a function that finds the data linked to a certain record.  
For example, when there is a "Customer" table, you may want to see the list of "Contract" data linked to that customer.  
![Search 6](img/search/search6.webp)  
In that case, with this "Search Relation Data", you can see the contract data linked to the customer as a list.  

The related data search is done in the following cases.  
- When you enter a word in the search bar and select a candidate that appears  
![Search 4](img/search/search4.png)  
Note: the picture shows the Japanese screen. The customer table in the picture has different columns from "Customer" in the example of this page (it has a customer code).  
>The words listed as candidates can be changed in the [Headline display column setting](/table?id=heading-display-column-setting).

- When you do a word search and select the [Search Relation Data] icon shown in the results  
![Search 3](img/search/search3.png)  
Note: the picture shows the Japanese screen. The customer table in the picture has different columns from "Customer" in the example of this page (it has a customer code).  
  
The related data search lists the data linked under the following conditions.  
- Data in which the record selected in the search is chosen in a "Select (From Static Value)" custom column (however, "Index Enabled" must be YES in the custom column setting)  
- Data in which the record selected in the search is registered as the parent, as 1:n or n:n in the relation setting  
  
The related data search lists the selected record itself and the related data of the conditions above.  
In the example below, the data of the selected customer "ABC Corporation" and the contracts related to that customer are listed.  
![Search 5](img/search/search5.png)  
Note: the picture shows the Japanese screen. The customer table in the picture has different columns from "Customer" in the example of this page (it has a customer code).  



## Search on the data list screen
You can also search on the data list screen.
There are two ways: the search with the search bar, and the filter search with columns specified.

![Search 1](ja/img/search/search7.png)  

### Search with the search bar (free word search)
Enter a word in this search bar to search the data in the table shown.  

![Search 1](ja/img/search/search8.png)  

Enter a word in the search bar and click the search button to search.  

![Search 1](ja/img/search/search9.png)  

- The free word search is a function separate from the custom view now selected.  
The range searched is all the data of that table. All free word search columns are searched.  
Therefore, the results are shown in the shape of the all data view (a view the system makes by itself; see [Custom views](/view)), not of the custom view now selected.

- The custom columns searched are the columns where "Index Enabled" is YES and "Freeword Search Target" is also YES in the custom column setting.  


### Filter search with columns specified
Click the "Filter" button to show the box for searching in detail with columns specified.

![Search 1](ja/img/search/search10.png)  

![Search 1](ja/img/search/search11.png)  

- The following are shown as the items of the search columns.
    1. ID, created date, updated date
    2. For a table with a workflow setting, the "workflow status" and the narrowing to "data I am in charge of"
    3. When a relation setting with that table as the child exists, a choice for narrowing down by the parent data
    4. The custom columns of that table where "Index Enabled" of the custom column setting is YES

Note: of these, 1 and 2 can be hidden on the detail setting screen of the system setting.

![Search 1](ja/img/search/search12.png)  


## Example: search for a customer
Search the "Customer" table from [Example: make a customer table](/table#example-make-a-customer-table).

1. Check that both "Index Enabled" and "Freeword Search Target" of the column "Customer name" are YES.
2. Enter the beginning of a customer name (for example "Sample") in the search bar at the top of the page and click the search button. Under "Customer" in the results, the customers whose name begins with that text are shown.
3. To search only "Customer", open the data list of "Customer" and use the search bar of that screen.
4. To narrow down by owner, click [Filter] on the data list screen, choose "Owner" and search.


## Supplement


### (Supplement) Switch data search to partial match
The word search of data is a forward match by default.  
This is to make the search fast. With a partial match, the search is not fast enough.  
  
However, it can be switched to a partial match.  
In the menu "Settings: System" ("Admin Setting" on sites used since older versions) → "System Setting", open the "Detail Setting" tab at the top and change "Data search method" to the partial match.  
  
![Search 1](ja/img/search/search13.png)  

The search is now a partial match.  
Note: this setting can make the search slow. Please understand.



### (Supplement) Using the full-text search engine (Meilisearch)
In an environment with a large number of records, searching by partial match can make the search slow.  
In that case, the full-text search engine "Meilisearch" makes the search fast.  
See [Full-text search engine (Meilisearch)](/additional_meilisearch) for details.


### Free word search by custom column type
Basically, the free word search finds only the values held in the database.  
However, for some custom columns, the system rewrites the search value the user entered before searching.  
That behavior is written below.

> Currently, an AND search over several columns by entering half-width spaces, as in a Google search, is not supported.


#### Select (value and text)
You can search by the value set in the setting "value", or by the value set in the setting "text".

![Search 1](ja/img/search/search14.png)  

![Search 1](ja/img/search/search15.png)  


#### Select (From Table)
You can search by the words set in the "heading column".  

Example:  
- There is a "Product master".  

![Search 1](ja/img/search/search16.png)  

- In that "Product master", "Product code" is set in the "Headline display column setting" of the "table setting (Extended Settings)".  

![Search 1](ja/img/search/search17.png)  

- A column "Product master" that refers to that "Product master" is added to the table "Product stock information".  

![Search 1](ja/img/search/search18.png)  

- With these settings, entering the product code "A001" in the free word search lists the "Product stock information" that refers to the product master "A001".

![Search 1](ja/img/search/search19.png)  


#### YES/NO
You can search by 0/1, or by the strings NO/YES.  
(Because the search is then done with strings found anywhere, such as "0", "1", "NO" and "YES", making it a target of the "free word search" is not much recommended.)


#### Select 2-value
You can search by the value of a choice, or by its label.  

![Search 1](ja/img/search/search20.png)  
![Search 1](ja/img/search/search21.png)  

## Common problems
| Problem | Where to look |
| --- | --- |
| A table is not found by the search | Check "Search Enabled" of the table, and "Index Enabled" and "Freeword Search Target" of the columns. Tables you may not see are not shown |
| Searching for the middle of a word finds nothing | It is a forward match at first. See "(Supplement) Switch data search to partial match" above |
| Two words separated by a space find nothing | AND search with spaces is not supported. Narrow down column by column with the filter |
| The search is slow with much data | Use the [full-text search engine (Meilisearch)](/additional_meilisearch) |

## Next
- **New to Exment? Go on to**: [Data import / export](/data_import_export)
- [List of data](/data_grid)
- [Custom view](/view)
