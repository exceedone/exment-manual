# Rà soát quyền
Định kỳ rà soát người dùng và quyền của họ. Hệ thống ghi lại ai đang thuộc nhóm vai trò và tổ chức nào, và người được chỉ định chọn "Giữ nguyên / Gỡ bỏ / Thay đổi" cho từng người dùng. Kết quả được lưu lại và hiển thị trong báo cáo kiểm toán CNTT.  
Có thể dùng cho việc "rà soát quyền truy cập định kỳ" mà các cuộc kiểm toán như ISMS yêu cầu.  
Trang này dành cho quản trị viên hệ thống bắt đầu rà soát, và cho người rà soát (trưởng bộ phận, v.v.).

※ Tính năng này dùng được từ Exment v7.3.2 trở lên.  
※ Ban đầu tính năng này tắt. Quản trị viên hệ thống bật "Rà soát quyền định kỳ" trong "Cài đặt: Hệ thống" > "[Quản lý tính năng](/vi/feature)" (khóa `access_review`).

## Cách hoạt động
1. Quản trị viên hệ thống bắt đầu một đợt rà soát (cũng có thể tự động bắt đầu theo khoảng thời gian).
2. Những người dùng hiện có thể đăng nhập được ghi lại như tại thời điểm bắt đầu.
3. Người dùng được giao cho "người rà soát" đã chỉ định cho từng tổ chức. Người rà soát được thông báo qua email.
4. Người rà soát chọn "Giữ nguyên / Gỡ bỏ / Thay đổi" cho những người dùng được giao.
5. Quản trị viên hệ thống điều chỉnh quyền dựa trên các quyết định. Người dùng được quyết định "Gỡ bỏ" có thể bị tạm dừng ngay từ màn hình này (khi "Rà soát tài khoản không sử dụng" đang bật).
6. Quản trị viên hệ thống đóng đợt rà soát. Các đợt đã đóng được hiển thị trong báo cáo kiểm toán CNTT.

**Bản thân việc rà soát không thay đổi quyền.** Người thay đổi quyền là quản trị viên hệ thống.

## Mở màn hình
1. Mở "Cài đặt: Hệ thống" > "Rà soát quyền" (URL `/admin/access_reviews`).
2. Người rà soát cũng có thể mở từ liên kết trong email.

- Mục "Rà soát quyền" nằm ngay dưới "Tài khoản không dùng" trong menu. Mục này chỉ hiện khi "Rà soát quyền định kỳ" đang bật.
- Menu hiện mục này cho quản trị viên hệ thống, và cho người đang có người dùng cần rà soát trong một đợt chưa đóng.
- Chỉ quản trị viên hệ thống mới bắt đầu, đóng đợt rà soát và thiết lập rà soát định kỳ (quản trị viên hệ thống trong thiết lập hệ thống, và người có quyền "Hệ thống" qua nhóm vai trò).
- Khách không mở được.
- Khi tắt, mở URL sẽ hiện "Tính năng này không được sử dụng trên trang này." (404).

- Người rà soát không phải quản trị viên hệ thống cũng thấy "Rà soát quyền" trên menu (cùng menu cha "Cài đặt: Hệ thống") khi có người được giao cho họ trong một đợt rà soát đang mở. Người không được giao ai thì không thấy.

!["Rà soát quyền" trên menu (màn hình tiếng Nhật)](../ja/img/access_review/r01_menu.png)
![Màn hình rà soát quyền (màn hình tiếng Nhật)](../ja/img/access_review/r02_page.png)

## Bắt đầu rà soát (quản trị viên hệ thống)
1. Trong "Bắt đầu rà soát", nhập:
   - Tên (bắt buộc): ví dụ "Rà soát nửa đầu năm 2027"
   - Hạn: hôm nay hoặc sau đó. Có thể để trống (khi đó không có lời nhắc trước hạn)
   - Người rà soát của từng tổ chức: địa chỉ email hoặc mã người dùng cho từng tổ chức. Người dùng của tổ chức để trống sẽ do quản trị viên hệ thống rà soát
