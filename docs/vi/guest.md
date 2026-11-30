# Khách (người bên ngoài)
Cho phép người bên ngoài như khách hàng, đối tác đăng nhập vào Exment với tư cách "khách". Khách chỉ thấy những gì được chia sẻ đích danh cho họ. Bạn mời khách qua email, hoặc chuyển một người dùng hiện có thành khách. Khách chỉ đăng nhập được đến một ngày kết thúc.  
Trang này dành cho quản trị viên hệ thống mời và quản lý khách, và cho người được mời làm khách.

※ Tính năng này dùng được từ Exment v7.3.1 trở lên.  
※ Ban đầu tính năng này tắt. Quản trị viên hệ thống bật "Khách (người bên ngoài)" trong "Cài đặt hệ thống" > "[Quản lý tính năng](/vi/feature)". Khi chưa bật, khách không thể đăng nhập (kể cả khách đã đăng ký).

## Khách làm được gì, không làm được gì
Khách xem và sửa dữ liệu giống như người dùng. Nhưng các thiết lập dành cho "mọi người" không đến được với khách.

| Mục | Với khách |
|---|---|
| Xem, sửa dữ liệu | Chỉ những gì được chia sẻ đích danh: thêm khách vào nhóm vai trò, hoặc chia sẻ dữ liệu cho họ |
| "Mọi người dùng có thể xem / sửa" của bảng | Không đến được với khách. Khách không thấy bảng đó nếu không được chia sẻ |
| "Mọi người dùng" của plugin | Không đến được với khách |
| Bảng điều khiển hệ thống | Không hiện |
| Quyền hệ thống (quyền "Hệ thống" của nhóm vai trò) | Không dùng được, kể cả khi ở trong nhóm vai trò có quyền đó |
| Quản trị viên hệ thống | Khách không thể là quản trị viên |
| Xem người dùng khác | Chỉ bản thân và người đã mời. Một số plugin cho thấy thêm người cùng dự án, v.v. |
| Xem tổ chức | Chỉ tổ chức mà khách thuộc về |
| Khóa API, mật khẩu ứng dụng (WebDAV) | Không tạo được |
| Cách đăng nhập | Chỉ bằng mật khẩu của Exment. Không đăng nhập bằng đăng nhập một lần (SSO) hay LDAP |

<!-- Cần kiểm tra: có chọn được khách trong "Chia sẻ" dữ liệu không, và sau đó khách thấy gì -->

- Khách đã quá ngày kết thúc, hoặc đã bị kết thúc, sẽ bị đăng xuất ở trang tiếp theo. Token API đã lấy trước đó cũng không dùng được nữa.
- Khách không nằm trong đối tượng của thông báo và quy trình của bảng dành cho "mọi người dùng".

## Mở màn hình khách
Chỉ quản trị viên hệ thống mở được màn hình khách, và chỉ khi "Khách (người bên ngoài)" đang bật.

1. Đăng nhập bằng quản trị viên hệ thống.
2. Mở `https://<URL của Exment>/admin/guests`.

<!-- Cần kiểm tra: màn hình khách không có trên menu. Quyết định có đường vào từ menu không, hoặc thêm vào menu -->

Màn hình có 5 phần, từ trên xuống: "Mời khách", "Quy tắc cho khách", "Chuyển người dùng thành khách", "Lời mời" và "Khách".

<!-- Ảnh màn hình: toàn bộ màn hình khách ("Mời khách", "Quy tắc cho khách", "Chuyển người dùng thành khách", "Lời mời", "Khách") -->

## Mời khách (quản trị viên hệ thống)
1. Trong "Mời khách" của màn hình khách, nhập:
   - Địa chỉ email (bắt buộc)
   - Công ty
   - Lý do mời
   - Được đăng nhập đến (không bắt buộc): để trống thì là 90 ngày kể từ ngày người đó trở thành khách.
2. Nhấn "Gửi lời mời".
3. Lời mời hiện trong danh sách "Lời mời" với trạng thái "Đang chờ".

- Liên kết trong email dùng được một lần, trong 7 ngày.
- Nếu mời lại cùng một địa chỉ email, liên kết trước sẽ không dùng được nữa.
- Không mời được địa chỉ email đã là người dùng (chữ hoa và chữ thường được coi là cùng một địa chỉ). Để chuyển người dùng thành khách, hãy dùng "Chuyển người dùng thành khách" ở dưới.
- Lời mời đang chờ có thể hủy bằng nút "Hủy" trong danh sách "Lời mời". Liên kết sẽ không dùng được nữa.

