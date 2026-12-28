# Thông tin mật còn lại trong nhật ký thao tác
Trong "Nhật ký thao tác" của các phiên bản Exment cũ có thể còn thông tin mật đáng lẽ phải được che. Trang này giải thích những gì có thể còn lại và những việc cần làm. Trang dành cho quản trị viên hệ thống.

Quản trị viên hệ thống mở được màn hình "Nhật ký thao tác", và những người xem được cơ sở dữ liệu hoặc tệp sao lưu, có thể thấy các thông tin này. **Trên trang web tắt "Sử dụng quản lý quyền", menu dành cho quản trị viên hiện ra với mọi người dùng đã đăng nhập, và tất cả đều xem được cả nhật ký thao tác.** Sau khi cập nhật, thông tin mật được che trong các bản ghi mới. Những người mở được màn hình này không thay đổi, nên trên trang web tắt quản lý quyền, các bản ghi cũ vẫn hiện với mọi người dùng cho đến khi bị xóa. Chúng tôi khuyên bạn bật "Sử dụng quản lý quyền".

## Trang web nào liên quan
| Phiên bản | Những gì có thể còn lại |
|---|---|
| 6.2 trở về trước | Tất cả nội dung ở mục "6.2 trở về trước" bên dưới |
| 7.0, 7.1, 7.2 | Mục "7.0 đến 7.2" bên dưới |
| 7.3.0 đến 7.3.13 | Trang web đã bật "Giữ giá trị đã nhập trong log": URL Webhook của thiết lập thông báo (được che từ 7.3.14) |
| 7.3 | Trang web đã bật "Giữ giá trị đã nhập trong log" và rút ngắn danh sách che (`operation_log.mask_columns`): các thông tin mật đã bị bỏ khỏi danh sách |
| Trang web nâng cấp từ phiên bản cũ | Các bản ghi trước khi cập nhật vẫn giữ những gì phiên bản lúc đó đã ghi |

Sau khi cập nhật lên v6.2.24, v7.0.10, v7.1.7, v7.2.19 hoặc v7.3.22, các bản ghi mới không còn chứa những giá trị trên.

### 6.2 trở về trước
- **Còn nguyên giá trị**
    - Thông tin mật đã lưu ở thiết lập hệ thống, thiết lập đăng nhập, plugin, thiết lập API và thiết lập thông báo: mật khẩu email, khóa riêng của SAML, thông tin mật của OAuth và reCAPTCHA, mật khẩu và khóa của cơ sở dữ liệu hoặc API của plugin, thông tin mật của thiết lập API, URL Webhook
    - Trang web có dùng API: thông tin mật của client (client_secret) và khóa API mà hệ thống bên ngoài gửi mỗi lần lấy token
