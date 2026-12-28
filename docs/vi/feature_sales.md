# Bán hàng (CRM / SFA)
Tính năng thêm cùng lúc các bảng, view, dashboard, menu và các thứ khác để quản lý khách hàng, cơ hội bán hàng, báo giá, hợp đồng và hoạt động. Đây là một dòng của [Quản lý tính năng](/vi/feature).

※Tính năng này dùng được từ Exment v7.3.0 trở đi.  
※Lúc đầu là "không dùng". Khi chuyển sang "dùng", những gì ở mục "Những gì được thêm" sẽ được tạo trên trang.

## Chuyển sang "dùng"
Làm theo một trong hai cách sau.

- **Từ Quản lý tính năng**: đăng nhập bằng quản trị viên hệ thống rồi mở "Cài đặt quản trị" → "[Quản lý tính năng](/vi/feature)". Chuyển "Bán hàng (CRM / SFA)" trong "Tính năng của Exment" sang "dùng" rồi lưu.
- **Từ màn hình thiết lập ban đầu**: ở mục "Tính năng" của [màn hình thiết lập ban đầu](/vi/first_setting) khi mới cài đặt, đánh dấu "Sử dụng Bán hàng (CRM / SFA)?" trong "Dùng ngay từ đầu". Nó được thêm sau khi lưu thiết lập ban đầu. Bạn cũng có thể chuyển sang "dùng" sau ở Quản lý tính năng.

Khi xong, sẽ có thông báo rằng các bảng, view, dashboard, menu, v.v. đã được thêm.  
Sau đó, hãy thêm người dùng vào nhóm vai trò "Bán hàng" ở màn hình [Nhóm vai trò](/vi/role_group).

※Ai được dùng không quyết định ở Quản lý tính năng mà bằng nhóm vai trò "Bán hàng" (quyền của các bảng).  
※Menu được thêm có thể di chuyển hoặc gỡ ra ở màn hình menu.

## Những gì được thêm

### Bảng
| Bảng | Tên bảng | Các cột chính |
| --- | --- | --- |
| Khách hàng | `sales_customer` | Tên khách hàng, phân loại (tiềm năng, đang giao dịch, đã ngừng giao dịch), địa chỉ, điện thoại, email, website, người phụ trách |
| Người liên hệ của khách hàng | `sales_customer_contact` | Họ tên, phòng ban, chức vụ, điện thoại, email (các dòng của một khách hàng) |
| Cơ hội bán hàng | `sales_deal` | Tên cơ hội, khách hàng, giai đoạn, số tiền dự kiến, ngày dự kiến chốt, khả năng, người phụ trách |
| Báo giá | `sales_quote` | Tiêu đề, khách hàng, cơ hội, ngày báo giá, hạn hiệu lực, tổng |
| Chi tiết báo giá | `sales_quote_detail` | Tên hàng, số lượng, đơn vị, đơn giá, thành tiền (các dòng của một báo giá) |
| Hợp đồng | `sales_contract` | Tên hợp đồng, khách hàng, cơ hội, ngày ký, ngày bắt đầu, ngày kết thúc, tự động gia hạn, số tiền, văn bản hợp đồng |
| Hoạt động | `sales_activity` | Loại (thăm, gọi điện, email, việc tiếp theo), tiêu đề, ngày giờ, khách hàng, cơ hội, người phụ trách (lúc đầu là người đang đăng nhập), nội dung |

### View
- **Kanban theo giai đoạn** (cơ hội bán hàng): [View Kanban](/vi/view_kanban) xếp các cơ hội theo giai đoạn, có tổng số tiền dự kiến của từng giai đoạn. Kéo thẻ sẽ đổi giai đoạn.
- Các view mà dashboard dùng (5 ô của dashboard, ở dưới)

### Bảng điều khiển bán hàng
"Bảng điều khiển bán hàng" được thêm làm mục đầu tiên của menu "Bán hàng & khách hàng". Gồm 5 ô:

- Đơn hàng dự kiến theo tháng (biểu đồ cột)
- Cơ hội đang mở theo người phụ trách: số lượng và số tiền dự kiến
- Hoạt động tháng này
- Báo giá sắp hết hạn (14 ngày)
- Hợp đồng sắp kết thúc (30 ngày)

