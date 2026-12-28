# Khi thấy Exment chậm: xem theo thứ tự này
Trang này tóm tắt nên xem ở đâu và theo thứ tự nào khi thấy Exment chậm. Trang dành cho quản trị viên hệ thống.  
Cách dùng chi tiết của từng màn hình, vui lòng xem các trang được liên kết.

※Nội dung này dựa trên màn hình của Exment v7.3.0 trở đi. Ở phiên bản trước, có màn hình và mục chưa có.  
※"Thông tin chi tiết" (Insights), "Lưu trữ dữ liệu", "Bảo trì cơ sở dữ liệu" và "Log trình duyệt" ban đầu ở trạng thái "không dùng". Khi muốn dùng, hãy bật ở [Quản lý tính năng](/vi/feature).

## Tóm tắt thứ tự
| Bước | Xem gì | Xem ở đâu |
| --- | --- | --- |
| 1 | Cái gì chậm, chậm với ai, từ khi nào | Nhật ký hiệu năng hệ thống, Thông tin chi tiết |
| 2 | Các cài đặt giúp nhanh hơn và trạng thái dữ liệu | "Cài đặt: Hệ thống" → "Tinh chỉnh hiệu năng" |
| 3 | Bảo trì cơ sở dữ liệu | Phần "Bảo trì cơ sở dữ liệu" trên trang Tinh chỉnh hiệu năng |
| 4 | Cách trang được sử dụng, dữ liệu tăng thế nào | "Cài đặt: Hệ thống" → "Thông tin chi tiết" |
| 5 | Dữ liệu cũ và log | Lưu trữ dữ liệu, Quản lý log, Thùng rác |
| 6 | Tìm kiếm | Công cụ tìm kiếm toàn văn (Meilisearch) |
| 7 | View, cột, quyền | Thiết lập của bảng |
| 8 | Cài đặt máy chủ | `.env`, php.ini, cron, hàng đợi |
| 9 | Khi cần hỏi hỗ trợ | Những thứ cần thu thập |

## 1. Xác định cái gì chậm
Trước tiên, hãy ghi lại 3 điều sau.

- **Ở đâu**: màn hình nào, thao tác nào (mở danh sách, lưu, tìm kiếm, bảng điều khiển, nhập dữ liệu, v.v.). Ghi lại URL của màn hình chậm.
- **Với ai**: với tất cả mọi người, hay chỉ một số người? Với tất cả các bảng, hay chỉ một bảng?
    - Khi chỉ một bảng hoặc chỉ một số người bị chậm, nguyên nhân thường nằm ở [7. View, cột, quyền](?id=_7-xem-lại-view-cột-quyền).
    - Khi màn hình nào cũng chậm, hãy bắt đầu từ [2. Tinh chỉnh hiệu năng](?id=_2-xem-trang-tinh-chỉnh-hiệu-năng) và [8. Cài đặt máy chủ](?id=_8-xem-cài-đặt-máy-chủ).
- **Từ khi nào**: ngay trước đó có thay đổi gì không (cập nhật phiên bản, plugin, thiết lập view hoặc cột, nhập dữ liệu)? Dữ liệu có tăng đột ngột không?

Có 2 nơi giúp tìm màn hình chậm.

- **Nhật ký hiệu năng hệ thống**: khi đặt "Enable System Performance Log" ở [Thiết lập hệ thống](/vi/system_setting) thành YES, các màn hình chậm (mặc định từ 3 giây) và các SQL chậm (mặc định từ 1 giây) được ghi lại. Xem ở "Cài đặt: Hệ thống" → "Nhật ký hiệu năng hệ thống". Sau khi điều tra xong, hãy đặt lại NO (trang Tinh chỉnh hiệu năng cũng nhắc ở mục "Nhật ký phục vụ điều tra").
- **"Trang chậm" trong Thông tin chi tiết**: xem [4. Thông tin chi tiết](?id=_4-xem-cách-sử-dụng-trong-thông-tin-chi-tiết).

