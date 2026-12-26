# Cột mã hóa
Giá trị của cột tùy chỉnh có thể được lưu mã hóa trong cơ sở dữ liệu. Màn hình, xuất CSV, API và MCP hiện giá trị đã che (như `****8765`). Chỉ người có quyền mới xem được giá trị thật, bằng nút "Hiện".  
Hãy dùng cho các giá trị chỉ một số người được xem, như số điện thoại, số tài khoản ngân hàng, số định danh.

※ Tính năng này có từ Exment v7.3.0.

## Làm được gì, không làm được gì
| | Cột mã hóa |
| --- | --- |
| Loại cột | Văn bản một dòng, văn bản nhiều dòng, email, URL |
| Giá trị trên màn hình (danh sách, chi tiết) | Đã che (`****8765`). Người có quyền thấy nút "Hiện" |
| Xuất CSV / Excel | Đã che |
| API / MCP | Đã che |
| Tìm kiếm, sắp xếp, tổng hợp | Không dùng được (tìm kiếm một phần, sắp xếp, tổng hợp, biểu đồ, công thức, tìm kiếm toàn văn) |
| Thiết lập không dùng chung được | Chỉ mục tìm kiếm, duy nhất, chọn nhiều |
| Sửa trực tiếp trong danh sách | Không được (sửa trên form dữ liệu) |

## Trước tiên: tạo khóa
Khóa không phải `APP_KEY`. Khóa nằm trong `DATA_ENCRYPTION_KEYS` của .env, không bao giờ nằm trong cơ sở dữ liệu.

1. Chạy lệnh sau trên máy chủ. Lệnh in ra khóa mới (không ghi vào .env).
```
php artisan exment:data-key generate
```
2. Đưa khóa vào `DATA_ENCRYPTION_KEYS` của .env.
```
DATA_ENCRYPTION_KEYS="k1:(khóa đã in ra)"
```
3. **Hãy giữ một bản sao của khóa ở nơi an toàn, tách khỏi máy chủ.** Nếu mất khóa, sẽ không bao giờ đọc lại được các giá trị đã mã hóa (xem "[Giữ bản sao khóa tách khỏi máy chủ](/vi/column_encrypted?id=giữ-bản-sao-khóa-tách-khỏi-máy-chủ)" ở dưới).

Khóa cũng có thể đặt ở AWS KMS, AWS Secrets Manager hoặc Vault (`EXMENT_DATA_KEY_PROVIDER`). Xem "[Where the encryption keys are](/data_key_provider)" (tiếng Anh).

## Bật tính năng
1. Đăng nhập bằng quản trị viên hệ thống, mở [Quản lý tính năng](/vi/feature).
2. Bật "Sử dụng" cho "Mã hóa cột" (khóa `encrypted_columns`) rồi bấm [Lưu].

## Mã hóa một cột
1. Trong thiết lập [cột tùy chỉnh](/vi/column), mở cột cần mã hóa (khi tạo mới cũng vậy).
2. Đặt "Lưu ở dạng mã hóa" thành YES.
3. Chọn "Số ký tự hiện khi che" (0 đến 4, ban đầu là 4). Với 4, hiện 4 ký tự cuối như `****8765`. Với 0, chỉ hiện `****`. Giá trị ngắn (không dài hơn hai lần số đó) được che toàn bộ.
4. Khi mã hóa một cột lần đầu, đánh dấu "Bản sao khóa" (từ v8.0.0; xem "[Giữ bản sao khóa tách khỏi máy chủ](/vi/column_encrypted?id=giữ-bản-sao-khóa-tách-khỏi-máy-chủ)" ở dưới).
5. Bấm [Lưu].

## Quyền "Xem giá trị đã mã hóa"
Để xem giá trị thật, cần quyền "Xem giá trị đã mã hóa" (`custom_value_reveal`) của [nhóm vai trò](/vi/role_group). Quyền này có trong quyền bảng và quyền master (hiện khi "Mã hóa cột" đang bật trong Quản lý tính năng).

