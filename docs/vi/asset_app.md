# Tổng quan tài sản
Xem tài sản và việc cho mượn của gói tài sản trên một màn hình: số lượng và trạng thái tài sản, những gì đang cho mượn và trả trễ, bảo hành và bảo trì sắp đến hạn, số lượng và giá mua theo phân loại.

※Tính năng này dùng được từ Exment v8.0.0. Ban đầu không dùng. Trong "[Quản lý tính năng](/vi/feature)", hãy đặt "Tổng quan tài sản" thành "Sử dụng".  
※Dùng được trên site đã cài gói tài sản (mẫu).

## Cách mở
Bấm [Tổng quan tài sản] trên màn hình danh sách tài sản hoặc cho mượn (URL là `/asset_board`).

## Màn hình
![Màn hình Tổng quan tài sản](../ja/img/asset_app/asset_app1.png)

| Phần | Nội dung |
|---|---|
| Số lượng | Tài sản (trừ đã hủy) và tổng giá mua, đang cho mượn, trả trễ, bảo hành và bảo trì trong 60 ngày |
| Trạng thái tài sản | Số lượng đang dùng, trong kho, đang cho mượn, đang sửa |
| Bảo hành và bảo trì | Tài sản có "Hết bảo hành" hoặc "Bảo trì tiếp theo" trong 60 ngày, và tài sản đã quá hạn. Gần nhất hiện trước; ngày đã qua hiện màu đỏ |
| Cho mượn quá hạn trả | Hạn trả cũ nhất hiện trước. Cũng hiện người mượn, ngày mượn và số ngày trễ |
| Số lượng và giá mua theo phân loại | Số lượng và giá mua của từng phân loại, và tổng của chúng |

- Đang cho mượn là phiếu cho mượn có ngày trả còn trống.
- Chỉ đếm dữ liệu mà người xem có quyền đọc (theo quyền của từng bảng). Phần của bảng mà người xem không đọc được sẽ không hiện.
- Các cột "Hết bảo hành" và "Bảo trì tiếp theo" của tài sản được thêm trong gói tài sản của v8.0.0. Site đã cài gói tài sản trước đó không có các cột này, nên phần bảo hành và bảo trì không hiện. Để dùng, hãy thêm cột ngày có cùng tên cột (`warranty_end` và `next_maintenance`) vào bảng tài sản.