## 2. Xem trang Tinh chỉnh hiệu năng
- **Ở đâu**: "Cài đặt: Hệ thống" → "Tinh chỉnh hiệu năng" (URL là `/tuning`). Chỉ quản trị viên hệ thống xem được.
- **Xem gì**:
    - Các mục hiện "Chưa cài đặt (khuyến nghị cài đặt)".
    - "Các cài đặt Exment có thể tự thực hiện": đánh dấu rồi bấm [Áp dụng các cài đặt đã đánh dấu], Exment sẽ tự cài.
    - Các mục về dữ liệu (từ 7.3.0): Lượng dữ liệu (bảng), Lịch sử thay đổi, Dữ liệu đã xóa, Tệp đính kèm, Cài đặt cơ sở dữ liệu (MySQL, MariaDB), Cột không có chỉ mục tìm kiếm, Chế độ xem nặng, Dung lượng log. Dữ liệu được đếm mỗi đêm lúc 4:30. Khi chưa đếm, có thể đếm bằng "Chạy ngay" trên trang [Tác vụ theo lịch](/vi/scheduled_jobs).
- **Làm gì**:
    - Với các cột ở "Cột không có chỉ mục tìm kiếm", chọn cột rồi bấm [Thêm chỉ mục tìm kiếm cho các cột đã chọn (chạy nền)].
    - Với các view ở "Chế độ xem nặng", xem [7. View, cột, quyền](?id=_7-xem-lại-view-cột-quyền).
    - Các mục thuộc cài đặt máy chủ (php.ini, `.env`), hãy nhờ quản trị viên máy chủ ([8. Cài đặt máy chủ](?id=_8-xem-cài-đặt-máy-chủ)).
    - Sau khi sửa, khởi động lại PHP, mở lại trang và kiểm tra mục đã thành "Đã cài đặt".

Chi tiết vui lòng xem [Tinh chỉnh hiệu năng](/vi/tuning).

## 3. Bảo trì cơ sở dữ liệu
Xóa dòng không làm tệp của bảng trong cơ sở dữ liệu nhỏ đi (phần đó còn lại thành chỗ trống). Ngoài ra, sau khi thêm hoặc xóa nhiều dòng, cơ sở dữ liệu có thể không chọn được cách đọc nhanh.

- **Trước khi dùng**: bật "Bảo trì cơ sở dữ liệu" ở [Quản lý tính năng](/vi/feature). Dùng được với MySQL, MariaDB và SQL Server. Chỉ quản trị viên hệ thống dùng được.
- **Ở đâu**: phần "Bảo trì cơ sở dữ liệu" trên trang Tinh chỉnh hiệu năng.
- **Xem gì**: với từng bảng, "Dòng (khoảng)", "Kích thước", "Trống", "Ngày lấy thống kê"; và "Chỉ mục tìm kiếm không được dùng" (các chỉ mục tìm kiếm chưa được dùng lần nào kể từ khi cơ sở dữ liệu khởi động; chỉ với MySQL).
- **Làm gì**:
    - **[Lấy lại thống kê]** là xử lý nhẹ. Hãy bấm sau khi thêm hoặc xóa nhiều dòng, ví dụ sau khi nhập dữ liệu hoặc lưu trữ.
    - **[Nén]** tạo lại bảng và trả chỗ trống về cho ổ đĩa. Vì sao chép bảng để tạo lại, nên cần thời gian và chỗ trống trên ổ đĩa, và bảng bị khóa trong thời gian ngắn lúc bắt đầu và lúc kết thúc. Trước khi bấm, thời gian cần và chỗ trống cần sẽ hiện ra. Hãy làm vào lúc ít người dùng.
    - Khi không có [bản sao lưu](/vi/backup) thành công trong 7 ngày gần đây, hoặc khi ổ đĩa không đủ chỗ trống, việc nén sẽ không chạy. Hãy sao lưu trước.
    - Với "Chạy vào giờ đã đặt", việc lấy lại thống kê và nén chạy mỗi ngày vào giờ đó. Nếu không đặt, sẽ không tự chạy.
    - Chỉ mục tìm kiếm không được dùng chỉ làm chậm việc ghi. Nếu không cần, có thể bỏ ở thiết lập của [cột](/vi/column?id=chỉ-mục-tìm-kiếm).
    - Khi không muốn người khác dùng trang trong lúc làm việc lâu, có thể dùng [Chế độ bảo trì](/vi/maintenance).

