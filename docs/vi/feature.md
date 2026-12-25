# Quản lý tính năng
Quyết định có sử dụng các tính năng mới và plugin hay không, ai được sử dụng, và menu.  
Exment được dùng ở rất nhiều trang, nên tính năng mới lúc đầu là "không sử dụng". Cho đến khi quản trị viên hệ thống chuyển sang "Sử dụng", tính năng đó không hiện trên menu và không dùng được kể cả khi mở bằng URL. Chỉ cập nhật Exment thì màn hình và menu không thay đổi.

※Màn hình này dùng được từ Exment v7.2.1 trở đi.

## Màn hình thiết lập
Đăng nhập bằng quản trị viên hệ thống rồi mở "Cài đặt quản trị" → "Quản lý tính năng" (URL là `/feature`).  
Chỉ quản trị viên hệ thống mới mở được màn hình này.

![Quản lý tính năng](../ja/img/feature/feature1.png)

Màn hình được chia thành "Tính năng của Exment" ở trên và "Plugin" ở dưới.

### Phân loại (thẻ)
※ Từ Exment v7.3.3.

Vì có nhiều tính năng, "Tính năng của Exment" được chia thành 4 thẻ. Thẻ không có tính năng nào sẽ không hiện.

| Thẻ | Các tính năng bên trong |
| --- | --- |
| Tính năng cốt lõi | Các tính năng của chính Exment (chia sẻ tệp, Studio, thùng rác, quản lý nhật ký...) |
| Liên kết bên ngoài | Các tính năng kết nối với dịch vụ khác (thông báo tới Teams, LINE WORKS, Chatwork, Webhook, đồng bộ dữ liệu, API). Dữ liệu được gửi ra ngoài trang, hãy kiểm tra nơi nhận trước khi bật. |
| Tính năng AI | Các tính năng đưa dữ liệu cho AI, hoặc để AI đọc và ghi dữ liệu (trợ lý AI, AI-OCR, MCP...). Dữ liệu được gửi tới dịch vụ AI. |
| Quản lý plugin | Các plugin đã cài và tính năng của chúng |

- Dù chuyển thẻ, các lựa chọn ở mọi thẻ được lưu cùng lúc bằng [Lưu].
- Thẻ đã thay đổi mà chưa lưu sẽ có dấu.
- Ô tìm kiếm phía trên tìm trong tính năng của mọi thẻ (trong lúc đó, nội dung của tất cả các thẻ đều hiện).
- Thẻ đã mở được ghi nhớ trong khi thẻ trình duyệt còn mở. `#core`, `#integration`, `#ai`, `#plugin` trong URL sẽ mở thẻ đó.
- Người làm plugin có thể chọn thẻ cho tính năng của mình bằng `category` của `Features::register()`.

### Nhóm và tiêu đề (từ v8.0.0)
- Các tab có nhiều tính năng hiện tiêu đề theo lĩnh vực (ứng dụng nghiệp vụ, gói và chứng từ, dữ liệu và tệp, màn hình, bảo mật và nhật ký, vận hành và bảo trì, thông báo, API và kết nối). Nhấn vào tiêu đề để thu gọn nhóm. Trình duyệt ghi nhớ điều này.
- Tính năng đang tắt hiện mờ.
- Trình duyệt ghi nhớ bộ lọc "đang dùng / không dùng".
- Mỗi dòng tính năng của Exment có liên kết đến hướng dẫn.
- Số đếm trên các tab thay đổi theo tìm kiếm.
- Trên trang cài mới bằng v8.0.0, trang này ở "Quản trị: Cài đặt" → "Quản lý tính năng".

## Tính năng của Exment
Đây là các tính năng mới của bản thân Exment. Hiện có các tính năng sau.

| Tên | Nội dung |
| --- | --- |
| Chia sẻ tệp | Workspace, thư mục, quản lý phiên bản, liên kết chia sẻ, v.v. Chuyển sang không sử dụng thì tệp cũng không bị xóa. (Chỉ hiện ở các phiên bản có chia sẻ tệp) |
| Studio | Danh sách màn hình, tạo màn hình và ứng dụng điện thoại (/app). Người dùng được là người thiết lập được bảng. |
| Bảo trì dữ liệu | Sắp xếp dữ liệu của bảng cùng lúc (hiện tại là xóa hàng loạt tệp đính kèm). Người dùng được là người thiết lập được bảng. (từ v7.3.0 trở đi) [Bảo trì dữ liệu](/vi/data_maintenance) |
| Bán hàng (CRM / SFA) | Thêm các bảng, view, dashboard, menu và nhóm vai trò cho khách hàng, cơ hội bán hàng, báo giá, hợp đồng và hoạt động. Ai được dùng do nhóm vai trò được thêm quyết định. (từ v7.3.0 trở đi) [Bán hàng (CRM / SFA)](/vi/feature_sales) |
| Màn hình điện thoại và máy tính bảng | Với thiết kế màn hình "Hiện đại", màn hình hẹp hơn 768px (điện thoại, máy tính bảng dựng đứng) dễ dùng hơn, danh sách hiển thị dạng thẻ. (từ v7.3.2 trở đi) [Màn hình điện thoại và máy tính bảng](/vi/mobile) |
| Giới hạn truy cập theo quốc gia | Chỉ cho phép truy cập từ các quốc gia đã chọn, theo quốc gia của địa chỉ IP. (từ v7.3.2 trở đi) [Giới hạn truy cập theo quốc gia](/vi/country_filter) |
| Rà soát tài khoản không sử dụng | Thông báo cho người dùng lâu không đăng nhập, và tạm dừng tài khoản nếu vẫn không được sử dụng. Cũng tạm dừng, khôi phục thủ công và kiểm tra ngày nghỉ việc. Chỉ quản trị viên hệ thống. Khóa `account_inactivity`. (từ v7.3.2 trở đi) [Tài khoản không sử dụng](/vi/account_inactivity) |
| Rà soát quyền định kỳ | Người được chỉ định cho từng tổ chức rà soát nhóm vai trò, tổ chức, v.v. của người dùng: Giữ nguyên / Gỡ bỏ / Thay đổi. Khóa `access_review`. (từ v7.3.2 trở đi) [Rà soát quyền](/vi/access_review) |
| Cảnh báo nhật ký | Mỗi giờ, xem nhật ký của 1 giờ trước và báo cho quản trị viên hệ thống qua chuông và email khi có: xuất hoặc đọc dữ liệu số lượng lớn, đăng nhập hoặc xuất vào ban đêm, thay đổi quyền hệ thống, đăng nhập thất bại liên tiếp hoặc bị khóa. Chỉ quản trị viên hệ thống dùng được. Khóa: `log_alerts`. (từ v7.3.2 trở đi) [Giám sát nhật ký](/vi/log_watch) |
| Phát hiện giả mạo nhật ký | Nối nhật ký thao tác, đăng nhập, thay đổi nhóm vai trò và đọc/ghi dữ liệu bằng hàm băm có khóa để phát hiện việc sửa hoặc xóa. Khóa và nơi gửi bản sao được đặt trong cấu hình máy chủ. Chỉ quản trị viên hệ thống dùng được. Khóa: `log_integrity`. (từ v7.3.2 trở đi) [Giám sát nhật ký](/vi/log_watch) |
| Mục yêu thích của menu | Đánh dấu ☆ các mục của menu bên trái để đưa lên đầu, tìm kiếm menu, và giữ các nhóm đang mở (v7.3.2 trở đi) ([Menu](/vi/menu)) |

