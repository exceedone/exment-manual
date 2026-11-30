# Bố cục chứng từ
Tạo báo giá, hóa đơn, phiếu giao hàng, biên lai và các chứng từ khác thành tệp PDF từ dữ liệu. Không cần mẫu Excel hay PDF, không cần dịch vụ bên ngoài. Bố cục được đặt trên màn hình.  
Bố cục chỉ là dữ liệu: một tập "khối" cố định và các cột mà khối hiển thị. Không có mã nào (PHP, HTML, công thức) được chạy.  
Trang này dành cho quản trị viên hệ thống tạo bố cục, và cho người in chứng từ từ trang dữ liệu.

※ Tính năng này dùng được từ Exment v7.3.0 trở lên.  
※ Ban đầu tính năng này tắt. Quản trị viên hệ thống bật "Bố cục chứng từ" trong "[Quản lý tính năng](/vi/feature)". Khi tắt, không thể lưu hay thay đổi bố cục và đơn vị phát hành (dữ liệu đã lưu vẫn được giữ), và nút "Chứng từ" không hiện trên trang dữ liệu.

Tên, địa chỉ, số đăng ký, tài khoản ngân hàng, logo và con dấu của công ty in trên chứng từ được đặt ở "[Đơn vị phát hành](/vi/document_issuer)". Hãy đăng ký đơn vị phát hành trước.

## Cách hoạt động
| Mục | Nội dung |
|---|---|
| Bố cục | Tạo cho một bảng (một bảng có thể có nhiều bố cục). Không thể đổi bảng về sau |
| Bản nháp và đang dùng | Bố cục luôn được lưu dưới dạng "Bản nháp". Khi quản trị viên hệ thống nhấn "Kích hoạt", nút "Chứng từ" hiện trên trang dữ liệu của bảng |
| Xem trước | Mở PDF để xem. Không lưu lại gì |
| Phát hành | Tạo PDF và lưu làm tệp đính kèm của dữ liệu. Mỗi lần phát hành thêm một tệp đính kèm mới (các tệp trước vẫn giữ) |
| Đơn vị phát hành | Khối "issuer" của chứng từ hiển thị [đơn vị phát hành](/vi/document_issuer) |

- PDF đã phát hành được ghi lại cùng giá trị SHA-256 (hash) của nội dung, để sau này kiểm tra tệp còn đúng như lúc phát hành không.
- Khi xóa bố cục, các chứng từ đã phát hành (tệp đính kèm) vẫn được giữ.

## Bật tính năng
1. Đăng nhập bằng quản trị viên hệ thống.
2. Mở "[Quản lý tính năng](/vi/feature)".
3. Bật "Bố cục chứng từ" và lưu.

Khi tắt, trang bố cục và trang đơn vị phát hành trả về 404.

## Mở trang bố cục
Chỉ quản trị viên hệ thống mới mở được trang bố cục.

1. Đăng nhập bằng quản trị viên hệ thống.
2. Mở trang "Cài đặt hệ thống" và nhấn nút [Cài đặt hệ thống] ở góc trên bên phải.
3. Trong danh sách, nhấn "Bố cục chứng từ" (URL là `/admin/document_layout`).

Lưu ý: từ Exment v7.3.1, khi bật hiển thị "Menu" trong Quản lý tính năng, menu "Cài đặt: Hệ thống" có các dòng "Bố cục chứng từ" và "Bên phát hành chứng từ".

![Menu "Cài đặt: Hệ thống"](../ja/img/document_layout/d09_731_menu_system.png)

![Danh sách Cài đặt hệ thống](../img/document_layout/vi_d01_system_tiles.png)

Danh sách có các cột sau.

| Cột | Nội dung |
|---|---|
| Tên | Tên bố cục. Nhấn để mở trang sửa |
| Bảng | Bảng của bố cục |
| Trạng thái | "Đang dùng" hoặc "Bản nháp" |
| Ngày cập nhật | Lần lưu cuối |
| (nút) | [Kích hoạt] hoặc [Về bản nháp] |

