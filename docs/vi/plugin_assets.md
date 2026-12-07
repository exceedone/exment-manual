# Quản lý tài sản (Exment Plugin Assets)
Plugin chính thức giúp xử lý trong một ứng dụng số lượng tài sản, cho mượn và trả, kiểm kê (QR) và hạn bảo trì, ngay trên các bảng của gói tài sản. Dữ liệu vẫn nằm trong các bảng thông thường của Exment, nên có thể dùng nguyên các mục, chế độ xem, quyền và API.

## Cách cài đặt
※Đang chuẩn bị phát hành (0.1.0). Sau khi phát hành, giống các plugin chính thức khác, có thể cài từ "Plugin chính thức miễn phí (đi kèm Exment)" trong "Quản lý tính năng" và từ [Releases trên GitHub](https://github.com/exceedone/exment-plugins/releases) ([Plugin chính thức](/vi/plugin_official)).

1. Cài mẫu "Gói tài sản" (Cài đặt quản trị → "Mẫu"). Đưa người quản lý tài sản vào nhóm vai trò "Người quản lý tài sản", và người dùng vào "Người sử dụng tài sản".
2. Cài plugin, rồi bật "Ứng dụng tài sản" trong Cài đặt quản trị → "Quản lý tính năng" (ban đầu tắt).
3. Khi quản trị viên mở trang chủ của ứng dụng, các nhóm vai trò của gói chưa có quyền và nút "Cấp quyền cho các nhóm vai trò này" sẽ hiện ra (chỉ quản trị viên thấy). Bấm và xác nhận thì người trong các nhóm vai trò đó dùng được ứng dụng, và việc này được ghi vào nhật ký thao tác. Muốn đổi sau này thì đổi trên màn hình nhóm vai trò. Chỉ mở trang thì quyền không thay đổi.

![Nút cấp quyền](../img/plugin_apps/requests_r5-access-button.png)

## Trang chủ
Hiện số tài sản (trừ đã thanh lý), số theo trạng thái, lượt mượn quá hạn trả, lượt mượn phải trả trong 7 ngày, hạn bảo trì (trong 30 ngày), và những gì bạn đang mượn. Số liệu chỉ đếm các dòng mà người đó được xem.

![Trang chủ](../img/plugin_apps/assets_1-home.png)

## Cho mượn và trả
Tìm tài sản cho mượn được (trong kho, đang sử dụng) bằng mã hoặc tên tài sản, nhập người mượn và hạn trả rồi cho mượn. Tài sản chuyển sang "Đang cho mượn", và "Người sử dụng" trở thành người mượn. Trả chỉ bằng một nút, tài sản quay về "Trong kho". Chỉ người sửa được cả hai bảng tài sản và cho mượn mới cho mượn và nhận trả được.

![Cho mượn và trả](../img/plugin_apps/assets_2-lend-return.png)

## Kiểm kê
Bắt đầu kiểm kê, nhập mã tài sản hoặc đọc nhãn QR hay mã vạch, rồi ghi "Có / Không tìm thấy / Hư hỏng". Trên điện thoại, dùng "Đọc bằng camera" (trình duyệt có hỗ trợ), hoặc đọc nhãn QR bằng camera của điện thoại và ghi từ trang tài sản vừa mở. Cuối cùng, có thể ghi hàng loạt bằng "Ghi phần còn lại là không tìm thấy".

![Kiểm kê](../img/plugin_apps/assets_5-stocktake.png)

## Nhãn QR
In nhãn gồm mã QR mở trang của tài sản, mã tài sản và tên, tối đa 200 nhãn một lần.

![Nhãn QR](../img/plugin_apps/assets_7-labels.png)

## Hạn bảo trì
Gói tài sản không có cột bảo trì. Khi quản trị viên bấm "Thêm cột "Ngày bảo trì tiếp theo"" trên trang chủ, một cột ngày được thêm vào tài sản (nếu đã có cột cùng tên thì dùng cột đó).
