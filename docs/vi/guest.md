# Khách (người bên ngoài)
Cho phép người bên ngoài như khách hàng, đối tác đăng nhập vào Exment với tư cách "khách". Khách chỉ thấy những gì được chia sẻ đích danh cho họ. Bạn mời khách qua email, hoặc chuyển một người dùng hiện có thành khách. Khách luôn có ngày kết thúc.  
Trang này dành cho quản trị viên hệ thống mời và quản lý khách, và cho người được mời làm khách.

※ Tính năng này dùng được từ Exment v7.3.1 trở lên.  
※ Ban đầu tính năng này tắt. Quản trị viên hệ thống bật "Khách (người bên ngoài)" trong "Cài đặt: Hệ thống" > "[Quản lý tính năng](/vi/feature)". Khi chưa bật, khách không thể đăng nhập (kể cả khách đã đăng ký).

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

### Chia sẻ từng bản ghi
Giống như với người dùng, bạn có thể chia sẻ từng bản ghi cho khách bằng "Chia sẻ" trên trang dữ liệu.

1. Thêm khách vào một nhóm vai trò có quyền "Xem" (chỉ dữ liệu của mình và dữ liệu được chia sẻ) trên bảng đó. Với bảng mà khách không thuộc nhóm vai trò nào, khách không xuất hiện trong danh sách người nhận chia sẻ.
2. Trong "Chia sẻ" trên trang dữ liệu, chọn khách ở mục "Xem" hoặc "Sửa".

- Khách chỉ thấy các bản ghi được chia sẻ. Các bản ghi khác của bảng vẫn bị ẩn.
- Bản ghi được chia sẻ với quyền "Sửa" thì khách có thể sửa.

- Khách đã quá ngày kết thúc, hoặc đã bị kết thúc, sẽ bị đăng xuất ở trang tiếp theo. Token API đã lấy trước đó cũng không dùng được nữa.
- Khách không nằm trong đối tượng của thông báo và quy trình của bảng dành cho "mọi người dùng".

## Mở màn hình khách
Chỉ quản trị viên hệ thống mở được màn hình khách.

1. Đăng nhập bằng quản trị viên hệ thống.
2. Mở "Cài đặt: Hệ thống" > "Khách" (với trang dùng từ phiên bản cũ thì nằm trong "Cài đặt quản trị"; URL là `/admin/guests`).

- "Khách" nằm ngay sau "Đồng bộ dữ liệu" trên menu. Chỉ hiện khi "Khách (người bên ngoài)" đang bật. Nếu không có trên menu, hãy lưu [Quản lý tính năng](/vi/feature), mục này sẽ được thêm vào cuối "Cài đặt: Hệ thống".
- Khi "Khách (người bên ngoài)" đang tắt, mở URL sẽ trả về 404.

Phía trên màn hình có "Mời khách", "Quy tắc cho khách" và "Chuyển người dùng thành khách". Bên dưới có 3 tab: "Khách", "Lời mời" và "Lịch sử".

<!-- Ảnh màn hình: menu "Cài đặt: Hệ thống" > "Khách" (sau "Đồng bộ dữ liệu") -->
<!-- Ảnh màn hình: toàn bộ màn hình khách (3 biểu mẫu phía trên và các tab "Khách", "Lời mời", "Lịch sử") -->

## Mời khách (quản trị viên hệ thống)
1. Trong "Mời khách" của màn hình khách, nhập:
   - Địa chỉ email (bắt buộc)
   - Công ty
   - Lý do mời
   - Được đăng nhập đến (để trống là 90 ngày): để trống thì là 90 ngày kể từ ngày người đó trở thành khách.
2. Nhấn "Gửi lời mời".
3. Lời mời hiện trong tab "Lời mời" với trạng thái "Đang chờ".

- Liên kết trong email dùng được một lần, trong 7 ngày.
- Nếu mời lại cùng một địa chỉ email, liên kết trước sẽ không dùng được nữa.
- Không mời được địa chỉ email đã là người dùng (chữ hoa và chữ thường được coi là cùng một địa chỉ). Để chuyển người dùng thành khách, hãy dùng "Chuyển người dùng thành khách" ở dưới.
- Lời mời đang chờ có thể hủy bằng nút "Hủy" trong tab "Lời mời". Liên kết sẽ không dùng được nữa.

Trạng thái của lời mời:

