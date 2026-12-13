# Thiết kế site (Giao diện và theme)
Tính năng này tách các màn hình cài đặt (màn hình quản trị) khỏi các màn hình dùng trong công việc hằng ngày (màn hình site), và cho phép thiết lập giao diện của màn hình site tại một chỗ là "Giao diện".  
Trang này dành cho quản trị viên hệ thống và nhà phát triển tạo theme.

※Tính năng này dùng được từ Exment v7.3.3 trở đi.  
※Hãy đặt "Thiết kế site (giai đoạn 1)" thành "Sử dụng" trong [Quản lý tính năng](/vi/feature). Ban đầu là "không sử dụng".

| Muốn làm gì | Xem ở đâu |
|---|---|
| Bật tính năng | [Bắt đầu sử dụng](/vi/site_theme?id=bắt-đầu-sử-dụng) |
| Hiểu cách menu bên trái được tách | [Menu bên trái](/vi/site_theme?id=menu-bên-trái) |
| Đổi theme của màn hình site | [Giao diện: Theme](/vi/site_theme?id=giao-diện-theme) |
| Đổi logo, skin hoặc thiết kế màn hình | [Giao diện: Thiết kế màn hình và màu](/vi/site_theme?id=giao-diện-thiết-kế-màn-hình-và-màu) |
| Dùng theme chính thức "Corporate" | [Theme chính thức Corporate](/vi/site_theme?id=theme-chính-thức-corporate) |
| Tạo theme cho công ty | [Tạo theme (dành cho nhà phát triển)](/vi/site_theme?id=tạo-theme-dành-cho-nhà-phát-triển) |

## Tổng quan
Các màn hình của Exment được chia thành hai nhóm.

| Nhóm | Các màn hình chính |
|---|---|
| Màn hình quản trị (cài đặt) | Bảng, cột, biểu mẫu, plugin, sao lưu, nhật ký, Quản lý tính năng, Studio, cài đặt hệ thống, người dùng, nhóm vai trò, menu, nhật ký thao tác, v.v. |
| Màn hình site (công việc hằng ngày) | Bảng điều khiển, dữ liệu, tìm kiếm, thông báo, trang plugin, chia sẻ tệp, thùng rác, view, tác vụ quy trình, cài đặt riêng của người dùng, khóa API, v.v. |

Màn hình đăng nhập, API và biểu mẫu công khai không thuộc nhóm nào.

Theme chỉ được áp dụng cho màn hình site (màn hình đăng nhập cũng nhận màu và stylesheet của theme). Màn hình quản trị luôn giữ giao diện chuẩn của Exment dù chọn theme nào, nên khi theme có vấn đề vẫn có thể quay lại từ màn hình quản trị.

## Bắt đầu sử dụng
1. Trong [Quản lý tính năng](/vi/feature), đặt "Thiết kế site (giai đoạn 1)" thành "Sử dụng".
2. Mục "Giao diện" được thêm vào cuối "Cài đặt quản trị" của menu bên trái (URL `/appearance`).

![Quản lý chức năng: "Thiết kế site (giai đoạn 1)"](img/site_theme/feature_site_design.png)

Chỉ bật tính năng thì giao diện chưa thay đổi. Thay đổi duy nhất là menu bên trái được tách làm hai (xem "Menu bên trái" bên dưới). Giao diện của màn hình site thay đổi khi chọn theme khác "Chuẩn".

> ※Ở site đã sắp xếp menu theo thứ tự chuẩn, "Cài đặt quản trị" có thể mang tên "Cài đặt: Hệ thống".

## Menu bên trái
Khi bật tính năng, menu bên trái được tách làm hai. Bản thân thiết lập menu không thay đổi.

![Menu bên trái của site](img/site_theme/menu_site.png)

![Menu bên trái của màn hình quản trị](img/site_theme/menu_admin.png)