### Menu
Menu "Bán hàng & khách hàng" gồm bảng điều khiển bán hàng, khách hàng, cơ hội bán hàng, báo giá, hợp đồng và hoạt động. Bảng điều khiển bán hàng đứng đầu. Có thể di chuyển hoặc gỡ ra ở màn hình [Menu](/vi/menu).  
※Tên nội bộ của dashboard là `exment_sales_dashboard`, nên được tạo riêng với dashboard tên `sales_dashboard` mà trang tự tạo.  
※Nếu trang đã trỏ mục menu "Bảng điều khiển bán hàng" sang dashboard khác, khi cài lại nó sẽ trỏ về bảng điều khiển bán hàng (liên kết đã đổi sang thứ không phải dashboard thì giữ nguyên).

### Thông báo
"Hợp đồng sắp hết hạn (trước 30 ngày)": lúc 9 giờ, 30 ngày trước ngày kết thúc của hợp đồng, người tạo hợp đồng và những người xem được hợp đồng sẽ nhận thông báo trong Exment. Số ngày và các thứ khác đổi ở màn hình [Thông báo](/vi/notify).

### Nhóm vai trò "Bán hàng"
Nhóm vai trò được xem, tạo và sửa tất cả dữ liệu của 7 bảng ở trên. Hãy thêm người dùng vào đây.

## Lưu ý
- **Khi thất bại giữa chừng**: những gì đã tạo được vẫn giữ nguyên. Sẽ có thông báo và dòng trở lại "không dùng". Chuyển lại sang "dùng" rồi lưu thì chỉ tạo những gì còn thiếu (cả phần còn thiếu của view hoặc dashboard đã tạo dở). Nếu thất bại ở màn hình thiết lập ban đầu, thiết lập ban đầu vẫn hoàn tất; hãy chuyển sang "dùng" sau ở Quản lý tính năng.
- **Khi dừng giữa chừng trong lúc đang "dùng"** (ví dụ hết thời gian): trong khi còn thiếu bảng hoặc dashboard, dòng trong Quản lý tính năng hiện "Thiếu một phần những gì được thêm (một bảng hoặc bảng điều khiển). Khi lưu, phần còn thiếu sẽ được thêm." Lưu thì phần còn thiếu được thêm. Nếu thất bại, dòng vẫn ở "dùng"; lần lưu sau sẽ thử lại.
- **Dù chuyển sang "dùng" bao nhiêu lần**, cũng không tạo trùng. Những gì trang đã đổi (tên bảng và view, nhãn, số ngày của thông báo, nhóm vai trò, menu) vẫn giữ nguyên.
- **Những gì đã xóa không quay lại chỉ bằng việc lưu**: sau khi cài xong hoàn toàn, các bảng, view, dashboard và menu mà trang cố ý xóa sẽ không được tạo lại khi lưu Quản lý tính năng. Chuyển dòng sang "không dùng" (lưu) rồi lại "dùng" (lưu) thì những gì còn thiếu được tạo lại, kể cả thứ đã xóa.
- **"Không dùng" không xóa và không ẩn gì cả**: bảng, dữ liệu, view, dashboard, menu, thông báo và nhóm vai trò vẫn còn, và menu vẫn hiện. Khi không dùng nữa, hãy gỡ khỏi [Menu](/vi/menu) hoặc gỡ người dùng khỏi nhóm vai trò.
- **Khi trang có bảng trùng tên**: nếu trang đã có bảng riêng trùng tên với các bảng bán hàng (`sales_customer`, `sales_deal` và các bảng khác bắt đầu bằng `sales_`), sẽ không tạo bảng mới mà thêm các cột còn thiếu vào các bảng đó. Cột và dữ liệu hiện có vẫn giữ nguyên.
- **Trang đã cài template bán hàng cũ**: ở trang đã cài [Mẫu](/vi/template) cũ "Sales pack" (営業パック), chỉ thêm những gì còn thiếu như trên. Cột giai đoạn của cơ hội bán hàng giữ tên cũ (tiếng Nhật là 「状態」; trang mới cài là 「段階」). Muốn đổi, hãy đổi ở màn hình [Cột tùy chỉnh](/vi/column).

