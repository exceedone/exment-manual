# Nhập từ Backlog (ExmentPMBacklog, plugin chính thức)
Plugin này nhập công việc, bình luận, tệp đính kèm, wiki, tệp chia sẻ và pull request của dự án Backlog vào dự án của [Quản lý dự án](/vi/plugin_pm) (ExmentPM), theo một khoảng thời gian cố định. Backlog là bản gốc, và dữ liệu chỉ đi một chiều từ Backlog sang Exment. Cũng có thể dùng để chuyển từ Backlog sang Exment. Plugin miễn phí.

- Tên: Exment Plugin PM Backlog 連携. Tên nội bộ là `ExmentPMBacklog` (0.2.2).
- Mã nguồn: [exceedone/exment-plugins (project-management/ExmentPMBacklog)](https://github.com/exceedone/exment-plugins/tree/main/project-management/ExmentPMBacklog)

## Phù hợp với công ty nào
- Công ty muốn chuyển từ Backlog sang Quản lý dự án của Exment. Công ty muốn dùng cả hai một thời gian rồi dần dồn về Exment.

## Dữ liệu nào được đồng bộ theo hướng nào
| Backlog | Hướng | Exment (Quản lý dự án) | Điều kiện |
| --- | --- | --- | --- |
| Công việc (tiêu đề, chi tiết, trạng thái, loại, độ ưu tiên, danh mục, mốc, người phụ trách, ngày bắt đầu, hạn, thời gian dự kiến và thực tế, lý do hoàn thành, công việc cha) | → | Công việc | |
| Thuộc tính tùy chỉnh | → | Thuộc tính tùy chỉnh của công việc (mục cùng tên) | Schema 31 trở đi của ExmentPM |
| Bình luận | → | Bình luận | |
| Tệp đính kèm (tối đa 20MB) | → | Tệp đính kèm của công việc. `![image][tên]` trong nội dung được sửa để trỏ tới tệp đính kèm đó | |
| Wiki | → | Wiki của dự án (tên dạng "cha/con" thành trang cha và trang con) | "Wiki" của dự án đang bật |
| Tệp chia sẻ (tối đa 20MB) | → | Thư mục "Backlog" trong tệp của dự án (tệp đã đổi thành phiên bản mới) | "Tệp" của dự án đang bật |
| Pull request của Git | → | Trang dưới "Git: tên repository" trong wiki (không giữ phần khác biệt) | "Wiki" của dự án đang bật |

- Không ghi gì từ Exment sang Backlog. Nội dung sửa trong Exment sẽ bị nội dung của Backlog ghi đè ở lần nhập sau.
- Ngày giờ tạo, ngày giờ cập nhật và người tạo lấy theo Backlog. Người tạo của Backlog, v.v. cũng được giữ trong "Di chuyển từ" của công việc.
- Khi nhập không gửi thông báo (cũng không báo @ trong bình luận).
- Không nhập repository Git (mã nguồn). Màn hình kết nối hiện lệnh để chuyển sang dịch vụ Git khác (`git clone --mirror`, `git push --mirror`) và ô để ghi nơi đã chuyển tới.

## Yêu cầu
- Quản lý dự án (ExmentPM) 1.7.7 trở đi
- Để chạy theo giờ cố định, cần [lịch tác vụ](/vi/additional_task_schedule) (chạy `php artisan schedule:run` mỗi phút). Dù không chạy, vẫn dùng được [Đồng bộ ngay] và lệnh.
- Máy chủ kết nối được tới space của Backlog bằng https

## Cài đặt
1. Cài plugin ([Danh sách plugin chính thức và gói](/vi/plugin_official)). Các bảng của plugin `pmbl_connections`, `pmbl_links`, `pmbl_runs` được tạo.
2. Mở "Backlog 連携" (`/plugins/exment_pm_backlog`) và bấm [Thêm kết nối]. Nhập URL space của Backlog, khóa API, khóa dự án, dự án Exment nhận dữ liệu, và khoảng thời gian (ban đầu 30 phút, từ 5 phút trở lên).
3. Ở "Gán", khớp trạng thái, loại, độ ưu tiên, danh mục, mốc, lý do hoàn thành và người dùng của Backlog với của Exment. Cũng có thể dùng [Đọc lại và tạo trạng thái, loại, danh mục, mốc còn thiếu]. Người dùng được khớp theo địa chỉ email; người không khớp thì chọn trên màn hình.
4. Thử bằng [Đồng bộ ngay] (tối đa 100 mục mỗi lần), nếu ổn thì bật "Tự động nhập theo khoảng thời gian cố định".

Từ Exment 7.3.0, có thể chuyển kết nối sang [Đồng bộ dữ liệu](/vi/sync) của Exment bằng [Chuyển sang Đồng bộ dữ liệu] trong danh sách kết nối (chỉ 1 lần). Kết nối đã chuyển sẽ do Đồng bộ dữ liệu chạy theo giờ cố định.

Nếu trước đây đã dùng công cụ đồng bộ cũ (backlog_sync), có thể kế thừa state.json và mapping.json từ màn hình cài đặt. Công việc, bình luận và tệp đính kèm đã nhập sẽ không bị nhập hai lần.

## Khoảng thời gian và chạy bằng tay
- Chỉ lấy công việc đã thay đổi từ lần trước. Tối đa 300 mục mỗi lần ([Đồng bộ ngay] tối đa 100 mục), phần còn lại tiếp tục ở lần sau.
- Một kết nối chỉ chạy 1 lần tại một thời điểm (khóa tự mở sau 60 phút). Nếu lỗi liên tục, khoảng thời gian được giãn ra (tối đa 1 ngày).
- Cũng có thể chạy bằng lệnh.

```
php artisan exment:batch --name=ExmentPMBacklog                                  # các kết nối đã đến giờ
php artisan exment:batch --name=ExmentPMBacklog --param1=<id kết nối> --param2=<số mục>   # chạy kết nối đó ngay
```

## Khi xung đột và khi bị xóa
- Backlog là bản gốc. Công việc, wiki và tệp sửa trong Exment sẽ bị nội dung của Backlog ghi đè khi chúng thay đổi trên Backlog.
- Người phụ trách không có trong Exment, hoặc không phải thành viên dự án, sẽ để trống, và tên được giữ trong "Người phụ trách ở nguồn di chuyển".
- Khi không nối được công việc cha, chẳng hạn dự án không dùng công việc con, công việc được nhập không có cha và việc này được ghi lại.
- Mỗi ngày 1 lần, so với toàn bộ số công việc trên Backlog.
  - Công việc bị xóa trên Backlog không bị xóa khỏi Exment; nó được đánh dấu và có bình luận.
  - Công việc được chuyển sang dự án khác: nếu dự án đó cũng có kết nối, công việc trong Exment cũng được chuyển ở lần đồng bộ sau. Nếu không có kết nối, chỉ có đánh dấu và bình luận.
- Tệp chia sẻ và pull request bị xóa trên Backlog vẫn được giữ trong Exment.

## Cách dừng và log
- Để dừng, tắt "Tự động nhập theo khoảng thời gian cố định" của kết nối. Công việc đã nhập vẫn được giữ.
- Lịch sử chạy được giữ 200 lần và hiện trên màn hình cài đặt. Lỗi của 1 mục chỉ ảnh hưởng công việc đó, và được lấy lại ở lần sau.
- Khi đồng bộ bắt đầu lỗi và khi đã hết lỗi, hệ thống báo vào chuông của quản trị viên hệ thống (không báo ở mỗi lần lỗi).

## Khóa và quyền
- Chỉ quản trị viên hệ thống dùng được màn hình "Backlog 連携".
- Cần khóa API của Backlog (người sở hữu khóa phải xem được dự án). Khóa được mã hóa khi lưu, và không hiện trên màn hình, lịch sử, log và thông báo.

## Câu hỏi thường gặp
| Vấn đề | Chỗ cần xem |
| --- | --- |
| Không tự động nhập | "Tự động nhập theo khoảng thời gian cố định" có đang bật không. [Lịch tác vụ](/vi/additional_task_schedule) có đang chạy không |
| Người phụ trách bị trống | Exment có người dùng cùng địa chỉ email với người dùng Backlog không. Người đó có phải thành viên dự án không. Tên được giữ trong "Người phụ trách ở nguồn di chuyển" |
| Wiki và tệp chia sẻ không được nhập | "Wiki" và "Tệp" có đang bật trong cài đặt dự án của Exment không |
| Nội dung sửa trong Exment bị trả lại | Vì Backlog là bản gốc. Chỉ sửa trong Exment sau khi đã chuyển xong và dừng nhập |

## Mục liên quan
- [Quản lý dự án](/vi/plugin_pm)
- [Đồng bộ dữ liệu](/vi/sync)
