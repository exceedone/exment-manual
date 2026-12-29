# Mở chia sẻ tệp bằng WebDAV
Mở các không gian làm việc (workspace) của [chia sẻ tệp](/vi/file_server) từ Windows Explorer hoặc Finder của Mac, giống như một ổ đĩa mạng. Bạn có thể mở, thêm, đổi tên, di chuyển và xóa tệp. Tệp Word và Excel được mở trên ổ đĩa và lưu lại ở đó.  
Trang này dành cho quản trị viên hệ thống bật WebDAV, và cho người dùng muốn mở chia sẻ tệp từ máy tính.

※ Tính năng này dùng được từ Exment v7.3.3 trở lên.  
※ Ban đầu tính năng này tắt. Quản trị viên hệ thống bật "Chia sẻ tệp", "Máy chủ tệp qua WebDAV" và "Khóa API của người dùng" trong "Cài đặt hệ thống" > "[Quản lý tính năng](/vi/feature)". Với "Khóa API của người dùng", hãy chọn cả các nhóm vai trò được dùng, vì mật khẩu WebDAV được tạo bằng tính năng này.

## Những gì có thể làm
Hoạt động với cùng quyền như trên màn hình. Workspace hoặc thư mục không xem được trên màn hình thì cũng không hiện trong WebDAV.

| Thao tác | Trong WebDAV |
|---|---|
| Mở, tải xuống | Như trên màn hình. Việc mở được ghi vào nhật ký kiểm tra, kèm "WebDAV" và tên của mật khẩu ứng dụng |
| Thêm tệp mới | Quyền "tải lên" trở lên. Trong thư mục cần phê duyệt, tệp ở trạng thái chờ phê duyệt như trên màn hình |
| Ghi đè tệp | Quyền "chỉnh sửa" trở lên. Tạo phiên bản mới |
| Tạo thư mục | Quyền "tải lên" trở lên |
| Đổi tên, di chuyển, sao chép | Chỉ trong cùng một workspace. Không thể giữa các workspace |
| Xóa | Vào thùng rác (không xóa ngay). Có thể khôi phục từ thùng rác |
| Đổi tên hoặc xóa workspace | Không thể (dùng màn hình) |
| Tệp "chỉ xem" | Không hiện (không giao nội dung) |

- Giới hạn kích thước của một tệp và dung lượng của workspace giống như trên màn hình.
- Các tệp máy tính tự tạo (`._*` và `.DS_Store` trên Mac, `Thumbs.db` và `desktop.ini` trên Windows) được nhận nhưng không lưu.

## Khóa và phiên bản
Khi Word hoặc Excel mở một tệp, tệp đó bị khóa.

- Tệp bị khóa hiện là "đang check-out" trên màn hình. Người khác không thể ghi đè hay xóa.
- Dù lưu bao nhiêu lần trong khi mở, chỉ thêm một phiên bản. Khi đóng (hết khóa), check-out cũng kết thúc.
- Nếu ứng dụng dừng và còn khóa, khóa tự hết sau một giờ.
- Tệp mà người khác đang check-out trên màn hình thì không thể khóa (mở ở chế độ chỉ đọc).

## Tạo mật khẩu ứng dụng
Để đăng nhập WebDAV, dùng **mật khẩu ứng dụng WebDAV**, không dùng mật khẩu màn hình. Vẫn dùng được khi có đăng nhập một lần (SSO) hoặc xác thực hai yếu tố.

1. Mở "Khóa API" trên màn hình "Cài đặt" của menu người dùng ở góc trên bên phải (URL là `/auth/api_keys`).
2. Ở "Tạo khóa", chọn mục đích "WebDAV (máy chủ tệp)". Ở tên, nhập tên máy tính (ví dụ "Laptop công ty").
3. Nhấn [Tạo], rồi sao chép ngay mật khẩu hiện ra. Sau đó không xem lại được.

- Mật khẩu này chỉ dùng cho WebDAV. Không dùng được cho API, và khóa API không dùng được cho WebDAV.
- Nếu mất máy tính, hãy dừng mật khẩu mang tên máy đó. Các mật khẩu khác vẫn dùng được.
- Sai mật khẩu 10 lần trong một phút thì sẽ bị từ chối một lúc.

## Mở từ Windows
1. Trong Explorer, nhấp chuột phải vào "This PC" và chọn "Map network drive".
2. Ở "Folder", nhập URL sau:

   `https://<URL của Exment>/admin/dav/`

   (Nếu URL màn hình quản trị của Exment không kết thúc bằng `/admin`, hãy dùng tên đó.)
3. Đánh dấu "Connect using different credentials" rồi nhấn [Finish].
4. Ở tên người dùng, nhập **địa chỉ email hoặc mã người dùng**. Ở mật khẩu, nhập **mật khẩu ứng dụng**.

- Windows chỉ gửi mật khẩu qua `https://`. Hãy công khai Exment bằng `https://`.
- Nếu không mở được, hãy kiểm tra dịch vụ "WebClient" của Windows có đang chạy không.

## Mở từ Mac
1. Trong Finder, chọn "Go" > "Connect to Server" (⌘K).
2. Nhập `https://<URL của Exment>/admin/dav/` rồi nhấn [Connect].
3. Ở tên, nhập **địa chỉ email hoặc mã người dùng**. Ở mật khẩu, nhập **mật khẩu ứng dụng**.

## Cài đặt máy chủ (quản trị viên hệ thống)
- Đừng để máy chủ web, reverse proxy hay WAF chặn các yêu cầu WebDAV đến `/admin/dav/` (PROPFIND, PROPPATCH, MKCOL, MOVE, COPY, LOCK, UNLOCK, PUT, DELETE).
- Với tệp lớn, hãy chỉnh giới hạn kích thước nội dung của máy chủ web (ví dụ `client_max_body_size` của nginx) và `upload_max_filesize` / `post_max_size` của PHP cho khớp với giới hạn của chia sẻ tệp.
- Các quy tắc WAF kiểm tra nội dung có thể chặn tệp vì nội dung của nó (mã nguồn, log). Hãy cân nhắc loại các yêu cầu PUT đến `/admin/dav/` ra khỏi các quy tắc đó.
- Yêu cầu đọc một phần tệp (Range: phát video, tải tiếp tệp lớn) được trả lời, kể cả khi tệp lưu trên S3.

## Sự cố thường gặp
| Sự cố | Cần kiểm tra |
|---|---|
| 401, không mở được | Tên người dùng là email hoặc mã người dùng. Mật khẩu là mật khẩu ứng dụng WebDAV (không phải khóa API hay mật khẩu màn hình) và chưa hết hạn |
| 404, không mở được | "Chia sẻ tệp" và "Máy chủ tệp qua WebDAV" đã bật trong Quản lý tính năng. URL kết thúc bằng `/admin/dav/` |
| 429 | Sai mật khẩu quá nhiều lần. Hãy đợi một phút |
| Không thêm được tệp (403) | Bạn có quyền "tải lên" trở lên trong thư mục đó. Trong thư mục cần phê duyệt, chỉ người quản lý mới ghi đè được tệp đã phê duyệt |
| Không lưu được (423) | Người khác đang chỉnh sửa (đang check-out) |
| Không thêm được (507) | Dung lượng workspace đã đầy |
| Không thêm được (413) | Tệp vượt quá giới hạn kích thước |

## Mục liên quan
- [Chia sẻ tệp](/vi/file_server)
- [Khóa API](/vi/api_key)
- [Quản lý tính năng](/vi/feature)
- [Cài đặt nơi lưu tệp](/vi/additional_file_saveplace)