Trạng thái của lời mời:

| Trạng thái | Ý nghĩa |
|---|---|
| Đang chờ | Liên kết chưa được dùng |
| Đã nhận | Khách đã đăng ký xong |
| Hết hạn | Đã quá 7 ngày |
| Đã hủy | Đã bị hủy, hoặc đã gửi lời mời mới đến cùng địa chỉ |

<!-- Ảnh màn hình: các ô nhập của "Mời khách" và danh sách "Lời mời" -->

## Nhận lời mời (khách)
1. Mở liên kết trong email mời. Không cần đăng nhập.
2. Màn hình hiện "Bạn được mời làm khách. Hãy chọn tên và mật khẩu." Nhập tên của bạn và nhập mật khẩu 2 lần. Mật khẩu theo quy định mật khẩu của trang.
3. Đánh dấu "Tôi đồng ý với quy định" rồi nhấn "Bắt đầu".
4. Bạn quay lại màn hình đăng nhập. Hãy đăng nhập bằng địa chỉ email và mật khẩu.

- Khi "Bắt buộc xác thực hai yếu tố cho khách" đang bật (ban đầu là bật), mỗi lần đăng nhập bạn nhập một mã. Xem [Đăng nhập (xác thực 2 yếu tố)](/vi/login_2factor).

<!-- Cần kiểm tra: phương thức xác thực hai yếu tố theo cài đặt của trang (không có thì là email). Kiểm tra khách sẽ thế nào trên trang dùng Google Authenticator -->
<!-- Ảnh màn hình: màn hình của liên kết mời (tên, mật khẩu, quy định, "Bắt đầu") -->

## Quy tắc cho khách (quản trị viên hệ thống)
Đặt trong "Quy tắc cho khách" của màn hình khách rồi nhấn "Lưu". Dòng phía trên hiện "Khách hiện tại: ○, lời mời đang chờ: ○ / tối đa ○".

| Mục | Ý nghĩa | Ban đầu |
|---|---|---|
| Tên miền email được mời | Mỗi dòng một tên miền. Khi có, chỉ người thuộc các tên miền này (và tên miền con) mới làm khách được | Trống (mọi tên miền) |
| Tên miền email không được mời | Mỗi dòng một tên miền, ví dụ tên miền của công ty bạn | Trống |
| Số khách tối đa | Khách không tính vào số người dùng | Trống (bằng số người dùng) |
| Số ngày không đăng nhập thì kết thúc khách | Khách không đăng nhập trong số ngày này sẽ bị kết thúc bởi tác vụ hằng đêm. 0: không bao giờ | 90 |
| Bắt buộc xác thực hai yếu tố cho khách | Mỗi lần đăng nhập, khách nhập mã, kể cả khi trang không dùng xác thực hai yếu tố | Bật |

- Tên miền và giới hạn được kiểm tra khi mời và khi chuyển người dùng thành khách. Tên miền được kiểm tra lại khi nhận lời mời.
- Giới hạn tính bằng số khách hiện tại cộng số lời mời đang chờ.
- Số ngày không đăng nhập tính từ lần đăng nhập cuối; với khách chưa từng đăng nhập thì tính từ ngày trở thành khách.

<!-- Ảnh màn hình: các ô nhập của "Quy tắc cho khách" và dòng hiện số lượng -->

## Danh sách khách và kết thúc khách (quản trị viên hệ thống)
"Khách" hiện tên (địa chỉ email), công ty và "Được đăng nhập đến". Khách đã kết thúc có "(đã kết thúc)".

- "Kết thúc ngay" đặt ngày kết thúc là bây giờ. Từ trang tiếp theo, khách không đăng nhập được.
- "Chuyển thành người dùng" chuyển khách thành người dùng thường (xem "Chuyển khách thành người dùng" ở dưới).

<!-- Cần kiểm tra: danh sách không có cách gia hạn ngày kết thúc hay khôi phục khách đã kết thúc (email báo trước lại ghi "hãy gia hạn trên màn hình Khách"). Quyết định cách làm rồi viết vào -->
<!-- Ảnh màn hình: danh sách "Khách" ("Chuyển thành người dùng", "Kết thúc ngay") -->

