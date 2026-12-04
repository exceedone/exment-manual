# Chợ plugin
Cài đặt và cập nhật các plugin miễn phí đã được kiểm tra chữ ký, ngay trên màn hình.  
Đây là tính năng dành cho quản trị viên hệ thống. Ban đầu ở trạng thái "không sử dụng".

※Tính năng này dùng được từ Exment v7.4.0 trở đi.

## Những việc có thể làm
- Xem danh sách các plugin miễn phí phù hợp với Exment đang dùng
- Cài đặt plugin, cập nhật lên phiên bản mới, hoặc quay lại phiên bản trước
- Nhận thông báo khi plugin đã cài có phiên bản mới, hoặc khi biết phiên bản đó có vấn đề

## Cơ chế an toàn
- **Kiểm tra chữ ký**: tệp của plugin có chữ ký của nhà phát triển Exment. Chữ ký và nội dung được kiểm tra trước khi cài, nên tệp bị sửa giữa chừng sẽ không được cài.
- **Không tự động cài**: cài đặt, cập nhật và quay lại chỉ diễn ra sau màn hình xác nhận, khi quản trị viên hệ thống bấm "Thực hiện".
- **Thông tin được gửi đi**: khi đọc chợ, chỉ gửi phiên bản của Exment. Không gửi tên, tên miền của site hay thông tin người dùng.
- **Số lần đọc**: chợ chỉ được đọc mỗi ngày một lần, và khi bấm "Kiểm tra ngay".
- **Không hiển thị phiên bản không dùng được**: phiên bản không phù hợp với Exment và PHP đang dùng, phiên bản đã bị thu hồi hoặc có lỗi bảo mật sẽ không có trong danh sách.

## Bắt đầu sử dụng
1. Đăng nhập bằng quản trị viên hệ thống, mở "Cài đặt: Hệ thống" → "Quản lý chức năng".
2. Bật "Sử dụng" cho "Chợ plugin" và bấm [Lưu].
3. Mở "Cài đặt: Hệ thống" → "Chợ plugin" (URL `/plugin_market`).

## Cài đặt hoặc cập nhật plugin
1. Trong danh sách, bấm [Cài đặt] cho plugin muốn dùng (hoặc [Cập nhật] khi có phiên bản mới).
2. Kiểm tra nội dung ở màn hình xác nhận và bấm [Thực hiện].
3. Plugin đã cài sẽ có trong màn hình "Plugin". Cài đặt cho plugin thực hiện ở đó như trước.

Phiên bản trước khi cập nhật được giữ lại, nên có thể quay lại sau.

## Quay lại phiên bản trước
Nếu có lỗi sau khi cập nhật, bấm [Quay lại x.y.z] trong danh sách rồi bấm [Thực hiện] ở màn hình xác nhận. Cài đặt, menu và quyền được giữ nguyên.

## Thông báo
Trong khi dùng chợ, quản trị viên hệ thống được thông báo (chuông ở góc trên bên phải; việc liên quan đến bảo mật thì gửi cả email):
- khi plugin đã cài có phiên bản mới
- khi phiên bản đang cài bị thu hồi hoặc được biết là có lỗi bảo mật (hãy cập nhật lên phiên bản mới hoặc quay lại phiên bản trước)

## Site không kết nối internet
Trên một máy tính khác, lấy tệp zip của plugin và tệp .json cùng tên (thông tin phiên bản đã ký), rồi chọn cả hai cùng lúc khi tải lên ở màn hình "Plugin". Chữ ký và nội dung được kiểm tra trước khi cài; nếu không khớp thì không cài.

## Khi không dùng được
- Nếu máy chủ đã tắt việc tải lên plugin (`EXMENT_PLUGIN_UPLOAD_ENABLED=false`), cũng không cài được từ chợ.
- Với Exment SaaS (bản đám mây), phiên bản của plugin do bên vận hành quản lý.