Với mỗi tính năng, bạn quyết định 3 mục sau.

| Mục | Nội dung |
| --- | --- |
| Sử dụng | Có sử dụng tính năng đó trên trang này hay không. Lúc đầu là "không sử dụng". |
| Người được sử dụng | "Tất cả người dùng" hoặc "Người dùng thuộc nhóm vai trò đã chọn". Nếu không chọn nhóm vai trò nào thì chỉ quản trị viên hệ thống dùng được. Quản trị viên hệ thống lúc nào cũng dùng được. |
| Menu | Có "Hiển thị" trên menu hay không. Chỉ hiện với người được sử dụng. Khi không có dòng menu, sẽ hiện "Không có trong menu. Khi lưu, mục này sẽ được thêm vào cuối "Cài đặt: Hệ thống"." |

Cột trạng thái hiện như sau.

| Trạng thái | Ý nghĩa |
| --- | --- |
| Mới | Tính năng chưa ai quyết định (được coi là "không sử dụng"). |
| Đang bật | Đang là "Sử dụng" và ở trạng thái dùng được. |
| Không khả dụng trong môi trường này | Đang bị chặn bằng thiết lập của máy chủ ([Khóa tính năng bằng thiết lập máy chủ](/vi/feature?id=khóa-tính-năng-bằng-thiết-lập-máy-chủ)). Không chuyển sang "Sử dụng" được từ màn hình này. |
| Không thể sử dụng vì tính năng cần thiết đang tắt. | Đây là tính năng chỉ chạy khi có một tính năng khác (hiện "Chỉ khi đang sử dụng "...".") và tính năng kia đang là "không sử dụng". |

※Với Studio, trong số những người được chọn ở đây, chỉ người thiết lập được bảng mới dùng được.  
※Việc có sử dụng API, biểu mẫu công khai, v.v. hay không vẫn nằm ở [Thiết lập hệ thống](/vi/system_setting) như trước.

<!-- Ảnh màn hình: một dòng tính năng của Exment (Sử dụng, Người được sử dụng, Menu) (img/feature/feature_core.png). Chụp sau khi #1861 được merge -->

### Mới trong v8.0 (ban đầu tắt)
| Tính năng | Chức năng | Khóa |
| ---- | ---- | ---- |
| Plugin trong mẫu | Mẫu mang theo các plugin mà bảng của nó cần ([Mẫu](/vi/template)) | `template_plugins` |
| Site công khai | Biểu mẫu công khai cũng mở ở `forms` dưới tiền tố của site công khai (`EXMENT_PUBLIC_ROUTE_PREFIX`), ví dụ `/forms/...`. Các URL `/publicform/...` vẫn dùng được | `public_site` |
| Tự động hóa | Lấy việc tạo hoặc cập nhật dữ liệu, quy trình, giờ cố định hoặc nút làm điều kiện kích hoạt, tự động cập nhật giá trị, tạo dữ liệu, gửi thông báo và webhook. Chỉ quản trị viên hệ thống dùng được. [Tự động hóa](/vi/automation) | `automations` |
| Cột vật lý (chuyển đổi cách lưu) | Trên MySQL và MariaDB, bật từ v8.0. Xem bên dưới | `storage_conversion` |

#### Cột vật lý (chuyển đổi cách lưu)
Các cột một giá trị của bảng có thể được lưu trong cột thông thường thay vì JSON, để tìm kiếm, sắp xếp và tính tổng dùng được chỉ mục. Trên MySQL và MariaDB, tính năng này bật từ v8.0, kể cả trên trang đã cập nhật lên v8.0 mà chưa chọn cách lưu của bảng mới: các bảng tạo sau đó dùng cột vật lý. Các bảng hiện có vẫn ở JSON cho đến khi bạn chuyển đổi theo các bước bên dưới. Trên SQL Server, bảng vẫn ở JSON.

1. Trên MySQL và MariaDB, không cần ghi gì vào `.env`. Với `EXMENT_STORAGE_CONVERSION_ENABLED=false` trong `.env`, tính năng bị dừng: không có trong danh sách, không mở được trang của nó, và bảng mới được tạo bằng JSON.
2. Chạy một queue worker nhận hàng đợi lưu trữ, ví dụ `php artisan queue:work --queue=exment-storage,default`. Bắt buộc phải có queue worker. Với `QUEUE_CONNECTION=sync`, nút "Chuẩn bị cột vật lý" bị tắt. Nếu cùng một worker còn chạy các việc khác, hãy thêm `exment-storage` vào `--queue=` ([Thực hiện trễ xử lý thông báo](/vi/additional_queue)).
3. Kiểm tra trên trang này rằng "Cột vật lý (chuyển đổi cách lưu)" đang bật (nếu đang tắt thì bật lên).
4. Mở "Chuyển đổi cách lưu bảng" (trong "Quản trị: Cài đặt") và chuyển đổi bảng từng bước (chuẩn bị, sao chép, kiểm tra, chuyển, dọn dẹp). Bước nào cũng quay lại JSON được.

