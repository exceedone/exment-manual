# Bán hàng (ExmentCRM, plugin chính thức)
"Bán hàng" là ứng dụng bán hàng chạy trên gói bán hàng của Exment. Trên trang chủ, pipeline và trang cơ hội bán hàng, bạn vừa làm việc vừa xem tiến độ của các cơ hội và các con số. Dữ liệu vẫn nằm trong các bảng thông thường của Exment, nên có thể dùng nguyên các mục, chế độ xem, quyền và API. Miễn phí.  
Trang này dành cho quản trị viên hệ thống cài đặt và thiết lập ứng dụng bán hàng, và cho nhân viên bán hàng dùng hằng ngày.

※Đang chuẩn bị phát hành (0.1.0). Sau khi phát hành, giống các plugin chính thức khác, có thể cài từ "Plugin chính thức miễn phí (đi kèm Exment)" trong "Quản lý tính năng" và từ [Releases trên GitHub](https://github.com/exceedone/exment-plugins/releases) ([Danh sách plugin chính thức và gói](/vi/plugin_official)).

- Mã nguồn và tài liệu: [exceedone/exment-plugins (crm)](https://github.com/exceedone/exment-plugins/tree/main/crm)
- Tên: Exment Plugin CRM（営業）. Tên nội bộ là `ExmentCRM`, URL là `/plugins/exment_crm`.
- Đang phát triển. Hiện có trang chủ, pipeline và trang cơ hội bán hàng. Trang chuyến thăm và theo dõi hôm nay, và trang mục tiêu so với thực tế sẽ có từ phiên bản sau.

## Chức năng
| Màn hình | Chức năng |
| --- | --- |
| Trang chủ | Hiện bằng các ô số liệu: thành công, dự kiến (cả số tiền đã nhân khả năng thành công), mục tiêu so với thực tế, cơ hội đang mở, hoạt động hôm nay, việc theo dõi đã quá hạn, báo giá hết hạn trong 14 ngày, hợp đồng kết thúc trong 60 ngày. Chuyển giữa "Tôi / Nhóm / Tất cả" và "Tháng này / Quý này / Năm nay". Cũng hiện biểu đồ thành công và dự kiến theo tháng, và "Việc hôm nay" |
| Pipeline | Xếp thẻ cơ hội vào các cột theo giai đoạn (Tiếp cận, Đề xuất, Báo giá, Thành công, Thất bại). Kéo thẻ sang cột khác thì giai đoạn thay đổi |
| Trang cơ hội bán hàng | Điểm chính của cơ hội, và dòng thời gian xếp hoạt động, bình luận, thay đổi giai đoạn, báo giá, hợp đồng theo thứ tự mới nhất. Thêm hoạt động, tạo báo giá và hợp đồng |
| Ô trên bảng điều khiển | Có thể đặt ô số liệu tháng này của mình lên bảng điều khiển của Exment |

## Phù hợp với công ty, nhóm nào
- Nơi muốn nhân viên bán hàng và người quản lý cùng xem tiến độ cơ hội và số liệu tháng này, quý này trên cùng một màn hình.
- Nơi muốn chuyển từ quản lý bằng Excel hay danh thiếp sang gom khách hàng, cơ hội, báo giá, hợp đồng vào một chỗ.
- Nơi muốn vận hành bán hàng trên Exment của công ty mình, không tốn chi phí như các dịch vụ chuyên dụng như Salesforce.

## Quy trình công việc
```
Có liên hệ → tạo cơ hội (giai đoạn: Tiếp cận)
  → Đề xuất, báo giá (báo giá được tạo từ trang cơ hội) → chuyển giai đoạn sang "Báo giá"
  → Thành công (kiểm tra ngày thành công và số tiền) / Thất bại (chọn lý do thất bại)
  → Tạo hợp đồng → thêm dần hoạt động và việc theo dõi
Người quản lý: xem mục tiêu so với thực tế, dự kiến, việc theo dõi quá hạn trên trang chủ
```

## Yêu cầu
- Exment 7.3.0 trở lên (PHP 8.2 trở lên)
- [Gói bán hàng](/vi/feature_sales) ("Bán hàng (CRM / SFA)" trong Quản lý tính năng)

## Cách cài đặt
1. Trong "Cài đặt quản trị" → "Quản lý tính năng", bật "Bán hàng (CRM / SFA)" thành "Sử dụng" (các bảng của gói bán hàng được tạo).
2. Trên cùng màn hình, bật "Ứng dụng bán hàng" thành "Sử dụng" (ban đầu ở trạng thái không dùng).
3. Mở "Bán hàng & khách hàng" → "Ứng dụng bán hàng" ở menu bên trái, quản trị viên hệ thống bấm [Thiết lập].

Trên Exment SaaS cũng làm theo cùng các bước. Chi tiết về cách cài plugin, vui lòng xem [Danh sách plugin chính thức và gói](/vi/plugin_official).

### Thiết lập làm gì
- Tạo bảng "Mục tiêu bán hàng" (`crm_target`: tháng, người phụ trách, tổ chức, số tiền mục tiêu).
- Thêm các cột sau vào bảng của gói bán hàng **chỉ khi chưa có**. Nếu đã có cột cùng tên thì cột đó không bị thay đổi. Bấm bao nhiêu lần cũng như nhau.

| Bảng | Cột | Kiểu |
| --- | --- | --- |
| Cơ hội bán hàng (sales_deal) | Ngày thành công (`won_date`), Ngày hành động tiếp theo (`next_action_date`) | Ngày |
| Cơ hội bán hàng (sales_deal) | Lý do thất bại (`lost_reason`), Nguồn (`source`) | Lựa chọn |
| Khách hàng (sales_customer) | Nguồn (`source`) | Lựa chọn |
| Hoạt động (sales_activity) | Trạng thái (Dự kiến / Đã xong) (`status`), Người liên hệ (`contact`) | Lựa chọn, chọn từ bảng |
| Chi tiết báo giá (sales_quote_detail) | Thuế suất (10 / 8 / 0) (`tax_rate`) | Lựa chọn |

- Cột được thêm sẽ nằm ở cuối biểu mẫu của bảng đó.
- Cấp cho nhóm vai trò "Bán hàng" quyền dùng ứng dụng này và bảng mục tiêu (chỉ xem).
- Tạo một lần các thiết lập sao chép "Cơ hội → Báo giá" và "Cơ hội → Hợp đồng" (để mở màn hình tạo mới với cơ hội, khách hàng, tiêu đề đã được điền sẵn).

## Thiết lập ban đầu
1. Đưa người dùng vào nhóm vai trò "Bán hàng". Ai dùng được là do quyền trên các bảng bán hàng quyết định.
2. Khi nhập mục tiêu, nhập số tiền mục tiêu theo tháng vào bảng "Mục tiêu bán hàng". Chỉ nhập người phụ trách là mục tiêu cá nhân, chỉ nhập tổ chức là mục tiêu của tổ chức, để trống cả hai là mục tiêu của công ty.
3. Nếu muốn được báo khi giai đoạn thay đổi, thêm thông báo khi có bình luận vào bảng cơ hội bán hàng (ban đầu không báo).

## Cách sử dụng
### Xem số liệu trên trang chủ

![Trang chủ của ứng dụng bán hàng](../ja/img/plugin_crm/crm_home.png)
1. Mở "Ứng dụng bán hàng" thì trang chủ hiện ra.
2. Ở trên, chọn "Tôi / Nhóm / Tất cả" và "Tháng này / Quý này / Năm nay". Nhóm là những người cùng tổ chức với bạn.
3. Xem số liệu trên các ô. Số liệu chỉ đếm các dòng mà người đó được xem (theo quyền của Exment).

Quy tắc tính số liệu:
- **Thành công (thực tế)**: tổng số tiền của các cơ hội có giai đoạn "Thành công" và ngày thành công nằm trong kỳ đó. Cơ hội không có ngày thành công thì không được đếm.
- **Dự kiến**: các cơ hội chưa kết thúc có ngày dự kiến chốt nằm trong kỳ đó. Trọng số của khả năng thành công là A 80%, B 50%, C 20%.
- **Mục tiêu**: không đếm hai lần. "Tôi" là mục tiêu của mình, "Nhóm" là mục tiêu của tổ chức (nếu không có thì tổng mục tiêu của các thành viên), "Tất cả" là mục tiêu của công ty (nếu không có thì tổng mục tiêu của các tổ chức, nếu cũng không có thì tổng mục tiêu của các người phụ trách).
- Báo giá và hợp đồng của "Tôi" và "Nhóm" được đếm theo người phụ trách của cơ hội liên kết (nếu không có cơ hội thì theo người phụ trách của khách hàng). Báo giá và hợp đồng không liên kết với cái nào chỉ được đếm ở "Tất cả".

### Đổi giai đoạn trên pipeline

![Pipeline](../ja/img/plugin_crm/crm_pipeline.png)
1. Mở "Pipeline". Mọi cơ hội chưa kết thúc đều hiện. Cột Thành công và Thất bại chỉ hiện những cơ hội trong kỳ đã chọn.
2. Có thể lọc theo "Tôi / Nhóm / Tất cả", kỳ và khả năng thành công.
3. Kéo thẻ sang cột khác thì giai đoạn thay đổi. Trên điện thoại hoặc bàn phím, dùng "Đổi giai đoạn" trên thẻ.
   - Khi chuyển sang Thành công, một cửa sổ nhỏ hiện ra để kiểm tra ngày thành công (mặc định là hôm nay) và số tiền.
   - Khi chuyển sang Thất bại, một cửa sổ hiện ra để chọn lý do thất bại.

- Chỉ người có quyền sửa cơ hội đó mới đổi được. Không thể di chuyển cơ hội đang dừng ở quy trình làm việc.
- Lưu ở màn hình nào cũng vậy (kể cả màn hình của Exment, nhập dữ liệu và API), khi giai đoạn thay đổi, cơ hội sẽ có bình luận như "Giai đoạn: Đề xuất → Thành công". Nếu chuyển sang Thành công mà chưa có ngày thành công, ngày hôm nay sẽ được điền vào.

### Thêm hoạt động và báo giá trên trang cơ hội bán hàng

![Trang cơ hội bán hàng](../ja/img/plugin_crm/crm_deal.png)
1. Bấm vào cơ hội trên pipeline hoặc trang chủ.
2. Ở trên hiện các điểm chính (giai đoạn, số tiền, khả năng thành công, ngày dự kiến chốt hoặc ngày thành công, ngày hành động tiếp theo, khách hàng, người phụ trách). Cũng có thể đổi giai đoạn từ đây.
3. Bằng "Thêm hoạt động", nhập loại, ngày giờ, trạng thái, tiêu đề, ghi chú. Nếu không chọn trạng thái, ngày giờ ở tương lai thì là "Dự kiến", đã qua thì là "Đã xong". Khách hàng và người phụ trách (là bạn) được điền tự động.
4. Bấm "Tạo báo giá" hoặc "Tạo hợp đồng" bên phải thì màn hình tạo mới mở ra với cơ hội, khách hàng, tiêu đề (hợp đồng có cả số tiền) đã được điền sẵn. Chưa có gì được tạo cho đến khi lưu.

## Cập nhật và hoàn tác
- Phiên bản mới được cập nhật từ thông báo trong Quản lý tính năng ([Danh sách plugin chính thức và gói](/vi/plugin_official)).
- Khi cập nhật lên phiên bản Exment có thêm bảng hoặc cột cho gói bán hàng, thêm chúng bằng [Cập nhật gói] trong Quản lý tính năng. Nếu gặp vấn đề, có thể quay lại bằng [Hoàn tác lần cập nhật cuối] ([Gói](/vi/pack)).

## Câu hỏi thường gặp
| Vấn đề | Chỗ cần xem |
| --- | --- |
| Menu không hiện "Ứng dụng bán hàng" | Trong Quản lý tính năng, cả "Bán hàng (CRM / SFA)" và "Ứng dụng bán hàng" đều là "Sử dụng" chưa. Người dùng đã ở trong nhóm vai trò "Bán hàng" chưa |
| Số liệu thành công ít hơn mong đợi | Cơ hội thành công mà không có ngày thành công thì không được đếm. Hãy nhập ngày thành công |
| Không di chuyển được thẻ | Có quyền sửa cơ hội đó không. Cơ hội có đang dừng ở quy trình làm việc không |
| Đã đổi giai đoạn mà không có thông báo | Bình luận thay đổi giai đoạn ban đầu không được báo. Hãy thêm thông báo khi có bình luận vào bảng cơ hội bán hàng |
| "Tạo báo giá" mở ra màn hình trống | Có xóa thiết lập sao chép "Cơ hội → Báo giá" không. Bấm thiết lập lại một lần nữa thì sẽ tạo lại |

## Mục liên quan
- [Bán hàng (CRM / SFA)](/vi/feature_sales)
- [Chứng từ (ExmentSales)](/vi/plugin_sales)
- [Gói](/vi/pack)
