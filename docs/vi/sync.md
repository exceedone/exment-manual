# Đồng bộ dữ liệu
Đây là chức năng của Exment, nhập dữ liệu của dịch vụ khác (kintone, Misoca, freee, Backlog, Mackerel, Zabbix, v.v.) vào bảng của Exment theo giờ cố định (Exment 7.3.0 trở đi). Từ Exment 7.3.1, cũng có thể gửi dữ liệu của Exment sang dịch vụ liên kết (gửi).  
Phần kết nối với từng dịch vụ (connector) được thêm bằng plugin chính thức. Trang này dành cho quản trị viên hệ thống thiết lập đồng bộ dữ liệu.

## Danh sách connector
| Connector | Hướng | Trang |
| --- | --- | --- |
| kintone (ExmentKintone) | kintone → Exment | [Liên kết kintone](/vi/plugin_kintone) |
| Misoca (ExmentMisoca) | Hai chiều | [Nhập từ Misoca](/vi/plugin_misoca) |
| freee 会計 (ExmentFreee) | Hai chiều | [freee](/vi/plugin_freee) |
| Backlog (ExmentPMBacklog của Quản lý dự án) | Backlog → Exment | [Nhập từ Backlog](/vi/plugin_pm_backlog) |
| Mackerel, Zabbix (Bộ phận hỗ trợ) | Công cụ giám sát → Exment | [Bộ phận hỗ trợ](/vi/plugin_support_desk) |

Nếu chưa cài connector nào, sẽ hiện "Không có connector nào dùng được".

## Cơ chế
```
Kết nối (kết nối với dịch vụ nào, bằng khóa nào)
  └ Ánh xạ (đưa đơn vị nào của dịch vụ vào bảng nào, cột nào của Exment)
       → Chạy thử (không ghi, chỉ đếm số mục và mục không ghi được)
       → Đồng bộ ngay → Đồng bộ tự động theo khoảng thời gian cố định
```
- Mỗi lần đồng bộ chỉ nhập những gì đã thay đổi từ lần trước, từng ít một (chia thành job).
- Đồng bộ dữ liệu ghi nhớ liên kết giữa dữ liệu của dịch vụ và dữ liệu của Exment. Chạy bao nhiêu lần cũng không tạo trùng.
- Dữ liệu được ghi bởi đồng bộ không gửi thông báo.

## Cài đặt
1. Ở "Cài đặt quản trị" → "Quản lý tính năng", bật "Đồng bộ dữ liệu". Cài cả plugin connector.
2. Mở "Đồng bộ dữ liệu" trong menu (URL `/sync`. Trang cũ có tiền tố màn hình quản trị là `/admin/sync`).
3. Tạo "Kết nối". Nhập tên, địa chỉ của dịch vụ, khóa (token API, ID và secret, v.v.), rồi bấm [Kiểm tra kết nối]. Với dịch vụ kết nối bằng OAuth (Misoca, freee), hãy đăng ký "URL gọi lại" hiện ra vào cài đặt ứng dụng của dịch vụ (redirect URI), rồi bấm [Kết nối].
4. Ở "Thêm ánh xạ", chọn đơn vị của dịch vụ, bảng của Exment và cách ghép các trường. Trường không chọn sẽ không được nhập. Người dùng được khớp theo địa chỉ email.
5. Bằng [Chạy thử], xem số mục đã thêm, đã cập nhật, không đổi, bỏ qua, chờ xác nhận và lỗi.
6. Nhập bằng [Đồng bộ ngay]. Nếu ổn, bật "Đồng bộ tự động theo lịch" của ánh xạ và chọn khoảng thời gian.

## Dữ liệu nào được đồng bộ theo hướng nào
| Hoạt động | Hướng | Khi nào |
| --- | --- | --- |
| Nhập (import) | Dịch vụ → Exment | Theo khoảng thời gian cố định (tự động), [Đồng bộ ngay] |
| Gửi (export, từ 7.3.1, tùy connector) | Exment → Dịch vụ | Chỉ khi người dùng kiểm tra rồi bấm [Gửi] trên màn hình dữ liệu |