Cũng có thể chạy bằng lệnh (`php artisan exment:db-maintenance status`, `analyze`, `optimize --table=(tên bảng)`).

<!-- 確認: Trang Tinh chỉnh hiệu năng của tài liệu chưa có phần bảo trì cơ sở dữ liệu (nút "?" của tính năng mở trang Tinh chỉnh hiệu năng). Khi có, hãy liên kết từ đây. -->

## 4. Xem cách sử dụng trong Thông tin chi tiết
- **Trước khi dùng**: bật "Thông tin chi tiết" ở [Quản lý tính năng](/vi/feature). Người xem được là quản trị viên hệ thống và người có quyền "Kiểm toán". Log được đếm mỗi đêm lúc 4:50 (đếm ngay: `php artisan exment:insights`).
- **Ở đâu**: "Cài đặt: Hệ thống" → "Thông tin chi tiết" (URL là `/insights`). Có thể chọn khoảng thời gian và tải về dạng CSV.
- **Xem gì**:
    - **Tăng trưởng dữ liệu**: số dữ liệu của từng bảng và số đã tăng. Với bảng tăng đột ngột, hãy kiểm tra việc nhập dữ liệu hoặc xử lý tự động có đang chạy lặp lại không. Liên kết "Lưu trữ dữ liệu cũ" dẫn đến [Lưu trữ dữ liệu](?id=lưu-trữ-dữ-liệu).
    - **Dung lượng tệp**: dung lượng của tệp đính kèm và chia sẻ tệp.
    - **Bảng**: bảng dùng nhiều nhất và bảng ít dùng. Bảng không ai dùng có thể lưu trữ nguyên cả bảng.
    - **Trang chậm**: các trang mất từ 3 giây trở lên để hiển thị. Chỉ hiện khi trong cài đặt log trình duyệt có giữ "Trang đã mở". Liên kết dẫn đến đề xuất chỉ mục trên trang Tinh chỉnh hiệu năng.
    - **Tác vụ theo lịch và hàng đợi**: số lần thành công và thất bại của tác vụ theo lịch và job của hàng đợi, và worker của hàng đợi có đang chạy không.

<!-- 確認: Tài liệu chưa có trang cho Thông tin chi tiết và log trình duyệt. Khi có, hãy liên kết từ đây. -->

## 5. Giảm dữ liệu cũ và log
Khi dữ liệu và log tích lại nhiều, danh sách, tổng hợp, lưu và sao lưu sẽ chậm đi. Hãy đưa những thứ cũ, không còn dùng ra khỏi cơ sở dữ liệu.

### Lưu trữ dữ liệu
<span class="red bold">Đến v7.3.23, khi có lỗi lúc lưu trữ chẳng hạn, tệp đã xuất, các dòng đã xóa, tệp đính kèm, bình luận có thể bị mất. Cho đến khi có bản sửa, hãy tắt "Lưu trữ dữ liệu" trong [Quản lý tính năng](/vi/feature) (khi tắt, lưu trữ tự động ban đêm cũng không chạy). Chạy bằng tay cũng gặp lỗi như vậy.</span>

Giữ dữ liệu cũ trong tệp nén và xóa khỏi cơ sở dữ liệu. Các dòng chỉ bị xóa sau khi đọc lại tệp từ nơi lưu và kiểm tra. Có thể khôi phục từ màn hình.

**Xin đừng dùng Lưu trữ dữ liệu khi cơ sở dữ liệu là SQL Server.** Ở phiên bản hiện tại, nếu cơ sở dữ liệu là SQL Server thì không thể khôi phục dữ liệu đã lưu bằng [Lưu trữ dữ liệu]. **Xin đừng dùng chức năng lưu trữ cho đến khi có phiên bản đã sửa.** Dữ liệu vẫn còn trong tệp lưu trữ, kể cả khi màn hình hiện "Không có tệp lưu trữ.". Chúng tôi dự định sửa ở một phiên bản sau. Sau khi cập nhật lên phiên bản đã sửa, có thể khôi phục dữ liệu từ các tệp lưu trữ hiện có.