## Thông báo trước khi hết hạn và tác vụ hằng đêm
Mỗi đêm lúc 4:10, tác vụ "Khách: báo trước khi hết hạn, kết thúc khách không đăng nhập" chạy.

- 7 ngày trước ngày kết thúc của khách, người đã mời được báo qua email (mỗi khách một lần). Khi không có người mời, hoặc người đó không còn, quản trị viên hệ thống được báo.
- Khách không đăng nhập trong "Số ngày không đăng nhập thì kết thúc khách" sẽ bị kết thúc.

Tác vụ này cần cài đặt tác vụ định kỳ (cron). Xem [Tác vụ định kỳ](/vi/scheduled_jobs). Lệnh là `php artisan exment:guest-daily`. Khi "Khách (người bên ngoài)" đang tắt, tác vụ không làm gì.

## Chuyển người dùng thành khách (quản trị viên hệ thống)
Chuyển một người thành khách, ví dụ người đã nghỉ việc và nay làm theo hợp đồng.

1. Trong "Chuyển người dùng thành khách" của màn hình khách, nhập địa chỉ email hoặc mã người dùng rồi nhấn "Kiểm tra".
2. Trang tiếp theo hiện những gì người đó đang có. Với mỗi mục, chọn cách xử lý ở cột "Sau khi chuyển".
3. Nếu có mục chọn "Chuyển cho người khác", nhập địa chỉ email hoặc mã người dùng vào "Người dùng nhận" (một người khác, không phải khách).
4. Nhập "Lý do" (bắt buộc). Có thể nhập thêm công ty và "Được đăng nhập đến" (để trống thì là 90 ngày).
5. Nhấn "Chuyển thành khách".

| Mục | Lựa chọn (in đậm: mặc định) |
|---|---|
| Nhóm vai trò | **Gỡ bỏ**, Giữ lại |
| Tổ chức | **Gỡ bỏ**, Giữ lại |
| Liên kết chia sẻ ra ngoài của chia sẻ tệp | **Gỡ bỏ**, Giữ lại |
| Quy trình đang chờ người này | **Gỡ bỏ**, Giữ lại, Chuyển cho người khác |
| Bảng điều khiển và chế độ xem của mình | **Giữ lại**, Chuyển cho người khác |
| Thông báo gửi đến người này | **Gỡ bỏ**, Giữ lại, Chuyển cho người khác |
| Dữ liệu người này phụ trách (cột người dùng) | **Giữ lại**, Chuyển cho người khác |
| Khóa API và mật khẩu ứng dụng | Luôn "Dừng tất cả" |

- Dù giữ lại nhóm vai trò hay tổ chức, khách vẫn không dùng được thiết lập "mọi người" và quyền hệ thống.
- Mọi phiên đăng nhập của người đó bị đóng.
- Có thể chuyển tối đa 5.000 dữ liệu phụ trách. Nếu nhiều hơn, hãy chuyển một phần bằng tay trước. Khi chuyển dữ liệu, không gửi thông báo.
- Việc chuyển được ghi lại cùng với ai, khi nào, lý do và những gì đã gỡ bỏ. Thay đổi nhóm vai trò cũng được ghi trong lịch sử thay đổi quyền.

<!-- Cần kiểm tra: xem bản ghi các lần chuyển ở đâu trên màn hình (màn hình nhật ký, v.v.) -->

Không chuyển được khi người dùng là:

- Quản trị viên hệ thống (hãy gỡ họ khỏi quản trị viên hệ thống trong cài đặt hệ thống trước)
- Chính bạn
- Đã là khách
- Không hợp tên miền của "Quy tắc cho khách", hoặc khi số khách đã đạt giới hạn

※ Người đăng nhập bằng đăng nhập một lần (SSO) hoặc LDAP cũng trở thành khách. Nhưng khách chỉ đăng nhập được bằng mật khẩu của Exment.

<!-- Cần kiểm tra: người chỉ đăng nhập bằng SSO hoặc LDAP, sau khi thành khách, lấy mật khẩu của Exment bằng cách nào -->
<!-- Ảnh màn hình: trang kiểm tra của "Chuyển người dùng thành khách" (bảng Mục / Hiện tại / Sau khi chuyển) -->

## Chuyển khách thành người dùng (quản trị viên hệ thống)
Chuyển khách thành người dùng thường, ví dụ người của đối tác đã vào công ty.