- Người có quyền thấy nút "Hiện" (biểu tượng con mắt) bên cạnh giá trị đã che. Bấm vào thì giá trị thật hiện một lúc (ban đầu 30 giây, `EXMENT_ENCRYPTED_REVEAL_SECONDS`), sau đó lại bị che.
- Cũng cần quyền xem dữ liệu đó.
- Mỗi lần bấm đều được ghi vào nhật ký truy cập dữ liệu là "Hiện giá trị đã mã hóa" ([Log](/vi/logs)).
- Quản trị viên hệ thống luôn xem được.
- Với API, `GET (URL của Exment)/admin/api/data/(tên bảng)/(id)/reveal/(tên cột)` trả về giá trị thật (cần cùng quyền và scope API `value_read` hoặc `value_write`). Việc này cũng được ghi lại.

## Nhập dữ liệu và nhập CSV
- Trên form dữ liệu, ô của cột mã hóa để trống (giá trị đã che hiện bằng chữ mờ). **Lưu khi để trống ô thì giá trị giữ nguyên.** Chỉ nhập toàn bộ giá trị mới khi muốn thay đổi.
- Nhập giá trị đã che (như `****8765`) không làm thay đổi giá trị. Nhập lại nguyên file CSV đã xuất cũng không làm mất giá trị của cột mã hóa.
- Giá trị đã che khác với giá trị hiện tại (ví dụ `****1111`) bị từ chối như một lỗi.

## Tìm kiếm, sắp xếp và danh sách
Cơ sở dữ liệu chỉ có văn bản đã mã hóa, nên cột mã hóa không dùng được cho:

- Tìm kiếm (tìm kiếm một phần, điều kiện của view, tìm kiếm toàn văn). Giá trị của cột mã hóa không được gửi đến máy chủ tìm kiếm toàn văn (Meilisearch).
- Sắp xếp, tổng hợp, biểu đồ, công thức

Danh sách hiện giá trị đã che, và không sửa được cột trực tiếp trong danh sách.  
Plugin hoặc script đọc dữ liệu sẽ nhận được giá trị thật.

## Bật hoặc tắt mã hóa sau này
- Khi đặt "Lưu ở dạng mã hóa" thành YES cho cột đã có giá trị, các giá trị được mã hóa ở chế độ nền (hàng đợi). Đặt NO sẽ chuyển lại. Giá trị trong lịch sử thay đổi cũng được chuyển theo cách đó.
- Trong lúc chuyển, giá trị vẫn được đọc bình thường.
- Khi không dùng hàng đợi (`QUEUE_CONNECTION=sync`), việc chuyển diễn ra ngay lúc lưu cột. Với bảng lớn, nên dùng lệnh sau trên máy chủ:
```
php artisan exment:encrypt-column (tên bảng) (tên cột)
```
- Hãy chuyển đổi (YES hoặc NO) và chạy lệnh này trong [chế độ bảo trì](/vi/maintenance), khi không có ai lưu dữ liệu: nội dung được lưu trong lúc chuyển có thể trở về giá trị cũ.
    1. Bật chế độ bảo trì. Nếu không có trong menu, trước tiên hãy bật "Chế độ bảo trì" ở [Quản lý tính năng](/vi/feature).
    2. Đổi "Lưu ở dạng mã hóa" của cột rồi lưu.
    3. Chạy lệnh ở trên.
    4. Khi lệnh chạy xong, hãy kết thúc bảo trì.
