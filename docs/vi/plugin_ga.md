# Hành chính tổng hợp (Exment Plugin GA)
Plugin chính thức giúp xem trên một trang chủ các thời hạn của hợp đồng và tài liệu, lịch kiểm tra, và hạn bảo trì tài sản. Nếu đã cài Quản lý tài sản, Bộ phận hỗ trợ hoặc Groupware, trang cũng hiện lối vào các ứng dụng đó. Dữ liệu vẫn nằm trong các bảng thông thường của Exment. Miễn phí.

- Mã nguồn và tài liệu: [exceedone/exment-plugins (ga)](https://github.com/exceedone/exment-plugins/tree/main/ga)
- Tên: Exment Plugin GA（総務）. Tên nội bộ là `ExmentGA`.
- Đang phát triển (0.1.0).

## Chức năng
| Màn hình | Chức năng |
| --- | --- |
| Trang chủ | Hiện hợp đồng và tài liệu có ngày kết thúc trong 90 ngày (trừ những cái đã kết thúc), lịch kiểm tra trong 30 ngày, ngày bảo trì tài sản trong 30 ngày; những cái đã quá hạn hiện trước, kèm "còn bao nhiêu ngày" hoặc "trễ bao nhiêu ngày" |
| Ô số liệu | Số mục sắp đến hạn và đã quá hạn |
| Lối vào | Lối vào từng bảng, và vào Quản lý tài sản, Bộ phận hỗ trợ, Groupware |

Mọi bảng chỉ hiện các dòng mà người đó được xem.

## Phù hợp với công ty nào
- Nơi người làm hành chính muốn mỗi sáng kiểm tra thời hạn của hợp đồng, hồ sơ, kiểm tra và bảo trì tài sản trên một màn hình.

## Quy trình công việc
```
Mỗi sáng: mở trang chủ hành chính → xử lý từ trên xuống những mục đã quá hạn và sắp đến hạn
  → cập nhật hợp đồng ở màn hình của gói quản lý hợp đồng, kiểm tra và hồ sơ ở gói hành chính, bảo trì ở gói quản lý tài sản
```

## Yêu cầu
- Exment 7.3.0 trở lên (PHP 8.2 trở lên)
- Hợp đồng và tài liệu là bảng của [gói quản lý hợp đồng](/vi/pack_contract), lịch kiểm tra là bảng của [gói hành chính](/vi/pack_general) (cả hai cần Exment 7.4), bảo trì tài sản là bảng của [gói quản lý tài sản](/vi/pack_asset). Trên Exment 7.3, chỉ hiện những bảng đang có (như bảo trì tài sản).

## Cách cài đặt và thiết lập ban đầu
※Đang chuẩn bị phát hành. Sau khi phát hành, giống các plugin chính thức khác, có thể cài từ "Plugin chính thức miễn phí (đi kèm Exment)" trong "Quản lý tính năng" và từ [Releases trên GitHub](https://github.com/exceedone/exment-plugins/releases) ([Danh sách plugin chính thức và gói](/vi/plugin_official)).

1. Trong Quản lý tính năng, bật các gói sẽ dùng (quản lý hợp đồng, hành chính, quản lý tài sản) ([Gói](/vi/pack)). Đưa người làm hành chính vào nhóm vai trò "Hành chính", và nhân viên vào "Nhân viên". Hành chính xem tất cả; nhân viên chỉ xem những gì mình phụ trách.
2. Cài plugin, rồi bật "Ứng dụng hành chính tổng hợp" trong "Cài đặt quản trị" → "Quản lý tính năng" (ban đầu tắt).
3. Khi quản trị viên mở trang chủ của ứng dụng, các nhóm vai trò của gói chưa có quyền và nút [Cấp quyền cho các nhóm vai trò này] sẽ hiện ra (chỉ quản trị viên thấy). Bấm và xác nhận thì người trong các nhóm vai trò đó dùng được ứng dụng, và việc này được ghi vào nhật ký thao tác. Muốn đổi sau này thì đổi trên màn hình nhóm vai trò. Chỉ mở trang thì quyền không thay đổi.

![Nút cấp quyền](../img/plugin_apps/requests_r5-access-button.png)

## Cách sử dụng
1. Mở "Hành chính tổng hợp" ở menu bên trái.
2. Xem số mục đã quá hạn và sắp đến hạn trên các ô ở đầu trang chủ.
3. Bấm vào một dòng của danh sách thì màn hình của hợp đồng, kiểm tra hoặc tài sản đó mở ra. Làm xong thì cập nhật trạng thái hoặc ngày tiếp theo ở đó.

![Trang chủ](../img/plugin_apps/ga_home-ga.png)

## Cập nhật và hoàn tác
- Phiên bản mới được cập nhật từ thông báo trong Quản lý tính năng ([Danh sách plugin chính thức và gói](/vi/plugin_official)).
- Khi cập nhật lên phiên bản Exment có thêm bảng hoặc cột cho gói, thêm chúng bằng [Cập nhật gói] trong Quản lý tính năng ([Gói](/vi/pack)).

## Câu hỏi thường gặp
| Vấn đề | Chỗ cần xem |
| --- | --- |
| Hợp đồng hoặc kiểm tra không hiện | Đã thêm gói quản lý hợp đồng và gói hành chính trên Exment 7.4 chưa. Trên Exment 7.3 chỉ hiện bảo trì tài sản |
| Bảo trì tài sản không hiện | Bảng tài sản có cột "Bảo trì tiếp theo" không |
| Nhân viên không mở được ứng dụng | Đã bấm [Cấp quyền cho các nhóm vai trò này] trên trang chủ chưa |

## Mục liên quan
- [Gói quản lý hợp đồng](/vi/pack_contract)
- [Gói hành chính](/vi/pack_general)
- [Gói quản lý tài sản](/vi/pack_asset)
