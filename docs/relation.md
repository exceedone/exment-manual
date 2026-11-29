# Relation settings
The data of one table and another can have a connection (a relation).  
Examples:
- A quotation and its quotation details  
- The organizations of a company and the users who belong to them  

This page explains how to set the connections between tables.

- First, decide "by which method to connect" ("Concept of relation in Exment" below).
- If you only want to know the operations on the screen, see "How to operate relation settings" below.

Relations are set by system administrators and by people who have the "Table" permission for the parent table.

## Three ways to connect tables
<svg class="flow" viewBox="0 0 760 330" role="img" aria-label="The three ways to connect tables">
<title>In a one-to-many relation, a parent quotation has many child quotation details. In a many-to-many relation, organizations and users each have many of the other. A select column in a contract picks one customer</title>
<defs><marker id="rl1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="10" y="10" width="240" height="310" rx="10"/><text x="130" y="32">(1) One-to-many relation</text>
<rect class="box main" x="40" y="56" width="180" height="56" rx="8"/><text x="130" y="76">Quotation (parent)</text><text class="sub" x="130" y="96">date, subject</text>
<rect class="box" x="40" y="160" width="180" height="40" rx="8"/><text x="130" y="180">Detail (child) 1</text>
<rect class="box" x="40" y="210" width="180" height="40" rx="8"/><text x="130" y="230">Detail (child) 2</text>
<rect class="box" x="40" y="260" width="180" height="40" rx="8"/><text x="130" y="280">Detail (child) 3</text>
<path class="line" marker-end="url(#rl1)" d="M130 112V158"/>
<text class="sub" x="130" y="140">deleting the parent deletes them</text>
<rect class="box group" x="260" y="10" width="240" height="310" rx="10"/><text x="380" y="32">(1) Many-to-many relation</text>
<rect class="box main" x="290" y="56" width="180" height="56" rx="8"/><text x="380" y="76">Organization</text><text class="sub" x="380" y="96">Sales, Development</text>
<rect class="box" x="290" y="210" width="180" height="56" rx="8"/><text x="380" y="230">User</text><text class="sub" x="380" y="250">can belong to several</text>
<path class="line" marker-start="url(#rl1)" marker-end="url(#rl1)" d="M380 114V208"/>
<text class="sub" x="380" y="160">any number on both sides</text>
<rect class="box group" x="510" y="10" width="240" height="310" rx="10"/><text x="630" y="32">(2) Select column</text>
<rect class="box" x="540" y="56" width="180" height="56" rx="8"/><text x="630" y="76">Contract</text><text class="sub" x="630" y="96">column "Customer"</text>
<rect class="box main" x="540" y="210" width="180" height="56" rx="8"/><text x="630" y="230">Customer</text><text class="sub" x="630" y="250">only chosen</text>
<path class="line" marker-end="url(#rl1)" d="M630 112V208"/>
<text class="sub" x="630" y="160">picks one</text>
<text class="sub" x="630" y="290">contracts stay if it is deleted</text>
</svg>

| When | Use | Examples |
| --- | --- | --- |
| Parent and child always go together, and you enter the children on the parent's screen | (1) One-to-many relation | Quotation and details, order and order lines |
| Each side can have many of the other | (1) Many-to-many relation | Organizations and users, projects and members |
| You only refer to data of another table and choose it | (2) A Select (From Table) column | The customer of a contract, the person in charge of a quotation |

For how to decide in detail, see "Determining the relation setting method" below.

## Concept of relation in Exment
The way of thinking about connecting tables in Exment is a little complicated.  
You need to know two things: "1. Relationship types" and "2. Setting method".  
Please read the following before setting on the screen.

### 1. Relationship types
Connections between data usually have the following two types.  
#### One to Many
Many data of a child table are connected, as details, to one data of a parent table   

- Example: a quotation and its quotation details  
The "Quotation" table holds the "quotation date", the "customer information" and the "subject". The "Quotation details" hold the product names, quantities and amounts of that quotation, as many details  
![Related table screen](img/relation/relation_1_n_1.png)

- Example: a contract and the main person in charge of the contract  
One user can be the main person in charge of many contracts, so users and contracts have a one-to-many relation  
![Related table screen](ja/img/relation/agreement1.png)


#### Many to Many
Several data of a child table are connected to the data of several tables (parent tables)  

- Example: an organization and the users who belong to it  
A user can belong to several organizations (holding two posts and so on), so it is a many-to-many relation  
  
![Related table screen](ja/img/relation/nn.png)

First, think about which of the types above the data you want to connect is.  

### 2. “(1) Related table settings” and “(2) Custom column choices (select from a list of values ​​in other tables)”
There are two methods of connecting data in Exment: "(1) Related table" and "(2) Select (From Table)".  

##### (1) Related table setting
This is the method explained on this page.
Register it from the "Custom Table" page by pressing the [Relation Setting] button.    

##### (2) Custom column choices (select from a list of values ​​in another table)
This is the method set on the [custom column](/column) screen.  
One of the column types of a custom column is "Select (From Table)". You make a column of this type.  
![Related table screen](img/relation/relation_select_table1.png)
![Related table screen](img/relation/relation_select_table2.png)

With this setting, values can be chosen from another table on the [data form screen](/data_form).  
Example (the customers are test data):
![Related table screen](img/relation/relation_select_table3.png)
![Related table screen](img/relation/relation_select_table4.png)

>The text shown in the list as an option can be changed in the [Heading display column setting](/table?id=heading-display-column-setting).