- Những người vẫn vào được khi bảo trì (ví dụ quản trị viên hệ thống) cũng không lưu dữ liệu cho đến khi xong.
- Sau khi đổi sang YES, không lưu dữ liệu của bảng có cột đó trên màn hình chỉnh sửa cho đến khi chuyển xong (kể cả bảng con được nhập từ dữ liệu cha). Dù chỉ sửa các ô khác, giá trị của cột mã hóa vẫn có thể trở thành trống (7.3.0 đến 7.3.21; sẽ được sửa ở v7.3.22).
- Ở trang dùng hàng đợi kiểu cơ sở dữ liệu hoặc tương tự mà không có worker (`queue:work`) đang chạy, việc chuyển sẽ không tự kết thúc. Hãy luôn chạy lệnh ở trên.
- Để biết việc chuyển đã xong chưa, hãy chạy lại chính lệnh đó: nếu hiện `Encrypted: 0` (`Decrypted: 0` khi đã đổi sang NO) thì đã xong.
- Giá trị đã trở thành trống có thể lấy lại từ lịch sử thay đổi của dữ liệu, bằng cách quay về phiên bản trước (các cột khác cũng trở về giá trị của phiên bản đó). Không lấy lại được ở bảng không lưu lịch sử.
- Nếu không dùng được máy chủ, chắc chắn nhất là nhờ quản trị viên máy chủ chạy lệnh ở bước 3. Nếu không nhờ được, hãy bỏ chọn "Dừng hàng đợi" ở bước 1 (khi hàng đợi bị dừng, việc chuyển sẽ không tiếp tục). Khi worker thực hiện việc chuyển, màn hình không cho biết khi nào xong, nên với bảng có nhiều bản ghi, hãy dành dư thời gian.
- Tắt "Mã hóa cột" trong Quản lý tính năng không làm thay đổi các cột đã mã hóa (vẫn đọc được, và được mã hóa khi lưu). Để chuyển lại, đặt "Lưu ở dạng mã hóa" của cột thành NO.

## Khóa, sao lưu và khôi phục
- [Bản sao lưu](/vi/backup) chứa `APP_KEY` và các thiết lập `EXMENT_` của .env, nhưng không chứa `DATA_ENCRYPTION_KEYS`. Chỉ với bản sao lưu thì không đọc được cột mã hóa.
- **Khi khôi phục (kể cả sang máy chủ khác), hãy đưa đúng `DATA_ENCRYPTION_KEYS` cũ vào .env.** Nếu không có, cột mã hóa hiện "(không đọc được: không có khóa)".
- Đổi `APP_KEY` không ảnh hưởng đến cột mã hóa (các thiết lập mã hóa khác cần đặt lại).
- Khi đổi khóa:
  1. Tạo khóa mới bằng `php artisan exment:data-key generate` và đặt nó **ở đầu** `DATA_ENCRYPTION_KEYS` (giữ khóa cũ ở phía sau). Ví dụ: `DATA_ENCRYPTION_KEYS="k2:(khóa mới),k1:(khóa cũ)"`
  2. Chạy `php artisan exment:data-key rotate` để mã hóa lại các giá trị của khóa cũ bằng khóa mới. Cũng hãy chạy lệnh `rotate` trong [chế độ bảo trì](/vi/maintenance), khi không có ai lưu dữ liệu: nội dung được lưu trong lúc lệnh chạy có thể trở về giá trị cũ.
  3. Kiểm tra bằng `php artisan exment:data-key status` rằng không còn giá trị nào dùng khóa cũ, rồi bỏ khóa cũ.

## Giữ bản sao khóa tách khỏi máy chủ
Nếu mất khóa, giá trị đã mã hóa không thể đọc lại. Bản sao lưu của Exment không chứa khóa. Để phòng khi máy chủ hỏng, hãy giữ một bản sao khóa bên ngoài máy chủ và các bản sao lưu của nó.

※ Việc xác nhận khi mã hóa lần đầu, `export` và `import` có từ Exment v8.0.0.

### Xác nhận khi mã hóa một cột lần đầu
Khi đặt "Lưu ở dạng mã hóa" của một cột thành YES lần đầu, mục "Bản sao khóa" hiện ra. Nếu chưa đánh dấu "Đã lưu bản sao khóa ở nơi an toàn bên ngoài máy chủ" thì không lưu được.  
Cột đã mã hóa thì không hỏi lại, và khi tắt mã hóa cũng không hỏi. Ai đã đánh dấu và lúc nào được ghi lại.

