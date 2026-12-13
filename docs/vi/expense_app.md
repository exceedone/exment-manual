# Tổng quan chi phí
Xem thanh toán chi phí của gói yêu cầu trên một màn hình: số tiền đề nghị tháng này, các đơn chờ duyệt, số tiền tháng này theo phòng ban và theo khoản mục.

※Tính năng này dùng được từ Exment v8.0.0. Ban đầu không dùng. Trong "[Quản lý tính năng](/vi/feature)", hãy đặt "Tổng quan chi phí" thành "Sử dụng".  
※Dùng được trên site đã cài gói yêu cầu (mẫu).

## Cách mở
Bấm [Tổng quan chi phí] trên màn hình danh sách thanh toán chi phí (URL là `/expense_board`).

## Màn hình
![Màn hình Tổng quan chi phí](../ja/img/expense_app/expense_app1.png)

| Phần | Nội dung |
|---|---|
| Số lượng | Số tiền và số đơn đề nghị tháng này, số đơn và số tiền chờ duyệt |
| Thanh toán chi phí chờ duyệt | Ngày đề nghị cũ nhất hiện trước. Cũng hiện người đề nghị, phòng ban, số ngày từ khi đề nghị và số tiền |
| Số tiền theo phòng ban | Tổng thanh toán chi phí tháng này theo phòng ban |
| Số tiền theo khoản mục | Tổng các dòng chi tiết của thanh toán chi phí tháng này theo khoản mục |

- Số tiền đề nghị tháng này là tổng các thanh toán chi phí có ngày đề nghị trong tháng này.
- Chờ duyệt là các đơn "đang đề nghị" trong quy trình làm việc (dữ liệu bị khóa và chưa hoàn tất). Không gồm đơn bị trả lại và đơn đã duyệt.

## Quyền
Màn hình này **chỉ đếm và hiện dữ liệu mà người xem có quyền đọc**.

- Người đề nghị (nhóm vai trò "Người yêu cầu") chỉ đếm đơn của chính mình.
- Người phê duyệt (nhóm vai trò "Người phê duyệt") đếm tất cả các đơn.
- Người không có quyền đọc thanh toán chi phí sẽ không thấy cả số tiền lẫn tiêu đề.
- Người không đọc được bảng chi tiết chi phí sẽ không thấy phần số tiền theo khoản mục.

## Site đã cài gói yêu cầu trước đó
Cột "Phòng ban" của thanh toán chi phí được thêm trong gói yêu cầu của v8.0.0. Site đã cài gói yêu cầu trước đó không có cột này, nên phần số tiền theo phòng ban không hiện. Để dùng, hãy thêm cột tổ chức có tên cột `department` vào bảng thanh toán chi phí, và đặt nó vào biểu mẫu.