| Trạng thái | Ý nghĩa |
|---|---|
| Đang chờ | Liên kết chưa được dùng |
| Đã nhận | Khách đã đăng ký xong |
| Hết hạn | Đã quá 7 ngày |
| Đã hủy | Đã bị hủy, hoặc đã gửi lời mời mới đến cùng địa chỉ |

Tab "Lời mời" cũng hiện các dòng có nhãn "Đặt mật khẩu". Đó là liên kết được gửi khi chuyển người dùng thành khách (xem "Người chỉ đăng nhập bằng SSO hoặc LDAP" ở dưới).

<!-- Ảnh màn hình: các ô nhập của "Mời khách" -->
<!-- Ảnh màn hình: tab "Lời mời" (trạng thái, và dòng có nhãn "Đặt mật khẩu") -->

## Nhận lời mời (khách)
1. Mở liên kết trong email mời. Không cần đăng nhập.
2. Màn hình hiện "Bạn được mời làm khách. Hãy chọn tên và mật khẩu." Nhập tên của bạn và nhập mật khẩu 2 lần. Mật khẩu theo quy định mật khẩu của trang.
3. Đánh dấu "Tôi đồng ý với quy định" rồi nhấn "Bắt đầu".
4. Bạn quay lại màn hình đăng nhập. Hãy đăng nhập bằng địa chỉ email và mật khẩu.

- Khi "Bắt buộc xác thực hai yếu tố cho khách" đang bật (ban đầu là bật), mỗi lần đăng nhập bạn nhập mã được gửi qua email. Kể cả khi trang dùng Google Authenticator, khách luôn nhận mã qua email. Xem [Đăng nhập (xác thực 2 yếu tố)](/vi/login_2factor).

<!-- Ảnh màn hình: màn hình của liên kết mời (tên, mật khẩu, quy định, "Bắt đầu") -->

## Quy tắc cho khách (quản trị viên hệ thống)
Đặt trong "Quy tắc cho khách" của màn hình khách rồi nhấn "Lưu". Dòng phía trên hiện "Khách hiện tại: ○, lời mời đang chờ: ○ / tối đa ○".

| Mục | Ý nghĩa | Ban đầu |
|---|---|---|
| Tên miền email được mời | Mỗi dòng một tên miền. Khi có, chỉ người thuộc các tên miền này (và tên miền con) mới làm khách được | Trống (mọi tên miền) |
| Tên miền email không được mời | Mỗi dòng một tên miền, ví dụ tên miền của công ty bạn | Trống |
| Số khách tối đa | Khách không tính vào số người dùng | Trống (bằng số người dùng) |
| Số ngày không đăng nhập thì kết thúc khách | Khách không đăng nhập trong số ngày này sẽ bị kết thúc bởi tác vụ hằng đêm. 0: không bao giờ | 90 |
| Bắt buộc xác thực hai yếu tố cho khách | Mỗi lần đăng nhập, khách nhập mã gửi qua email, kể cả khi trang không dùng xác thực hai yếu tố | Bật |

- Tên miền và giới hạn được kiểm tra khi mời, khi chuyển người dùng thành khách, và khi khôi phục khách đã kết thúc. Khi gia hạn, chỉ kiểm tra tên miền. Tên miền được kiểm tra lại khi nhận lời mời.
- Giới hạn tính bằng số khách hiện tại cộng số lời mời đang chờ (không tính liên kết "Đặt mật khẩu").
- Số ngày không đăng nhập tính từ lần đăng nhập cuối; với khách chưa từng đăng nhập thì tính từ ngày trở thành khách. Sau khi gia hạn hoặc khôi phục, tính từ ngày đó.

<!-- Ảnh màn hình: các ô nhập của "Quy tắc cho khách" và dòng hiện số lượng -->

## Tab "Khách": gia hạn, khôi phục, kết thúc (quản trị viên hệ thống)
Tab "Khách" hiện tên (địa chỉ email), công ty và "Được đăng nhập đến". Khách đã kết thúc có "(đã kết thúc)".

Mỗi khách có các nút sau:

| Nút | Tác dụng |
|---|---|
| Chuyển thành người dùng | Chuyển khách thành người dùng thường (xem "Chuyển khách thành người dùng" ở dưới) |
| Kết thúc ngay | Đặt ngày kết thúc là bây giờ. Từ trang tiếp theo, khách không đăng nhập được (chỉ với khách chưa kết thúc) |
| Gia hạn | Đặt ngày kết thúc muộn hơn (khách chưa kết thúc) |
| Khôi phục (đặt hạn mới) | Khôi phục khách đã kết thúc với hạn mới. Khách đăng nhập lại được |
| Gửi lại liên kết đặt mật khẩu | Chỉ hiện với khách chưa có mật khẩu Exment (chỉ dùng SSO hoặc LDAP, chưa kết thúc). Gửi liên kết mới qua email (xem "Người chỉ đăng nhập bằng SSO hoặc LDAP" ở dưới) |

Cách gia hạn hoặc khôi phục:

1. Nhấn "Gia hạn" (với khách đã kết thúc: "Khôi phục (đặt hạn mới)").
2. Chọn "Hạn mới" (bắt buộc). Ban đầu là 90 ngày sau hạn hiện tại (hoặc sau hôm nay nếu đã quá hạn). Hạn mới phải sau ngày mai.
3. Nhập "Lý do" (bắt buộc).
4. Nhấn lại "Gia hạn" ("Khôi phục (đặt hạn mới)").

- Email báo 7 ngày trước khi hết hạn sẽ được gửi lại trước hạn mới.
- Khi gia hạn và khi khôi phục, tên miền theo "Quy tắc cho khách" hiện tại được kiểm tra. Khách có tên miền nay không được mời thì không gia hạn được (hiện "Người thuộc tên miền "…" không thể làm khách theo quy tắc cho khách.").
- Giới hạn chỉ được kiểm tra khi khôi phục.
- Khách đã khôi phục sẽ không bị tác vụ hằng đêm kết thúc cho đến khi "Số ngày không đăng nhập thì kết thúc khách" lại trôi qua kể từ ngày khôi phục.
- Việc gia hạn, khôi phục và kết thúc được ghi trong tab "Lịch sử".

<!-- Ảnh màn hình: tab "Khách" ("Chuyển thành người dùng", "Kết thúc ngay", "Gia hạn") -->
<!-- Ảnh màn hình: khi mở "Gia hạn" (hạn mới, lý do) -->
<!-- Ảnh màn hình: "Khôi phục (đặt hạn mới)" của khách đã kết thúc -->

## Tab "Lịch sử" (quản trị viên hệ thống)
Lịch sử chuyển đổi giữa khách và người dùng, gia hạn, khôi phục và kết thúc khách. Hiện 300 mục mới nhất, mới nhất ở trên.

| Cột | Ý nghĩa |
|---|---|
| Khi nào | Ngày giờ |
| Tên | Về ai |
| Việc đã làm | "Người dùng → khách", "Khách → người dùng", "Đã gia hạn (hạn mới)", "Đã kết thúc" hoặc "Đã gửi liên kết mật khẩu". Khi khôi phục có thêm "đã khôi phục" |
| Ai làm | Người thực hiện. "(tự động)" khi tác vụ hằng đêm kết thúc khách |
| Lý do | Lý do đã nhập |

- Thay đổi nhóm vai trò cũng được ghi trong lịch sử thay đổi quyền.

<!-- Ảnh màn hình: tab "Lịch sử" (nên có một dòng "(tự động)") -->

## Thông báo trước khi hết hạn và tác vụ hằng đêm
Mỗi đêm lúc 4:25, tác vụ "Khách: báo trước khi hết hạn, kết thúc khách không đăng nhập" chạy.

- 7 ngày trước ngày kết thúc của khách, người đã mời được báo qua email (mỗi hạn một lần; sau khi gia hạn sẽ được báo lại). Khi không có người mời, hoặc người đó không còn, quản trị viên hệ thống được báo.
- Khách không đăng nhập trong "Số ngày không đăng nhập thì kết thúc khách" sẽ bị kết thúc. Việc này được ghi trong tab "Lịch sử" với "(tự động)".

Tác vụ này cần cài đặt tác vụ định kỳ (cron). Xem [Tác vụ định kỳ](/vi/scheduled_jobs). Lệnh là `php artisan exment:guest-daily`. Khi "Khách (người bên ngoài)" đang tắt, tác vụ không làm gì.

## Chuyển người dùng thành khách (quản trị viên hệ thống)
Chuyển một người thành khách, ví dụ người đã nghỉ việc và nay làm theo hợp đồng.