- Ở tất cả các đối tượng, hãy để trống số ngày của "Tự động lưu trữ (cũ hơn số ngày)" rồi nhấn [Lưu]. Với dữ liệu của bảng, hãy mở [Đổi cài đặt] trong danh sách, để trống số ngày ở đó rồi nhấn [Lưu]. Nếu còn số ngày, dữ liệu sẽ được lưu trữ mỗi đêm.
- Hãy giữ lại các bản lưu trữ đã có, và cũng đừng đưa chúng vào thùng rác ([Vào thùng rác]). Với bản đã ở trong thùng rác, hãy nhấn [Lấy ra khỏi thùng rác] trước ngày ghi ở "Xóa hẳn vào".
- Khi sao lưu, hãy chép cả thư mục của tệp lưu trữ (`storage/app/data_archive`).

- **Trước khi dùng**: bật "Lưu trữ dữ liệu" ở [Quản lý tính năng](/vi/feature). Quản trị viên hệ thống sử dụng (người có quyền "Kiểm toán" chỉ xem được).
- **Ở đâu**: nút [Lưu trữ dữ liệu] trên trang [Quản lý log](/log_management) (tiếng Anh) (URL là `/data_archive`). Cũng mở được từ các liên kết trong Thông tin chi tiết.
- **Những gì lưu trữ được**:
    - Các bảng hệ thống dễ phình to: lịch sử thay đổi, thông báo (chuông), nhật ký gửi email, nhật ký thao tác, API, nhật ký xem dữ liệu, nhật ký MCP, nhật ký đăng nhập, nhật ký trình duyệt, v.v.
    - Dữ liệu của bảng thông thường: với từng bảng, chọn ngày dùng để xét độ cũ và, nếu cần, bộ lọc của một view. Tệp đính kèm, tài liệu và bình luận cũng được lưu trữ cùng. Dữ liệu đã xóa, dữ liệu có dữ liệu con (1:n) và dữ liệu có quan hệ n:n sẽ không được lưu trữ.
    - Nguyên cả một bảng không còn dùng (định nghĩa bảng, dữ liệu, tệp đính kèm, lịch sử thay đổi, v.v.). Không làm được khi bảng khác đang phụ thuộc vào bảng đó.
- **Làm gì**:
    1. Bấm [Ước tính] để xem số dòng và kích thước.
    2. Bấm [Lưu trữ].
    3. Khi nhập số ngày vào "Tự động lưu trữ (cũ hơn số ngày)", mỗi đêm các dòng cũ hơn số ngày đó sẽ được lưu trữ.
    4. Sau khi xóa nhiều dòng, có thể trả chỗ trống về ổ đĩa bằng "Nén" ở [3. Bảo trì cơ sở dữ liệu](?id=_3-bảo-trì-cơ-sở-dữ-liệu).
- Khi số dòng rất nhiều, màn hình không lưu trữ mà hiện lệnh để chạy trên máy chủ.

#### Kiểm tra xem lỗi đã từng xảy ra chưa
Ở màn hình "Lưu trữ dữ liệu", thẻ "Bản lưu trữ", hãy tìm các lần chạy có "Trạng thái" là "Lỗi". Trong những lần đó, dữ liệu có thể đã bị mất. Ngay cả ở lần chạy hiện "Đã xóa khỏi CSDL", tệp đính kèm không đọc được và nội dung sửa trong lúc lưu trữ cũng có thể đã bị mất. Khi tắt tính năng thì không mở được màn hình này, nên hãy xem trước khi tắt.

<!-- 確認: Tài liệu chưa có trang chi tiết cho lưu trữ dữ liệu (nút "?" của tính năng mở trang Quản lý log). -->

