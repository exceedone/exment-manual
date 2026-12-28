# Đề nghị và phê duyệt (Exment Plugin Requests)
Plugin chính thức giúp xem trong một ứng dụng trạng thái đề nghị của mình, hộp phê duyệt và tổng hợp chi phí, ngay trên các bảng của gói đề nghị (tờ trình, thanh toán chi phí, công tác, thanh toán, nghỉ phép). Phê duyệt vẫn là quy trình làm việc của Exment; ứng dụng không có luồng phê duyệt riêng.

- Mã nguồn và tài liệu: [exceedone/exment-plugins (requests)](https://github.com/exceedone/exment-plugins/tree/main/requests)
- Tên: Exment Plugin Requests（申請と承認）. Tên nội bộ là `ExmentRequests`.

## Chức năng
| Màn hình | Chức năng |
| --- | --- |
| Trang chủ | Nút đề nghị mới, số đề nghị đang chờ phê duyệt và số đề nghị của mình theo trạng thái, tổng thanh toán chi phí của mình tháng này và tháng trước, hộp phê duyệt (10 mục đầu tiên), đề nghị của mình |
| Hộp phê duyệt | Danh sách các đề nghị mà hiện tại bạn có thể phê duyệt hoặc trả lại |

## Phù hợp với công ty nào
- Nơi muốn cả người đề nghị và người phê duyệt đều thấy "mình cần làm gì" trên một màn hình.
- Nơi muốn xem tổng chi phí tháng này và tháng trước: người yêu cầu xem phần của mình, người phê duyệt xem toàn bộ.

## Quy trình công việc
```
Người yêu cầu: [Đề nghị mới] trên trang chủ → nhập trên màn hình đề nghị và gửi → xem trạng thái (đang đề nghị, trả lại, đã duyệt) trên trang chủ
Người phê duyệt: hộp phê duyệt trên trang chủ → [Mở] → phê duyệt / trả lại bằng nút quy trình làm việc trên màn hình dữ liệu
```

## Yêu cầu
- Exment 7.3.0 trở lên (PHP 8.2 trở lên)
- [Gói đề nghị và phê duyệt](/vi/pack_request) ("Đề nghị và phê duyệt" trong Quản lý tính năng)

## Cách cài đặt
※Đang chuẩn bị phát hành (0.1.0). Sau khi phát hành, giống các plugin chính thức khác, có thể cài từ "Plugin chính thức miễn phí (đi kèm Exment)" trong "Quản lý tính năng" và từ [Releases trên GitHub](https://github.com/exceedone/exment-plugins/releases) ([Danh sách plugin chính thức và gói](/vi/plugin_official)).

1. Trong "Cài đặt quản trị" → "Quản lý tính năng", bật "Đề nghị và phê duyệt" để thêm [gói đề nghị và phê duyệt](/vi/pack_request). Đưa người gửi đề nghị vào nhóm vai trò "Người yêu cầu", và người phê duyệt vào "Người phê duyệt". Với Exment 7.3 hiện tại, thêm gói bằng cách chọn "Gói yêu cầu" trên [màn hình mẫu](/vi/template) (từ "Quản lý tính năng" dùng được từ 8.0).
2. Cài plugin, rồi bật "Ứng dụng đề nghị" trong Cài đặt quản trị → "Quản lý tính năng" (ban đầu tắt).
3. Khi quản trị viên mở trang chủ của ứng dụng, các nhóm vai trò của gói chưa có quyền và nút "Cấp quyền cho các nhóm vai trò này" sẽ hiện ra (chỉ quản trị viên thấy). Bấm và xác nhận thì người trong các nhóm vai trò đó dùng được ứng dụng, và việc này được ghi vào nhật ký thao tác. Muốn đổi sau này thì đổi trên màn hình nhóm vai trò. Chỉ mở trang thì quyền không thay đổi.

![Nút cấp quyền](../img/plugin_apps/requests_r5-access-button.png)

## Trang chủ
Hiện nút đề nghị mới, số đề nghị đang chờ phê duyệt (bạn xử lý), số đề nghị của mình đang đề nghị, bị trả lại, đã duyệt, và tổng thanh toán chi phí của mình tháng này và tháng trước. Với người xem được nhiều thanh toán chi phí hơn phần của mình (như người phê duyệt), cũng hiện tổng của tất cả thanh toán chi phí mà người đó được xem. Mọi số liệu chỉ đếm các dòng mà người đó có quyền xem.

![Trang chủ](../img/plugin_apps/requests_r1-home-approver.png)

## Hộp phê duyệt
Danh sách các đề nghị mà hiện tại bạn có thể phê duyệt hoặc trả lại. Đây là cùng danh sách với biểu tượng quy trình làm việc trên thanh đầu trang của Exment, chỉ lọc theo các bảng của gói đề nghị. Đề nghị không có quyền xem sẽ không hiện.

![Hộp phê duyệt](../img/plugin_apps/requests_r2-inbox.png)

"Mở" sẽ mở màn hình dữ liệu của Exment. Phê duyệt và trả lại được làm bằng nút quy trình làm việc trên màn hình đó.

![Nút quy trình làm việc](../img/plugin_apps/requests_r3-core-workflow.png)

## Cập nhật và hoàn tác
- Phiên bản mới được cập nhật từ thông báo trong Quản lý tính năng ([Danh sách plugin chính thức và gói](/vi/plugin_official)).
- Khi cập nhật lên phiên bản Exment có thêm bảng hoặc cột cho gói đề nghị và phê duyệt, thêm chúng bằng [Cập nhật gói] trong Quản lý tính năng ([Gói](/vi/pack)). [Cập nhật gói] dùng được từ 8.0.

## Câu hỏi thường gặp
| Vấn đề | Chỗ cần xem |
| --- | --- |
| Hộp phê duyệt trống | Chỉ hiện các đề nghị mà hiện tại bạn có thể phê duyệt hoặc trả lại. Hãy kiểm tra cài đặt người phê duyệt của quy trình làm việc và trạng thái của đề nghị |
| Tổng chi phí ít hơn mong đợi | Mọi số liệu chỉ đếm các dòng mà người đó có quyền xem |
| Ứng dụng không có nút phê duyệt hoặc trả lại | Phê duyệt và trả lại được làm bằng nút quy trình làm việc trên màn hình dữ liệu mở bằng [Mở] |

## Mục liên quan
- [Gói đề nghị và phê duyệt](/vi/pack_request)
- [Gói](/vi/pack)
- [Cài đặt quy trình làm việc](/vi/workflow_setting)