1. Trong danh sách "Khách" của màn hình khách, nhấn "Chuyển thành người dùng" ở dòng của người đó.
2. "Tên miền của địa chỉ email" được hiện. Hãy kiểm tra có phải của công ty không.
3. Đánh dấu nhóm vai trò và tổ chức sẽ cấp.
4. "Yêu cầu đặt mật khẩu mới ở lần đăng nhập sau" ban đầu là bật.
5. Nhập "Lý do" (bắt buộc) rồi nhấn "Chuyển thành người dùng".

- Thời hạn và giới hạn của khách được bỏ. Các nơi đã chia sẻ vẫn giữ nguyên.
- Mọi phiên đăng nhập bị đóng. Khi đăng nhập lại, người đó là người dùng.

<!-- Ảnh màn hình: trang "Chuyển khách thành người dùng" (tên miền, nhóm vai trò, tổ chức, lý do) -->

## Mẫu email
Dùng 2 mẫu email. Chúng được tạo vào lần đầu cần dùng. Có thể sửa nội dung ở màn hình [Mẫu thông báo](/vi/mail).

| Mẫu | Khi nào |
|---|---|
| Lời mời khách | Khi gửi lời mời |
| Khách sắp hết hạn | 7 ngày trước ngày kết thúc của khách, gửi cho người đã mời |

- Nội dung email mời (có liên kết) không được lưu trong lịch sử gửi email.
- Để gửi email, cần [cài đặt gửi email](/vi/mailsend_setting).

## Giới hạn
- Chỉ quản trị viên hệ thống mời, chuyển và kết thúc khách.
- Khách chỉ đăng nhập được bằng mật khẩu của Exment.
- Khách không tạo được khóa API hay mật khẩu ứng dụng.
- Khi cài đặt máy chủ `EXMENT_GUEST_MAX` (trong `.env`) có một số, "Số khách tối đa" không thể lớn hơn số đó.

## Sự cố thường gặp
| Sự cố | Cần kiểm tra |
|---|---|
| "Địa chỉ email này đã là người dùng" | Không mời được người dùng. Hãy dùng "Chuyển người dùng thành khách" ở trên |
| "Người thuộc tên miền "…" không thể làm khách theo quy tắc cho khách" | Tên miền trong "Quy tắc cho khách" |
| "Số khách đã đạt giới hạn (○)" | Kết thúc khách không còn cần, hủy lời mời đang chờ, hoặc đổi giới hạn |
| Mở liên kết mời thì hiện "Không thể dùng liên kết mời này" | Đã dùng, đã quá 7 ngày, hoặc đã hủy. Hãy gửi lời mời mới. Khi "Khách (người bên ngoài)" đang tắt cũng hiện như vậy |
| Khách thấy "Hiện không thể đăng nhập với tư cách khách, hoặc đã hết hạn" | "Khách (người bên ngoài)" có đang bật không? Đã quá ngày kết thúc chưa? Khách đã bị kết thúc chưa? Khách có đăng nhập bằng SSO hay LDAP không? |
| Liên kết mời trả về 429 | Đã mở nhiều lần trong thời gian ngắn. Hãy đợi 1 phút |
| Màn hình khách trả về 403 | Bạn có phải quản trị viên hệ thống không? "Khách (người bên ngoài)" có đang bật không? |
| Không nhận được email báo trước khi hết hạn | Tác vụ định kỳ (cron) có chạy không? Cài đặt gửi email |
| "Không thể chuyển quản trị viên hệ thống thành khách" | Hãy gỡ họ khỏi quản trị viên hệ thống trong cài đặt hệ thống trước |

## Liên quan
- [Quản lý tính năng](/vi/feature)
- [Người dùng và người dùng đăng nhập](/vi/user)
- [Tổ chức](/vi/organization)
- [Tổng quan vai trò và quyền](/vi/permission)
- [Nhóm vai trò](/vi/role_group)
- [Cài đặt đăng nhập](/vi/login_setting)
- [Đăng nhập (xác thực 2 yếu tố)](/vi/login_2factor)
- [Khóa API](/vi/api_key)
- [Mẫu thông báo](/vi/mail)
- [Tác vụ định kỳ](/vi/scheduled_jobs)
- [Cài đặt hệ thống](/vi/system_setting)