### Quản lý log
Ở "Cài đặt: Hệ thống" → "Quản lý log", đặt số ngày giữ cho từng loại log. Tác vụ theo lịch xóa log cũ mỗi ngày lúc 3:40. Trước khi xóa, có thể gom thành một tệp gzip cho mỗi tháng.

- Khi trang Tinh chỉnh hiệu năng hiện "Dung lượng log", hãy đặt số ngày giữ ở đây.
- Khi log trong cơ sở dữ liệu lớn, có thể đặt log ở một cơ sở dữ liệu khác (`EXMENT_LOG_DB_CONNECTION` trong `.env` và `php artisan exment:log-db --copy`). Dữ liệu và bản sao lưu sẽ nhẹ hơn.
- Việc tự động xóa log thao tác được đặt ở trang [Log](/vi/logs).

Chi tiết vui lòng xem [Quản lý log](/log_management) (tiếng Anh).

### Dữ liệu đã xóa, lịch sử thay đổi, tệp đính kèm
Khi các mục sau hiện trong các mục về dữ liệu của trang Tinh chỉnh hiệu năng, hãy sửa như sau.

| Mục hiện ra | Làm gì | Chi tiết |
| --- | --- | --- |
| Dữ liệu đã xóa | Đặt "Số ngày giữ dữ liệu đã xóa" trong thiết lập của bảng; mỗi đêm, dữ liệu cũ nhất sẽ bị xóa hẳn (được giữ trong kho lưu trữ) | [Thùng rác](/trash) (tiếng Anh), [Dữ liệu đã xóa](/vi/deleted_data) |
| Lịch sử thay đổi | Giảm "Số phiên bản lịch sử thay đổi" trong thiết lập của bảng. Khi lưu dữ liệu, lịch sử cũ nhất của dữ liệu đó sẽ bị xóa | [Bảng tùy chỉnh](/vi/table) |
| Tệp đính kèm | Khi cần giải phóng ổ đĩa, có thể xóa hàng loạt tệp đính kèm của một bảng | [Bảo trì dữ liệu](/vi/data_maintenance) |

## 6. Tăng tốc tìm kiếm (Meilisearch)
- Tìm kiếm thông thường tìm trong cơ sở dữ liệu. Ban đầu là "khớp phần đầu". Khi đặt "Phương pháp tìm kiếm dữ liệu" ở [Thiết lập hệ thống](/vi/system_setting) thành "khớp một phần", tìm kiếm có thể chậm khi có nhiều dữ liệu ([Tìm kiếm](/vi/search)).
- Khi có rất nhiều dữ liệu, hoặc muốn tìm bằng khớp một phần, dùng công cụ tìm kiếm toàn văn "Meilisearch" sẽ tìm được nhanh. Ngoài ra còn có bộ lọc, đánh dấu từ khóa, sắp xếp và lưu điều kiện tìm kiếm.
- **Chi phí**:
    - Một máy chủ Meilisearch (chương trình chạy liên tục). Không công khai ra internet.
    - Hàng đợi (`QUEUE_CONNECTION` là `database` hoặc `redis`), worker của hàng đợi và bộ lập lịch.
    - Không chạy được bên trong máy chủ thuê (rental server). Hãy đặt ở một máy chủ khác.
    - Khi có nhiều dữ liệu, việc tạo chỉ mục mất thời gian.
- Chỉ những bảng có "Cho phép tìm kiếm" là YES và có cột mà "Đối tượng tìm kiếm tự do" là YES mới được tạo chỉ mục.

Chi tiết vui lòng xem [Sử dụng công cụ tìm kiếm toàn văn (Meilisearch)](/vi/additional_meilisearch).

## 7. Xem lại view, cột, quyền
Đây là các nguyên nhân thường gặp khi chỉ một bảng hoặc chỉ một số người bị chậm.

