# Gói hành chính
> **Gói này chưa được phát hành.** Không dùng được trên Exment 7.3 hiện tại.

Gói này quản lý việc đặt phòng họp, xe công ty và thiết bị, thời hạn hồ sơ và gia hạn, cùng lịch kiểm tra tòa nhà và thiết bị. Bật "Sử dụng" cho "Hành chính" trong "Cài đặt quản trị" → "Quản lý tính năng" thì gói được thêm vào. Cách thêm, cập nhật và hoàn tác, vui lòng xem [Gói](/vi/pack).

## Những gì được thêm
| Bảng | Nội dung |
| --- | --- |
| Phòng & thiết bị (general_resource) | Tên, loại, vị trí, sức chứa / số lượng, có thể đặt, ghi chú |
| Đặt chỗ (general_booking) | Phòng / thiết bị, mục đích, bắt đầu, kết thúc, người đặt, ghi chú |
| Hồ sơ & gia hạn (general_filing) | Tiêu đề, loại, nơi nộp, thời hạn, trạng thái, phụ trách, tài liệu, ghi chú |
| Lịch kiểm tra (general_inspection) | Tiêu đề, đối tượng (cơ sở, thiết bị), người phụ trách, chu kỳ, lần kiểm tra tới, lần kiểm tra trước, nhà cung cấp, ghi chú |

Thông báo:
- Báo trước thời hạn hồ sơ và gia hạn 30 ngày.
- Báo trước ngày kiểm tra 7 ngày.

## Phù hợp với công ty nào
- Công ty đang quản lý việc đặt phòng họp và xe công ty bằng giấy hoặc bảng trắng.
- Công ty không muốn lỡ các thời hạn vài lần mỗi năm như nộp hồ sơ cho cơ quan nhà nước, gia hạn giấy phép, kiểm tra phòng cháy hay thiết bị điện, kể cả khi đổi người phụ trách.

## Quy trình công việc
```
Hành chính: đăng ký phòng & thiết bị → Nhân viên: đặt chỗ (bắt đầu, kết thúc)
Hành chính: đăng ký hồ sơ & gia hạn (thời hạn, nơi nộp, tài liệu) → báo trước 30 ngày → nộp xong thì đổi trạng thái thành "xong"
Hành chính: đăng ký lịch kiểm tra (chu kỳ, lần kiểm tra tới) → báo trước 7 ngày → xong thì ghi lần kiểm tra trước và lần tới
```

## Thiết lập ban đầu
1. Đưa người làm hành chính vào nhóm vai trò "Hành chính", và nhân viên vào "Nhân viên". Hành chính xem tất cả; nhân viên chỉ xem đặt chỗ và những gì mình phụ trách.
2. Đăng ký phòng & thiết bị; với những thứ không cho đặt, bỏ chọn "Có thể đặt".
3. Đăng ký hồ sơ & gia hạn và lịch kiểm tra.

## Màn hình tổng quan và ứng dụng nghiệp vụ

![Tổng quan hành chính](../ja/img/pack/general_board.png)
- **Tổng quan hành chính** (của Exment, cùng tên trong Quản lý tính năng): xem trên một màn hình các lượt đặt hôm nay và vài ngày tới, phòng và thiết bị đang dùng, hồ sơ và gia hạn sắp đến hạn hoặc đã quá hạn, các lần kiểm tra sắp tới hoặc đã quá. Nhân viên chỉ xem đặt chỗ; hành chính xem cả hồ sơ.
- **[Hành chính tổng hợp](/vi/plugin_ga)** (plugin chính thức): hiện thời hạn hợp đồng, kiểm tra và bảo trì tài sản trên một trang chủ.

## Câu hỏi thường gặp
| Vấn đề | Chỗ cần xem |
| --- | --- |
| Không nhận được thông báo thời hạn | [Lịch tác vụ](/vi/additional_task_schedule) có đang chạy không. Đã nhập thời hạn và lần kiểm tra tới chưa |
| Nhân viên không xem được hồ sơ | Nhân viên chỉ xem những gì mình phụ trách. Người cần xem tất cả thì đưa vào "Hành chính" |

## Mục liên quan
- [Gói](/vi/pack)
- [Hành chính tổng hợp (plugin chính thức)](/vi/plugin_ga)
