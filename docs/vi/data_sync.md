# Đồng bộ dữ liệu
Nhập dữ liệu của dịch vụ khác vào bảng Exment theo lịch. Bạn cũng có thể dùng tính năng này khi chuyển từ dịch vụ khác sang Exment.  
Từ v7.3.1, bạn còn có thể kết nối bằng OAuth, để người dùng quyết định các dữ liệu chưa thể ghép chắc chắn (chờ xác nhận), và gửi dữ liệu Exment sang dịch vụ kia (gửi).  
Trang này dành cho quản trị viên hệ thống cài đặt đồng bộ dữ liệu.

※ Đồng bộ dữ liệu dùng được từ Exment v7.3.0 trở lên. "Kết nối bằng OAuth", "Chờ xác nhận" và "Gửi" dùng được từ Exment v7.3.1 trở lên.  
※ Ban đầu tính năng này tắt. Quản trị viên hệ thống bật "Đồng bộ dữ liệu" trong "Cài đặt: Hệ thống" > "[Quản lý tính năng](/vi/feature)".  
※ Chỉ quản trị viên hệ thống dùng được.  
※ Phần dành cho từng dịch vụ được thêm bằng plugin (connector). Về connector của Misoca và freee, xem [Connector đồng bộ dữ liệu (Misoca, freee)](/vi/data_sync_connectors).

## Cách hoạt động
Đồng bộ dữ liệu gồm ba phần.

| Phần | Mô tả |
|---|---|
| Connector | Phần trao đổi với dịch vụ kia. Được thêm bằng plugin. Không có connector thì không dùng được đồng bộ dữ liệu |
| Kết nối | Kết nối đến dịch vụ kia. Giữ ID tài khoản, bí mật và token |
| Ánh xạ | Quy định "đơn vị" nào của dịch vụ (ví dụ: đối tác, hóa đơn) vào bảng Exment nào. Một kết nối có thể có nhiều ánh xạ |

- Khi đã nhập một mục, ID của mục đó ở dịch vụ được liên kết với bản ghi Exment. Dù chạy bao nhiêu lần, một mục cũng không thành hai bản ghi.
- Chỉ đọc các mục đã thay đổi ở dịch vụ. Giá trị giống lần trước thì không ghi lại.
- Bản ghi do đồng bộ dữ liệu ghi sẽ không gửi thông báo.

## Mở màn hình đồng bộ dữ liệu
1. Đăng nhập bằng quản trị viên hệ thống.
2. Mở "Cài đặt: Hệ thống" > "Đồng bộ dữ liệu" (URL là `/sync`).

![màn hình đồng bộ dữ liệu (danh sách có một kết nối và hai ánh xạ)](../img/data_sync/vi_01_list.png)

Phía trên màn hình có nút cho từng connector dùng được (ví dụ [+ Misoca]). Nếu không có nút và hiện "Không có connector.", hãy cài plugin connector.

## Tạo kết nối
1. Trên màn hình đồng bộ dữ liệu, nhấn nút của connector.
2. Nhập các mục sau.

   | Mục | Nội dung |
   |---|---|
   | Tên | Tên để phân biệt trên màn hình (tối đa 100 ký tự) |
   | (Cài đặt của connector) | Khác nhau theo connector. Các cài đặt không bí mật |
   | (Bí mật của connector) | ID ứng dụng, secret, khóa API... Khác nhau theo connector |
   | Bật | "Dùng kết nối này". Khi tắt, đồng bộ theo lịch không chạy |

3. Nhấn [Lưu].
4. Nhấn [Kiểm tra kết nối] trong danh sách và xác nhận hiện "Đã kết nối.".

