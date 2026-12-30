# Liên kết kintone (ExmentKintone, plugin chính thức)
Plugin này nhập bản ghi của ứng dụng kintone vào bảng của Exment theo giờ cố định (connector của [Đồng bộ dữ liệu](/vi/sync)). Cũng có thể dùng để chuyển từ kintone sang Exment. Plugin miễn phí.

※Đang chuẩn bị phát hành (0.1.0). Sau khi phát hành, giống các plugin chính thức khác, có thể cài từ "Plugin chính thức miễn phí (đi kèm Exment)" trong "Quản lý tính năng" và từ [Releases trên GitHub](https://github.com/exceedone/exment-plugins/releases) ([Danh sách plugin chính thức và gói](/vi/plugin_official)).

- Tên: Exment Plugin kintone 連携. Tên nội bộ là `ExmentKintone`.
- Mã nguồn: [exceedone/exment-plugins (kintone)](https://github.com/exceedone/exment-plugins/tree/main/kintone)
- Đang phát triển (0.1.0).

## Chức năng
- Nhập bản ghi của ứng dụng vào bảng của Exment. Chỉ nhập những gì đã thay đổi từ lần trước (dựa vào ngày giờ cập nhật và số bản ghi).
- Tệp đính kèm trở thành tệp đính kèm của dữ liệu. Người dùng được khớp theo tên đăng nhập (địa chỉ email).
- Trên màn hình của plugin, có thể tạo từ định nghĩa ứng dụng một bảng của Exment (cột cho từng trường, lựa chọn, bắt buộc) và một ánh xạ đã ghép sẵn các trường.

Chưa làm được: bảng trong bản ghi (bảng con), bản ghi liên quan, quản lý quy trình, sao chép danh sách và quyền, gửi từ Exment sang kintone.

## Phù hợp với công ty nào
- Công ty muốn tổng hợp hoặc hiển thị dữ liệu kintone cùng với dữ liệu khác của Exment.
- Công ty chuyển từ kintone sang Exment nên muốn di chuyển dữ liệu.

## Dữ liệu nào được đồng bộ theo hướng nào
| kintone | Hướng | Exment |
| --- | --- | --- |
| Bản ghi của ứng dụng | → | Dòng của bảng đã chọn |
| Tệp đính kèm | → | Tệp đính kèm của dòng |
| Người dùng (tên đăng nhập) | → | Cột người dùng (khớp theo địa chỉ email. Không có thì để trống) |

Không ghi gì từ Exment sang kintone.

## Yêu cầu
- Exment 7.3.0 trở lên. "Đồng bộ dữ liệu" đang bật trong Quản lý tính năng.
- Máy chủ kết nối được tới subdomain của kintone bằng https.

## Cài đặt
1. Cài plugin, và bật "Đồng bộ dữ liệu" ở "Cài đặt quản trị" → "Quản lý tính năng".
2. Tạo kết nối ở "Đồng bộ dữ liệu" → "kintone". Nhập subdomain, ID ứng dụng, và token API (cho từng ứng dụng, cách nhau bằng dấu phẩy) hoặc tên đăng nhập và mật khẩu của người dùng, rồi bấm [Kiểm tra kết nối].
3. Tạo bảng từ ứng dụng trên màn hình của plugin này (`/plugins/exment_kintone`), hoặc thêm ánh xạ vào bảng có sẵn ở "Đồng bộ dữ liệu". Ánh xạ do plugin tạo có đồng bộ tự động đang tắt.
4. [Chạy thử] → [Đồng bộ ngay] → bật đồng bộ tự động của ánh xạ.

## Khoảng thời gian, khi xung đột, khi bị xóa, cách dừng
Theo quy tắc của đồng bộ dữ liệu ([Đồng bộ dữ liệu](/vi/sync)).
- Khoảng thời gian là "Mỗi ... phút" của ánh xạ. Để chạy ngay, dùng [Đồng bộ ngay].
- Bản ghi bị xóa trên kintone, tùy cài đặt của ánh xạ, sẽ chỉ được đánh dấu, hoặc dữ liệu trong Exment cũng bị xóa (vào thùng rác).
- Để dừng, tắt đồng bộ tự động của ánh xạ. Kết quả và lỗi xem ở màn hình đồng bộ dữ liệu.

## Khóa và quyền
- Token API cần quyền "Xem bản ghi" (レコード閲覧) của ứng dụng đó.
- Giá trị của khóa được Exment mã hóa khi lưu, và không hiện trên màn hình và log.

## Câu hỏi thường gặp
| Vấn đề | Chỗ cần xem |
| --- | --- |
| Không kết nối được | Subdomain, ID ứng dụng, token API. Máy chủ có kết nối được tới kintone bằng https không |
| Cột người dùng bị trống | Exment có người dùng giống tên đăng nhập (địa chỉ email) của kintone không |
| Bảng con không được nhập | Chưa làm được |

## Mục liên quan
- [Đồng bộ dữ liệu](/vi/sync)
- [Danh sách plugin chính thức và gói](/vi/plugin_official)
