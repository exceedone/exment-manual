# Tài khoản không sử dụng
Gửi email thông báo cho người dùng lâu không đăng nhập. Nếu tài khoản vẫn không được sử dụng, tài khoản sẽ bị tạm dừng (bằng xử lý hằng đêm). Quản trị viên hệ thống cũng có thể tạm dừng hoặc khôi phục tài khoản thủ công.  
Nếu chọn một cột làm ngày nghỉ việc, những người đã quá ngày nghỉ việc có thể được hiện trong danh sách hoặc bị tạm dừng tự động. Người không thuộc tổ chức nào cũng được hiện trong danh sách.  
Trang này dành cho quản trị viên hệ thống.

※ Tính năng này dùng được từ Exment v7.3.2 trở lên.  
※ Ban đầu tính năng này tắt. Quản trị viên hệ thống bật "Rà soát tài khoản không sử dụng" trong "Cài đặt: Hệ thống" > "[Quản lý tính năng](/vi/feature)" (khóa `account_inactivity`). Khi chưa bật, màn hình này không mở được và xử lý hằng đêm không làm gì.

## Cách hoạt động
1. Mỗi đêm, với từng người dùng, hệ thống đếm số ngày kể từ lần sử dụng cuối.
2. Người không sử dụng quá "Số ngày không đăng nhập trước khi thông báo" (ban đầu 90 ngày) sẽ được thông báo qua email. Quản trị viên hệ thống nhận danh sách những người đã được thông báo trong một email.
3. Nếu sau "Số ngày từ khi thông báo đến khi tạm dừng" (ban đầu 30 ngày) mà vẫn không sử dụng, tài khoản sẽ bị tạm dừng.
4. Tài khoản luôn được thông báo trước. Không bao giờ bị tạm dừng khi chưa được thông báo.
5. Nếu người đó đăng nhập lại trong khoảng thời gian này, số ngày được đếm lại từ lúc đó.

"Lần sử dụng cuối" là ngày mới nhất trong các ngày sau:

- lần đăng nhập cuối (theo bản ghi đăng nhập)
- ngày tạo người dùng
- lần cuối dùng khóa API (khi bật "Với tài khoản dùng khóa API, ngày có dùng khóa cũng được tính là đã đăng nhập"; ban đầu bật)

Việc đếm bắt đầu từ đêm đầu tiên xử lý hằng đêm chạy sau khi bật tính năng. Cho đến khi "Số ngày không đăng nhập trước khi thông báo" (ban đầu 90 ngày) trôi qua kể từ đêm đó, không ai được thông báo và không ai bị tạm dừng. Nếu xử lý không chạy từ 7 ngày trở lên (ví dụ khi tính năng bị tắt), việc đếm bắt đầu lại từ đêm xử lý chạy lại.  
Bản ghi đăng nhập được lưu từ v7.3.0. Vì vậy, site cập nhật từ v7.2 cũng không thông báo cho mọi người vào đêm đầu tiên.

Những người sau không được đếm:

- khách (khách có quy tắc riêng: [Khách (người bên ngoài)](/vi/guest))
- quản trị viên hệ thống (khi bật "Không đếm quản trị viên hệ thống"; ban đầu bật)
- những người ghi trong "Người dùng không đếm"
- những người đã bị tạm dừng

## Tài khoản đã tạm dừng
Khi tài khoản bị tạm dừng:

- Không đăng nhập được bằng bất kỳ cách nào: mật khẩu, đăng nhập một lần (SSO) hay LDAP.
- Các phiên đang mở bị đóng. Khi mở trang tiếp theo, người đó quay về màn hình đăng nhập với thông báo "Tài khoản này đã bị tạm dừng. Vui lòng liên hệ quản trị viên."
- Không dùng được API và API của plugin.
- Khóa API và mật khẩu ứng dụng của người đó bị vô hiệu hóa. Token OAuth cũng bị vô hiệu hóa.
- Nếu sau đó người đó có thêm cách đăng nhập mới (SSO, v.v.), cách đó cũng bị tạm dừng.