- <span class="red bold">Hãy sao lưu trước khi chuyển đổi.</span>
- Cột có nhiều giá trị vẫn ở JSON. Trên MariaDB, bộ lọc trên cột lựa chọn chưa nhanh hơn.
- `EXMENT_STORAGE_NEW_TABLE_MODE` (`column` hoặc `json`) trong `.env` được ưu tiên hơn Thiết lập hệ thống. Khi tính năng đang tắt, bảng mới được tạo bằng JSON.
- Trước bước sao chép ("Bắt đầu backfill"), hãy đánh dấu tất cả các ô của "Xác nhận rằng các tiến trình ghi trực tiếp đã dừng hoặc bị loại trừ" và điền "Nội dung đã thực hiện". Nếu thiếu mục nào, bước này không chạy tiếp. Khi chuyển và khi quay lại đọc từ JSON cũng vậy.
- Mức tham khảo về thời gian và ổ đĩa: trên một máy chủ thử nghiệm (MySQL 8), một bảng khoảng 500.000 dòng mất tổng cộng khoảng 12 phút (trong đó sao chép khoảng 608 giây). Bảng dùng cột vật lý vẫn giữ cả bản sao JSON, nên dữ liệu chiếm khoảng 1,8 lần dung lượng ổ đĩa (cả sau khi chuyển đổi; từ v8.0.0, với thiết lập ban đầu, bảng mới tạo không có bản sao, xem "Chỉ cột vật lý (không có bản sao JSON)" bên dưới). Đây là số liệu ước chừng đo trên một máy chủ thử nghiệm; sẽ khác tùy máy chủ và dữ liệu.
- Từ v8.0, trên MySQL 8 và MariaDB, bảng mới được tạo bằng cột vật lý. Các bảng hiện có không thay đổi. Trong [Thiết lập hệ thống](/vi/system_setting), mục "Cách lưu của bảng mới" cho phép tạo bảng mới bằng JSON trở lại. Nếu plugin tự làm hoặc hệ thống khác đọc hoặc ghi trực tiếp JSON của các giá trị bằng SQL, hãy chọn JSON.

> **Bảng lớn và vùng đệm (buffer pool) của DB**: khi chuyển một bảng hiện có sang cột vật lý, bảng vẫn giữ nguyên giá trị JSON (bản sao) và có thêm cùng các giá trị đó trong cột vật lý. Vì vậy, cho đến khi dọn bản sao, kích thước bảng khoảng gấp 1,8–2 lần khi dùng JSON (ví dụ đo được: một bảng 100.000 dòng tăng từ 71 MB lên 146 MB). Trước khi đưa một bảng lớn sang cột vật lý (khi chuyển đổi, hoặc khi tạo mới một bảng lớn), hãy kiểm tra vùng đệm của DB (`innodb_buffer_pool_size` của MySQL và MariaDB) còn đủ chỗ. Nếu dữ liệu của bảng không vừa, việc tính tổng và bảng điều khiển (dashboard) đọc mọi dòng có thể chậm hơn (ví dụ đo được: MariaDB, vùng đệm 128 MB, tính tổng chậm hơn khoảng 20%). Mức tham khảo: tổng dữ liệu và chỉ mục của các bảng hay dùng nằm vừa trong vùng đệm; với bảng dùng cột vật lý, hãy tính khoảng gấp 1,8–2 lần khi dùng JSON. Sau khi chuyển đổi xong, tạo lại bảng (`OPTIMIZE TABLE <tên bảng>` của MySQL và MariaDB) sẽ loại bỏ khoảng trống do chuyển đổi để lại, và bảng nhỏ đi 20–30%. Trong lúc tạo lại, bảng được sao chép nên mất thời gian (ví dụ đo được: khoảng 20 giây với 100.000 dòng) và tải của DB cũng tăng. Hãy làm vào lúc ít người dùng.

#### Chỉ cột vật lý (không có bản sao JSON)
※Từ Exment v8.0.0. Chỉ MySQL và MariaDB.
Cho đến nay, bảng dùng cột vật lý lưu giá trị của các cột một giá trị ở hai nơi: trong cột vật lý và trong JSON của các giá trị (bản sao). "Chỉ cột vật lý" là cách lưu chỉ giữ giá trị của các cột một giá trị trong cột vật lý và không ghi bản sao JSON (giá trị bị đổi dạng khi đưa vào cột vật lý, ví dụ "1.50" hoặc "007", còn được giữ dạng gốc trong cột lưu dự phòng của cột vật lý). Các cột có nhiều giá trị vẫn nằm trong JSON như trước.

- Giá trị hiện trên màn hình, trong API, khi nhập và xuất CSV, Excel và trong lịch sử đều giống nhau, dù có bản sao hay không.
- Vì không lưu cùng một giá trị ở hai nơi, bảng nhỏ đi đúng bằng phần bản sao. Các con số ở trên ("khoảng 1,8 lần", "khoảng gấp 1,8–2 lần") là của bảng có bản sao.

**Bảng nào chỉ dùng cột vật lý**

| Bảng | Cách lưu |
| ---- | ---- |
| Bảng mới được tạo bằng cột vật lý từ v8.0.0 (màn hình bảng, sao chép, mẫu, gói, Studio, MCP) | Chỉ cột vật lý ngay từ đầu. Trạng thái trên trang chuyển đổi là "Đã dọn dẹp JSON". |
| Bảng do plugin tạo | Chỉ dùng cột vật lý khi plugin khai báo là đã sẵn sàng (`storage_physical_only_ready`, xem "Plugin" bên dưới). Các plugin chính thức dành cho v8.0.0 (Quản lý dự án, Bộ phận hỗ trợ, Nhân sự, CRM, Bán hàng, Groupware, SNS, Yêu cầu và Xuất tệp đính kèm) đã khai báo, nên bảng mới của chúng chỉ dùng cột vật lý. Bảng của plugin không khai báo thì có bản sao |
| Bảng hệ thống (kể cả của trang mới) | Vẫn có bản sao. Trong v8.0.0, chỉ bảng của người dùng và bảng của plugin đã khai báo sẵn sàng mới chỉ dùng cột vật lý |
| Bảng hiện có dùng cột vật lý (có bản sao, trạng thái "Đọc từ cột vật lý") | Không thay đổi. Khi dọn bản sao bằng lệnh bên dưới, bảng sẽ chỉ còn cột vật lý |
| Bảng JSON hiện có | Không thay đổi. Muốn bảng chỉ dùng cột vật lý, hãy chuyển bảng sang cột vật lý theo các bước ở trên (đến hết bước chuyển), rồi dọn bản sao bằng lệnh bên dưới |
| Bảng JSON trống hiện có được tạo lại bằng cột vật lý trên trang chuyển đổi | Có bản sao |