- Màn hình quản trị chỉ hiển thị các mục cài đặt.
- Màn hình site chỉ hiển thị các mục dùng hằng ngày.
- Các mục được phân loại theo URL mà mục đó liên kết tới. Dữ liệu bảng, liên kết tới site khác và trang plugin hiển thị ở màn hình site.
- Thư mục được hiển thị khi có ít nhất một mục bên trong được hiển thị.
- Ở cuối menu bên trái có liên kết qua lại giữa hai nhóm.
  - Màn hình site: "Đến màn hình quản trị" (chỉ hiển thị cho người dùng xem được ít nhất một màn hình cài đặt)
  - Màn hình quản trị: "Quay lại site"

### Thư mục do bạn tạo
Nếu bạn đặt mục dùng hằng ngày và mục cài đặt chung trong một thư mục do bạn tạo, các mục cài đặt đó cũng hiển thị ở màn hình site cùng với thư mục. Vị trí bạn đã đặt được giữ nguyên.

Các thư mục Exment tạo sẵn ("Quản lý dữ liệu chủ", "Cài đặt quản trị", v.v.) vốn chứa lẫn cài đặt và bảng. Các mục trong những thư mục này, và các mục đã chuyển ra ngoài thư mục, được phân loại theo URL liên kết.

## Giao diện: Theme
Chọn theme của màn hình site tại "Cài đặt quản trị" → "Giao diện" → "Theme".

![Giao diện: Theme](img/site_theme/appearance_theme.png)

- Các theme có thể chọn được liệt kê. Dòng đầu tiên là "Chuẩn".
- Mỗi theme hiển thị tên, mô tả, theme cha và nguồn ("Đi kèm", "Thư mục của máy chủ" hoặc "Plugin").
- Nhấn [Dùng] để áp dụng theme. Theme đang áp dụng có nhãn "Đang dùng".
- "Chuẩn" là giao diện hiện tại của Exment. Không thêm view hay style nào.
- Theme có view không được phép thay thế sẽ hiển thị "Không dùng được: thay thế các template không được phép" kèm tên view, và không chọn được.
- Nếu theme đang dùng bị xóa, hệ thống dùng "Chuẩn".
- Nhấn [Tạo theme con] để tải theme con của theme đó dưới dạng tệp zip (xem [Theme con](/vi/site_theme?id=theme-con)).

### Nguồn của theme
Theme được đọc từ các nơi sau.

| Nguồn | Nội dung |
|---|---|
| Đi kèm | Theme đi kèm Exment (hiện chỉ có "Chuẩn") |
| Thư mục của máy chủ | Các thư mục chỉ định trong `site_theme_paths` của tệp cấu hình `config/exment.php` |
| Plugin | Plugin loại "Theme" đang được bật |

### Cố định theme bằng thiết lập máy chủ
Khi đặt `EXMENT_SITE_THEME` trong `.env`, theme có tên đó sẽ được dùng và được ưu tiên hơn màn hình. "Giao diện" hiển thị theme đó nhưng không thể đổi trên màn hình.

~~~
EXMENT_SITE_THEME=ExmentThemeCorporate
~~~

### Cảnh báo sau khi cập nhật Exment
Nếu bản cập nhật Exment đã thay đổi view gốc của Exment mà view thay thế của theme dựa vào, dòng "Bản cập nhật Exment đã thay đổi các mẫu gốc của giao diện này (hãy kiểm tra xem giao diện có cần thay đổi đó không)" sẽ hiển thị dưới mô tả của theme, kèm tên view.  
Theme vẫn dùng được. Nhà phát triển theme nên kiểm tra view đã thay đổi của Exment và áp dụng thay đổi vào theme nếu cần (xem `based_on` của `theme.json`).

## Giao diện: Thiết kế màn hình và màu
Khi bật tính năng, các thiết lập sau về giao diện của site được thay đổi tại "Thiết kế màn hình và màu" của "Giao diện", không phải trong [cài đặt hệ thống](/vi/system_setting).

![Giao diện: Thiết kế màn hình và màu](img/site_theme/appearance_design.png)

- Site logo (Logo của trang)
- Site logo (small) (Logo của trang - nhỏ)
- Site favicon (ico)
- Site skin (Giao diện màu của trang)
- Site menu layout (Bố cục menu của trang)
- Screen design (Thiết kế màn hình)