Khi khôi phục, người đó có thể đăng nhập lại. Khóa API không được khôi phục: người đó cần tạo lại.

## Mở màn hình
Chỉ quản trị viên hệ thống mới mở được màn hình này (quản trị viên hệ thống trong thiết lập hệ thống, và người có quyền "Hệ thống" qua nhóm vai trò).

1. Đăng nhập bằng quản trị viên hệ thống.
2. Mở "Cài đặt: Hệ thống" > "Tài khoản không dùng" (URL `/admin/account_inactivity`).

- Mục "Tài khoản không dùng" nằm ngay dưới "Khách" trong menu. Mục này chỉ hiện khi "Rà soát tài khoản không sử dụng" đang bật.
- Khi tắt, mở URL sẽ hiện "Tính năng này không được sử dụng trên trang này." (404).

Từ trên xuống, màn hình có "Quy tắc", "Tạm dừng tài khoản", "Chú ý" (chỉ khi có người), "Tài khoản đã tạm dừng và tài khoản đã thông báo" và "Nhật ký".

!["Tài khoản không dùng" trên menu (màn hình tiếng Nhật)](../ja/img/account_inactivity/a01_menu.png)
![Màn hình tài khoản không dùng (màn hình tiếng Nhật)](../ja/img/account_inactivity/a02_page.png)

## Quy tắc
Thiết lập trong "Quy tắc" rồi bấm [Lưu].

| Mục | Nội dung | Ban đầu |
|---|---|---|
| Số ngày không đăng nhập trước khi thông báo | Người không sử dụng trong số ngày này sẽ được thông báo. 1 đến 3650 | 90 |
| Số ngày từ khi thông báo đến khi tạm dừng | Tạm dừng nếu vẫn không sử dụng sau số ngày này kể từ khi thông báo. 0: không tạm dừng (chỉ thông báo). 0 đến 3650 | 30 |
| Không đếm quản trị viên hệ thống (tạm dừng thủ công) | Khi bật, quản trị viên hệ thống không được thông báo và không bị tạm dừng | Bật |
| Với tài khoản dùng khóa API, ngày có dùng khóa cũng được tính là đã đăng nhập | Giúp tài khoản tích hợp chỉ dùng API không bị tạm dừng | Bật |
| Cột ngày nghỉ việc | Dùng một cột ngày của người dùng làm ngày nghỉ việc (xem "Ngày nghỉ việc" bên dưới) | Không dùng |
| Khi đã quá ngày nghỉ việc | Không làm gì / Hiện trong "Chú ý" / Tạm dừng (tự động) | Hiện trong "Chú ý" |
| Người dùng không đếm | Địa chỉ email hoặc mã người dùng, mỗi dòng một mục | Trống |

- Quản trị viên hệ thống cuối cùng sẽ không bao giờ bị tạm dừng.
- Sau khi lưu, những người trong "Người dùng không đếm" được hiện bằng mã người dùng. Người không tìm thấy sẽ không được giữ lại.
- Xử lý hằng đêm chạy từ đêm của ngày bật tính năng. Nếu giá trị ban đầu không phù hợp, hãy lưu "Quy tắc" ngay sau khi bật.

![Quy tắc (màn hình tiếng Nhật)](../ja/img/account_inactivity/a03_rules.png)

## Ngày nghỉ việc
Tạo một cột ngày ("Ngày" hoặc "Ngày giờ") trong bảng người dùng và nhập ngày nghỉ việc.

1. Trong "Cột ngày nghỉ việc", chọn cột đó.
2. Chọn việc cần làm khi đã quá ngày nghỉ việc.
3. Bấm [Lưu].

