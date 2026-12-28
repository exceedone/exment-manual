# Triển vọng bán hàng
Xem cơ hội, đơn hàng và hóa đơn của gói bán hàng trên một màn hình. Màn hình gom lại những gì người bán hàng xem hằng ngày (cơ hội đang tiến hành, đơn hàng tháng này, hóa đơn chưa thanh toán, việc tiếp theo).

※Tính năng này dùng được từ Exment v8.0.0. Ban đầu không dùng. Trong "[Quản lý tính năng](/vi/feature)", hãy đặt "Triển vọng bán hàng" thành "Sử dụng".  
※Dùng được trên site đang dùng "Bán hàng (CRM / SFA)" (gói bán hàng) trong Quản lý tính năng.

## Cách mở
Bấm [Triển vọng bán hàng] trên màn hình danh sách đơn hàng hoặc hóa đơn (URL là `/sales_board`). Cơ hội ban đầu mở bằng kanban, nên hãy mở từ danh sách đơn hàng hoặc hóa đơn.

## Màn hình
![Màn hình Triển vọng bán hàng](../ja/img/sales_app/sales_app1.png)

| Phần | Nội dung |
|---|---|
| Số lượng | Cơ hội đang tiến hành (số lượng và số tiền dự kiến), tổng đơn hàng tháng này, tổng hóa đơn chưa thanh toán, hóa đơn quá hạn (số lượng và số tiền) |
| Giai đoạn cơ hội | Số lượng và số tiền dự kiến của từng giai đoạn Hỏi đáp, Đề xuất, Báo giá (cột), và cơ hội thắng tháng này |
| Cơ hội có việc tiếp theo trong 7 ngày | "Ngày việc tiếp theo" gần nhất hiện trước. Ngày đã qua hiện màu đỏ |
| Hóa đơn quá hạn | Hạn thanh toán cũ nhất hiện trước. Cũng hiện số ngày trễ |
| Tổng đơn hàng | Tổng theo tháng của 6 tháng gần đây (cột) |

- Đơn hàng là tổng không tính đơn đã hủy.
- Hóa đơn chưa thanh toán là hóa đơn có trạng thái "Đã phát hành", "Đã gửi", "Thanh toán một phần" hoặc "Quá hạn".
- Chỉ đếm dữ liệu mà người xem có quyền đọc (theo quyền của từng bảng). Phần của bảng mà người xem không đọc được sẽ không hiện.
