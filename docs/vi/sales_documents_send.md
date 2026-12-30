# Gửi chứng từ qua email
Gửi báo giá, hóa đơn, phiếu giao hàng, biên lai... đã phát hành cho khách hàng qua email. Email không đính kèm PDF mà chứa **liên kết để nhận chứng từ**. Người nhận mở liên kết, xem chứng từ và tải PDF, không cần đăng nhập. Thời điểm mở và tải xuống được ghi lại trong Exment.  
Trang này dành cho người gửi chứng từ, và cho quản trị viên hệ thống bật tính năng này.

※ Tính năng này dùng được từ Exment v7.3.3 trở lên.  
※ Ban đầu tính năng này tắt. Quản trị viên hệ thống bật cả "Bố cục chứng từ" và "Gửi chứng từ qua email" trong "Cài đặt hệ thống" > "[Quản lý tính năng](/vi/feature)".  
※ Chỉ gửi được chứng từ đã **phát hành** từ nút "Chứng từ". Chứng từ chỉ xem trước thì không gửi được.

## Quy trình
1. Trên trang dữ liệu (ví dụ một hóa đơn), nhấn "Chứng từ" > "Phát hành và lưu làm tệp đính kèm" để phát hành chứng từ.
2. Nhấn "Gửi qua email" trong cùng nút "Chứng từ".
3. Nhập địa chỉ email người nhận và các mục khác, rồi nhấn [Gửi].
4. Người nhận nhận được email, mở trang nhận từ nút trong email và tải PDF.
5. Kiểm tra trạng thái của chứng từ đã gửi (đã mở, đã tải xuống...) trên trang "Gửi qua email".

## Gửi
1. Mở trang dữ liệu của chứng từ.
2. Nhấn nút "Chứng từ" ở góc trên bên phải và chọn "Gửi qua email".  
   "Gửi qua email" chỉ hiện khi dữ liệu đó đã có ít nhất một chứng từ được phát hành, và chỉ với người có quyền sửa dữ liệu đó.
3. Trang "Gửi chứng từ qua email" liệt kê các chứng từ đã phát hành từ dữ liệu đó, theo thứ tự phát hành. Trong ô của chứng từ cần gửi, nhập:

| Mục | Nội dung |
|---|---|
| Địa chỉ email người nhận | Bắt buộc. Một địa chỉ |
| Tên người nhận | Tên trong email. Để trống: người nhận ghi trên chứng từ |
| CC | Các địa chỉ khác, cách nhau bằng dấu phẩy, tối đa 10 |
| Tiêu đề | Để trống: "Bạn đã nhận được hóa đơn từ &lt;công ty&gt;." |
| Số ngày dùng được liên kết | Ban đầu là 30; từ 1 đến 365. Liên kết dùng được đến hết ngày cuối cùng |

4. Nhấn [Gửi]. Thông báo "Đã gửi đến (địa chỉ)." hiện ra.

![nút "Chứng từ" trên trang dữ liệu đang mở, thấy "Phát hành và lưu làm tệp đính kèm" và "Gửi qua email"](../img/sales_documents/vi_01_document_buttons.png)
![trang "Gửi chứng từ qua email" (ô của chứng từ đã phát hành, các ô nhập, và bảng các lần gửi bên dưới)](../img/sales_documents/vi_02_send_by_mail.png)

- Chỉ người có quyền sửa dữ liệu mới gửi được (cũng là người phát hành được).
- Mỗi lần nhấn [Gửi] gửi cho một người nhận và CC. Muốn gửi cho người khác thì gửi thêm lần nữa. Mỗi lần gửi có liên kết riêng.

## Email người nhận nhận được
Tên người gửi của email là đơn vị phát hành chứng từ (tên công ty). Email gồm:

- "Bạn đã nhận được (hóa đơn) từ (công ty)."
- Nút "Mở (hóa đơn)" (trong email dạng văn bản là dòng chữ và URL)
- Tóm tắt: Gửi đến, Gửi từ và các mục chính của chứng từ (tổng tiền...)
- Ngày cuối cùng dùng được liên kết

Có thể đổi nội dung email trong [mẫu thông báo](/vi/mail) "Gửi chứng từ". Mẫu này được tạo vào lần gửi đầu tiên. Các biến dùng được:

| Biến | Giá trị |
|---|---|
| `${document_to}` | Tên người nhận |
| `${document_from}` | Tên đơn vị phát hành |
| `${document_title}` | Tên chứng từ (Hóa đơn...) |
| `${document_button}` | Nút "Mở (chứng từ)" |
| `${document_url}` | URL của liên kết nhận |
| `${document_summary}` | Tóm tắt chứng từ (dạng bảng) |
| `${document_expires}` | Ngày cuối cùng dùng được liên kết |

