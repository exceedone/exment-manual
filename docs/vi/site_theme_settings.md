# Cài đặt của theme (tên công ty, liên kết ở chân trang, v.v.)
Tùy theme, có thể thay đổi tên công ty, liên kết ở chân trang, v.v. ngay trên màn hình.  
※Tính năng này dùng được từ Exment v8.0.0 trở đi. Để dùng theme ("Giao diện"), hãy bật "Thiết kế site" trong Quản lý chức năng.

## Cài đặt
1. Đăng nhập bằng quản trị viên hệ thống, mở "Quản trị: Giao diện" → "Giao diện" (trang đã cập nhật từ v7.3: "Cài đặt: Hệ thống" → "Giao diện" cho đến khi sắp xếp menu theo các nhóm của 8.0).
2. Nếu theme đang dùng có giá trị cài đặt được, ô "Cài đặt của theme" sẽ hiện ra.
3. Nhập giá trị và bấm [Lưu].

Cài đặt được lưu theo từng theme. Khi đổi theme, cài đặt của theme đó sẽ được dùng.

### Các giá trị có thể nhập
| Loại | Cách nhập |
| --- | --- |
| Văn bản một dòng | Ví dụ tên công ty. Tối đa 200 ký tự |
| Văn bản nhiều dòng | Tối đa 2.000 ký tự |
| URL | Bắt đầu bằng `https://`, `http://` hoặc `/` |
| Liên kết | Mỗi dòng một liên kết, dạng "tên \| URL". Tối đa 10 |

Để an toàn, URL bắt đầu bằng `javascript:` hoặc `//` (site khác) sẽ không được lưu.

## Ví dụ: theme Doanh nghiệp (Corporate)
Theme chính thức "Doanh nghiệp (Corporate)" cho phép đặt:
- **Tên công ty**: hiển thị ở chân trang. Để trống thì là tên site.
- **Liên kết ở chân trang**: ví dụ "Chính sách bảo mật \| https://example.com/privacy"

## Dành cho người tạo theme
Ghi các giá trị cài đặt được vào `settings` trong `theme.json` của theme.

~~~json
"settings": {
    "company_name": {"type": "text", "label": "Company name", "label_vi": "Tên công ty", "default": ""},
    "footer_links": {"type": "links", "label": "Footer links", "label_vi": "Liên kết ở chân trang"}
}
~~~

- `type` là một trong `text`, `textarea`, `url`, `links`. Có thể ghi tên theo ngôn ngữ như `label_vi`, và `help` để hiện mô tả.
- Theme con kế thừa cài đặt của theme cha; mục cùng tên trong theme con được ưu tiên.
- Trong view, `\Exceedone\Exment\Services\Site\Theme::values()` cho biết tên site, logo, năm và cài đặt của theme. Luôn ghi giá trị bằng `{{ }}` (được escape).
