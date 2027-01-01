# Bảng tùy chỉnh
Trong Exment, dữ liệu được đưa vào "bảng tùy chỉnh" (bảng) để quản lý. Với mỗi thứ muốn quản lý, như khách hàng, báo giá, công việc, bạn tạo một bảng.  
Trang này giải thích cách tạo, sửa, xóa bảng và các thiết lập của từng bảng (chức năng dùng được với dữ liệu, quyền, v.v.).

- Khi tạo bảng lần đầu: vui lòng làm theo [Ví dụ: tạo bảng khách hàng](?id=example-customer-table) ở dưới. Thứ tự của toàn bộ công việc có ở trang [Quy trình cho đến khi bắt đầu sử dụng](/vi/start_flow).
- Các thiết lập dùng nhiều cột, như kiểm tra trùng lặp hay câu chữ hiện ở gợi ý tìm kiếm: vui lòng xem "Thiết lập mở rộng" ở dưới.

<!-- mv:tables -->
**Xem video (47 giây)**  
Cách tạo bảng, lấy nhà cung cấp làm ví dụ.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/tables_en.webp" width="1280" height="720" aria-label="Bảng tùy chỉnh" style="max-width:100%;height:auto"><source src="/media/howto/tables_x.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="vi" label="Tiếng Việt" src="/docs/media/howto/tables_vi.vtt?v=b1" default></video>

<small>Giọng đọc: tiếng Anh, Kokoro (giọng tổng hợp), có phụ đề tiếng Việt. Dữ liệu và tên trên màn hình là giả định.</small>
<!-- /mv:tables -->

## Quan hệ giữa bảng, cột, biểu mẫu và view

![Quan hệ giữa bảng, cột, biểu mẫu, view và dữ liệu](img/table/fig-table-parts.webp)

Trong bảng có các cột. Dữ liệu nhập bằng biểu mẫu được xem trong view.

- **Biểu mẫu tùy chỉnh**: màn hình nhập. Bạn thiết lập hiển thị cột nào và sắp xếp ra sao.
- **Cột tùy chỉnh**: các mục như tên, điện thoại, người phụ trách. Bạn thiết lập loại và quy tắc nhập của từng mục.
- **Dữ liệu**: từng khách hàng. Tệp đính kèm, bình luận và lịch sử cũng có thể được lưu theo từng dữ liệu.
- **View tùy chỉnh**: màn hình danh sách. Bạn thiết lập hiển thị cột nào, theo điều kiện nào.

<a id="example-customer-table"></a>

## Ví dụ: tạo bảng khách hàng
Ví dụ này tạo bảng "Khách hàng" và nhập 1 dữ liệu.

**1. Mở màn hình tạo bảng**

Ở menu bên trái, mở "Cài đặt: Dữ liệu và màn hình" → "Bảng tùy chỉnh", rồi bấm [Tạo mới] ở góc trên bên phải (với site dùng từ phiên bản cũ: "Cài đặt quản trị" → "Bảng tùy chỉnh").

**2. Nhập tên**

| Mục | Giá trị nhập |
| --- | --- |
| Tên bảng (chữ và số) | `customer` (không đổi được về sau) |
| Tên hiển thị bảng | `Khách hàng` |

**3. Đưa vào menu rồi lưu**

Kéo màn hình xuống dưới, đặt "Thêm vào menu" thành YES rồi bấm [Lưu]. Các mục khác có thể để nguyên.  
Sau khi lưu, màn hình "Cài đặt cột tùy chỉnh" sẽ mở ra.

**4. Thêm cột**

Bấm [Tạo mới] ở góc trên bên phải và thêm lần lượt từng cột dưới đây.  
**Với mọi cột, hãy đổi "Thêm vào chế độ xem mặc định" thành YES** (lúc đầu là NO). Đây là thiết lập để cột hiện ở màn hình danh sách. "Thêm vào biểu mẫu mặc định" đã là YES từ đầu nên hãy để nguyên.

| Tên cột (chữ và số) | Tên hiển thị cột | Loại cột | Thiết lập khác |
| --- | --- | --- | --- |
| `customer_name` | Tên khách hàng | Văn bản một dòng | Đặt "Bắt buộc", "Chỉ mục tìm kiếm" và "Đối tượng tìm kiếm tự do" thành YES |
| `tel` | Số điện thoại | Văn bản một dòng | |
| `owner` | Người phụ trách | Người dùng | Đặt "Chỉ mục tìm kiếm" và "Hiển thị nút "Tôi phụ trách"" thành YES |