| Lựa chọn | Việc làm |
|---|---|
| Không làm gì | Không làm gì |
| Hiện trong "Chú ý" | Người đã quá ngày nghỉ việc được hiện trong "Chú ý" trên màn hình này. Không bị tạm dừng |
| Tạm dừng (tự động) | Xử lý hằng đêm tạm dừng tài khoản của người đã quá ngày nghỉ việc. Lý do là "Đã quá ngày nghỉ việc (ngày) (tự động)" |

- Chính ngày nghỉ việc không được tính. Người đó được coi là "đã quá" từ ngày hôm sau.
- Ngày được đọc ở các dạng như 2026-11-30, 2026/11/30.
- Ngày nghỉ việc được ưu tiên hơn "Người dùng không đếm" và "Không đếm quản trị viên hệ thống": những người này cũng được hiện hoặc bị tạm dừng khi đã quá ngày nghỉ việc. Chỉ quản trị viên hệ thống cuối cùng không bao giờ bị tạm dừng.
- Người đã bị tạm dừng không được hiện.

### Cơ chế bảo vệ khi tạm dừng tự động
Để việc chọn nhầm cột không làm tạm dừng tất cả mọi người:

- **Số người được xác nhận khi lưu.** Khi chọn "Tạm dừng (tự động)", hoặc đổi cột, thiết lập không được lưu ngay. Màn hình hiện "Đêm tới sẽ tạm dừng N người (tối đa M người mỗi đêm). Nếu đúng, hãy đánh dấu xác nhận và lưu lại." Đánh dấu "Tôi đã xác nhận N người sẽ bị tạm dừng vào đêm tới" rồi bấm [Lưu] lần nữa.
- **Mỗi đêm chỉ tạm dừng đến giới hạn.** Giới hạn là 5 người hoặc 5% số người có thể đăng nhập, lấy số nhỏ hơn (ít nhất 1 người).
- **Nếu vượt giới hạn, không tạm dừng ai.** Quản trị viên hệ thống nhận email "Quá nhiều người đã quá ngày nghỉ việc: không tạm dừng ai". Trong thời gian còn vượt giới hạn, email này được gửi mỗi đêm. Hãy kiểm tra cột ngày nghỉ việc và các ngày trong đó.

![Ngày nghỉ việc (màn hình tiếng Nhật)](../ja/img/account_inactivity/a04_leaving.png)
![Ngày nghỉ việc (màn hình tiếng Nhật)](../ja/img/account_inactivity/a04b_leaving_confirm_full.png)

## Chú ý
Mục "Chú ý" chỉ hiện khi có những người sau.

| Lý do | Nội dung |
|---|---|
| Đã quá ngày nghỉ việc (ngày) | Người đã quá ngày nghỉ việc và chưa bị tạm dừng (khi chọn "Hiện trong "Chú ý"" hoặc "Tạm dừng (tự động)") |
| Không thuộc tổ chức nào | Người có thể đăng nhập nhưng không thuộc tổ chức nào. Chỉ ở site có dùng tổ chức. Khách không được hiện |

Người đã nghỉ việc có thể chỉ bị gỡ khỏi tổ chức mà vẫn đăng nhập được. Quyết định có tạm dừng hay không bằng "Tạm dừng tài khoản" ở trên.

![Chú ý (màn hình tiếng Nhật)](../ja/img/account_inactivity/a05_attention.png)

## Tạm dừng tài khoản thủ công
1. Trong "Tạm dừng tài khoản", nhập địa chỉ email hoặc mã người dùng vào "Người dùng".
2. Nhập "Lý do" (bắt buộc).
3. Bấm [Tạm dừng], rồi bấm OK ở "Tạm dừng tài khoản này?".

Không thể tạm dừng khi:

- không có lý do ("Vui lòng nhập lý do.")
- là tài khoản của chính mình ("Không thể tạm dừng tài khoản của chính mình.")
- là quản trị viên hệ thống cuối cùng ("Đây là quản trị viên hệ thống cuối cùng nên không thể tạm dừng."), tức là không còn quản trị viên hệ thống nào khác chưa bị tạm dừng

