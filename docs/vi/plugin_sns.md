# Công cụ SNS (plugin chính thức)
"Công cụ SNS" (Exment Plugin SNS) là **plugin chính thức** gửi tin nhắn đến khách hàng qua các tài khoản mạng xã hội của công ty bạn. Plugin miễn phí.  
Trang này dành cho quản trị viên hệ thống cài đặt và thiết lập Công cụ SNS, và cho nhân viên dùng nó để gửi tin nhắn. **Hiện hỗ trợ Tài khoản LINE chính thức (Messaging API).** Meta (Facebook, Instagram), X và Google đang được chuẩn bị và hiển thị trên màn hình là "Đang chuẩn bị".

- **Tài khoản**: danh sách các tài khoản mạng xã hội, kèm số bạn bè / người theo dõi, số tin đã gửi tháng này và lần nhận cuối. Bảng điều khiển cộng tất cả tài khoản lại
- **Bạn bè và thẻ**: người kết bạn với tài khoản sẽ tự động được thêm vào bạn bè. Gắn thẻ để lọc người nhận
- **Mẫu tin nhắn**: văn bản, hình ảnh và nút
- **Gửi**: gửi cho một người, gửi hàng loạt lọc theo thẻ (hoặc cho tất cả), tin nhắn theo bước (kịch bản)
- **Từ chối nhận, nhật ký tin nhắn**: bạn bè có thể dừng và nhận lại tin nhắn bằng một từ hoặc một nút. Những gì đã gửi và đã nhận được lưu lại