- **SQL Server:** không áp dụng (bảng vẫn ở JSON). Cũng không dùng được lệnh bên dưới.
- Khi chọn JSON bằng `EXMENT_STORAGE_NEW_TABLE_MODE=json` trong `.env` hoặc ở mục "Cách lưu của bảng mới" trong Thiết lập hệ thống, bảng mới được tạo bằng JSON.
- Bảng mới được tạo bằng cột vật lý sẽ ở trạng thái "Đang khởi tạo" (đang chuẩn bị) trong vài giây sau khi tạo. Nếu mở bảng trong lúc đó, màn hình hiện "Bảng này đang được chuẩn bị." và một lát sau tự động mở lại. API và ajax nhận HTTP 503 kèm header `Retry-After` (5 giây).
- Bảng được tạo khi nhập mẫu cũng ở trạng thái đang chuẩn bị cho đến khi nhập xong: các yêu cầu đọc hoặc ghi dữ liệu của bảng trong lúc nhập nhận HTTP 503 kèm header `Retry-After`. Khi màn hình nhập trả lời thì bảng đã nhận dữ liệu.

**Thiết lập (`.env`)**

`EXMENT_STORAGE_PHYSICAL_ONLY` (ban đầu là `true`)

- `true` (kể cả khi không ghi): bảng mới dùng cột vật lý được tạo chỉ với cột vật lý.
- `false`: bảng mới dùng cột vật lý được tạo có bản sao như trước. Nếu plugin tự làm hoặc hệ thống khác đọc hoặc ghi trực tiếp JSON của các giá trị (`value`) bằng SQL, hãy đặt `false`.
- Dù chọn cách nào, các bảng hiện có cũng không thay đổi. Sau khi sửa, hãy chạy `php artisan config:clear`.

**Lệnh dọn bản sao và ghi lại bản sao**

Để dọn bản sao của bảng hiện có dùng cột vật lý, hoặc để ghi lại bản sao, hãy dùng lệnh sau. Trong v8.0.0, trang chuyển đổi không có nút cho việc này; hãy làm bằng lệnh.

Chỉ những bảng đã chuyển sang cột vật lý từ trước (có bản sao) mới cần dọn. Bảng mới tạo từ v8.0.0 không có bản sao ngay từ đầu nên không cần dọn.

```
php artisan exment:storage-clean {tên bảng hoặc ID} [--all] [--dry-run] [--rehydrate] [--repair] [--take=typed|json] [--rows=ID,ID,...] [--force]
```

| Tùy chọn | Ý nghĩa |
| ---- | ---- |
| (không có) | Dọn bản sao của bảng đã ghi (tên hoặc ID) |
| `--all` | Tất cả các bảng đang ở trạng thái có thể dọn (hoặc ghi lại) |
| `--dry-run` | Ghi nhận tình trạng trước khi chạy (bên dưới) và chỉ cho biết sẽ làm gì. Không thay đổi gì. Khi dùng cùng `--repair`, chỉ liệt kê các ô sẽ được ghi lại theo dạng "giá trị cũ → giá trị mới" |
| `--rehydrate` | Ghi lại bản sao (chỉ cột vật lý → có bản sao) |
| `--repair` | Khi bước kiểm tra (xác minh) tìm thấy giá trị chỉ khác về dạng (ví dụ cột văn bản chứa số JSON 123), lệnh ghi lại giá trị JSON theo giá trị hiện tại của cột (giá trị hiện trên màn hình) rồi kiểm tra lại. Các ô khác hẳn giá trị (JSON bị sửa từ bên ngoài Exment) không được sửa chỉ bằng `--repair`, và bảng cũng không được dọn (`--take`) |
| `--take=typed` | Dùng cùng `--repair`. Với cả các ô khác hẳn giá trị, giữ giá trị hiện trên màn hình (cột vật lý) và ghi lại JSON |
| `--take=json` | Dùng cùng `--repair`. Với cả các ô khác hẳn giá trị, lấy giá trị JSON và ghi lại cột vật lý. Giá trị hiện trên màn hình thay đổi và được ghi vào lịch sử thay đổi của dòng |
| `--rows=ID,ID,...` | Dùng cùng `--repair` (và `--dry-run`). Chỉ xử lý các dòng có ID đã ghi. Nhờ vậy có thể dùng `--take=typed` hoặc `--take=json` tùy từng dòng |
| `--force` | Chạy mà không hỏi lại. Trên môi trường thật (`APP_ENV=production`) thì bắt buộc phải có, trừ khi dùng `--dry-run`. Bảng chưa sửa collation (quy tắc so sánh chữ) của các cột văn bản cũng được dọn, kèm cảnh báo (bên dưới) |

Dọn bản sao (không có `--rehydrate`):

1. Đối tượng là các bảng ở trạng thái "Đọc từ cột vật lý" (bảng ở trạng thái "Đang dọn dẹp JSON" do bị dừng giữa chừng sẽ được làm tiếp).
2. Trước hết, lệnh ghi nhận số dòng (kể cả dòng đã xóa), checksum của giá trị ở mọi dòng và checksum của 1.000 dòng đầu đọc qua model (tình trạng trước khi chạy).
3. Lệnh kiểm tra (xác minh) xem cột vật lý và JSON có giống nhau không. Nếu không đạt thì dừng.
4. Trạng thái chuyển thành "Đang dọn dẹp JSON", và ở từng dòng chỉ các khóa của cột một giá trị bị lấy ra khỏi JSON. Cột vật lý, cột lưu dự phòng của cột vật lý, cột có nhiều giá trị và các khóa Exment không biết đều không thay đổi. Lệnh xử lý theo từng nhóm dòng; nếu dừng giữa chừng, chạy lại thì làm tiếp từ chỗ đó.
5. Khi xong, trạng thái chuyển thành "Đã dọn dẹp JSON". Lệnh ghi nhận tình trạng sau khi chạy, so với trước khi chạy và báo nếu có khác biệt (mã thoát 1).

