# Danh sách plugin chính thức và gói
Plugin chính thức là các plugin miễn phí của Exment do Kajitori phát triển, kiểm thử và hỗ trợ. Mã nguồn của tất cả đều được công khai ([exceedone/exment-plugins](https://github.com/exceedone/exment-plugins), GPL-3.0).  
Gói là tập hợp các bảng, view và dashboard cho nghiệp vụ, có sẵn trong Exment. Gói được cài khi bật "Sử dụng" trong "Quản lý tính năng". Nhiều plugin chính thức là ứng dụng nghiệp vụ chạy trên một gói.  
Trang này dành cho quản trị viên hệ thống chọn, cài và cập nhật plugin chính thức và gói.

> **Với Exment 7.3 hiện tại, gói duy nhất thêm được từ "Quản lý tính năng" là gói bán hàng.** Về các gói khác, vui lòng xem phần đầu của trang [Gói](/vi/pack). Gói quản lý hợp đồng và gói hành chính dùng được từ 8.0.

## Cách chọn
Chọn theo nghiệp vụ bạn muốn làm. Với plugin ứng dụng nghiệp vụ, hãy cài gói của nó trước (có ghi trong phần "thiết lập ban đầu" của plugin).

```
Quyết định nghiệp vụ muốn làm
  → Cài gói ("Sử dụng" trong "Quản lý tính năng": bảng, view, dashboard)
  → Cài plugin ứng dụng nghiệp vụ (màn hình làm việc, chạy trên gói)
  → Nếu kết nối với dịch vụ bên ngoài, cài plugin đồng bộ/liên kết
```

## Ứng dụng nghiệp vụ
| Plugin | Chức năng | Gói dùng | Phiên bản | Phí |
| --- | --- | --- | --- | --- |
| [Quản lý dự án](/vi/plugin_pm) (ExmentPM) | Dự án và công việc (ticket), bảng, biểu đồ Gantt, wiki, tệp, nhập từ Backlog | Không có (tự tạo bảng) | 1.15 | Miễn phí |
| [Bộ phận hỗ trợ](/vi/plugin_support_desk) (ExmentSupportDesk) | Bộ phận hỗ trợ IT và tiếp nhận yêu cầu. Tiếp nhận qua email, chia sẻ tiến độ không cần đăng nhập, cổng khách hàng, SLA, kho kiến thức, tiếp nhận cảnh báo giám sát | Không có (tự tạo bảng) | 1.3 | Miễn phí |
| [Groupware](/vi/plugin_groupware) (ExmentGroupware) | Web mail, mở và sửa tệp Office trên trình duyệt, chat (gọi), liên kết lịch (ICS, Google, Microsoft 365) | Không có | 0.6 | Miễn phí |
| [Công cụ SNS](/vi/plugin_sns) (ExmentSns) | Gửi tin nhắn đến khách hàng qua tài khoản mạng xã hội (hiện là Tài khoản LINE chính thức; Meta, X và Google đang chuẩn bị): bạn bè, thẻ, mẫu tin nhắn, gửi cho một người, gửi hàng loạt theo thẻ, tin nhắn theo bước, từ chối nhận, nhật ký, bảng điều khiển | Không có (tự tạo bảng) | Đang chuẩn bị phát hành (Exment 7.3.3 trở lên) | Miễn phí |
| [Bán hàng](/vi/plugin_crm) (ExmentCRM) | Trang chủ, pipeline, chi tiết cơ hội, lượt thăm và việc theo dõi hôm nay, kế hoạch và thực tế | Gói bán hàng | Đang chuẩn bị phát hành | Miễn phí |
| [Chứng từ](/vi/plugin_sales) (ExmentSales) | Tạo báo giá, xác nhận đơn hàng, phiếu giao hàng, hóa đơn, biên lai: nhập ở bên trái, xem bản A4 ở bên phải | Gói bán hàng | Đang chuẩn bị phát hành | Miễn phí |
| [Quản lý tài sản](/vi/plugin_assets) | Số lượng tài sản, cho mượn và trả, kiểm kê (QR), hạn bảo trì | Gói tài sản | Đang chuẩn bị phát hành | Miễn phí |
| [Đề nghị và phê duyệt](/vi/plugin_requests) (ExmentRequests) | Trạng thái đề nghị của mình, hộp phê duyệt (workflow của Exment), tổng hợp chi phí | Gói đề nghị | Đang chuẩn bị phát hành (Exment 7.3.0 trở đi) | Miễn phí |
| [Nhân sự](/vi/plugin_hr) (ExmentHR) | Danh sách nhân viên với ít mục, trang nhân viên (mục cá nhân chỉ bản thân, cấp trên và nhân sự xem được), số liệu và thủ tục nhân sự | Gói nhân sự | Đang chuẩn bị phát hành (Exment 7.3.0 trở đi) | Miễn phí |
| [Hành chính](/vi/plugin_ga) (ExmentGA) | Trang chủ gom hạn của hợp đồng, văn bản, kiểm tra và bảo trì tài sản | Gói quản lý hợp đồng, gói hành chính, gói tài sản | Đang chuẩn bị phát hành (Exment 7.3.0 trở đi) | Miễn phí |

## Gói (Exment)
| Gói | Nội dung | Ứng dụng nghiệp vụ dùng | Trang |
| --- | --- | --- | --- |
| Gói bán hàng | Khách hàng, cơ hội, báo giá, đơn hàng, giao hàng, hóa đơn, thanh toán, hoạt động | Bán hàng, chứng từ | [Bán hàng (CRM / SFA)](/vi/feature_sales) |
| Gói tài sản | Tài sản, cho mượn, kiểm kê, bảo trì | Quản lý tài sản, hành chính | [Gói quản lý tài sản](/vi/pack_asset) |
| Gói nhân sự | Danh sách nhân viên, thủ tục vào và nghỉ việc, việc cần làm | Nhân sự | [Gói nhân sự](/vi/pack_hr) |
| Gói đề nghị | Đề nghị phê duyệt, thanh toán chi phí, công tác, thanh toán, nghỉ phép | Đề nghị và phê duyệt | [Gói đề nghị và phê duyệt](/vi/pack_request) |

Về cách cài, cập nhật và hoàn tác gói, vui lòng xem [Gói](/vi/pack).

## Đồng bộ và liên kết
| Plugin / chức năng | Hướng | Chức năng | Trang |
| --- | --- | --- | --- |
| Đồng bộ dữ liệu (Exment 7.3) | Hai chiều | Cơ chế chung kết nối dịch vụ bên ngoài với bảng bằng connector (mỗi 5 phút, chạy thử, chờ xác nhận) | [Đồng bộ dữ liệu](/vi/sync) |
| Liên kết kintone (ExmentKintone) | kintone → Exment | Nhập bản ghi của ứng dụng kintone vào bảng của Exment | [Liên kết kintone](/vi/plugin_kintone) |
| Nhập từ Misoca (ExmentMisoca) | Hai chiều | Đưa khách hàng, mặt hàng, báo giá, hóa đơn, phiếu giao hàng của Misoca vào gói bán hàng. Gửi từ Exment sang Misoca | [Nhập từ Misoca](/vi/plugin_misoca) |
| freee (ExmentFreee) | Hai chiều | Trao đổi khách hàng và mặt hàng với freee 会計 (kế toán freee), gửi hóa đơn thành giao dịch doanh thu, nhập trạng thái thanh toán | [freee](/vi/plugin_freee) |
| Nhập từ Backlog (ExmentPMBacklog của Quản lý dự án) | Backlog → Exment | Đưa công việc, bình luận, tệp đính kèm, wiki, tệp chia sẻ vào Quản lý dự án | [Nhập từ Backlog](/vi/plugin_pm_backlog) |
| Cảnh báo giám sát và đồng bộ tài sản (Bộ phận hỗ trợ) | Giám sát → Exment | Biến cảnh báo của Zabbix, Mackerel, v.v. thành ticket, và host thành tài sản IT | [Bộ phận hỗ trợ](/vi/plugin_support_desk) |
| Người dùng và tổ chức (Exment) | Bên ngoài → Exment | Tạo và cập nhật người dùng khi đăng nhập bằng LDAP, Active Directory, OAuth (Microsoft 365 / Entra ID, Google), SAML (không có đồng bộ tổ chức và đồng bộ theo giờ cố định) | [Cài đặt xác thực SSO](/vi/login_sso) |

## Giao diện và công cụ
| Plugin | Chức năng | Phiên bản | Trang |
| --- | --- | --- | --- |
| Theme doanh nghiệp (ExmentThemeCorporate) | Giao diện cho trang web công ty và cổng nội bộ (màu xanh đậm, menu trái màu xanh tím than, màn hình đăng nhập 2 cột) | Đang chuẩn bị phát hành | [Theme doanh nghiệp](/vi/plugin_theme_corporate) |
| Tải hàng loạt tệp đính kèm (ExmentAttachmentExport) | Từ danh sách dữ liệu, gom tệp đính kèm vào thư mục theo từng dữ liệu, thành 1 tệp zip | Đang chuẩn bị phát hành | [Tải hàng loạt tệp đính kèm](/vi/plugin_attachment_export) |

Phiên bản là phiên bản đã phát hành lúc viết trang này (tháng 12 năm 2026). Phiên bản đang cài có thể xem ở "Cài đặt quản trị" → "[Plugin](/vi/plugin)".

## Cách cài đặt
### Exment v7.2.1 trở đi
1. Mở "Cài đặt quản trị" → "Quản lý tính năng".
2. Ở mục "Plugin chính thức miễn phí (đi kèm Exment)", bấm [Sử dụng (cài đặt)] của plugin muốn dùng.
3. Bấm OK ở màn hình xác nhận thì plugin được cài. Tùy plugin, bạn tiếp tục thiết lập ở màn hình thiết lập ban đầu (xem trang của từng plugin, như [Quản lý dự án](/vi/plugin_pm)).
4. Cài đặt được làm ở màn hình "[Plugin](/vi/plugin)" (sau khi bấm "Sử dụng", plugin cũng hiện ở màn hình Plugin).

Các plugin chính thức đi kèm Exment. Quản trị viên hệ thống bấm "Sử dụng (cài đặt)" ở mục "[Plugin chính thức miễn phí (đi kèm Exment)](/vi/feature)" của "Cài đặt quản trị" → "Quản lý tính năng" thì plugin được cài. Trước khi bấm, không cài và không nạp gì.

- Exment 7.2.1 đi kèm Quản lý dự án (ExmentPM) 1.7.15, Bộ phận hỗ trợ (ExmentITSupport) 1.0.9 và Groupware (ExmentGroupware) 0.4.7 (gói exceedone/exment-plugins-release 7.2.14).
- Plugin đi kèm chỉ được cài sau khi kiểm tra chữ ký của Exceed One.
- Khi có phiên bản mới, chỉ có thông báo. Cập nhật bằng "Cập nhật lên phiên bản này", quay lại bằng "Quay lại phiên bản trước (...)".
- Khi phiên bản mới có bản sửa lỗi bảo mật, quản trị viên hệ thống sẽ được báo. Chi tiết vui lòng xem [Quản lý tính năng](/vi/feature).
- Groupware tạo mục "Thư" ở menu bên trái khi được cài.
- Nếu muốn lên phiên bản mới mà không chờ cập nhật Exment, hãy tải tệp zip và tệp .json cùng tên (thông tin phát hành) từ nơi phát hành, rồi bấm [Kiểm tra và cài đặt] ở "Cài đặt phiên bản đã tải về" trong cùng mục. Chữ ký được kiểm tra trước khi cài, và phiên bản trước vẫn được giữ lại. Nếu tải lên từ màn hình "Plugin" thì chữ ký không được kiểm tra và phiên bản trước không được giữ lại.
- Cập nhật Exment mang đến phiên bản đi kèm mới, nhưng plugin đang dùng không tự chuyển ([Cập nhật và plugin chính thức đi kèm](/vi/update)).

### Exment cũ hơn
Tải tệp zip từ [Releases](https://github.com/exceedone/exment-plugins/releases) trên GitHub và tải lên ở "Cài đặt quản trị" → "[Plugin](/vi/plugin)". Không giải nén (đừng dùng nút xanh "Code → Download ZIP").

### Exment SaaS
Trên Exment SaaS (`*.exments.com`) cũng vậy, khi quản trị viên hệ thống của tenant bấm "Sử dụng" trong "Quản lý tính năng", việc cài đặt và thiết lập lần đầu được làm tự động. Việc lên phiên bản mới do bên vận hành làm, và cập nhật cấu trúc dữ liệu, v.v. cũng được làm cùng lúc đó.

## Sự cố thường gặp
| Vấn đề | Chỗ cần xem |
| --- | --- |
| Không có mục "Plugin chính thức miễn phí" | Exment có phải v7.2.1 trở đi không. Bản cũ hơn thì tải tệp zip lên |
| Hiện "Được ký bằng khóa không đáng tin cậy" hoặc "Chữ ký không đúng" | Tải lại cả tệp zip và tệp .json, cùng một phiên bản, từ nơi phát hành |
| Hiện "Phiên bản này không mới hơn phiên bản đã cài đặt" | Để quay lại phiên bản trước, dùng "Quay lại phiên bản trước (...)" |
| Đã cài nhưng không hiện ở menu, không mở được | Đã thêm người dùng vào nhóm vai trò chưa (phần "thiết lập ban đầu" trong trang của từng plugin) |
| Hiện "Không thể sử dụng với phiên bản Exment hoặc PHP của trang này" | [Cập nhật](/vi/update) Exment rồi cài lại |

## Mục liên quan
- [Plugin](/vi/plugin)
- [Quản lý tính năng](/vi/feature)

## Trang tiếp theo
[Quản lý dự án](/vi/plugin_pm)
