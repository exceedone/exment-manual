# Typed search indexes (faster large tables)
The "[search index](/column?id=search-index)" of a number, date or time column is made with the type of the column (number, date and so on) instead of text. On tables with a lot of data, sorting and filtering by range get faster.

Note: available in Exment v7.4.0 and later. Off at first.

## What gets faster
Results on a table of 1 million rows (MySQL; they vary with the server and the data).

| Operation | Before (text index) | Typed index |
| --- | --- | --- |
| Sorting by a date or an amount | about 2–2.5 s | about 0.4 s |
| Filtering by a range of amounts (100 or more, etc.) | about 2–2.5 s | about 0.4 s |
| Totals by month | about 6 s | about 4 s |

Before, numbers and dates were sorted as text, so their values were converted at each sort (as text, "10" comes before "9"). A typed index can be used as it is.

## Databases
- **MySQL 8.0.21 or later**: made in the fastest way (JSON_VALUE).
- **MariaDB and older MySQL**: made by checking the form of a value before converting it. Sorting and filtering by range get faster, but totals can be a little slower than before. On MariaDB, date-time and time columns stay text (numbers and dates are typed).
- Not used on SQL Server (as before).

## Getting started
1. Add this line to `.env` on the server.

~~~
EXMENT_TYPED_INDEX_COLUMNS=true
~~~

2. If the configuration is cached, run `php artisan config:cache`.
3. For each column to make faster, set "Search index" to "NO" and save, then set it to "YES" and save again. **Only indexes made after this are typed.** Indexes made before keep working as before until they are made again.

Note: on a table with a lot of data, making an index takes time (about 2 minutes for 1 million rows). Do it when few people use the site.

## Values of the wrong form
A value such as "abc" in a number column or "2026-02-30" in a date column can still be saved. In the index, such a value is treated as "no value" (last when sorting, left out when filtering by range).

## When totals need to be faster (STORED)
You can also choose to keep the values of the index in the table (STORED). Totals by month and the like get a little faster still, but note:
- **Making the index again takes a very long time.** The whole table is rebuilt: it can take more than 30 minutes for 1 million rows, and saving data waits meanwhile.
- The table takes more space for the stored values (some tens of MB for 1 million rows and 5 columns).
- The setting to choose it will be written on this page when 7.4.0 is released. Usually you do not need it.

## Turning it off
Set `EXMENT_TYPED_INDEX_COLUMNS` in `.env` to `false`, then for each typed column set "Search index" to "NO" and save, and to "YES" and save again.