- Nếu có dòng mà giá trị JSON khác giá trị của cột vật lý (dòng được ghi từ bên ngoài Exment), lệnh không sửa dòng đó, cho biết ID của dòng và cột, rồi dừng. Bảng vẫn ở "Đang dọn dẹp JSON". Hãy sửa dòng, hoặc chọn giá trị cần lấy bằng `--repair` và `--take` (bên dưới) rồi chạy lại; hoặc ghi lại bản sao bằng `--rehydrate`.
- Khi bước kiểm tra (xác minh) tìm thấy khác biệt, lệnh cho biết từng ô khác thế nào (không hiện giá trị: khóa JSON, `null` hoặc kiểu, cột vật lý có trống không, cột lưu dự phòng) và cần làm gì. Các giá trị ghi bằng SQL hoặc script mà chỉ khác về dạng có thể sửa bằng cách chạy với `--repair`.
- Với ô có giá trị JSON bị sửa từ bên ngoài Exment và khác hẳn cột vật lý, chỉ `--repair` thì không quyết định bên nào đúng: bảng không được dọn và các ô đó được liệt kê. Hãy chọn bên cần lấy rồi chạy lại:
  - `--repair --take=typed`: giữ giá trị hiện trên màn hình và ghi lại JSON.
  - `--repair --take=json`: lấy giá trị JSON và ghi lại cột vật lý. Việc này được ghi vào lịch sử thay đổi của dòng.
  - `--rows=ID,ID,...`: chỉ xử lý các dòng đã ghi. Có thể chọn khác nhau tùy từng dòng. Các dòng không ghi thì không thay đổi. Khi không còn dòng nào khác, bảng được dọn.
  - Khi thêm `--dry-run`, lệnh chỉ liệt kê từng ô theo dạng "giá trị cũ → giá trị mới" và không ghi gì. Hãy kiểm tra trước bằng `--dry-run`.
- Với bảng không được dọn, lệnh cho biết lý do và việc cần làm. Cuối cùng có phần tóm tắt theo từng bảng (trạng thái, lý do).
- Lệnh từ chối khi: trạng thái không phù hợp, cơ sở dữ liệu là SQL Server, hoặc plugin đang bật có dùng bảng đó chưa khai báo sẵn sàng ("Plugin" bên dưới).
- Lệnh cũng từ chối bảng chưa sửa collation của các cột vật lý kiểu văn bản (bảng đã chuyển từ trước mà chưa chạy `php artisan exment:storage-text-collation`), vì sau khi dọn bản sao, việc tìm kiếm trên cột văn bản sẽ đọc từ cột vật lý. Hãy chạy `php artisan exment:storage-text-collation {tên bảng}` trước. Khi thêm `--force`, bảng vẫn được dọn, kèm cảnh báo rằng kết quả tìm kiếm có thể thay đổi (chữ toàn góc và nửa góc, hiragana và katakana, dấu dakuten, v.v.).
- Trong lúc chạy, đừng ghi vào `value` của bảng từ bên ngoài Exment (plugin, script, SQL). Khi không có `--force`, lệnh hỏi về điều này và hỏi bạn đã sao lưu chưa.
- Bảng ở "Đang dọn dẹp JSON" và "Đã dọn dẹp JSON" vẫn xem và lưu được. Dòng có khóa của cột một giá trị trong JSON (được ghi từ bên ngoài Exment) thì không lưu được.
- Với bảng ở "Đã dọn dẹp JSON", bạn thêm, sửa và xóa cột được. Trong lúc "Đang dọn dẹp JSON" và "Đang ghi lại bản sao JSON" thì không thêm hoặc xóa cột được.

Ghi lại bản sao (`--rehydrate`):

1. Đối tượng là các bảng ở trạng thái "Đã dọn dẹp JSON", "Đang dọn dẹp JSON" và "Đang ghi lại bản sao JSON".
2. Trạng thái chuyển thành "Đang ghi lại bản sao JSON", và bản sao JSON của từng dòng được ghi lại từ giá trị của cột vật lý. Nếu dừng giữa chừng, chạy lại thì làm tiếp từ chỗ đó.
3. Khi xong, trạng thái trở về "Đọc từ cột vật lý" (có bản sao) và lệnh chạy bước kiểm tra (xác minh). Tình trạng trước và sau khi chạy cũng được so sánh.
4. Muốn quay về hẳn bảng JSON, sau đó hãy quay lại JSON trên trang chuyển đổi như trước.

- Các khóa có giá trị `null` trong JSON chỉ được ghi lại khi `EXMENT_STORAGE_JSON_NULL_AS_TEXT` ("Giá trị trống" bên dưới) là `true`. Khi là `false`, chúng trở thành giá trị không có khóa (trống).

**Plugin**

Nếu plugin đọc hoặc ghi trực tiếp JSON của các giá trị (`value`), thì với bảng chỉ dùng cột vật lý, các cột một giá trị sẽ có vẻ trống hoặc việc lưu bị từ chối. Vì vậy, plugin khai báo là đã sẵn sàng bằng cách ghi `"storage_physical_only_ready": true` trong config.json ([Tài liệu tham khảo plugin](/vi/plugin_reference)).

- Bảng mới do plugin tạo chỉ dùng cột vật lý khi cả `storage_column_ready` và `storage_physical_only_ready` đều là `true`. Nếu thiếu một trong hai thì có bản sao.
- Các plugin chính thức dành cho v8.0.0 (Quản lý dự án, Bộ phận hỗ trợ, Nhân sự, CRM, Bán hàng, Groupware, SNS, Yêu cầu và Xuất tệp đính kèm) khai báo cả hai. Bảng mới do chúng tạo chỉ dùng cột vật lý.
- Không dọn được bản sao của bảng mà một plugin đang bật sử dụng (bảng đích của plugin hoặc bảng do plugin đó tạo) khi plugin đó chưa khai báo (lệnh từ chối và cho biết tên plugin).

**Giá trị trống và tìm kiếm trên cột văn bản**

