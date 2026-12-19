# 搜索附件的内容
让数据的附件和文件列中文件的**内容文字**也能被搜索到。  
例如，可以通过报价单的 Excel 或会议纪要的 Word 中写的词语，找到附有该文件的数据。

※此功能可在 Exment v8.0.0 及以后使用。

搜索方式有 2 种。两种都用同一个设置使用。

|搜索方式|使用场合|
|---|---|
|[用 Meilisearch 搜索](#用-meilisearch-搜索)|使用[全文搜索引擎（Meilisearch）](/zh/additional_meilisearch)的场合。速度快，还会显示命中处前后的文字。|
|[用数据库搜索](#用数据库搜索)|不使用 Meilisearch 的场合。把文字保存在 Exment 的数据库中，用平常的搜索查找。|


## 设置
1. 以系统管理员登录，打开“设置：系统”→“Meilisearch（全文搜索）设置”（URL 为 `/meili_setting`）。即使不使用 Meilisearch，也在此页面中设置。
2. 把“也搜索附件的内容”设为“YES”，然后按 [保存]。

![也搜索附件的内容](../ja/img/meilisearch/meili_file_text1.png)

- 切换后，使用 Meilisearch 时会重建所有表的索引。
- 服务器上没有读取 PDF 的工具时，设置下方会显示提示（[可以读取的文件](#可以读取的文件)）。
- 用数据库搜索且数据库不是 MySQL 时，设置下方会显示“用 LIKE 搜索，文字多时会变慢”的说明（[用数据库搜索](#用数据库搜索)）。
- 用数据库搜索时，开启前就已附加的文件，请用页面下方的 [读取以前的文件] 读取（[读取以前的文件](#读取以前的文件)）。

### 需要队列
文件文字的读取，与页面的处理分开，在队列中进行。附加文件后到能被搜索到，需要一点时间。

- 需要队列（把“QUEUE_CONNECTION”设为 database 等）和队列工作进程。详情请参阅[通知处理的延迟执行](/zh/additional_queue)。
- 在不能放置常驻程序的租用服务器上，可以只用 cron 运行（请参阅[全文搜索引擎（Meilisearch）](/zh/additional_meilisearch)的“AWS、租用服务器的情况”）。


## 可以读取的文件
|文件|读取方法|
|---|---|
|文本（txt・csv・tsv・md・log・json・xml・html・yml・ini・sql・rtf 等）|直接读取（也能读取 Shift_JIS）。|
|Word・Excel・PowerPoint（docx・xlsx・pptx，以及带宏的 docm・xlsm・pptm）|读取其中的文字。Word 也读取页眉・页脚・脚注・批注，PowerPoint 也读取备注。|
|OpenDocument（odt・ods・odp）|读取其中的文字。|
|PDF|仅当服务器上装有“poppler-utils”（pdftotext）时读取。|
|图片、没有文字的 PDF（扫描件）|仅当安装了 OCR 工具“tesseract”并在 `.env` 中写了其位置时读取（见下表）。需要时间。|

要读取 PDF，请在服务器上安装 poppler-utils（例：Ubuntu 上为 `sudo apt install poppler-utils`，RHEL 系为 `sudo dnf install poppler-utils`）。不在 `/usr/bin` 或 `/usr/local/bin` 中时，请在 `.env` 中写上其位置。

|.env|内容|
|---|---|
|EXMENT_FILE_SERVER_PDFTOTEXT_PATH|pdftotext 的位置。为空时查找 `/usr/bin/pdftotext`・`/usr/local/bin/pdftotext`。|
|EXMENT_FILE_SERVER_OCR_PATH|tesseract 的位置。仅在写了时进行 OCR。|
|EXMENT_FILE_SERVER_OCR_LANG|OCR 的语言。初始值为 `jpn+eng`（日语和英语）。tesseract 需要该语言的数据。|
|EXMENT_FILE_SERVER_OCR_MAX_PAGES|进行 OCR 的 PDF 页数上限。初始值为 10。|

### 上限
|项目|上限|
|---|---|
|1 条数据的文件|20 个文件|
|1 个文件的大小|10 MB（超过的文件不读取）|
|1 条数据的文字|合计 100,000 字|


## 谁能搜索到
- 搜索中只显示该人可以查看的数据。与平常的搜索相同。
- 文件列被设置为该人看不到（列的权限等）时，无法通过该文件的内容搜索到。


## 用 Meilisearch 搜索
“通过 Meilisearch 启用全局搜索”为 YES 时，把文件的文字放入 Meilisearch 的索引中搜索。

- 在上方的搜索栏中搜索时，也会显示通过文件内容命中的数据。结果中会显示命中词语前后的文字（日语为命中处前约 40 字・后约 80 字）。
- 以前就有的附件，也会在重建索引时读取。


## 用数据库搜索
不使用 Meilisearch（“通过 Meilisearch 启用全局搜索”为 NO）时，把读取的文字保存在 Exment 的数据库（表 `file_texts`）中，用平常的搜索查找。不需要 Meilisearch 服务器。

- 在上方的搜索栏和数据列表页面的搜索中，也会显示通过文件内容命中的数据。
- 搜索方式因数据库而异。

|数据库|搜索方式|
|---|---|
|MySQL|用全文搜索索引（ngram）搜索。像日语这样词语之间没有空格的文字也能搜索。|
|MariaDB・SQL Server 等|用 LIKE（文字的一部分相同）搜索。文件的文字多时，搜索会变慢。设置页面中会显示说明。|

- 开启后附加・替换的文件会自动读取。开启前就已附加的文件，请用下面的“[读取以前的文件](#读取以前的文件)”读取。
- 删除文件或数据后，保存的文字也会被删除。

### 读取以前的文件
开启前就已附加的文件内容，原样无法搜索。请用“Meilisearch（全文搜索）设置”页面下方的“读取以前的文件”读取。

![读取以前的文件](../ja/img/meilisearch/meili_file_text_backfill1.png)

1. 按 [读取以前的文件]，并在确认中按 [OK]。
2. 首先读取 200 个文件（队列为“sync”时为 20 个文件）。其余的由[任务计划](/zh/additional_task_schedule)的 cron 每 5 分钟一点点推进。
3. 通过“已读取内容的文件：○ / ○”可以了解进度。读取中显示“（读取中。每 5 分钟继续进行。）”。

- 即使中途停止，下次也会从中断处继续。已读取内容的文件不会重新读取。
- 在[计划任务](/zh/scheduled_jobs)的列表中显示为“搜索：读取以前附件的内容”。仅在读取中运行。
- 文件多时，也可以用命令一次推进。

```
php artisan exment:file-text-backfill --restart --all
```

|选项|内容|
|---|---|
|（无）|只推进 1 次（200 个文件）。|
|--limit=数量|更改 1 次推进的文件数。|
|--all|一直推进到最后。|
|--restart|从第一个文件重新开始（跳过已读取内容的文件）。|
|--stop|停止每 5 分钟的读取。|

※命令把文件的读取放入队列。读取由队列工作进程（或只用 cron 运行）进行。  
※用 Meilisearch 搜索时，不显示此按钮。重建索引时也会读取以前的文件。
- 把“EXMENT_SEARCH_DOCUMENT”设为 true 时，也能通过附件的**名称**搜索（以前就有的功能）。内容的搜索与此分开运行。