![Danh sách bố cục chứng từ](../img/document_layout/vi_d02_layout_list.png)

## Tạo bố cục mới
Bố cục được tạo từ mẫu có sẵn (preset) của một loại chứng từ. Bạn chỉ cần chọn cột của bảng cho từng phần.

1. Trong danh sách, nhấn [Bố cục mới].
2. Chọn "Bảng" và nhấn [Tiếp].
3. Chọn "Loại chứng từ": Báo giá, Xác nhận đơn hàng, Phiếu giao hàng, Hóa đơn hoặc Biên lai.
4. Chọn cột của bảng cho từng phần của chứng từ. Phần để trống sẽ không được in.
5. Đánh dấu "Con dấu" để thêm khối in con dấu của đơn vị phát hành (mặc định đã đánh dấu).
6. Nhấn [Tạo bản nháp].
7. Trang sửa mở ra. Kiểm tra nội dung, xem trước rồi kích hoạt.

Các phần có thể chọn:

| Phần | Có thể chọn |
|---|---|
| Số, Ngày, Hạn thanh toán, Có hiệu lực đến, Ngày giao hàng, Tiêu đề, Người nhận (khách hàng), Ghi chú, Số tiền đã nhận, Nội dung | Cột của bảng. Với cột "Lựa chọn (từ bảng khác)", có thể chọn cả cột của bảng được tham chiếu (ví dụ: Khách hàng › Tên công ty) |
| Bảng chi tiết | Bảng con (một-nhiều) của bảng này |
| Chi tiết: mặt hàng, số lượng, đơn vị, đơn giá, thành tiền, thuế suất | Cột của bảng con đã chọn ở "Bảng chi tiết" |

- Nếu không chọn bảng chi tiết, bảng chi tiết và bảng thuế theo thuế suất sẽ không có.
- Thông tin đơn vị phát hành hiển thị theo loại chứng từ: số đăng ký trên phiếu giao hàng, hóa đơn và biên lai; tài khoản ngân hàng chỉ trên hóa đơn.
- Trên hóa đơn và biên lai, con dấu được đóng đè lên tên đơn vị phát hành (các loại khác: ở bên phải, dưới đơn vị phát hành).

![Bố cục mới (chọn bảng)](../img/document_layout/vi_d03_layout_new.png)

![Loại chứng từ và cột cho từng phần](../img/document_layout/vi_d03b_layout_new_step2.png)

### Tạo cùng lúc chứng từ của gói bán hàng
Khi site có các bảng của "Bán hàng (CRM / SFA)" (báo giá, đơn hàng, phiếu giao hàng, hóa đơn, biên lai) và có bảng chưa có bố cục, danh sách hiện nút [Tạo chứng từ của gói bán hàng].  
Nút này tạo bố cục nháp, chỉ cho các bảng chưa có bố cục, với các cột đã được chọn sẵn. Hãy kiểm tra rồi kích hoạt.

Xem thêm "[Bán hàng (CRM / SFA)](/vi/feature_sales)".

## Sửa bố cục
Nhấn tên bố cục trong danh sách để mở trang sửa. Bảng và trạng thái hiện ở phía trên.

| Mục | Nội dung |
|---|---|
| Tên | Tên bố cục (bắt buộc, tối đa 100 ký tự) |
| Tên nút | Tên hiện trong nút "Chứng từ" của trang dữ liệu (tối đa 100 ký tự). Để trống: dùng tên bố cục |
| Bố cục (JSON) | Các khối và các cột chúng dùng, viết bằng JSON. Xem "Cách viết bố cục" bên dưới |