![Tạm dừng tài khoản (màn hình tiếng Nhật)](../ja/img/account_inactivity/a06_suspend.png)

## Khôi phục tài khoản
"Tài khoản đã tạm dừng và tài khoản đã thông báo" liệt kê những người đã bị tạm dừng và đã được thông báo. Trạng thái là "Đã tạm dừng" hoặc "Đã thông báo".

1. Ở dòng của người đó, nhập lý do vào "Lý do" (bắt buộc).
2. Bấm [Khôi phục], rồi bấm OK ở "Khôi phục tài khoản này? Tài khoản sẽ có thể đăng nhập lại.".

- Khi khôi phục, dấu "Đã thông báo" cũng bị xóa. Nhưng "lần sử dụng cuối" không thay đổi. Nếu người đó vẫn không đăng nhập, đêm tới sẽ lại được thông báo và sau số ngày đã đặt sẽ lại bị tạm dừng. Sau khi khôi phục, hãy nhờ người đó đăng nhập.
- Khóa API không được khôi phục. Hãy nhờ người đó tạo lại.

![Tài khoản đã dừng và đã thông báo (màn hình tiếng Nhật)](../ja/img/account_inactivity/a07_list.png)

## Nhật ký
Nhật ký việc tạm dừng, khôi phục và thông báo. Hiện 300 mục mới nhất.

| Cột | Nội dung |
|---|---|
| Thời điểm | Ngày giờ thực hiện |
| Người dùng | Người được nói đến |
| Thao tác | Đã tạm dừng, Đã khôi phục, Đã thông báo |
| Người thực hiện | Người đã làm. "(tự động)" với xử lý hằng đêm |
| Lý do | Lý do đã nhập. Khi tạm dừng tự động, ví dụ "Không sử dụng trong ... ngày (tự động)" |

![Bản ghi (màn hình tiếng Nhật)](../ja/img/account_inactivity/a08_log.png)

## Xử lý hằng đêm
Mỗi đêm lúc 4:20, xử lý "Tài khoản không sử dụng: thông báo và tạm dừng" chạy. Xử lý này thông báo, tạm dừng, và tạm dừng theo ngày nghỉ việc.

Xử lý này cần thiết lập tác vụ theo lịch (cron). Xem [Tác vụ theo lịch](/vi/scheduled_jobs). Lệnh là `php artisan exment:account-inactivity`. Khi "Rà soát tài khoản không sử dụng" đang tắt, xử lý không làm gì.

## Mẫu email
Các mẫu thông báo sau được dùng. Chúng được tạo vào lần đầu cần dùng. Bạn có thể đổi nội dung ở màn hình [Mẫu thông báo](/vi/mail).

| Mẫu | Khi nào | Gửi cho |
|---|---|---|
| Thông báo tài khoản không sử dụng | Khi phát hiện người lâu không sử dụng | Người đó |
| Danh sách tài khoản không sử dụng (quản trị viên) | Danh sách những người được thông báo trong đêm đó | Quản trị viên hệ thống |
| Đã hoãn tạm dừng theo ngày nghỉ việc | Khi số người đã quá ngày nghỉ việc vượt giới hạn mỗi đêm | Quản trị viên hệ thống |

- Để gửi email, cần [Thiết lập gửi email](/vi/mailsend_setting).
- Người không có địa chỉ email sẽ không nhận được email. Tuy vậy vẫn được tính là "Đã thông báo" và sẽ bị tạm dừng sau số ngày đã đặt.

