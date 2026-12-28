# Tự động hóa
Lấy việc như lưu dữ liệu làm "điều kiện kích hoạt", Exment tự động cập nhật giá trị, tạo dữ liệu, gửi thông báo và gửi tới webhook theo thứ tự bạn đặt.  
Ví dụ, những thao tác tay lặp lại mỗi lần như "khi cơ hội thắng, tạo dữ liệu hợp đồng và thông báo cho người phụ trách" hay "mỗi sáng 9 giờ, đánh dấu dữ liệu đã quá hạn" có thể được tự động hóa.

※Tính năng này dùng được từ Exment v8.0.0.  
※Chỉ quản trị viên hệ thống dùng được.


## Trước tiên: đặt tính năng thành "Sử dụng"
Chỉ cập nhật Exment thì tính năng này vẫn là "không dùng".

1. Đăng nhập bằng quản trị viên hệ thống và mở "Cài đặt: Hệ thống" → "[Quản lý tính năng](/vi/feature)".
2. Ở "Tự động hóa" trong "Tính năng của Exment", bật "Sử dụng" và bấm [Lưu].
3. "Tự động hóa" xuất hiện trong menu "Cài đặt: Hệ thống" (URL là `/automations`).


## Điều quan trọng
- **Tự động hóa chạy với tư cách quản trị viên hệ thống đã tạo nó.** Nó ghi cả vào những bảng mà người lưu dữ liệu không có quyền ghi. Khi người tạo không thể đăng nhập nữa, hoặc không còn là quản trị viên hệ thống, tự động hóa đó sẽ ngừng chạy (lý do hiện trong "Lịch sử chạy").
- **Tự động hóa vừa tạo là "Không dùng".** Hãy kiểm tra bằng "Chạy thử", rồi đặt thành "Dùng" trong danh sách. Cho đến khi là "Dùng", nó không chạy dù điều kiện kích hoạt xảy ra.
- Giá trị của cột mã hóa ([Cột mã hóa](/vi/column_encrypted)) không được gửi ra ngoài bằng webhook (gửi trống, và được ghi lại).


## Danh sách tự động hóa
Mở "Tự động hóa" sẽ thấy danh sách tự động hóa.

![Danh sách tự động hóa](../ja/img/automation/5-list-on.png)

|Mục|Nội dung|
|---|---|
|Tên|Tên của tự động hóa. Bấm vào để mở màn hình sửa.|
|Điều kiện kích hoạt|Khi nào chạy, hiện dưới dạng câu.|
|Lần chạy cuối|Ngày giờ chạy lần cuối và kết quả (Thành công, Thất bại, Không chạy, Định nghĩa sai). Khi chạy thử sẽ hiện "(thử)".|
|Dùng|Bấm để chuyển đổi. Khi đặt thành "Dùng" sẽ có xác nhận.|
|Lịch sử chạy|Mở lịch sử chạy của tự động hóa này.|
|Xóa|Xóa tự động hóa và lịch sử chạy của nó.|

Ở "Nơi nhận webhook" phía dưới màn hình, đăng ký các nơi được phép gửi webhook tới ([Nơi nhận webhook](?id=nơi-nhận-webhook)).


## Tạo tự động hóa
Bấm [Tạo mới] trong danh sách.

![Màn hình tạo tự động hóa](../ja/img/automation/8-builder-saved.png)

Ở "Tạo bằng cách chọn" phía trên bên trái màn hình, chọn điều kiện kích hoạt và hành động từ danh sách. Khi chọn, "Nội dung (JSON)" bên dưới được tạo ra. Khi bấm [Lưu], "Dạng câu" bên phải sẽ cho biết tự động hóa làm gì.

1. Nhập "Tên" (tối đa 200 ký tự).
2. Chọn "Điều kiện kích hoạt" ([Điều kiện kích hoạt](?id=điều-kiện-kích-hoạt)).
3. Thêm hành động bằng [+ Cập nhật giá trị], [+ Tạo dữ liệu], [+ Gửi webhook], [+ Gửi thông báo]. Các hành động chạy lần lượt từ trên xuống (tối đa 20).
4. Bấm [Lưu]. Sau khi lưu vẫn là "Không dùng".

Cũng có thể viết JSON trực tiếp. Khi không đọc được JSON, nó không được lưu và vị trí lỗi sẽ được báo.

![Lỗi JSON](../ja/img/automation/2-json-error.png)

### Điều kiện kích hoạt
Mỗi tự động hóa có một điều kiện kích hoạt.

|Điều kiện kích hoạt|Khi chạy|Những gì cần đặt|
|---|---|---|
|Tạo hoặc cập nhật dữ liệu|Khi dữ liệu của bảng được tạo hoặc cập nhật|Bảng, và "tạo" hoặc "cập nhật" (có thể cả hai)|
|Trạng thái quy trình thay đổi|Khi quy trình chuyển sang một trạng thái|Bảng, trạng thái (nếu không chọn, chạy khi chuyển sang bất kỳ trạng thái nào)|
|Vào giờ cố định|Vào giờ đặt theo cú pháp cron|5 trường: phút, giờ, ngày, tháng, thứ. Ví dụ: `0 9 * * 1-5` là 9:00 các ngày trong tuần|
|Nút trên màn hình dữ liệu|Khi bấm nút hiện trên màn hình dữ liệu|Bảng, tên nút (tối đa 50 ký tự)|

※"Vào giờ cố định" được kiểm tra 5 phút một lần. Có thể chạy trễ tối đa khoảng 5 phút so với giờ đã đặt.  
※"Vào giờ cố định" cần [Task schedule](/vi/additional_task_schedule) chạy (`php artisan schedule:run` mỗi phút bằng cron). Nó hiện trong danh sách [Tác vụ theo lịch](/vi/scheduled_jobs) với tên "Tự động hóa: chạy các mục theo lịch".  
※"Nút trên màn hình dữ liệu" sẽ hỏi xác nhận trước khi chạy. Dù ai bấm, nó vẫn chạy với tư cách quản trị viên hệ thống đã tạo.

