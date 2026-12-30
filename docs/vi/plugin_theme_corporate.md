# Giao diện doanh nghiệp (ExmentThemeCorporate, plugin chính thức)
Đây là giao diện (theme) của site, dành cho site công ty hoặc cổng thông tin nội bộ. Miễn phí.

※Đang chuẩn bị phát hành (0.1.0). Sau khi phát hành, giống các plugin chính thức khác, có thể cài từ "Plugin chính thức miễn phí (đi kèm Exment)" trong "Quản lý tính năng" và từ [Releases trên GitHub](https://github.com/exceedone/exment-plugins/releases) ([Danh sách plugin chính thức và gói](/vi/plugin_official)).

- Tên: Exment Plugin Theme Corporate (Doanh nghiệp). Tên nội bộ là `ExmentThemeCorporate`, loại là theme.
- Mã nguồn: [exceedone/exment-plugins (theme-corporate)](https://github.com/exceedone/exment-plugins/tree/main/theme-corporate)
- Đang phát triển (0.1.0).

## Chức năng
- Màu xanh đậm, menu bên trái màu xanh navy, header trắng có một đường mảnh màu nhấn.
- Footer của công ty: tên site, năm và các liên kết (`settings.footer_links` trong `theme.json`).
- Màn hình đăng nhập hai cột: hình bên trái, ô nhập bên phải. Trên điện thoại, hình trở thành một dải ở trên.
- Giữ màu của theme cả ở chế độ tối.

## Yêu cầu
- Exment 7.3.3 trở lên. "Tách menu thành công việc và quản trị" được bật trong Quản lý tính năng.

## Cách cài đặt
1. Cài plugin ([Danh sách plugin chính thức và gói](/vi/plugin_official)).
2. Trong "Giao diện", chọn "Doanh nghiệp (Corporate)".

## Những gì có thể thay đổi
| Tệp | Nội dung |
| --- | --- |
| `theme.json` | Theme gốc (standard), màu (`variables`), stylesheet (`css`), liên kết của footer (`settings`) |
| `views/admin/partials/footer.blade.php` | Footer của công ty |
| `assets/corporate.css` | Header, menu bên trái, footer, màn hình đăng nhập |
| `assets/login.svg` | Hình của màn hình đăng nhập |

Khi muốn đổi màu hoặc liên kết cho hợp với công ty, sửa các tệp này rồi cài lại tệp zip.

## Mục liên quan
- [Danh sách plugin chính thức và gói](/vi/plugin_official)
