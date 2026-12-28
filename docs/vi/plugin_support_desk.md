# Bộ phận hỗ trợ (plugin chính thức)
"Bộ phận hỗ trợ" là **plugin chính thức** của Exment dành cho hỗ trợ IT và help desk. Yêu cầu từ khách hàng (email, biểu mẫu tiếp nhận, điện thoại) và sự cố phát hiện qua giám sát hay nhật ký lỗi được quản lý bằng "phiếu" (ticket), và **tình hình xử lý được chia sẻ với khách hàng mà không cần đăng nhập**. Miễn phí.  
Trang này dành cho quản trị viên hệ thống cài đặt và thiết lập Bộ phận hỗ trợ, và cho người phụ trách xử lý phiếu hằng ngày.

- Mã nguồn và tài liệu: [exceedone/exment-plugins (support-desk)](https://github.com/exceedone/exment-plugins/tree/main/support-desk)
- Giấy phép: GPL-3.0 (giống Exment)
- Tên trong danh sách plugin: Exment Plugin Support Desk（サポートデスク）. Tên nội bộ là `ExmentSupportDesk`, URL là `/plugins/exment_support_desk`.

![Hộp tiếp nhận của người phụ trách](../ja/img/plugin_support_desk/sd_desk.png)

## Chức năng
| Lĩnh vực | Chức năng |
| --- | --- |
| Màn hình người phụ trách | **Hộp tiếp nhận** riêng (3 cột: loại hộp tiếp nhận và số lượng, danh sách phiếu, hội thoại và các mục). Chuyển phiếu không tải lại trang. Phím tắt (`J`/`K` lên/xuống, `R` trả lời, `N` ghi chú nội bộ, `Ctrl+Enter` gửi, `A` giao cho mình, `E` giải quyết, `?` danh sách), tự lưu nháp, chế độ tối, giao diện điện thoại |
| Tiếp nhận | **Email** (nhận qua IMAP mỗi 5 phút; hỗ trợ ISO-2022-JP, Shift_JIS, tệp đính kèm), **biểu mẫu tiếp nhận** (không cần đăng nhập, gợi ý FAQ trước), **điện thoại / đến trực tiếp** (người phụ trách nhập), **giám sát / nhật ký lỗi** (API; lỗi giống nhau gộp thành 1 phiếu và đếm số lần), **hạn của tài sản IT** (tự tạo phiếu khi hạn bảo trì, giấy phép, tên miền, chứng chỉ đến gần) |
| Trao đổi | Câu trả lời gửi khách hàng đến qua email; khi khách trả lời email đó, nội dung được thêm vào cùng phiếu. Phần trích dẫn được tự bỏ. **Ghi chú nội bộ** không hiện cho khách hàng. **Mẫu trả lời** và **gợi ý tri thức** hiện bên cạnh ô trả lời |
| Tránh xử lý trùng | Khi người phụ trách khác đang nhập câu trả lời cho cùng phiếu, màn hình sẽ hiển thị |
| Chia sẻ với khách hàng | **Liên kết không cần đăng nhập** (chỉ xem được đúng 1 phiếu đó, có hạn, thu hồi được, có nhật ký xem). Phiếu quan trọng dùng **mã xác minh** (6 chữ số qua email). Khách hàng đăng nhập dùng được **cổng khách hàng** (quản trị viên của công ty xem được mọi phiếu của công ty mình) |
| SLA | Đặt mục tiêu trả lời đầu tiên và giải quyết theo từng khách hàng và mức ưu tiên. **Tính theo giờ làm việc và ngày lễ**, và **dừng đếm khi chờ khách hàng trả lời**. Báo cho người phụ trách khi sắp hoặc đã quá hạn |
| Tự động hóa | Tự giao cho người phụ trách theo loại, hoặc cho người đang có ít phiếu đang xử lý. Nhắc khi chờ trả lời → tự giải quyết → tự đóng. Khi giải quyết, hỏi khách hàng mức hài lòng (5 mức) |
| Tri thức (FAQ) | Bài viết đã công khai hiện trên trang FAQ cho khách hàng và trên biểu mẫu tiếp nhận. Có thể tạo bản nháp bài viết từ phiếu bằng một cú bấm |
| Tài sản IT | Đăng ký PC, máy chủ, giấy phép, v.v. của khách hàng và liên kết với phiếu |
| Báo cáo | Tiếp nhận, giải quyết, tỷ lệ đạt SLA, thời gian đến lần trả lời đầu, mức hài lòng, v.v. **So sánh thời gian làm việc với số giờ hợp đồng theo từng khách hàng** (cho báo cáo tháng), CSV |
| Tìm kiếm | Khớp một phần theo tiêu đề, nội dung, trao đổi, email, số. Dấu cách là AND; thẻ chọn được AND / OR |
| Tùy biến | Tất cả là bảng của Exment, nên mục, màn hình, danh sách, workflow, API đều đổi được trên màn hình Exment. Có sẵn bảng kanban cho phiếu |

## Phù hợp với công ty và nhóm nào
- Bộ phận hệ thống thông tin nội bộ, hoặc công ty quản lý IT cho khách hàng (MSP, công ty bảo trì), muốn tiếp nhận câu hỏi, yêu cầu và sự cố tại 1 đầu mối.
- Nơi đang gặp khó khăn như: yêu cầu nhận qua email bị chìm, không biết ai đã trả lời, khó báo tiến độ cho khách hàng.
- Nơi muốn xem cảnh báo giám sát (Zabbix, Mackerel, v.v.) và tài sản IT của khách hàng (PC, máy chủ, giấy phép) cùng với phiếu.

## Luồng công việc
```
Khách hàng: gửi yêu cầu qua email, biểu mẫu tiếp nhận, điện thoại (cảnh báo giám sát cũng được nhận tự động)
  → Phiếu mới trong hộp tiếp nhận (tự quyết định loại, khách hàng, SLA, người phụ trách)
Người phụ trách: trả lời / viết ghi chú nội bộ → chờ khách hàng trả lời (đồng hồ SLA dừng)
  → chuyển sang giải quyết → hỏi khách hàng mức hài lòng → sau một thời gian tự đóng
Khách hàng: xem tiến độ bất cứ lúc nào bằng liên kết không cần đăng nhập hoặc cổng khách hàng
Quản trị viên: xem tiếp nhận, giải quyết, tỷ lệ đạt SLA, thời gian làm việc theo khách hàng trong báo cáo
```

## Yêu cầu
- Exment 7.2 trở lên (PHP 8.2 trở lên; Bộ phận hỗ trợ 1.3.5 trở lên). Không cần thêm extension PHP.
- Để nhận email cần hộp thư tiếp nhận (IMAP). Gửi email dùng [cài đặt gửi email](/vi/mailsend_setting) của Exment.
- Xử lý tự động (nhận email, SLA, chờ trả lời, đóng, hạn tài sản) chạy mỗi 5 phút. Hãy thiết lập [lịch tác vụ](/vi/additional_task_schedule).
- Màn hình có tiếng Nhật, Anh, Đức, Tây Ban Nha, Hàn, Việt và Trung (giản thể), theo ngôn ngữ Exment của từng người dùng (tiếng Anh từ 1.2.0, các ngôn ngữ khác từ 1.3.0).

## Cài đặt
1. Cài plugin. Với Exment v7.2.1 trở đi thì từ "Quản lý tính năng", với bản cũ hơn thì tải lên tệp zip. Vui lòng xem [Danh sách plugin chính thức và gói](/vi/plugin_official).
2. Với Exment v7.2.1 trở đi, bật "Bộ phận hỗ trợ: màn hình người phụ trách" ở "Cài đặt quản trị" → "[Quản lý tính năng](/vi/feature)" (khi tắt thì cũng không mở được màn hình thiết lập). Với màn hình người phụ trách, có thể chọn các nhóm vai trò được dùng. Nếu dùng cổng khách hàng (`/support`), nhận email và tạo phiếu từ giám sát, bật thêm "Bộ phận hỗ trợ: cổng khách hàng" (chỉ chạy khi màn hình người phụ trách đang bật).
   - Site cài mới thì cả hai ban đầu tắt. Site đã dùng Bộ phận hỗ trợ từ trước khi có Quản lý tính năng thì cả hai vẫn bật.
   - Khi đặt màn hình người phụ trách thành "Không sử dụng", mục "Bộ phận hỗ trợ" trên menu cũng không hiện nữa. Các bảng như phiếu vẫn còn là dữ liệu, và vẫn mở được như bảng Exment thông thường bằng URL (`/data/sd_ticket`, v.v.) hoặc từ "Cài đặt quản trị" → "Bảng tùy chỉnh". Muốn hiện trên menu thì thêm bảng ở "Cài đặt quản trị" → "Menu". Nếu không muốn hiển thị, hãy bỏ quyền bảng trong nhóm vai trò.
3. Mở "Bộ phận hỗ trợ" trên menu (hoặc `/plugins/exment_support_desk`) và bấm "Thiết lập". Bảng, menu, quyền, SLA, loại, mẫu trả lời và cả FAQ mẫu được tạo.
   - Menu bên trái chỉ có 1 mục "Bộ phận hỗ trợ" (mở ra là hộp tiếp nhận). Bảng phiếu, tri thức, khách hàng, liên hệ, tài sản IT, mẫu trả lời mở từ menu phía trên của hộp tiếp nhận; tất cả các bảng (cả loại phiếu và SLA) mở từ "Bảng và quyền" trong "Cài đặt".
   - Thư mục "ITサポート" (hộp tiếp nhận và 8 bảng) đến 1.0.6 sẽ được gộp thành 1 khi mở hộp tiếp nhận lần đầu sau khi cập nhật lên 1.0.7. Menu do quản trị viên tự thêm vẫn được giữ.
4. Ở "Cài đặt", nhập hộp thư tiếp nhận (IMAP) và địa chỉ của đầu mối, lưu lại, rồi bấm "Kiểm tra kết nối IMAP". Nếu dùng nhận email, nhập cả "Kiểm tra người gửi" và "Tên máy chủ nhận" (tên đầu tiên trong Authentication-Results của email nhận được). Cho đến khi nhập, phiếu đến qua email sẽ bị đánh dấu "có thể giả mạo".
5. Thêm người phụ trách vào nhóm vai trò "サポートデスク 担当者" (người phụ trách). Khách hàng đăng nhập thì thêm vào "サポートデスク お客様" (khách hàng), và liên kết bằng "Người dùng Exment" của "Người liên hệ của khách hàng".
6. Báo cho khách hàng URL của đầu mối (`https://exment-của-bạn/support`).

## Cách dùng

### Hộp tiếp nhận
Mở "Bộ phận hỗ trợ" trên menu thì hộp tiếp nhận hiện ra. Màn hình gồm 3 cột.

| Cột | Nội dung |
| --- | --- |
| Trái | Loại hộp tiếp nhận và số lượng: Cần xử lý, Của tôi, Chưa có người phụ trách, Khách hàng đã trả lời, SLA sắp quá hạn / đã quá hạn, Chờ khách hàng trả lời, Tạm hoãn, Giám sát / lỗi, Đã giải quyết, Đã đóng, Tất cả. Phía dưới hiện trạng thái bật/tắt của nhận email và thời điểm xử lý tự động chạy lần cuối |
| Giữa | Danh sách phiếu. Tìm được theo tiêu đề, nội dung, trao đổi, email, số. Chọn được bộ lọc (trạng thái, mức ưu tiên, người phụ trách, khách hàng, loại, thẻ) và thứ tự (hạn gần nhất, mức ưu tiên, mới nhất, cũ nhất, cập nhật). Khi chọn nhiều phiếu, có thể đổi trạng thái, mức ưu tiên, người phụ trách cùng lúc |
| Phải | Hội thoại và ô trả lời của phiếu đã chọn. Bên phải đó là các mục (trạng thái, mức ưu tiên, người phụ trách, loại, khách hàng, thẻ, hiển thị cho khách hàng, cần mã xác minh để mở), SLA, khách hàng, liên kết cho khách hàng, tri thức, tệp, phiếu của cùng khách hàng, gộp phiếu |

| Phím | Thao tác |
| --- | --- |
| `J` / `K` | Phiếu tiếp theo / trước |
| `/` | Tìm kiếm |
| `R` | Trả lời khách hàng |
| `N` | Ghi chú nội bộ |
| `Ctrl` + `Enter` | Gửi |
| `A` | Giao cho mình |
| `E` | Chuyển sang giải quyết |
| `\` | Mở / đóng cột bên phải |
| `?` | Danh sách phím tắt |
| `Esc` | Đóng, thoát khỏi ô nhập |

Yêu cầu qua điện thoại, đến trực tiếp, hoặc vấn đề phát hiện trong nội bộ được đăng ký từ "Phiếu" ở menu phía trên (chọn "Email xác nhận" thì số phiếu và liên kết được gửi cho khách hàng).

### Luồng của phiếu
Có 6 trạng thái sau.

Mới → Đang xử lý → Chờ khách hàng trả lời / Tạm hoãn (nội bộ) → Đã giải quyết → Đã đóng

<svg class="flow" viewBox="0 0 760 170" role="img" aria-label="Luồng trạng thái của phiếu">
<title>Từ Mới sang Đang xử lý. Từ Đang xử lý chuyển sang Chờ khách hàng trả lời hoặc Tạm hoãn, rồi quay lại Đang xử lý. Từ Đang xử lý sang Đã giải quyết, từ Đã giải quyết sau 7 ngày thành Đã đóng. Khi khách hàng viết thì quay lại Đang xử lý</title>
<defs><marker id="sd1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="20" width="120" height="60" rx="8"/><text x="70" y="44">Mới</text><text class="sub" x="70" y="64">Email, biểu mẫu</text>
<rect class="box main" x="180" y="20" width="130" height="60" rx="8"/><text x="245" y="44">Đang xử lý</text><text class="sub" x="245" y="64">Người phụ trách trả lời</text>
<rect class="box" x="180" y="110" width="130" height="50" rx="8"/><text x="245" y="130">Chờ trả lời, tạm hoãn</text><text class="sub" x="245" y="148">Nhắc sau 3 ngày, giải quyết sau 7 ngày</text>
<rect class="box" x="370" y="20" width="130" height="60" rx="8"/><text x="435" y="44">Đã giải quyết</text><text class="sub" x="435" y="64">Hỏi mức hài lòng</text>
<rect class="box" x="560" y="20" width="130" height="60" rx="8"/><text x="625" y="44">Đã đóng</text><text class="sub" x="625" y="64">7 ngày sau giải quyết</text>
<path class="line" marker-end="url(#sd1)" d="M130 50H178"/>
<path class="line" marker-end="url(#sd1)" d="M225 80V108"/>
<path class="line" marker-end="url(#sd1)" d="M265 108V82"/>
<path class="line" marker-end="url(#sd1)" d="M310 50H368"/>
<path class="line" marker-end="url(#sd1)" d="M500 50H558"/>
<path class="line" marker-end="url(#sd1)" d="M435 20V8H245V18"/>
<text class="sub" x="340" y="14">Khách hàng viết thì về Đang xử lý</text>
</svg>

- Phiếu đến từ email và biểu mẫu tiếp nhận ở trạng thái "Mới". Khi người phụ trách trả lời khách hàng, phiếu thành "Đang xử lý". Phiếu do người phụ trách đăng ký thì ngay từ đầu là "Đang xử lý".
- Bằng "Trạng thái sau khi gửi" ở ô trả lời, có thể đổi trạng thái cùng lúc với việc gửi (ví dụ: hỏi khách hàng thì đặt thành "Chờ khách hàng trả lời").
- Khi khách hàng viết vào phiếu "Chờ khách hàng trả lời", "Đã giải quyết" hoặc "Đã đóng", phiếu quay lại "Đang xử lý". Nếu viết sau 14 ngày kể từ khi đóng, một phiếu mới tham chiếu phiếu gốc được tạo.
- Nếu phiếu vẫn ở "Chờ khách hàng trả lời" mà không có trả lời, email nhắc được gửi 3 ngày sau câu trả lời cuối, và sau 7 ngày phiếu thành "Đã giải quyết".
- Cũng có thể chuyển sang "Đã giải quyết" bằng phím `E`, trạng thái ở cột phải, hoặc "Đã giải quyết xong" trong liên kết cho khách hàng. Khi chuyển sang giải quyết, hệ thống hỏi khách hàng mức hài lòng (5 mức).
- Sau 7 ngày ở "Đã giải quyết", phiếu thành "Đã đóng".
- Số ngày có thể đổi ở "Tự động hóa" trong "Cài đặt" (đặt 0 thì không tự chuyển).

### Trả lời và ghi chú nội bộ

![Hội thoại của phiếu (nội dung của khách hàng, ghi chú nội bộ, câu trả lời)](../ja/img/plugin_support_desk/sd_ticket.png)
- Nội dung gửi bằng "Trả lời khách hàng" ở ô trả lời sẽ đến khách hàng qua email. Đầu tiêu đề có số phiếu (ví dụ: `[SUP-00012]`), và có cả liên kết xem tình hình xử lý. Có thể chỉ định CC.
- "Ghi chú nội bộ" không hiện cho khách hàng, và không gửi email.
- Mỗi câu trả lời có thể nhập thời gian làm việc (phút). Thời gian được cộng theo từng khách hàng và so sánh với số giờ hợp đồng.
- Khi khách hàng trả lời thẳng email, nội dung được thêm vào cùng phiếu dựa vào số phiếu trong tiêu đề, hoặc email đó trả lời email nào (Message-ID). Phần trích dẫn được bỏ. Email từ người không phải người yêu cầu, CC, hoặc người cùng công ty sẽ không được thêm vào cùng phiếu.
- Khi người phụ trách khác đang nhập câu trả lời cho cùng phiếu, màn hình sẽ hiển thị.

### Người phụ trách
- Chọn ở "Người phụ trách" trong cột phải. Phím `A` giao phiếu cho mình. Khi gửi câu trả lời hoặc ghi chú nội bộ cho phiếu chưa có người phụ trách, người gửi trở thành người phụ trách.
- Để tự giao, chọn ở "Cách chọn người phụ trách" trong "Cài đặt".
    - "Người phụ trách đầu tiên" của từng loại (mặc định): người phụ trách đã đặt cho từng loại phiếu.
    - Nếu loại không quyết định được thì người có ít phiếu đang xử lý: người phụ trách có ít phiếu chưa đóng nhất trong nhóm vai trò "サポートデスク 担当者".
    - Không tự quyết định

### Hạn (SLA)
- Mỗi phiếu có "Hạn trả lời đầu tiên" và "Hạn giải quyết". Mục tiêu được đặt trong bảng "SLA" theo mức ưu tiên (khẩn cấp, cao, bình thường, thấp). Trả lời đầu tiên tính bằng phút, giải quyết tính bằng giờ.
- Nếu khách hàng chưa có SLA, dùng SLA có "Đặt làm mặc định". Khi thiết lập, SLA "標準" (tiêu chuẩn, chỉ tính trong giờ làm việc) và "プレミアム（24 時間）" (cao cấp, 24 giờ) được tạo.
- SLA có "Chỉ tính trong giờ làm việc" được tính dựa vào ngày làm việc, giờ và ngày nghỉ trong "Giờ làm việc (đồng hồ SLA)" của "Cài đặt". Ngày lễ của Nhật Bản cho năm nay và năm sau được đăng ký khi thiết lập. Kỳ nghỉ cuối năm và đầu năm, v.v. hãy tự thêm.
- Trong lúc "Chờ khách hàng trả lời", việc đếm dừng lại, và hạn giải quyết được kéo dài bằng đúng thời gian đã dừng.
- Khi thời gian còn lại ít (còn dưới 1/4 tổng thời gian, hoặc dưới 30 phút) và khi đã quá hạn, hệ thống báo cho người phụ trách bằng chuông và email. Nếu chưa có người phụ trách, báo cho tất cả người phụ trách.

### Mẫu trả lời và tri thức
- Chọn từ "Mẫu trả lời…" ở ô trả lời thì mẫu được chèn vào nội dung. `{name}` (tên khách hàng), `{ticket_no}`, `{subject}`, `{link}` được thay bằng giá trị của phiếu. Nếu mẫu có đặt trạng thái, "Trạng thái sau khi gửi" cũng thay đổi. Mẫu trả lời được thêm ở "Mẫu trả lời" trong menu phía trên.
- "Cơ sở tri thức" ở cột phải hiện các bài phù hợp với tiêu đề. Cũng có thể tìm kiếm. Bấm vào bài viết thì với bài đã công khai, tiêu đề và liên kết được chèn vào câu trả lời; với bài khác, nội dung được chèn.
- Bằng "このチケットからナレッジを作る" (tạo tri thức từ phiếu này), có thể tạo bản nháp bài viết.

### Phía khách hàng
Cổng khách hàng là `https://exment-của-bạn/support` (khi cả "Bộ phận hỗ trợ: cổng khách hàng" và "Sử dụng" của "Cổng khách hàng (không cần đăng nhập)" trong "Cài đặt" đều bật).

| URL | Nội dung |
| --- | --- |
| `/support` | Trang đầu của cổng. Tìm FAQ, gửi yêu cầu, xem yêu cầu của mình |
| `/support/request` | Biểu mẫu tiếp nhận (không cần đăng nhập). Tên, địa chỉ email, tiêu đề, nội dung là bắt buộc. Tối đa 5 tệp (mỗi tệp tối đa 10MB) |
| `/support/faq` | Tri thức (FAQ) đã công khai |
| `/support/mine` | Xem yêu cầu của mình. Nhập địa chỉ email thì liên kết đến danh sách yêu cầu được gửi qua email (có hiệu lực 7 ngày) |
| `/support/t/…` | Trang của 1 phiếu. Mở từ liên kết trong email |

- Trang phiếu cho thấy phiếu đã đến bước nào (tiếp nhận, đang xử lý, đã giải quyết, đã đóng) và nội dung trao đổi (không hiện ghi chú nội bộ). Khách hàng có thể gửi trả lời và tệp, và cũng có thể bấm "Đã giải quyết xong".
- Liên kết không mở được sau 30 ngày kể từ khi phiếu đóng ("Hạn của liên kết" trong "Cài đặt").
- Phiếu đã bật "Cần mã xác minh để mở" ở cột phải chỉ mở được khi nhập mã 6 chữ số gửi đến địa chỉ email đã đăng ký.
- Khi khách hàng đăng nhập (nhóm vai trò "サポートデスク お客様") mở "Bộ phận hỗ trợ", danh sách yêu cầu của mình (`/plugins/exment_support_desk/my`) hiện ra. Người liên hệ của khách hàng có "Quản trị viên phía khách hàng" thấy mọi yêu cầu của công ty.

### Tiếp nhận email
- Ở "Nhận email (IMAP)" trong "Cài đặt", bật "Nhận", rồi nhập máy chủ IMAP, cổng, kiểu mã hóa (SSL/TLS, STARTTLS), tên người dùng, mật khẩu, thư mục. Mật khẩu được mã hóa khi lưu.
- Nhận mỗi 5 phút (mỗi lần tối đa 50 email). Cũng nhận bằng tay được bằng "Nhận ngay". Email chưa đọc được nhập vào và đánh dấu đã đọc.
- Nhập được email ISO-2022-JP, Shift_JIS và tệp đính kèm (mỗi email tối đa 20 tệp).
- Email mới thành phiếu "Mới", và khách hàng nhận email xác nhận (số phiếu và liên kết). "Re:", v.v. trong tiêu đề được bỏ; nếu nội dung có các từ như "至急" (gấp), "緊急" (khẩn cấp), "止まって" (bị dừng) thì mức ưu tiên thành "Cao".
- Nếu địa chỉ người gửi có trong liên hệ đã đăng ký, phiếu thuộc khách hàng đó. Nếu không, phiếu thuộc khách hàng có "Tên miền email" khớp với tên miền của địa chỉ, và liên hệ được tạo. Với email từ người gửi lạ, chọn ở "Người gửi không xác định": tạo phiếu (không có khách hàng) hoặc không nhập.
- Về cách xử lý email trả lời và email nghi giả mạo, vui lòng xem "Trả lời và ghi chú nội bộ" ở trên và "Quy tắc an toàn" ở dưới.

## Tạo phiếu từ giám sát / nhật ký lỗi
Tạo phiếu từ thông báo của Zabbix, Mackerel, Prometheus Alertmanager, Azure Monitor, hoặc từ nhật ký lỗi của ứng dụng (từ 1.1.0). Cùng một vấn đề được gộp thành 1 phiếu và đếm số lần, và cũng có thể đóng phiếu bằng thông báo khôi phục.

```
Công cụ giám sát gửi cảnh báo
  → /support/intake/alert (nhận bằng khóa của nguồn gửi)
  → Có phiếu đang mở cho cùng vấn đề thì đếm số lần và ghi chú / không có thì tạo phiếu mới (ban đầu không hiện cho khách hàng)
  → Nối tài sản IT bằng tên host, địa chỉ IP (khách hàng của tài sản thành khách hàng của phiếu)
  → Thông báo khôi phục thì ghi chú "Đã khôi phục" (tùy cài đặt: giải quyết, đóng)
```

URL nhận chỉ có 1: `https://exment-của-bạn/support/intake/alert`. Chỉ chạy khi cả "Bộ phận hỗ trợ: màn hình người phụ trách" và "Bộ phận hỗ trợ: cổng khách hàng" đều bật trong Quản lý tính năng (khi tắt thì là 404).

### 1. Tạo nguồn gửi

![Nguồn gửi trong "Phiếu từ giám sát và nhật ký lỗi" của cài đặt](../ja/img/plugin_support_desk/sd_source.png)
1. Ở "Nguồn gửi" của "Cài đặt" → "Phiếu từ giám sát và nhật ký lỗi" trong Bộ phận hỗ trợ, chọn công cụ giám sát, nhập tên rồi bấm [Thêm nguồn gửi].
2. "Khóa" và "khóa bí mật để ký" chỉ hiện 1 lần. Hãy ghi lại. Bộ phận hỗ trợ chỉ giữ hash. Khi bị mất, bấm [キーを作り直す] (tạo lại khóa).
3. Quyết định cài đặt của nguồn gửi, đặt thành "Sử dụng" rồi lưu. Nguồn gửi vừa tạo ở trạng thái "Không sử dụng".

| Cài đặt | Nội dung | Giá trị ban đầu |
| --- | --- | --- |
| Sử dụng | Có nhận bằng khóa này không | Không sử dụng |
| Thông báo khôi phục | Chỉ ghi "Đã khôi phục" / ghi rồi chuyển sang "Đã giải quyết" / ghi rồi chuyển sang "Đã đóng" | Chỉ ghi |
| Dao động (flapping) | Sau khi giải quyết hoặc đóng, nếu lại xảy ra trong số phút này thì không tạo phiếu mới mà mở lại cùng phiếu (thẻ "ばたつき"). Đặt 0 thì không làm | 30 phút |
| Tài sản IT | Tìm tài sản IT bằng tên host, địa chỉ IP và nối với phiếu | Nối |
| Chữ ký | Không nhận thông báo không có chữ ký (chỉ chung và Zabbix) | Nhận cả khi không có chữ ký |
| IP nguồn gửi | Chỉ nhận từ địa chỉ hoặc dải đã ghi (ví dụ `192.0.2.0/24`). Để trống thì nhận từ mọi nơi | Trống |

- Có 4 cách gửi khóa: header `X-SD-Key`, `Authorization: Bearer`, xác thực Basic trong URL (`https://sd:khóa@exment-của-bạn/support/intake/alert`), và `?key=` trong URL. Khi đưa vào URL, khóa có thể bị ghi vào access log, nên hãy giới hạn cả IP nguồn gửi.
- Xóa nguồn gửi thì khóa đó không dùng được ngay. Các phiếu đã tạo vẫn được giữ.
- Cùng một vấn đề được gộp thành 1 phiếu, và có ghi chú ở lần thứ 2, 10, 100, 1000.

### 2. Zabbix (6.0 trở đi)
1. Ở "Thông báo" (通知) → "Kiểu media" (メディアタイプ) → "Tạo" (作成) của Zabbix, chọn kiểu "Webhook", rồi dán nội dung của `support-desk/tools/zabbix/exment-support-desk-webhook.js` trong plugin vào script.
2. Ở tham số, nhập `sd_url` (URL ở trên), `sd_key` (khóa), `sd_secret` (khóa bí mật để ký; để trống nếu không dùng), và `{EVENT.VALUE}`, `{EVENT.ID}`, `{TRIGGER.ID}`, `{ALERT.SUBJECT}`, `{ALERT.MESSAGE}`, `{HOST.HOST}`, `{HOST.IP}`, `{EVENT.SEVERITY}`, `{EVENT.NSEVERITY}`, `{EVENT.TAGS}`, `{EVENT.OPDATA}`, v.v. (danh sách tên có trong [tài liệu của plugin](https://github.com/exceedone/exment-plugins/tree/main/support-desk#2-zabbix60-以降)). Khi đã biết khách hàng, nhập mã khách hàng vào `customer`.
3. Bật "Xử lý thẻ" (タグの処理) thì vấn đề của Zabbix được gắn thẻ `sd_ticket` (số phiếu).
4. Tạo mẫu tin nhắn cho "Vấn đề" (問題) và "Khôi phục vấn đề" (問題の復旧), rồi gửi bằng "Thao tác" (実行内容) và "Thao tác khi khôi phục" (復旧時の実行内容) của action.

Được xem là cùng vấn đề: ID của trigger.

### 3. Mackerel
1. Ở "Kênh" (チャンネル) → "Nhóm thông báo" (通知グループ) của Mackerel, tạo kênh Webhook.
2. Nhập vào URL `https://sd:khóa@exment-của-bạn/support/intake/alert` (xác thực Basic) hoặc `…/support/intake/alert?key=khóa`. Webhook của Mackerel không có chữ ký, nên ghi địa chỉ gửi của Mackerel vào IP nguồn gửi sẽ an toàn hơn.
3. Nội dung thông báo là "Cảnh báo" (アラート). Các thông báo khác như thử nghiệm, dù nhận cũng không làm gì.

Được xem là cùng vấn đề: host (khi không có host, như giám sát bên ngoài, thì là loại cảnh báo) và tên giám sát. Thông báo có `status` là `ok`, hoặc `isOpen` là `false`, được xem là khôi phục.

### 4. Prometheus Alertmanager
```yaml
receivers:
  - name: exment-support-desk
    webhook_configs:
      - url: https://exment-của-bạn/support/intake/alert
        send_resolved: true
        http_config:
          authorization:
            type: Bearer
            credentials: khóa
```
Các cảnh báo trong 1 thông báo (tối đa 50) được xử lý từng cái một. Được xem là cùng vấn đề: `fingerprint` của cảnh báo. Host đọc từ nhãn `instance` (bỏ cổng), `host`, `hostname`, `nodename`; tiêu đề từ chú thích `summary` (không có thì `alertname`); mức độ từ nhãn `severity`; khách hàng từ nhãn `customer`.

### 5. Azure Monitor
1. Thêm action Webhook vào "Action group" (アクショングループ). URI là `https://exment-của-bạn/support/intake/alert?key=khóa`. Đặt "Enable the common alert schema" (共通アラートスキーマを有効にする) thành "Yes" (はい).
2. Dùng action group đó trong alert rule.

Được xem là cùng vấn đề: alert rule và tài nguyên đối tượng. Thông báo có `monitorCondition` là `Resolved` được xem là khôi phục. Mức độ: Sev0 → khẩn cấp, Sev1 → cao, Sev2 → bình thường, Sev3 và Sev4 → thấp.

### 6. Chung (JSON) và nhật ký của ứng dụng
~~~sh
curl -X POST https://exment-của-bạn/support/intake/alert \
  -H "X-SD-Key: khóa" \
  -H "Content-Type: application/json" \
  -d '{"title":"Disk full on web01","source":"web01.example.co.jp","severity":"error","detail":"/var 98%"}'
~~~

| Trường | Ý nghĩa |
| --- | --- |
| `title` (bắt buộc) | Tiêu đề (`message` cũng được) |
| `source` | Nơi phát sinh (tên host, URL). Nếu tên miền giống "tên miền email" của khách hàng thì phiếu thuộc khách hàng đó. Cũng dùng để tìm tài sản IT |
| `ip` | Địa chỉ IP (dùng để tìm tài sản IT) |
| `severity` | critical, error, warning, info, v.v. Trở thành mức ưu tiên |
| `status` | `resolved`, `ok`, `recovered`, v.v. được xem là khôi phục |
| `fingerprint` | Dấu để gộp cùng vấn đề (không có thì tạo từ nơi phát sinh và tiêu đề đã bỏ số) |
| `detail` | Nội dung |
| `customer` | Mã khách hàng |
| `url` | URL của màn hình giám sát (chỉ http, https) |

### 7. Chữ ký (chung, Zabbix)
Khi bật "Chữ ký" của nguồn gửi, hệ thống không nhận thông báo thiếu 2 header sau, thông báo không khớp, và thông báo lệch quá 5 phút về trước hoặc sau.
- `X-SD-Timestamp`: thời điểm gửi (giây theo thời gian UNIX)
- `X-SD-Signature`: `sha256=` cộng chuỗi hex của HMAC-SHA256 của "thời điểm + `.` + nội dung" bằng khóa bí mật để ký

### 8. Nối với tài sản IT
Khi "Tên" của tài sản IT giống tên host, hoặc giống phần đầu của tên host (`web01` của `web01.example.co.jp`), hoặc khi "Vị trí / địa chỉ IP" có ghi địa chỉ IP hoặc tên host như 1 từ, tài sản đó được nối với phiếu.

### Khóa dùng chung từ trước
Khóa duy nhất đến 1.0.9 ("Khóa dùng chung" trong cài đặt) được dùng cho điểm nhận email `/support/intake/mail`. Có thể POST từ cơ chế gửi nguyên email gốc, như pipe của Postfix. Với site đã dùng từ trước, cảnh báo vẫn được nhận như cũ (không có các hoạt động mới như khôi phục). Có thể dừng bằng "Không nhận cảnh báo bằng khóa dùng chung". Site thiết lập mới thì ngay từ đầu không nhận.

## Nhập tài sản IT từ công cụ giám sát (đồng bộ dữ liệu)

![Kết nối của đồng bộ dữ liệu (Mackerel → tài sản IT)](../ja/img/plugin_support_desk/sd_asset_sync.png)
Khi có "Đồng bộ dữ liệu" của Exment 7.3 trở đi, có thể nhập host của Mackerel và Zabbix thành tài sản IT (từ 1.1.0. Không hiện trên Exment 7.2).

### Dữ liệu nào được đồng bộ theo hướng nào
| Công cụ | Hướng | Dữ liệu nhập | Mục của tài sản IT |
| --- | --- | --- | --- |
| Mackerel | Mackerel → Exment | Host (cả service và role) | Chỉ những gì công cụ biết: tên, địa chỉ IP, OS, kiểu máy, số serial, trạng thái đồng bộ, v.v. |
| Zabbix | Zabbix → Exment | Host (cả host group) | Giống trên |

Các mục do người ghi, như khách hàng, người dùng, ghi chú, không bị thay đổi. Không ghi từ Exment sang công cụ.

### Cài đặt
1. Bật "Đồng bộ dữ liệu" ở "Cài đặt quản trị" → "Quản lý tính năng".
2. Tạo "Kết nối" trên màn hình đồng bộ dữ liệu. Mackerel cần khóa API, Zabbix cần URL và token API. Cả hai chỉ cần quyền đọc (không ghi giá trị khóa vào tài liệu; hãy tạo trên màn hình quản trị của công cụ).
3. Tạo "cài đặt đồng bộ" (ánh xạ), với đích là bảng tài sản IT.
4. Trước tiên dùng "Chạy thử" để kiểm tra sẽ nối với tài sản nào, rồi đặt thành "Sử dụng".

### Cách nối, khi xung đột, khi bị xóa
- Cài đặt ban đầu là "chỉ nối" với tài sản IT đã có. Thứ tự tìm: tài sản đã nối trước đó → số serial → số quản lý → tên (FQDN, hoặc phần đầu của nó) → địa chỉ IP.
- Khi khớp với 2 tài sản trở lên, không nối mà ghi vào kết quả đồng bộ. Hãy để người sửa.
- Khi chọn "tạo tài sản IT mới", tài sản được tạo cho host không khớp với tài sản nào. Khách hàng có thể quyết định bằng bảng "nhóm = mã khách hàng" (Zabbix là host group, Mackerel là service).
- Tài sản của host đã biến mất khỏi công cụ (cả host bị vô hiệu hóa trên Zabbix, hoặc đã cho ngừng hoạt động trên Mackerel) không bị xóa mà được đánh dấu "Trạng thái đồng bộ: Ngừng sử dụng".

### Khoảng thời gian, chạy bằng tay, cách dừng, log
- Đồng bộ chạy mỗi 5 phút theo quy tắc của đồng bộ dữ liệu (cần [lịch tác vụ](/vi/additional_task_schedule)). Để chạy ngay, bấm [Đồng bộ ngay] trên màn hình đồng bộ dữ liệu.
- Để dừng, đặt cài đặt đồng bộ đó thành "Không sử dụng". Để dừng tất cả, tắt "Đồng bộ dữ liệu" trong Quản lý tính năng. Tài sản đã nhập vẫn được giữ.
- Kết quả chạy (số đã nhập, tài sản không nối được, lỗi) xem được trong lịch sử chạy trên màn hình đồng bộ dữ liệu.

## Quy tắc an toàn
- Liên kết cho khách hàng dùng chuỗi dài không đoán được, và cơ sở dữ liệu chỉ lưu hash. Liên kết chỉ cho xem đúng 1 phiếu đó (không hiện ghi chú nội bộ, khách hàng khác, địa chỉ email của người phụ trách).
- Mã xác minh có hạn 10 phút, nhập tối đa 5 lần, chỉ dùng được 1 lần. Theo từng liên kết: gửi mã tối đa 5 lần mỗi giờ, nhập sai tối đa 10 lần mỗi ngày (vượt quá thì mã của liên kết đó không dùng được đến hôm sau).
- Dù tiêu đề có ghi số phiếu, email từ người không phải người yêu cầu, CC, hoặc người cùng công ty sẽ không được thêm vào phiếu đó.
- Giá trị ban đầu (khuyến nghị) của kiểm tra người gửi là "Chỉ tin email đã qua kiểm tra của máy chủ nhận (DMARC, hoặc DKIM/SPF khớp với tên miền From)". Email không kiểm tra được sẽ được nhận ở trạng thái "có thể giả mạo": không thêm Cc, không tạo liên hệ. Nếu là trả lời cho phiếu đã có, nó thành ghi chú nội bộ mà khách hàng không thấy (thẻ "要確認", cần kiểm tra). Có thể đổi trong cài đặt thành "Chỉ nghi ngờ email không qua được kiểm tra".
- Ở biểu mẫu tiếp nhận, màn hình hoàn tất không hiện liên kết; liên kết được gửi qua email đến địa chỉ đã nhập. Cho đến khi liên kết đó được mở, phiếu có thẻ "メール未確認" (chưa xác nhận email), và liên hệ không được tạo.
- Không nhập email trả lời tự động, email bị trả về, và email từ chính địa chỉ của mình.
- Chỉ mở liên kết đánh giá mức hài lòng thì câu trả lời chưa được lưu.
- Chỉ người dùng có quyền "Chỉnh sửa tất cả dữ liệu" trên bảng phiếu (như nhóm vai trò "サポートデスク 担当者") mới dùng được màn hình người phụ trách. Quyền "Chỉnh sửa dữ liệu phụ trách" thì không dùng được.

### Về các trang không cần đăng nhập
Vì an toàn, Exment không cho tạo trang không cần đăng nhập từ `config.json` của plugin. Help desk cần lối vào cho khách hàng không có tài khoản, nên plugin này tự đăng ký các trang `/support/...` khi Exment khởi động. Cách nghĩ giống biểu mẫu công khai của Exment: chỉ hiển thị những gì mở được bằng giá trị bí mật trong URL.

## Sự cố thường gặp
| Triệu chứng | Cần kiểm tra |
| --- | --- |
| Không mở được màn hình thiết lập, không hiện trên menu | "Bộ phận hỗ trợ: màn hình người phụ trách" có đang bật trong Quản lý tính năng không. Nhóm vai trò của mình có được chọn không |
| Email không thành phiếu | "Nhận" trong "Cài đặt" có đang bật không. "Kiểm tra kết nối IMAP" có thành công không. [Lịch tác vụ](/vi/additional_task_schedule) có đang chạy không (nhận mỗi 5 phút) |
| Phiếu đến qua email bị đánh dấu "có thể giả mạo" | Đã nhập "Kiểm tra người gửi" và "Tên máy chủ nhận" trong "Cài đặt" chưa |
| Không mở được `/support` | Cả "Bộ phận hỗ trợ: cổng khách hàng" và "Sử dụng" của "Cổng khách hàng (không cần đăng nhập)" trong "Cài đặt" có đều bật không |
| Người phụ trách không dùng được hộp tiếp nhận | Đã thêm vào nhóm vai trò "サポートデスク 担当者" chưa. Có quyền "Chỉnh sửa tất cả dữ liệu" trên bảng phiếu không |
| Hạn SLA muộn hơn dự kiến | SLA "Chỉ tính trong giờ làm việc" được tính theo giờ làm việc và ngày lễ. Trong lúc "Chờ khách hàng trả lời", việc đếm dừng lại |
| Khách hàng không mở được liên kết | Đã quá 30 ngày kể từ khi đóng chưa ("Hạn của liên kết" trong "Cài đặt"). Phiếu có cần mã xác minh không |

## Mục liên quan
- [Plugin chính thức](/vi/plugin_official)
- [Plugin](/vi/plugin)
- [README (GitHub)](https://github.com/exceedone/exment-plugins/blob/main/support-desk/README.md)

## Trang tiếp theo
[Groupware](/vi/plugin_groupware)
