# Quản lý dự án (plugin chính thức)

"Quản lý dự án" là **plugin chính thức** của Exment do Kajitori phát triển, kiểm thử và hỗ trợ.  
Plugin quản lý dự án và ticket (vấn đề) trên các bảng của Exment. Miễn phí.  
Trang này dành cho quản trị viên hệ thống cài đặt và thiết lập Quản lý dự án, và cho người thực hiện dự án. Nếu mới dùng lần đầu, hãy đọc theo thứ tự [Cài đặt](/vi/plugin_pm) → [Bắt đầu sử dụng](/vi/plugin_pm) → [Cách sử dụng](/vi/plugin_pm).

- Mã nguồn và tài liệu: [exceedone/exment-plugins (project-management)](https://github.com/exceedone/exment-plugins/tree/main/project-management)
- Giấy phép: GPL-3.0 (giống Exment)
- Trang giới thiệu: [Quản lý dự án (exment.net)](https://exment.net/project-management/)
- Tên trong danh sách plugin: Exment Plugin PM（プロジェクト管理）. Tên tệp zip và tên nội bộ là `ExmentPM` (`PmPortal` đến 1.2.0, `ExmentPluginPM` ở 1.3.0).

![Dashboard của Quản lý dự án](../img/plugin_pm/pm_dashboard.png)

## Chức năng

| Chức năng | Nội dung |
| --- | --- |
| Dự án | Mỗi dự án gom vấn đề, bảng Kanban, biểu đồ Gantt, wiki và tệp. Thành viên có 3 loại: quản trị, thành viên và người xem (dùng nhóm vai trò của Exment). |
| Vấn đề | Danh sách (lọc, lọc nhanh), hiển thị dạng cây cha/con, sửa trực tiếp trên danh sách, cập nhật hàng loạt, tệp đính kèm. Nội dung viết được bằng Markdown và dán được ảnh. Sau khi lưu, danh sách và chi tiết được vẽ lại ngay tại chỗ, không tải lại cả trang (từ 1.6.5). Vấn đề cha và con có thể lồng đến 5 cấp (từ 1.7.18 / cần Exment 7.2.6). |
| Vai trò trên vấn đề | Ngoài người phụ trách, có thể gắn người phụ trách phụ, người quản lý, người review, và độ khó (dễ, bình thường, khó). Chi tiết vấn đề cũng hiện người tạo. Người phụ trách phụ, người quản lý và người review cũng nhận thông báo cập nhật như người phụ trách (từ 1.6.0). |
| Mốc | Quản lý vấn đề theo từng mốc, và biểu đồ burndown. |
| Bảng Kanban và biểu đồ Gantt | Hiển thị vấn đề trên bảng theo trạng thái, hoặc trên biểu đồ Gantt. |
| Wiki và tệp | Chia sẻ tài liệu của dự án bằng wiki và tệp. Tab "Tệp" có thể dùng không gian làm việc của máy chủ tệp Exment (từ 1.7.18 / cần Exment 7.2.6). |
| Word, Excel và PowerPoint | Bằng "Xem" trên tệp của vấn đề, bình luận, wiki và dự án, có thể mở tệp ngay trên màn hình mà không cần tải về. Người có quyền sửa có thể sửa và lưu tại đó (từ 1.7.0 / 1.7.1; cần [Groupware](https://github.com/exceedone/exment-plugins/tree/main/groupware) 0.4.0 trở lên và trình duyệt dùng được WebGPU). Nếu không có, tệp được tải về như trước. |
| Bình luận | Viết bình luận trên vấn đề. Có thể chỉ định người muốn báo (mention) hoặc nhờ xác nhận (review). |
| Đã đọc / chưa đọc | Biết ai đã đọc vấn đề. Vấn đề bạn chưa xem được tô màu trong danh sách. |
| Thông báo | Thông báo bằng chuông trên màn hình, và email khi tạo vấn đề, bình luận, hoặc bằng nút "Thông báo qua email" (email được gửi bằng cài đặt email của Exment). Mỗi người cũng có thể nhận thông báo qua email, Teams hoặc cả hai (từ 1.7.18 / cần Exment 7.2.6). |
| Cài đặt | Từ ⚙ Cài đặt: cài đặt cổng và cập nhật cấu trúc dữ liệu. Quản trị viên hệ thống dùng được "Di chuyển dữ liệu": xuất dự án kèm bình luận, lịch sử thay đổi và tệp đính kèm ra ZIP rồi nhập vào Exment khác (kiểm tra trước, rồi mới ghi). Vấn đề đã nhập cũng hiện khóa vấn đề, URL và người tạo ở nơi gốc, cùng các thuộc tính tùy chỉnh (từ 1.5.0). |

## Phù hợp với công ty và nhóm nào
- Nhóm chia nhau xử lý vấn đề (ticket), như phát triển hệ thống nội bộ, làm web, dự án triển khai.
- Công ty muốn gom bảng vấn đề từ Backlog, Redmine, Excel về Exment (từ Backlog thì nhập được).
- Công ty muốn xem và tổng hợp dữ liệu vấn đề ở cùng chỗ với các bảng Exment khác (khách hàng, cơ hội, tài sản, v.v.).

## Luồng công việc
```
Quản trị viên hệ thống: cài từ Quản lý tính năng → thiết lập ban đầu → đưa người dùng vào nhóm vai trò
Quản trị dự án: tạo dự án → thêm thành viên → chỉnh trạng thái, loại vấn đề, mốc
Thành viên: tạo vấn đề → nhận phụ trách và tiến hành trên bảng Kanban → bình luận, nhờ xác nhận → đóng
Mọi người: nhận thông báo qua chuông, email → xem tiến độ bằng biểu đồ Gantt, burndown
```

## Yêu cầu
- Exment 7.0 trở lên (PHP 8.2 trở lên)
- Để dùng chức năng thông báo qua email, cần cài đặt gửi email của Exment ([Cài đặt gửi email](/vi/mailsend_setting)). Nếu chỉ dùng thông báo chuông thì không cần cài đặt.
- Màn hình hiện theo ngôn ngữ của người dùng Exment (tiếng Nhật, tiếng Anh, tiếng Đức, tiếng Tây Ban Nha, tiếng Hàn, tiếng Việt, tiếng Trung giản thể).
- Script và style của màn hình là các tệp trong `public/exment-pm/`, trình duyệt giữ chúng một năm (plugin ghi `.htaccess` và `web.config` vào đó). Apache cần mod_headers hoặc mod_expires (Ubuntu: `sudo a2enmod headers && sudo systemctl reload apache2`). Với nginx, hãy thêm `location /exment-pm/ { expires 1y; }` vào cấu hình.

## Cài đặt
※Từ Exment v7.2.1, Quản lý dự án đi kèm Exment. Không cần tải xuống hay tải lên: bấm "Sử dụng (cài đặt)" ở "Plugin chính thức miễn phí" của "Cài đặt quản trị" → "Quản lý tính năng". Sau đó chuyển sang "[3. Thiết lập ban đầu](/vi/plugin_pm)". Ngay sau khi cài từ Quản lý tính năng, menu bên trái chưa có "Quản lý dự án" (sẽ hiện sau khi thiết lập ban đầu). Chi tiết vui lòng xem [Plugin chính thức](/vi/plugin_official).


### 1. Tải xuống
Tải tệp zip mới nhất từ [Releases](https://github.com/exceedone/exment-plugins/releases) trên GitHub. Không giải nén.

- Bản mới nhất là `ExmentPM-(phiên bản).zip` trong "ExmentPM-v(phiên bản)" ở [Releases](https://github.com/exceedone/exment-plugins/releases).

※Không dùng nút xanh "Code → Download ZIP". Đó là zip của toàn bộ repository, Exment không đọc được.

※Trên Exment SaaS (`*.exments.com`) không cần tải xuống. Vui lòng xem [Trên Exment SaaS](/vi/plugin_pm).

### 2. Tải lên
- Đăng nhập Exment bằng quản trị viên hệ thống.
- Mở "Cài đặt quản trị" → "Plugin", chọn tệp zip đã tải ở "Tải lên plugin" và bấm "Tải lên". Chi tiết vui lòng xem [Plugin](/vi/plugin).

![Tải lên plugin](../img/plugin_pm/pm_upload.png)

- Khi "ExmentPM" hiện trong danh sách bên dưới là đã tải lên xong. Lúc này chưa có bảng hay menu nào.

### 3. Thiết lập ban đầu
- Bằng quản trị viên hệ thống, mở `/plugins/exment_pm` (với site có "/admin" trong URL là `/admin/plugins/exment_pm`).
- Màn hình "Thiết lập ban đầu" mở ra. Kiểm tra danh sách bảng sẽ tạo và bấm "Tạo bảng".

![Thiết lập ban đầu](../img/plugin_pm/pm_setup.png)

- Nếu đã có bảng trùng tên, bảng đó hiện màu đỏ. Nhập "Tiền tố tên bảng" (ví dụ: `pm2_`) để tạo bảng với tên khác. Tên hiển thị trên màn hình không đổi.
- Khi xong, dashboard của Quản lý dự án mở ra. Menu bên trái có thêm 1 mục "Quản lý dự án" (từ 1.4.1). Thường mở từ đó.
- Thiết lập ban đầu cũng tạo:
    - Nhóm vai trò: Nhóm quản trị viên dự án, Nhóm thành viên dự án, Nhóm người xem dự án
    - Thông báo: Thông báo tạo/cập nhật vấn đề (chuông)
    - Độ ưu tiên (Khẩn cấp, Cao, Bình thường, Thấp) và lý do hoàn thành (Đã sửa, Không sửa, Không hợp lệ, Trùng lặp, Không thể tái hiện, Tạm hoãn)

※Chỉ quản trị viên hệ thống mới chạy được thiết lập ban đầu.  
※Không tạo dự án hay vấn đề mẫu.

## Bắt đầu sử dụng

Khi dùng lần đầu, hãy thiết lập theo thứ tự sau.

1. Đưa người dùng vào nhóm vai trò
2. Tạo dự án
3. Thêm thành viên vào dự án
4. Sửa trạng thái, loại vấn đề, v.v. cho hợp với dự án (dùng nguyên cũng được)
5. Kiểm tra thông báo

### 1. Đưa người dùng vào nhóm vai trò
Người dùng Quản lý dự án phải thuộc một trong các nhóm vai trò. Người không thuộc nhóm nào sẽ không thấy "Quản lý dự án" trên menu, và khi mở sẽ hiện "Bạn không có quyền." (quản trị viên hệ thống dùng được mà không cần thêm vào nhóm).

Ở "Cài đặt quản trị" → "Nhóm vai trò", thêm người dùng hoặc tổ chức vào các nhóm sau mà thiết lập ban đầu đã tạo. Chi tiết vui lòng xem [Nhóm vai trò](/vi/role_group).

| Nhóm vai trò | Tên (chữ và số) | Quyền |
| --- | --- | --- |
| Nhóm quản trị viên dự án | `pm_admin_group` | Xem và sửa mọi dự án và vấn đề. Sửa được cả danh sách trạng thái, loại vấn đề, độ ưu tiên, v.v. |
| Nhóm thành viên dự án | `pm_member_group` | Thêm và sửa vấn đề trong các dự án mình tham gia. |
| Nhóm người xem dự án | `pm_viewer_group` | Chỉ xem các dự án mình tham gia. |

![Nhóm vai trò](../img/plugin_pm/pm_role_group.png)

※Chỉ thêm vào nhóm vai trò thì chưa thấy dự án nào. Hãy làm cả "3. Thêm thành viên vào dự án".

### 2. Tạo dự án
- Trên dashboard của Quản lý dự án, bấm "＋Thêm dự án" (cũng có trong menu "Dự án" ở phía trên màn hình).
- Nhập "Tên dự án" và "Khóa dự án", rồi bấm "Tạo".
    - Khóa dự án đứng trước số vấn đề (ví dụ: `WEB` thì thành `WEB-1`). Bắt đầu bằng chữ hoa, chỉ gồm chữ hoa, chữ số và `_`, tối đa 32 ký tự.
    - Chọn "Dự án cha" thì có thể xếp dự án thành cấp bậc.

![Thêm dự án](../img/plugin_pm/pm_project_add.png)

- Khi tạo xong, tab "Cài đặt dự án" của dự án đó mở ra. Người tạo trở thành quản lý dự án (người chịu trách nhiệm).

※Người tạo được dự án là người thêm được dữ liệu vào bảng dự án (quản trị viên hệ thống, Nhóm quản trị viên dự án, v.v.).

### 3. Thêm thành viên vào dự án
Ở tab "Cài đặt dự án" → "Người tham gia" của dự án, chọn người tham gia rồi bấm "Lưu".

| Mục | Nội dung |
| --- | --- |
| Quản lý dự án | Người chịu trách nhiệm dự án. Thêm và sửa vấn đề, và đổi cài đặt dự án. |
| Thành viên (chỉnh sửa) | Thêm và sửa vấn đề. |
| Thành viên xem (chỉ xem) | Chỉ xem. |
| Tổ chức thành viên (chỉnh sửa), Tổ chức người xem (xem) | Thêm tổ chức (nhóm) thì mọi người trong tổ chức tham gia với cùng quyền. |

![Người tham gia](../img/plugin_pm/pm_members.png)

- Người bị bỏ khỏi danh sách sẽ không mở được dự án đó (kể cả vấn đề và wiki) kể từ lúc lưu.
- Quản trị viên hệ thống và người trong Nhóm quản trị viên dự án mở được mọi dự án, kể cả khi không có trong danh sách này.
- Người đổi được cài đặt dự án là quản lý dự án và người trong Nhóm quản trị viên dự án (và quản trị viên hệ thống).

### 4. Danh sách trạng thái, loại vấn đề, v.v. (dữ liệu chủ)
Các danh sách để chọn trong vấn đề dùng được ngay. Có thể đổi tên, màu và thứ tự cho hợp với dự án.

| Danh sách | Đơn vị | Chỗ sửa | Giá trị ban đầu |
| --- | --- | --- | --- |
| Trạng thái | Theo dự án | "Cài đặt dự án" → "Trạng thái" | Chưa xử lý, Đang xử lý, Đang xem xét, Đã giải quyết, Đã đóng |
| Loại vấn đề | Theo dự án | "Cài đặt dự án" → "Loại vấn đề" | Công việc, Lỗi, Yêu cầu, Cải tiến, Khác |
| Danh mục | Theo dự án | "Cài đặt dự án" → "Danh mục" | (không có) |
| Mốc | Theo dự án | "Cài đặt dự án" → "Mốc" | (không có) |
| Độ ưu tiên | Chung cho mọi dự án | ⚙ Cài đặt Quản lý dự án → "Tùy chọn vấn đề" | Khẩn cấp, Cao, Bình thường, Thấp |
| Lý do hoàn thành | Chung cho mọi dự án | ⚙ Cài đặt Quản lý dự án → "Tùy chọn vấn đề" | Đã sửa, Không sửa, Không hợp lệ, Trùng lặp, Không thể tái hiện, Tạm hoãn |

- Đánh dấu "Tính là đã đóng" ở một trạng thái thì vấn đề ở trạng thái đó được tính là "đã đóng" trong burndown và khi xét quá hạn.
- Dòng đang được dùng thì không xóa được.

![Danh sách trạng thái](../img/plugin_pm/pm_status.png)

**⚙ Cài đặt Quản lý dự án** mở từ "⚙ Cài đặt" ở góc trên bên phải màn hình Quản lý dự án. Đây là màn hình cài đặt chung cho mọi dự án, chỉ quản trị viên hệ thống mở được (người khác không thấy "⚙ Cài đặt").

![Cài đặt Quản lý dự án](../img/plugin_pm/pm_settings.png)

### 5. Thông báo
Có 2 loại thông báo: chuông ở góc trên bên phải màn hình, và email.

**Chuông (tự đến, không cần làm gì)**
- Khi vấn đề được tạo, cập nhật hoặc có bình luận, thông báo đến người phụ trách, người trong "Người được báo" và người tạo vấn đề. Người thực hiện thay đổi thì không nhận.
- Thông báo cũng đến người được chọn ở "Người dùng cần thông báo" khi viết bình luận, và người đang "Theo dõi" vấn đề.
- Viết `@` và tên thành viên trong bình luận thì người đó nhận thông báo (mention).
- Đánh dấu "Yêu cầu xem xét" thì người được chọn nhận thông báo "【Yêu cầu xem xét】". Khi người đó bấm "Đã xem xét", người viết bình luận nhận thông báo.
- Người không có quyền xem vấn đề thì không nhận.

![Bình luận và người dùng cần thông báo](../img/plugin_pm/pm_comment.png)

![Thông báo chuông](../img/plugin_pm/pm_bell.png)

**Email (chọn khi gửi)**  
Email không tự gửi. Gửi bằng một trong các cách sau.
- Đánh dấu "Thông báo thêm qua email" khi tạo vấn đề hoặc bình luận. Người nhận chuông cũng nhận cùng nội dung qua email.
- Trên màn hình vấn đề, chọn "…Thêm" → "Thông báo qua email", chọn người nhận rồi bấm "Gửi". Chỉ gửi đến người có quyền xem vấn đề. Kèm một phần nội dung và liên kết đến vấn đề.

![Thông báo qua email](../img/plugin_pm/pm_mail.png)

- Email được gửi bằng cài đặt gửi email của Exment. Hãy hoàn tất [Cài đặt gửi email](/vi/mailsend_setting) trước.
- Người dùng không có địa chỉ email thì không nhận email.
- Thông báo chuông "Thông báo tạo/cập nhật vấn đề" xem được ở màn hình [cài đặt thông báo](/vi/notify) của Exment.

### 6. Liên kết AI và Git (chỉ khi dùng)
Cả hai ban đầu đều tắt. Không dùng thì Quản lý dự án vẫn hoạt động bình thường.

**AI tự động điền**  
Màn hình vấn đề có nút "Tự động điền bằng AI". Bấm thì AI điền "Loại vấn đề", "Danh mục" và "Độ ưu tiên" đang trống. Người dùng kiểm tra và sửa được trước khi lưu.
- AI dùng TypeSafe (dịch vụ bên ngoài). Tiêu đề và chi tiết của vấn đề được gửi đến máy chủ của TypeSafe. Địa chỉ email và số điện thoại được che trước khi gửi.
- Quản trị viên hệ thống nhập khóa API vào "AI tự động điền (TypeSafe)" trong màn hình cài đặt của "Cài đặt quản trị" → "Plugin" → "Exment Plugin PM" (nếu có biến môi trường máy chủ `TYPESAFE_KEY` thì dùng biến đó).
- Ở "Cài đặt dự án" → "AI tự động điền", đánh dấu "Sử dụng AI tự động điền" rồi lưu. Có thể kiểm tra kết nối bằng "Kiểm tra kết nối".
- Bật "Tự động điền cả người phụ trách" thì người phụ trách đang trống cũng được điền. Người phụ trách được chọn theo quy tắc, không phải AI (người phụ trách mặc định của danh mục; nếu không có thì thành viên có ít vấn đề chưa đóng nhất).

![AI tự động điền (cài đặt dự án)](../img/plugin_pm/pm_ai.png)

![AI tự động điền (cài đặt plugin)](../img/plugin_pm/pm_ai_plugin.png)

**Kho Git**  
Mỗi dự án có thể yêu cầu tạo một kho Git (Gitea, Forgejo) để dùng.
- Quản trị viên máy chủ đặt nơi kết nối của máy chủ Git bằng biến môi trường của máy chủ (`PMPORTAL_GIT_PROVIDER`, `PMPORTAL_GIT_API_URL`, `PMPORTAL_GIT_API_TOKEN`, v.v.). Không đặt được trên màn hình.
- Ở "Cài đặt dự án" → "Kho Git", bấm "Bật Git"; quản lý dự án nhập "Tên kho" rồi bấm "Yêu cầu tạo kho". Nếu chưa đặt máy chủ Git, yêu cầu sẽ ở trạng thái "Đang chờ".
- Khi kho đã được tạo, mỗi người bấm "Cấp mật khẩu clone HTTP" để nhận mật khẩu. Mật khẩu chỉ hiện 1 lần.

![Kho Git](../img/plugin_pm/pm_git.png)

## Cách sử dụng
Phần này viết theo màn hình của 1.7.18. Khi mở dự án, có các tab "Trang chủ", "Bảng Kanban", "Vấn đề", "Biểu đồ Gantt", "Burndown", "Wiki", "Tệp", "Cài đặt dự án". Wiki, tệp, biểu đồ (biểu đồ Gantt và burndown) và vấn đề cha/con có thể tắt ở "Cài đặt dự án" → "利用する機能" (chức năng sử dụng). Tắt thì chỉ ẩn tab, dữ liệu không bị xóa.

### Vấn đề
**Danh sách (tab "Vấn đề")**
- Hàng trên cùng lọc theo trạng thái ("Tất cả", "Chưa đóng" và các trạng thái của dự án, kèm số lượng).
- Lọc nhanh bên dưới thu hẹp thành quá hạn, hôm nay, ngày mai, do tôi tạo, đang theo dõi, chưa đọc, chờ xem xét.
- Cũng lọc được theo từ khóa, người phụ trách, loại vấn đề, mốc, danh mục, đã đọc / chưa đọc, độ ưu tiên, vấn đề của tôi. Bằng "Lưu bộ lọc", lần sau mở với cùng điều kiện. Cũng có thể đặt tên và giữ lại trong "Bộ lọc đã lưu".
- "CSV" tải về tất cả vấn đề đã lọc.
- Chọn các dòng thì có thể đổi cùng lúc ("Cập nhật hàng loạt"). Cũng có thể sửa ngay tại chỗ trong danh sách.
- Vấn đề đã đóng hơn 30 ngày được ẩn khỏi danh sách (lưu trữ). Bấm "Hiển thị" để hiện.

**Tạo vấn đề**
- Tạo từ "Thêm vấn đề" ở phía trên. Số vấn đề gồm khóa dự án và số (ví dụ: `WEB-1`).

**Nội dung, bình luận, tệp đính kèm**
- Nội dung và bình luận viết theo "Quy tắc định dạng" của dự án (Markdown hoặc cú pháp Backlog; ban đầu là Markdown). Có các nút cho tiêu đề, chữ đậm, danh sách, danh sách kiểm, bảng, liên kết, v.v., và "Xem trước".
- Dán ảnh bằng `Ctrl+V` thì ảnh được đính kèm luôn. Tệp thì kéo thả hoặc dùng "Đính kèm tệp".
- Viết bình luận từ "Thêm bình luận" ở cuối màn hình vấn đề. Cùng với bình luận, có thể đổi "Trạng thái" ở bên dưới ô bình luận. Mở "Thay đổi cả các mục khác" để đổi các mục khác. Đăng bằng `Ctrl+Enter`.
- Có thể chọn và chèn thành viên bằng `@`, vấn đề bằng `#`, tệp đính kèm bằng `~`.
- "Bình luận và lịch sử thay đổi" có thể chuyển sang "Chỉ bình luận".

**Đã đọc / chưa đọc**
- Vấn đề chưa đọc hiện là chưa đọc (chữ đậm) trong danh sách. Mở vấn đề thì thành đã đọc. Bấm chuột phải vào dòng để tự đánh dấu đã đọc / chưa đọc. Trên màn hình vấn đề, biết được ai đã đọc.
- Từ 1.7.18: vấn đề mở từ danh sách vẫn là đã đọc khi quay lại danh sách. Dấu do mình đặt (đã mở, đánh dấu tay) được giữ 1 phút dù danh sách được cập nhật. Sau đó theo trả lời của máy chủ.

### Vấn đề cha và vấn đề con
- Trong chỉnh sửa vấn đề, bấm "Đặt vấn đề cha", tìm theo khóa hoặc tiêu đề rồi chọn. Cũng tạo được từ "Thêm vấn đề con" trên màn hình vấn đề.
- Màn hình của vấn đề cha có mục "Vấn đề con", cho biết bao nhiêu vấn đề đã đóng. "Cây" trong danh sách cũng xếp theo cha/con.
- Chỉ vấn đề trong cùng dự án mới làm cha được.
- Vấn đề cha và con có thể lồng đến **5 cấp** (vấn đề, con của nó, con của con đó…) (từ 1.7.18 / cần Exment 7.2.6). Trước đây chỉ có 1 cấp.
- Số cấp có thể đổi trong cài đặt plugin: "Vấn đề" → "Số cấp của vấn đề", từ 2 đến 10. Giá trị ban đầu là 5.
- Chỉ không đặt làm cha được trong 2 trường hợp: khi cha/con tạo thành vòng (đặt dưới con của chính mình), và khi vấn đề đó (hoặc vấn đề sâu nhất bên dưới nó) vượt quá số cấp. Thông báo cho biết là trường hợp nào. Màn hình chọn vấn đề cha chỉ hiện các vấn đề có thể làm cha.
- Vấn đề có vấn đề con cũng có thể chuyển xuống dưới một vấn đề khác trong cùng dự án. Các vấn đề con cũng được chuyển theo (chỉ khi vẫn nằm trong số cấp). Chuyển sang dự án khác thì vẫn không được như trước.
- Dù giảm số cấp, vấn đề đã sâu vẫn giữ nguyên. Chỉ kiểm tra khi gắn cha mới.
- "Cây" trong danh sách hiện tất cả các cấp (thụt lề, mở / đóng). Vấn đề có vấn đề con hiện "Tiến độ của con" N% bên cạnh tỷ lệ tiến độ của chính nó. Đây là trung bình tỷ lệ tiến độ của các vấn đề không có con bên dưới (đã đóng là 100%). Chỉ hiển thị, không lưu.
- Biểu đồ Gantt, với Exment 7.2.6, cũng thụt lề các cấp sâu. Bảng Kanban không đổi (thẻ hiện vấn đề cha).
- Vấn đề có vấn đề con thì không xóa được, cũng không chuyển sang dự án khác được. Hãy bỏ cha của các vấn đề con trước.
- Khi tắt "Vấn đề cha và con" của dự án thì không gắn cha được.

### Bảng Kanban, biểu đồ Gantt, mốc, burndown
- **Bảng Kanban**: xếp vấn đề vào các cột theo trạng thái. Kéo thẻ thì trạng thái thay đổi. Các cột được tạo từ danh sách trạng thái của dự án. Dùng [view Kanban](/vi/view_kanban) của Exment.
- **Biểu đồ Gantt**: hiện thanh từ ngày bắt đầu đến hạn. Màu là trạng thái, tiến độ là tỷ lệ tiến độ, gom theo mốc. Dùng [view biểu đồ Gantt](/vi/view_gantt) của Exment.
- Bảng Kanban và biểu đồ Gantt dùng các view của vấn đề tạo khi thiết lập ban đầu ("Kanban (theo trạng thái)", "Biểu đồ Gantt"). Nếu xóa view, tab sẽ hiện hướng dẫn cách tạo.
- **Mốc**: tạo ở "Cài đặt dự án" → "Mốc" và gắn vào vấn đề. "Trang chủ" hiện số ngày còn lại theo từng mốc.
- **Burndown**: chọn mốc thì hiện số vấn đề còn lại bằng đường kế hoạch, đường thực tế và dự đoán. Cũng cho biết với tốc độ hiện tại có kịp hạn không. Nếu mốc không có vấn đề nào thì không hiện. Được tính là đã đóng là các trạng thái "Tính là đã đóng".

### Thông báo
- Quy tắc của chuông và email vui lòng xem "5. Thông báo" ở trên. Chuông tự đến, còn email gửi bằng "Thông báo thêm qua email" hoặc "Thông báo qua email".
- **Cả email và Teams (theo từng người)** (từ 1.7.18; Teams cần Exment 7.2.6): ở "Thông báo" trên thanh phía trên của cổng, mỗi người tự chọn nhận thông báo vấn đề (vấn đề mới, thay đổi, bình luận) qua email, Teams hay cả hai, ngoài chuông. Người chưa chọn thì theo cài đặt plugin "Cách nhận mặc định" (ban đầu chỉ có chuông).
- Email và Teams có cùng dạng. Tiêu đề có khóa vấn đề (chữ đậm) (Vấn đề đã được cập nhật (KEY)), liên kết đến vấn đề, tiêu đề vấn đề, và danh sách có đánh số những gì đã thay đổi. Email là HTML (kèm văn bản) hoặc văn bản, theo cài đặt email của Exment. "Thông báo thêm qua email" vẫn như trước, gửi email cho tất cả người nhận chuông. Dạng cũng giống.
- Teams cần Exment 7.2.6 trở đi. Bật "Thông báo Teams (chat cá nhân)" trong [Quản lý tính năng](/vi/feature), và nhập địa chỉ workflow của Teams vào cài đặt hệ thống (vui lòng xem "[Thông báo đến chat cá nhân của Teams](/vi/notify_teams)"). Với Exment cũ chỉ có email.

### Tệp và wiki
- **Tệp**: xem tệp đính kèm của vấn đề, wiki và dự án trong 1 danh sách (tên, người cập nhật, ngày cập nhật, vị trí). Tệp kéo thả vào đây được lưu thành tệp đính kèm của dự án.
- **Không gian làm việc của máy chủ tệp** (từ 1.7.18 / cần Exment 7.2.6): ở tab "Tệp", có thể dùng không gian làm việc của dự án thay cho danh sách tệp đính kèm. Đây là [máy chủ tệp](/vi/file_server) của Exment (thư mục, tải lên, liên kết chia sẻ, phiên bản, tìm kiếm, sao chép liên kết, mở trong Office). Không dùng cho đến khi quản trị viên hệ thống bật "Tệp của quản lý dự án (máy chủ tệp)" trong [Quản lý tính năng](/vi/feature). Điều kiện là máy chủ tệp dùng được.
- Quản trị dự án, ở "Cài đặt dự án" → "Máy chủ tệp", tạo không gian làm việc hoặc chọn một cái mình đang quản lý. Mỗi dự án 1 cái. Với site chỉ quản trị viên hệ thống mới tạo được không gian làm việc, quản trị viên hệ thống tạo và cấp quyền quản lý cho quản trị dự án, rồi quản trị dự án chọn.
- Quyền ở cấp trên cùng được đặt theo dự án: quản trị là quản lý, thành viên và tổ chức thành viên là chỉnh sửa, người xem và tổ chức người xem là xem. Mỗi khi người trong dự án thay đổi, quyền được gán lại. Cũng có thể gán lại bằng nút "Đặt lại quyền theo dự án". Quyền đã gán riêng cho thư mục trong máy chủ tệp được giữ nguyên.
- Tab hiện nguyên màn hình của máy chủ tệp. "Mở trong máy chủ tệp" để mở rộng. Tệp đính kèm của vấn đề, wiki và dự án vẫn hiện bên dưới như trước, không bị chuyển đi. Dù bỏ liên kết, không gian làm việc và tệp không bị xóa.
- Word, Excel, PowerPoint mở được bằng "Xem" nếu đã cài [Groupware](https://github.com/exceedone/exment-plugins/tree/main/groupware) (xem bảng "Chức năng").
- **Wiki**: tạo trang của dự án bằng "Thêm". Trang có trang cha được xếp dạng cây dưới trang cha trong danh sách bên trái. Có "Chỉnh sửa", "Lịch sử", "Tệp đính kèm", và gắn được thẻ.

### Nhập từ Backlog (ExmentPMBacklog)
Bằng plugin riêng "Exment Plugin PM Backlog 連携" (`ExmentPMBacklog`), vấn đề, bình luận, tệp đính kèm, wiki, tệp chia sẻ và pull request của dự án Backlog được nhập vào dự án của Quản lý dự án theo khoảng thời gian cố định. Backlog là bản gốc, và dữ liệu chỉ đi một chiều từ Backlog sang Exment. Về cài đặt, hướng đồng bộ, khoảng thời gian, cách xử lý khi bị xóa và cách dừng, vui lòng xem [Nhập từ Backlog](/vi/plugin_pm_backlog).

## Cập nhật
- Tải tệp zip của phiên bản mới, rồi tải lên theo cùng các bước như khi cài đặt. Plugin được thay thế, dữ liệu vẫn giữ nguyên.
- Bằng quản trị viên hệ thống, mở "⚙ Cài đặt" của Quản lý dự án và xem "Cập nhật cấu trúc dữ liệu". Khi cần cập nhật, chỉ quản trị viên thấy "Có bản cập nhật cấu trúc dữ liệu" ở phía trên màn hình (từ 1.6.4). Bấm vào thì màn hình cài đặt mở ra.
    - Nếu là "Cấu trúc đã được cập nhật mới nhất." thì không cần làm gì.
    - Nếu hiện "Cần cập nhật cấu trúc dữ liệu.", hãy sao lưu cơ sở dữ liệu rồi bấm "Chạy cập nhật". Cập nhật này không hoàn tác được.

![Cập nhật cấu trúc dữ liệu](../img/plugin_pm/pm_upgrade.png)

- Với Exment v7.2.1 trở đi, khi cài từ "Quản lý tính năng", "Quản lý tính năng" sẽ báo khi có phiên bản mới. Cập nhật bằng "Cập nhật lên phiên bản này"; nếu không chạy tốt thì quay lại bằng "Quay lại phiên bản trước (...)" ([Danh sách plugin chính thức và gói](/vi/plugin_official)). Sau khi đã chạy cập nhật cấu trúc dữ liệu, cấu trúc không quay lại được.

※Với Exment SaaS, vui lòng xem cả [Trên Exment SaaS](/vi/plugin_pm).

### Khi lên 1.4.0 (nếu đang cài PmPortal hoặc ExmentPluginPM)
Ở 1.4.0, tên nội bộ đổi thành `ExmentPM`, và địa chỉ đổi thành `/plugins/exment_pm`. Với Exment đã cài PmPortal (đến 1.2.0) hoặc ExmentPluginPM (1.3.0), nếu tải lên tệp zip luôn thì sẽ dừng với thông báo "UUIDは存在しますが、プラグイン名が正しくありません" (UUID đã tồn tại nhưng tên plugin không đúng). Hãy làm các bước trong [README "ExmentPM への移行"](https://github.com/exceedone/exment-plugins/blob/main/project-management/README.md#moving-to-exmentpm-from-pmportal-or-exmentpluginpm--exmentpm-への移行) (chuyển sang ExmentPM) đúng 1 lần. Liên kết và bookmark đến địa chỉ cũ (`/plugins/pm_portal/...`) sẽ không mở được nữa.

※Với Exment SaaS, bên vận hành làm gộp nên người dùng không cần làm gì.

※Từ v1.2.0, chức năng di chuyển dữ liệu đã nằm trong plugin này. Nếu ở phiên bản trước đã cài riêng plugin di chuyển dữ liệu, sau khi cập nhật có thể xóa nó ở "Cài đặt quản trị" → "Plugin".

## Di chuyển từ Exment khác
Có thể chuyển dự án sang Exment khác, kèm vấn đề, wiki, bình luận, lịch sử thay đổi và tệp đính kèm.  
Dùng "Di chuyển dữ liệu" trong "⚙ Cài đặt Quản lý dự án" ở cả nơi nguồn và nơi đích. **Chỉ quản trị viên hệ thống** dùng được.

![Di chuyển dữ liệu](../img/plugin_pm/pm_migrate.png)

### Trước khi bắt đầu
- Cài plugin này và hoàn tất thiết lập ban đầu ở cả nơi nguồn và nơi đích. Nếu được, hãy dùng cùng phiên bản.
- Các bảng dự án, vấn đề, wiki, mốc, danh mục, v.v. ở nơi đích phải **trống** (để giữ nguyên số). Đây là cách dùng để chuyển sang một Exment mới chuẩn bị.
- Tạo người dùng ở nơi đích trước.
- Cơ sở dữ liệu chỉ hỗ trợ MySQL và MariaDB.
- Sao lưu cơ sở dữ liệu ở nơi đích.

### 1. Xuất (chạy ở nơi nguồn)
- Đánh dấu các dự án cần chuyển. Với dự án cha/con, chọn cả dự án cha.
- Bấm "ZIP を書き出す" (xuất ZIP) thì `pm-migrate-ngày-giờ.zip` được tải về.
- Mật khẩu Git và nhật ký AI không được xuất.

### 2. Nhập (chạy ở nơi đích)
1. Ở "Tệp di chuyển (ZIP)", chọn tệp ZIP đã xuất.
2. Ở "Ánh xạ người dùng", ghi người dùng của nơi nguồn sẽ thành người dùng nào ở nơi đích. Mỗi dòng 1 người, viết `mã người dùng cũ=mã người dùng mới`. Dòng `*=mã người dùng` dùng cho tất cả người chưa ghi.
    ```
    yamada=t.yamada
    sato=h.sato
    *=admin
    ```
    Người phụ trách, thành viên, người viết bình luận, người thực hiện trong lịch sử thay đổi, v.v. được thay ở đây. Nếu ghi mã người dùng không có ở nơi đích thì sẽ báo lỗi.
3. Ở "Dữ liệu chủ (trạng thái, loại vấn đề, độ ưu tiên, lý do hoàn thành)", chọn cách xử lý khi nơi đích có dòng với nội dung khác.
    - Dừng nếu nơi đích có dòng với nội dung khác (giá trị ban đầu)
    - Xóa dòng ở nơi đích và thay bằng nội dung của nơi nguồn
4. Bấm "Chỉ kiểm tra (không ghi)". Số mục dự kiến ghi, cùng lỗi và lưu ý được hiển thị.
5. Nếu không có vấn đề gì, đánh dấu "移行先のデータベースのバックアップを取り、…確認しました" (đã sao lưu cơ sở dữ liệu nơi đích và đã kiểm tra) rồi bấm "Chạy (ghi dữ liệu)".
    - Nếu có lỗi thì không ghi.
    - Nếu thất bại giữa chừng, mọi thứ được hủy.

※`@tên người dùng` viết trong bình luận không được thay.  
※Quyền của tổ chức không được chuyển. Hãy kiểm tra "Người tham gia" của dự án ở nơi đích.

## Trên Exment SaaS
Trên Exment SaaS (`*.exments.com`), không cần tải xuống hay tải lên tệp zip.

1. Quản trị viên hệ thống của tenant bấm "Sử dụng (cài đặt)" của Quản lý dự án ở "Plugin chính thức miễn phí" trong "Cài đặt quản trị" → "[Quản lý tính năng](/vi/feature)". Việc cài đặt và thiết lập ban đầu (tạo bảng) được làm tự động.
2. Mở "Quản lý dự án" (`/plugins/exment_pm`) ở menu bên trái. Sau đó làm giống [Bắt đầu sử dụng](/vi/plugin_pm).

- Địa chỉ là `https://(tên tenant).exments.com/plugins/exment_pm` (không có `/admin`).
- Việc lên phiên bản mới do bên vận hành làm. Khi lên phiên bản mới, bên vận hành làm cả cập nhật cấu trúc dữ liệu, nên quản trị viên của tenant không cần bấm "Chạy cập nhật".

## Câu hỏi thường gặp và chỗ dễ vướng

### Menu không có "Quản lý dự án", hoặc hiện "Bạn không có quyền."
Người dùng đó chưa thuộc nhóm vai trò của Quản lý dự án. Quản trị viên hệ thống hãy thêm họ vào một trong Nhóm quản trị viên dự án, Nhóm thành viên dự án, Nhóm người xem dự án ở "Cài đặt quản trị" → "Nhóm vai trò" ([Đưa người dùng vào nhóm vai trò](/vi/plugin_pm)).

### Mở được màn hình nhưng không thấy dự án
Người dùng chưa có trong "Người tham gia" của dự án đó. Quản lý dự án hoặc quản trị viên hệ thống hãy thêm ở "Cài đặt dự án" → "Người tham gia" rồi lưu.

### Menu có 2 mục "Quản lý dự án"
Khi cài mới đến 1.4.0, một thư mục "Quản lý dự án" mở các bảng bên trong (dự án, vấn đề, mốc, danh mục) cũng được tạo. Cập nhật lên 1.4.1 và bấm "Cập nhật cấu trúc dữ liệu" thì thư mục và menu do plugin tạo này được gỡ (menu do quản trị viên thêm vẫn giữ). Màn hình bảng và dữ liệu vẫn giữ nguyên.

### Không thấy "⚙ Cài đặt"
"⚙ Cài đặt" (Cài đặt Quản lý dự án) chỉ hiện cho quản trị viên hệ thống. Cài đặt của từng dự án làm ở tab "Cài đặt dự án" của dự án.

### Đã cập nhật nhưng màn hình lạ, chức năng mới không hiện
Hãy kiểm tra "⚙ Cài đặt" → "Cập nhật cấu trúc dữ liệu". Nếu hiện "Cần cập nhật cấu trúc dữ liệu.", hãy sao lưu rồi bấm "Chạy cập nhật". Từ 1.6.4, khi cần cập nhật, chỉ quản trị viên thấy "Có bản cập nhật cấu trúc dữ liệu" ở phía trên màn hình.

### Không nhận được email
- Email không tự gửi. Hãy đánh dấu "Thông báo thêm qua email", hoặc gửi bằng "Thông báo qua email".
- Hãy kiểm tra [Cài đặt gửi email](/vi/mailsend_setting) của Exment đã xong chưa, và người nhận có địa chỉ email không.

### Khi thiết lập ban đầu, bảng hiện màu đỏ
Đã có bảng trùng tên. Hãy nhập "Tiền tố tên bảng" để tạo với tên khác.

### Lên 1.4.0 thì liên kết cũ không mở được
Ở 1.4.0, địa chỉ đổi từ `/plugins/pm_portal` sang `/plugins/exment_pm` (với site có "/admin" trong URL là từ `/admin/plugins/pm_portal` sang `/admin/plugins/exment_pm`). Liên kết và bookmark đến địa chỉ cũ sẽ là "404 not found". Menu, chuông và email gửi mới đều dùng địa chỉ mới. Liên kết viết trong nội dung vấn đề, bình luận, wiki có thể sửa bằng `tools/rewrite-old-links.php` trong [README](https://github.com/exceedone/exment-plugins/blob/main/project-management/README.md).

### Tên plugin khác (PmPortal, ExmentPluginPM)
Là cùng một plugin. Tên đã đổi: PmPortal (đến 1.2.0) → ExmentPluginPM (1.3.0) → ExmentPM (từ 1.4.0). Khi đưa Exment còn tên cũ lên 1.4.0, vui lòng xem [Khi lên 1.4.0](/vi/plugin_pm).

## Mục liên quan
- [Plugin](/vi/plugin)
- [Nhóm vai trò](/vi/role_group)
- [Cài đặt gửi email](/vi/mailsend_setting)
- [Thông báo](/vi/notify)
- [README (GitHub)](https://github.com/exceedone/exment-plugins/blob/main/project-management/README.md)

## Trang tiếp theo
[Bộ phận hỗ trợ](/vi/plugin_support_desk)
