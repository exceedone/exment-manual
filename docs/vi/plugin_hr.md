# Nhân sự (Exment Plugin HR)
Plugin chính thức giúp xử lý trong một ứng dụng danh bạ, trang của nhân viên, việc của tôi, số liệu và thủ tục cho nhân sự, ngay trên các bảng của gói nhân sự (danh sách nhân viên, thủ tục vào làm và nghỉ việc, công việc cần làm). Danh sách nhân viên là thông tin cá nhân, nên ai được xem gì do quy tắc của ứng dụng quyết định.

- Mã nguồn và tài liệu: [exceedone/exment-plugins (hr)](https://github.com/exceedone/exment-plugins/tree/main/hr)
- Tên: Exment Plugin HR（人事）. Tên nội bộ là `ExmentHR`.

## Chức năng
| Màn hình | Chức năng |
| --- | --- |
| Trang chủ | Thẻ của mình, cấp dưới, danh bạ, việc của tôi. Với người làm nhân sự: số người đang làm việc, tạm nghỉ, đã nghỉ việc, người vào làm và nghỉ việc tháng này, thủ tục đang xử lý |
| Danh bạ | Tìm nhân viên theo tên, bộ phận, chức vụ, số máy lẻ, nơi làm việc (chỉ khi nhập từ khóa hoặc chọn bộ phận, tối đa 50 người) |
| Trang của nhân viên | Hiện các mục cá nhân như mã nhân viên, hình thức làm việc, ngày vào làm, trạng thái cho người được phép xem (việc mở trang được ghi vào nhật ký thao tác) |

## Phù hợp với công ty nào
- Công ty muốn cho nhân viên xem danh bạ (số máy lẻ, bộ phận), nhưng chỉ cho nhân sự và cấp trên xem các mục cá nhân như ngày vào làm, hình thức làm việc.
- Công ty muốn làm các việc trong thủ tục vào làm và nghỉ việc theo từng người được giao.

## Quy trình công việc
```
Nhân sự: đăng ký vào danh sách nhân viên của gói nhân sự → nhập cấp trên vào cột cấp trên
Nhân viên: tìm người trong danh bạ trên trang chủ → đánh dấu hoàn tất việc của mình (thủ tục)
Cấp trên: xem các mục cá nhân và thủ tục của cấp dưới
Nhân sự: xem số người, người vào làm và nghỉ việc, tiến độ thủ tục trên trang chủ
```

## Yêu cầu
- Exment 7.3.0 trở lên (PHP 8.2 trở lên)
- [Gói nhân sự](/vi/pack_hr) ("Nhân sự" trong Quản lý tính năng)

## Cách cài đặt
※Đang chuẩn bị phát hành (0.1.0). Sau khi phát hành, giống các plugin chính thức khác, có thể cài từ "Plugin chính thức miễn phí (đi kèm Exment)" trong "Quản lý tính năng" và từ [Releases trên GitHub](https://github.com/exceedone/exment-plugins/releases) ([Danh sách plugin chính thức và gói](/vi/plugin_official)).

1. Trong "Cài đặt quản trị" → "Quản lý tính năng", bật "Nhân sự" để thêm [gói nhân sự](/vi/pack_hr). Đưa người làm nhân sự vào nhóm vai trò "Nhân sự & hành chính", và nhân viên vào "Nhân viên". Với Exment 7.3 hiện tại, thêm gói bằng cách chọn "Gói nhân sự" trên [màn hình mẫu](/vi/template) (từ "Quản lý tính năng" dùng được từ 8.0).
2. Cài plugin, rồi bật "Ứng dụng nhân sự" trong Cài đặt quản trị → "Quản lý tính năng" (ban đầu tắt).
3. Khi quản trị viên mở trang chủ của ứng dụng, các nhóm vai trò của gói chưa có quyền và nút "Cấp quyền cho các nhóm vai trò này" sẽ hiện ra (chỉ quản trị viên thấy). Bấm và xác nhận thì người trong các nhóm vai trò đó dùng được ứng dụng, và việc này được ghi vào nhật ký thao tác. Muốn đổi sau này thì đổi trên màn hình nhóm vai trò. Chỉ mở trang thì quyền không thay đổi.

![Nút cấp quyền](../img/plugin_apps/requests_r5-access-button.png)

## Phạm vi được xem
| Ai | Xem được gì |
| --- | --- |
| Nhân viên | Danh bạ: chỉ tên, bộ phận, chức vụ, số máy lẻ, nơi làm việc. Các mục cá nhân của mình và của cấp dưới |
| Cấp trên (cột "Cấp trên" của danh sách nhân viên) | Các mục cá nhân của cấp dưới (mã nhân viên, hình thức làm việc, ngày vào làm, trạng thái, ghi chú) và thủ tục |
| Nhân sự ("Nhân sự & hành chính", quản trị viên hệ thống) | Các mục cá nhân của mọi người, số người đang làm việc, tạm nghỉ, đã nghỉ việc, người vào làm và nghỉ việc tháng này, thủ tục đang xử lý |
| Người không có vai trò trong gói nhân sự | Không xem được gì |

- Danh bạ chỉ hiện khi nhập từ khóa hoặc chọn bộ phận, tối đa 50 người. Không có danh sách tất cả mọi người, sắp xếp, chuyển trang hay xuất dữ liệu.
- Khi mở trang nhân viên có các mục cá nhân, việc này được ghi vào nhật ký thao tác của Exment (ai đã xem ai).
- Các mục được hiện đã được quy định trong ứng dụng, không thể mở rộng bằng cài đặt hay URL.

**Về quyền của gói nhân sự**: gói nhân sự đến Exment 7.3.3 đã cấp quyền "Xem tất cả dữ liệu" của danh sách nhân viên cho vai trò "Nhân viên", nên nhân viên có thể xem mọi mục của người khác trên màn hình dữ liệu của Exment. Hãy vào Cài đặt quản trị → Nhóm vai trò → "Nhân viên" và bỏ quyền "Xem tất cả dữ liệu" của danh sách nhân viên (dự kiến sửa quyền ban đầu của gói ở Exment 7.3.4). Danh bạ của ứng dụng này vẫn hiện tên, bộ phận, chức vụ, số máy lẻ và nơi làm việc.

![Danh bạ (nhân viên)](../img/plugin_apps/hr_h1-directory-staff.png)

Trang của nhân viên khi một nhân viên ở bộ phận khác mở (chỉ các mục của danh bạ):

![Trang của nhân viên](../img/plugin_apps/hr_h2-employee-directory-only.png)

## Trang chủ của nhân sự
Với người làm nhân sự, hiện số người đang làm việc, tạm nghỉ, đã nghỉ việc, người vào làm và nghỉ việc tháng này, thủ tục đang xử lý và tiến độ việc cần làm.

![Trang chủ của nhân sự](../img/plugin_apps/hr_h4-home-hr.png)

## Cột cấp trên
Để cấp trên xem được các mục cá nhân của cấp dưới, quản trị viên bấm "Thêm cột "Cấp trên"" trên trang chủ, rồi nhân sự nhập cấp trên cho từng nhân viên. Nhân viên không sửa được danh sách nhân viên, nên không thể tự đặt mình làm cấp trên.

## Cập nhật và hoàn tác
- Phiên bản mới được cập nhật từ thông báo trong Quản lý tính năng ([Danh sách plugin chính thức và gói](/vi/plugin_official)).
- Khi cập nhật lên phiên bản Exment có thêm bảng hoặc cột cho gói nhân sự, thêm chúng bằng [Cập nhật gói] trong Quản lý tính năng ([Gói](/vi/pack)). [Cập nhật gói] dùng được từ 8.0.

## Câu hỏi thường gặp
| Vấn đề | Chỗ cần xem |
| --- | --- |
| Mở ứng dụng thì bị 403 | Người đó có trong nhóm vai trò của gói nhân sự ("Nhân sự & hành chính" hoặc "Nhân viên") không. Đã bấm [Cấp quyền cho các nhóm vai trò này] trên trang chủ chưa |
| Danh bạ không hiện tất cả mọi người | Danh bạ chỉ hiện khi nhập từ khóa hoặc chọn bộ phận, tối đa 50 người. Người đã nghỉ việc không hiện |
| Cấp trên không xem được các mục của cấp dưới | Đã bấm "Thêm cột "Cấp trên"" trên trang chủ và nhân sự đã nhập cấp trên cho từng nhân viên chưa |
| Nhân viên xem được các mục của người khác trên màn hình dữ liệu | Đã bỏ quyền "Xem tất cả dữ liệu" của danh sách nhân viên khỏi nhóm vai trò "Nhân viên" chưa ([Gói nhân sự](/vi/pack_hr)) |

## Mục liên quan
- [Gói nhân sự](/vi/pack_hr)
- [Gói](/vi/pack)
