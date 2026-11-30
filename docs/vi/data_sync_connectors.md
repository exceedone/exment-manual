# Connector đồng bộ dữ liệu (Misoca, freee)
Plugin chính thức kết nối [đồng bộ dữ liệu](/vi/data_sync) với **Misoca** (dịch vụ lập hóa đơn) và **freee 会計** (dịch vụ kế toán freee). Plugin nhập đối tác, mặt hàng và chứng từ của dịch vụ vào các bảng bán hàng (khách hàng, mặt hàng, báo giá, hóa đơn...). Plugin cũng có thể gửi bản ghi Exment sang dịch vụ.  
Trang này dành cho quản trị viên hệ thống cài đặt connector.

※ Connector Misoca (Exment Plugin Misoca) dùng được từ Exment v7.3.2 trở lên. <!-- Xác nhận: README của plugin ghi cả "Exment 7.3.2 trở lên" và "từ 7.3.1 cũng gửi được". 7.3.2 có đúng không -->  
※ Connector freee (Exment Plugin freee) dùng được từ Exment v7.3.1 trở lên. <!-- Xác nhận: freee dùng bảng hóa đơn (sales_invoice). Có thống nhất với phiên bản mà gói bán hàng có bảng hóa đơn và mặt hàng không (Misoca ghi 7.3.2) -->  
※ Trước khi dùng, hãy bật "Đồng bộ dữ liệu" và "[Bán hàng (CRM / SFA)](/vi/feature_sales)" trong "[Quản lý tính năng](/vi/feature)". <!-- Xác nhận: /vi/feature_sales là trang khác chưa công khai. Công khai theo đúng thứ tự -->  
※ Chỉ quản trị viên hệ thống dùng được.

## Cài đặt
Connector là [plugin](/vi/plugin). Khi đã cài và bật plugin, màn hình đồng bộ dữ liệu hiện nút tạo kết nối ([+ Misoca], [+ freee 会計]). <!-- Xác nhận: cách cài (kèm theo Exment, từ marketplace, hay tải zip lên). Có thêm vào danh sách plugin chính thức (/vi/plugin_official) không -->

Mỗi plugin có trang riêng (Misoca: `/plugins/exment_misoca`, freee: `/plugins/exment_freee`). Trang hiện cách bắt đầu, URL gọi lại và nút tạo các ánh xạ một lần.

※ Plugin hiện chỉ có màn hình tiếng Nhật và tiếng Anh. Tên nút dưới đây ghi theo tiếng Anh.

## Chung cho cả hai
- Kết nối, nhập, chạy thử, lịch, nhật ký, chờ xác nhận và gửi đều dùng [đồng bộ dữ liệu](/vi/data_sync).
- Ánh xạ tạo bằng nút trên trang plugin không chạy theo lịch ("Đồng bộ tự động theo lịch" tắt, khoảng thời gian là một ngày). Việc tìm mục đã xóa cũng tắt.
- Trong các ánh xạ này, connector tự ghi bản ghi. Màn hình ánh xạ không hiện "Ánh xạ trường".
- Nhập theo thứ tự: **đối tác → mặt hàng → chứng từ**. Chứng từ bị bỏ qua khi đối tác của nó chưa được nhập.
- Khi gửi cũng vậy, hãy **gửi đối tác trước**. Chứng từ có đối tác chưa có ở dịch vụ thì không gửi được.
- Khi trong Exment đã có khách hàng cùng tên (hoặc cùng số đăng ký) với đối tác của dịch vụ, chúng không tự gộp. Đối tác hiện trong "Chờ xác nhận" của màn hình ánh xạ. Nếu chọn khách hàng đó, giá trị hiện tại của khách hàng được giữ, chỉ các ô trống được điền từ dịch vụ.
- Bí mật của dịch vụ (ID ứng dụng, secret, token) được đồng bộ dữ liệu mã hóa khi lưu. Không bao giờ hiện trên màn hình hay ghi vào log.
- Dịch vụ được gọi tối đa 30 lần mỗi phút.

## Misoca
### Cái gì vào đâu
| Misoca | Exment | Nhập | Gửi |
|---|---|---|---|
| Đối tác (取引先) | Khách hàng | Có (chờ xác nhận khi có khách hàng cùng tên) | Có (chỉ tạo mới) |
| Mặt hàng (品目) | Mặt hàng | Có | Có (chỉ tạo mới) |
| Báo giá (見積書) | Báo giá + dòng báo giá | Có | Có (chỉ tạo mới) |
| Hóa đơn (請求書, trừ hóa đơn trong thùng rác) | Hóa đơn + dòng hóa đơn | Có | Có (chỉ tạo mới; trạng thái "đã gửi" và "đã thanh toán" được đồng bộ) |
| Phiếu giao hàng (納品書) | Phiếu giao hàng + dòng giao hàng | Có | Có (chỉ tạo mới) |
| Biên lai (領収書) | — | Không (Misoca không có API) | Không |