2. Bấm [Bắt đầu], rồi bấm OK ở "Bắt đầu rà soát? Người rà soát sẽ nhận được email.".
3. Màn hình của đợt rà soát mở ra.

Những người dùng hiện có thể đăng nhập được ghi lại. Khách và tài khoản đã bị tạm dừng ([Tài khoản không sử dụng](/vi/account_inactivity)) không có trong danh sách. Với từng người dùng, các mục sau được ghi lại như tại thời điểm bắt đầu:

| Mục | Nội dung |
|---|---|
| Nhóm vai trò | Nhóm vai trò của chính người đó và của các tổ chức của người đó |
| Tổ chức | Các tổ chức mà người đó thuộc về |
| Lần đăng nhập cuối | Lần đăng nhập cuối. "Chưa có" nếu chưa từng đăng nhập |
| Khóa API | Số khóa API hiện dùng được |
| Quản trị viên | Có dấu khi người đó là quản trị viên hệ thống |

- Mỗi người dùng được giao cho người rà soát của một trong các tổ chức của họ. Nếu không có, sẽ giao cho quản trị viên hệ thống.
- Không ai được giao rà soát chính mình (người rà soát thuộc tổ chức của chính mình sẽ được giao cho người rà soát của tổ chức khác của họ, hoặc cho quản trị viên hệ thống).
- Người rà soát, và quản trị viên hệ thống khi có người dùng được giao cho họ, sẽ được thông báo qua email.
- Người rà soát đã nhập được giữ lại và dùng cho các đợt sau (cả các đợt bắt đầu tự động).
- Ở site không dùng tổ chức, "Người rà soát của từng tổ chức" không hiện, và quản trị viên hệ thống rà soát tất cả.

![Bắt đầu rà soát (màn hình tiếng Nhật)](../ja/img/access_review/r03_start.png)

## Quyết định (người rà soát và quản trị viên hệ thống)
Màn hình của đợt rà soát liệt kê những người dùng được giao cho bạn, mỗi người một dòng. Quản trị viên hệ thống thấy tất cả và có thêm cột "Người rà soát".

1. Với từng người dùng, chọn "Giữ nguyên", "Gỡ bỏ" hoặc "Thay đổi".
2. Khi chọn "Gỡ bỏ" hoặc "Thay đổi", ghi lý do vào "Ghi chú" (bắt buộc).
3. Bấm [Lưu] ở cuối màn hình. Màn hình hiện "Đã lưu N người.".

- Không cần quyết định tất cả một lần. Những gì đã quyết định sẽ được lưu. Có thể đổi lại cho đến khi đợt rà soát được đóng.
- Người rà soát chỉ thấy những người dùng được giao cho mình. Con số ở trên ("Đã quyết định N / M người") cũng là của những người được giao cho mình.
- Không thể quyết định dòng của chính mình: dòng đó hiện "Bạn (người khác quyết định)". Dòng của quản trị viên hệ thống do quản trị viên hệ thống khác quyết định. Ở site chỉ có một quản trị viên hệ thống, dòng đó vẫn là "Chưa quyết định".
- Người quyết định và ngày quyết định hiện dưới ghi chú.

| Quyết định | Ý nghĩa |
|---|---|
| Giữ nguyên | Quyền hiện tại là đúng |
| Gỡ bỏ | Cần bỏ quyền truy cập (bắt buộc có ghi chú) |
| Thay đổi | Cần sửa quyền (bắt buộc có ghi chú) |

![Màn hình một đợt rà soát (màn hình tiếng Nhật)](../ja/img/access_review/r04_review_page.png)
![Màn hình một đợt rà soát (màn hình tiếng Nhật)](../ja/img/access_review/r04b_review_table.png)

