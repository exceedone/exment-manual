# Chỉ mục tìm kiếm có kiểu (làm nhanh bảng lớn)
"[Chỉ mục tìm kiếm](/vi/column)" của cột số, ngày, giờ được tạo theo kiểu của cột (số, ngày, v.v.) thay vì dạng chữ. Với bảng có nhiều dữ liệu, việc sắp xếp và lọc theo khoảng trở nên nhanh hơn.

※Tính năng này dùng được từ Exment v7.4.0 trở đi. Ban đầu không sử dụng.

## Những gì nhanh hơn
Kết quả thử với bảng 1 triệu dòng (MySQL; thay đổi tùy máy chủ và dữ liệu).

| Thao tác | Trước đây (chỉ mục dạng chữ) | Chỉ mục có kiểu |
| --- | --- | --- |
| Sắp xếp theo ngày hoặc số tiền | khoảng 2–2,5 giây | khoảng 0,4 giây |
| Lọc theo khoảng số tiền (từ … trở lên, v.v.) | khoảng 2–2,5 giây | khoảng 0,4 giây |
| Tổng hợp theo tháng | khoảng 6 giây | khoảng 4 giây |

Trước đây, số và ngày được sắp xếp như chữ, nên mỗi lần sắp xếp đều phải chuyển đổi giá trị (theo chữ, "10" đứng trước "9"). Chỉ mục có kiểu dùng được ngay.

## Cơ sở dữ liệu dùng được
- **MySQL 8.0.21 trở lên**: tạo bằng cách nhanh nhất (JSON_VALUE).
- **MariaDB và MySQL cũ hơn**: tạo bằng cách kiểm tra dạng của giá trị rồi mới chuyển kiểu. Sắp xếp và lọc theo khoảng nhanh hơn, nhưng tổng hợp có thể chậm hơn trước một chút. Trên MariaDB, cột ngày giờ và giờ vẫn ở dạng chữ như trước (số và ngày có kiểu).
- Không dùng trên SQL Server (như trước).

## Bắt đầu sử dụng
1. Thêm dòng sau vào `.env` của máy chủ.

~~~
EXMENT_TYPED_INDEX_COLUMNS=true
~~~

2. Nếu đang cache cấu hình, chạy `php artisan config:cache`.
3. Với mỗi cột muốn làm nhanh, đặt "Chỉ mục tìm kiếm" thành "NO" rồi lưu, sau đó đặt lại "YES" rồi lưu. **Chỉ những chỉ mục tạo sau bước này mới có kiểu.** Chỉ mục có từ trước vẫn hoạt động như cũ cho đến khi được tạo lại.

※Với bảng nhiều dữ liệu, việc tạo chỉ mục mất thời gian (khoảng 2 phút với 1 triệu dòng). Hãy làm vào lúc ít người dùng.

## Giá trị không đúng dạng
Giá trị như "abc" trong cột số hoặc "2026-02-30" trong cột ngày vẫn lưu được. Trong chỉ mục, giá trị đó được coi là "không có giá trị" (xếp cuối khi sắp xếp, không có trong kết quả lọc theo khoảng).

## Khi cần tổng hợp nhanh hơn (STORED)
Cũng có thể chọn lưu sẵn giá trị của chỉ mục trong bảng (STORED). Tổng hợp theo tháng, v.v. nhanh hơn một chút nữa, nhưng hãy chú ý:
- **Tạo lại chỉ mục mất rất nhiều thời gian.** Toàn bộ bảng được tạo lại: với 1 triệu dòng có thể mất hơn 30 phút, và trong lúc đó việc lưu dữ liệu phải chờ.
- Bảng tốn thêm dung lượng cho giá trị được lưu (khoảng vài chục MB với 1 triệu dòng và 5 cột).
- Cài đặt để chọn cách này sẽ được ghi vào trang này khi phát hành 7.4.0. Thông thường không cần chọn.

## Khi muốn tắt
Đặt `EXMENT_TYPED_INDEX_COLUMNS` trong `.env` thành `false`, rồi với mỗi cột đã có kiểu, đặt "Chỉ mục tìm kiếm" thành "NO" rồi lưu, sau đó "YES" rồi lưu lại.