Dòng có `null` được ghi vào JSON từ bên ngoài Exment (ví dụ ghi trực tiếp bằng SQL) được coi là chữ "null" khi tìm kiếm đọc từ JSON: không nằm trong bộ lọc "trống", nằm trong bộ lọc "không bằng", và khi sắp xếp thì đứng ở vị trí của chữ "n". Khi tìm kiếm đọc từ cột vật lý, theo thiết lập ban đầu, ô như vậy được coi giống ô không có giá trị: nằm trong "trống", không nằm trong "không bằng", và khi sắp xếp thì đứng cùng các giá trị trống. Giá trị được xóa trống trên màn hình của Exment, qua API hoặc khi nhập CSV, Excel vốn không để lại khóa trong JSON, nên ở cả hai cách đều là "trống" và không thay đổi.

Có các thiết lập và lệnh sau (chỉ MySQL và MariaDB; sau khi sửa `.env`, hãy chạy `php artisan config:clear`).

- `EXMENT_STORAGE_JSON_NULL_AS_TEXT` (ban đầu là `false`): khi là `false`, tìm kiếm đọc từ cột vật lý coi cả các dòng có `null` được ghi vào JSON từ bên ngoài là "trống". Khi lưu, Exment không ghi `null` vào JSON, nên với dữ liệu thông thường kết quả không thay đổi. Khi là `true`, kết quả giống như trước (chữ "null"). Riêng bộ lọc "trống" và "không trống" của cột không có chỉ mục tìm kiếm thì kết quả vẫn có thể khác dù là `true` (vì tìm kiếm đọc từ JSON tính `null` trong JSON là "trống"). Chỉ có tác dụng khi `EXMENT_STORAGE_TEXT_ON_PCOL` là `true`.
- `EXMENT_STORAGE_TEXT_ON_PCOL` (ban đầu là `true`): khi là `true`, các cột văn bản (văn bản, lựa chọn, email, tệp, v.v.) của bảng dùng cột vật lý được tìm kiếm, sắp xếp và tổng hợp bằng cột vật lý. Khi là `false`, các cột văn bản được đọc từ JSON như phiên bản trước. Thiết lập này chỉ dành cho MySQL và MariaDB (SQL Server đọc từ JSON).
- `php artisan exment:storage-text-collation [tên bảng hoặc ID ...] [--dry-run]`: sửa collation của các cột vật lý kiểu văn bản ở bảng đã chuyển từ trước (mỗi bảng một lệnh `ALTER TABLE`). Khi không chỉ định bảng, lệnh sửa tất cả các bảng có cột vật lý. Khi `EXMENT_STORAGE_JSON_NULL_AS_TEXT` là `true`, lệnh cũng ghi lại các dòng đã ghi từ trước có JSON là `null`. Cho đến khi chạy lệnh này, bảng đã chuyển từ trước đọc các cột văn bản có chỉ mục tìm kiếm từ JSON (kết quả của bảng đó không thay đổi cho đến lúc ấy). Lệnh chỉ có tác dụng khi bạn chạy. Mỗi bảng được tạo lại nên bảng lớn sẽ mất thời gian. `--dry-run` chỉ cho biết sẽ làm gì.

**Chỉ mục của các cột có chỉ mục tìm kiếm**

Với bảng không có bản sao (chỉ cột vật lý), cột vật lý của cột có chỉ mục tìm kiếm được tạo chỉ mục trong cơ sở dữ liệu: khi tạo bảng, khi thêm cột và khi bật chỉ mục tìm kiếm. Bảng được chuyển đổi hoặc dọn bản sao bằng bản release candidate (rc) trước của 8.0 có thể chưa có chỉ mục này. Hãy thêm bằng lệnh sau.

```
php artisan exment:storage-reindex --all --dry-run   # chỉ cho biết các chỉ mục sẽ tạo
php artisan exment:storage-reindex --all
```

- Ghi tên bảng hoặc ID thay cho `--all` thì chỉ xử lý bảng đó.
- Thêm chỉ mục không làm thay đổi giá trị. Trong lúc tạo chỉ mục, bảng vẫn dùng được.
- Bảng có nhiều dòng có thể mất thời gian. Hãy kiểm tra trước bằng `--dry-run`.

**Sao lưu và quay lại**

- <span class="red bold">Trước khi dọn bản sao, nhất định phải sao lưu cơ sở dữ liệu.</span> Nên kiểm tra các bảng và trạng thái bằng `--dry-run` trước, chạy thử một lần trên môi trường thử nghiệm, rồi mới làm trên môi trường thật.
- Để ghi lại bản sao, dùng `--rehydrate`. Cách cuối cùng là khôi phục từ bản sao lưu đã tạo trước khi dọn.
- Bản sao lưu của trang có bảng chỉ dùng cột vật lý chứa dấu hiệu của định dạng lưu (`storage_format`) và tên các bảng đó. Bản sao lưu có định dạng mới hơn mà phiên bản này không đọc được sẽ bị từ chối khi khôi phục (có thông báo). Khi quay lại phiên bản Exment trước, hãy ghi lại bản sao bằng `--rehydrate` trước, rồi tạo bản sao lưu mới.
- Khi có bảng ở trạng thái "Đang dọn dẹp JSON" hoặc "Đang ghi lại bản sao JSON" thì không khôi phục được.

**Đưa bảng bị dừng ở "Đang khởi tạo" trở lại**

Ở bản release candidate (rc) trước của 8.0, nếu việc tạo bảng mới bằng cột vật lý bị dừng giữa chừng, bảng đó có thể nằm lại ở trạng thái "Đang khởi tạo". Bảng này từ chối mọi việc đọc và ghi dữ liệu mãi mãi (HTTP 503, "đang chuẩn bị"). Bảng như vậy có thể được đưa về bảng thông thường có bản sao JSON bằng lệnh sau (bảng nhận lại dữ liệu). Trang chuyển đổi cũng hiện lệnh này ở bảng nằm lâu ở "Đang khởi tạo".

```
php artisan exment:storage-release [tên bảng hoặc ID ...] [--all] [--older-than=10] [--dry-run] [--force]
```