Khi gửi, trước tiên chạy thử và cho thấy khác biệt so với giá trị đã gửi lần trước: "Tạo mới / Cập nhật bản ghi trong dịch vụ / Không thay đổi". Không gửi gì cho đến khi bấm [Gửi].

## Khoảng thời gian và chạy bằng tay
- Lịch của máy chủ (`php artisan exment:sync`) chạy mỗi 5 phút và chạy các ánh xạ đã đến giờ. Cần [lịch tác vụ](/vi/additional_task_schedule).
- Khoảng thời gian của từng ánh xạ được đặt theo "Mỗi ... phút". Nếu lỗi liên tục, khoảng thời gian sẽ được giãn ra.
- Để chạy ngay, bấm [Đồng bộ ngay]. Một ánh xạ chỉ chạy 1 lần tại một thời điểm (hiện "Đang chạy").

## Khi xung đột và khi bị xóa
| Trường hợp | Cách xử lý có thể chọn |
| --- | --- |
| Thay đổi ở cả hai bên | Dịch vụ thắng (ghi đè thay đổi trong Exment) / Exment thắng (không ghi đè thay đổi trong Exment) / Bản mới hơn |
| Bị xóa ở dịch vụ (phát hiện mỗi ngày 1 lần) | Chỉ đánh dấu (giữ dữ liệu trong Exment) / Xóa cả dữ liệu trong Exment (vào thùng rác) |
| Không xác định được có phải cùng dữ liệu không (khách hàng cùng tên, v.v.) | Đưa vào "Chờ xác nhận". Khi người dùng chọn nó trùng với dữ liệu nào, hay tạo mới, rồi lưu, lần đồng bộ sau sẽ ghi |

## Cách dừng và log
- Dừng 1 ánh xạ: tắt "Đồng bộ tự động theo lịch" của ánh xạ.
- Dừng cả kết nối: đặt kết nối thành "Tắt".
- Dừng tất cả: tắt "Đồng bộ dữ liệu" trong Quản lý tính năng. Dữ liệu đã nhập vẫn được giữ.
- Kết quả: xem "Lần chạy cuối" của ánh xạ và danh sách "Không nhập được hoặc cần sửa tay". Khi thất bại và khi có lỗi, hệ thống báo vào chuông của quản trị viên hệ thống.
- Liên kết giữa dữ liệu của dịch vụ và dữ liệu của Exment có thể xuất bằng [Bảng đối chiếu (CSV)].

## Khóa và quyền
- Người dùng được màn hình đồng bộ dữ liệu là quản trị viên hệ thống.
- Bí mật của kết nối (token API, mật khẩu, secret, token) được mã hóa khi lưu, và không hiện trên màn hình lẫn log ("Đã đặt (không hiện)").
- Khóa mã hóa dùng `DATA_ENCRYPTION_KEYS` trong `.env`. Nếu không có, sẽ mã hóa bằng `APP_KEY`. Vì `APP_KEY` có trong bản sao lưu, hãy đặt `DATA_ENCRYPTION_KEYS` (màn hình cũng hiện lưu ý).
- Với khóa của dịch vụ, nếu quyền chỉ đọc là đủ thì chỉ cấp quyền đọc (chỉ cấp quyền ghi khi dùng chức năng gửi).

## Câu hỏi thường gặp
| Vấn đề | Chỗ cần xem |
| --- | --- |
| Hiện "Không có connector nào dùng được" | Đã cài plugin connector chưa |
| Không tự động đồng bộ | "Đồng bộ tự động theo lịch" của ánh xạ có đang bật không. [Lịch tác vụ](/vi/additional_task_schedule) có đang chạy không |
| Hiện "Không kết nối được" | Khóa và địa chỉ. Máy chủ có kết nối được tới dịch vụ bằng https không |
| Một phần không được nhập | Lý do trong "Không nhập được hoặc cần sửa tay". Có còn trong "Chờ xác nhận" không |

## Mục liên quan
- [Danh sách plugin chính thức và gói](/vi/plugin_official)
- [Quản lý tính năng](/vi/feature)