Giá trị là cùng một thiết lập với cài đặt hệ thống, và được giữ nguyên khi bật hoặc tắt tính năng.  
Trong khi tính năng đang bật, màn hình cài đặt hệ thống hiển thị "Logo, favicon, màu, bố cục và thiết kế màn hình được thay đổi ở "Giao diện".", và việc lưu cài đặt hệ thống không thay đổi các giá trị này.

Màu nền và hình nền của màn hình đăng nhập vẫn được thay đổi trong [cài đặt đăng nhập](/vi/login_setting). Mục "Màn hình đăng nhập" của "Giao diện" có liên kết tới cài đặt đăng nhập.

## Theme chính thức Corporate
Plugin theme do Exceedone cung cấp (tên plugin `ExmentThemeCorporate`). Tạo giao diện cho site công ty hoặc cổng thông tin nội bộ.

![Bảng điều khiển với Corporate](img/site_theme/corporate_dashboard.png)

![Màn hình đăng nhập với Corporate](img/site_theme/corporate_login.png)

![Bảng điều khiển với Corporate (điện thoại)](img/site_theme/corporate_dashboard_phone.png)

- Tông màu xanh đậm
- Menu bên trái màu xanh navy và header màu trắng
- Footer hiển thị tên site, năm và các liên kết
- Màn hình đăng nhập hai cột (hình bên trái, biểu mẫu bên phải; trên điện thoại, hình là một dải ở trên cùng)
- Ở chế độ tối, dùng màu của chế độ tối

### Cách sử dụng
1. Bật "Thiết kế site (giai đoạn 1)".
2. Tải plugin theme (tệp zip) lên ở màn hình [plugin](/vi/plugin).
3. Trong "Theme" của "Giao diện", nhấn [Dùng] ở "企業 (Corporate)".

Các liên kết của footer được thiết lập trong `settings.footer_links` của `theme.json` của theme. Từ v8.0.0, có thể đổi tên công ty và các liên kết của footer ngay trên màn hình, ở "Cài đặt của theme" trong "Giao diện" ([Cài đặt của theme](/vi/site_theme_settings)).

## Tạo theme (dành cho nhà phát triển)
Theme là plugin chỉ gồm các tệp, không cần lớp PHP. Đặt các tệp sau vào một thư mục.

~~~
my-theme/
  config.json      (khi tải lên dưới dạng plugin; plugin_type là theme)
  theme.json
  views/
  assets/
~~~

| Tệp | Nội dung |
|---|---|
| `config.json` | Thông tin plugin. Chỉ định `"plugin_type": "theme"` |
| `theme.json` | Thông tin theme (bảng dưới) |
| `views/` | View khung của màn hình. Chỉ thay thế được các view đã định |
| `assets/` | Stylesheet, hình ảnh và phông chữ |

### theme.json
| Mục | Nội dung |
|---|---|
| `name` | Tên theme (chữ, số, `_` và `-`, tối đa 64 ký tự). Dùng tên này cho `EXMENT_SITE_THEME` |
| `label` | Tên hiển thị trên màn hình |
| `description` | Mô tả |
| `parent` | Tên theme cha (với theme con) |
| `variables` | Biến CSS và giá trị |
| `css` | Các stylesheet cần tải: tệp `.css`, đường dẫn bên dưới `assets/` |
| `based_on` | sha256 của view Exment mà view thay thế dựa vào. Tự động điền khi tải theme con |
| `settings` | Thiết lập riêng của theme (ví dụ `footer_links` của "Corporate") |

~~~json
{
    "name": "my-theme",
    "label": "Theme của công ty",
    "description": "Đổi màu nhấn thành xanh lá",
    "parent": "standard",
    "variables": {
        "--exm-ui-accent": "#0f766e"
    },
    "css": ["style.css"]
}
~~~

### Các view có thể thay thế
Chỉ thay thế được các view khung của màn hình.

- `admin/index`
- `admin/partials/header`
- `admin/partials/sidebar`
- `admin/partials/menu`
- `admin/partials/footer`
- `exment/auth/layout`