- Email dạng HTML hay văn bản theo cài đặt định dạng email trong [Thiết lập hệ thống](/vi/system_setting).
- Liên kết có vai trò như chìa khóa, nên nội dung email không được lưu trong lịch sử gửi email.

![email người nhận nhận được ("Bạn đã nhận được hóa đơn từ...", nút "Mở hóa đơn", bảng tóm tắt)](../img/sales_documents/vi_03_mail_log.png)

## Trang nhận (màn hình người nhận thấy)
Khi người nhận nhấn nút trong email, trang nhận mở ra. URL có dạng `https://<URL Exment>/receive/<khóa>`. Không cần đăng nhập.

- Phía trên: "Bạn đã nhận được (hóa đơn) từ (công ty)" và phần tóm tắt (Gửi đến, Gửi từ, các mục chính của chứng từ).
- Nút "Tải (hóa đơn)" để tải PDF.
- Dòng "Liên kết này dùng được đến (ngày)." hiện ra.
- Phía dưới, chứng từ (khổ A4) được hiển thị nguyên vẹn.

![trang nhận (bảng tóm tắt, nút tải xuống, ngày hết hạn, chứng từ A4 bên dưới)](../img/sales_documents/vi_04_receive_page.png)

※ Trong ảnh, khung chứng từ A4 ở dưới bị trắng (công cụ chụp ảnh không vẽ PDF bên trong trang). Màn hình thật có hiện chứng từ.

Liên kết đã hết hạn hoặc đã bị dừng sẽ hiện "Không dùng được liên kết này" và "Liên kết đã hết hạn hoặc đã bị dừng. Vui lòng liên hệ người gửi." Không hiện gì của chứng từ.

### Trang và PDF giữ nguyên như lúc phát hành
- Phần tóm tắt trong email và trên trang là **giá trị tại thời điểm phát hành**. Sửa dữ liệu sau đó cũng không làm chúng thay đổi, để luôn khớp với PDF.
- PDF giao cho người nhận chính là PDF đã phát hành, không tạo lại. Nếu tệp PDF đã phát hành bị mất hoặc bị thay đổi, trang nhận sẽ không mở được.
- Muốn sửa dữ liệu và gửi lại, xem [Sửa chứng từ đã phát hành](/vi/sales_documents_flow?id=sửa-chứng-từ-đã-phát-hành).

## Các lần gửi và trạng thái
Bảng dưới mỗi chứng từ trên trang "Gửi chứng từ qua email" liệt kê các lần gửi, mới nhất ở trên.

| Cột | Nội dung |
|---|---|
| Địa chỉ email người nhận | Kèm các địa chỉ CC nếu có |
| Thời điểm gửi | |
| Trạng thái | Đã gửi, Đã mở, Đã tải xuống, Hết hạn, Đã dừng |
| Đã mở | Thời điểm mở lần đầu và số lần mở |
| Đã tải xuống | Thời điểm tải lần đầu và số lần tải |

