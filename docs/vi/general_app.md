# Gói hành chính và Tổng quan hành chính
Gói hành chính là bộ bảng để quản lý việc đặt phòng và thiết bị, và các thời hạn như gia hạn giấy phép, gia hạn bảo hiểm, nộp hồ sơ cho cơ quan nhà nước. Trên màn hình "Tổng quan hành chính", bạn xem đặt chỗ hôm nay và các hồ sơ sắp đến hạn trên một màn hình.

※Tính năng này dùng được từ Exment v8.0.0. Cả hai ban đầu đều không dùng. Trong "[Quản lý tính năng](/vi/feature)", hãy đặt "Hành chính" (gói) và "Tổng quan hành chính" (màn hình) thành "Sử dụng".

## Gói hành chính
Khi đặt "Hành chính" thành "Sử dụng" trong Quản lý tính năng, những thứ sau được thêm vào. Khi thôi dùng, bảng và dữ liệu không bị xóa.

| Mục | Nội dung |
|---|---|
| Phòng & thiết bị | Phòng họp, xe công ty và thiết bị có thể đặt. Loại, vị trí, sức chứa, và có thể đặt hay không |
| Đặt chỗ | Phòng / thiết bị, mục đích, ngày giờ bắt đầu và kết thúc, người đặt |
| Hồ sơ & gia hạn | Gia hạn giấy phép, gia hạn bảo hiểm, nộp hồ sơ cho cơ quan nhà nước, kiểm tra, gia hạn hợp đồng, v.v. Nơi nộp, thời hạn, trạng thái, phụ trách, tài liệu |
| Lịch kiểm tra | Kiểm tra cơ sở, thiết bị, xe, v.v. Đối tượng, phụ trách, chu kỳ (hằng tháng, 3 tháng một lần, 6 tháng một lần, hằng năm, một lần), ngày kiểm tra tiếp theo, ngày kiểm tra trước, nhà cung cấp. Được chia sẻ với người phụ trách |
| Menu | "Hành chính" |
| Thông báo | 30 ngày trước thời hạn của hồ sơ & gia hạn, gửi cho người phụ trách và người tạo. 7 ngày trước ngày kiểm tra, gửi cho người phụ trách |
| Nhóm vai trò | "Hành chính": xem, tạo và sửa tất cả. "Nhân viên": xem phòng & thiết bị và tất cả đặt chỗ, tạo đặt chỗ và sửa đặt chỗ của mình. Chỉ xem lịch kiểm tra mà mình phụ trách. Không xem hồ sơ & gia hạn |

## Tổng quan hành chính
Bấm [Tổng quan hành chính] trên màn hình danh sách đặt chỗ, hồ sơ & gia hạn, hoặc phòng & thiết bị (URL là `/general_board`).

![Màn hình Tổng quan hành chính](../ja/img/general_app/general_app1.png)

| Phần | Nội dung |
|---|---|
| Số lượng | Đặt chỗ hôm nay, đang sử dụng (kèm số phòng & thiết bị có thể đặt), hồ sơ đến hạn trong 30 ngày, hồ sơ quá hạn |
| Hồ sơ và gia hạn | Trong số hồ sơ chưa nộp hoặc chưa xong, những hồ sơ có thời hạn trong 60 ngày và những hồ sơ đã quá hạn (màu đỏ) |
| Lịch kiểm tra | Những mục có ngày kiểm tra tiếp theo trong 60 ngày và những mục đã qua (màu đỏ). Cũng hiện đối tượng, chu kỳ, phụ trách và nhà cung cấp |
| Đặt chỗ | Đặt chỗ từ hôm nay đến 7 ngày tới, theo thứ tự thời gian. Những mục đang sử dụng được đánh dấu |

- Chỉ hiện dữ liệu mà người xem có quyền đọc. Người thuộc "Nhân viên" thấy đặt chỗ và lịch kiểm tra mình phụ trách; phần hồ sơ & gia hạn không hiện.