Theme có view khác sẽ không được áp dụng và được ghi vào nhật ký.

### assets (stylesheet, hình ảnh, phông chữ)
- Các tệp trong `assets/` được cung cấp tại `(URL Exment)/theme-assets/(tên theme)/(đường dẫn)`. Vì màn hình đăng nhập dùng chúng, người chưa đăng nhập cũng lấy được.
- Chỉ cung cấp `.css`, hình ảnh (`.png` `.jpg` `.jpeg` `.gif` `.webp` `.svg`) và phông chữ (`.woff2` `.woff`). Không cung cấp JavaScript hay HTML.
- Chỉ cung cấp tệp của theme đang dùng (và các theme cha).
- Các stylesheet trong `css` của `theme.json` được tải sau style của thiết kế hiện đại và biến CSS của theme. Stylesheet của theme cha được tải trước.

### Theme con
Theme có tên theme cha trong `parent` là theme con.

- View của theme con được ưu tiên. View mà theme con không có sẽ lấy từ theme cha.
- Với biến CSS, giá trị của theme con ghi đè giá trị của theme cha.
- Theo dõi theme cha tối đa 3 cấp. Nếu các theme cha lặp vòng thì dừng ở đó.

[Tạo theme con] trong "Giao diện" tải khung của theme con dưới dạng tệp zip (không ghi tệp nào trên máy chủ). Tệp zip gồm `config.json`, `theme.json` (có `based_on`), `assets/style.css` và `README.md`. Sau khi sửa, hãy tải lên ở màn hình [plugin](/vi/plugin).

### Kiểm tra khi tải lên
Plugin theme được kiểm tra trước khi cài đặt. Nếu có vấn đề, plugin không được cài đặt và các vấn đề được hiển thị.

- Có `theme.json` và đọc được dưới dạng JSON
- `name` và `parent` đúng định dạng tên
- Không có view không được phép thay thế
- `css` là danh sách tệp `.css` trong `assets/`
- `variables` không có biến hoặc giá trị không dùng được

![Hiển thị khi tải lên theme có vấn đề](img/site_theme/upload_check.png)

### Biến CSS
Thiết kế hiện đại giữ màu, phông chữ, khoảng cách và độ bo góc trong các biến CSS. Theme thay đổi giá trị của chúng.

- Chỉ đặt được `--exm-ui-*` và `--exm-grid-*`. Tên khác không được dùng.
- Các giá trị sau không được dùng:
  - giá trị có `;` `{` `}` `<` `>` `\`
  - giá trị có chú thích (`/*`)
  - giá trị có `url(` hoặc `expression(`
  - giá trị dài hơn 200 ký tự
- Ở chế độ tối, dùng giá trị của chế độ tối (kể cả khi chế độ tối theo thiết lập của hệ điều hành).
- Thiết kế cổ điển không có biến CSS nên không bị thay đổi.

### based_on (theo các bản cập nhật Exment)
Trong `based_on`, với mỗi view thay thế, đặt sha256 của view Exment mà nó dựa vào (một hoặc nhiều).  
Khi bản cập nhật Exment thay đổi view đó, "Giao diện" hiển thị cảnh báo. Sau khi áp dụng thay đổi vào theme, đặt sha256 mới vào `based_on`. View không có `based_on` thì không được so sánh.

### Phạm vi áp dụng theme
Theme chỉ được áp dụng cho màn hình site và màn hình đăng nhập. Không áp dụng cho màn hình quản trị, API, v.v. Khi "Thiết kế site (giai đoạn 1)" là "không sử dụng", theme không được áp dụng ở đâu cả.

## Lưu ý
- Chỉ quản trị viên hệ thống dùng được "Giao diện".
- Màn hình quản trị luôn giữ giao diện chuẩn của Exment dù chọn theme nào.

## Mục liên quan
- [Quản lý tính năng](/vi/feature)
- [Thiết lập hệ thống](/vi/system_setting)
- [Menu](/vi/menu)
- [Plugin](/vi/plugin)
- [Danh sách giá trị thiết lập](/vi/config)
