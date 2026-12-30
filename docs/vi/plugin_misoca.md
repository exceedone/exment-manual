# Nhập từ Misoca (ExmentMisoca, plugin chính thức)
Plugin này nhập đối tác, mặt hàng, báo giá, hóa đơn và phiếu giao hàng của Misoca vào các bảng của [gói bán hàng](/vi/feature_sales) trong Exment (connector của [Đồng bộ dữ liệu](/vi/sync)). Từ Exment 7.3.1, cũng có thể gửi đối tác, mặt hàng và chứng từ của Exment sang Misoca. Plugin miễn phí.

※Đang chuẩn bị phát hành (0.1.0). Sau khi phát hành, giống các plugin chính thức khác, có thể cài từ "Plugin chính thức miễn phí (đi kèm Exment)" trong "Quản lý tính năng" và từ [Releases trên GitHub](https://github.com/exceedone/exment-plugins/releases) ([Danh sách plugin chính thức và gói](/vi/plugin_official)).

- Tên: Exment Plugin Misoca 取りこみ. Tên nội bộ là `ExmentMisoca`.
- Mã nguồn: [exceedone/exment-plugins (misoca)](https://github.com/exceedone/exment-plugins/tree/main/misoca)
- Đang phát triển (0.1.0). Việc kiểm tra với Misoca thật sẽ làm sau.

## Dữ liệu nào được đồng bộ theo hướng nào
| Misoca | Hướng | Exment (gói bán hàng) |
| --- | --- | --- |
| Đối tác | ⇄ | Khách hàng |
| Mặt hàng | ⇄ | Mặt hàng |
| Báo giá | ⇄ | Báo giá + chi tiết báo giá |
| Hóa đơn (trừ những cái trong thùng rác, kể cả đã xử lý) | ⇄ | Hóa đơn + chi tiết hóa đơn |
| Phiếu giao hàng | ⇄ | Phiếu giao hàng + chi tiết giao hàng |
| Biên lai | — | Không nhập được (Misoca không có API) |

- Nhập (Misoca → Exment) chạy theo khoảng thời gian cố định hoặc bằng [Đồng bộ ngay]. Gửi (Exment → Misoca) chỉ chạy khi người dùng kiểm tra rồi bấm [Gửi].
- Số, ngày, tiêu đề, ghi chú giữ nguyên như Misoca. Vì lưu cả số, Exment không đánh số mới.
- Thuế suất được xác định từ phân loại thuế của Misoca (10%, giảm 8%, 8%, 5%, không chịu thuế).
- Số tiền của chi tiết và tạm tính, thuế tiêu dùng, tổng của chứng từ do Exment tính khi lưu. Nếu khác với tổng của Misoca, việc này được ghi lại (không dừng việc nhập).
- PDF gốc được giữ làm tệp đính kèm của chứng từ với tên "Misoca_(số).pdf".

## Phù hợp với công ty nào
- Công ty làm báo giá và hóa đơn trên Misoca, nhưng muốn quản lý khách hàng và cơ hội trên Exment.

## Yêu cầu
- Exment 7.3.1 trở lên (đồng bộ dữ liệu, và bảng chứng từ của gói bán hàng). "Đồng bộ dữ liệu" và "Bán hàng (CRM / SFA)" đang bật trong Quản lý tính năng.

## Cài đặt
1. Đăng ký ứng dụng trên trang Misoca (アプリケーション). URL callback là "URL gọi lại" hiện trên màn hình kết nối của đồng bộ dữ liệu (ví dụ: `https://(trang của bạn)/sync/oauth/callback/misoca`).
2. Ở "Đồng bộ dữ liệu", tạo kết nối với đích "Misoca", và nhập ID ứng dụng và secret.
3. Bấm [Kết nối] trên màn hình kết nối, rồi cho phép trên trang Misoca. Nếu chỉ nhập thì chọn chỉ đọc (`read`), nếu dùng cả gửi thì chọn `read write`.
4. Trên màn hình của plugin (`/plugins/exment_misoca`), bấm [Tạo ánh xạ nhập]. 5 ánh xạ cho đối tác, mặt hàng, báo giá, hóa đơn, phiếu giao hàng được tạo (đồng bộ tự động đang tắt).
5. Trước tiên xem số mục bằng [Chạy thử], rồi nhập theo thứ tự đối tác → mặt hàng → chứng từ.

## Khi xung đột
- Đối tác và khách hàng trước tiên được khớp theo liên kết ID của Misoca.
- Nếu không có liên kết và đã có khách hàng cùng tên (hoặc cùng số đăng ký), hệ thống **không tự gộp**. Đối tác đó hiện ở "Đối tác cần kiểm tra" trên màn hình của plugin, và bạn chọn "Dùng khách hàng đó" (giữ nguyên giá trị hiện tại của khách hàng, chỉ điền các ô trống) hoặc "Tạo khách hàng mới".
- Chứng từ có đối tác chưa được quyết định sẽ bị bỏ qua và được ghi lại. Chạy lại sau khi quyết định thì sẽ được nhập.
- Chạy bao nhiêu lần cũng không trùng. Chỉ ghi lại những gì đã thay đổi trên Misoca.

## Khoảng thời gian, khi bị xóa, cách dừng, log
Theo quy tắc của đồng bộ dữ liệu ([Đồng bộ dữ liệu](/vi/sync)). Misoca được giới hạn 30 lần gọi mỗi phút, và khi gọi quá nhiều (429) sẽ chờ đúng số giây Misoca yêu cầu.

## Khóa và quyền
- ID ứng dụng, secret và token được đồng bộ dữ liệu mã hóa khi lưu, và không hiện trên màn hình và log.
- Callback chỉ dùng được bởi quản trị viên hệ thống đang đăng nhập.

## Câu hỏi thường gặp
| Vấn đề | Chỗ cần xem |
| --- | --- |
| Chứng từ không được nhập | Đối tác đó đã được quyết định trong "Đối tác cần kiểm tra" chưa |
| Tổng khác với Misoca | Exment lưu theo cách tính của mình (làm tròn theo từng thuế suất). Việc này được ghi lại, hãy so với PDF gốc |
| Không có biên lai | Misoca không có API nên không nhập được |

## Mục liên quan
- [Đồng bộ dữ liệu](/vi/sync)
- [Bán hàng (CRM / SFA)](/vi/feature_sales)
- [Chứng từ (Sales)](/vi/plugin_sales)
