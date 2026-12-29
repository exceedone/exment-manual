# Thiết lập khi gửi thông báo tới Webhook
Để gửi thông báo tới Slack hoặc Microsoft Teams, cần có "Webhook URL". Webhook URL là URL chuyên dùng để nhận thông báo.  
Trang này giải thích cách lấy Webhook URL và thiết lập để gắn mention cho một người cụ thể trên Slack.

| Việc muốn làm | Phần cần xem |
|---|---|
| Thông báo tới Slack | [Cách lấy Webhook URL của Slack](/vi/notify_webhook?id=cách-lấy-webhook-url-của-slack) |
| Thông báo tới Microsoft Teams | [Cách lấy Webhook URL của Microsoft Teams](/vi/notify_webhook?id=cách-lấy-webhook-url-của-microsoft-teams) |
| Thông báo tới kênh Microsoft Teams qua quy trình (từ v7.3.3) | [URL của quy trình Microsoft Teams](/vi/notify_webhook?id=url-của-quy-trình-microsoft-teams) |
| Gắn mention cho người dùng trong thông báo Slack | [Cách thiết lập Slack ID](/vi/notify_webhook?id=cách-thiết-lập-slack-id) |

## Cách lấy Webhook URL của Slack
Tạo một ứng dụng Slack (Slack app) và thêm Incoming Webhook cho ứng dụng đó.  
> Các hình bên dưới là màn hình Slack trước đây. Màn hình hiện tại có thể khác.

1. Mở URL sau và đăng nhập Slack.  
https://api.slack.com/apps  

2. Bấm "Create New App", nhập tên ứng dụng và chọn workspace nhận thông báo để tạo ứng dụng Slack. Cũng có thể dùng ứng dụng đã tạo trước đó.

3. Trên trang cài đặt của ứng dụng, mở "Incoming Webhooks" và bật "Activate Incoming Webhooks".

4. Bấm "Add New Webhook to Workspace", chọn kênh (channel) nhận thông báo và cho phép ứng dụng đăng tin.  
![Thông báo](../img/notify/notify_slack1-b.png)  

5. Webhook URL được tạo trong mục "Webhook URLs for Your Workspace", hãy sao chép.  
![Thông báo](../img/notify/notify_slack2-b.png)  

6. Dán Webhook URL đã sao chép vào cài đặt thông báo của Exment.

## URL của quy trình Microsoft Teams
※Dùng được từ v7.3.3.

Webhook URL của hành động thông báo "Microsoft Teams" có thể là URL của quy trình Teams (Power Automate). Bạn vẫn thông báo được vào kênh sau khi Office 365 connector (Incoming Webhook) ngừng cung cấp.

1. Trong Teams, mở "Quy trình làm việc" (Workflows) từ "…" (Tùy chọn khác) của kênh muốn thông báo.
2. Chọn mẫu "Đăng lên kênh khi nhận được yêu cầu webhook" (Post to a channel when a webhook request is received).
3. Kiểm tra tên và kết nối của quy trình, chọn nhóm và kênh, rồi thêm quy trình.
4. Sao chép URL được hiển thị.
5. Trong thiết lập thông báo của Exment, chọn hành động thông báo "Microsoft Teams" và dán URL vào Webhook URL.

- Exment chọn định dạng theo tên máy chủ của URL. Với `*.logic.azure.com`, `*.powerplatform.com`, `*.powerautomate.com` và `*.flow.microsoft.com`, hệ thống gửi Adaptive Card (tiêu đề in đậm, nội dung chia đoạn; thẻ HTML được loại bỏ).
- Với URL khác (URL của connector), hệ thống gửi theo định dạng như trước. Connector đang dùng vẫn hoạt động mà không cần thay đổi.
- Ai biết URL của quy trình cũng có thể đăng vào kênh. Hãy quản lý để URL không bị lộ ra ngoài.
- Để gửi vào chat cá nhân của người dùng, dùng hành động thông báo "Teams (cá nhân)" ([Gửi thông báo vào chat cá nhân trên Teams](/vi/notify_teams)).