| Tùy chọn | Ý nghĩa |
| ---- | ---- |
| (không có bảng và không có `--all`) | Chỉ liệt kê các bảng của người dùng ở "Đang khởi tạo" (cả bảng bị dừng và bảng đang được chuẩn bị). Không thay đổi gì |
| tên bảng hoặc ID | Đưa các bảng bị dừng trong số bảng đã ghi trở lại |
| `--all` | Đưa tất cả các bảng bị dừng trở lại. Bảng vừa thay đổi gần đây được bỏ qua |
| `--older-than` | Bảng có lần thay đổi cách lưu gần nhất cách đây hơn số phút này được coi là "bị dừng". Ban đầu là 10 (phút) |
| `--dry-run` | Chỉ cho biết sẽ đưa bảng nào trở lại. Không thay đổi gì |
| `--force` | Trên môi trường thật (`APP_ENV=production`) thì bắt buộc phải có, trừ khi dùng `--dry-run`. Bảng được ghi bằng tên hoặc ID sẽ được đưa trở lại dù vừa thay đổi gần đây |

- Chỉ các bảng có lần thay đổi cách lưu gần nhất cách đây hơn số phút của `--older-than` (ban đầu là 10 phút) mới được đưa trở lại. Bảng đang được khởi tạo thì không bị động đến, trừ khi bạn ghi tên hoặc ID và thêm `--force`.
- Bảng được đưa trở lại thành bảng thông thường có bản sao JSON (bảng JSON nhận dữ liệu). Các cột vật lý trống bị xóa khi tính năng cột vật lý dùng được. Việc này được ghi vào lịch sử của cách lưu.
- Bảng hệ thống không bị thay đổi (kể cả khi ghi tên và thêm `--force`).
- <span class="red bold">Trước khi chạy, hãy sao lưu cơ sở dữ liệu.</span>

## Plugin
Các plugin đã cài đặt cũng nằm trên cùng màn hình.  
Màn hình không giữ thêm một bản thiết lập mới, mà cho xem đúng thiết lập đang có.

| Mục | Nội dung |
| --- | --- |
| Sử dụng | Giống với việc bật/tắt plugin. Khi đang tắt sẽ hiện "Đang tắt". Khi muốn đổi, từ "Thay đổi trong cài đặt plugin" bạn đổi ở màn hình [Plugin](/vi/plugin). |
| Người được sử dụng | Giống với quyền "sử dụng" plugin của nhóm vai trò. Khi muốn đổi, bạn đổi ở màn hình [Nhóm vai trò](/vi/role_group). |
| Menu | Có hiện trên menu hay không. Chỉ riêng mục này được quyết định ở màn hình này. |

※Với plugin thuộc loại "ai cũng dùng được" và plugin đã đặt "tất cả người dùng đều có thể sử dụng" trong thiết lập plugin, điều đó sẽ được hiện ra.  
※Khi trong plugin có tính năng do plugin đăng ký (ví dụ: Web mail), mỗi tính năng hiện thành một dòng bên dưới plugin. Tính năng trong plugin lúc đầu cũng là "không sử dụng". Người dùng được là những người được chọn ở đây, trong số những người dùng được plugin.

<!-- Ảnh màn hình: dòng plugin và các dòng tính năng trong plugin (img/feature/feature_plugin.png). Chụp sau khi #1861 được merge -->

## Plugin chính thức miễn phí (đi kèm Exment)
Exment có kèm sẵn các plugin chính thức miễn phí (quản lý dự án, Bộ phận hỗ trợ, Groupware). Bạn cài từ mục "Plugin chính thức miễn phí (đi kèm Exment)" của "Quản lý tính năng". Chi tiết vui lòng xem [Plugin chính thức](/vi/plugin_official).

- Cho đến khi bấm "Sử dụng (cài đặt)", plugin không được cài đặt và cũng không được nạp (bảng cũng không được tạo).
- Khi bấm, hệ thống kiểm tra rồi cài đặt và bật plugin. Tính năng chính của plugin đó cũng thành "Sử dụng". Sau đó plugin cũng nằm ở mục "Plugin" phía trên, và bạn quyết định được người được sử dụng và menu.
- Khi có phiên bản mới, sẽ hiện "Có phiên bản mới ...". Hệ thống không tự cài. Bạn cập nhật bằng "Cập nhật lên phiên bản này" (thiết lập, menu và quyền được giữ lại).
- Phiên bản trước khi cập nhật vẫn còn, và bạn quay lại được bằng "Quay lại phiên bản trước (...)".
- Cập nhật Exment không tự chuyển các plugin đang dùng. Xem [Cập nhật và plugin chính thức đi kèm](/vi/update?id=cập-nhật-và-plugin-chính-thức-đi-kèm).
- Plugin đã cài bằng tay từ trước vẫn dùng được như cũ (không cài lại). Chỉ khi bản kèm sẵn mới hơn thì mới có thông báo. Khi đã thay bằng phiên bản kèm sẵn thì không quay lại phiên bản cài bằng tay được.
- Plugin kèm sẵn được cài sau khi kiểm tra chữ ký của Exceed One. Plugin có chữ ký không khớp sẽ không hiện ra.
- Ở trang mà đơn vị vận hành đổi phiên bản (SaaS, v.v.), sẽ hiện "Việc thay đổi phiên bản do đơn vị cung cấp trang này thực hiện." và không có nút (`EXMENT_BUNDLED_PLUGINS_UPDATES=false` trong `.env`).

#### Thông báo bản sửa lỗi bảo mật
Khi phiên bản mới của plugin chính thức đã cài có bản sửa lỗi bảo mật, hệ thống báo cho quản trị viên hệ thống.

- Phía trên trang chủ của quản trị viên hệ thống hiện "Có bản cập nhật cho plugin chính thức (...)". Ở dòng của Quản lý tính năng cũng hiện dấu "Sửa lỗi bảo mật" và "Phiên bản này có bản sửa lỗi bảo mật. Vui lòng nhấn "Cập nhật lên phiên bản này"."
- Hệ thống gửi cùng tiêu đề và nội dung đó, chỉ 1 lần, bằng thông báo ở chuông, và bằng email ở trang gửi được email.
- Những người dùng khác không thấy gì. Việc cập nhật chỉ diễn ra khi quản trị viên hệ thống bấm "Cập nhật lên phiên bản này".
- Khi quay lại phiên bản không có bản sửa lỗi bảo mật, hệ thống hỏi lại một lần nữa.

#### Thông báo tính năng mới
Khi cập nhật Exment và có thêm tính năng mới chưa được quyết định, hệ thống báo chỉ 1 lần bằng thông báo trên trang chủ của quản trị viên hệ thống và bằng chuông ("Có tính năng mới (...). Ban đầu các tính năng này ở trạng thái tắt. ..."). Không gửi email. Ở trang mới cài đặt thì không hiện.