## Nhập dòng chi tiết cho lịch tự động tạo hóa đơn
Màn hình "Tự động tạo hóa đơn" không hiển thị chỗ nhập dòng chi tiết. Hãy nhập như sau.

1. Trong menu, mở "Bán hàng & khách hàng" > "Tự động tạo hóa đơn", nhấn "Thêm mới". Nhập "Tên lịch", "Khách hàng", "Ngày bắt đầu", kiểm tra "Ngày lập hóa đơn" và "Mấy tháng một lần" rồi lưu.
2. Trong danh sách, mở chi tiết của lịch đó. Nhấn "Tìm kiếm dữ liệu liên quan" ở trên cùng bên phải.
3. Nhấn dấu "+" màu xanh ở bên phải "Chi tiết tự động tạo hóa đơn".
4. Ở mục "Tự động tạo hóa đơn" trên cùng, chọn tên lịch đã tạo ở bước 1.
5. Nhập "Tên hàng", "Số lượng", "Đơn giá". "Thành tiền" được điền tự động. Kiểm tra "Thuế suất" rồi nhấn "Lưu".
6. Nếu có từ hai dòng trở lên, hãy lặp lại bước 3 đến 5.

**Sau khi lưu lịch, hãy nhập ngay các dòng chi tiết.** Nếu không có dòng nào, vào ngày tạo hóa đơn, một hóa đơn 0 yên sẽ được tạo dưới dạng bản nháp và dùng mất một số hóa đơn (không tự động gửi). Ngày tạo hóa đơn là ngày trước ngày lập hóa đơn đúng bằng số ngày ở mục "Tạo trước mấy ngày" (nếu là 0 thì chính là ngày lập hóa đơn). Hãy xem lại các dòng chi tiết trước ngày đó.

Người trong nhóm vai trò "Bán hàng" làm được tất cả các bước này. Ở trang web tự đặt quyền, cần có quyền chỉnh sửa "Tự động tạo hóa đơn" và "Chi tiết tự động tạo hóa đơn", cùng quyền xem "Khách hàng". Người không có quyền với dòng chi tiết sẽ không thấy "Tìm kiếm dữ liệu liên quan". Nếu người tạo lịch không có quyền tạo hóa đơn thì hóa đơn không được tạo, và người đó nhận được thông báo.

Có thể xem các dòng đã nhập ở màn hình "Tìm kiếm dữ liệu liên quan" của bước 2. Mục ở bước 4 để trống khi mở, vì vậy nên đặt "Tên lịch" dễ hiểu để không chọn nhầm.

## Khóa bằng thiết lập máy chủ
Ghi `sales` vào `EXMENT_FEATURES_LOCKED` trong `.env` của máy chủ thì tính năng này bị cố định ở "không dùng" và cũng không hiện ở màn hình thiết lập ban đầu. Xem [Khóa tính năng bằng thiết lập máy chủ](/vi/feature?id=khóa-tính-năng-bằng-thiết-lập-máy-chủ).

## Những điều cần chú ý về tổng cộng và số chứng từ
Các lỗi này có ở các phiên bản đến v7.3.22. Cho đến khi có bản sửa, hãy làm như sau.

