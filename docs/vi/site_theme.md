# Thiết kế trang (giai đoạn 1)
Tách các màn hình cài đặt (màn hình quản trị) và các màn hình dùng hằng ngày (màn hình của trang). Sau đó, "Giao diện" thay đổi vẻ ngoài của các màn hình của trang ở một chỗ, giống "Giao diện" (Appearance) của WordPress.  
Đây là trang dành cho quản trị viên hệ thống.

※Tính năng này dùng được từ Exment v7.3.3 trở đi.  
※Hãy đặt "Thiết kế trang (giai đoạn 1)" thành sử dụng ở "Quản lý tính năng". Lúc đầu là không sử dụng.

## Đây là tính năng gì
Các màn hình của Exment được chia làm 2 loại.

| Loại | Ví dụ màn hình |
|---|---|
| Màn hình quản trị (cài đặt) | Bảng, cột, biểu mẫu, plugin, sao lưu, log, quản lý tính năng, Studio, thiết lập hệ thống, người dùng, vai trò, menu, log thao tác, v.v. |
| Màn hình của trang (hằng ngày) | Dashboard, dữ liệu, tìm kiếm, thông báo, trang của plugin, chia sẻ tệp, thùng rác, view, tác vụ workflow, thiết lập cá nhân, API key, v.v. |

Đăng nhập, API và biểu mẫu công khai không thuộc loại nào.

Theme chỉ thay đổi các màn hình của trang. Màn hình quản trị luôn giữ vẻ ngoài của Exment.

## Bắt đầu sử dụng
1. Ở [Quản lý tính năng](/vi/feature), đặt "Thiết kế trang (giai đoạn 1)" thành sử dụng.
2. Menu "Giao diện" xuất hiện ở cuối "Cài đặt quản trị".

Chỉ bật lên thì vẻ ngoài không thay đổi. Điều duy nhất thay đổi là menu bên trái được chia làm 2 (xem "Menu bên trái" bên dưới). Khi chọn theme khác "Tiêu chuẩn", vẻ ngoài của màn hình của trang mới thay đổi.

## Menu bên trái
Khi bật, menu bên trái được chia làm 2. Bản thân thiết lập menu không thay đổi.

- Màn hình quản trị chỉ hiện các mục cài đặt.
- Màn hình của trang chỉ hiện các mục dùng hằng ngày.
- Mỗi mục được chia theo liên kết (URL) của nó. Dữ liệu của bảng, liên kết đến trang khác và trang của plugin nằm ở màn hình của trang.
- Thư mục được hiện khi có ít nhất 1 mục bên trong được hiện.
- Ở cuối menu bên trái có liên kết để đi qua lại:
  - Ở màn hình của trang: "Đến màn hình quản trị" (chỉ với người xem được ít nhất 1 cài đặt)
  - Ở màn hình quản trị: "Quay lại trang"

### Thư mục bạn tự tạo
Khi bạn đặt mục dùng hằng ngày và mục cài đặt cùng nhau trong thư mục bạn tự tạo, các mục cài đặt đó cũng hiện cùng thư mục ở màn hình của trang. Chỗ bạn đã đặt được giữ nguyên.

Các thư mục Exment tạo sẵn ("Master", "Cài đặt quản trị", v.v.) vốn đã trộn cài đặt và bảng. Các mục trong đó được chia theo liên kết. Mục được đưa ra ngoài thư mục cũng được chia theo liên kết.

## Giao diện → Theme
Ở "Cài đặt quản trị" → "Giao diện" (URL là `/appearance`), chọn theme của màn hình của trang.

- Các theme chọn được hiện thành danh sách. "Tiêu chuẩn" ở đầu.
- Mỗi theme hiện tên, mô tả, theme cha và nơi lấy theme.
- Nhấn [Sử dụng] để dùng theme đó.
- "Tiêu chuẩn" là vẻ ngoài hiện tại của Exment. Không thêm gì.
- Theme có tệp không được phép sẽ hiện tên các tệp đó và không chọn được.
- Khi theme đã chọn không còn, "Tiêu chuẩn" được dùng.