- "Đã mở" được tính khi trang nhận hiện ra trong trình duyệt của người nhận. Việc chương trình quét virus của email đọc trước liên kết không được tính.
- Mỗi lần mở và tải được ghi lại thời điểm và nơi truy cập (địa chỉ IP và trình duyệt). Địa chỉ IP được lưu theo cài đặt "IP address in the logs" trong [Log Management](/log_management#personal-data-in-the-logs).
- Chỉ người có quyền sửa dữ liệu mới mở được trang này, vì trang hiện địa chỉ email người nhận và thời điểm họ mở.
- Cột "Trạng thái" của dữ liệu (Đã gửi...) không tự đổi khi gửi. Hãy đổi bằng tay nếu cần.

## Dừng liên kết
Dừng liên kết khi gửi nhầm, hoặc khi đã gửi lại bản mới.

1. Trên trang "Gửi chứng từ qua email", nhấn [Dừng liên kết] ở dòng cần dừng.
2. Nhấn OK ở "Dừng liên kết này? Người nhận sẽ không mở được nữa."

Liên kết đã dừng không bật lại được. Muốn gửi lại thì gửi lần mới.

## Gửi từ plugin chứng từ (ExmentSales)
Các phần trên là tính năng của chính Exment. Khi cài plugin chính thức "Exment Plugin Sales" (ExmentSales, đang chuẩn bị phát hành), bạn còn có thể:

- **Gửi từ màn hình soạn**: "Gửi qua email" ở phía trên màn hình soạn mở trang "Gửi chứng từ qua email" ở trên.
- **Gửi nhiều cùng lúc từ danh sách**: đánh dấu các chứng từ trong danh sách và nhấn "Gửi mục đã chọn qua email".
  - Gửi đến "Email nhận hóa đơn" của khách hàng; nếu trống thì đến "Email" của khách hàng.
  - Chứng từ đã từng phát hành sẽ gửi bản phát hành mới nhất. Chứng từ chưa phát hành sẽ được phát hành trước rồi gửi.
  - Các chứng từ không gửi được (không có email, không có quyền...) được liệt kê theo số.
  - Không nhập được CC, tiêu đề và số ngày: tiêu đề theo mặc định, liên kết dùng được 30 ngày.
  - Mỗi lần chọn được tối đa 100 chứng từ.
- **Trạng thái trong danh sách**: có thể lọc theo Bản nháp, Đã phát hành, Đã gửi, Đã mở, Đã thanh toán. Chứng từ có lần gửi cuối đã được mở hoặc tải xuống là "Đã mở".

![danh sách chứng từ của ExmentSales (các nút trạng thái, ô đánh dấu, nút "Gửi mục đã chọn qua email")](../img/sales_documents/vi_05_sales_list.png)

## Cài đặt cho quản trị viên
- **Gửi email**: bảo đảm Exment gửi được email ([Thiết lập gửi email](/vi/mailsend_setting)).
- **Bố cục chứng từ và đơn vị phát hành**: để phát hành chứng từ, cần có bố cục chứng từ đang hiệu lực và đã đăng ký đơn vị phát hành (tên công ty...). Xem [Bố cục chứng từ](/vi/document_layout) và [Đơn vị phát hành](/vi/document_issuer).
- **URL của trang nhận**: trang nhận nằm ở `/receive/`, ngoài trang quản trị (`/admin`). Người nhận mở từ internet, nên đừng chặn URL này ở máy chủ web, reverse proxy hay WAF. Giới hạn địa chỉ IP cho các màn hình của Exment không áp dụng cho trang này.
- Có thể đổi phần `receive` bằng `EXMENT_DOCUMENT_RECEIVE_PATH` trong `.env`.
- Trang nhận được trả về với cài đặt để công cụ tìm kiếm không đưa vào kết quả.
- Trong [chế độ bảo trì](/vi/maintenance), trang bảo trì hiện thay cho trang nhận, giống như biểu mẫu công khai và liên kết chia sẻ.

## Quy định và giới hạn
| Mục | Quy định |
|---|---|
| CC | Tối đa 10 mỗi lần gửi |
| Số ngày dùng được liên kết | Ban đầu 30, từ 1 đến 365 |
| Gửi | Tối đa 30 lần mỗi phút cho mỗi người dùng |
| Trang nhận | Tối đa 60 lần mỗi phút từ cùng một nơi |
| Ai gửi được | Người có quyền sửa dữ liệu |

## Sự cố thường gặp
| Sự cố | Cần kiểm tra |
|---|---|
| Nút "Chứng từ" không có "Gửi qua email" | Đã bật cả "Bố cục chứng từ" và "Gửi chứng từ qua email" chưa. Dữ liệu đã có chứng từ phát hành chưa. Bạn có quyền sửa dữ liệu không |
| Hiện "Chưa có chứng từ nào được phát hành." | Phát hành trước bằng "Chứng từ" > "Phát hành và lưu làm tệp đính kèm" |
| Hiện "Chứng từ này được phát hành trước khi có chức năng gửi. Hãy phát hành lại rồi gửi." | Chứng từ được phát hành trước v7.3.3. Phát hành lại và gửi bản mới |
| Hiện "Không có tệp của chứng từ đã phát hành." | PDF đã phát hành (tệp đính kèm) đã bị mất. Phát hành lại |
| Hiện "CC tối đa 10 địa chỉ." | Giảm CC xuống 10 địa chỉ trở xuống |
| Hiện "Địa chỉ email "…" không hợp lệ." | Sửa địa chỉ người nhận hoặc CC |
| Người nhận báo "Không dùng được liên kết này" | Liên kết đã hết hạn hoặc đã bị dừng. Gửi lại |
| Email không đến | Kiểm tra [Thiết lập gửi email](/vi/mailsend_setting) và lịch sử gửi email. Nhờ người nhận xem cả thư mục thư rác |
| Không chuyển sang "Đã mở" | Người nhận chưa mở trang nhận, hoặc trang chưa tải xong trong trình duyệt |

## Mục liên quan
- [Sao chép, gộp và tạo chứng từ hằng tháng](/vi/sales_documents_flow)
- [Bán hàng (CRM / SFA)](/vi/feature_sales)
- [Quản lý tính năng](/vi/feature)
- [Mẫu thông báo](/vi/mail)
- [Thiết lập gửi email](/vi/mailsend_setting)