- Chỉ mục tìm kiếm: cột đặt YES dùng được khi tìm kiếm, và trong điều kiện, sắp xếp của view.
- Đối tượng tìm kiếm tự do: cột đặt YES tìm được bằng cách nhập chữ vào thanh tìm kiếm. Mục này hiện ra khi đặt "Chỉ mục tìm kiếm" thành YES.

**5. Nhập 1 dữ liệu**

Mở "Khách hàng" ở menu bên trái và bấm nút tạo mới ở góc trên bên phải. Nhập "Công ty Mẫu" vào tên khách hàng, "03-0000-0000" vào số điện thoại, bấm [Tôi phụ trách] ở người phụ trách, rồi bấm [Lưu].  
Danh sách có thêm 1 dòng là hoàn tất.

※Nếu "Khách hàng" không hiện ở menu bên trái, hãy tải lại trình duyệt.

**Việc làm tiếp theo**

Hãy dùng bảng "Khách hàng" và tiếp tục theo thứ tự sau.

1. Tìm hiểu các loại cột và thiết lập: [Cột tùy chỉnh](/vi/column)
2. Đổi cách hiển thị danh sách: [View tùy chỉnh](/vi/view)
3. Tìm dữ liệu đã đăng ký: [Tìm kiếm](/vi/search)
4. Đưa dữ liệu Excel hoặc CSV vào cùng lúc: [Nhập / xuất dữ liệu](/vi/data_import_export)
5. Quyết định ai được sử dụng: [Tổng quan về vai trò và quyền](/vi/permission) → [Người dùng](/vi/user) → [Nhóm vai trò](/vi/role_group)

## Danh sách
Bấm "Bảng tùy chỉnh" trong menu.  
Danh sách các bảng tùy chỉnh đang có hiện ra.  

![Màn hình bảng tùy chỉnh](../img/table/table_grid.png)

※"Thông tin cơ bản", "Người dùng", "Tổ chức", "Mẫu thông báo", "Lịch sử gửi email", "Tin tức"  
Các bảng này có sẵn từ lúc cài đặt Exment.  
Các bảng được nhập bằng template cũng hiện trong danh sách này.  

## Tạo mới

- Bấm nút [Tạo mới] ở góc trên bên phải của màn hình danh sách.
![Màn hình bảng tùy chỉnh](../img/table/table_new1.png)  
  
- Màn hình tạo bảng hiện ra, hãy nhập các mục cần thiết. Giải thích về các mục có ở "Chi tiết các mục thiết lập" dưới đây.
![Màn hình bảng tùy chỉnh](../img/table/table_new2.png)

## Chi tiết các mục thiết lập