- [Lưu bản nháp] kiểm tra bố cục trước khi lưu. Lỗi hiện kèm số dòng.
- Khi lưu, bố cục đang dùng trở về bản nháp, và nút trên trang dữ liệu biến mất. Hãy nhấn [Kích hoạt] lại.
- [Xóa] xóa bố cục. Các chứng từ đã phát hành (tệp đính kèm) vẫn được giữ.

![Sửa bố cục](../img/document_layout/vi_d04_layout_edit.png)

![Lỗi hiện kèm số dòng](../img/document_layout/vi_d04b_layout_edit_error.png)

### Xem trước
Ở cuối trang sửa, nhập ID của một dữ liệu của bảng vào "ID dữ liệu để xem trước" và nhấn [Xem trước]. PDF mở trong tab mới.  
Bản nháp cũng xem trước được (chỉ người có quyền "Quản lý bảng" trên bảng đó).

### Kích hoạt / về bản nháp
- [Kích hoạt] kiểm tra bố cục lần nữa rồi kích hoạt. Nút "Chứng từ" hiện trên trang dữ liệu của bảng.
- Nếu bố cục không còn phù hợp với bảng (ví dụ một cột đã bị xóa sau khi lưu), sẽ hiện "Không thể kích hoạt." và bố cục vẫn là bản nháp.
- [Về bản nháp] làm nút trên trang dữ liệu biến mất.

## In chứng từ (trang dữ liệu)
Với bảng có bố cục đang dùng, nút "Chứng từ" hiện ở góc trên bên phải của trang dữ liệu.

1. Mở trang dữ liệu.
2. Nhấn [Chứng từ]. Tên nút của từng bố cục đang dùng hiện ra.
3. Nhấn một trong hai:
   - [Xem trước]: PDF mở trong tab mới. Không lưu lại.
   - [Phát hành và lưu làm tệp đính kèm]: nhấn OK ở hộp xác nhận; PDF được tạo và lưu làm tệp đính kèm của dữ liệu.

- [Xem trước] dùng được cho bất kỳ ai xem được dữ liệu.
- [Phát hành và lưu làm tệp đính kèm] chỉ hiện với người sửa được dữ liệu.
- Dữ liệu đã xóa (trong thùng rác) không có nút.
- Tên tệp PDF theo `file_name` của bố cục. Nếu không có, tên là `document.pdf`.

![Nút [Chứng từ] của trang dữ liệu](../img/document_layout/vi_d05_documents.png)

<!-- Ảnh màn hình: ví dụ PDF đã phát hành (báo giá có đơn vị phát hành, logo, con dấu, chi tiết và bảng thuế theo thuế suất) -->

Để gửi chứng từ qua email, xem "[Gửi chứng từ qua email](/vi/sales_documents_send)".

## Cách viết bố cục
Bố cục là một đối tượng JSON. Bố cục tạo từ mẫu có sẵn đã có đủ nội dung; chỉ sửa phần cần thiết.

### Các khóa cấp trên
| Khóa | Nội dung | Mặc định |
|---|---|---|
| `schema` | Luôn là `1` (bắt buộc) | - |
| `table` | Tên bảng (bắt buộc). Không thể đổi về sau | - |
| `paper` | Giấy: `size` (`A4`, `A5`, `B5`, `LETTER`), `orientation` (`P` dọc, `L` ngang), `margin_mm` (lề, 0 đến 50 mm) | A4, dọc, 15 mm |
| `font` | `embedded` hoặc `cid0jp`. Xem "Phông chữ" bên dưới | `embedded` |
| `issuer` | Mã của đơn vị phát hành sẽ dùng | Đơn vị phát hành mặc định |
| `file_name` | Tên tệp PDF (tối đa 200 ký tự). Có thể chèn giá trị bằng `{@value.cột}`... | `document` |
| `blocks` | Danh sách khối (bắt buộc, 1 đến 100) | - |

Ví dụ: `"file_name": "BaoGia_{@value.quote_no}"`. Tên tệp không được có `\ / : * ? " < > |`.