### Bí mật
- Bí mật được mã hóa khi lưu. Sau khi lưu, không bao giờ hiện trên màn hình hay ghi vào log. Màn hình chỉ hiện "Đã đặt (không hiện)" hoặc "Chưa đặt".
- Để thay đổi, nhập giá trị mới rồi lưu. Nếu lưu khi ô để trống, giá trị hiện tại được giữ. Để xóa, đánh dấu "Xóa" rồi lưu.
- Nếu chưa đặt `DATA_ENCRYPTION_KEYS` (khóa mã hóa) trong `.env`, bí mật được mã hóa bằng `APP_KEY`. `APP_KEY` có trong bản sao lưu, nên có thể đọc bí mật từ bản sao lưu. Màn hình sẽ hiện thông báo màu vàng. Chúng tôi khuyên nên đặt `DATA_ENCRYPTION_KEYS`. <!-- Xác nhận: có thêm liên kết đến trang giải thích DATA_ENCRYPTION_KEYS (mã hóa cột) không -->

## Kết nối bằng OAuth (v7.3.1 trở lên)
Với connector dùng OAuth 2.0 (Misoca, freee...), bạn kết nối từ màn hình kết nối. Các bước giống nhau cho mọi connector.

1. Phần "Kết nối (OAuth)" của màn hình kết nối hiện **URL gọi lại**.

   `https://<URL của Exment>/admin/sync/oauth/callback/<khóa của connector>`

   (ví dụ `.../callback/misoca` cho Misoca, `.../callback/freee` cho freee. Nếu URL màn hình quản trị không kết thúc bằng `/admin`, hãy dùng tên đó)
2. Tạo ứng dụng ở dịch vụ kia và đăng ký URL gọi lại này làm "URI chuyển hướng".
3. Nhập ID ứng dụng (Client ID) và secret mà dịch vụ cấp vào kết nối, rồi nhấn [Lưu]. Nếu hiện "Hãy lưu kết nối trước, rồi kết nối.", hãy lưu trước.
4. Mở [Sửa] của kết nối đã lưu. Ở dưới, chọn phạm vi cần xin phép (ví dụ "chỉ đọc" hoặc "đọc và ghi"), rồi nhấn [Kết nối].
5. Màn hình chuyển sang dịch vụ kia. Đăng nhập và cho phép ứng dụng.
6. Quay lại Exment, hiện "Đã kết nối.". Màn hình kết nối hiện "Đã kết nối: … (phạm vi: …)".

!["Kết nối (OAuth)" trên màn hình kết nối (URL gọi lại, thời điểm kết nối, ô chọn phạm vi, nút (Kết nối))](../img/data_sync/vi_02_connect_freee.png)

- Token được mã hóa khi lưu, giống bí mật. Không lưu vào phần cài đặt.
- Hãy cho phép trong vòng 10 phút sau khi nhấn [Kết nối], và làm đến cuối trên cùng một trình duyệt.
- Khi muốn đổi phạm vi, hoặc khi mất kết nối, nhấn [Kết nối lại].

## Tạo ánh xạ
1. Trên màn hình đồng bộ dữ liệu, nhấn [+ Thêm ánh xạ] của kết nối.
2. Chọn "Đơn vị của dịch vụ" và "Bảng Exment" (màn hình tải lại khi chọn).
3. Đặt các mục sau rồi nhấn [Lưu].

| Mục | Mô tả |
|---|---|
| Tên | Tên của ánh xạ (tối đa 100 ký tự) |
| (Cài đặt của connector) | Một số connector có cài đặt riêng cho từng ánh xạ |
| Ánh xạ trường | Chọn cột cho từng trường của dịch vụ. Cột cùng tên được chọn sẵn. Trường không chọn sẽ không được nhập. Người dùng được ghép theo email. Khi connector tự ghi bản ghi (Misoca, freee...), phần này không hiện |
| Hướng | Chỉ "Nhập (dịch vụ → Exment)". Để gửi, dùng "Gửi từ Exment" ở dưới |
| Khoảng thời gian | Mỗi 15, 30, 60, 180, 720 hoặc 1440 phút |
| Khi thay đổi ở cả hai bên | "Dịch vụ thắng (ghi đè thay đổi trong Exment)", "Exment thắng (không ghi đè thay đổi trong Exment)", "Bản mới hơn" |
| Khi bị xóa ở dịch vụ | "Chỉ đánh dấu (giữ dữ liệu trong Exment)", "Xóa cả dữ liệu trong Exment (vào thùng rác)". Với "Mỗi ngày một lần tìm mục đã xóa", mỗi ngày tìm một lần các mục đã bị xóa ở dịch vụ |
| Khác | "Giữ thời gian tạo và cập nhật như dịch vụ", "Đồng bộ tự động theo lịch" |