- "Quản trị viên hệ thống" trong bảng là quản trị viên hệ thống trong thiết lập hệ thống và những người có quyền "Hệ thống" qua nhóm vai trò (cả người trong các tổ chức của nhóm).
- Khi tài khoản bị tạm dừng (do xử lý ban đêm hay làm bằng tay), người đó không nhận email. Việc này được lưu trong "Bản ghi".
- Mỗi mẫu chỉ được tạo một lần, bằng ngôn ngữ lúc tạo, và cùng một nội dung được gửi cho mọi người. Muốn dùng ngôn ngữ khác, hãy sửa nội dung ở màn hình [Mẫu thông báo](/vi/mail).

## Khi tắt tính năng
- Màn hình và menu không dùng được, xử lý hằng đêm không làm gì.
- **Tài khoản đã tạm dừng vẫn bị tạm dừng.** Để khôi phục, hãy bật lại tính năng và khôi phục trên màn hình này.

## Sự cố thường gặp
| Sự cố | Cần kiểm tra |
|---|---|
| Hiện "Tài khoản này đã bị tạm dừng. Vui lòng liên hệ quản trị viên." và không đăng nhập được | Tài khoản đã bị tạm dừng. Quản trị viên hệ thống khôi phục ở "Tài khoản đã tạm dừng và tài khoản đã thông báo" |
| Người đã khôi phục lại bị tạm dừng | Khôi phục không thay đổi "lần sử dụng cuối". Sau khi khôi phục, hãy nhờ người đó đăng nhập. Người không bao giờ dùng thì ghi vào "Người dùng không đếm" |
| Đã khôi phục nhưng không dùng được API | Khóa API không được khôi phục. Hãy tạo khóa API mới |
| Tài khoản tích hợp có thể bị tạm dừng | Bật "Với tài khoản dùng khóa API, ngày có dùng khóa cũng được tính là đã đăng nhập", hoặc ghi vào "Người dùng không đếm" |
| Hiện "Đây là quản trị viên hệ thống cuối cùng nên không thể tạm dừng." | Không còn quản trị viên hệ thống nào khác chưa bị tạm dừng. Hãy tạo thêm quản trị viên hệ thống trước |
| Hiện "Không thể tạm dừng tài khoản của chính mình." | Hãy nhờ quản trị viên hệ thống khác |
| Hiện "Không tìm thấy người dùng này." | Kiểm tra địa chỉ email hoặc mã người dùng |
| Nhiều người nhận thông báo vào đêm "Số ngày không đăng nhập trước khi thông báo" vừa trôi qua sau khi bật | Những người chưa sử dụng lần nào kể từ khi bắt đầu đếm được thông báo cùng lúc vào đêm đó. Họ chỉ bị tạm dừng sau "Số ngày từ khi thông báo đến khi tạm dừng". Nếu không muốn tạm dừng, đặt số ngày này là 0 |
| Người đã quá ngày nghỉ việc không bị tạm dừng | Lựa chọn có phải "Tạm dừng (tự động)" không? Số người có vượt giới hạn không (quản trị viên nhận email)? Có phải đúng ngày nghỉ việc không? Tác vụ theo lịch (cron) có chạy không? |
| Không nhận được email | Thiết lập gửi email. Người đó có địa chỉ email không? Tác vụ theo lịch (cron) có chạy không? |
| Màn hình hiện "Tính năng này không được sử dụng trên trang này." | "Rà soát tài khoản không sử dụng" có đang bật không? |
| Màn hình báo 403 | Bạn có đăng nhập bằng quản trị viên hệ thống không? |

## Mục liên quan
- [Quản lý tính năng](/vi/feature)
- [Rà soát quyền](/vi/access_review)
- [Khách (người bên ngoài)](/vi/guest)
- [Người dùng / Người dùng đăng nhập](/vi/user)
- [Tổ chức](/vi/organization)
- [Nhóm vai trò / Thiết lập quyền](/vi/role_group)
- [Khóa API](/vi/api_key)
- [Mẫu thông báo](/vi/mail)
- [Thiết lập gửi email](/vi/mailsend_setting)
- [Tác vụ theo lịch](/vi/scheduled_jobs)