#### Table name (alphanumeric) (Tên bảng - chữ và số) ※Bắt buộc
- Là tên của bảng. (Ví dụ: user , information , estimate )  
- Chữ và số đặt ở đây được dùng cho URL khi mở bảng, v.v. (Ví dụ: http(s)://(URL của Exment)/data/user)  
- Dùng được chữ cái, chữ số half-width và các ký hiệu "-", "_".
- Không dùng được tên bảng đã dùng cho bảng khác.  
- Tên bảng trong vòng 30 ký tự, và ký tự đầu phải là chữ cái.  
- Chỉ đặt được khi tạo bảng mới. Sau khi lưu thì không đổi được.  

> ※URL này là của thiết lập tiêu chuẩn không có "/admin" (trang cài mới từ v7.2.1 trở đi). Nếu `ADMIN_ROUTE_PREFIX` trong `.env` có giá trị (trang cài ở phiên bản trước là "admin"), hãy thêm giá trị đó vào sau URL của trang (ví dụ: `http(s)://(URL của Exment)/admin/oauth/token`). Chi tiết vui lòng xem [Thay đổi hoặc xóa "admin" trong URL](/vi/additional_prefix).

![Màn hình bảng tùy chỉnh](../img/table/table_detail1.png)

#### Table display name (Tên hiển thị của bảng) ※Bắt buộc
- Tên hiện trên màn hình. Cũng dùng được tiếng Nhật. (Ví dụ: Người dùng, Tin tức, Báo giá)  

![Màn hình bảng tùy chỉnh](../img/table/table_detail2.png)  

#### Description (Mô tả)
- Phần mô tả về bảng.

![Màn hình bảng tùy chỉnh](../img/table/table_detail3.png)
- Như hình dưới đây, phần mô tả đã nhập hiện ở bên phải tên hiển thị của bảng trên màn hình dữ liệu.  

![Màn hình bảng tùy chỉnh](../img/table/table_detail3_sample.png)

#### Display order (Thứ tự hiển thị)
- Thứ tự hiển thị trên màn hình danh sách thiết lập bảng tùy chỉnh.  
- Hãy nhập số bằng ký tự half-width, hoặc chọn số bằng các nút [-] [+] ở hai bên.

![Màn hình bảng tùy chỉnh](../img/table/table_detail4.png)

#### Color (Màu)
- Đặt màu của bảng. Màu này được dùng cho gợi ý khi tìm kiếm (suggest), v.v.

![Màn hình bảng tùy chỉnh](../img/table/table_detail5.png)

- Khi bấm vào màu hiện tại, màn hình chọn màu hiện ra.

![Màn hình bảng tùy chỉnh](../img/table/table_detail5_choice.png)

#### Icon (Biểu tượng)
- Đặt biểu tượng của bảng. Biểu tượng này hiện ở menu và kết quả tìm kiếm.  

![Màn hình bảng tùy chỉnh](../img/table/table_detail6.png)

- Khi bấm vào biểu tượng hiện tại, màn hình chọn biểu tượng hiện ra.

![Màn hình bảng tùy chỉnh](../img/table/table_detail6_choice.png)

#### Searchable (Cho phép tìm kiếm)
- Đặt xem khi [tìm kiếm](/vi/search.md) từ thanh tìm kiếm, bảng này có là đối tượng tìm kiếm hay không. Giá trị mặc định là YES.  
Khi không muốn bảng hiện trong kết quả tìm kiếm, như với bảng muốn ẩn, hãy đặt NO.


![Màn hình bảng tùy chỉnh](../img/table/table_detail7.png)

#### Use ID for labels (Sử dụng ID trong nhãn)
- Ở các gợi ý tìm kiếm hiện trên thanh tìm kiếm, bạn gắn được ID của dữ liệu vào đầu nhãn. Chi tiết vui lòng xem [Thiết lập cột hiển thị tiêu đề](/vi/table?id=thiết-lập-cột-hiển-thị-tiêu-đề). Giá trị mặc định là NO.  


![Màn hình bảng tùy chỉnh](../img/table/table_detail8.png)

#### Only one can be registered (Chỉ cho phép đăng ký 1 dữ liệu)
- Khi muốn bảng chỉ đăng ký được 1 dữ liệu, không đăng ký nhiều dữ liệu, hãy đặt YES. Giá trị mặc định là NO.  

![Màn hình bảng tùy chỉnh](../img/table/table_detail9.png)

#### Use attachments (Sử dụng tệp đính kèm)
- Khi muốn tải lên được [tệp đính kèm](/vi/data_details) cho dữ liệu của bảng, hãy đặt YES. Giá trị mặc định là YES.  

![Màn hình bảng tùy chỉnh](../img/table/table_detail10.png)

#### Use comments (Sử dụng bình luận)
- Khi muốn viết được [bình luận](/vi/data_details) cho dữ liệu của bảng, hãy đặt YES. Giá trị mặc định là YES.  

![Màn hình bảng tùy chỉnh](../img/table/table_detail11.png)

#### Use data change history (Sử dụng lịch sử thay đổi dữ liệu)
- Khi muốn lưu lại, dưới dạng revision (lịch sử), việc ai đã cập nhật dữ liệu với nội dung thế nào, hãy đặt YES. Giá trị mặc định là YES.  

![Màn hình bảng tùy chỉnh](../img/table/table_detail12.png)

#### Change history version number (Số phiên bản lịch sử thay đổi)
- Khi "Sử dụng lịch sử thay đổi dữ liệu" là YES, hãy nhập bằng số nguyên xem lưu lịch sử thay đổi đến bao nhiêu bản (số phiên bản).  
Nếu nhập "200", ở lần cập nhật thứ 201, lịch sử thay đổi của lần thứ 1 bị xóa. Giá trị mặc định là 100.  

![Màn hình bảng tùy chỉnh](../img/table/table_detail13.png)

#### Optimize list display (Tối ưu hiển thị danh sách)
- Đặt thành YES thì màn hình danh sách dữ liệu hiện ra trước, sau đó các dòng được tải tự động. Với bảng có nhiều dữ liệu hoặc nhiều cột, thời gian cho đến khi màn hình danh sách hiện ra ngắn lại. Giá trị mặc định là NO.
- Đây là thiết lập cho vẽ các dòng sau. Nó không làm giảm số truy vấn đến cơ sở dữ liệu.
- Thiết lập được áp dụng khi mở lại danh sách dữ liệu.

![Tối ưu hiển thị danh sách](../ja/img/table/table_lazy_grid.png)

※Dùng được từ v7.1.0.

#### Editable by all users (Tất cả người dùng đều có thể chỉnh sửa)

> Về tổng quan quyền của bảng, trước tiên vui lòng xem trang [Tổng quan về vai trò và quyền trong Exment](/vi/permission).

- Đặt thành YES thì mọi người dùng đều chỉnh sửa được tất cả dữ liệu của bảng này. Không cần cấp quyền cho từng người dùng nữa. Giá trị mặc định là NO.  

![Màn hình bảng tùy chỉnh](../img/table/table_detail14.png)

#### Visible to all users (Tất cả người dùng đều có thể xem)

- Đặt thành YES thì mọi người dùng đều xem được tất cả dữ liệu của bảng này. Không cần cấp quyền cho từng người dùng nữa. Giá trị mặc định là NO.  

※Khi cài đặt Exment, chỉ bảng "Tin tức" được đặt sẵn "Tất cả người dùng có thể xem" là YES. Đó là để mọi người dùng đều xem được tin tức.  
Mặt khác, chỉ quản trị viên mới chỉnh sửa được tin tức.

![Màn hình bảng tùy chỉnh](../img/table/table_detail15.png)

#### Available to all users (Tất cả người dùng đều có thể tham chiếu)

- Đặt thành YES thì mọi người dùng đều tham chiếu được tất cả dữ liệu của bảng này. Không cần cấp quyền cho từng người dùng nữa. Giá trị mặc định là NO.  

※Nếu chỉ đặt "Tất cả người dùng có thể tham chiếu" là YES, bảng đó không hiện được trên menu hay màn hình danh sách, nhưng tham chiếu được từ các bảng khác.  

Ví dụ: với bảng "Thuế tiêu dùng", không cần cho người dùng thông thường xem màn hình danh sách, nhưng cần cho họ chọn "Thuế tiêu dùng" làm lựa chọn. Với những bảng như vậy, hãy đặt "Tất cả người dùng có thể tham chiếu" là YES.  

![Màn hình bảng tùy chỉnh](../img/table/table_detail16.png)

#### Viewable with permissions of parent data (Có thể xem bằng quyền của dữ liệu cha)

- Đặt thành YES thì xem được dữ liệu bằng quyền của dữ liệu cha (1:n). Tuy nhiên, người dùng phải có quyền với chính bảng này, như quyền xem của người phụ trách. Giá trị mặc định là NO.  

※Tùy chọn này chỉ hiện ở bảng con của quan hệ 1:n.  

※Dù có quyền chỉnh sửa dữ liệu cha, bạn cũng không chỉnh sửa được dữ liệu con. Chỉ xem được.  

![Màn hình bảng tùy chỉnh](../img/table/table_detail19.png)

#### Need Edit permission for parent data (Cần có quyền chỉnh sửa dữ liệu cha)

- Đặt thành YES thì để chỉnh sửa dữ liệu của bảng này, cần có quyền chỉnh sửa dữ liệu cha (1:n). Giá trị mặc định là YES.  

※Tùy chọn này chỉ hiện ở bảng con của quan hệ 1:n.  

![Màn hình bảng tùy chỉnh](../img/table/table_detail20.png)

#### Add to menu (Thêm vào menu)
- Đặt thành YES thì cùng lúc lưu bảng, bảng đó được thêm vào menu. Giá trị mặc định là NO.  

※Mục này chỉ hiện khi tạo bảng mới. Sau khi đã thêm vào menu, khi muốn đổi thiết lập của menu, hãy làm ở màn hình [Menu](/vi/menu.md).  

![Màn hình bảng tùy chỉnh](../img/table/table_detail17.png)

#### Parent menu to add to (Menu cha để thêm vào)
- Mục này hiện ra khi đặt "Thêm vào menu" là YES. Hãy chọn tên menu sẽ là menu cha của menu được thêm.  

Ví dụ: khi tạo bảng mới "Hướng dẫn sử dụng", nếu chọn "Cài đặt quản trị" làm menu cha thì, như trong hình, menu của bảng "Hướng dẫn sử dụng" được tạo ở dưới cùng trong "Cài đặt quản trị".

![Màn hình bảng tùy chỉnh](../img/table/table_detail17_sample.png)
![Màn hình bảng tùy chỉnh](../img/table/table_detail17_sample2.png)

#### Add to notification (Thêm vào thông báo)
- Đặt thành YES thì cùng lúc lưu bảng, thiết lập thông báo được thêm vào. Đó là thiết lập gửi thông báo trong hệ thống cho những người dùng có quyền khi dữ liệu được tạo mới, cập nhật, chia sẻ và khi có bình luận.  

※Mục này chỉ hiện khi tạo bảng mới. Sau khi đã thêm vào thông báo, khi muốn đổi thiết lập của thông báo, hãy làm ở màn hình [Thông báo](/vi/notify.md).  ![Màn hình bảng tùy chỉnh](../img/table/table_detail18.png)

## Lưu
- Khi bấm nút [Lưu], thiết lập được lưu và bảng được tạo theo nội dung đó.

- Khi tạo bảng mới, sau khi lưu, màn hình chuyển sang [màn hình danh sách cột tùy chỉnh](/vi/column.md).  
Hãy đăng ký tiếp các cột tùy chỉnh.

## Chỉnh sửa
- Ở danh sách bảng tùy chỉnh, hãy bấm nút [Chỉnh sửa] của bảng muốn sửa.  
Màn hình chuyển sang màn hình chỉnh sửa, và bạn đổi được thiết lập.  

![Màn hình bảng tùy chỉnh](../img/table/table_edit.png)


## Xóa
<span class="red bold">Khi xóa bảng, toàn bộ dữ liệu trong bảng, kể cả dữ liệu trong thùng rác, cũng bị xóa. Không thể khôi phục từ màn hình.</span> Form, view, thông báo và mục menu của bảng đó cũng bị xóa.

Trước khi xóa, hãy lưu dữ liệu bằng [xuất dữ liệu](/vi/data_import_export) và tạo [bản sao lưu](/vi/backup). Bạn có thể lấy lại bảng bằng cách khôi phục bản sao lưu, nhưng khi đó không chỉ bảng này mà toàn bộ trang sẽ trở về trạng thái lúc sao lưu.

- Khi muốn xóa bảng, trước tiên hãy mở màn hình chỉnh sửa theo cùng các bước như mục "Chỉnh sửa" ở trên.

- Tiếp theo, hãy bấm nút [Xóa] ở góc trên bên phải của màn hình chỉnh sửa.  

![Màn hình bảng tùy chỉnh](../img/table/table_delete.png)  

- Màn hình xác nhận như hình dưới đây hiện ra. Hãy kiểm tra xem có đúng bảng cần xóa không. Nhập `delete me` vào ô văn bản rồi bấm nút [Xác nhận] thì bảng bị xóa.  
**<span style="color: red; ">※Tuy nhiên, không xóa được các loại bảng sau.<br />・Bảng được hệ thống cài đặt sẵn<br />・Bảng đang được đặt làm bảng cha trong quan hệ (relation)<br />・Bảng đang được cột của bảng khác tham chiếu</span>**

![Màn hình bảng tùy chỉnh](../img/table/table_delete2.png)


## Thiết lập mở rộng
Bạn làm được các thiết lập dùng nhiều cột trong bảng (kiểm tra trùng lặp, so sánh giữa các cột, tiêu đề, tự động chia sẻ dữ liệu, v.v.).

- Ở danh sách bảng tùy chỉnh, hãy bấm nút [Cài đặt mở rộng] của bảng muốn thiết lập.  

- Màn hình chuyển sang màn hình thiết lập.

![Màn hình bảng tùy chỉnh](../img/table/table_extended_setting1.png)  



### Thiết lập khóa duy nhất kết hợp
Khi gộp nhiều cột làm khóa duy nhất (tổ hợp không cho phép trùng), lúc đăng ký mới dữ liệu, bạn ngăn được việc cùng một tổ hợp giá trị bị đăng ký hai lần.  

- Hãy chọn 2 đến 3 cột muốn ngăn trùng lặp theo tổ hợp.
- Khi đăng ký mới dữ liệu, nếu ở tất cả các cột đã chọn, giá trị định đăng ký đều giống giá trị đã đăng ký thì sẽ có lỗi.  

Ví dụ: như hình dưới đây, khi đặt "Ngày dự kiến tiếp theo" và "Tên" làm khóa duy nhất, bạn ngăn được việc cùng một tên bị đăng ký nhiều lần cho cùng một ngày dự kiến tiếp theo.  
![Màn hình bảng tùy chỉnh](../img/table/table_extended_setting2.png)

※Khi muốn ngăn trùng lặp chỉ với 1 cột, hãy đặt "Duy nhất" của cột đó là YES trong [thiết lập cột tùy chỉnh](/vi/column.md).

※Với quan hệ 1:N ([xem thiết lập quan hệ của Exment](/vi/relation.md)), khi đặt khóa duy nhất kết hợp cho bảng con, bạn cũng chọn được bảng cha làm 1 trong các khóa duy nhất.  
Làm vậy thì kiểm tra được trùng lặp chỉ trong cùng một dữ liệu cha.

### So sánh 2 cột
Khi tạo mới và cập nhật dữ liệu, hệ thống so sánh 2 cột. Chỉ khi giá trị của các cột hợp với điều kiện đã đặt thì mới lưu được. Khi không hợp, thông báo lỗi hiện ra.  
Dùng được trong các trường hợp như sau.  

- Chỉ lưu được khi "Ngày bắt đầu" bằng hoặc trước "Ngày kết thúc".
-  Chỉ lưu được khi giá trị của "X" lớn hơn hoặc bằng giá trị của "Y".
- Chỉ lưu được khi "Người phụ trách" và "Người xác nhận" khác nhau.

![So sánh 2 cột](../img/table/compare1.png)    

#### Cách xử lý khi chưa nhập
Khi một hoặc cả hai mục chưa nhập, kết quả thay đổi theo điều kiện đã chọn.  
Ở đây, trường hợp lưu được ghi là "true", trường hợp có lỗi ghi là "false".

- **A và B khớp nhau** : true nếu cả hai giá trị đều chưa nhập. false nếu chỉ một trong hai chưa nhập.
- **A và B không khớp nhau** : true nếu chỉ một trong hai giá trị chưa nhập. false nếu cả hai đều chưa nhập.
- **Các điều kiện khác** : <span class="red">Luôn là true.</span> Vì với ngày tháng và số, khi giá trị trống thì thông thường không so sánh được.  
Khi không muốn cho để trống, hãy đặt bắt buộc ở thiết lập cột tùy chỉnh hoặc thiết lập form tùy chỉnh.

#### Cách xử lý theo từng loại cột
- Việc so sánh lớn nhỏ (A lớn hơn B, A nhỏ hơn B, A lớn hơn hoặc bằng B, A nhỏ hơn hoặc bằng B) chỉ làm được với các loại cột sau.
    - Số nguyên
    - Số thập phân
    - Tiền tệ
    - Ngày
    - Giờ
    - Ngày và giờ

- Khi so sánh lớn nhỏ với các loại cột khác, kết quả luôn là true.

- Khi loại của hai cột không giống nhau thì không so sánh lớn nhỏ được (ví dụ "Số nguyên" và "Ngày và giờ"). Khi lưu thiết lập này sẽ không có lỗi hiện ra, vì vậy hãy chọn 2 cột có loại hợp nhau.

#### Khác
- Khi muốn so sánh giá trị của từ 3 cột trở lên, so sánh bằng điều kiện đặc biệt, so sánh dùng giá trị của bảng khác, v.v., hãy tạo [plugin validation](/vi/plugin_quickstart_validate).



### Thiết lập cột hiển thị tiêu đề
Đây là thiết lập quyết định câu chữ (tiêu đề) hiện ở gợi ý của thanh tìm kiếm và ở danh sách lựa chọn được tạo từ giá trị của cột nào.  
  
Ví dụ, giả sử có bảng "Thông tin khách hàng" như dưới đây.  
Bảng thông tin khách hàng có các cột như "Mã khách hàng", "Tên khách hàng", "Số điện thoại", "Địa chỉ email".  
![Thiết lập cột hiển thị tiêu đề](../img/table/label1.webp)    

Khi nhập từ khóa vào thanh tìm kiếm, các gợi ý tìm kiếm hiện ra.  
Giả sử bạn muốn gợi ý này hiện như sau.  
"(Mã khách hàng) (Tên khách hàng)"  
![Thiết lập cột hiển thị tiêu đề](../img/table/label2.webp)    
  
Khi đó, trên màn hình thiết lập mở rộng của bảng tùy chỉnh, bạn đăng ký các cột muốn hiện làm tiêu đề như sau.  
![Thiết lập cột hiển thị tiêu đề](../img/table/label3.png)  
  
Đăng ký như vậy thì khi nhập chữ vào thanh tìm kiếm ở phía trên trang, gợi ý hiện ra như sau.  
Chuỗi gợi ý được xếp theo thứ tự các cột đã đăng ký từ trên xuống trên màn hình thiết lập mở rộng.  
![Thiết lập cột hiển thị tiêu đề](../img/table/label5.png)  
  
Khi muốn hiện cả "Địa chỉ email", hãy thêm cột "Địa chỉ email".  
![Thiết lập cột hiển thị tiêu đề](../img/table/label4.png)  
![Thiết lập cột hiển thị tiêu đề](../img/table/label6.png)  
  
Ngoài ra, trong thiết lập bảng tùy chỉnh có mục "Dùng ID làm nhãn".
![Thiết lập cột hiển thị tiêu đề](../img/table/label7.png)  
Khi đặt thiết lập này là YES, chuỗi "#(id)" được thêm vào đầu nhãn.  
![Thiết lập cột hiển thị tiêu đề](../img/table/label8.png)  

#### Khác
- Khi chưa đăng ký thiết lập cột hiển thị tiêu đề này, giá trị của cột thứ 1 trong thiết lập cột tùy chỉnh được hiện.
- Khi giá trị của cột thứ 1 trong thiết lập cột tùy chỉnh trống, ID được hiện.
- ID chỉ thêm được ở đầu nhãn. Không thêm được vào chỗ khác.  



### Thiết lập tự động chia sẻ dữ liệu

> Về thiết lập chia sẻ dữ liệu, trước tiên vui lòng xem trang [Tổng quan về vai trò và quyền trong Exment](/vi/permission).

Khi lưu dữ liệu, bạn tự động chia sẻ được dữ liệu cho tổ chức và người dùng nằm trong giá trị của cột.  
Dùng được trong các trường hợp như sau.  

- Khi tạo mới dữ liệu "Thông tin hợp đồng", tự động thêm quyền chỉnh sửa cho người dùng được gán ở cột "Người phụ trách chính".  
- Khi cập nhật dữ liệu "Thông tin hợp đồng", tự động thêm quyền xem cho tổ chức được gán ở cột "Tổ chức liên quan".  
- Khi tạo mới dữ liệu "Quản lý công việc", tự động thêm quyền chỉnh sửa cho người dùng được gán ở cột "Người phụ trách".  

※Trước đó, bảng tùy chỉnh cần có cột có loại cột là "Người dùng" hoặc "Tổ chức".

#### Ví dụ  
Khi bảng "Quản lý khách hàng" có các thiết lập cột như sau,

![Màn hình bảng tùy chỉnh](../img/table/table_extended_share3.png)

bạn đặt thiết lập: "Khi tạo mới", thêm quyền "Chỉnh sửa" cho người dùng được gán ở cột "Người phụ trách".
![Màn hình bảng tùy chỉnh](../img/table/table_extended_share1.png)

Sau đó, khi tạo mới dữ liệu có người phụ trách là người dùng "user1",
![Màn hình bảng tùy chỉnh](../img/table/table_extended_share2.png)

dữ liệu này được chia sẻ cho người dùng "user1" với quyền chỉnh sửa.

![Màn hình bảng tùy chỉnh](../img/table/table_extended_share4.png)

#### Cách thiết lập

- ##### Trigger (Thời điểm kích hoạt)
Thời điểm chia sẻ dữ liệu.  
Chọn được "Khi tạo mới" hoặc "Khi cập nhật".  

- ##### Target column (Cột đối tượng)
Người dùng hoặc tổ chức là đối tượng được chia sẻ dữ liệu.

- ##### Target authority (Quyền áp dụng)
Chọn chia sẻ với quyền chỉnh sửa hay quyền xem.


<a id="thiet-lap-đong-bo-chia-se"></a>

#### Đồng bộ cài đặt tự động chia sẻ dữ liệu khi cập nhật
Với thiết lập lúc đầu, khi thời điểm kích hoạt là "Khi cập nhật", dù đổi người dùng, tổ chức ở cột đối tượng, việc chia sẻ cho người dùng, tổ chức có ở đó trước đây không bị xóa và vẫn được chia sẻ.  

![Màn hình bảng tùy chỉnh](../img/table/table_extended_share5.webp)

Khi đổi thiết lập, lúc cập nhật dữ liệu, bạn bỏ được khỏi phần chia sẻ những người dùng, tổ chức không phải là "người dùng, tổ chức đang có ở cột" và "người dùng đã cập nhật".

![Màn hình bảng tùy chỉnh](../img/table/table_extended_share6.webp)

Để làm vậy, hãy đặt "Đồng bộ cài đặt tự động chia sẻ dữ liệu khi cập nhật" ở phần thiết lập tùy chọn là YES.

![Màn hình bảng tùy chỉnh](../img/table/table_extended_share7.png)

Khi đặt YES, những người mà bạn đã chia sẻ thủ công cũng bị bỏ khỏi phần chia sẻ khi cập nhật dữ liệu. Thiết lập này có tác dụng khi "Cài đặt tự động chia sẻ dữ liệu" có ít nhất một dòng có thời điểm kích hoạt là "Khi cập nhật". Người dùng đã cập nhật và các tổ chức của người đó không bị bỏ.


### Thiết lập không cho phép thực hiện từ màn hình

Đặt khi không muốn cho làm từ màn hình các việc tạo mới, chỉnh sửa, xóa dữ liệu và nhập, xuất.  
Khi đặt, nút đó không hiện trên màn hình nữa.  

- Mục "Không cho thay đổi từ màn hình" hiện ra.

![Thiết lập không cho phép thay đổi và thực hiện từ màn hình](../img/table/ignore2.png)  

- Ví dụ thiết lập: khi ẩn "Xuất"

![Thiết lập không cho phép thay đổi và thực hiện từ màn hình](../img/table/ignore3.png)  

![Thiết lập không cho phép thay đổi và thực hiện từ màn hình](../img/table/ignore1.png)  

### Vị trí hiển thị các mục hệ thống trên màn hình dữ liệu

Đặt vị trí hiện các mục hệ thống trên màn hình chỉnh sửa dữ liệu và màn hình chi tiết dữ liệu.  
Chọn được từ "Theo cài đặt hệ thống", "Hiển thị ở trên", "Hiển thị ở dưới", "Ẩn". (Giá trị ban đầu là "Theo cài đặt hệ thống")  
※Vị trí hiển thị của toàn hệ thống đổi được ở thiết lập hệ thống.  

![Vị trí hiển thị các mục hệ thống trên màn hình dữ liệu](../img/table/system_display1.png)  

### Chuyển màn hình khi nhấp vào dòng

Đặt xem khi bấm vào một dòng trên màn hình danh sách dữ liệu thì mở màn hình nào.  
Chọn được từ "Theo giá trị mặc định", "Màn hình chỉnh sửa dữ liệu", "Màn hình chi tiết dữ liệu", "Không chuyển màn hình". (Giá trị ban đầu là "Theo giá trị mặc định")  
※Giá trị mặc định của toàn hệ thống là "Màn hình chi tiết dữ liệu", nhưng đổi được bằng giá trị thiết lập trong .env (`EXMENT_GRIDROW_SELECT_EDIT`, `EXMENT_GRIDROW_SELECT_DISABLED`. [Giá trị thiết lập](/vi/config)).  

![Chuyển màn hình khi nhấp vào dòng](../img/table/row_click1.png)  

### Thiết lập định dạng tiêu đề
> Thiết lập này chỉ hiện khi đã bật [chế độ chuyên gia (expert mode)](/vi/additional_expert).

Dùng biến tham số, bạn đặt được giá trị hiện ở tiêu đề theo dạng tự do.  

- Bật chế độ chuyên gia và mở màn hình thiết lập mở rộng.

- Mục nhập "Chuỗi định dạng" hiện ra.  

![Thiết lập định dạng tiêu đề](../img/table/label_format1.png)  

- Khi hiện giá trị đã lưu trong dữ liệu làm tiêu đề, bạn dùng [biến tham số](/vi/params).  
Ví dụ: với thông tin người dùng, khi hiện "Tên người dùng&lt;admin@admin.admin&gt;"  
${value:user_name}&lt;${value:email}&gt;  
![Thiết lập định dạng tiêu đề](../img/table/label_format2.png)  

- Nhập như vậy thì bạn đặt được mục hiện ở tiêu đề.  
![Thiết lập định dạng tiêu đề](../img/table/label_format3.png)  


#### Khác
- Khi đã đặt thiết lập định dạng hiển thị tiêu đề này, "Thiết lập cột hiển thị tiêu đề" không còn hiệu lực.

## Trang tiếp theo
- **Nếu mới bắt đầu, xem tiếp**: [Cột tùy chỉnh](/vi/column)