### Quy tắc khi nhập
- Số, ngày, tiêu đề và ghi chú được giữ như trong Misoca. Số được lưu cùng bản ghi, nên Exment không cấp số.
- Thuế suất lấy từ loại thuế của Misoca (10%, giảm 8%, 8%, 5%, miễn thuế). Loại thuế không biết thì thuế suất của dòng đó để trống và được ghi lại trong lần chạy.
- Số tiền mỗi dòng và tạm tính, thuế, tổng của chứng từ do Exment tính khi lưu. Nếu tổng khác với Misoca, điều này được ghi lại (việc nhập vẫn tiếp tục). Hãy kiểm tra cách làm tròn.
- PDF của Misoca được giữ làm tệp đính kèm của chứng từ, "Misoca_<số>.pdf". Cùng một PDF không lưu hai lần.
- Trạng thái hóa đơn lấy từ "đã gửi" và "đã thanh toán" trong Misoca. Nếu trạng thái hiện tại trong Exment cùng nghĩa, trạng thái đó được giữ.

### Cách bắt đầu
1. Đăng ký ứng dụng trên Misoca. URL gọi lại như sau (cũng hiện trên trang plugin):

   `https://<URL của Exment>/admin/sync/oauth/callback/misoca`

2. Trong "Đồng bộ dữ liệu" của Exment, nhấn [+ Misoca], nhập tên, **ID ứng dụng** và **secret**, đánh dấu "Bật" rồi nhấn [Lưu].
3. Mở [Sửa] của kết nối, chọn phạm vi rồi nhấn [Kết nối]. Cho phép trên Misoca.
   - **Read only (import)**: chỉ nhập
   - **Read and write (export too)**: khi gửi từ Exment sang Misoca
4. Trên trang plugin, nhấn [Make the import mappings]. Năm ánh xạ được tạo: đối tác, mặt hàng, báo giá, hóa đơn, phiếu giao hàng.
5. Trên màn hình đồng bộ dữ liệu, chạy [Chạy thử] trước, theo thứ tự: đối tác, mặt hàng, báo giá, hóa đơn, phiếu giao hàng. Kiểm tra số lượng và lỗi rồi nhấn [Đồng bộ ngay].
6. Để tiếp tục nhập định kỳ, đánh dấu "Đồng bộ tự động theo lịch" ở các ánh xạ.

<!-- Ảnh màn hình: trang plugin Misoca (cách bắt đầu, URL gọi lại, [Make the import mappings]) -->

### Gửi sang Misoca
- Kết nối phải được kết nối với "Read and write (export too)". Với "Read only", nút [Gửi] không hiện.
- API của Misoca **chỉ tạo mới**. Bản ghi đã gửi một lần, hoặc đã nhập từ Misoca, sẽ không gửi lại (có ghi chú là đã gửi sang Misoca). Hãy sửa trong Misoca.
- Riêng hóa đơn, trạng thái "đã gửi" và "đã thanh toán" của Misoca có thể được đặt hoặc bỏ theo trạng thái trong Exment. Mục "State" trên trang thử hiện việc sẽ làm (ví dụ "mark as paid").
- Chứng từ cần ngày phát hành mới gửi được. Đối tác và mặt hàng cần có tên.
- Dòng có thuế suất không thuộc loại của Misoca sẽ được tạo với loại mặc định của Misoca (trang thử có ghi chú).

### Cần biết
- Khi Misoca báo gọi quá nhiều, connector chờ theo thời gian Misoca yêu cầu. Khi chạy từ màn hình, connector không chờ lâu mà báo Misoca đang bận. Hãy chờ một chút rồi thử lại.
- Token được tự động làm mới. Nếu không làm mới được, sẽ có thông báo kết nối với Misoca đã hết. Hãy nhấn [Kết nối lại] trên màn hình kết nối.
- Mục "Contacts to check" trên trang plugin dành cho Exment cũ. Từ v7.3.1, hãy dùng "Chờ xác nhận" trên màn hình ánh xạ.
- Nếu trước đây bạn kết nối từ trang plugin trên Exment cũ, sau khi nâng lên v7.3.1 trở lên hãy kết nối lại bằng [Kết nối lại] trên màn hình kết nối. Đồng thời đổi URL gọi lại thành URL ở trên.

<!-- Xác nhận: README của plugin ghi chưa kiểm tra với Misoca thật (tên trường của đối tác, ý nghĩa trạng thái chứng từ, làm tròn). Có hoàn thành trước khi công khai không -->

## freee 会計
### Cái gì vào đâu
| freee | Exment | Nhập | Gửi |
|---|---|---|---|
| Đối tác (取引先) | Khách hàng | Có (chờ xác nhận khi có khách hàng cùng tên) | Có (tạo, cập nhật) |
| Mặt hàng (品目) | Mặt hàng | Có (freee chỉ giữ tên. Mặt hàng cùng tên được liên kết với nó) | Có (tạo, cập nhật) |
| Giao dịch (thu) | Hóa đơn | Chỉ trạng thái thanh toán của giao dịch gửi từ Exment | Có (hóa đơn được gửi thành giao dịch doanh thu. Có thể cập nhật khi chưa có thanh toán) |

