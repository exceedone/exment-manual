# Asset outlook
See the assets and the lending of the asset pack on one page: the number and the states of the assets, what is lent out and the late returns, the warranties and maintenance that are due soon, and the counts and purchase amounts by category.

Note: This feature can be used in Exment v8.0.0 and later. It is off at first. In "[Feature management](/feature)", set "Asset outlook" to "Use".  
Note: It works on a site where the asset pack (template) is installed.

## How to open
Press [Asset outlook] on the list page of the assets or the lending (the URL is `/asset_board`).

## The page
![The Asset outlook page](ja/img/asset_app/asset_app1.png)

| Panel | Contents |
|---|---|
| Counts | The assets (without the disposed ones) and the total of their purchase amounts, the assets lent out, the late returns, and the warranties and maintenance due within 60 days |
| States of the assets | The numbers in use, in stock, lent and in repair |
| Warranties and maintenance | The assets whose "Warranty ends" or "Next maintenance" is within 60 days, and those past it. The nearest come first; past dates are shown in red |
| Lending past the return date | The oldest return date comes first. The borrower, the lending date and the days late are shown too |
| Counts and purchase amounts by category | The count and the purchase amount of each category, and their total |

- "Lent out" means lending whose return date is empty.
- Only the data that the viewer may read is counted (as the permissions of each table say). The panels of the tables the viewer may not read are not shown.
- The columns "Warranty ends" and "Next maintenance" of the assets were added in the asset pack of v8.0.0. A site that installed the asset pack before does not have these columns, so the warranty and maintenance panel is not shown. To use it, add date columns with the same column names (`warranty_end` and `next_maintenance`) to the table of the assets.
