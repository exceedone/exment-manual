# Tải hàng loạt tệp đính kèm (ExmentAttachmentExport, plugin chính thức)
Plugin này tải về các tệp đính kèm của dữ liệu đang hiện trong danh sách dữ liệu, gộp thành một tệp zip. Miễn phí.

※Đang chuẩn bị phát hành (0.1.0). Sau khi phát hành, giống các plugin chính thức khác, có thể cài từ "Plugin chính thức miễn phí (đi kèm Exment)" trong "Quản lý tính năng" và từ [Releases trên GitHub](https://github.com/exceedone/exment-plugins/releases) ([Danh sách plugin chính thức và gói](/vi/plugin_official)).

- Tên: Exment Plugin Attachment Export（添付ファイルの一括ダウンロード）. Tên nội bộ là `ExmentAttachmentExport`, loại là xuất dữ liệu (export).
- Mã nguồn: [exceedone/exment-plugins (attachment-export)](https://github.com/exceedone/exment-plugins/tree/main/attachment-export)
- Đang phát triển (0.1.0).

## Chức năng
- Gộp vào một tệp zip các tệp đính kèm của dữ liệu, và tệp của cột tệp và cột hình ảnh, cho các dữ liệu đã lọc trong danh sách (theo bộ lọc của chế độ xem và tìm kiếm).
- Trong zip, mỗi dữ liệu là một thư mục (`tiêu đề_ID/`). Nếu trong cùng thư mục có tệp trùng tên, tệp sẽ được đánh số (`a (2).pdf`). Số lượng và dung lượng tệp được ghi trong `_README.txt`.
- Chỉ có tệp của các dữ liệu mà người đó được xem.

## Phù hợp với công ty nào
- Nơi muốn lấy ra hoặc giao lại cùng lúc các tài liệu đính kèm vào dữ liệu như cơ hội, hợp đồng, đề nghị (kiểm toán, bàn giao công việc, nộp cho khách hàng).

## Yêu cầu
- Exment 7 (PHP 8.2 trở lên, phần mở rộng zip của PHP)

## Cách cài đặt và cài đặt
1. Cài plugin ([Danh sách plugin chính thức và gói](/vi/plugin_official)). Trên Exment SaaS, cài từ chợ plugin (market).
2. Trong "Cài đặt quản trị" → "Plugin" → plugin này, chọn các bảng sẽ dùng (`target_tables`).

| Cài đặt | Giá trị ban đầu | Nội dung |
| --- | --- | --- |
| Số tệp tối đa của một lần tạo zip (`max_files`) | 2000 | Vượt quá thì dừng zip ở đó và ghi vào `_README.txt` |
| Dung lượng tối đa của một lần tạo zip (MB) (`max_megabytes`) | 1024 | Tạo zip đến dung lượng này ở vùng tạm của máy chủ |

## Cách sử dụng
1. Trong danh sách của bảng, lọc ra dữ liệu cần lấy.
2. Bấm "Nhập/Xuất" → [添付ファイルを zip でダウンロード] (tải tệp đính kèm dưới dạng zip).
3. Mở zip, kiểm tra số lượng và dung lượng trong `_README.txt`.

## Câu hỏi thường gặp
| Vấn đề | Chỗ cần xem |
| --- | --- |
| Không thấy nút | Đã chọn bảng đó trong cài đặt plugin chưa |
| Chỉ có một phần tệp | Đã dừng do giới hạn (có ghi trong `_README.txt`). Hãy lọc danh sách hẹp lại và tải về thành nhiều lần |
| Tệp ở nơi lưu trữ đám mây (S3) | Chỉ được sao chép vào vùng tạm trong lúc tạo zip, xong thì bị xóa |

## Mục liên quan
- [Nhập/xuất dữ liệu](/vi/data_import_export)
- [Danh sách plugin chính thức và gói](/vi/plugin_official)