![màn hình ánh xạ (đơn vị, bảng, ánh xạ trường, khoảng thời gian, quy tắc)](../img/data_sync/vi_04_mapping_invoices.png)

- Giá trị không đọc được (người dùng không có trong Exment, ngày không hợp lệ...) được để trống và ghi lại trong lần chạy.
- Nếu mục của dịch vụ có tệp đính kèm, chúng được lưu làm tệp đính kèm của bản ghi. Tệp cùng tên không thêm hai lần.
- Với ánh xạ mà connector tự ghi bản ghi (Misoca, freee...), quy tắc "Khi thay đổi ở cả hai bên" không được dùng. Bản ghi đã thay đổi trong Exment được xử lý theo quy tắc của connector (xem [Connector đồng bộ dữ liệu (Misoca, freee)](/vi/data_sync_connectors)).

## Chạy thử và đồng bộ
Mỗi dòng ánh xạ trong danh sách có các nút.

| Nút | Việc làm |
|---|---|
| [Chạy thử] | Đi qua các mục mà không ghi gì. Bạn thấy số mục thêm, cập nhật, không đổi, và mục không ghi được (kèm lý do). Đọc tối đa 1.000 mục |
| [Đồng bộ ngay] | Nhập ngay |
| [Bảng đối chiếu (CSV)] | Tải CSV gồm ID ở dịch vụ, URL ở dịch vụ, ID Exment, URL Exment và thời điểm mục bị xóa ở dịch vụ. Dùng để đối chiếu URL cũ và URL mới khi chuyển đổi |

**Lần đầu, hãy luôn chạy [Chạy thử] trước khi nhấn [Đồng bộ ngay].**

Màn hình chuyển sang trang của lần chạy. Trong khi chạy, tải lại trang để xem tiến độ.

| Số | Ý nghĩa |
|---|---|
| Đã thêm | Bản ghi mới |
| Đã cập nhật | Bản ghi được ghi lại |
| Không đổi | Giống lần trước nên không ghi |
| Bỏ qua (Exment thắng) | Đã đổi trong Exment nên không nhập, theo quy tắc |
| Chờ xác nhận | Đang chờ người quyết định (xem "Chờ xác nhận" ở dưới) |
| Đã xóa ở dịch vụ (đánh dấu) | Đã bị xóa ở dịch vụ nên được đánh dấu |
| Đã xóa | Đã bị xóa ở dịch vụ nên được đưa vào thùng rác |
| Lỗi | Không ghi được. "Không nhập được hoặc cần sửa tay" hiện ID ở dịch vụ và lý do |

![trang của một lần chạy (bảng số và "Không nhập được hoặc cần sửa tay")](../img/data_sync/vi_06_run_invoices.png)

- Lần chạy kết thúc với "Thành công", "Lỗi một phần" hoặc "Thất bại".
- Mục không ghi được sẽ được đọc lại ở lần chạy sau.
- Mỗi ánh xạ chỉ chạy một lần một lúc. Nếu nhấn khi đang chạy, hiện "Ánh xạ này đang chạy.".
- Mỗi lần chạy giữ tối đa 500 lý do.

## Chạy theo lịch
1. Đánh dấu "Đồng bộ tự động theo lịch" ở ánh xạ và chọn "Khoảng thời gian".
2. Xác nhận "Bật" đã được đánh dấu ở kết nối.