- **Còn một phần**: một phần mật khẩu của những người có dấu ngoặc kép (") trong mật khẩu, khi họ đăng nhập (kể cả khi gõ sai) hoặc đổi mật khẩu. Mật khẩu không có dấu ngoặc kép không bị ghi lại.

### 7.0 đến 7.2
- Kể cả với thiết lập ban đầu: URL Webhook của thiết lập thông báo
- Chỉ những trang web đã rút ngắn `operation_log.mask_columns` hoặc `operation_log.mask_columns_by_uri` trong `config/exment.php`: các thông tin mật đã bị bỏ khỏi danh sách (mật khẩu email, khóa của API CRUD của plugin, khóa riêng của SAML, thông tin mật của OAuth và reCAPTCHA, thông tin mật được gửi khi lấy token API, v.v.)

## Những việc cần làm, theo thứ tự này
### 1. Cập nhật trước
Hãy cập nhật lên phiên bản mới nhất của dòng bạn đang dùng ([Cập nhật](/vi/update)). **Nếu đổi thông tin mật trước khi cập nhật, thông tin mới lại bị ghi vào nhật ký.**

### 2. Đổi mới thông tin mật
Trong các giá trị nêu trên, hãy đổi mới những giá trị bạn đang dùng.

- Khi đổi thông tin mật hoặc khóa của API, hãy đổi cùng lúc cả ở các hệ thống đang dùng chúng. Nếu không, các hệ thống đó sẽ không kết nối được nữa.
- Hãy phát hành lại URL Webhook ở dịch vụ nhận thông báo.
- Khi đổi khóa của SAML, đăng ký ở nhà cung cấp danh tính (ví dụ Entra ID) cũng thay đổi. Cho đến khi hai bên khớp nhau, có thể không ai đăng nhập được. Hãy hẹn giờ với quản trị viên của nhà cung cấp danh tính và đổi cùng lúc.

### 3. Thông báo cho người dùng (trang web từng dùng 6.2 trở về trước)
Hãy gửi thông báo như sau. Không ai cần cho người khác biết mật khẩu của mình.

> Nếu mật khẩu của bạn có dấu ngoặc kép ("), hãy đổi mật khẩu. Nếu bạn dùng cùng mật khẩu đó cho dịch vụ khác, hãy đổi cả ở dịch vụ đó.

### 4. Xóa nhật ký thao tác cũ
**Trang web từng dùng v7.2.18, v7.1.6, v7.0.9, v6.2.23 trở về trước và đã tắt "Sử dụng quản lý quyền": trước khi xóa**, hãy xem có ai ngoài dự kiến đã lấy bản sao lưu hay không. Trên màn hình "Nhật ký thao tác" ([cách mở](/vi/logs?id=cách-xem)) có thể còn các dòng có đường dẫn chứa `backup/download`. Nếu có, dòng đó là manh mối cho biết ai đã lấy và lấy khi nào. **Tuy nhiên, không có dòng nào không chứng minh được là chưa ai lấy.** Trên trang web tắt quản lý quyền, mọi người đều xóa được nhật ký thao tác, và các dòng đã bị xóa tự động cũng không còn hiện ra. Nếu lo ngại, hãy làm mục "2. Đổi mới thông tin mật" ở trên. Sau khi xóa nhật ký, sẽ không thể biết được nữa.

<span class="red bold">Nhật ký thao tác cho biết ai đã làm gì và khi nào. Nếu công ty cần các bản ghi này, ví dụ để kiểm toán, hãy hỏi người phụ trách trước khi xóa.</span> Nếu muốn giữ lại, hãy xuất ra trước và cất ở nơi có khóa (bản sao đó cũng chứa các giá trị như trên).

**Xóa bằng lệnh (từ 6.2.10, từ 7.0.0)**

~~~
php artisan exment:log-clear --force
~~~

Lệnh này xóa **toàn bộ** nhật ký thao tác, kể cả của ngày hôm đó. Chỉ cần chạy một lần ngay sau khi cập nhật.

**Xóa trên màn hình (khi không dùng được lệnh; từ 6.2.10, từ 7.0.0)**

Cách này xóa toàn bộ nhật ký thao tác đến hết ngày hôm kia, không chỉ các bản ghi chứa thông tin mật. Với trang web lưu nhật ký lâu dài, hãy xuất ra trước.

1. Ở "Tự động xóa nhật ký thao tác" trên màn hình "Nhật ký thao tác", ghi lại thiết lập hiện tại. Khi đang tắt, các mục khác không hiển thị: hãy ghi lại là đang tắt, rồi bật công tắc. Các mục sẽ hiện ra; ghi lại "Thời gian lưu nhật ký (ngày)" và các mục khác (chưa lưu).
2. Bật "Tự động xóa nhật ký thao tác" và đặt "Thời gian lưu nhật ký (ngày)" thành 1. Để trống tất cả các mục "Thứ thực hiện", "Tháng thực hiện", "Ngày thực hiện", "Giờ thực hiện", "Phút thực hiện" rồi lưu (nếu có mục được điền, việc xóa chỉ chạy vào lúc khớp với mục đó). Với mục đang có giá trị, nhấn "×" ở bên phải thì mục đó trở thành trống và hiển thị "Tất cả".
3. Hai ngày sau khi cập nhật, kiểm tra xem các bản ghi đến ngày cập nhật đã mất chưa.
4. Đưa về thiết lập đã ghi lại. Nếu ban đầu là tắt, hãy lưu làm hai lần: (1) vẫn để bật, đưa "Thời gian lưu nhật ký (ngày)" về số ngày đã ghi lại rồi lưu; (2) tắt "Tự động xóa nhật ký thao tác" rồi lưu. Nếu chỉ tắt thì số ngày vẫn là 1, và lần sau khi bật lên, các bản ghi cũ sẽ bị xóa.

Việc xóa tự động được thực hiện khi `php artisan schedule:run` trong cron chạy vào phút 0 của mỗi giờ. Trang web có cron không chạy vào phút 0 (ví dụ chỉ chạy vào phút 15) thì không xóa. Khi đó, trên màn hình "Nhật ký thao tác", hãy nhấn "Lọc", nhập cả ngày bắt đầu và ngày cập nhật vào "Ngày giờ tạo", rồi nhấn "Tìm kiếm". Đánh dấu ô ở đầu bảng, nhấn "▼" ở bên phải "Đã chọn … mục", chọn "Xóa hàng loạt", rồi nhấn "Xác nhận". Mỗi lần chỉ xóa các bản ghi của trang đang hiển thị. Hãy lặp lại cho đến khi không còn bản ghi nào.

Trên trang web 7.3 có dùng "Phát hiện giả mạo nhật ký", đừng dùng "Xóa hàng loạt". Các dòng đã xóa sẽ bị phát hiện là "Bị xóa", và quản trị viên nhận thông báo mỗi đêm. Hãy dùng lệnh ở trên, hoặc cho cron chạy cả vào phút 0 của mỗi giờ và dùng "Tự động xóa nhật ký thao tác". Nếu thông báo đã xuất hiện sau khi xóa hàng loạt, thông báo sẽ dừng khi một trong hai cách này xóa đến ngày của các dòng đã xóa.

**Chỉ xóa một phần bản ghi (khi thao tác trực tiếp được trên MySQL)**

Cách này chỉ xóa các dòng của những màn hình có thể chứa thông tin mật. Hãy ghi thời điểm cập nhật theo giờ hiện trên màn hình "Nhật ký thao tác". Với trang web mà URL không có `admin`, hãy bỏ `admin/`.

~~~sql
-- 1. Sao lưu trước (xong việc thì xóa bản sao lưu này một cách an toàn)
-- 2. Đếm
SELECT COUNT(*) FROM admin_operation_log
WHERE method <> 'GET' AND created_at < '(thời điểm cập nhật)'
AND (path LIKE 'admin/system%' OR path LIKE 'admin/login_setting%' OR path LIKE 'admin/plugin%' OR path LIKE 'admin/api_setting%' OR path LIKE 'admin/notify%' OR path LIKE 'admin/workflow/%/notify%' OR path LIKE 'admin/formpublic/%' OR path LIKE 'admin/oauth/%' OR path LIKE 'admin/meili_setting%');
-- 3. Xóa với cùng điều kiện
DELETE FROM admin_operation_log
WHERE method <> 'GET' AND created_at < '(thời điểm cập nhật)'
AND (path LIKE 'admin/system%' OR path LIKE 'admin/login_setting%' OR path LIKE 'admin/plugin%' OR path LIKE 'admin/api_setting%' OR path LIKE 'admin/notify%' OR path LIKE 'admin/workflow/%/notify%' OR path LIKE 'admin/formpublic/%' OR path LIKE 'admin/oauth/%' OR path LIKE 'admin/meili_setting%');
~~~

- Trong nhật ký của 6.2 trở về trước, một phần của mật khẩu có dấu ngoặc kép còn nằm ở cả các dòng của màn hình đăng nhập và màn hình người dùng. Để xóa cả phần đó, hãy chạy mà không có `AND (path LIKE ...)`: khi đó mọi dòng khác GET đều bị xóa.
- Trên trang web 7.3 có dùng "Phát hiện giả mạo nhật ký", nếu xóa dòng bằng SQL thì quản trị viên nhận thông báo mỗi đêm. Hãy dùng lệnh ở trên.

**Trang web 7.3 có dùng lưu trữ (archive) của "Quản lý log"**

Các bản ghi đã xóa được chuyển vào tệp lưu trữ (`storage/app/log_archive/operation_log/` hoặc S3 đã thiết lập). Hãy xóa cả các tệp đó, hoặc chuyển đến nơi chỉ ít người mở được. Mỗi tháng có một tệp, nên khi xóa tệp thì các bản ghi khác của tháng đó cũng mất.

### 5. Xem lại các bản sao lưu
Tệp sao lưu cũng chứa các giá trị như trên. Hãy xóa những tệp không cần. Với các tệp giữ lại, hãy kiểm tra nơi lưu và những người mở được.

Nếu bạn đang gom nhật ký thao tác ở nơi khác bằng API hoặc bằng cách xuất tệp, hãy xóa cả các bản sao đó, hoặc chuyển đến nơi chỉ ít người mở được.

## Câu hỏi thường gặp
**H. Khi đã đổi thông tin mật, có thể giữ lại nhật ký cũ không?**  
Đ. Với thông tin mật đã đổi, giá trị trong nhật ký cũ không còn dùng được. Hãy quyết định sau khi cân nhắc hai điều: có thể còn một phần mật khẩu, và có người dùng cùng mật khẩu cho dịch vụ khác.

**H. Việc cập nhật có che cả các bản ghi cũ không?**  
Đ. Không. Các bản ghi cũ không thay đổi. Chúng cũng nằm trong các bản sao lưu, nên việc đổi mới thông tin mật là quan trọng nhất.