### Tham chiếu giá trị
Giá trị của các khối được viết bằng các "tham chiếu" sau. Không viết được gì khác.

| Tham chiếu | Nội dung |
|---|---|
| `@value.cột` | Một cột của dữ liệu |
| `@value.cột.cột` | Một cột của dữ liệu mà cột "Lựa chọn (từ bảng khác)" trỏ tới (ví dụ `@value.customer.customer_name`) |
| `@loop.bảng_con` | Các dữ liệu của bảng con (một-nhiều). Dùng cho `source` của bảng chi tiết và bảng thuế theo thuế suất |
| `@row.cột` | Một cột của một dòng chi tiết (chỉ trong bảng chi tiết) |
| `@row.no` | Số thứ tự dòng (từ 1) |
| `@tax.subtotal`, `@tax.tax`, `@tax.total_with_tax` | Tạm tính, thuế và tổng (gồm thuế) từ bảng thuế theo thuế suất. Cần khối `tax_summary` |
| `@issuer.trường` | Một trường của đơn vị phát hành (`name`, `postal_code`, `address`, `tel`, `fax`, `email`, `registration_number`, `bank_account`, `logo`) |
| `@system.date`, `@system.datetime` | Ngày / ngày giờ tạo PDF |

### Các khối
Mọi khối đều có thể có `type` (bắt buộc) và `visible` (`false`: không in).

| Khối (`type`) | In ra | Khóa chính |
|---|---|---|
| `title` | Tiêu đề (ví dụ: Báo giá) | `text` (bắt buộc, tối đa 200 ký tự), `align`, `size` (mặc định: giữa, `normal`) |
| `text` | Văn bản cố định | `text` (bắt buộc, tối đa 2000 ký tự), `align`, `size` |
| `issuer` | Đơn vị phát hành | `issuer` (mã), `show` (các trường hiển thị, tối đa 10), `align`. Không có `show`: tên, mã bưu điện, địa chỉ, điện thoại, số đăng ký |
| `seal` | Con dấu của đơn vị phát hành | `issuer`, `width_mm` (5 đến 50, mặc định 20), `align` (mặc định phải), `overlap` (`true`: đè lên chữ), `offset_x_mm`, `offset_y_mm` (0 đến 100), `opacity` (20 đến 100, mặc định 85) |
| `addressee` | Người nhận | `name` (bắt buộc, `@value…`), `suffix` (tối đa 10 ký tự), `lines` (các dòng bên dưới, tối đa 6) |
| `fields` | Các mục "Nhãn: giá trị" | `items` (bắt buộc, 1 đến 30, mỗi mục có `label`, `value`, `format`), `border` (`true`: bảng có kẻ) |
| `items` | Bảng chi tiết | `source` (bắt buộc, `@loop…`), `columns` (bắt buộc, 1 đến 12, mỗi cột có `label`, `value` (`@row…`), `format`, `align`, `width`), `sort` (cột sắp xếp), `max_rows` (1 đến 2000, mặc định 500) |
| `tax_summary` | Bảng thuế theo thuế suất (tổng theo thuế suất của hóa đơn hợp lệ) | `source`, `amount`, `rate` (bắt buộc), `price_mode` (`exclusive` chưa thuế / `inclusive` gồm thuế, mặc định chưa thuế), `rounding` (`floor`, `round`, `ceil`, mặc định `floor`) |
| `total` | Số tiền in lớn (ví dụ: Tổng báo giá) | `label`, `value` (bắt buộc), `format` |
| `note` | Ghi chú | `label`, `value`, `text` (cần `value` hoặc `text`) |
| `spacer` | Khoảng trống | `height_mm` (bắt buộc, 1 đến 100) |
| `two_columns` | Chia hai cột trái và phải | `left`, `right` (bắt buộc, mỗi bên tối đa 20). Không đặt `two_columns` trong `two_columns` |

