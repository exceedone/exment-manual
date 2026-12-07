# Màn hình điện thoại và máy tính bảng
Giúp dùng Exment dễ hơn trên điện thoại và máy tính bảng. Khi màn hình hẹp hơn 768px, danh sách dữ liệu hiển thị dạng thẻ, nút và ô nhập đủ lớn để chạm bằng ngón tay. Menu bên trái mở đè lên trang.  
Trang này dành cho quản trị viên hệ thống bật tính năng này, và cho người dùng Exment trên điện thoại hoặc máy tính bảng.

※ Tính năng này dùng được từ Exment v7.3.2 trở lên.  
※ Ban đầu tính năng này tắt. Quản trị viên hệ thống bật "Màn hình điện thoại và máy tính bảng" trong "Cài đặt: Hệ thống" > "[Quản lý tính năng](/vi/feature)".  
※ Tính năng chỉ hoạt động khi [Thiết kế màn hình](/vi/system_setting?id=screen-design-thiết-kế-màn-hình) là "Hiện đại". Với "Cổ điển", dù bật cũng không có gì thay đổi.

## Bật tính năng (quản trị viên hệ thống)
1. Đăng nhập bằng quản trị viên hệ thống.
2. Mở "Cài đặt: Hệ thống" > "[Quản lý tính năng](/vi/feature)".
3. Trong "Tính năng của Exment", bật "Sử dụng" của "Màn hình điện thoại và máy tính bảng".
4. Ở "Người được sử dụng", chọn "Tất cả người dùng" hoặc "Người dùng thuộc nhóm vai trò đã chọn".
5. Nhấn [Lưu] ở cuối màn hình.
6. Tải lại trang trên điện thoại hoặc máy tính bảng.

- Đặt "Thiết kế màn hình" trong [Cài đặt hệ thống](/vi/system_setting?id=screen-design-thiết-kế-màn-hình) là "Hiện đại" (giá trị ban đầu là "Hiện đại"). Nếu thiết lập của máy chủ (`EXMENT_UI_DESIGN` trong `.env`) đã quyết định, thiết lập của máy chủ được ưu tiên ([Danh sách giá trị thiết lập](/vi/config?id=thiết-kế-màn-hình)).
- Người không thuộc "Người được sử dụng" vẫn thấy màn hình như trước.
- Đây không phải là "ứng dụng điện thoại (/app)" của Studio. Tính năng này làm cho các màn hình thường ngày của Exment vừa với điện thoại ([Studio](/vi/studio?id=ứng-dụng-điện-thoại-exment-app)).

!["Màn hình điện thoại và máy tính bảng" trong Quản lý tính năng (màn hình tiếng Nhật)](../ja/img/mobile/m01_feature_row_pc.png)

## Độ rộng màn hình có thay đổi
Màn hình chỉ thay đổi khi màn hình **hẹp hơn 768px**.

| Độ rộng màn hình | Màn hình |
|---|---|
| Đến 767px (điện thoại, máy tính bảng nhỏ dựng đứng) | Theo bố cục của tính năng này |
| Từ 768px trở lên (phần lớn máy tính bảng, máy tính) | Như trước |

- Khi xoay ngang máy tính bảng và độ rộng thành 768px trở lên, màn hình như trước sẽ quay lại.
- Máy tính bảng có độ rộng đúng 768px khi dựng đứng thì không thay đổi.
- Trên máy tính, khi cửa sổ trình duyệt hẹp hơn 768px, màn hình cũng thay đổi.

## Danh sách dữ liệu: dạng thẻ
Danh sách dữ liệu và bảng của bảng điều khiển hiển thị mỗi dòng thành một "thẻ". Bạn đọc được mọi giá trị mà không cần cuộn ngang.

- Tên cột hiện bên trái mỗi giá trị. Tên cột được lấy từ tiêu đề của bảng.
- Ô chọn (checkbox) và các nút của dòng (xem, sửa, xóa, v.v.) nằm trên một hàng ở đầu thẻ.
- Cột không có giá trị thì không hiện trong thẻ.
- Dòng thông báo như "không có dữ liệu" hiện như cũ, với khung nét đứt.
- Danh sách không còn cuộn riêng; cả trang cuộn.
- Bảng của bảng điều khiển được tải sau, và bảng sau khi chuyển sang trang khác, cũng thành dạng thẻ.
- Với cột sửa trực tiếp được, nút bút chì luôn hiện, đủ lớn để chạm bằng ngón tay.

- Danh sách của các màn hình cài đặt (bảng, nhóm vai trò, plugin, cài đặt đăng nhập...) cũng thành dạng thẻ như vậy.
- Menu mở ra khi nhấn giữ (nhấp chuột phải) vào một ô (lọc, sao chép, xóa...) hiện ở phía dưới màn hình (một số trình duyệt, như Safari trên iPhone, không mở menu khi nhấn giữ).

![Danh sách dữ liệu dạng thẻ (màn hình tiếng Nhật)](../ja/img/mobile/m02_list_cards_375.png)
![Bảng điều khiển dạng thẻ (màn hình tiếng Nhật)](../ja/img/mobile/m03_dashboard_cards_375.png)

### Các nút của danh sách: gom vào "…"
Các nút ở phía trên bên phải danh sách (xuất, view, v.v.) được gom vào một nút [...]. Nhấn [...] để hiện. Nhấn lần nữa để ẩn.

- Nút [Tạo mới] không bị gom, luôn hiện.
- Ô tìm kiếm nhanh luôn hiện.

![Phần trên của danh sách và [...] (màn hình tiếng Nhật)](../ja/img/mobile/m04_list_tools_375.png)
![Phần trên của danh sách và [...] (màn hình tiếng Nhật)](../ja/img/mobile/m04b_list_more_open_375.png)