<!-- Ảnh màn hình: mục plugin chính thức miễn phí (img/feature/feature_bundled.png). Chụp sau khi #1867 được merge -->

## Khi chuyển sang "không dùng"
- Tính năng không còn hiện trên menu (dòng menu không bị xóa, chỉ bị ẩn).
- Các trang và API của tính năng đó không dùng được, kể cả khi mở trực tiếp bằng URL.
- Dữ liệu (workspace, tệp, màn hình, v.v.) không bị xóa. Chuyển lại sang "Sử dụng" thì mọi thứ trở lại như cũ.
- Khi bạn lưu sau khi chuyển một tính năng đang có người dùng sang "không sử dụng", hoặc sau khi giảm số người được sử dụng, hệ thống hỏi "Một số người dùng sẽ không thể sử dụng các mục sau nữa. Bạn có muốn lưu không?".

## Thông báo khi không dùng được
Khi mở URL của tính năng không dùng được, thông báo sau sẽ hiện ra.

| Thông báo | Khi nào hiện |
| --- | --- |
| Tính năng này không được sử dụng trên trang này. | Khi tính năng đó là "không sử dụng" (hoặc khi bị chặn bằng thiết lập của máy chủ). Với quản trị viên hệ thống, còn có liên kết đến "Quản lý tính năng". |
| Bạn không có quyền sử dụng tính năng này. Vui lòng liên hệ quản trị viên. | Khi tính năng là "Sử dụng" nhưng người đang đăng nhập không nằm trong "Người được sử dụng". |

Ở cả hai, bạn về được trang chủ từ liên kết "Quay lại trang chủ". Khi gọi từ API, cùng thông báo đó được trả về dạng JSON (404 khi không sử dụng, 403 khi không có quyền).

<!-- Ảnh màn hình: màn hình "Tính năng này không được sử dụng trên trang này." (img/feature/feature_not_used.png). Chụp sau khi #1861 được merge -->

## Với trang đã cập nhật
Dù cập nhật Exment, những gì đang dùng vẫn dùng được như cũ.

- Tính năng đã dùng từ trước khi cập nhật sẽ thành "Sử dụng". Vẫn thấy như trước.
  - Chia sẻ tệp: trang có ít nhất 1 workspace
  - Studio: trang đã có người từng mở màn hình Studio hoặc ứng dụng điện thoại (kiểm tra bằng log thao tác)
- Tính năng chỉ có menu mà không được dùng sẽ thành "không sử dụng".
- Việc bật/tắt plugin và quyền của nhóm vai trò không thay đổi.
- Trong các tính năng trong plugin, những tính năng plugin đó có từ trước vẫn là "Sử dụng" ở các trang đã cài plugin từ trước.
- Ở trang mới cài đặt, tất cả bắt đầu từ "không sử dụng".
- Menu "Quản lý tính năng" được thêm vào dưới "Cài đặt quản trị".

## Khóa tính năng bằng thiết lập máy chủ
Khi ghi `EXMENT_FEATURES_LOCKED` vào `.env` của máy chủ, bạn cố định được tính năng đó ở "không sử dụng", dù quản trị viên hệ thống của trang chọn gì.  
Dùng cho các dịch vụ không cung cấp tính năng (SaaS, v.v.). Ghi các khóa, cách nhau bằng dấu phẩy.

~~~
EXMENT_FEATURES_LOCKED=file_server,studio
~~~

| Khóa | Tính năng |
| --- | --- |
| `file_server` | Chia sẻ tệp |
| `studio` | Studio (gồm cả ứng dụng điện thoại) |
| `sales` | Bán hàng (CRM / SFA) |
| `country_filter` | Giới hạn truy cập theo quốc gia |
| `menu_favorites` | Mục yêu thích của menu |

Tính năng đã cố định sẽ hiện "Không khả dụng trong môi trường này" trên màn hình này.

※Sau khi đổi `.env`, ở máy chủ có dùng cache của thiết lập, hãy chạy `php artisan config:clear` (hoặc `php artisan config:cache`).

## Thứ tự quyết định
Việc dùng được hay không được quyết định theo thứ tự từ trên xuống. Thiết lập ở dưới không mở rộng được hơn thiết lập ở trên.

1. **Thiết lập của máy chủ**: tính năng ghi trong `EXMENT_FEATURES_LOCKED` thì không dùng được.
2. **"Sử dụng" / "không sử dụng" của trang**: tính năng "không sử dụng" thì không ai dùng được.
3. **Người được sử dụng**: tất cả người dùng, hoặc người dùng thuộc nhóm vai trò đã chọn (quản trị viên hệ thống lúc nào cũng dùng được).
4. **Thiết lập bên trong tính năng**: với Studio là quyền của bảng, với chia sẻ tệp là quyền của workspace, v.v.

## Dành cho người viết plugin
Plugin đăng ký được tính năng bên trong nó và hiện 1 dòng trên màn hình này. Tính năng đã đăng ký lúc đầu là "không sử dụng".

~~~php
use Exceedone\Exment\Services\Features;

// Đăng ký trong constructor của lớp plugin, v.v. Khóa bắt đầu bằng uri của plugin
Features::register('exment_groupware.mail', [
    'label' => 'Web mail',
    'endpoints' => ['plugins/exment_groupware/mail'],
]);

// Kiểm tra bên trong trang của plugin
if (!Features::allowed('exment_groupware.mail')) {
    return Features::deny('exment_groupware.mail');
}
~~~

- Các trang ghi trong `endpoints` sẽ hiện thông báo ở trên khi không dùng được.
- Khi đặt `existing => true`, ở các trang đã cài plugin đó từ trước, tính năng vẫn là "Sử dụng" (dùng khi đăng ký sau một tính năng đã có từ trước).
- Khi ghi khóa của tính năng khác vào `requires`, tính năng sẽ không dùng được khi tính năng kia là "không sử dụng".

## Mục liên quan
- [Thiết lập hệ thống](/vi/system_setting)
- [Plugin](/vi/plugin)
- [Nhóm vai trò / Thiết lập quyền](/vi/role_group)
- [Menu](/vi/menu)
