# Giới hạn số lần truy cập API (cài đặt mới từ v7.4)
Từ Exment v7.4.0, có thể làm thêm các việc sau với giới hạn số lần truy cập API.  
Giới hạn trước đây (số lần mỗi phút, [Khi API trả về lỗi 429](/vi/additional_429_too_many)) vẫn dùng như cũ.

※Các tính năng trong trang này dùng được từ Exment v7.4.0 trở đi.

## Giới hạn riêng cho việc ghi
Có thể đặt giới hạn chỉ cho các lần gọi ghi dữ liệu (tạo, cập nhật, xóa dữ liệu: mọi lần gọi trừ GET). Việc ghi nặng hơn việc đọc, nên có thể cho đọc nhiều và ghi ít hơn.

1. Nhập số vào "Giới hạn ghi của API (mỗi phút)" trong "Cài đặt: Hệ thống" và bấm [Lưu].
2. Khi đã nhập, việc ghi được đếm riêng với việc đọc. Khi để trống hoặc 0, đếm chung với việc đọc như trước.

※Với site đã đặt `EXMENT_API_MAX_RATE_LIMIT` trong .env, giá trị trong .env được dùng cho cả đọc và ghi như trước, và ô này không hiển thị.

## Giới hạn cho toàn site
Ngoài giới hạn cho từng người dùng, có thể đặt số lần mỗi phút cho toàn site (tổng của mọi người dùng). Việc này tránh để một người dùng làm chậm máy chủ của mọi người.

- Ghi vào .env, ví dụ `EXMENT_API_SITE_LIMIT=600` (số lần mỗi phút). Đặt 0 để tắt.
- Nếu không ghi, site cài trên máy chủ của mình không có giới hạn này (như trước).
- Với Exment SaaS (bản đám mây), từ đầu là 600 lần mỗi phút.

## Xem ai đã chạm giới hạn
Màn hình "Nâng tạm thời giới hạn API" hiển thị "các đối tượng đã chạm giới hạn trong 24 giờ qua": số lần gọi bị từ chối (429) theo từng đối tượng. Hãy dùng để quyết định nâng giới hạn cho ai.

- Chỉ giữ số lần, không giữ nội dung lần gọi hay địa chỉ IP.
- Số lần được giữ trong cache, nên xóa cache thì về 0.

## Giới hạn không thời hạn
Trong "Nâng tạm thời giới hạn API", chọn "Không thời hạn" để dùng làm giới hạn của người dùng hoặc API client đó cho đến khi xóa. Ví dụ dùng cho API client của liên kết dữ liệu hằng ngày.

- Không thể vượt quá mức trần của site (mức tối đa được đặt trên Exment SaaS, v.v.).
- Muốn dừng thì xóa khỏi danh sách.

[←Quay lại Khi API trả về lỗi 429](/vi/additional_429_too_many)