### Determining the relation setting method
Whether to use (1) or (2) is an easy point to get lost on.
Decide by the following criteria.

| Relation type | When | Method to use |
|---|---|---|
| One to Many | The parent and the child are always a set. When the parent is deleted, deleting the child too is correct (example: a quotation and its quotation details) | (1) Relation setting |
| One to Many | They are not always a set. Even when the referenced data is deleted, deleting the data that refers to it would be a problem (example: a quotation and its main person in charge) | (2) Select (From Table) of a custom column |
| Many to Many | Basically this one | (1) Relation setting |

#### 1. When the relation type is "one-to-many"
Decide by the following two criteria.
1. **Are the parent data and the child data always a set, closely tied?**  
For example, with the "Quotation" table and the "Quotation details" table, the data of the quotation details always has the data of a quotation, and they are a set.  
In such a case, connect them by "(1) Relation setting".  
On the other hand, the "Quotation" table and the "main person in charge" of the quotation are connected as a data reference, but they are not always a set.  
In such a case, connect them by "(2) Select (From Table) of a custom column".  

2. **When the parent data is deleted, is deleting the child data always correct?**  
For example, with the "Quotation" table and the "Quotation details" table, when the parent "Quotation" data is deleted, deleting all the child "Quotation details" data too is the correct behavior.  
In such a case, connect them by "(1) Relation setting".  
![Related table screen](ja/img/relation/relation.explain.png)

On the other hand, with the "Quotation" table and the "main person in charge" of the quotation, deleting all the "Quotation" data of which that person is the main person in charge, just because the data of the "main person in charge" was deleted, would be a problem.  
In such a case, connect them by "(2) Select (From Table) of a custom column".  
![Related table screen](ja/img/relation/relation.explain2.png)


#### 2. When the relation type is "many to many"
Basically, connect them by "(1) Relation setting".  
It can also be handled by "Approval Multiple Select" in "(2) Select (From Table) of a custom column", but there are issues such as being weak at data search.  

<br />  
With this, it is decided by which method to connect the tables.  
Below are the steps for "(1) Related table setting".  

## How to operate relation settings

### Page display
- In the custom table list, check only one table you want to set, and press "Table Detail Setting" at the top right.  
![Related table screen](ja/img/relation/relation_grid3.png)
- Or, after selecting the table you want to set from the menu, press "Table Detail Setting" at the top right in the same way.  
Note: the setting that shows the table in the menu is needed beforehand.  
![Related table screen](ja/img/relation/relation_grid4.png)
- On the Table Detail Setting screen that appears, press the icon of the relation setting.
![Related table screen](ja/img/relation/relation_grid5.png)

- Now the list of the relation settings of that custom table appears.
- A relation is set on the screen of the **parent table**.


### Add new
- On the "Relation Setting" screen, press the [New] button at the top right of the page.

- Select the child table to connect and the type of the relation, and press "Submit".
![Related table screen](img/relation/relation_new2.png)

| Item | What it is |
| --- | --- |
| Parent Table | The table you have open (cannot be changed) |
| Child Table | The table to connect. It cannot be changed after saving |
| Relation Type | "One to Many" or "Many to Many". It cannot be changed after saving |
| Key column when importing | (One to Many) When child data is imported, the parent is found by the value of this column instead of the id. Empty means the id ([details](/data_import_export#changing-the-method-of-specifying-parent-table-data)) |
| Key column when exporting | (One to Many) When child data is exported, the parent is written as the value of this column instead of the id. Empty means the id |

- The same pair cannot have two relations.
- A loop (B is the child of A and A is the child of B, and so on) cannot be saved.
- If you chose the wrong child table or type, delete the relation and make it again.

### Example: connect quotations and quotation details
1. Make the tables "Quotation" (`estimate`) and "Quotation detail" (`estimate_detail`) ([custom table](/table)). Give the details the columns "Item", "Quantity", "Unit price" and "Amount".
2. On the relation settings screen of "Quotation", press [New], choose "Quotation detail" as the child table and "One to Many" as the relation type, and press [Submit].
3. Open the [form](/form) of "Quotation", check "Available" in the block "Child Table - Quotation detail", set "Make the form in table form." to YES and save.
4. When you make a quotation, you can enter many detail lines on the same screen.
5. To show a total on the quotation, put `${sum:estimate_detail.amount}` (when the column name of the amount is `amount`) in the [calc formula](/column#calc-formula) of a "Total" column (Currency) of the quotation.

### Edit
When you want to edit a relation, click the [Edit] link of its row.  
![Related table screen](img/relation/relation_edit.png)  

### Delete
When you want to delete a relation, click the [Delete] link of its row.  
![Related table screen](img/relation/relation_delete.png)

## Common problems
| Problem | Where to look |
| --- | --- |
| The child table is not on the entry screen of the parent | Did you check "Available" for the child table block in the parent's [form](/form#form-block-settings)? |
| The child table cannot be deleted | A table that is the child of a relation cannot be deleted. Delete the relation first |
| You chose one-to-many instead of many-to-many | The type cannot be changed later. Delete the relation and make it again |
| People who can see the parent should also see the children | "[Viewable with permissions of parent data](/table#viewable-with-permissions-of-parent-data)" of the child table |
| You want to copy values of the chosen data into your own columns | [Data linkage settings](/form#data-linkage-settings) of the form |

## Next
- [Custom form](/form)
- [Custom view](/view)