| Điều nhận thấy | Làm gì | Chi tiết |
| --- | --- | --- |
| Lọc hoặc sắp xếp chậm; cột hoặc view hiện ở "Cột không có chỉ mục tìm kiếm" hoặc "Chế độ xem nặng" của trang Tinh chỉnh hiệu năng | Thêm "Chỉ mục tìm kiếm" cho các cột được dùng. Nhưng đặt rất nhiều chỉ mục tìm kiếm trong một bảng sẽ làm việc lưu chậm đi (khuyến nghị đến 10, tối đa 20) | [Cột tùy chỉnh](/vi/column?id=chỉ-mục-tìm-kiếm), [Tinh chỉnh hiệu năng](/vi/tuning) |
| View tổng hợp bảng con hiện ở "Chế độ xem nặng" | Xem lại điều kiện của view | [View tùy chỉnh](/vi/view) |
| Danh sách chậm với người xem rất nhiều dữ liệu qua chia sẻ dữ liệu | Với người được xem tất cả, hãy gán "Xem tất cả dữ liệu" trong nhóm vai trò | [Tổng quan về vai trò và quyền](/vi/permission) |
| Cột lựa chọn (chọn từ danh sách giá trị của bảng khác), người dùng, tổ chức có nhiều lựa chọn và chậm | Đặt "Tìm kiếm lựa chọn mỗi lần nhập" của cột thành YES | [Cột tùy chỉnh](/vi/column) |
| View Kanban chậm | Dùng "Số thẻ tải cho mỗi cột", "Các cột không hiển thị trên bảng Kanban" và "Điều kiện hiển thị dữ liệu" của view | [View Kanban](/vi/view_kanban) |
| Biểu đồ của view danh sách nặng | Với bảng lớn, hãy làm biểu đồ bằng view tổng hợp (cũng có thể đặt giới hạn bằng `EXMENT_CHART_LIST_MAX_ROWS`) | [Tinh chỉnh hiệu năng](/vi/tuning) |
| Biểu đồ tổng hợp trên bảng điều khiển nặng | `EXMENT_DASHBOARD_CACHE_SECONDS` giữ kết quả tổng hợp trong số giây đã đặt | [Tinh chỉnh hiệu năng](/vi/tuning) |
| Tìm kiếm từ khóa chậm | Giữ "Phương pháp tìm kiếm dữ liệu" là khớp phần đầu, hoặc dùng Meilisearch | [6. Tìm kiếm](?id=_6-tăng-tốc-tìm-kiếm-meilisearch) |

<!-- 確認: Việc cột công thức hoặc điều kiện lọc như "chứa" có làm view chậm hay không chưa được viết trong tài liệu và mã nguồn, nên không viết ở đây. -->

## 8. Xem cài đặt máy chủ
Phần lớn hiện trên trang Tinh chỉnh hiệu năng. Hãy xem cùng quản trị viên máy chủ.

| Mục | Cài đặt | Chi tiết |
| --- | --- | --- |
| OPcache | Bật trong php.ini và tăng giới hạn bộ nhớ và số tệp | [Tinh chỉnh hiệu năng](/vi/tuning) |
| Bộ nhớ đệm Exment | `EXMENT_USE_CACHE=true` trong `.env` | [Bật cache](/vi/additional_cache) |
| Nơi lưu bộ nhớ đệm và phiên | Khi dùng được Redis: `CACHE_DRIVER=redis`, `SESSION_DRIVER=redis` | [Thay đổi driver của session và cache](/vi/additional_session_cache_driver) |
| Chế độ gỡ lỗi, nhật ký phục vụ điều tra | Ở môi trường thật: `APP_DEBUG=false`. Tắt `EXMENT_DEBUG_MODE_*` và Nhật ký hiệu năng hệ thống sau khi điều tra xong | [Tinh chỉnh hiệu năng](/vi/tuning) |
| Bộ nhớ đệm cấu hình | `php artisan config:cache`. Tạo lại sau khi sửa `.env` bằng tay | [Tinh chỉnh hiệu năng](/vi/tuning) |
| Hàng đợi | Đặt `QUEUE_CONNECTION` khác `sync` và chạy worker của hàng đợi. Từ 7.3.0, thông báo khi lưu được tạo trong hàng đợi hoặc sau khi trả lời màn hình (`EXMENT_NOTIFY_MODE`, ban đầu là `auto`) | [Thực hiện trễ xử lý thông báo](/vi/additional_queue) |
| PHP-FPM | Chỉnh `pm` và `pm.max_children` theo bộ nhớ của máy chủ | [Tinh chỉnh hiệu năng](/vi/tuning) |
| Bộ nhớ của cơ sở dữ liệu | `innodb_buffer_pool_size` của MySQL, MariaDB | [Tinh chỉnh hiệu năng](/vi/tuning) |
| Nhật ký truy vấn chậm | Bật slow query log của MySQL, MariaDB để tìm truy vấn chậm | [Tinh chỉnh hiệu năng](/vi/tuning) |