### Hành động
|Hành động|Việc làm|
|---|---|
|Cập nhật giá trị|Thay đổi giá trị các cột của dữ liệu kích hoạt. Không dùng được với điều kiện "Vào giờ cố định" (vì không có dữ liệu kích hoạt).|
|Tạo dữ liệu|Tạo một bản ghi trong bảng đã chọn.|
|Gửi thông báo|Gửi email hoặc thông báo của Exment (hoặc cả hai) bằng mẫu email của [mẫu thông báo](/vi/template). Chọn người nhận từ "người đã tạo dữ liệu", "người sửa dữ liệu gần nhất", người dùng, tổ chức, và các cột người dùng, tổ chức của dữ liệu (tối đa 50). Sau khi mở rộng tổ chức v.v., mỗi hành động gửi tối đa 200 người.|
|Gửi webhook|Gửi nội dung đã đặt dưới dạng JSON tới nơi nhận đã đăng ký.|

Khi bật "vẫn tiếp tục khi lỗi" cho một hành động, hành động tiếp theo vẫn chạy dù hành động đó thất bại. Khi tắt (giá trị ban đầu), tự động hóa dừng ở đó.

### Những gì có thể viết trong giá trị
Trong giá trị và nội dung gửi, có thể viết những thứ sau. Mở "Những gì có thể viết" bên phải màn hình để xem tên bảng và tên cột.

|Cách viết|Ý nghĩa|
|---|---|
|`${value:tên cột}`|Giá trị của cột đó trong dữ liệu kích hoạt|
|`${id}`|ID của dữ liệu kích hoạt|
|`${prev:id}`|Kết quả của hành động ngay trước (`id`, `table`, `status` v.v. của dữ liệu đã tạo)|
|`${action.1:id}`|Kết quả của hành động thứ nhất (đếm từ 1)|

Ví dụ: viết "Đã kiểm tra (${id})" thì với dữ liệu có ID 15 sẽ thành "Đã kiểm tra (15)". Cách viết không hiểu được sẽ thành trống.


## Chạy thử
Với "Chạy thử" bên phải màn hình sửa, bạn có thể xem từng hành động sẽ làm gì **mà không thay đổi và không gửi gì cả**. Khi điều kiện kích hoạt là bảng, nhập ID của dữ liệu để thử rồi bấm [Chạy thử].

![Kết quả chạy thử](../ja/img/automation/4-test-run.png)

"Sẽ làm" hiện các giá trị sẽ thay đổi và nội dung sẽ gửi. Kết quả cũng được lưu trong "Lịch sử chạy" với "(thử)".


## Lịch sử chạy
Mở bằng [Lịch sử chạy] trong danh sách hoặc màn hình sửa. Hiện tối đa 50 mục, mới nhất trước. Lịch sử bị xóa sau 90 ngày. Không lưu giá trị, chỉ lưu những gì đã làm.

![Lịch sử chạy](../ja/img/automation/6-runs.png)

Khi tự động hóa không chạy, "Kết quả" sẽ hiện lý do.

|Lý do|Ý nghĩa|
|---|---|
|Không chạy: luồng đang tắt.|Hãy đặt thành "Dùng" trong danh sách.|
|Không chạy: người tạo không thể đăng nhập.|Kiểm tra tài khoản của người tạo, hoặc nhờ quản trị viên hệ thống khác lưu lại.|
|Đã dừng: quá nhiều tự động hóa nối tiếp (tối đa 3 cấp).|Dữ liệu do một tự động hóa tạo ra làm chạy tự động hóa khác, và cứ thế vượt quá 3 cấp.|
|Đã dừng: quá nhiều lần chạy từ một kích hoạt (tối đa 20).|Số tự động hóa chạy từ một lần kích hoạt quá nhiều.|
|Đã dừng: cùng luồng sẽ chạy lại trên cùng dữ liệu.|Đã ngăn tự động hóa tự chạy lại chính nó nhiều lần.|


## Nơi nhận webhook
"Gửi webhook" chỉ gửi được tới các nơi nhận đã đăng ký ở phía dưới màn hình danh sách (tối đa 20). Không thể viết URL trực tiếp trong tự động hóa.

|Mục|Nội dung|
|---|---|
|Tên|Nhập bằng chữ, số và `_`. Tự động hóa chọn nơi nhận bằng tên này.|
|URL|Chỉ đăng ký được URL `https://` không phải địa chỉ nội bộ (như địa chỉ riêng).|
|Chuỗi bí mật để ký|Khi nhập, nội dung gửi đi sẽ được ký (header `X-Exment-Signature`). Bên nhận có thể kiểm tra rằng nó đến từ Exment. Sau khi lưu sẽ không hiển thị lại. Lưu trống thì giữ chuỗi cũ.|

Khi xóa một nơi nhận, các tự động hóa dùng tên đó sẽ không gửi được nữa.


## Giới hạn
|Mục|Giới hạn|
|---|---|
|Hành động của một tự động hóa|20|
|Giá trị của một hành động|100|
|Độ dài của một giá trị|5.000 ký tự|
|Chuỗi tự động hóa nối tiếp|3 cấp|
|Số lần chạy từ một kích hoạt|20|
|Người nhận thông báo|50 trong một hành động (200 người sau khi mở rộng)|
|Nơi nhận webhook|20|
|Lịch sử chạy|90 ngày (màn hình hiện 50 mục mới nhất)|
