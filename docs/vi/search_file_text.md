# Tìm kiếm nội dung tệp đính kèm
Cho phép tìm cả **chữ bên trong** tệp đính kèm của dữ liệu và tệp của cột tệp.  
Ví dụ, có thể tìm dữ liệu có đính kèm tệp bằng những từ viết trong tệp Excel báo giá hay biên bản họp Word.

※Tính năng này dùng được từ Exment v8.0.0.

Có hai cách tìm. Cả hai đều dùng cùng một cài đặt.

|Cách tìm|Khi dùng|
|---|---|
|[Tìm bằng Meilisearch](?id=tìm-bằng-meilisearch)|Khi dùng [công cụ tìm kiếm toàn văn (Meilisearch)](/vi/additional_meilisearch). Nhanh, và hiện cả đoạn văn trước và sau chỗ khớp.|
|[Tìm bằng cơ sở dữ liệu](?id=tìm-bằng-cơ-sở-dữ-liệu)|Khi không dùng Meilisearch. Chữ được lưu trong cơ sở dữ liệu của Exment và tìm bằng tìm kiếm thông thường.|


## Cài đặt
1. Đăng nhập bằng quản trị viên hệ thống và mở "Cài đặt: Hệ thống" → "Cài đặt Meilisearch (tìm kiếm toàn văn)" (URL là `/meili_setting`). Dù không dùng Meilisearch cũng cài đặt ở màn hình này.
2. Đặt "Tìm cả nội dung tệp đính kèm" thành "YES" rồi bấm [Lưu].

![Tìm cả nội dung tệp đính kèm](../ja/img/meilisearch/meili_file_text1.png)

- Khi chuyển đổi, nếu đang dùng Meilisearch thì chỉ mục của tất cả các bảng sẽ được tạo lại.
- Khi máy chủ không có công cụ đọc PDF, sẽ có lưu ý hiện dưới cài đặt ([Tệp đọc được](?id=tệp-đọc-được)).
- Khi tìm bằng cơ sở dữ liệu và cơ sở dữ liệu không phải MySQL, dưới cài đặt sẽ hiện hướng dẫn "tìm bằng LIKE nên khi có nhiều chữ sẽ chậm" ([Tìm bằng cơ sở dữ liệu](?id=tìm-bằng-cơ-sở-dữ-liệu)).
- Khi tìm bằng cơ sở dữ liệu, các tệp đã đính kèm từ trước khi bật được đọc bằng [Đọc các tệp có từ trước] ở phía dưới màn hình ([Đọc các tệp có từ trước](?id=đọc-các-tệp-có-từ-trước)).

### Cần có hàng đợi
Việc đọc chữ của tệp được thực hiện trong hàng đợi, tách khỏi xử lý màn hình. Từ khi đính kèm tệp đến khi tìm thấy bằng tìm kiếm sẽ mất một chút thời gian.

- Cần có hàng đợi ("QUEUE_CONNECTION" đặt là database v.v.) và queue worker. Chi tiết vui lòng xem [Thực hiện trễ xử lý thông báo](/vi/additional_queue).
- Trên máy chủ thuê không đặt được chương trình chạy thường trú, có thể chạy chỉ bằng cron (xem mục "Với AWS và máy chủ thuê" trong [Sử dụng công cụ tìm kiếm toàn văn (Meilisearch)](/vi/additional_meilisearch)).


## Tệp đọc được
|Tệp|Cách đọc|
|---|---|
|Văn bản (txt, csv, tsv, md, log, json, xml, html, yml, ini, sql, rtf v.v.)|Đọc nguyên văn (đọc được cả Shift_JIS).|
|Word, Excel, PowerPoint (docx, xlsx, pptx, và docm, xlsm, pptm có macro)|Đọc chữ bên trong. Với Word đọc cả đầu trang, chân trang, chú thích và bình luận; với PowerPoint đọc cả ghi chú.|
|OpenDocument (odt, ods, odp)|Đọc chữ bên trong.|
|PDF|Chỉ đọc khi máy chủ có "poppler-utils" (pdftotext).|
|Hình ảnh, PDF không có chữ (bản quét)|Chỉ đọc khi đã cài công cụ OCR "tesseract" và ghi vị trí của nó trong `.env` (bảng bên dưới). Mất thời gian.|

Để đọc PDF, hãy cài poppler-utils trên máy chủ (ví dụ: Ubuntu là `sudo apt install poppler-utils`, dòng RHEL là `sudo dnf install poppler-utils`). Nếu không nằm ở `/usr/bin` hoặc `/usr/local/bin`, hãy ghi vị trí trong `.env`.

|.env|Nội dung|
|---|---|
|EXMENT_FILE_SERVER_PDFTOTEXT_PATH|Vị trí của pdftotext. Khi trống sẽ tìm `/usr/bin/pdftotext` và `/usr/local/bin/pdftotext`.|
|EXMENT_FILE_SERVER_OCR_PATH|Vị trí của tesseract. Chỉ OCR khi có ghi.|
|EXMENT_FILE_SERVER_OCR_LANG|Ngôn ngữ OCR. Giá trị ban đầu là `jpn+eng` (tiếng Nhật và tiếng Anh). tesseract cần có dữ liệu của ngôn ngữ đó.|
|EXMENT_FILE_SERVER_OCR_MAX_PAGES|Số trang tối đa của PDF được OCR. Giá trị ban đầu là 10.|