- Mã nguồn và mô tả: [exceedone/exment-plugins (sns)](https://github.com/exceedone/exment-plugins/tree/main/sns)
- Giấy phép: GPL-3.0 (giống Exment)
- Tên trong danh sách plugin: Exment Plugin SNS (Công cụ mạng xã hội). Tên nội bộ là `ExmentSns`, URL là `/admin/plugins/exment_sns`.
- Tài khoản, bạn bè, thẻ, mẫu tin nhắn, kịch bản và gửi hàng loạt là các bảng thông thường của Exment, nên cột, view, quyền và API dùng như bình thường.

Đây không phải [Liên kết LINE](/vi/line) của bản thân Exment (gửi thông báo của Exment cho nhân viên). **Hãy dùng một kênh LINE khác với kênh mà Exment dùng cho thông báo LINE** (một kênh chỉ có thể có một Webhook URL).

## Quy trình công việc
```
Quản trị viên hệ thống: cài đặt và dùng "Công cụ SNS" → thiết lập → thêm tài khoản LINE (Channel ID, Channel secret) → nhập Webhook URL vào LINE, bật webhook và gửi
Nhân viên SNS, Người gửi SNS: thẻ và mẫu tin nhắn → kịch bản (tin nhắn theo bước) → gửi hàng loạt: gửi thử rồi gửi → nhật ký tin nhắn và bảng điều khiển
```

Các chức năng ban đầu đang tắt: không gửi gì cho đến khi bật "Gửi đến SNS".

## Yêu cầu
- Exment 7.3.3 trở lên (dùng Quản lý tính năng và mã hóa bí mật).
- Exment phải được công khai ở URL `https://` có chứng chỉ SSL hợp lệ mà LINE truy cập được từ internet (LINE gửi kết bạn, chặn và tin nhắn đến Webhook URL).
- [Task schedule](/vi/additional_task_schedule) phải đang chạy. Xử lý mỗi phút của plugin gửi tin nhắn theo bước, gửi hàng loạt đã hẹn giờ và gửi lại.
- Một Tài khoản LINE chính thức đã bật Messaging API, và **một kênh chỉ dùng cho plugin này**.

## Trước khi bắt đầu: phía LINE
Làm những việc sau trong [LINE Developers](https://developers.line.biz/) và LINE Official Account Manager.

1. Tạo Tài khoản LINE chính thức và bật Messaging API. Một provider và một kênh Messaging API được tạo. **Một kênh Messaging API là một tài khoản của Công cụ SNS.**
2. Trong "Basic settings" của kênh, tìm **Channel ID** (một số) và **Channel secret** (32 chữ và số). Sau đó bạn nhập chúng vào Exment.
3. Nếu plugin này gửi lời chào và trả lời, hãy tắt tin nhắn trả lời tự động và tin nhắn chào của LINE.

Đừng dùng kênh mà [Liên kết LINE](/vi/line) của Exment dùng cho thông báo. Một kênh chỉ có thể có một Webhook URL, nên một trong hai sẽ không nhận được nữa.

## Cài đặt và thiết lập
※Đang chuẩn bị phát hành (0.2.0). Sau khi phát hành, giống các plugin chính thức khác, có thể cài từ "Plugin chính thức miễn phí (đi kèm Exment)" trong "Quản lý tính năng" và từ [Releases trên GitHub](https://github.com/exceedone/exment-plugins/releases) ([Danh sách plugin chính thức và gói](/vi/plugin_official)).

1. Cài plugin, rồi đặt "Công cụ SNS" thành "Sử dụng" trong "Cài đặt quản trị" → "[Quản lý tính năng](/vi/feature)" (xem mục tiếp theo).
2. Mở "SNS" ở menu bên trái (hoặc `/admin/plugins/exment_sns`), mở "Thiết lập" và nhấn "Chạy thiết lập". Các bảng (tài khoản, bạn bè, thẻ, mẫu tin nhắn, kịch bản và các bước, gửi hàng loạt, đồng ý) và các nhóm vai trò (Quản trị SNS, Nhân viên SNS, Người gửi SNS) được tạo.
3. Đưa người dùng vào các nhóm vai trò ([Vai trò và quyền](/vi/plugin_sns?id=Vai-trò-và-quyền)).

Chạy thiết lập lại vẫn giữ nguyên những gì đã có, kể cả phần bạn đã sửa ("Chạy lại (bổ sung phần còn thiếu)"). Sau khi cập nhật, nếu màn hình báo đã có phiên bản bảng mới hơn thì hãy chạy lại.

## Bật các chức năng (Quản lý tính năng)
Plugin có ba dòng trong "Cài đặt quản trị" → "Quản lý tính năng". **Khi cài đặt, tất cả đều là "Không sử dụng".** Khi một dòng đang tắt, màn hình và địa chỉ của nó trả về 404.

| Dòng | Nội dung |
| --- | --- |
| "Công cụ SNS" (`exment_sns.app`) | Các màn hình của plugin, xử lý mỗi phút, bảng điều khiển |
| "Gửi đến SNS" (`exment_sns.send`) | Mọi việc gửi đến mạng xã hội (tin nhắn theo bước, gửi hàng loạt, gửi cho một người, lời chào, trả lời). Khi tắt, không gửi gì cả. Lịch đã đặt vẫn giữ và tiếp tục khi bật lại |
| "Webhook từ SNS" (`exment_sns.webhook`) | Các địa chỉ công khai mà mạng xã hội dùng để báo kết bạn, chặn, tin nhắn và nhấn nút (`/exment-sns/webhook/{sns}/{key}`, mỗi tài khoản một địa chỉ) |

- "Gửi đến SNS" và "Webhook từ SNS" chỉ hoạt động khi "Công cụ SNS" là "Sử dụng".
- Khi "Gửi đến SNS" hoặc "Webhook từ SNS" đang tắt, phía trên các màn hình của plugin có thông báo và liên kết "Mở Quản lý tính năng".
- Site demo (chế độ demo của Exment) không bao giờ gửi, kể cả khi đã bật.

Thứ tự nên làm: bật "Công cụ SNS" → kết nối tài khoản và kiểm tra → bật "Webhook từ SNS" → cuối cùng bật "Gửi đến SNS".

## Thêm tài khoản LINE
Tại "Tài khoản" (màn hình đầu tiên của plugin), Quản trị SNS nhấn "Thêm tài khoản". Giữ "Mạng xã hội" là "LINE" và nhập các mục sau.

| Mục | Nội dung nhập |
| --- | --- |
| "Tên" | Tên hiển thị trong plugin |
| "Basic ID" | ID bắt đầu bằng @ (ví dụ `@abc1234`). Chỉ để hiển thị |
| "Trạng thái" | "Đang dùng" hoặc "Đã dừng". Tài khoản đã dừng không gửi gì |
| "Múi giờ" | Dùng cho giờ không gửi và cho "Sau bao nhiêu ngày lúc" của tin nhắn theo bước (ví dụ `Asia/Tokyo`) |
| "Giờ không gửi (từ)" / "Giờ không gửi (đến)" | Trong khoảng này không gửi tin nhắn theo bước; chúng được dời đến lúc kết thúc (ví dụ từ 21:00 đến 9:00) |
| "Lời chào khi kết bạn" | Mẫu gửi khi có người kết bạn với tài khoản. Gửi dưới dạng trả lời nên không tính vào số tin nhắn của tháng |
| "Từ để từ chối nhận" / "Từ để nhận lại" | Mỗi dòng một từ. Ban đầu là "配信停止" và "stop" / "配信再開" và "start" ([Từ chối nhận](/vi/plugin_sns?id=Từ-chối-nhận)) |

Đừng thay đổi "Mạng xã hội" của tài khoản về sau.

### Cài đặt kết nối
Màn hình tài khoản hiển thị trạng thái, múi giờ, giờ không gửi, "Kết nối" ("Đã đặt" hoặc "Chưa đặt"), "Webhook URL" và các yêu cầu cuối cùng từ LINE. Bên dưới, Quản trị SNS nhập "Cài đặt kết nối (chỉ Quản trị SNS)".

1. Ở "Access token", chọn "Mỗi lần lấy token ngắn hạn từ Channel ID và secret (khuyến nghị)".
2. Nhập "Channel ID" và "Channel secret" từ LINE Developers rồi nhấn "Lưu".

- Với "Dùng token dài hạn", bạn dán "Channel access token dài hạn" thay vào đó. Token dài hạn không bao giờ hết hạn; nếu bị lộ, bất kỳ ai cũng có thể gửi tin nhắn từ tài khoản này. Hãy dùng token ngắn hạn khi có thể.
- Giá trị đã nhập được mã hóa khi lưu và không bao giờ hiển thị lại. Màn hình chỉ hiện "Đã đặt" hoặc "Chưa đặt". Để trống một ô để giữ giá trị hiện tại.
- Trong danh sách tài khoản, tài khoản chưa có cài đặt kết nối hiện "Chưa thiết lập kết nối".

### Kiểm tra kết nối
Nhấn "Kiểm tra kết nối". Nếu được, sẽ hiện "Đã kết nối với LINE (tên bot)." và số tin nhắn còn lại tháng này. Nếu không, lý do hiện sau "Không thể kết nối với LINE:".

### Webhook URL
1. Sao chép "Webhook URL" trên màn hình tài khoản (`https://<site>/exment-sns/webhook/line/<khóa 24 ký tự>`).
2. Trong cài đặt "Messaging API" của kênh trên LINE Developers, nhập vào "Webhook URL", rồi bật "Use webhook" và "Webhook redelivery".
3. Đặt "Webhook từ SNS" thành "Sử dụng" trong Quản lý tính năng, rồi nhấn "Verify" trên LINE Developers.
4. Khi "Lần cuối nhận từ mạng xã hội" trên màn hình tài khoản hiện thời gian là đã kết nối.

- Khóa trong URL không phải bí mật: phần bảo vệ là chữ ký của LINE, được kiểm tra bằng Channel secret.
- "Tạo khóa webhook mới" làm thay đổi URL. Hãy nhập lại URL mới vào LINE Developers.
- Khi không nhận được gì, "Yêu cầu cuối cùng từ LINE bị từ chối" trên màn hình tài khoản hiện thời gian và lý do ([Sự cố thường gặp](/vi/plugin_sns?id=Sự-cố-thường-gặp)).

## Bạn bè và thẻ
- Người kết bạn với tài khoản LINE sẽ tự động có trong "Bạn bè". Chặn và bỏ chặn làm thay đổi "Trạng thái" ("Bạn bè" hoặc "Đã chặn").
- "Bạn bè" có thể lọc theo tài khoản, thẻ và trạng thái. Màn hình của một người bạn hiển thị thẻ, việc từ chối nhận, các kịch bản đang tham gia và tin nhắn qua lại.
- Thẻ được tạo trong bảng "Thẻ SNS" (từ "Bảng" ở phía trên plugin). Gắn thẻ ở mục "Thẻ" của người bạn, bằng nút trong tin nhắn (`tag_add` / `tag_remove`) hoặc sau một bước của kịch bản.
- Thẻ dùng để lọc gửi hàng loạt, và để bắt đầu và dừng kịch bản.
- Nếu người bạn là nhân viên trong công ty, hãy liên kết với người dùng Exment ở "Người dùng Exment liên kết".

## Mẫu tin nhắn
Mẫu tin nhắn được tạo trong bảng "Mẫu tin nhắn SNS". Chúng được dùng khi gửi cho một người, gửi hàng loạt, trong kịch bản và lời chào.

| Loại | Nội dung |
| --- | --- |
| "Văn bản" | Một đoạn văn bản. `{name}` trở thành tên hiển thị của người bạn (để trống khi gửi hàng loạt) |
| "Hình ảnh" | Hình ảnh từ URL `https://` |
| "Nút" | Tiêu đề, nội dung và tối đa 4 nút, có thể đặt hình ảnh phía trên. Nội dung tối đa 160 ký tự (60 nếu có tiêu đề hoặc hình ảnh). Nhập cả "Văn bản thay thế (hiển thị trong thông báo)" |

Viết mỗi nút một dòng theo dạng `nhãn|hành động|giá trị`. Các hành động là `url`, `message`, `tag_add`, `tag_remove`, `scenario` và `optout` (giá trị là ID của thẻ hoặc kịch bản). Ví dụ: `Xem thêm|url|https://example.com/`

## Gửi cho một người
Trên màn hình của một người bạn, "Gửi cho người bạn này" gửi một mẫu hoặc văn bản bạn nhập. Dùng 1 tin nhắn của tháng. Không gửi được cho người đã chặn tài khoản hoặc đã từ chối nhận. Người gửi được là Người gửi SNS và Quản trị SNS.

## Gửi hàng loạt
Nhân viên SNS tạo bản nháp gửi hàng loạt và gửi thử, sau đó Người gửi SNS gửi đi.

1. Tại "Gửi hàng loạt", nhấn "Tạo tin gửi hàng loạt" và nhập "Tiêu đề", "Tài khoản", "Người nhận" ("Lọc theo thẻ" hoặc "Tất cả"), "Thẻ (có bất kỳ thẻ nào)", "Thẻ loại trừ", "Mẫu tin nhắn" (tối đa 5) và "Thời điểm gửi".
2. Nhấn "Gửi thử (đến bạn bè thử nghiệm)". Tin được gửi đến những người bạn có "Người nhận thử" là Có; hãy đặt nó trên bản ghi bạn bè của chính bạn (LINE của bạn). Nếu nội dung thay đổi sau khi gửi thử, hãy gửi thử lại.
3. Người gửi SNS (hoặc Quản trị SNS) kiểm tra số người nhận và số tin còn lại tháng này rồi nhấn "Gửi". Nếu "Thời điểm gửi" ở tương lai, nút là "Hẹn giờ".

- **Nếu số tin nhắn còn lại tháng này không đủ, không gửi gì cả.** Người đã từ chối nhận không được tính.
- "Lọc theo thẻ" gửi cho những người có bất kỳ thẻ nào, mỗi lần 500 người (multicast). "Tất cả" dùng broadcast của LINE nếu không ai từ chối nhận; nếu có, gửi bằng multicast và bỏ qua những người đã từ chối nhận.
- Tin gửi hàng loạt đã hẹn giờ được xử lý mỗi phút gửi đúng giờ. "Hủy hẹn giờ" được đến 5 phút trước khi gửi.
- Sau khi gửi thì không thể hủy.

## Tin nhắn theo bước (kịch bản)
Kịch bản gửi nhiều tin nhắn lần lượt, ví dụ sau khi có người kết bạn với tài khoản.

1. Trong bảng "Kịch bản SNS", nhập "Tên", "Tài khoản" và "Bắt đầu": "Kết bạn", "Gắn thẻ" (kèm "Thẻ bắt đầu") hoặc "Thủ công hoặc nút". "Thẻ dừng" dừng kịch bản với người bạn có một trong các thẻ đó. Với "Cho phép tham gia lại", người đã hoàn tất có thể tham gia lại.
2. Thêm các bước trong "Các bước kịch bản SNS": "Thứ tự" (từ 1), "Cách chờ" ("Sau bao nhiêu phút" kể từ bước trước, hoặc "Sau bao nhiêu ngày lúc" một giờ theo múi giờ của tài khoản), "Mẫu tin nhắn" (tối đa 5), "Chỉ gửi khi có các thẻ này", "Không gửi khi có các thẻ này" và các thẻ thêm hoặc gỡ sau khi gửi.
3. Đặt "Trạng thái" của kịch bản thành "Đang dùng" ("Nháp" và "Đã dừng" không gửi gì).

- Xử lý mỗi phút gửi các bước đã đến giờ. Ngay trước mỗi lần gửi, nó kiểm tra lại rằng người đó vẫn là bạn bè, chưa từ chối nhận, không có thẻ dừng và không đang trong giờ không gửi (nếu đang trong giờ không gửi thì chờ đến khi kết thúc).
- Mỗi người bạn chỉ nhận mỗi bước một lần. Mỗi lần gửi dùng 1 tin nhắn của tháng.
- Thẻ được thêm sau một bước có thể bắt đầu một kịch bản khác bắt đầu bằng thẻ đó.

## Từ chối nhận
- Khi người bạn gửi một trong các "Từ để từ chối nhận" (ban đầu là "配信停止" hoặc "stop"), hoặc nhấn nút có hành động `optout`, tin nhắn gửi cho họ dừng lại, cùng với các kịch bản đang chạy. Một trong các "Từ để nhận lại" ("配信再開" hoặc "start") sẽ cho nhận lại. Mỗi lần như vậy, người bạn nhận một câu trả lời ngắn.
- Trên màn hình người bạn, "Dừng gửi tin nhắn" và "Gửi tin nhắn lại" cũng làm việc tương tự.
- Không gửi gì cho người đã từ chối nhận, trừ tin gửi thử.

## Nhật ký tin nhắn và bảng điều khiển
- "Nhật ký tin nhắn" hiển thị những gì đã gửi và đã nhận: thời gian, chiều, loại, tóm tắt, số người nhận và trạng thái ("Đang chờ", "Chờ gửi lại", "Đã gửi", "Thất bại"...). Có thể lọc theo tài khoản.
- Lần gửi thất bại do 429, lỗi 5xx hoặc hết thời gian chờ được gửi lại sau 10 giây, 30 giây, 2 phút và 10 phút với cùng một khóa gửi lại, nên người bạn không nhận cùng một tin nhắn hai lần. 400 và 403 không gửi lại; lý do được ghi vào nhật ký.
- "Bảng điều khiển" hiển thị tổng của tất cả tài khoản, rồi từng tài khoản: bạn bè, lượt chặn, số đã gửi trong 30 ngày, số tin còn lại tháng này, biểu đồ theo ngày của bạn bè mới, lượt chặn và số đã gửi, và các nút được nhấn nhiều nhất. Có thể lọc theo một tài khoản. Cũng có thể đặt vào [Dashboard](/vi/dashboard) của Exment dưới dạng hộp "Plugin".
- Nội dung webhook bị xóa sau 30 ngày, nội dung đã gửi (giữ lại để gửi lại) bị xóa sau 180 ngày.

## Vai trò và quyền
Thiết lập tạo ba nhóm vai trò. Quản trị viên hệ thống thêm người vào ở "[Nhóm vai trò](/vi/role_group)".

| Nhóm vai trò | Có thể |
| --- | --- |
| "Quản trị SNS" (`sns_admin_group`) | Tài khoản và cài đặt kết nối (secret, token), và mọi việc khác |
| "Nhân viên SNS" (`sns_staff_group`) | Bạn bè, thẻ, mẫu tin nhắn, kịch bản, bản nháp và gửi thử của gửi hàng loạt. Không gửi được gửi hàng loạt |
| "Người gửi SNS" (`sns_sender_group`) | Gửi, hẹn giờ và hủy hẹn giờ gửi hàng loạt. Gửi cho một người |

Quản trị viên hệ thống làm được mọi việc mà Quản trị SNS làm được. Người dùng không thuộc nhóm nào sẽ thấy "Bạn không có quyền dùng màn hình này". Mục "SNS" trong menu chỉ hiện với người dùng được phép.

## Bảo mật và dữ liệu cá nhân
- Channel secret và access token được mã hóa và lưu riêng với các bảng bạn nhìn thấy. Chúng không bao giờ hiện trên màn hình và không bao giờ ghi vào nhật ký (kể cả nội dung hay header của yêu cầu).
- **Ban đầu việc gửi đang tắt.** Không gửi gì cho đến khi bật "Gửi đến SNS" trong Quản lý tính năng; tắt nó sẽ dừng mọi việc gửi ngay lập tức.
- Yêu cầu webhook không có chữ ký đúng của LINE bị từ chối. Khi có quá nhiều yêu cầu sai từ cùng một địa chỉ, địa chỉ đó bị từ chối trong 30 phút.
- Khi đổi `APP_KEY`, không dùng `php artisan key:generate` (các bí mật đã lưu sẽ không đọc được nữa). Hãy sao lưu, rồi chạy `php artisan exment:app-key rotate`, tiếp theo là `php artisan exment:app-key migrate`. Các bí mật của plugin cũng được chuyển.
- ID, tên hiển thị, hình ảnh và tin nhắn của người bạn là dữ liệu cá nhân. Hãy ghi mục đích và liên kết đến điều khoản sử dụng trong mẫu lời chào. Sự đồng ý có thể lưu trong "Đồng ý SNS".

## Sắp có: Meta, X và Google
"Mạng xã hội" ở "Tài khoản" liệt kê Meta (Facebook, Instagram), X và Google với nhãn "Đang chuẩn bị". Chúng chưa dùng được: không gửi và không nhận gì. Khi sẵn sàng, bạn thêm tài khoản ở cùng chỗ, và bạn bè, thẻ, mẫu tin nhắn, kịch bản, gửi hàng loạt hoạt động giống nhau.

## Sự cố thường gặp
| Sự cố | Cần kiểm tra |
| --- | --- |
| Màn hình trả về 404 | "Công cụ SNS" đã là "Sử dụng" trong Quản lý tính năng chưa |
| Hiện "Công cụ SNS chưa được thiết lập." | Chạy "Thiết lập" |
| Không gửi được gì | "Gửi đến SNS" có là "Sử dụng" không. "Trạng thái" của tài khoản có là "Đang dùng" không. [Task schedule](/vi/additional_task_schedule) có đang chạy không (tin nhắn theo bước, gửi hàng loạt đã hẹn giờ). Site demo không bao giờ gửi |
| "Verify" trên LINE Developers thất bại | "Webhook từ SNS" có là "Sử dụng" không. Xem "Yêu cầu cuối cùng từ LINE bị từ chối" trên màn hình tài khoản |
| `signature_mismatch` | Channel secret không khớp với kênh của URL. Nhập lại Channel secret trong "Basic settings" |
| `key_unknown` | URL cũ hoặc URL của tài khoản khác. Sau "Tạo khóa webhook mới", hãy nhập URL mới vào LINE Developers |
| `rate_limited` | Có quá nhiều yêu cầu sai từ địa chỉ đó. Chờ 30 phút, rồi kiểm tra URL và secret |
| Thông báo của Liên kết LINE của Exment không đến nữa | Cả hai đang dùng cùng một kênh. Hãy dùng kênh riêng cho plugin này |
| "Không đủ tin nhắn còn lại trong tháng này" | Kiểm tra gói của Tài khoản LINE chính thức. "Kiểm tra kết nối" hiển thị số tin còn lại |
| Tin gửi thử của gửi hàng loạt không đến | Đặt "Người nhận thử" là Có trên bản ghi bạn bè của chính bạn |

## Mục liên quan
- [Danh sách plugin chính thức và gói](/vi/plugin_official)
- [Liên kết LINE](/vi/line)
- [Quản lý tính năng](/vi/feature)
- [Task schedule](/vi/additional_task_schedule)
- [README (GitHub)](https://github.com/exceedone/exment-plugins/blob/main/sns/README.md)

## Trang tiếp theo
[Ghi chú phát hành](/release_note)