1. Trong "Chuyển người dùng thành khách" của màn hình khách, nhập địa chỉ email hoặc mã người dùng rồi nhấn "Kiểm tra".
2. Trang tiếp theo hiện những gì người đó đang có. Với mỗi mục, chọn cách xử lý ở cột "Sau khi chuyển".
3. Nếu có mục chọn "Chuyển cho người khác", nhập địa chỉ email hoặc mã người dùng vào "Người dùng nhận" (một người khác, không phải khách).
4. Nhập "Lý do" (bắt buộc). Có thể nhập thêm công ty và "Được đăng nhập đến" (để trống là 90 ngày).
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
- Việc chuyển được ghi trong tab "Lịch sử".

Không chuyển được khi người dùng là:

- Quản trị viên hệ thống (hãy gỡ họ khỏi quản trị viên hệ thống trong cài đặt hệ thống trước)
- Chính bạn
- Đã là khách
- Không hợp tên miền của "Quy tắc cho khách", hoặc khi số khách đã đạt giới hạn
- Người chỉ đăng nhập bằng SSO hoặc LDAP và không có địa chỉ email

<!-- Ảnh màn hình: trang kiểm tra của "Chuyển người dùng thành khách" (bảng Mục / Hiện tại / Sau khi chuyển) -->

### Người chỉ đăng nhập bằng SSO hoặc LDAP
Khách chỉ đăng nhập được bằng mật khẩu của Exment. Vì vậy, khi chuyển người chỉ đăng nhập bằng đăng nhập một lần (SSO) hoặc LDAP thành khách, một liên kết để đặt mật khẩu được gửi qua email.

1. Trang kiểm tra hiện "Người này chỉ đăng nhập bằng đăng nhập một lần (SSO) hoặc LDAP. …".
2. Sau khi nhấn "Chuyển thành khách", màn hình hiện "Đã chuyển thành khách. Đã gửi liên kết đặt mật khẩu qua email."
3. Người đó mở liên kết trong email. Liên kết dùng được 1 lần, trong 7 ngày.
4. Màn hình hiện "Hãy đặt mật khẩu để đăng nhập với tư cách khách." Nhập mật khẩu 2 lần, đánh dấu "Tôi đồng ý với quy định" rồi nhấn "Bắt đầu".
5. Đăng nhập bằng địa chỉ email và mật khẩu vừa đặt.

- Người không có địa chỉ email thì không chuyển được. Hãy nhập địa chỉ email trước.
- Nếu không gửi được email, màn hình hiện "Đã chuyển thành khách, nhưng không gửi được email có liên kết đặt mật khẩu." Việc chuyển đã xong. Hãy kiểm tra [cài đặt gửi email](/vi/mailsend_setting), rồi gửi lại liên kết theo các bước dưới đây.
- Khi khách kết thúc ("Kết thúc ngay", bị tác vụ hằng đêm kết thúc, hoặc chuyển lại thành người dùng), các liên kết chưa dùng sẽ không dùng được nữa. Liên kết của khách đã kết thúc không dùng được.

**Gửi lại liên kết** (khi không nhận được email, hoặc đã quá 7 ngày)

1. Trong tab "Khách", nhấn "Gửi lại liên kết đặt mật khẩu" ở dòng của người đó.
2. Màn hình hiện "Một liên kết mới sẽ được gửi và liên kết cũ sẽ không dùng được nữa. Gửi chứ?" Nhấn OK để gửi.
3. Liên kết mới (dùng được 1 lần, trong 7 ngày) được gửi qua email, liên kết cũ không dùng được nữa. Việc này được ghi trong tab "Lịch sử" với "Đã gửi liên kết mật khẩu".

- Không gửi được cho người đã có mật khẩu Exment, hoặc cho khách đã kết thúc (hiện "Người này không cần liên kết đặt mật khẩu").

<!-- Ảnh màn hình: nút "Gửi lại liên kết đặt mật khẩu" trong tab "Khách" và hộp thoại xác nhận -->
<!-- Ảnh màn hình: trang kiểm tra của người chỉ đăng nhập bằng SSO hoặc LDAP (thông báo về liên kết đặt mật khẩu) -->
<!-- Ảnh màn hình: màn hình của liên kết "Đặt mật khẩu" (mật khẩu 2 lần, quy định) -->

## Chuyển khách thành người dùng (quản trị viên hệ thống)
Chuyển khách thành người dùng thường, ví dụ người của đối tác đã vào công ty.