- Đồng bộ theo lịch chạy các ánh xạ đã đến giờ, mỗi 5 phút. Cron của máy chủ (`schedule:run`) phải đang chạy. Màn hình "[Tác vụ theo lịch](/vi/scheduled_jobs)" hiện mục đồng bộ dữ liệu.
- Mỗi lần chạy được chia thành từng phần 200 mục và chạy trên hàng đợi. Nếu không có worker hàng đợi (`QUEUE_CONNECTION=sync`), lần chạy chạy đến hết bên trong trang hoặc lệnh. Khi đó, trang mà bạn đã nhấn [Đồng bộ ngay] sẽ phải chờ đến khi chạy xong. Khi có nhiều mục, chúng tôi khuyên nên chạy worker hàng đợi (xem [Thực hiện trễ xử lý thông báo](/vi/additional_queue)).
- Khi thất bại liên tiếp, thời gian chờ đến lần chạy sau dài hơn (tối đa một ngày). Trở lại bình thường khi chạy thành công.
- Khi lần chạy kết thúc với "Thất bại" hoặc "Lỗi một phần", quản trị viên hệ thống nhận thông báo (chuông). Với chạy thử, chỉ gửi khi "Thất bại".
- Cũng có thể chạy bằng lệnh: `php artisan exment:sync` (chạy các ánh xạ đã đến giờ).

## Chờ xác nhận (v7.3.1 trở lên)
Khi connector không thể biết chắc một mục có phải là bản ghi đã có hay không, nó không tự gộp: mục đó **chờ xác nhận**.  
Ví dụ: trong Exment đã có khách hàng cùng tên với một đối tác của dịch vụ.

1. Trên màn hình đồng bộ dữ liệu, mở [Sửa] của ánh xạ.
2. "Chờ xác nhận (số lượng)" ở dưới hiện các mục đang chờ.
3. Chọn "Quyết định" cho từng mục.

   | Lựa chọn | Ý nghĩa |
   |---|---|
   | Để sau | Chưa quyết định bây giờ |
   | `#ID tên` | Là bản ghi này trong Exment |
   | Tạo mới | Là một mục khác: tạo bản ghi mới |

4. Nhấn [Lưu]. Hiện "Đã quyết định :count mục. Lần chạy tiếp theo sẽ ghi chúng.".
5. Nhấn [Đồng bộ ngay] hoặc chờ theo lịch. Các mục đã quyết định được ghi và rời khỏi danh sách.

!["Chờ xác nhận" trên màn hình ánh xạ (các mục và ô chọn "Quyết định")](../img/data_sync/vi_05_reviews_misoca.png)

- Mục đã quyết định hiện "Đã quyết định" cho đến lần chạy sau.
- Sau khi quyết định, lần chạy sau đọc lại ánh xạ từ đầu. Mục có giá trị giống lần trước là "Không đổi" và không ghi lại.
- Chạy thử có đếm số mục chờ xác nhận nhưng không thêm vào danh sách.
- Khi chọn một bản ghi đã có trong Exment, việc ghi gì phụ thuộc connector. Với Misoca và freee, giá trị hiện tại của bản ghi được giữ, chỉ các ô trống được điền từ dịch vụ.

## Gửi từ Exment (v7.3.1 trở lên)
Gửi từng bản ghi Exment sang dịch vụ kia. **Bản ghi chỉ được gửi khi người dùng kiểm tra rồi nhấn [Gửi].** Không gửi tự động.

1. Mở trang chi tiết của bản ghi cần gửi.
2. Ở góc trên bên phải, chọn [Gửi] > "Gửi đến "tên ánh xạ"".
3. Trang thử hiện ra. **Lúc này chưa gửi gì.** Hãy kiểm tra:
   - Việc sẽ làm: "Tạo mới", "Cập nhật bản ghi trong dịch vụ", "Không thay đổi", "Không gửi", "Chờ xác nhận"
   - Tóm tắt nội dung gửi (tùy connector)
   - Ghi chú màu vàng (lý do không gửi được, điều cần chú ý)
4. Nếu đúng, nhấn [Gửi]. Màn hình quay lại bản ghi và hiện thông báo như "Đã gửi (đã tạo mới trong dịch vụ).".

![nút (Gửi) trên trang chi tiết bản ghi, với menu đang mở](../img/data_sync/vi_07_record_send.png)
![trang thử ("Tạo mới", bảng tóm tắt, nút (Gửi))](../img/data_sync/vi_08_export_try_misoca.png)

