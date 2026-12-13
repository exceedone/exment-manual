# Thống nhất biểu tượng
Các biểu tượng của giao diện modern có thể dùng chung một bộ (Lucide). Nét của các biểu tượng có cùng độ dày, màn hình trông gọn gàng hơn.
Trang này dành cho quản trị viên hệ thống bật tính năng này.

※ Tính năng này dùng được từ Exment v7.3.2.
※ Ban đầu tính năng tắt. Khi tắt, biểu tượng vẫn như trước (Font Awesome).
※ Chỉ hoạt động khi [thiết kế màn hình](/vi/system_setting) là "Modern". Với "Classic" thì không thay đổi.

## Bật tính năng (quản trị viên hệ thống)
1. Đăng nhập bằng quản trị viên hệ thống.
2. Mở "Cài đặt: Hệ thống" → "[Quản lý tính năng](/vi/feature)".
3. Ở "Thống nhất biểu tượng" trong "Tính năng của Exment", bật "Sử dụng" và nhấn [Lưu].

Áp dụng cho toàn trang. Không có cài đặt riêng cho từng người dùng.

## Những gì thay đổi và không thay đổi
- Các biểu tượng trên màn hình của Exment (menu, nút, cột thao tác của danh sách, khung của bảng điều khiển...) trở thành biểu tượng Lucide cùng ý nghĩa.
- Biểu tượng có cùng màu với chữ, nên hợp với màu giao diện (skin) và chế độ tối.
- Biểu tượng không có tương ứng (ví dụ logo của công ty) giữ nguyên. Biểu tượng chọn cho menu sẽ thành Lucide nếu có tương ứng, nếu không thì giữ nguyên.
- Khi in, biểu tượng được in như trước (Font Awesome), để không bị mất khi không in nền.
- Với chế độ tương phản cao của Windows, biểu tượng được hiển thị bằng màu của chữ.

## Trang có CSP trên máy chủ
Nếu máy chủ web hoặc reverse proxy thêm header Content-Security-Policy (CSP), hãy thêm `data:` vào `img-src`. Biểu tượng được vẽ bằng ảnh `data:` trong CSS, nếu không cho phép `data:` thì biểu tượng sẽ không hiển thị.

Ví dụ: `Content-Security-Policy: img-src 'self' data:; ...`

Trang không đặt CSP thì không cần làm gì.

## Mục liên quan
- [Quản lý tính năng](/vi/feature)
- Lucide (giấy phép ISC): https://lucide.dev
