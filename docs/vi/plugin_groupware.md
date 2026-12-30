# Groupware (plugin chính thức)
"Groupware" là **plugin chính thức** cho phần groupware của Exment. Miễn phí.  
Trang này dành cho quản trị viên hệ thống cài đặt và thiết lập Groupware, và cho người dùng dùng web mail, Office, trò chuyện và lịch. Các chức năng hiện có như sau.

- **Web mail**: phần mềm email trên trình duyệt, như Outlook hay Gmail
- **Office**: xem và sửa tệp Word (.docx), Excel (.xlsx), PowerPoint (.pptx) bằng Office chạy trên trình duyệt ([ibisOffice](https://github.com/ibisjp/ibis-office) của ibis inc.)
- **Trò chuyện**: nói chuyện trong phòng nhóm hoặc phòng 2 người. Có cả cuộc gọi thoại tối đa 4 người (bật trong Quản lý tính năng)
- **Lịch**: xem lịch của mình, của người khác và của tổ chức; tạo sự kiện của mình. Đặt được cả phòng và thiết bị (bật trong Quản lý tính năng)
- **Liên kết lịch**: xuất lịch của mình bằng ICS. Đọc lịch khác (URL ICS, Google Calendar, lịch của Microsoft 365)

- Mã nguồn và tài liệu: [exceedone/exment-plugins (groupware)](https://github.com/exceedone/exment-plugins/tree/main/groupware)
- Giấy phép: GPL-3.0 (giống Exment). ibisOffice là AGPL-3.0-only ([Giấy phép của ibisOffice](/vi/plugin_groupware)).
- Tên trong danh sách plugin: Exment Plugin Groupware. Tên nội bộ là `ExmentGroupware`, URL là `/plugins/exment_groupware`.

<!-- Ảnh màn hình: web mail (img/plugin_groupware/gw_mail.png) và tệp mở bằng Office (img/plugin_groupware/gw_office.png). Thêm sau -->

## Web mail
Exment không có máy chủ email. Giống Outlook, nó kết nối với máy chủ email công ty đang dùng qua **IMAP** (nhận) và **SMTP** (gửi). Email vẫn nằm trên máy chủ, nên dùng song song được với Outlook và ứng dụng email trên điện thoại. Email không được sao chép vào Exment.

- Thư mục, danh sách (mới nhất trước, 50 thư một trang), khung đọc, tìm kiếm (tiêu đề, người gửi, người nhận, nội dung; tiếng Nhật cũng được), lọc chưa đọc / gắn cờ, gắn cờ, di chuyển (kéo vào thư mục cũng được), thư rác, xóa vào thùng rác, tạo thư mục
- Soạn mới, trả lời, trả lời tất cả, chuyển tiếp (kèm tệp đính kèm), Cc/Bcc, đính kèm (tối đa 25MB một thư), định dạng đơn giản, chữ ký, nháp. `Ctrl+Enter` để gửi
- Một người dùng được nhiều tài khoản. Số thư chưa đọc của hộp thư đến được kiểm tra mỗi phút.
- Đọc được nguyên email tiếng Nhật (ISO-2022-JP, Shift_JIS).

| Dịch vụ | Đăng nhập | Máy chủ |
| --- | --- | --- |
| Xserver | Mật khẩu (tên người dùng là địa chỉ email) | `sv****.xserver.jp`, IMAP 993 / SMTP 465 (SSL) |
| KAGOYA | Mật khẩu (tên người dùng là tên tài khoản email) | IMAP `m***.kagoya.net` 993, SMTP `smtp.kagoya.net` 465 (SSL) |
| Microsoft 365 | Đăng nhập bằng Microsoft (OAuth 2.0) | `outlook.office365.com` 993, `smtp.office365.com` 587 (STARTTLS) |
| Gmail / Google Workspace | Đăng nhập bằng Google (OAuth 2.0), hoặc mật khẩu ứng dụng | `imap.gmail.com` 993, `smtp.gmail.com` 465 |
| Khác | Mật khẩu | Máy chủ IMAP / SMTP nào cũng được |

### Khi dùng Microsoft 365 và Google
Quản trị viên hệ thống đăng ký ứng dụng một lần và nhập thông tin đó vào cài đặt của plugin ("Cài đặt quản trị" → "Plugin" → "Exment Plugin Groupware" → "Cài đặt"). Màn hình cài đặt hiện redirect URI cần đăng ký (`…/plugins/exment_groupware/mail/oauth/callback`).

- Microsoft: tạo web app ở "App registrations" của Azure portal. Cần các quyền ủy quyền `IMAP.AccessAsUser.All`, `SMTP.Send` của Office 365 Exchange Online, và `offline_access openid email profile`. Ngoài ra, quản trị viên tenant phải cho phép xác thực SMTP (SMTP AUTH) cho người dùng đó.
- Google: tạo OAuth client ID (web application) trên Google Cloud console. Scope là `https://mail.google.com/`. Với Google Workspace dùng trong nội bộ công ty, đặt ứng dụng là "Internal" (nội bộ) thì không cần Google thẩm định.

### Cách dùng
1. Mở "Thư" trên menu bên trái (hoặc `/plugins/exment_groupware/mail`).
2. Bấm "Thêm tài khoản" và chọn dịch vụ.
3. Với Xserver, KAGOYA và dịch vụ khác, nhập mật khẩu. Với Microsoft 365 và Google, bấm "Đăng nhập" rồi đăng nhập ở màn hình của từng dịch vụ.

### An toàn
- Mật khẩu và token được mã hóa bằng khóa ứng dụng (`APP_KEY`) rồi mới lưu.
- Với email HTML, các phần nguy hiểm được loại bỏ trên máy chủ, và email được hiển thị trong khung không chạy script. Ảnh bên ngoài không được tải cho đến khi bấm "Hiển thị hình ảnh".
- Chỉ kết nối được tới cổng email của địa chỉ trên Internet. Khi kết nối với máy chủ email trong mạng nội bộ, quản trị viên bật "Cho phép máy chủ thư trong mạng nội bộ" trong cài đặt.

## Office
### Tệp của chia sẻ tệp
Khi hiển thị tệp Word, Excel, PowerPoint trong [chia sẻ tệp](/vi/file_server), nút "Mở trong Office" hiện ra.

- Bấm thì trình soạn thảo mở ở tab mới. **Lưu** sẽ lưu thành phiên bản mới của tệp (phiên bản trước còn trong lịch sử phiên bản).
- Trong lúc mở để sửa, tệp ở trạng thái **check out**, người khác không sửa được. Đóng trình soạn thảo thì check in. Với người chỉ có quyền xem, hoặc với tệp người khác đang check out, tệp mở ở chế độ chỉ đọc.
- Nếu trong lúc sửa người khác đã lưu thì việc lưu bị từ chối, nên nội dung không bị ghi đè làm mất.
- Khi máy chủ không có LibreOffice, trình soạn thảo được nhúng ở chế độ chỉ đọc vào phần xem trước trên màn hình của tệp. **Không cần LibreOffice** (ibisOffice chạy trong trình duyệt).
- Bấm nút đóng (×) ở góc trên bên phải thì check in và rời trình soạn thảo. Tab đã mở bằng "Mở trong Office" được đóng; nếu không thì quay về màn hình của tệp (từ 0.4.4). Phần xem trước không có nút đóng.
- **Tệp không có nội dung** (0 byte, ví dụ tệp tạo bằng "New → Word document" của Windows) được mở như một tài liệu mới thuộc loại theo phần mở rộng (docx, xlsx, pptx). Khi lưu, nó thành tài liệu thật mang tên đó (từ 0.4.4; trước đó được mở như bảng tính).

### Tệp đính kèm của dữ liệu
Tệp Word, Excel, PowerPoint đính kèm vào dữ liệu cũng xem được bằng Office trên trình duyệt (như tệp của công việc, wiki, dự án trong Quản lý dự án). Phần này chạy được cả khi không dùng chia sẻ tệp.

- Chỉ người tải xuống được tệp đó mới xem được.
- Người sửa được dữ liệu đó sẽ thấy "Sửa". Lưu thì nội dung tệp đính kèm được cập nhật, URL không đổi. Trên dữ liệu có bình luận ghi người đã sửa, kèm liên kết đến nội dung trước.
- Với Exment v7.2.1 trở đi, nội dung trước được giữ làm "Các phiên bản cũ" của tệp đính kèm ("Phiên bản n") ([thay thế và phiên bản cũ](/vi/data_details)). Mỗi tệp đính kèm giữ tối đa 10 bản (`EXMENT_DOCUMENT_VERSION_LIMIT`). Vượt quá thì bản cũ nhất bị xóa trước, và khi xóa tệp đính kèm thì các bản này cũng bị xóa theo.
- Với Exment cũ hơn, nội dung trước được giữ thành tệp riêng, chỉ mở được từ liên kết trong bình luận. Xóa tệp đính kèm thì tệp này cũng không bị xóa.
- Chỉ sửa được tệp đính kèm (giá trị của cột tệp không thuộc đối tượng). Với site có `EXMENT_FILE_DELETE_USERONLY` là `true`, chỉ người đã tải tệp lên mới sửa được. Dung lượng lưu được tối đa 50MB (nếu giới hạn tải lên của Exment nhỏ hơn thì theo giới hạn đó).

### Tải phông chữ
Khi mở Office lần đầu, ibisOffice đề nghị tải khoảng 100MB phông chữ (phông tiếng Nhật như BIZ UD Gothic / Mincho, IPAmj Mincho và Add Character GJ Mincho của Cơ quan Kỹ thuật số cho chữ Hán hiếm và tên người; và Noto CJK tiếng Hàn). Các phông này giúp tài liệu hiển thị và in đúng như lúc được tạo, kể cả trên máy tính không có các phông đó.

- Không tải thì Office vẫn dùng được. Chữ được hiển thị bằng phông của máy tính nên bố cục có thể hơi khác. Có thể tải sau từ Help → Setup (セットアップ).
- Phông chữ được tải từ trang GitHub của ibisOffice (không phải từ máy chủ Exment) và chỉ được lưu trong trình duyệt (IndexedDB), theo từng trình duyệt và từng site. Không lưu gì trên máy chủ. Xóa dữ liệu của site trong trình duyệt thì phông chữ cũng bị xóa.

## Trò chuyện
Nói chuyện trong phòng nhóm hoặc phòng 2 người. Ban đầu không dùng. Khi bật **Trò chuyện** ở "Cài đặt quản trị" → "Quản lý tính năng", có thể mở từ "Trò chuyện" trong menu.

### Phù hợp với công ty nào
- Công ty muốn trao đổi nội bộ thoải mái hơn email, ngay trong Exment. Công ty không muốn để dữ liệu ở dịch vụ trò chuyện bên ngoài.

### Chức năng
- **Phòng**: với phòng nhóm, người tạo (chủ phòng) quyết định tên và thành viên. Ai cũng có thể rời phòng. Phòng 2 người: giữa 2 người chỉ có 1 phòng.
- **Tin nhắn**: xuống dòng, `code`, **chữ đậm**, liên kết. `@tên` hiện nổi bật với người đó, trong phòng nhóm cũng dùng được `@全員` (mọi người). Gửi bằng Ctrl+Enter.
- **Tệp**: đính kèm hoặc dán (tối đa 10 tệp, mỗi tệp tối đa 25 MB). Chỉ thành viên của phòng đó mới mở được.
- **Đã đọc và chưa đọc**: dưới tin nhắn của mình hiện "n người đã đọc", và danh sách phòng hiện số tin chưa đọc.
- **Thông báo**: tin nhắn 1-1, và tin nhắn có tên mình (hoặc `@全員`), sẽ làm chuông kêu. Nếu có Quản lý dự án (ExmentPM), thông báo cũng được gửi qua email hoặc Teams theo cài đặt "Thông báo" ở đó. Bằng "Tắt thông báo", có thể tắt thông báo của phòng đó.
- **Thời gian lưu**: chủ phòng có thể chọn thời gian lưu tin nhắn (30 ngày đến 5 năm, hoặc mãi mãi). Tin cũ được batch của plugin xóa mỗi 5 phút, cùng với tệp.
- **Cuộc gọi**: khi bật **Cuộc gọi** trong Quản lý tính năng, nút [Gọi] của phòng cho phép gọi thoại tối đa 4 người. Cũng có thể chia sẻ camera và màn hình. Các trình duyệt kết nối trực tiếp với nhau (WebRTC, có mã hóa), và không ghi âm. Cũng có thể bắt đầu cuộc gọi từ sự kiện trong lịch, trong phòng của những người tham dự sự kiện đó.

### Hoạt động và quyền
- Tin nhắn mới được kiểm tra mỗi 3 giây khi đang xem trang, mỗi 30 giây khi ở tab khác, và dừng sau 30 phút không thao tác. Không cần máy chủ mới (dùng được cả trên Exment SaaS).
- Chỉ thành viên mới đọc được phòng.
- Người dùng cần thuộc nhóm vai trò có quyền "Sử dụng/truy cập" plugin Groupware (nếu không sẽ là 403).

## Lịch
Tạo sự kiện của mình và xem lịch của người khác ngay trong Exment. Cũng có thể đặt phòng và thiết bị. Ban đầu chức năng này tắt. Hãy bật **Lịch** trong "Cài đặt quản trị" → "Quản lý tính năng", rồi mở từ "Lịch" trong menu.

### Lịch làm được gì
- **Cách xem**: theo ngày, tuần, tháng và danh sách. "Theo người" đặt lịch của nhiều người cạnh nhau (tối đa 20 người). Ngày lễ của Nhật Bản cũng được hiển thị.
- **Sự kiện**: tiêu đề, ngày giờ (hoặc cả ngày), địa điểm, ghi chú và người tham dự (tối đa 100 người).
- **Lặp lại**: mỗi ngày, ngày làm việc, mỗi tuần, mỗi tháng hoặc mỗi năm. Khi sửa hoặc xóa, chọn "Chỉ lần này" hoặc "Tất cả các lần".
- **Trả lời**: người tham dự trả lời "Tham dự", "Không tham dự" hoặc "Có thể".
- **Nhắc**: lúc bắt đầu, hoặc từ 5 phút đến 2 ngày trước, người tạo và người tham dự (trừ người đã trả lời "Không tham dự") được báo bằng chuông và email. Nếu có Quản lý dự án (ExmentPM), cách báo theo cài đặt thông báo của từng người ở đó.
- **Vấn đề của Quản lý dự án**: nếu có ExmentPM, có thể xem thời gian và hạn của các vấn đề trên lịch.
- **Cuộc gọi**: nếu cuộc gọi được bật trong Quản lý tính năng, có thể bắt đầu cuộc gọi từ một sự kiện.

### Cách dùng lịch
1. Nhấn "Sự kiện mới", hoặc nhấn vào chỗ trống trên lịch.
2. Nhập tiêu đề và thời gian; nếu cần, chọn người tham dự, phòng và nhắc.
3. Chọn "Phạm vi hiển thị" rồi lưu.

Chỉ người tạo sự kiện mới sửa hoặc xóa được sự kiện đó.

### Phạm vi hiển thị
| Phạm vi hiển thị | Người tạo và người tham dự | Những người khác |
| --- | --- | --- |
| Mọi người | Thấy tất cả | Thấy tất cả |
| Tổ chức | Thấy tất cả | Người thuộc tổ chức đã chọn thấy tất cả. Người khác chỉ thấy "Bận" |
| Chỉ người tham dự | Thấy tất cả | Chỉ thấy "Bận" |
| Chỉ hiển thị là bận | Thấy tất cả | Chỉ thấy "Bận" |

Với "Bận", chỉ thấy thời gian. Tiêu đề, địa điểm, ghi chú, người tham dự và phòng không hiển thị.

### Đặt phòng và thiết bị
1. Quản trị viên hệ thống đăng ký phòng và thiết bị (tên, loại, sức chứa, ghi chú) trong [Phòng] → [Danh sách phòng & thiết bị] của lịch.
2. Khi tạo sự kiện, chọn trong "Phòng & thiết bị" (tối đa 10 mục cho một sự kiện).
3. Nhấn [Phòng] để xem phòng nào trống và phòng nào đã được đặt trong ngày.

- Nếu trùng giờ với sự kiện khác, hệ thống báo trước khi lưu. Sau khi kiểm tra, vẫn có thể lưu.
- Để không cho lưu khi trùng, đặt "Khi phòng hoặc thiết bị bị trùng" trong cài đặt plugin thành "Không cho phép lưu".
- Với sự kiện lặp lại, việc trùng giờ được kiểm tra đến 1 năm sau.
- Với phòng không còn dùng, bỏ chọn "Đang dùng (có thể đặt)" trong danh sách. Các lần đặt trước vẫn còn.

## Liên kết lịch
Có thể xem lịch của mình bằng phần mềm lịch khác (xuất), và đọc lịch khác vào lịch của Exment. Ban đầu không dùng. Khi bật **Liên kết lịch (ICS)** ở "Cài đặt quản trị" → "Quản lý tính năng" (cần có lịch), nút [Liên kết] hiện trên thanh công cụ của lịch.

### Dữ liệu nào được đồng bộ theo hướng nào
| Hoạt động | Hướng | Nội dung | Khi nào |
| --- | --- | --- | --- |
| Xuất ICS | Exment → phần mềm lịch ("Thêm bằng URL" của Google Calendar, Outlook, iPhone, v.v.) | Sự kiện của người đó và sự kiện người đó tham gia. Từ 30 ngày trước đến 365 ngày sau. Sự kiện lặp lại được tách thành từng lần | Khi phần mềm đọc URL |
| Lịch khác (URL ICS) | Lịch khác → Exment | Sự kiện từ 30 ngày trước đến 180 ngày sau | Mỗi 15 phút, [Đọc ngay] |
| Google Calendar, lịch của Microsoft 365 | Google, Microsoft → Exment | Lịch chính của tài khoản đó (chỉ đọc) | Mỗi 15 phút, [Đọc ngay] |

- Sự kiện đã đọc được đưa vào như của người đó, và không sửa được trong Exment. Không ghi từ Exment sang lịch khác.
- Với người khác, theo cài đặt hiển thị của liên kết, chỉ hiện "Bận" (cài đặt ban đầu), hoặc hiện cả tiêu đề và địa điểm.
- Với URL xuất, chỉ thấy được những gì giống như khi người chưa đăng nhập xem lịch của người đó (sự kiện "Mọi người" thì có tiêu đề và địa điểm, còn lại là "Bận", v.v.).

### Cài đặt
1. Ở [Liên kết] → [Tạo địa chỉ] của lịch, tạo URL xuất (`https://(trang của bạn)/gw-calendar/ics/(token).ics`), rồi đăng ký vào phần mềm lịch.
2. Để đọc lịch khác, bấm [Thêm lịch] và nhập tên, URL ICS, cách hiển thị cho người khác (tối đa 10 lịch mỗi người).
3. Để đọc lịch Google và Microsoft, quản trị viên hệ thống đăng ký ứng dụng với Google và Microsoft, rồi nhập client ID và secret vào cài đặt của plugin ("Lịch: đọc Google Calendar", v.v.). Người dùng đăng nhập bằng [Kết nối Google] hoặc [Kết nối Microsoft].

### Khoảng thời gian và chạy bằng tay
- Lịch khác được đọc mỗi 15 phút, lệch nhau một chút (bằng batch của plugin `php artisan exment:batch --name=ExmentGroupware --param1=calendar`, và sau khi mở màn hình lịch). Để đọc ngay, bấm [Đọc ngay].
- Với Google, chỉ đọc những gì đã thay đổi.

### Khi xung đột và khi bị xóa
- Lịch khác là bản gốc. Sự kiện bị xóa ở lịch khác cũng sẽ biến mất khỏi Exment ở lần đọc sau.
- Khi không đọc được, lý do được ghi vào liên kết đó, và lần sau sẽ chờ lâu hơn rồi mới đọc (tối đa 4 giờ). Lịch không đọc được sẽ không làm màn hình bị lỗi.

### Cách dừng và log
- Để dừng 1 lịch, xóa liên kết đó trên màn hình [Liên kết]. Khi không muốn URL xuất bị người khác biết nữa, cũng xử lý trên màn hình [Liên kết].
- Để dừng tất cả, tắt "Liên kết lịch (ICS)" trong Quản lý tính năng.
- Đọc được hay không được hiện theo từng liên kết trên màn hình [Liên kết].

### Khóa và quyền
- URL của lịch khác và token của Google, Microsoft được mã hóa khi lưu, và không hiện trên màn hình và log (màn hình chỉ hiện tên host).
- Chỉ yêu cầu quyền `calendar.readonly` với Google, và `Calendars.Read`, `offline_access` với Microsoft (chỉ đọc).
- Lịch khác chỉ được đọc qua cổng 80, 443, 8080, 8443 của địa chỉ trên Internet. Không đi qua proxy HTTP.
- URL xuất có thể không chạy khi có cache route (`php artisan route:cache`). Exment không dùng cache route. Nếu có, hãy xóa bằng `php artisan route:clear`.

## Quản lý tính năng (Exment v7.2.1 trở đi)
- Web mail hiện thành "Thư" (`exment_groupware.mail`) trong "Cài đặt quản trị" → "[Quản lý tính năng](/vi/feature)". Quản trị viên hệ thống chọn sử dụng / không sử dụng và các nhóm vai trò được dùng.
- Với site đã cài plugin này từ trước, sau khi cập nhật vẫn là "Sử dụng". **Site cài mới bắt đầu từ "Không sử dụng"**. Hãy đặt "Thư" thành "Sử dụng" trong Quản lý tính năng (trong lúc "Không sử dụng", màn hình email trả về 404).
- Office theo cài đặt của tính năng chia sẻ tệp. Khi chia sẻ tệp là "Không sử dụng", không dùng được "Mở trong Office" của chia sẻ tệp.
- Lịch hiện thành "Lịch"; liên kết với lịch khác là một tính năng riêng. Cả hai bắt đầu từ "Không sử dụng".

## Yêu cầu
- Exment 7.2 trở lên và PHP 8.2 trở lên (Groupware 0.6.5 trở lên).
- Để mở tệp của chia sẻ tệp, cần Exment có chia sẻ tệp (v7.2.1 trở đi). Nếu không có, chỉ riêng phần đó không chạy.
- Để cài ibisOffice, cần extension `zip` của PHP và thư mục `public/` của site ghi được (khoảng 125MB).
- Để dùng Office, cần trình duyệt có WebGPU (Chrome, Edge, hoặc Safari 26 trở lên) và site chạy HTTPS.
- Không cần LibreOffice hay Docker. Chạy được cả trên máy chủ thuê như XServer (máy chủ chỉ trao tệp, còn Office chạy trong trình duyệt).

## Cài đặt
1. Cài plugin. Với Exment v7.2.1 trở đi thì từ "Quản lý tính năng", với bản cũ hơn thì tải lên tệp zip. Chi tiết vui lòng xem [Plugin chính thức](/vi/plugin_official).
2. Để dùng Office, mở màn hình của plugin (`/plugins/exment_groupware`) bằng quản trị viên hệ thống và bấm "Cài đặt ibisOffice 0.8.9". Bản phát hành của ibisOffice (khoảng 40MB, giải nén thành 125MB) được tải về, được kiểm tra có khớp SHA-256 đã định không, rồi được đặt vào `public/vendor/exment_groupware/ibisoffice/` của site.

Khi có nhiều máy chủ web, hoặc không ghi được vào `public/`, hãy công khai bản phát hành đã giải nén ở nơi khác. Sau đó nhập URL của thư mục có `index.html` vào "Vị trí ibisOffice (URL)" trong cài đặt của plugin.

### Thiết lập máy chủ web
Trình soạn thảo có dung lượng lớn (`.wasm` là 92MB, nén gzip còn khoảng 24MB). Nếu gửi ở dạng nén và để trình duyệt lưu cache, việc tải về chỉ diễn ra lần đầu. Nếu không thiết lập, mỗi lần mở có thể phải chờ khoảng 10 giây.

**Apache (cả máy chủ thuê như XServer)**
- Từ 0.4.4, khi cài, plugin tạo các bản sao `.gz` của các tệp lớn và tệp `public/vendor/exment_groupware/ibisoffice/.htaccess`. Trong `.htaccess` có: kiểu MIME của `.wasm`, cache 1 năm, và gửi bản sao `.gz` cho trình duyệt nhận được gzip (khi không có bản sao thì nén bằng `mod_deflate`).
- Mọi thiết lập đều nằm trong `IfModule`, nên thiết lập của module không có sẽ được bỏ qua. Vì vậy, chỉ cần kiểm tra `.htaccess` có hiệu lực (`AllowOverride All`; `.htaccess` của chính Exment cũng cần điều này).
- Với ibisOffice đã cài bằng 0.4.3 trở về trước, sau khi cập nhật lên 0.4.4, hãy cài lại lần nữa trên màn hình của plugin thì các bản sao và `.htaccess` sẽ được tạo.

**nginx**
nginx không đọc `.htaccess`. Hãy thêm nội dung sau vào thiết lập của site rồi nạp lại thiết lập.

```nginx
# Trong server { } của site, trước location /
location ^~ /vendor/exment_groupware/ibisoffice/ {
    gzip_static on;            # gửi bản sao .gz đã ghi khi cài
    gzip on;                   # tệp không có bản sao thì nén tại chỗ
    gzip_types application/wasm text/javascript application/javascript text/css application/json image/svg+xml;
    types { application/wasm wasm; }
    expires 1y;
    add_header Cache-Control "public, max-age=31536000, immutable" always;
    # viết add_header trong location thì các add_header của server { } bị mất, nên viết lại
    add_header X-Frame-Options SAMEORIGIN always;
    add_header X-Content-Type-Options nosniff always;
    add_header Referrer-Policy strict-origin-when-cross-origin always;
    try_files $uri =404;
}
```

**Với mọi máy chủ web**
- **Đặt X-Frame-Options là `SAMEORIGIN`, không phải `DENY`.** Trình soạn thảo được hiển thị trong `iframe` của cùng site, nên với `DENY` trình duyệt từ chối hiển thị (màn hình vẫn trống). `frame-ancestors` của Content-Security-Policy cũng đặt là `'self'`.
- Site có đặt Content-Security-Policy cần `script-src 'self' 'wasm-unsafe-eval'`.
- Không cần header COOP và COEP.

## Giấy phép của ibisOffice
ibisOffice là phần mềm của ibis inc., có giấy phép kép: AGPL-3.0-only và giấy phép thương mại. Plugin này chạy ibisOffice nguyên bản phát hành (không sửa đổi) trong một khung riêng, và không chứa ibisOffice trong plugin (tải về từ bản phát hành của ibis). Màn hình của trình soạn thảo và màn hình của plugin có hiển thị "Powered by ibisOffice".

## Sự cố thường gặp
| Triệu chứng | Cần kiểm tra |
| --- | --- |
| Màn hình email trả về 404 | Đã đặt "Thư" thành "Sử dụng" trong Quản lý tính năng chưa (site cài mới bắt đầu từ "Không sử dụng") |
| Không đăng nhập được bằng Microsoft 365 hoặc Google | Đã đăng ký ứng dụng trong cài đặt của plugin chưa. Redirect URI có khớp với URI hiện trên màn hình cài đặt không |
| Không gửi được bằng Microsoft 365 | Quản trị viên tenant đã cho phép xác thực SMTP (SMTP AUTH) cho người dùng đó chưa |
| Không kết nối được tới máy chủ email nội bộ | Đã bật "Cho phép máy chủ thư trong mạng nội bộ" trong cài đặt chưa |
| "Mở trong Office" không hiện hoặc không mở được | Chia sẻ tệp có đang "Sử dụng" không. Đã cài ibisOffice chưa. Có đang dùng site HTTPS và trình duyệt có WebGPU không |
| Màn hình trình soạn thảo vẫn trống | X-Frame-Options có đang là `DENY` không (đặt thành `SAMEORIGIN`). `frame-ancestors` và `script-src 'wasm-unsafe-eval'` của CSP |
| Mỗi lần mở phải chờ khoảng 10 giây | Bật nén và cache ở [Thiết lập máy chủ web](/vi/plugin_groupware) |

## Mục liên quan
- [Plugin chính thức](/vi/plugin_official)
- [Chia sẻ tệp](/vi/file_server)
- [README (GitHub)](https://github.com/exceedone/exment-plugins/blob/main/groupware/README.md)

## Trang tiếp theo
[Công cụ SNS](/vi/plugin_sns)