- Thay đổi duy nhất trong freee là tạo và cập nhật đối tác, mặt hàng và giao dịch. Không đăng ký thanh toán, không xóa gì.
- Khi nhập, bản ghi đã liên kết trong Exment giữ giá trị hiện tại; chỉ các ô trống được điền.
- Mục bị xóa trong freee không bị xóa trong Exment.

### Quy tắc khi gửi hóa đơn
- Dùng tài khoản "売上高" (doanh thu). Nếu công ty không có, không gửi được.
- Mã thuế lấy từ loại thuế của công ty (doanh thu chịu thuế 10% và giảm 8%). Nếu không có loại phù hợp, không gửi được.
- Mỗi dòng được gửi với số tiền đã gồm thuế. Nếu làm tròn khiến tổng lệch, dòng lớn nhất được điều chỉnh (tổng giữ như trong Exment). Trang thử có ghi chú.
- Trang thử hiện số quản lý, ngày phát sinh, số dòng và tổng (gồm thuế).
- Giao dịch đã có thanh toán trong freee (kể cả một phần) sẽ không bị sửa từ Exment. Hãy sửa trong freee.
- Hóa đơn không có ngày lập, hoặc không có dòng nào có số tiền, thì không gửi được.

### Nhập trạng thái thanh toán
Khi ánh xạ giao dịch được nhập, trạng thái của các hóa đơn gửi từ Exment theo thanh toán trong freee.
- Đã thanh toán xong trong freee → hóa đơn thành đã thanh toán (`paid`).
- Thanh toán một phần → thanh toán một phần (`partially_paid`). <!-- Xác nhận: tên trạng thái hiện trên màn hình (tên hiển thị của "trạng thái" trong bảng hóa đơn của gói bán hàng) -->
- Giao dịch không gửi từ Exment thì không được nhập (có ghi chú trong lần chạy).

### Cách bắt đầu
1. Tạo ứng dụng trên màn hình nhà phát triển của freee app store, với quyền "đọc và ghi". URL gọi lại như sau (cũng hiện trên trang plugin):

   `https://<URL của Exment>/admin/sync/oauth/callback/freee`

2. Trong "Đồng bộ dữ liệu" của Exment, nhấn [+ freee 会計], nhập tên, **Client ID** và **Client Secret**, đánh dấu "Bật" rồi nhấn [Lưu]. Có thể để trống "Company id".
3. Mở [Sửa] của kết nối và nhấn [Kết nối]. Chọn công ty trên freee và cho phép. ID công ty được tự điền.
4. Trên trang plugin, nhấn [Make the mappings]. Ba ánh xạ được tạo: đối tác, mặt hàng, giao dịch (doanh thu).
5. Để nhập, trước tiên xem số lượng bằng [Chạy thử], rồi nhấn [Đồng bộ ngay].
6. Để gửi, dùng [Gửi] trên trang chi tiết của khách hàng, mặt hàng hoặc hóa đơn (gửi khách hàng trước).

<!-- Ảnh màn hình: trang plugin freee (cách kết nối, URL gọi lại, [Make the mappings]) -->

### Cần biết
- Đừng đổi ID công ty sau khi đã kết nối. Nếu đã có bản ghi liên kết với công ty trước, sẽ có thông báo ID công ty khác với lúc kết nối và không dùng được. Hãy đặt lại như cũ hoặc tạo kết nối khác.
- freee giới hạn số lần gọi mỗi ngày theo gói.
- Token được tự động làm mới. Khi mất kết nối, sẽ có thông báo. Hãy nhấn [Kết nối] lại trên màn hình kết nối.

## Sự cố thường gặp
| Sự cố | Cần kiểm tra |
|---|---|
| Không thấy [+ Misoca] hoặc [+ freee 会計] | Đã cài và bật plugin chưa? Đã bật "Đồng bộ dữ liệu" chưa? |
| Trang plugin báo thiếu gói bán hàng (bảng chứng từ) | Đã bật "Bán hàng (CRM / SFA)" trong "Quản lý tính năng" chưa? |
| Thông báo yêu cầu nhập ID và secret trước | Đã nhập và lưu ID ứng dụng (Client ID) và secret (Client Secret) trên màn hình kết nối chưa? |
| Khi kết nối hiện "Dịch vụ không cho phép" | URL gọi lại đăng ký trong ứng dụng của dịch vụ có giống URL ở trên không? |
| Chứng từ bị bỏ qua | Đã nhập đối tác trước chưa? Đối tác có còn đang chờ xác nhận không? |
| Misoca không hiện [Gửi] | Đã kết nối với "Read and write (export too)" chưa? |
| Thông báo yêu cầu gửi đối tác trước | Hãy gửi khách hàng của chứng từ sang dịch vụ trước, hoặc nhập từ dịch vụ |
| Misoca hiện "Không gửi" | Đã gửi sang Misoca trước đó. Hãy sửa trong Misoca |
| freee báo không gửi vì đã có thanh toán | Hãy sửa trong freee |

## Mục liên quan
- [Đồng bộ dữ liệu](/vi/data_sync)
- [Quản lý tính năng](/vi/feature)
- [Plugin](/vi/plugin)
- [Plugin chính thức](/vi/plugin_official)
- [Tác vụ theo lịch](/vi/scheduled_jobs)