## Đủ lớn để chạm bằng ngón tay
Nút và ô nhập đủ lớn để chạm bằng ngón tay (từ **44px** trở lên).

| Thành phần | Thay đổi |
|---|---|
| Nút | Cao và rộng từ 44px trở lên |
| Các nút của dòng (xem, sửa, xóa, v.v.) | Từ 44px trở lên, cách nhau một chút |
| Số trang | Từ 44px trở lên. Khi không đủ chỗ, xuống dòng |
| Các nút ở góc trên bên phải của hộp | Từ 44px trở lên |
| Ô chọn (checkbox) | Lớn hơn một chút |
| Ô nhập, ô chọn giá trị | Cao từ 44px trở lên, chữ 16px |

- Vì chữ trong ô nhập là 16px, điện thoại không phóng to màn hình khi bạn chạm vào ô nhập.

## Màn hình nhập: một cột
Các màn hình nhập như đăng ký và sửa dữ liệu hiển thị thành một cột.

- Tên của mỗi mục hiện phía trên ô nhập.
- Lề trái và phải nhỏ lại, ô nhập rộng hơn.
- Các nút ở cuối biểu mẫu như [Lưu] luôn nằm ở đáy màn hình khi bạn cuộn.

Lưu ý: trên trình duyệt cũ (Safari 15.3 trở về trước, Firefox 120 trở về trước), [Lưu] và các nút khác không nằm cố định ở đáy mà hiện ở cuối biểu mẫu. Vẫn dùng được như bình thường.

![Biểu mẫu một cột, [Lưu] ở dưới (màn hình tiếng Nhật)](../ja/img/mobile/m05_edit_one_column_375.png)
![Biểu mẫu một cột, [Lưu] ở dưới (màn hình tiếng Nhật)](../ja/img/mobile/m05c_edit_save_kept_375.png)

## Menu bên trái
Menu bên trái mở đè lên trang. Menu không còn đẩy trang sang bên.

1. Nhấn nút menu ở thanh tiêu đề (header). Menu mở ra.
2. Phần bên cạnh menu tối đi.
3. Chạm vào phần tối để đóng menu.

- Mỗi dòng của menu cao từ 44px trở lên.

![Menu bên trái đang mở (màn hình tiếng Nhật)](../ja/img/mobile/m06_menu_open_375.png)

## Phần trên của màn hình (header)
- Header nằm trên một dòng (cao khoảng 56px).
- Logo của trang không hiện trong header, cũng không hiện trong menu khi mở.
- Ô tìm kiếm trải rộng ra phần trống của header.
- Tên trang dài sẽ xuống dòng.

![Header (màn hình tiếng Nhật)](../ja/img/mobile/m07_header_375.png)

## Bảng điều khiển
- Hộp bảng hiển thị dạng thẻ (xem "Danh sách dữ liệu: dạng thẻ" ở trên).
- Chiều cao của hộp vừa với nội dung bên trong. Hộp không còn cuộn riêng.
- Tiêu đề hộp dài sẽ xuống dòng.

## Những gì không thay đổi
- Màn hình rộng từ 768px trở lên.
- Thiết kế màn hình "Cổ điển".
- Khi "Màn hình điện thoại và máy tính bảng" đang tắt, và với người không thuộc "Người được sử dụng".
- Dữ liệu, cài đặt và quyền. Tính năng này chỉ thay đổi cách hiển thị màn hình.

## Mẹo
- Thẻ hiện mọi cột của view. Với danh sách hay xem trên điện thoại, hãy tạo một view ít cột ([View tùy chỉnh](/vi/view)).
- Tên trong thẻ lấy từ tiêu đề của bảng. Cột có tiêu đề ngắn thì tên trong thẻ cũng ngắn.
- Để an toàn, trước tiên chỉ cho một số nhóm vai trò dùng thử, khi ổn thì đổi sang "Tất cả người dùng".

## Các vấn đề thường gặp
| Vấn đề | Cần kiểm tra |
|---|---|
| Mở trên điện thoại nhưng màn hình không thay đổi | "Màn hình điện thoại và máy tính bảng" đã bật chưa. Người đó có thuộc "Người được sử dụng" không. Thiết kế màn hình có là "Hiện đại" không. Đã tải lại trang chưa |
| Trên máy tính bảng không thay đổi | Màn hình rộng từ 768px trở lên. Từ 768px trở lên thì không thay đổi |
| Xoay ngang máy tính bảng thì màn hình quay lại như cũ | Khi xoay ngang, độ rộng thành 768px trở lên |
| Có cột không hiện trong thẻ | Cột không có giá trị thì không hiện |
| Không có tên cột bên trái giá trị | Tiêu đề của cột đó đang trống |
| Không thấy các nút như [Xuất] | Nhấn [...] ở phía trên danh sách |
| Trên máy tính, danh sách bỗng thành dạng thẻ | Cửa sổ trình duyệt hẹp hơn 768px. Hãy mở rộng cửa sổ |

## Mục liên quan
- [Quản lý tính năng](/vi/feature)
- [Cài đặt hệ thống (Thiết kế màn hình)](/vi/system_setting?id=screen-design-thiết-kế-màn-hình)
- [Danh sách giá trị thiết lập](/vi/config?id=thiết-kế-màn-hình)
- [Danh sách dữ liệu](/vi/data_grid)
- [Công cụ thao tác trên danh sách dữ liệu](/vi/data_grid_tools)
- [Đăng ký dữ liệu](/vi/data_form)
- [Dashboard](/vi/dashboard)
- [View tùy chỉnh](/vi/view)
- [Studio](/vi/studio)