## Cách lấy Webhook URL của Microsoft Teams
> **Office 365 connector (Incoming Webhook) dùng trong cách này đang được Microsoft ngừng cung cấp.** Khi thiết lập mới, hãy dùng quy trình Teams (Power Automate). Từ v7.3.3, hành động thông báo "Microsoft Teams" gửi được tới quy trình (xem "[URL của quy trình Microsoft Teams](/vi/notify_webhook?id=url-của-quy-trình-microsoft-teams)" ở trên). Hành động thông báo "Teams (cá nhân)" cũng gửi được vào chat của người dùng và cả vào kênh (xem "[Khi gửi vào kênh](/vi/notify_teams?id=khi-gửi-vào-kênh)" trong [Gửi thông báo vào chat cá nhân trên Teams](/vi/notify_teams)). Các bước dưới đây dành cho trường hợp đang dùng connector.

1. Mở Teams và bấm "Manage team" (quản lý nhóm) của nhóm muốn nhận thông báo.  
![Thông báo](../img/notify/notify_teams1.png)  

2. Bấm tab "Apps".  
![Thông báo](../img/notify/notify_teams2.png)

3. Bấm tab "Other apps" (ứng dụng khác).  
![Thông báo](../img/notify/notify_teams3.png)

4. Bấm "Incoming Webhook".  
![Thông báo](../img/notify/notify_teams4.png)

5. Bấm "Install" (cài đặt).  
![Thông báo](../img/notify/notify_teams5.png)

6. Chọn kênh (channel) nhận thông báo. Sau đó bấm "Settings" (thiết lập).  
![Thông báo](../img/notify/notify_teams6.png)

7. Nhập tên dùng cho thông báo và bấm "Create" (tạo).  
![Thông báo](../img/notify/notify_teams7.png)

8. URL của Webhook được tạo; hãy sao chép URL và bấm "Done" (hoàn tất).  
![Thông báo](../img/notify/notify_teams8-b.png)

9. Dán Webhook URL đã sao chép vào cài đặt thông báo của Exment.


## Cách thiết lập Slack ID
Đây là thiết lập khi muốn gắn mention (lời gọi gửi tới người đó) cho một người cụ thể trên Slack.  
Tạo cột để nhập Slack ID của từng người dùng, rồi chọn cột đó ở cài đặt hệ thống. Chỉ cần làm 1 lần lúc đầu.

1. Ở cài đặt [bảng tùy chỉnh](/vi/table), bấm liên kết "Cài đặt cột tùy chỉnh" của bảng "Người dùng".  
![Thông báo](../ja/img/notify/notify_slack3.png) 

2. Ở cài đặt [cột tùy chỉnh](/vi/column) của bảng Người dùng, thêm cột tùy chỉnh sau.
    - Tên cột (chữ và số), Tên hiển thị cột: tên tùy ý
    - Loại cột: "Văn bản một dòng"

    ![Thông báo](../ja/img/notify/notify_slack4.png) 

3. Ở "Cài đặt chi tiết" của màn hình [Cài đặt hệ thống](/vi/system_setting), chọn cột Slack ID vừa thêm cho "Cột thiết lập Slack ID (người dùng)".  
![Thông báo](../ja/img/notify/notify_slack5.png) 

4. Ở màn hình chỉnh sửa dữ liệu người dùng, nhập Slack ID của từng người dùng. Khi thông báo tới người dùng đó, mention sẽ được gắn.  
※ Cách kiểm tra ID người dùng trên màn hình Slack, vui lòng xem [tại đây](https://auto-worker.com/blog/?p=27).  
![Thông báo](../ja/img/notify/notify_slack6.png) 

Đến đây, từ màn hình cài đặt thông báo, có thể gắn mention tới Slack ID đã nhập trong dữ liệu người dùng.  
Ở màn hình cài đặt thông báo, phần hiển thị đối tượng thông báo thay đổi như sau. (Trên: khi chưa thiết lập Slack ID; dưới: khi đã thiết lập)

![Thông báo](../ja/img/notify/notify_slack7.png) 
![Thông báo](../ja/img/notify/notify_slack8.png) 