## Điều chỉnh theo quyết định (quản trị viên hệ thống)
Việc rà soát không thay đổi quyền. Quản trị viên hệ thống xem các quyết định và điều chỉnh quyền.

- Với "Thay đổi", hãy sửa [nhóm vai trò](/vi/role_group) hoặc [tổ chức](/vi/organization).
- Dòng được quyết định "Gỡ bỏ" có nút [Tạm dừng]. Nút này chỉ hiện khi "Rà soát tài khoản không sử dụng" đang bật trong [Quản lý tính năng](/vi/feature), vì tài khoản đã dừng được khôi phục trên màn hình đó. Nút này tạm dừng tài khoản đó. Lý do là "“Gỡ bỏ” trong đợt rà soát quyền “(tên đợt rà soát)”" kèm ghi chú. Về tài khoản đã tạm dừng, xem [Tài khoản không sử dụng](/vi/account_inactivity).
- Người dùng đã bị tạm dừng có dấu "Đã tạm dừng".

Khi tính năng này tắt, dòng đó hiện thay vào: "Để dừng tài khoản, hãy bật "Rà soát tài khoản không sử dụng" trong Quản lý tính năng (tài khoản đã dừng được khôi phục trên màn hình đó)."

![Dòng "gỡ" (màn hình tiếng Nhật)](../ja/img/access_review/r05_remove_row.png)

## Đóng đợt rà soát (quản trị viên hệ thống)
1. Bấm [Đóng rà soát] trên màn hình của đợt rà soát.
2. Bấm OK ở "Đóng rà soát? Sau khi đóng, không thể sửa các quyết định.".

- Đợt rà soát đã đóng được giữ nguyên. Người dùng chưa được quyết định vẫn là "Chưa quyết định".
- Đợt rà soát đã đóng được hiển thị trong mục "Rà soát quyền" của báo cáo kiểm toán CNTT: với các đợt đóng trong khoảng thời gian của báo cáo, từng người dùng cùng Đợt rà soát, Ngày đóng, người dùng, Quyết định, Người quyết định và Ghi chú.

## Danh sách rà soát
"Danh sách rà soát" ở cuối màn hình liệt kê các đợt rà soát, mới nhất trước (tối đa 100).

| Cột | Nội dung |
|---|---|
| Tên | Mở màn hình của đợt rà soát |
| Trạng thái | Đang rà soát, Đã đóng |
| Hạn | Hạn đã đặt |
| Tiến độ | "Đã quyết định N / M người" |
| Ngày bắt đầu | Ngày bắt đầu |

Người rà soát chỉ thấy các đợt có người dùng được giao cho mình.

## Rà soát định kỳ (quản trị viên hệ thống)
Thiết lập trong "Rà soát định kỳ" rồi bấm [Lưu].

| Mục | Nội dung | Ban đầu |
|---|---|---|
| Tự động bắt đầu | Không tự động, Mỗi 6 tháng, Mỗi năm | Không tự động |
| Hạn (số ngày sau khi bắt đầu) | Hạn của đợt rà soát bắt đầu tự động. 1 đến 365 | 30 |
| Nhắc trước hạn bao nhiêu ngày | 0: không nhắc. 0 đến 60 | 7 |

- Đợt rà soát tự động bắt đầu vào đêm mà đã qua 6 tháng (1 năm) kể từ ngày bắt đầu đợt trước. Nếu chưa có đợt nào, sẽ bắt đầu vào đêm của ngày thiết lập.
- Đợt rà soát tự động có tên "Rà soát định kỳ (ngày)". Người rà soát giống "Người rà soát của từng tổ chức" lần trước.
- Lời nhắc được gửi một lần cho mỗi đợt, khi hạn gần hơn số ngày đã đặt. Lời nhắc gửi cho người rà soát còn người dùng chưa quyết định (cả với đợt bắt đầu thủ công; không gửi với đợt không có hạn).