### Rải các tác vụ theo lịch
Khi `schedule:run` mà cron chạy mỗi phút bị nặng, CPU dành cho các màn hình sẽ ít đi.

- Mục "Tác vụ định kỳ (schedule:run, cron)" trên trang Tinh chỉnh hiệu năng hiện thời gian dài nhất trong một phút và các tác vụ nặng.
- Ở 7.3.0, các tác vụ sau chạy vào ban đêm (chỉ của các tính năng đang dùng).

| Giờ | Tác vụ |
| --- | --- |
| 3:40 | Log: xóa log cũ |
| 3:50 | Thùng rác: xóa hẳn dữ liệu đã xóa cũ (lưu vào kho lưu trữ) |
| 4:00 | Lưu trữ dữ liệu |
| 4:10 | Báo cáo kiểm toán CNTT |
| 4:30 | Tốc độ: đếm dữ liệu (tinh chỉnh) |
| 4:50 | Thông tin chi tiết: đếm nhật ký |
| Giờ đã đặt | Bảo trì cơ sở dữ liệu |

- Với sao lưu tự động, bảo trì cơ sở dữ liệu và batch của plugin, hãy chọn giờ ít người dùng và không trùng với các tác vụ nặng khác.
- Trên trang [Tác vụ theo lịch](/vi/scheduled_jobs), kiểm tra lần chạy gần nhất và các ghi nhận gần đây.

## 9. Khi cần hỏi hỗ trợ
Nếu vẫn chậm, hãy thu thập những thứ sau trước khi hỏi.

1. URL, thao tác và thời điểm của màn hình chậm, và chậm với ai (tất cả, hay một số người). Nếu URL có thông tin cá nhân, hãy xóa đi.
2. Chậm từ khi nào, và ngay trước đó đã thay đổi gì.
3. Phiên bản: "Phiên bản hiện tại" trong "Thông tin phiên bản hệ thống" ở cuối [Thiết lập hệ thống](/vi/system_setting). Nút sao chép sẽ chép tất cả cùng lúc.
4. Kết quả của trang Tinh chỉnh hiệu năng: ảnh chụp màn hình, hoặc phần "== Tinh chỉnh hiệu năng (tùy chọn) ==" trong kết quả của `php artisan exment:checkrequire` (OPcache và các giá trị tương tự là của PHP dòng lệnh).
5. Nhật ký hiệu năng hệ thống vào thời điểm đó (URL của màn hình, thời gian xử lý và SQL; giá trị trong SQL vẫn là "?").
6. Khi có lỗi, phần của `storage/logs/laravel.log` vào thời điểm đó ([Câu hỏi thường gặp và xử lý sự cố](/vi/troubleshooting)).
7. Khi dùng Thông tin chi tiết, tệp CSV của khoảng thời gian đó.

※Không gửi `.env`, mật khẩu, `APP_KEY` hay nội dung dữ liệu.

## Liên quan
- [Tinh chỉnh hiệu năng](/vi/tuning)
- [Tác vụ theo lịch](/vi/scheduled_jobs)
- [Chế độ bảo trì](/vi/maintenance)
- [Quản lý log](/log_management) (tiếng Anh)
- [Bảo trì dữ liệu](/vi/data_maintenance)
- [Sử dụng công cụ tìm kiếm toàn văn (Meilisearch)](/vi/additional_meilisearch)
- [Quản lý tính năng](/vi/feature)
- [Thiết lập hệ thống](/vi/system_setting)
