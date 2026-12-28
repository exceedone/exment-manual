# Tổng quan nhân sự
Xem danh sách nhân viên và thủ tục vào làm, nghỉ việc của gói nhân sự trên một màn hình: số người, dự kiến vào làm và nghỉ việc, người có hợp đồng hoặc chứng chỉ sắp hết hạn, số người theo phòng ban và theo hình thức tuyển dụng.

※Tính năng này dùng được từ Exment v8.0.0. Ban đầu không dùng. Trong "[Quản lý tính năng](/vi/feature)", hãy đặt "Tổng quan nhân sự" thành "Sử dụng".  
※Dùng được trên site đã cài gói nhân sự (mẫu).

## Cách mở
Bấm [Tổng quan nhân sự] trên màn hình danh sách nhân viên hoặc thủ tục vào làm, nghỉ việc (URL là `/hr_board`).

## Màn hình
![Màn hình Tổng quan nhân sự](../ja/img/hr_app/hr_app1.png)

| Phần | Nội dung |
|---|---|
| Số lượng | Số người đang làm (gồm nghỉ phép), vào làm và nghỉ việc trong 30 ngày, hợp đồng và chứng chỉ hết hạn trong 60 ngày |
| Vào làm và nghỉ việc | Trong các thủ tục chưa hoàn tất, những thủ tục có ngày dự kiến trong 30 ngày và những thủ tục đã qua (màu đỏ) |
| Hợp đồng và chứng chỉ | Người có "Hết hợp đồng" hoặc "Hết hạn chứng chỉ" trong 60 ngày, và người đã quá hạn. Với chứng chỉ, cũng hiện tên chứng chỉ |
| Số người theo phòng ban / Số người theo hình thức tuyển dụng | Số người đang làm và nghỉ phép |

- Không tính người đã nghỉ việc.

## Thông tin cá nhân và quyền
Màn hình này **chỉ đếm và hiện dữ liệu mà người xem có quyền đọc**.

- Người không có quyền đọc bảng danh sách nhân viên sẽ không thấy cả số người lẫn tên.
- Người có quyền trên bảng là "Xem" (không phải "Xem tất cả dữ liệu") chỉ đếm dữ liệu được chia sẻ với mình.
- Người không đọc được bảng thủ tục vào làm, nghỉ việc sẽ không thấy phần vào làm và nghỉ việc.

Quyền được đặt trong "[Nhóm vai trò](/vi/role_group)". Trong gói nhân sự, nhóm vai trò "Nhân sự & hành chính" đọc được danh sách nhân viên và thủ tục.

## Site đã cài gói nhân sự trước đó
Các cột "Hết hợp đồng", "Chứng chỉ" và "Hết hạn chứng chỉ" của danh sách nhân viên được thêm trong gói nhân sự của v8.0.0. Site đã cài gói nhân sự trước đó không có các cột này, nên phần hợp đồng và chứng chỉ không hiện. Để dùng, hãy thêm các cột có cùng tên cột (`contract_end`, `qualification` và `qualification_expiry`) vào bảng danh sách nhân viên (thời hạn là ngày, chứng chỉ là văn bản một dòng).
