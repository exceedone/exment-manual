# Gói
Gói là tính năng của chính Exment, thêm cùng lúc các bảng, cột, biểu mẫu, chế độ xem, bảng điều khiển, menu, thông báo và nhóm vai trò dùng cho một loại công việc (gói bán hàng từ Exment 7.3, các gói khác từ 8.0). Bật "Sử dụng" trong "Cài đặt quản trị" → "[Quản lý tính năng](/vi/feature)" thì gói được thêm vào.  
Trang này dành cho quản trị viên hệ thống thêm, cập nhật và hoàn tác gói. Các ứng dụng nghiệp vụ (plugin chính thức) chạy trên gói, vui lòng xem [Danh sách plugin chính thức và gói](/vi/plugin_official).

> **Với Exment 7.3 hiện tại, gói duy nhất thêm được từ "Quản lý tính năng" là gói bán hàng.** Các gói tài sản, nhân sự và đề nghị, vui lòng thêm từ [màn hình mẫu](/vi/template) (chọn "Gói tài sản", "Gói nhân sự" hoặc "Gói yêu cầu"). Việc thêm từ "Quản lý tính năng", [Cập nhật gói], hoàn tác lần cập nhật cuối và các màn hình tổng hợp như "Tổng quan tài sản" dùng được từ 8.0.

## Danh sách gói
| Tên trong Quản lý tính năng | Những gì được thêm | Ứng dụng nghiệp vụ chạy trên gói |
| --- | --- | --- |
| [Bán hàng (CRM / SFA)](/vi/feature_sales) | Khách hàng, người liên hệ, cơ hội bán hàng, báo giá, đơn hàng, giao hàng, hóa đơn, thanh toán, hoạt động, bảng điều khiển bán hàng | [Bán hàng (ExmentCRM)](/vi/plugin_crm), [Chứng từ (ExmentSales)](/vi/plugin_sales) |
| [Quản lý tài sản](/vi/pack_asset) | Tài sản, cho mượn, kiểm kê, yêu cầu, bảo trì | [Quản lý tài sản](/vi/plugin_assets), [Hành chính tổng hợp](/vi/plugin_ga) |
| [Nhân sự](/vi/pack_hr) | Danh sách nhân viên, thủ tục vào làm và nghỉ việc, công việc cần làm | [Nhân sự](/vi/plugin_hr) |
| [Đề nghị và phê duyệt](/vi/pack_request) | Tờ trình phê duyệt, thanh toán chi phí, công tác, thanh toán, nghỉ phép | [Đề nghị và phê duyệt](/vi/plugin_requests) |

Ngoài các gói, chính Exment còn có các màn hình tổng hợp và hiển thị các bảng của gói ("Triển vọng bán hàng", "Tổng quan tài sản", "Tổng quan nhân sự", "Tổng quan chi phí", "Tổng quan hành chính", "Thời hạn và tổng hợp hợp đồng"). Các màn hình này cũng được bật trong Quản lý tính năng.

## Quy trình công việc
```
Quản trị viên hệ thống: bật gói thành "Sử dụng" trong Quản lý tính năng và lưu
  → chỉ thêm những gì còn thiếu (bảng, chế độ xem, bảng điều khiển, menu, thông báo, nhóm vai trò)
  → đưa người dùng vào nhóm vai trò của gói (ví dụ: "Bán hàng")
  → nếu cần, cài ứng dụng nghiệp vụ (plugin chính thức) chạy trên gói
Khi cập nhật Exment: nếu Quản lý tính năng hiện "Cập nhật gói", kiểm tra những gì sẽ thêm rồi bấm
  → nếu không hợp, bấm "Hoàn tác lần cập nhật cuối"
```