### Giới hạn
|Mục|Giới hạn|
|---|---|
|Tệp của một dữ liệu|20 tệp|
|Kích thước một tệp|10 MB (tệp lớn hơn không được đọc)|
|Chữ của một dữ liệu|Tổng cộng 100.000 ký tự|


## Ai tìm thấy
- Kết quả tìm kiếm chỉ hiện dữ liệu mà người đó xem được, giống như tìm kiếm thông thường.
- Khi cột tệp được đặt để người đó không thấy (quyền cột v.v.), người đó không tìm thấy dữ liệu bằng nội dung tệp của cột đó.


## Tìm bằng Meilisearch
Khi "Bật tìm kiếm toàn cục bằng Meilisearch" là YES, chữ của tệp được đưa vào chỉ mục của Meilisearch để tìm.

- Khi tìm ở thanh tìm kiếm phía trên, cũng hiện dữ liệu khớp theo nội dung tệp. Kết quả hiện đoạn văn trước và sau từ khớp (với tiếng Nhật, khoảng 40 ký tự trước và 80 ký tự sau chỗ khớp).
- Các tệp đính kèm có từ trước cũng được đọc khi tạo lại chỉ mục.


## Tìm bằng cơ sở dữ liệu
Khi không dùng Meilisearch ("Bật tìm kiếm toàn cục bằng Meilisearch" là NO), chữ đã đọc được lưu trong cơ sở dữ liệu của Exment (bảng `file_texts`) và tìm bằng tìm kiếm thông thường. Không cần máy chủ Meilisearch.

- Thanh tìm kiếm phía trên và ô tìm kiếm của màn hình danh sách dữ liệu cũng hiện dữ liệu khớp theo nội dung tệp.
- Cách tìm khác nhau tùy cơ sở dữ liệu.

|Cơ sở dữ liệu|Cách tìm|
|---|---|
|MySQL|Tìm bằng chỉ mục toàn văn (ngram). Tìm được cả văn bản không có khoảng trắng giữa các từ như tiếng Nhật.|
|MariaDB, SQL Server v.v.|Tìm bằng LIKE (trùng một phần chữ). Khi tệp có nhiều chữ, tìm kiếm sẽ chậm. Màn hình cài đặt sẽ hiện hướng dẫn.|

- Tệp được đính kèm hoặc thay thế sau khi bật sẽ được đọc tự động. Tệp đã đính kèm từ trước khi bật được đọc bằng "[Đọc các tệp có từ trước](?id=đọc-các-tệp-có-từ-trước)" dưới đây.
- Khi xóa tệp hoặc dữ liệu, chữ đã lưu cũng bị xóa.

### Đọc các tệp có từ trước
Nội dung của tệp đã đính kèm từ trước khi bật thì chưa tìm được. Hãy đọc chúng bằng "Đọc các tệp có từ trước" ở phía dưới màn hình "Cài đặt Meilisearch (tìm kiếm toàn văn)".

![Đọc các tệp có từ trước](../ja/img/meilisearch/meili_file_text_backfill1.png)

1. Bấm [Đọc các tệp có từ trước], rồi bấm [OK] ở hộp xác nhận.
2. Trước tiên đọc 200 tệp (20 tệp khi hàng đợi là "sync"). Phần còn lại được cron của [Task schedule](/vi/additional_task_schedule) đọc dần 5 phút một lần.
3. "Số tệp đã đọc nội dung: ○ / ○" cho biết tiến độ. Trong khi đọc sẽ hiện "(Đang đọc. Cứ 5 phút sẽ tiếp tục.)".

- Nếu dừng giữa chừng, lần sau sẽ tiếp tục từ chỗ đó. Tệp đã đọc nội dung sẽ không đọc lại.
- Nó hiện trong danh sách [Tác vụ theo lịch](/vi/scheduled_jobs) với tên "Tìm kiếm: đọc nội dung các tệp đính kèm có từ trước". Chỉ chạy trong khi đang đọc.
- Khi có nhiều tệp, cũng có thể chạy một lần bằng lệnh.

```
php artisan exment:file-text-backfill --restart --all
```

|Tùy chọn|Nội dung|
|---|---|
|(không có)|Chỉ chạy một lượt (200 tệp).|
|--limit=số|Thay đổi số tệp chạy trong một lượt.|
|--all|Chạy liên tục đến hết.|
|--restart|Làm lại từ tệp đầu tiên (bỏ qua tệp đã đọc nội dung).|
|--stop|Dừng việc đọc mỗi 5 phút.|

※Lệnh đưa việc đọc tệp vào hàng đợi. Người đọc là queue worker (hoặc chạy chỉ bằng cron).  
※Khi tìm bằng Meilisearch, nút này không hiện. Tệp có từ trước được đọc khi tạo lại chỉ mục.
- Khi "EXMENT_SEARCH_DOCUMENT" là true, cũng tìm được tệp đính kèm theo **tên** (tính năng có từ trước). Tìm kiếm nội dung hoạt động riêng với tính năng này.