- `align`: `left`, `center`, `right`. `size`: `small`, `normal`, `large`.
- Mỗi bố cục chỉ có một `tax_summary`. Dòng có thuế suất giảm (8%) có dấu "※", và một ghi chú hiện dưới bảng.
- `width` của cột trong `items` là tỷ lệ độ rộng. Các cột không có `width` chia đều phần còn lại.

### Định dạng (`format`)
| `format` | Hiển thị (ví dụ) |
|---|---|
| `text` | Giữ nguyên |
| `number` | Có dấu phẩy (1,234.5) |
| `yen` | Yên (¥1,234), làm tròn |
| `date` | 2026/12/01 |
| `date_ja` | 2026年12月1日 |
| `percent` | 10% |
| `tax_mark` | Thuế suất, có ※ với thuế suất giảm (8%※) |

### Ví dụ
Ví dụ báo giá (tên bảng và tên cột chỉ là ví dụ).

```json
{
  "schema": 1,
  "table": "sales_quote",
  "paper": { "size": "A4", "orientation": "P", "margin_mm": 15 },
  "file_name": "BaoGia_{@value.quote_no}",
  "blocks": [
    { "type": "issuer", "show": ["logo"], "align": "right" },
    { "type": "title", "text": "Báo giá", "size": "large" },
    { "type": "two_columns",
      "left": [
        { "type": "addressee", "name": "@value.customer.customer_name" },
        { "type": "fields", "items": [
          { "label": "Số báo giá", "value": "@value.quote_no" },
          { "label": "Ngày báo giá", "value": "@value.quote_date", "format": "date" }
        ] }
      ],
      "right": [
        { "type": "issuer", "show": ["name", "postal_code", "address", "tel", "email"] },
        { "type": "seal", "width_mm": 18, "align": "right" }
      ] },
    { "type": "total", "label": "Tổng báo giá (gồm thuế)", "value": "@tax.total_with_tax", "format": "yen" },
    { "type": "items", "source": "@loop.sales_quote_detail", "columns": [
      { "label": "No.", "value": "@row.no", "width": 6, "align": "center" },
      { "label": "Mặt hàng", "value": "@row.item_name", "width": 44 },
      { "label": "Số lượng", "value": "@row.quantity", "format": "number", "align": "right" },
      { "label": "Đơn giá", "value": "@row.unit_price", "format": "yen", "align": "right" },
      { "label": "Thành tiền", "value": "@row.amount", "format": "yen", "align": "right" },
      { "label": "Thuế suất", "value": "@row.tax_rate", "format": "tax_mark", "align": "center" }
    ] },
    { "type": "tax_summary", "source": "@loop.sales_quote_detail", "amount": "@row.amount", "rate": "@row.tax_rate" },
    { "type": "note", "label": "Ghi chú", "value": "@value.note" }
  ]
}
```

## Phông chữ
`font` quyết định chữ trong PDF.

| `font` | Nội dung |
|---|---|
| `embedded` (mặc định) | Nhúng vào PDF chỉ các chữ đã dùng, từ phông TrueType trên máy chủ. PDF hiển thị giống nhau trên mọi máy |
| `cid0jp` | Không nhúng phông. Tệp nhỏ hơn, nhưng hình dạng chữ phụ thuộc vào phần mềm xem PDF |

Để dùng `embedded`, quản trị viên máy chủ ghi vị trí tệp phông (TrueType) vào `.env`.

```
EXMENT_DOCUMENT_FONT_FILE=/path/to/font.ttf
```

- Hãy dùng phông tiếng Nhật có giấy phép cho phép nhúng vào PDF (IPAex Gothic, Noto Sans JP...).
- Phông được chuyển đổi trong lần dùng đầu tiên và lưu ở `storage/app/document_fonts`. Hãy cho phép ghi vào thư mục này.
- Khi không có hoặc không đọc được tệp phông, PDF được tạo bằng `cid0jp` kể cả khi chọn `embedded` (không báo lỗi).