## Thêm gói
1. Mở "Cài đặt quản trị" → "Quản lý tính năng".
2. Bật "Sử dụng" ở dòng của gói muốn dùng, rồi lưu.
3. Khi thấy "... Hãy thêm người dùng vào nhóm vai trò.", vào "Cài đặt quản trị" → "Nhóm vai trò" và đưa người dùng vào nhóm vai trò của gói.

- Thêm bao nhiêu lần cũng chỉ thêm những gì còn thiếu. Nếu đã có bảng, cột, biểu mẫu, chế độ xem, bảng điều khiển, menu hoặc nhóm vai trò cùng tên thì giữ nguyên (những chỗ đã thay đổi trên site cũng được giữ).
- Với nhóm vai trò đã có từ trước, chỉ thêm quyền cho các bảng vừa tạo. Các quyền khác không bị thay đổi.
- Không thêm dữ liệu (dữ liệu mẫu).
- Khi cài đặt mới, cũng có thể chọn "Dùng ngay từ đầu" trên màn hình [Thiết lập ban đầu](/vi/quickstart).

## Tắt gói
Dù chuyển gói thành "Không sử dụng" trong Quản lý tính năng, không có gì bị xóa. Bảng và dữ liệu vẫn còn. Nếu muốn bỏ khỏi menu, vào "Cài đặt quản trị" → "Menu"; nếu không muốn cho xem, hãy quyết định bằng quyền của nhóm vai trò.

## Cập nhật gói
Khi cập nhật Exment lên bản mới, gói có thể được thêm bảng hoặc cột.

1. Ở dòng của gói trong Quản lý tính năng sẽ hiện "Gói thiếu bảng hoặc cột" và những gì sẽ thêm (bảng «○○», các cột ○○ của «○○»). Phiên bản gói (phiên bản đang có trên site này) cũng được hiện.
2. Kiểm tra những gì sẽ thêm, rồi bấm [Cập nhật gói].
3. Chỉ thêm các bảng và cột còn thiếu. Bảng, cột, biểu mẫu và chế độ xem hiện có không bị thay đổi. Cột được thêm sẽ nằm ở cuối biểu mẫu của bảng đó.

## Hoàn tác

![Dòng của gói trong Quản lý tính năng](../ja/img/pack/pack_feature.png)
Nếu gặp vấn đề sau khi cập nhật, bấm [Hoàn tác lần cập nhật cuối] ở dòng của gói.

- Trong những gì lần cập nhật cuối đã thêm, xóa các cột và bảng chưa có dữ liệu. Những gì đã có dữ liệu được giữ lại, và tên của chúng được hiện kèm "Giữ lại vì có dữ liệu".
- Những gì đã hoàn tác sẽ không tự được tạo lại, kể cả ở lần cập nhật Exment tiếp theo. Nếu muốn có lại, bấm [Cập nhật gói].
- Phiên bản gói cũng quay lại một bản trước.

## Câu hỏi thường gặp
| Vấn đề | Chỗ cần xem |
| --- | --- |
| Hiện "Không thể thêm" | Bật "Sử dụng" và lưu lại. Nếu vẫn lỗi, xem log ("Cài đặt quản trị" → "Quản lý log") |
| Hiện "Thiếu một phần những gì được thêm" | Khi lưu, phần còn thiếu (bảng hoặc bảng điều khiển) sẽ được thêm |
| Bảng của gói không hiện trên menu | Đã đưa người dùng vào nhóm vai trò của gói chưa |
| Lo cột hoặc chế độ xem mình đã sửa bị quay về như cũ | Thêm và cập nhật chỉ thêm những gì còn thiếu. Những gì đã có không bị thay đổi |
| Muốn thôi dùng gói | Chuyển thành "Không sử dụng". Dữ liệu vẫn còn. Nếu muốn xóa cả dữ liệu, hãy xóa bảng (không thể khôi phục) |

## Mục liên quan
- [Quản lý tính năng](/vi/feature)
- [Danh sách plugin chính thức và gói](/vi/plugin_official)
- [Mẫu](/vi/template)
