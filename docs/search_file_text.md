# Searching the contents of attachments
Makes the **text inside** the attachments of data and the files of file columns searchable too.  
For example, you can find the data that a file is attached to by words written in an Excel quote or a Word minutes.

Note: This feature can be used in Exment v8.0.0 and later.

There are two ways to search. Both are used with the same one setting.

|Way|When it is used|
|---|---|
|[Search with Meilisearch](#search-with-meilisearch)|When the [full-text search engine (Meilisearch)](/additional_meilisearch) is used. It is fast, and the text around the hit is shown too.|
|[Search with the database](#search-with-the-database)|When Meilisearch is not used. The text is kept in the database of Exment and is searched with the usual search.|


## Settings
1. Log in as a system administrator and open "Settings: System" → "Meilisearch (full-text search) settings" (the URL is `/meili_setting`). Set it on this page even if you do not use Meilisearch.
2. Set "Search the contents of the attachments" to "YES" and press [Save].

![Search the contents of the attachments](ja/img/meilisearch/meili_file_text1.png)

- When it is switched and Meilisearch is used, the indexes of all the tables are rebuilt.
- When the server has no tool to read PDFs, a note is shown under the setting ([Files that can be read](#files-that-can-be-read)).
- When searching with the database and the database is not MySQL, a note that "it searches with LIKE, so it gets slow when there is much text" is shown under the setting ([Search with the database](#search-with-the-database)).
- When searching with the database, read the files that were attached before it was turned on with [Read the files of before] at the bottom of the page ([Read the files of before](#read-the-files-of-before)).

### A queue is needed
The text of the files is read in a queue, apart from the processing of the pages. It takes a little time after a file is attached until it is found by search.

- A queue ("QUEUE_CONNECTION" set to database or the like) and a queue worker are needed. For details, see [Delayed execution of notification processing](/additional_queue).
- On a rental server where programs that keep running cannot be put, run it from cron only (see "For AWS and rental servers" in [Full-text search engine (Meilisearch)](/additional_meilisearch)).


## Files that can be read
|File|How it is read|
|---|---|
|Text (txt, csv, tsv, md, log, json, xml, html, yml, ini, sql, rtf and so on)|Read as it is (Shift_JIS can be read too).|
|Word, Excel, PowerPoint (docx, xlsx, pptx, and docm, xlsm, pptm with macros)|The text inside is read. For Word, headers, footers, footnotes and comments are read too; for PowerPoint, notes are read too.|
|OpenDocument (odt, ods, odp)|The text inside is read.|
|PDF|Read only when the server has "poppler-utils" (pdftotext).|
|Images, PDFs with no text (scanned ones)|Read only when the OCR tool "tesseract" is installed and its place is written in `.env` (the table below). It takes time.|

To read PDFs, install poppler-utils on the server (for example, `sudo apt install poppler-utils` on Ubuntu, `sudo dnf install poppler-utils` on RHEL-based systems). When it is not in `/usr/bin` or `/usr/local/bin`, write its place in `.env`.

|.env|Contents|
|---|---|
|EXMENT_FILE_SERVER_PDFTOTEXT_PATH|The place of pdftotext. When empty, `/usr/bin/pdftotext` and `/usr/local/bin/pdftotext` are looked for.|
|EXMENT_FILE_SERVER_OCR_PATH|The place of tesseract. OCR is done only when it is written.|
|EXMENT_FILE_SERVER_OCR_LANG|The language of OCR. The default is `jpn+eng` (Japanese and English). tesseract needs the data of that language.|
|EXMENT_FILE_SERVER_OCR_MAX_PAGES|The largest number of pages of a PDF to OCR. The default is 10.|

### Limits
|Item|Limit|
|---|---|
|Files of one record|20 files|
|Size of one file|10 MB (larger files are not read)|
|Text of one record|100,000 characters in all|


## Who finds it
- Search shows only the data that the person may see, the same as the usual search.
- When a file column is set not to be seen by the person (column permissions and so on), the person does not find data by the contents of its files.


## Search with Meilisearch
When "Enable Global Search via Meilisearch" is YES, the text of the files is put in the index of Meilisearch and searched.

- Searching in the search bar at the top shows also the data hit by the contents of a file. The result shows the text around the words hit (for Japanese, about 40 characters before and 80 characters after the hit).
- The attachments that were there before are read too when the index is rebuilt.


## Search with the database
When Meilisearch is not used ("Enable Global Search via Meilisearch" is NO), the text read is kept in the database of Exment (table `file_texts`) and searched with the usual search. No Meilisearch server is needed.

- The search bar at the top and the search on the list page of data show also the data hit by the contents of a file.
- How it searches depends on the database.

|Database|How it searches|
|---|---|
|MySQL|With a full-text index (ngram). It finds words even in text with no spaces between words, such as Japanese.|
|MariaDB, SQL Server and others|With LIKE (a part of the text is the same). When the files have much text, search gets slow. A note is shown on the settings page.|

- Files attached or replaced after it is turned on are read automatically. Files that were attached before it was turned on are read with "[Read the files of before](#read-the-files-of-before)" below.
- When a file or data is deleted, the text kept is deleted too.

### Read the files of before
The contents of files attached before it was turned on cannot be searched as they are. Read them with "Read the files of before" at the bottom of the "Meilisearch (full-text search) settings" page.

![Read the files of before](ja/img/meilisearch/meili_file_text_backfill1.png)

1. Press [Read the files of before], and press [OK] in the confirmation.
2. First, 200 files (20 files when the queue is "sync") are read. The rest is read little by little every 5 minutes by the cron of the [task schedule](/additional_task_schedule).
3. "Files whose contents are read: ○ / ○" shows the progress. While reading, "(Reading. It goes on every five minutes.)" is shown.

- If it stops on the way, it goes on from where it stopped next time. Files whose contents are already read are not read again.
- It is shown in the list of [Scheduled jobs](/scheduled_jobs) as "Search: read the contents of the attachments of before". It runs only while reading.
- When there are many files, you can also move it forward at once with a command.

```
php artisan exment:file-text-backfill --restart --all
```

|Option|Contents|
|---|---|
|(none)|Moves forward one round (200 files) only.|
|--limit=number|Changes the number of files to move forward in one round.|
|--all|Goes on to the end.|
|--restart|Starts again from the first file (files whose contents are already read are skipped).|
|--stop|Stops the reading every 5 minutes.|

Note: The command puts the reading of the files in the queue. The queue worker (or running from cron only) reads them.  
Note: When searching with Meilisearch, this button is not shown. The files of before are read when the index is rebuilt.
- When "EXMENT_SEARCH_DOCUMENT" is true, attachments can be found by their **names** too (an earlier feature). The search of the contents works apart from this.