Khuyến nghị dùng **IPAex Gothic** (`ipaexg.ttf`). Giấy phép IPA Font cho phép nhúng phông này vào PDF.

1. Đặt tệp TrueType của IPAex Gothic (`ipaexg.ttf`) lên máy chủ (ví dụ `storage/app/fonts/ipaexg.ttf`). Máy chủ web chỉ cần đọc được.
2. Ghi vị trí đó vào `.env`:

```
EXMENT_DOCUMENT_FONT_FILE=/var/www/exment/storage/app/fonts/ipaexg.ttf
```

- Nếu không đặt, PDF được tạo bằng `cid0jp`: trên máy tính không có phông tiếng Nhật, chữ tiếng Nhật có thể không hiện.
- Với Exment SaaS, nhà cung cấp sẽ đặt.
- **Chứng từ tiếng Việt và các ngôn ngữ khác**: phông tiếng Nhật không có các chữ tiếng Việt có dấu. Từ Exment v7.3.1, có thể đặt phông cho từng ngôn ngữ. Phông được dùng là phông của ngôn ngữ chứng từ (ngôn ngữ của bố cục, nếu không có thì của trang), không phải của người xem. Với tiếng Việt, ghi phông có các chữ có dấu (như Noto Sans) vào `EXMENT_DOCUMENT_FONT_FILE_VI`. Với chứng từ có cả tiếng Việt và tiếng Nhật, hãy dùng phông có cả hai loại chữ (ngôn ngữ khác: `EXMENT_DOCUMENT_FONT_FILE_EN`, `_ZH_CN`...; ngôn ngữ không có phông riêng dùng `EXMENT_DOCUMENT_FONT_FILE`). Chữ mà phông không có sẽ được ghi cảnh báo vào log.
- Ở v7.3.0, PDF của chứng từ tiếng Việt có thể bị thiếu một số chữ.

## Số và số tiền (gói bán hàng)
Khi "Bố cục chứng từ" đang bật, các bảng của gói bán hàng (báo giá, đơn hàng, phiếu giao hàng, hóa đơn, biên lai) nhận các giá trị sau khi lưu:

- Số đang trống được gán số (mặc định: báo giá `Q-{YYYY}{MM}-{SEQ:4}`, đơn hàng `SO-…`, phiếu giao hàng `D-…`, hóa đơn `INV-…`, biên lai `R-…`; ví dụ Q-202612-0001). Có thể đổi định dạng trong cài đặt máy chủ (`document_layout.number_formats` trong `config/exment.php`).
- Hạn thanh toán trống của hóa đơn được đặt theo điều kiện thanh toán (của khách hàng, nếu không có thì theo "Điều kiện thanh toán" của [đơn vị phát hành](/vi/document_issuer)).
- Thành tiền của một dòng là số lượng × đơn giá. Tạm tính, thuế và tổng được tính từ các dòng.
- Số hoặc hạn thanh toán do người hoặc plugin nhập không bao giờ bị đổi.

Để đổi dạng số, quản trị viên máy chủ sửa `config/exment.php` (không đổi được bằng `.env`). Nếu trang chưa có `config/exment.php`, hãy sao chép `vendor/exceedone/exment/config/exment.php` thành `config/exment.php` trước, rồi sửa `document_layout.number_formats`. Nếu đang dùng bộ nhớ đệm cấu hình, chạy `php artisan config:cache` sau đó.

## Giới hạn
| Mục | Giới hạn |
|---|---|
| Kích thước bố cục (JSON) | 65,536 byte |
| Độ sâu JSON | 12 cấp |
| Số khối | Tổng 200 (100 ở cấp trên, 20 ở mỗi bên của `two_columns`) |
| Dòng chi tiết | Mặc định 500, tối đa 2,000 với `max_rows` |
| Số trang PDF | 100 |
| Ảnh logo và con dấu | PNG hoặc JPEG, tối đa 2 MB |
| Tên, tên nút | 100 ký tự |

