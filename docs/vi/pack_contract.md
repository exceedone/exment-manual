# Gói quản lý hợp đồng
> **Gói này chưa được phát hành.** Không dùng được trên Exment 7.3 hiện tại.

Gói này quản lý các hợp đồng của công ty (hợp đồng với đối tác, thuê, bảo trì, giấy phép phần mềm, v.v.) cùng các sửa đổi và biên bản ghi nhớ. Bật "Sử dụng" cho "Quản lý hợp đồng" trong "Cài đặt quản trị" → "Quản lý tính năng" thì gói được thêm vào. Cách thêm, cập nhật và hoàn tác, vui lòng xem [Gói](/vi/pack).

## Những gì được thêm
| Bảng | Nội dung |
| --- | --- |
| Hợp đồng (legal_contract) | Số hợp đồng, tiêu đề, bên kia, loại, ngày bắt đầu, ngày kết thúc, tự động gia hạn, thời hạn báo chấm dứt (trước ngày kết thúc bao nhiêu ngày), số tiền, người phụ trách, bộ phận phụ trách, trạng thái, văn bản hợp đồng, ghi chú |
| Sửa đổi hợp đồng (legal_contract_revision) | Loại, ngày, nội dung, tài liệu |

Chế độ xem: danh sách, hợp đồng sắp kết thúc (90 ngày), kanban theo trạng thái.

Thông báo:
- Báo khi ngày kết thúc hợp đồng đến gần, trước 90 ngày và trước 30 ngày.
- Báo về phê duyệt hợp đồng (đề nghị, kiểm tra, phê duyệt, trả lại).

## Phù hợp với công ty nào
- Công ty có văn bản hợp đồng nằm rải rác ở giấy, thư mục chia sẻ và email, không biết hợp đồng nào kết thúc khi nào.
- Công ty không muốn lỡ thời hạn báo chấm dứt của các hợp đồng tự động gia hạn.

## Quy trình công việc
```
Đăng ký hợp đồng (ngày kết thúc, tự động gia hạn, thời hạn báo chấm dứt, PDF văn bản hợp đồng)
  → Phê duyệt (đề nghị → kiểm tra → phê duyệt)
  → Báo trước ngày kết thúc 90 ngày và 30 ngày → quyết định tiếp tục / dừng
  → Sửa đổi và biên bản ghi nhớ được thêm dần vào "Sửa đổi hợp đồng"
```

## Thiết lập ban đầu
1. Đưa người dùng vào nhóm vai trò của gói.
2. Sửa các lựa chọn của loại và trạng thái hợp đồng cho hợp với công ty.
3. Nếu đã có danh sách hợp đồng, hãy [nhập](/vi/data_import_export) vào bảng hợp đồng. PDF văn bản hợp đồng thì đính kèm vào từng hợp đồng sau.

## Màn hình tổng quan và ứng dụng nghiệp vụ

![Thời hạn và tổng hợp hợp đồng](../ja/img/pack/contract_board.png)
- **Thời hạn và tổng hợp hợp đồng** (của Exment, cùng tên trong Quản lý tính năng): xem trên một màn hình các hợp đồng đang có hiệu lực, hợp đồng sắp kết thúc, hợp đồng sắp đến thời hạn báo chấm dứt và số tiền của chúng. Chỉ đếm các dòng mà người đó được xem.
- **[Hành chính tổng hợp](/vi/plugin_ga)** (plugin chính thức): hiện thời hạn hợp đồng trên trang chủ, cùng với kiểm tra và bảo trì tài sản.

## Câu hỏi thường gặp
| Vấn đề | Chỗ cần xem |
| --- | --- |
| Không nhận được thông báo thời hạn | [Lịch tác vụ](/vi/additional_task_schedule) có đang chạy không. Đã nhập ngày kết thúc chưa |
| Sợ quên chấm dứt hợp đồng tự động gia hạn | Nhập "Thời hạn báo chấm dứt (trước ngày kết thúc bao nhiêu ngày)" thì hợp đồng sẽ hiện ở mục sắp đến hạn trên màn hình tổng quan |

## Mục liên quan
- [Gói](/vi/pack)
- [Danh sách plugin chính thức và gói](/vi/plugin_official)
