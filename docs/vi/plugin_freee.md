# freee (ExmentFreee, plugin chính thức)
Plugin này kết nối freee 会計 (kế toán freee) với [gói bán hàng](/vi/feature_sales) của Exment bằng [Đồng bộ dữ liệu](/vi/sync) (Exment 7.3.1 trở đi). Plugin trao đổi đối tác và mặt hàng, gửi hóa đơn thành giao dịch doanh thu, và nhập trạng thái thanh toán. Plugin miễn phí.

※Đang chuẩn bị phát hành (0.1.0). Sau khi phát hành, giống các plugin chính thức khác, có thể cài từ "Plugin chính thức miễn phí (đi kèm Exment)" trong "Quản lý tính năng" và từ [Releases trên GitHub](https://github.com/exceedone/exment-plugins/releases) ([Danh sách plugin chính thức và gói](/vi/plugin_official)).

- Tên nội bộ là `ExmentFreee`.
- Mã nguồn: [exceedone/exment-plugins (freee)](https://github.com/exceedone/exment-plugins/tree/main/freee)
- Đang phát triển (0.1.0).

## Dữ liệu nào được đồng bộ theo hướng nào
| freee 会計 | Exment (gói bán hàng) | Nhập (freee → Exment) | Gửi (Exment → freee) |
| --- | --- | --- | --- |
| Đối tác | Khách hàng | Có (đối tác có thể trùng với khách hàng thì vào "Chờ xác nhận") | Tạo, sau đó cập nhật |
| Mặt hàng | Mặt hàng | Có (freee chỉ giữ tên) | Tạo, sau đó cập nhật |
| Giao dịch (thu) | Hóa đơn | Trạng thái thanh toán của giao dịch đã gửi từ Exment (đã thanh toán → đã nhận tiền, một phần → đã nhận một phần) | Gửi hóa đơn thành giao dịch doanh thu. Cập nhật cho đến khi được thanh toán |

- Chỉ gửi khi người dùng chạy thử rồi bấm [Gửi].
- Chỉ thay đổi freee khi tạo hoặc cập nhật đối tác, mặt hàng, giao dịch. Không đăng ký thanh toán và không xóa.
- Tài khoản của giao dịch là "売上高" (doanh thu). Phân loại thuế được xác định từ phân loại thuế của công ty (doanh thu chịu thuế 10%, giảm 8%).

## Phù hợp với công ty nào
- Công ty làm báo giá và hóa đơn bằng gói bán hàng của Exment, còn kế toán làm trên freee. Công ty muốn không phải nhập hóa đơn hai lần.

## Yêu cầu
- Exment 7.3.1 trở lên. "Đồng bộ dữ liệu" và "Bán hàng (CRM / SFA)" đang bật trong Quản lý tính năng.

## Cài đặt
1. Tạo ứng dụng trên màn hình dành cho nhà phát triển của freee アプリストア (quyền: đọc và ghi). URL callback là "URL gọi lại" hiện trên màn hình kết nối của đồng bộ dữ liệu (ví dụ: `https://(trang của bạn)/sync/oauth/callback/freee`).
2. Ở "Đồng bộ dữ liệu", tạo kết nối với đích "freee 会計", và nhập Client ID và Client Secret.
3. Bấm [Kết nối] và chọn doanh nghiệp trên freee. ID doanh nghiệp được điền tự động.
4. Trên màn hình của plugin, bấm [Tạo ánh xạ].

## Khi xung đột và khi bị xóa
- Đối tác có thể trùng với khách hàng (cùng tên, v.v.) không được tự gộp mà được đưa vào "Chờ xác nhận". Khi người dùng chọn và lưu, lần đồng bộ sau sẽ ghi.
- Không xóa dữ liệu của freee.

## Khoảng thời gian, cách dừng, log
Theo quy tắc của đồng bộ dữ liệu ([Đồng bộ dữ liệu](/vi/sync)).

## Khóa và quyền
- Token được mã hóa và lưu trong kết nối. Refresh token mà freee làm mới mỗi lần cũng được lưu lại mỗi lần như vậy.

## Câu hỏi thường gặp
| Vấn đề | Chỗ cần xem |
| --- | --- |
| Trạng thái thanh toán không đổi | Chỉ áp dụng cho hóa đơn (giao dịch) đã gửi từ Exment |
| Đối tác không được nhập | Có còn trong "Chờ xác nhận" không |

## Mục liên quan
- [Đồng bộ dữ liệu](/vi/sync)
- [Bán hàng (CRM / SFA)](/vi/feature_sales)
