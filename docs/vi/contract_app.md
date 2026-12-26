# Thời hạn và tổng hợp hợp đồng
Xem các hợp đồng của [gói quản lý hợp đồng](/vi/template) trên một màn hình: hợp đồng sắp hết hạn, hợp đồng sắp đến hạn thông báo hủy hoặc gia hạn, và tổng hợp số tiền.

※Tính năng này dùng được từ Exment v8.0.0. Ban đầu không dùng. Trong "[Quản lý tính năng](/vi/feature)", hãy đặt "Thời hạn và tổng hợp hợp đồng" thành "Sử dụng".  
※Dùng được trên site đã cài gói quản lý hợp đồng (mẫu).

## Cách mở
Bấm [Thời hạn và tổng hợp] trên màn hình danh sách hợp đồng (URL là `/contracts`).

## Màn hình
![Màn hình Thời hạn và tổng hợp hợp đồng](../ja/img/contract_app/contract_app1.png)

| Phần | Nội dung |
|---|---|
| Số lượng | Số hợp đồng hiệu lực, hợp đồng hết hạn trong 30 ngày, hợp đồng hết hạn trong 90 ngày, hợp đồng sắp đến hạn thông báo |
| Hạn thông báo hủy hoặc gia hạn | Hợp đồng có hạn thông báo trong 30 ngày, và hợp đồng đã qua hạn thông báo nhưng vẫn tiếp tục (màu đỏ). Hạn thông báo là ngày kết thúc trừ đi "thời gian thông báo (ngày)" |
| Hợp đồng hết hạn trong 90 ngày | Ngày kết thúc gần nhất hiện trước. Cũng hiện loại, trạng thái, tự gia hạn và số tiền |
| Số tiền hợp đồng hiệu lực | Số lượng và số tiền của từng loại, và tổng của chúng |

- Hợp đồng hiệu lực là hợp đồng có trạng thái "Hiệu lực" hoặc "Đang gia hạn".
- Chỉ đếm hợp đồng mà người xem có quyền đọc (theo quyền của bảng).
- Bấm vào một dòng để mở màn hình của hợp đồng đó. Mỗi danh sách hiện tối đa 50 dòng.