1. Trong tab "Khách", nhấn "Chuyển thành người dùng" ở dòng của người đó.
2. "Tên miền của địa chỉ email" được hiện. Hãy kiểm tra có phải của công ty không.
3. Đánh dấu nhóm vai trò và tổ chức sẽ cấp.
4. "Yêu cầu đặt mật khẩu mới ở lần đăng nhập sau" ban đầu là bật.
5. Nhập "Lý do" (bắt buộc) rồi nhấn "Chuyển thành người dùng".

- Thời hạn và giới hạn của khách được bỏ. Các nơi đã chia sẻ vẫn giữ nguyên.
- Mọi phiên đăng nhập bị đóng. Khi đăng nhập lại, người đó là người dùng.

<!-- Ảnh màn hình: trang "Chuyển khách thành người dùng" (tên miền, nhóm vai trò, tổ chức, lý do) -->

## Mẫu email
Dùng 3 mẫu email. Chúng được tạo vào lần đầu cần dùng. Có thể sửa nội dung ở màn hình [Mẫu thông báo](/vi/mail).

| Mẫu | Khi nào |
|---|---|
| Lời mời khách | Khi gửi lời mời |
| Khách: đặt mật khẩu | Khi chuyển người chỉ đăng nhập bằng SSO hoặc LDAP thành khách |
| Khách sắp hết hạn | 7 ngày trước ngày kết thúc của khách, gửi cho người đã mời |

- Nội dung email mời và email đặt mật khẩu (có liên kết) không được lưu trong lịch sử gửi email.
- Để gửi email, cần [cài đặt gửi email](/vi/mailsend_setting).

## Giới hạn
- Chỉ quản trị viên hệ thống mời, chuyển, gia hạn và kết thúc khách.
- Khách luôn có ngày kết thúc. Không tạo được khách không có hạn.
- Khách chỉ đăng nhập được bằng mật khẩu của Exment.
- Mã xác thực hai yếu tố của khách luôn được gửi qua email.
- Khách không tạo được khóa API hay mật khẩu ứng dụng.
- Khi cài đặt máy chủ `EXMENT_GUEST_MAX` (trong `.env`) có một số, "Số khách tối đa" không thể lớn hơn số đó.

## Sự cố thường gặp
| Sự cố | Cần kiểm tra |
|---|---|
| "Địa chỉ email này đã là người dùng" | Không mời được người dùng. Hãy dùng "Chuyển người dùng thành khách" ở trên |
| "Người thuộc tên miền "…" không thể làm khách theo quy tắc cho khách" | Tên miền trong "Quy tắc cho khách" |
| "Số khách đã đạt giới hạn (○)" | Kết thúc khách không còn cần, hủy lời mời đang chờ, hoặc đổi giới hạn |
| Mở liên kết mời thì hiện "Không thể dùng liên kết mời này" | Đã dùng, đã quá 7 ngày, hoặc đã hủy. Hãy gửi lời mời mới. Khi "Khách (người bên ngoài)" đang tắt cũng hiện như vậy |
| Khách thấy "Hiện không thể đăng nhập với tư cách khách, hoặc đã hết hạn" | "Khách (người bên ngoài)" có đang bật không? Đã quá ngày kết thúc chưa (có thể khôi phục trong tab "Khách")? Khách có đăng nhập bằng SSO hay LDAP không? |
| "Hạn mới phải sau ngày mai." | Khi gia hạn hoặc khôi phục, chọn hạn mới sau ngày mai |
| "Người này không có địa chỉ email nên không gửi được liên kết đặt mật khẩu." | Hãy nhập địa chỉ email cho người đó trước |
| Liên kết mời trả về 429 | Đã mở nhiều lần trong thời gian ngắn. Hãy đợi 1 phút |
| Màn hình khách trả về 404 | "Khách (người bên ngoài)" có đang bật không? |
| Màn hình khách trả về 403 | Bạn có đăng nhập bằng quản trị viên hệ thống không? |
| Không có "Khách" trên menu | "Khách (người bên ngoài)" có đang bật không? Lưu [Quản lý tính năng](/vi/feature) để thêm vào menu |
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
- [Cài đặt gửi email](/vi/mailsend_setting)
- [Tác vụ định kỳ](/vi/scheduled_jobs)
- [Cài đặt hệ thống](/vi/system_setting)