### Tạo bản sao (export)
Chạy lệnh sau trên máy chủ. Lệnh ghi khóa vào một tệp được khóa bằng cụm mật khẩu.
```
php artisan exment:data-key export --file=/a/place/apart/keys.json
```
- Cụm mật khẩu (từ 12 ký tự) được hỏi hai lần. Không hiện trên màn hình.
- Khi chạy bằng script, dùng `--passphrase-env=(tên biến môi trường)` để truyền tên của biến môi trường chứa cụm mật khẩu. **Không bao giờ nhận cụm mật khẩu trên dòng lệnh.**
- Nếu tệp cùng tên đã có thì không ghi đè. Nếu tệp nằm trong thư mục của Exment thì có cảnh báo.
- Exment không giữ cụm mật khẩu và bản sao. Không có cụm mật khẩu thì không đọc được bản sao.

### Nơi giữ bản sao và cụm mật khẩu
- Chuyển tệp bản sao ra khỏi máy chủ. Không để trên máy chủ, cũng không để trong các bản sao lưu của nó.
- Giữ cụm mật khẩu ở nơi khác với tệp bản sao.
- Ví dụ: trình quản lý mật khẩu, hoặc phương tiện không nối mạng (như USB).

### Lấy lại khóa từ bản sao (import)
```
php artisan exment:data-key import --file=/path/keys.json
```
- Lệnh hỏi cụm mật khẩu và in ra dòng để đưa vào .env (`DATA_ENCRYPTION_KEYS="..."`). Lệnh không ghi vào .env. Hãy đưa dòng đó vào .env (nếu đang lưu cấu hình vào bộ nhớ đệm thì chạy thêm `php artisan config:cache`).
- Với `--check`, lệnh chỉ cho biết bản sao có chứa các khóa hiện tại hay không.
```
php artisan exment:data-key import --file=/path/keys.json --check
```

### Đổi khóa thì tạo lại bản sao
Sau khi tạo và thêm khóa bằng `generate`, hoặc đổi khóa bằng `rotate`, hãy tạo lại bản sao bằng `export`. Bản sao cũ không có khóa mới.

### Khuyến nghị: dịch vụ khóa
Nếu đặt khóa ở dịch vụ khóa như AWS KMS, AWS Secrets Manager hoặc HashiCorp Vault, dịch vụ giữ khóa và các bản sao của nó ([Where the encryption keys are](/data_key_provider), tiếng Anh). Khi đó `export` không chạy (giữ bản sao theo cách của dịch vụ).

### Kiểm tra bảo mật
Khi khóa nằm trong .env và có cột mã hóa, mục "Bản sao khóa mã hóa" của [Kiểm tra bảo mật](/vi/security_check) hiện cảnh báo cho đến khi tạo bản sao bằng `export`. Khi dùng dịch vụ khóa, hoặc không có cột mã hóa, mục này đạt.

## Tham số của thông báo và tài liệu
- `${file:tên cột}` chỉ dùng được cho tệp đính kèm của cột "Tệp" và "Hình ảnh". Các cột khác (kể cả cột mã hóa) cho giá trị trống ([Tham số](/vi/params)).

## Vấn đề thường gặp
- Không thấy "Lưu ở dạng mã hóa": kiểm tra "Mã hóa cột" đã bật trong Quản lý tính năng chưa, và loại cột có phải văn bản một dòng, văn bản nhiều dòng, email hoặc URL không.
- Lưu không được vì "Chưa có khóa mã hóa": làm bước "Trước tiên: tạo khóa" ở trên.
- Giá trị hiện "(hiện không đọc được: không kết nối được dịch vụ khóa)": khóa được đặt ở dịch vụ như AWS KMS và hiện không kết nối được. Cho đến khi kết nối được, không lưu được giá trị của cột mã hóa.

## Trang tiếp theo
[Form tùy chỉnh](/vi/form)