"Thiết kế màn hình" và "Màu" hiện tại cũng hiện ở Giao diện. Thay đổi chúng vẫn ở [Thiết lập hệ thống](/vi/system_setting) như trước.

### Nơi lấy theme
| Nơi | Nội dung |
|---|---|
| Có sẵn | Theme có trong Exment (hiện chỉ có "Tiêu chuẩn") |
| Thư mục trên máy chủ | Các thư mục ghi trong thiết lập `exment.site_theme_paths` |
| Plugin | Plugin đang bật có loại "Theme" |

### Máy chủ quyết định
Khi ghi `EXMENT_SITE_THEME` trong `.env` của máy chủ, theme có tên đó được dùng và được ưu tiên. Giao diện hiện theme đó nhưng không thay đổi được từ màn hình.

~~~
EXMENT_SITE_THEME=my-theme
~~~

## Tạo theme (dành cho nhà phát triển)
Theme chỉ gồm các tệp, không cần lớp PHP. Đặt những thứ sau vào 1 thư mục:

~~~
my-theme/
  theme.json
  views/
  assets/
~~~

| Tệp | Nội dung |
|---|---|
| `theme.json` | Thông tin của theme (bảng bên dưới) |
| `views/` | View của khung trang. Chỉ thay được các view bên dưới |
| `assets/` | Hình ảnh, CSS, v.v. |

### theme.json
| Khóa | Nội dung |
|---|---|
| `name` | Tên theme (chữ và số). Đây cũng là tên ghi cho `EXMENT_SITE_THEME` |
| `label` | Tên hiện trên màn hình |
| `description` | Mô tả |
| `parent` | Tên theme cha (với theme con) |
| `variables` | Các biến CSS và giá trị |

~~~json
{
    "name": "my-theme",
    "label": "My theme",
    "description": "Đổi màu nhấn sang xanh lá",
    "parent": "standard",
    "variables": {
        "--exm-ui-accent": "#0f766e"
    }
}
~~~

### View có thể thay
Chỉ các view của khung trang:

- `admin/index`
- `admin/partials/header`
- `admin/partials/sidebar`
- `admin/partials/menu`
- `admin/partials/footer`
- `exment/auth/layout`

Theme có view khác sẽ không được dùng, và điều này được ghi vào log.

### Theme con
Ghi tên theme cha vào `parent` để tạo theme con.

- View của theme con được dùng trước. Cái theme con không có thì lấy từ theme cha.
- Với biến CSS, giá trị của theme con được ưu tiên hơn của theme cha.
- Theo tối đa 3 cấp cha. Khi các theme cha vòng lặp nhau thì dừng ở đó.

### Biến CSS
Thiết kế hiện đại (modern) giữ màu, chữ, khoảng cách và bo góc trong các biến CSS. Theme đặt giá trị mới cho chúng.

- Chỉ ghi được `--exm-ui-*` và `--exm-grid-*`. Tên khác không được dùng.
- Các giá trị sau không được dùng:
  - giá trị có `;` `{` `}` `<` `>` `\`
  - giá trị có chú thích (`/*`)
  - giá trị có `url(` hoặc `expression(`
  - giá trị dài hơn 200 ký tự
- Chế độ tối giữ giá trị riêng của nó.
- Thiết kế cổ điển (classic) không có biến CSS nên không thay đổi.

### Nơi theme được dùng
Chỉ ở màn hình của trang. Không bao giờ ở màn hình quản trị, API hay đăng nhập. Khi tắt tính năng thì không ở đâu cả.

## Lưu ý
- Chỉ quản trị viên hệ thống mở được Giao diện.
- Dù chọn theme nào, màn hình quản trị luôn giữ vẻ ngoài của Exment. Khi có vấn đề, bạn có thể quay lại từ màn hình cài đặt.

## Mục liên quan
- [Quản lý tính năng](/vi/feature)
- [Thiết lập hệ thống](/vi/system_setting)
- [Menu](/vi/menu)
- [Plugin](/vi/plugin)
