# Thời hạn hỗ trợ (các phiên bản đang được bảo trì)
Thông thường hãy dùng bản mới nhất. Bảng dưới cho biết mỗi dòng phiên bản được sửa lỗi đến khi nào. Chỉ dùng dòng đang bảo trì khi chưa thể lên bản mới nhất.

## Thời hạn sửa lỗi theo dòng phiên bản

| Dòng | Mới nhất | PHP | Laravel | Cơ sở dữ liệu | Nội dung sửa | Đến |
|---|---|---|---|---|---|---|
| 8.0 (mới nhất) | 8.0.0 | 8.3 – 8.5 | 13 | MySQL 8.0+, MariaDB 10.11+, SQL Server 13.0+ | Lỗi, tính năng nhỏ, bảo mật | Đến khi phát hành bản tiếp theo (8.1), sau đó 6 tháng chỉ sửa bảo mật |
| 7.3 | 7.3.20 | 8.2 – 8.4 | 12 | như trên | Chỉ bảo mật | 6 tháng kể từ khi phát hành 8.0 <!-- TODO(GA): 日付を入れる --> |
| 7.2 | 7.2.18 | 8.2 – 8.4 | 12 | như trên | Chỉ bảo mật | 2027-06-01 (6 tháng kể từ khi phát hành 7.3) |
| 7.1 | 7.1.5 | 8.2 – 8.4 | 12 | như trên | Chỉ bảo mật | 2027-03-31 |
| 7.0 | 7.0.8 | 8.2 – 8.4 | 12 | như trên | Chỉ bảo mật | 2027-03-31 |
| 6.2 | 6.2.22 | 8.2 | 10 | như trên | Chỉ bảo mật | 2027-03-31 |
| Bản cuối chạy trên PHP 7.4 | 4.4.3 | 7.3 – 7.4 | — | — | Không sửa | Đã kết thúc |

- Dòng mới nhất được sửa lỗi, thêm tính năng nhỏ và sửa bảo mật cho đến khi phát hành bản tiếp theo. Sau đó, trong 6 tháng chỉ được sửa bảo mật.
- Dải PHP lấy từ `composer.json` của từng phiên bản (8.0: `^8.3`; v7: `^8.2.0`) và dải mà màn hình cài đặt kiểm tra (8.0: từ 8.3 đến dưới 8.6; v7: từ 8.2 đến dưới 8.5; 6.2: từ 8.2 đến dưới 8.3).
- Phiên bản cơ sở dữ liệu: xem [Yêu cầu máy chủ](/vi/server).

## Hướng dẫn cập nhật và ghi chú phát hành

| Dòng | Hướng dẫn cập nhật | Ghi chú phát hành |
|---|---|---|
| 8.0 | [Cập nhật](/vi/update) (từ 7.3 cần làm theo [Cập nhật lên v8.0.0](/vi/update/v8_0_0)) | [Release notes (English)](/release_note) |
| 7.3, 7.2 | [Cập nhật](/vi/update) (từ 7.2 trở xuống lên 7.3 cần làm theo [Cập nhật lên v7.3.0](/vi/update/v7_3_0)) | [Release notes (English)](/release_note) |
| 7.1, 7.0 | [Cập nhật](/vi/update) (cập nhật thông thường sẽ lên 7.2) | [v7.1.5](https://github.com/exceedone/exment/releases/tag/v7.1.5), [v7.0.8](https://github.com/exceedone/exment/releases/tag/v7.0.8) |
| 6.2 | [Update to v7.0.0 (English)](/update/v7_0_0) (cần cập nhật thủ công) | [v6.2.22](https://github.com/exceedone/exment/releases/tag/v6.2.22) |

## Hỗ trợ của framework và PHP
- <span class="red bold">Laravel 10 đã ngừng sửa lỗi bảo mật từ ngày 4/2/2025.</span> 6.2 chạy trên framework không còn được hỗ trợ. Hãy nâng cấp lên v7 sớm nhất có thể.
- PHP 8.2 được sửa lỗi bảo mật đến ngày 31/12/2026. Hãy cân nhắc chuyển sang PHP 8.3 hoặc 8.4 (8.0 chạy trên PHP 8.3 trở lên; 6.2 chỉ chạy trên PHP 8.2).
- Laravel 12 (v7) dự kiến được sửa lỗi bảo mật đến ngày 24/2/2027.
- Laravel 13 (8.0) dự kiến được sửa lỗi bảo mật đến ngày 17/3/2028.

Nguồn: [PHP Supported Versions](https://www.php.net/supported-versions.php), [Laravel Support Policy](https://laravel.com/docs/13.x/releases#support-policy)

## Cách xem phiên bản hiện tại
Ở cuối trang "[Cài đặt hệ thống](/vi/system_setting)" trong màn hình quản trị: "Thông tin phiên bản hệ thống" → "Phiên bản hiện tại".

## Thông báo
Các bản sửa bảo mật được thông báo ở [Tin mới trên exment.net](https://exment.net/vi/whats-new/) và trên GitHub [Security Advisories](https://github.com/exceedone/exment/security/advisories).

## Tệp zip cài đặt
- Zip của bản mới nhất và các dòng đang bảo trì có ở [trang Tải về](https://exment.net/vi/download/).
- Zip của các bản trước nằm ở [GitHub Releases](https://github.com/exceedone/exment/releases), mục "Assets" của từng phiên bản (`…_ja.zip` là tiếng Nhật, `…_en.zip` là tiếng Anh). Bản cũ không có các bản sửa lỗi và bảo mật về sau.