## Quyền
| Việc | Ai |
|---|---|
| Mở trang bố cục và trang đơn vị phát hành; tạo, sửa, kích hoạt | Quản trị viên hệ thống |
| Xem trước bố cục nháp | Người có quyền "Quản lý bảng" trên bảng đó |
| Xem trước với bố cục đang dùng | Người xem được dữ liệu |
| Phát hành và lưu làm tệp đính kèm | Người sửa được dữ liệu |
| Tạo chứng từ có con dấu | Quản trị viên hệ thống, và người thuộc "Nhóm vai trò được dùng con dấu" của đơn vị phát hành |

- Chứng từ chỉ hiển thị các giá trị mà người in xem được.
- Khi người không được dùng con dấu in chứng từ từ bố cục có khối con dấu, sẽ hiện "Bạn không có quyền dùng con dấu của đơn vị phát hành "…"." và không tạo được.

## Sự cố thường gặp
| Sự cố | Cần kiểm tra |
|---|---|
| Trang bố cục trả về 404 | "Bố cục chứng từ" đã bật chưa ([Quản lý tính năng](/vi/feature)) |
| Trang bố cục trả về 403 | Có đăng nhập bằng quản trị viên hệ thống không |
| Không có nút "Chứng từ" trên trang dữ liệu | Bố cục có "Đang dùng" không? Lưu sẽ đưa về bản nháp. Dữ liệu có bị xóa (trong thùng rác) không? |
| Không có [Phát hành và lưu làm tệp đính kèm] | Bạn có sửa được dữ liệu không |
| "Bố cục này là bản nháp. Hãy kích hoạt trước." | Kích hoạt bố cục |
| "Chưa có đơn vị phát hành. Hãy đăng ký một đơn vị." | Đăng ký [đơn vị phát hành](/vi/document_issuer) |
| "Bạn không có quyền dùng con dấu của đơn vị phát hành "…"." | Bạn có thuộc "Nhóm vai trò được dùng con dấu" không? Hoặc bỏ khối con dấu khỏi bố cục |
| "Bố cục không còn phù hợp với bảng: …" | Có xóa hay đổi cột, bảng sau khi lưu không? Sửa và lưu bố cục, rồi kích hoạt lại |
| "Quá nhiều dòng chi tiết (tối đa …)." | Tăng `max_rows` của bảng chi tiết (tối đa 2,000) |
| "Quá nhiều trang (tối đa 100)." | Chia các dòng để PDF không quá 100 trang |
| "Không thể đổi bảng của bố cục. Hãy tạo bố cục mới." | Không đổi được `table`. Hãy tạo bố cục mới |
| "@tax cần một khối thuế theo thuế suất (tax_summary)." | Thêm khối `tax_summary` |
| Chữ tiếng Nhật thành ô vuông hoặc khác hình | Với `font` là `embedded`: vị trí tệp phông (`EXMENT_DOCUMENT_FONT_FILE`), và `storage/app/document_fonts` có ghi được không |
| Không có logo hoặc con dấu | Ảnh có phải PNG hoặc JPEG, tối đa 2 MB? Khối `issuer` có `logo` trong `show` không? |
| Các mục của đơn vị phát hành bị trống | Xem "Những gì mỗi chứng từ còn thiếu" ở trang [đơn vị phát hành](/vi/document_issuer) |

## Mục liên quan
- [Đơn vị phát hành](/vi/document_issuer)
- [Quản lý tính năng](/vi/feature)
- [Bán hàng (CRM / SFA)](/vi/feature_sales)
- [Sao chép, gộp và tạo chứng từ hằng tháng](/vi/sales_documents_flow)
- [Gửi chứng từ qua email](/vi/sales_documents_send)
- [Nhóm vai trò / Thiết lập quyền](/vi/role_group)
- [Cài đặt hệ thống](/vi/system_setting)
