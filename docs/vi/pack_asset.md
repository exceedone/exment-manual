# Gói quản lý tài sản
Gói này quản lý tài sản của công ty như máy tính, bàn ghế, máy móc, cùng việc cho mượn, kiểm kê, yêu cầu và bảo trì (thêm từ "Quản lý tính năng" dùng được từ 8.0). Bật "Sử dụng" cho "Quản lý tài sản" trong "Cài đặt quản trị" → "Quản lý tính năng" thì gói được thêm vào. Cách thêm, cập nhật và hoàn tác, vui lòng xem [Gói](/vi/pack).

> **Với Exment 7.3 hiện tại, vui lòng chọn "Gói tài sản" trên [màn hình mẫu](/vi/template) để thêm gói.** Việc thêm từ "Quản lý tính năng" và màn hình "Tổng quan tài sản" dùng được từ 8.0. Gói của 7.3 có thể có ít cột hơn bảng trên trang này.

## Những gì được thêm
| Bảng | Nội dung |
| --- | --- |
| Tài sản (asset_item) | Mã tài sản, tên, phân loại, vị trí, bộ phận quản lý, người sử dụng, ngày mua, giá mua, trạng thái, ảnh, ghi chú, hết bảo hành, bảo trì tiếp theo |
| Yêu cầu về tài sản (asset_request) | Tiêu đề, loại, tài sản, số tiền, ngày mong muốn, lý do |
| Kiểm kê (asset_stocktake) | Đợt kiểm kê, ngày, người phụ trách, ghi chú |
| Chi tiết kiểm kê (asset_stocktake_detail) | Tài sản, kết quả, nơi tìm thấy, ghi chú |
| Cho mượn (asset_lending) | Tài sản, người mượn, ngày cho mượn, hạn trả, ngày trả, ghi chú |

Thông báo:
- Lượt cho mượn đã quá hạn trả sẽ được báo vào ngày hôm sau.
- Báo khi yêu cầu về tài sản được gửi, được duyệt hoặc bị trả lại.

## Phù hợp với công ty nào
- Công ty đang giữ sổ tài sản bằng Excel và muốn lúc nào cũng xem được ai đang dùng gì, đồ vật đang ở đâu.
- Công ty muốn giảm việc quên trả đồ cho mượn (máy tính, máy chiếu, xe công ty, v.v.).
- Công ty muốn làm kiểm kê 1–2 lần mỗi năm trên màn hình (QR) thay vì trên giấy.

## Quy trình công việc
```
Đăng ký tài sản (cả ảnh, hết bảo hành, bảo trì tiếp theo)
  → Cho mượn (người mượn, hạn trả) → Trả (ngày trả) / quá hạn thì báo vào ngày hôm sau
  → Khi cần tài sản mới: "Yêu cầu về tài sản" → phê duyệt
  → Tạo đợt kiểm kê → trong chi tiết, ghi cho từng tài sản "có / không có / sai vị trí"
```

## Thiết lập ban đầu
1. Đưa người dùng vào nhóm vai trò của gói ("Cài đặt quản trị" → "Nhóm vai trò").
2. Sửa các lựa chọn của phân loại, vị trí và bộ phận quản lý cho hợp với công ty (cài đặt cột của bảng).
3. Nếu đã có sổ tài sản, hãy [nhập](/vi/data_import_export) vào bảng tài sản.

## Màn hình tổng quan và ứng dụng nghiệp vụ

![Tổng quan tài sản](../ja/img/pack/asset_board.png)
- **Tổng quan tài sản** (của Exment, "Tổng quan tài sản" trong Quản lý tính năng): xem trên một màn hình các tài sản và trạng thái, đồ đang cho mượn và trả trễ, hạn bảo hành và bảo trì sắp đến, số lượng và số tiền theo phân loại. Chỉ đếm các dòng mà người đó được xem.
- **[Quản lý tài sản](/vi/plugin_assets)** (plugin chính thức): màn hình cho mượn và trả, kiểm kê (QR), hạn bảo trì.
- **[Hành chính tổng hợp](/vi/plugin_ga)** (plugin chính thức): hiện hạn bảo trì trên trang chủ, cùng với hợp đồng và kiểm tra.

## Câu hỏi thường gặp
| Vấn đề | Chỗ cần xem |
| --- | --- |
| Không nhận được thông báo trả trễ | [Lịch tác vụ](/vi/additional_task_schedule) có đang chạy không (thông báo được gửi bởi xử lý hằng ngày) |
| Cột mình tự thêm có bị mất khi cập nhật không | Cập nhật gói chỉ thêm các bảng và cột còn thiếu. Những gì đã có không bị thay đổi |

## Mục liên quan
- [Gói](/vi/pack)
- [Danh sách plugin chính thức và gói](/vi/plugin_official)