- Nút [Gửi] chỉ hiện khi là "Tạo mới" hoặc "Cập nhật bản ghi trong dịch vụ".
- Bản ghi đã gửi giữ ID ở dịch vụ. Từ lần thứ hai, bản ghi trong dịch vụ được cập nhật (không tạo lại). Nếu giá trị giống lần gửi trước, không gửi.
- Bản ghi đã nhập cũng giữ ID ở dịch vụ. Gửi sẽ cập nhật bản ghi trong dịch vụ.
- Nếu dịch vụ sắp tạo lại bản ghi đã gửi trước đó, việc gửi dừng lại ("Đã dừng: bản ghi đã được gửi trước đó và dịch vụ sẽ tạo lại lần nữa.").
- Mỗi bản ghi chỉ gửi được một lần một lúc.
- Các lần thử và gửi được giữ như lần chạy của ánh xạ ("Lần chạy cuối" trên màn hình đồng bộ dữ liệu).

### Khi nào nút [Gửi] hiện
- Bạn đăng nhập bằng quản trị viên hệ thống.
- Đồng bộ dữ liệu đang bật.
- Bảng của bản ghi có ánh xạ, và connector của nó gửi được. Nút vẫn hiện cả khi "Đồng bộ tự động theo lịch" của ánh xạ đang tắt.
- Connector không báo hiện không gửi được (ví dụ Misoca chỉ được phép đọc).

## Những gì không làm được
- Hướng của ánh xạ chỉ là "Nhập". Exment không gửi bản ghi theo lịch. Bản ghi được gửi từng cái một, khi người dùng nhấn nút.
- Nhập hay gửi được gì, vào đâu, tùy connector.

## Nhật ký
- Các thay đổi và lần chạy trên màn hình đồng bộ dữ liệu được ghi vào nhật ký thao tác của [Log](/vi/logs).
- Kết quả từng lần chạy mở từ "Lần chạy cuối" trên màn hình đồng bộ dữ liệu.

## Sự cố thường gặp
| Sự cố | Cần kiểm tra |
|---|---|
| Menu không có "Đồng bộ dữ liệu" | Bạn có phải quản trị viên hệ thống? Đã bật "Đồng bộ dữ liệu" trong "Quản lý tính năng"? |
| Hiện "Không có connector." | Đã cài và bật plugin connector chưa? |
| Hiện "Không kết nối được: …" | ID, secret, URL có đúng không? Với OAuth, đã kết nối chưa? |
| Hiện "Không thể xác nhận việc kết nối" | Đã quá 10 phút sau khi nhấn [Kết nối]? Có làm đến cuối trên cùng trình duyệt? Hãy nhấn [Kết nối] lại |
| Hiện "Dịch vụ không cho phép" | Đã nhấn "Cho phép" ở dịch vụ chưa? URI chuyển hướng của ứng dụng có giống URL gọi lại không? |
| Không chạy theo lịch | "Đồng bộ tự động theo lịch" và "Bật" của kết nối đã được đánh dấu? Cron của máy chủ có chạy? Có thất bại liên tiếp khiến thời gian chờ dài hơn? |
| Mục chờ xác nhận không giảm | Sau khi chọn "Quyết định" và nhấn [Lưu], đã chạy đồng bộ chưa? |
| Không thấy nút [Gửi] | Xem "Khi nào nút [Gửi] hiện" ở trên |
| Hiện "Giống lần gửi trước: không gửi." | Giá trị chưa thay đổi từ lần gửi trước |
| Hiện "Chưa đặt khóa mã hóa (DATA_ENCRYPTION_KEYS)" | Hãy đặt `DATA_ENCRYPTION_KEYS` trong `.env` |

## Mục liên quan
- [Connector đồng bộ dữ liệu (Misoca, freee)](/vi/data_sync_connectors)
- [Quản lý tính năng](/vi/feature)
- [Tác vụ theo lịch](/vi/scheduled_jobs)
- [Log](/vi/logs)
- [Plugin](/vi/plugin)
- [Nhập / xuất dữ liệu](/vi/data_import_export)