- **Báo giá, đơn hàng, phiếu giao hàng và hóa đơn chỉ nhập tổng cộng bằng tay, không có dòng chi tiết (hoặc các dòng có thành tiền trống hay bằng 0) (từ v7.3.0):** lần lưu tiếp theo sẽ làm tổng cộng thành 0 (kể cả chỉ sửa ghi chú). Hãy thêm một dòng chi tiết trước: tên hàng tùy ý (ví dụ "Trọn gói"), số lượng 1, đơn giá là tạm tính cũ (chưa thuế), thuế suất là thuế suất cũ, rồi kiểm tra tổng cộng (có thể lệch 1 yên). Chỉ nhập đơn giá bằng tổng cộng với thuế suất "0% (miễn thuế)" khi giao dịch không chịu thuế (nếu không, thuế trên bản in là 0 và hóa đơn bị sai).
- **Chứng từ có dòng chi tiết và tổng cộng đã được sửa bằng tay (từ v7.3.0):** lần lưu tiếp theo sẽ đưa tổng cộng về số tính từ các dòng chi tiết. Tổng cộng trên bản in và trong email là số được tính, kể cả trước lần lưu đó. Khoản giảm giá, v.v. hãy nhập thành một dòng chi tiết.
- **Trang nâng cấp từ 7.2 trở xuống và dùng báo giá của mẫu bán hàng:** nếu tổng cộng nhập tay khác với tổng của các dòng chi tiết, lần lưu tiếp theo sẽ thay bằng số tính từ các dòng chi tiết (gồm thuế nếu có ô thuế suất; thuế suất để trống tính là 0%). Chỉ cập nhật thì không có gì thay đổi. Nếu muốn giữ số tiền, hãy ghi lại trước khi lưu.
- **Cách xem tổng cộng trước đó:** mở chứng từ rồi nhấn ngày giờ trước đó trong "Lịch sử cập nhật" ở cuối trang, có thể sẽ xem được. Hãy sửa các dòng chi tiết để ra đúng số tiền đó. Đừng dùng "Khôi phục phiên bản sửa đổi này" (mọi thay đổi sau đó cũng bị hoàn lại).
- **Báo giá, đơn hàng, phiếu giao hàng và hóa đơn khôi phục từ thùng rác:** nếu các dòng chi tiết có thành tiền, tổng cộng thành 0. Hãy mở ra và lưu một lần: tổng cộng được tính lại từ các dòng chi tiết (tổng cộng nhập lại bằng tay sẽ không trở lại). Nếu không có dòng chi tiết, tổng cộng vẫn còn nhưng lần lưu tiếp theo sẽ thành 0: hãy thêm một dòng chi tiết trước khi lưu. Nếu thành tiền của mọi dòng đều trống hay bằng 0, tổng cộng thành 0 và lưu lại cũng không trở lại.
- **Chứng từ được đánh số tự động, như báo giá và hóa đơn:** khi nhiều người cùng lưu một lúc, có thể có chứng từ không được đánh số (thường xảy ra vào đầu tháng). Hãy xem trong danh sách có chứng từ nào chưa có số không (với hóa đơn: mở "Lọc", đánh dấu "Trống" của "Số hóa đơn" rồi nhấn "Tìm kiếm"). Mở chứng từ chưa có số rồi lưu thì sẽ có số tiếp theo của tháng theo ngày của chứng từ (thứ tự số khi đó khác với thứ tự tạo).
- **Trang đã đổi cột đơn giá trong dòng chi tiết thành số thập phân:** đơn giá được làm tròn đến yên trước khi nhân với số lượng nên thành tiền có thể bị sai (ví dụ 10,5 yên × 100 thành 1.100 yên). Hãy kiểm tra thành tiền của các dòng chi tiết (cả hóa đơn do "Tự động tạo hóa đơn" tạo ra). Lỗi này không xảy ra ở trang chỉ dùng đơn giá là số nguyên (thiết lập ban đầu). Chúng tôi dự định sửa ở phiên bản sau.

## Kiểm tra hóa đơn "Đã gồm thuế"
Từ v7.3.0 đến v7.3.21, khi ô "Thuế" của hóa đơn là "Đã gồm thuế", số tiền trên bản in và trong email bị cộng thuế thêm một lần nữa (tổng trên màn hình là đúng). **Lỗi này đã được sửa ở v7.3.22. Sau khi cập nhật, có thể dùng "Đã gồm thuế" như bình thường.** Với các hóa đơn "Đã gồm thuế" đã gửi, hãy kiểm tra số tiền như bên dưới (kể cả hóa đơn do lịch trong "Tự động tạo hóa đơn" tạo ra hằng tháng). Khi trong bố cục chứng từ có ghi tay là chưa gồm thuế (`exclusive`), thiết lập đó vẫn được dùng sau khi cập nhật.

Ví dụ: màn hình 11,000 thì bản in 12,100 (10%); 10,800 thì 11,664 (8%); 16,000 thì 17,100 (dòng chi tiết 10% và 0%).