![Rà soát định kỳ (màn hình tiếng Nhật)](../ja/img/access_review/r06_schedule.png)

## Xử lý hằng đêm
Mỗi đêm lúc 4:40, xử lý "Rà soát quyền: bắt đầu định kỳ và nhắc trước hạn" chạy. Xử lý này bắt đầu các đợt rà soát tự động và gửi lời nhắc.

Xử lý này cần thiết lập tác vụ theo lịch (cron). Xem [Tác vụ theo lịch](/vi/scheduled_jobs). Lệnh là `php artisan exment:access-review`. Khi "Rà soát quyền định kỳ" đang tắt, xử lý không làm gì.

## Mẫu email
Các mẫu thông báo sau được dùng. Chúng được tạo vào lần đầu cần dùng. Bạn có thể đổi nội dung ở màn hình [Mẫu thông báo](/vi/mail).

| Mẫu | Khi nào |
|---|---|
| Yêu cầu rà soát quyền | Khi bắt đầu đợt rà soát (gửi người rà soát) |
| Rà soát quyền: sắp đến hạn | Trước hạn (gửi người rà soát còn người dùng chưa quyết định) |

- Người thuộc tổ chức không có người rà soát sẽ được gửi cho quản trị viên hệ thống (quản trị viên hệ thống trong thiết lập hệ thống và những người có quyền "Hệ thống" qua nhóm vai trò).
- Mỗi mẫu chỉ được tạo một lần, bằng ngôn ngữ lúc tạo, và cùng một nội dung được gửi cho mọi người.

- Để gửi email, cần [Thiết lập gửi email](/vi/mailsend_setting).

## Sự cố thường gặp
| Sự cố | Cần kiểm tra |
|---|---|
| Hiện "Khi chọn Gỡ bỏ hoặc Thay đổi, hãy ghi lý do vào ghi chú." | "Gỡ bỏ" và "Thay đổi" cần có ghi chú |
| Hiện "Bạn không thể tự quyết định về bản thân (quản trị viên hệ thống khác sẽ quyết định)." | Dòng của chính bạn do người khác quyết định |
| Hiện "Không thể quyết định cho người dùng này trong đợt rà soát này (đợt rà soát đã đóng hoặc bạn không phụ trách)." | Đợt rà soát đã đóng chưa? Người dùng có được giao cho bạn không? |
| Người rà soát mở màn hình bị 403 | Đợt rà soát có người dùng được giao cho người đó không? |
| Đã nhập người rà soát nhưng người dùng lại được giao cho quản trị viên hệ thống | Kiểm tra địa chỉ email hoặc mã người dùng. Người dùng có thuộc tổ chức đó không? |
| Người dùng không có trong đợt rà soát | Khách và tài khoản đã bị tạm dừng không có trong danh sách. Người dùng tạo sau khi bắt đầu cũng không có |
| Đợt rà soát không tự động bắt đầu | Đã đặt "Tự động bắt đầu" chưa? Đã qua 6 tháng (1 năm) kể từ lần bắt đầu trước chưa? Tác vụ theo lịch (cron) có chạy không? |
| Không nhận được email | Thiết lập gửi email. Người rà soát có địa chỉ email không? |
| Màn hình hiện "Tính năng này không được sử dụng trên trang này." | "Rà soát quyền định kỳ" có đang bật không? |

## Mục liên quan
- [Quản lý tính năng](/vi/feature)
- [Tài khoản không sử dụng](/vi/account_inactivity)
- [Tổng quan về vai trò và quyền](/vi/permission)
- [Nhóm vai trò / Thiết lập quyền](/vi/role_group)
- [Tổ chức](/vi/organization)
- [Người dùng / Người dùng đăng nhập](/vi/user)
- [Mẫu thông báo](/vi/mail)
- [Thiết lập gửi email](/vi/mailsend_setting)
- [Tác vụ theo lịch](/vi/scheduled_jobs)