### Tạo hóa đơn với "Chưa gồm thuế"
Đây là cách dùng cho các phiên bản đến v7.3.21 khi chưa thể cập nhật. Từ v7.3.22 thì không cần.

- Đổi ô "Thuế" thành "Chưa gồm thuế" và **sửa cả đơn giá thành giá chưa thuế** (ví dụ: đơn giá 11,000 → 10,000). Nếu chỉ đổi thành "Chưa gồm thuế", tổng trên màn hình cũng bị lớn hơn.
- Giữ nguyên đơn giá của dòng "0% (miễn thuế)".
- Với một số số tiền, khi chọn "Chưa gồm thuế" sẽ lệch 1 yên và không tạo được cùng tổng (ví dụ 1,000 yên đã gồm thuế 10%). Khi đó hãy chờ đến khi cài bản đã sửa, hoặc tạo hóa đơn bằng cách khác.

### Tìm hóa đơn "Đã gồm thuế"
Không tìm được bằng "Lọc" của danh sách. (Số tiền thuế cũng có tên là "Thuế". Hãy tìm cột có giá trị "Đã gồm thuế" và "Chưa gồm thuế".)

- **Khi có ít:** hiển thị cột đó trong chế độ xem (cần quyền tạo chế độ xem).
    1. Ở danh sách hóa đơn, mở menu chế độ xem ở góc trên bên phải → "Mở cài đặt" → "Nhân bản chế độ xem hiện tại".
    2. Nhập tên vào "Tên hiển thị của chế độ xem". Ở "Chọn cột hiển thị", nhấn "Thêm mới", chọn "Thuế" rồi nhấn "Lưu".
    3. Danh sách sẽ hiện "Đã gồm thuế" hoặc "Chưa gồm thuế" cho từng hóa đơn.
- **Khi có nhiều:** "Nhập/Xuất" → "Xuất (tất cả cột hệ thống/cột tùy chỉnh)" → "Tất cả". Trong tệp, dòng có cột `value.price_mode` (dòng thứ hai là "Thuế") là `inclusive` chính là "Đã gồm thuế". Với CSV, hãy mở `sales_invoice.csv` trong tệp zip.

### Xem số tiền có sai không
- Mở hóa đơn "Đã gồm thuế" và so sánh "Tổng (gồm thuế)" trên màn hình với tổng trong tệp PDF đã gửi (nằm trong "Tệp đính kèm" của hóa đơn đó). Nếu khác nhau, số tiền đã gửi là sai.
- Đừng so sánh với bản xem trước hiện tại hoặc bản in lại, mà hãy so sánh với tệp PDF đã gửi.
- Hóa đơn được sửa sau khi phát hành cũng khác số tiền. Hãy xem tổng lúc phát hành trong "Lịch sử cập nhật".
- Hóa đơn chỉ có dòng "0% (miễn thuế)" và hóa đơn có thiết lập bố cục chứng từ là đã gồm thuế thì số tiền đúng (màn hình và PDF bằng nhau).

Nếu số tiền đã gửi bị sai, xin thông báo số tiền đúng cho bên nhận. Sửa hóa đơn không làm thay đổi tệp PDF đã gửi. Hãy sửa hóa đơn như trên, phát hành lại bằng "Chứng từ" → "Phát hành và lưu làm tệp đính kèm" rồi gửi tệp PDF mới ([Sửa chứng từ đã phát hành](/vi/sales_documents_flow)). Các liên kết nhận chứng từ đã tạo trước đó vẫn hiện số tiền cũ, dù đã sửa hoặc phát hành lại hóa đơn. Hãy dừng bằng "Dừng liên kết" ở màn hình "Gửi qua email" rồi gửi liên kết mới. Từ v7.3.22, hãy giữ hóa đơn ở "Đã gồm thuế" và phát hành lại, không cần đổi thành "Chưa gồm thuế".

## Mục liên quan
- [Quản lý tính năng](/vi/feature)
- [Nhóm vai trò / Thiết lập quyền](/vi/role_group)
- [View Kanban](/vi/view_kanban)
- [Dashboard](/vi/dashboard)
- [Menu](/vi/menu)
- [Thông báo](/vi/notify)
