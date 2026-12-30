# Groupware（官方插件）
“Groupware”是 Exment 的协同办公**官方插件**。可以免费使用。  
本页面向安装和设置 Groupware 的系统管理员，以及使用 Web 邮件、Office、聊天、日历的用户。目前提供以下功能。

- **Web 邮件**：像 Outlook、Gmail 那样在浏览器中使用的邮件软件
- **Office**：用在浏览器中运行的 Office（ibis 株式会社的 [ibisOffice](https://github.com/ibisjp/ibis-office)）查看、编辑 Word（.docx）、Excel（.xlsx）、PowerPoint（.pptx）文件
- **聊天**：在群组或两人的聊天室中交流。也可以进行最多 4 人的语音通话（在功能管理中打开）
- **日历**：查看自己、他人和部门的日程，新建自己的日程。也可以预约会议室和设备（在功能管理中打开）
- **日历对接**：用 ICS 导出自己的日历。读入其他日历（ICS 的 URL、Google 日历、Microsoft 365 的日历）

- 源代码和说明：[exceedone/exment-plugins（groupware）](https://github.com/exceedone/exment-plugins/tree/main/groupware)
- 许可证：GPL-3.0（与 Exment 相同）。ibisOffice 为 AGPL-3.0-only（[ibisOffice 的许可证](/zh/plugin_groupware)）。
- 插件列表中显示的名称：Exment Plugin Groupware。内部名称为 `ExmentGroupware`，URL 为 `/plugins/exment_groupware`。

<!-- 画面截图：Web 邮件（img/plugin_groupware/gw_mail.png）和用 Office 打开的文件（img/plugin_groupware/gw_office.png）。以后添加 -->

## Web 邮件
Exment 没有邮件服务器。和 Outlook 一样，通过 **IMAP**（接收）和 **SMTP**（发送）连接公司现在使用的邮件服务器。邮件保留在服务器上，所以可以和 Outlook、手机的邮件应用并用。不会把邮件复制到 Exment。

- 文件夹、列表（从新到旧，每页 50 封）、阅读窗格、搜索（标题、发件人、收件人、正文。也支持日语）、未读／带标记的筛选、标记、移动（也可以拖到文件夹）、垃圾邮件、删除到回收站、创建文件夹
- 新建、回复、全部回复、转发（连同附件）、Cc／Bcc、附件（每封最多 25MB）、简单的格式设置、签名、草稿。用 `Ctrl+Enter` 发送
- 一个用户可以使用多个账户。每分钟确认一次收件箱的未读数。
- 可以直接显示日语的邮件（ISO-2022-JP、Shift_JIS）。

| 服务 | 登录 | 服务器 |
| --- | --- | --- |
| Xserver | 密码（用户名为邮件地址） | `sv****.xserver.jp`，IMAP 993／SMTP 465（SSL） |
| KAGOYA | 密码（用户名为邮件账户名） | IMAP `m***.kagoya.net` 993，SMTP `smtp.kagoya.net` 465（SSL） |
| Microsoft 365 | 用 Microsoft 登录（OAuth 2.0） | `outlook.office365.com` 993，`smtp.office365.com` 587（STARTTLS） |
| Gmail・Google Workspace | 用 Google 登录（OAuth 2.0），或应用专用密码 | `imap.gmail.com` 993，`smtp.gmail.com` 465 |
| 其他 | 密码 | 任意的 IMAP、SMTP 服务器 |

### 使用 Microsoft 365、Google 时
由系统管理员登记一次应用，并把该信息填入插件的设置（“管理员设置”→“插件”→“Exment Plugin Groupware”→“设置”）。登记时使用的重定向 URI（`…/plugins/exment_groupware/mail/oauth/callback`）会显示在设置画面中。

- Microsoft：在 Azure portal 的“应用注册”中创建 Web 应用。需要 Office 365 Exchange Online 的委托权限 `IMAP.AccessAsUser.All`、`SMTP.Send`，以及 `offline_access openid email profile`。另外，租户的管理员必须允许该用户使用 SMTP 认证（SMTP AUTH）。
- Google：在 Google Cloud console 中创建 OAuth 客户端 ID（Web 应用）。范围为 `https://mail.google.com/`。如果是公司内部使用的 Google Workspace，把应用设为“内部”就不需要 Google 的审核。

### 使用方法
1. 打开左侧菜单的“邮件”（或 `/plugins/exment_groupware/mail`）。
2. 点击“添加帐户”，选择服务。
3. Xserver、KAGOYA、其他：输入密码。Microsoft 365、Google：点击“登录”，在各自的画面中登录。

### 安全
- 密码和令牌用应用密钥（`APP_KEY`）加密后保存。
- HTML 邮件会在服务器端去掉危险的部分，再在脚本无法运行的框架中显示。外部图片在点击“显示图片”之前不会加载。
- 只能连接互联网地址的邮件用端口。要连接公司内部网络的邮件服务器时，由管理员打开设置中的“允许内部网络上的邮件服务器”。

## Office
### 文件共享中的文件
在[文件共享](/zh/file_server)中显示 Word、Excel、PowerPoint 文件时，会出现“在 Office 中打开”按钮。

- 点击后，会在新的标签页中打开编辑器。**保存**后，会作为文件的新版本保存（以前的版本保留在版本历史中）。
- 为了编辑而打开期间处于**签出**状态，其他用户不能更改。关闭编辑器时签入。只有查看权限的用户，以及其他用户正在签出的文件，以只读方式打开。
- 编辑期间如果有其他用户保存过，会拒绝保存，所以不会因覆盖而丢失内容。
- 服务器上没有 LibreOffice 时，会在文件画面的预览栏中以只读方式嵌入编辑器。**不需要 LibreOffice**（ibisOffice 在浏览器中运行）。
- 点击右上角的关闭按钮（×），会签入并退出编辑器。用“在 Office 中打开”打开的标签页会关闭，其他情况下返回文件的画面（0.4.4 及以上）。预览中不显示关闭按钮。
- **内容为空的文件**（0 字节。用 Windows 的“新建 → Word 文档”创建的文件等）会按扩展名（docx、xlsx、pptx）对应的种类，作为新文档打开。保存后成为该名称的正式文档（0.4.4 及以上。更早的版本是作为电子表格打开）。

### 数据的附件
附加在数据上的 Word、Excel、PowerPoint 文件，也可以用浏览器中的 Office 查看（项目管理的课题、Wiki、项目的文件等）。不使用文件共享也能运行。

- 只有可以下载该文件的用户才能查看。
- 可以编辑该数据的用户会看到“编辑”。保存后，附件的内容会更新，URL 不变。数据上会以评论的形式记录编辑的用户，以及指向以前内容的链接。
- 在 Exment v7.2.1 及以上版本中，以前的内容作为附件的“旧版本”（“版本 n”）保留（[替换和旧版本](/zh/data_details)）。每个附件最多保留 10 个（`EXMENT_DOCUMENT_VERSION_LIMIT`）。超过上限时从旧的开始删除，删除附件时也会一并删除。
- 在更早版本的 Exment 中，以前的内容作为另一个文件保留，只能从评论中的链接打开。即使删除附件，这个文件也不会被删除。
- 可以编辑的只有附件（文件列的值不在范围内）。在 `EXMENT_FILE_DELETE_USERONLY` 为 `true` 的站点上，只有上传文件的用户可以编辑。可以保存的文件大小最多为 50MB（Exment 的上传上限更小时，以该值为准）。

## 聊天
在群组或两人的聊天室中交流。初始时不使用。在“管理员设置”→“功能管理”中打开 **聊天** 后，可以从菜单的“聊天”打开。

### 适合的公司
- 想比邮件更轻松地在 Exment 中完成公司内部联络的公司。不想把数据放在外部聊天服务中的公司。

### 可以做的事
- **聊天室**：群组聊天室由创建者（所有者）决定名称和成员。任何人都可以退出。两人聊天室在两人之间只有一个。
- **消息**：换行、`code`、**粗体**、链接。`@名字` 会对该用户醒目显示，在群组中还可以使用 `@全員`。用 Ctrl+Enter 发送。
- **文件**：附加、粘贴（最多 10 个，每个最多 25 MB）。只有该聊天室的成员可以打开。
- **已读与未读**：自己的消息下方显示“n 人已读”，聊天室列表中显示未读数。
- **通知**：一对一的消息，以及带有自己名字（或 `@全員`）的消息会响铃。如果有项目管理（ExmentPM），也会按其“通知”设置发送到邮件或 Teams。用“关闭通知”可以停止该聊天室的通知。
- **保留期间**：聊天室的所有者可以决定消息的保留期间（30 天～5 年，或永久）。旧的消息会连同文件一起，由插件的批处理每 5 分钟删除一次。
- **通话**：在功能管理中打开 **通话** 后，可以在聊天室的［通话］中进行最多 4 人的语音通话。也可以使用摄像头和屏幕共享。浏览器之间直接连接（WebRTC，加密），不录音。也可以从日历的日程，在该日程参加者的聊天室中开始通话。

### 运行方式与权限
- 新消息在查看页面期间每 3 秒确认一次，在其他标签页时每 30 秒确认一次，30 分钟没有操作就停止。不需要新的服务器（Exment SaaS 上也可以使用）。
- 聊天室只有成员可以阅读。
- 使用者需要属于拥有 Groupware 的“使用/访问”权限的角色组（没有时会返回 403）。

## 日历
可以在 Exment 中新建自己的日程，查看他人的日程，也可以预约会议室和设备。初始状态为关闭。在“管理员设置”→“功能管理”中打开**日历**后，可以从菜单的“日历”打开。

### 日历可以做的事
- **显示**：可以按日、周、月、列表查看。“按人员”可以把他人的日程并排显示（最多 20 人）。也会显示日本的节假日。
- **日程**：输入标题、日期时间（也可以是全天）、地点、备注、参与者（最多 100 人）。
- **重复**：可以选择每天、工作日、每周、每月、每年。更改或删除时，选择“仅此次”或“所有重复”。
- **参与者的回复**：参与者可以回复“参加”“不参加”“待定”。
- **提醒**：在开始时，或提前 5 分钟至 2 天，用铃铛和邮件通知创建者和参与者（回复“不参加”的人除外）。如果有项目管理（ExmentPM），则按每个人在其中的通知设置发送。
- **项目管理的问题**：如果有 ExmentPM，可以在日历上叠加显示问题的日期和期限。
- **通话**：如果在功能管理中打开了通话，可以从日程开始通话。

### 日历的使用方法
1. 点击“新建日程”，或点击日历上的空白处。
2. 输入标题和时间，根据需要选择参与者、会议室和提醒。
3. 选择“公开范围”，然后保存。

只有创建该日程的人可以更改或删除它。

### 公开范围
| 公开范围 | 创建者和参与者 | 其他人 |
| --- | --- | --- |
| 所有人 | 可以看到全部内容 | 可以看到全部内容 |
| 部门 | 可以看到全部内容 | 所选部门的人可以看到全部内容，其他人只能看到“忙碌” |
| 仅参与者 | 可以看到全部内容 | 只能看到“忙碌” |
| 仅显示为“忙碌” | 可以看到全部内容 | 只能看到“忙碌” |

显示“忙碌”时，只能看到时间，看不到标题、地点、备注、参与者和会议室。

### 预约会议室和设备
1. 系统管理员在日历的［会议室］→［会议室·设备列表］中登记会议室和设备（名称、种类、容纳人数、备注）。
2. 新建日程时，从“会议室·设备”中选择（每个日程最多 10 个）。
3. 点击［会议室］，可以查看当天的空闲和预约情况。

- 与其他日程的时间重叠时，会在保存前提示。确认后仍可以保存。
- 如果不允许保存重叠的预约，请在插件设置中把“会议室或设备时间重叠时”设为“不允许保存”。
- 重复的日程会检查到一年之后是否重叠。
- 不再使用的会议室，请在列表中取消“使用（可预约）”。以前的预约会保留。

## 日历对接
可以在其他日历软件中查看自己的日历（导出），也可以把其他日历读入 Exment 的日历。初始时不使用。在“管理员设置”→“功能管理”中打开 **日历链接（ICS）** 后（需要日历），日历的工具栏中会出现［链接］。

### 哪些内容按什么方向同步
| 动作 | 方向 | 内容 | 时机 |
| --- | --- | --- | --- |
| ICS 导出 | Exment → 日历软件（Google 日历的“通过网址添加”、Outlook、iPhone 等） | 该用户的日程和参加的日程。从 30 天前到 365 天后。重复日程逐次展开 | 软件读取 URL 时 |
| 其他日历（ICS 的 URL） | 其他日历 → Exment | 从 30 天前到 180 天后的日程 | 每 15 分钟、［立即读取］ |
| Google 日历、Microsoft 365 的日历 | Google・Microsoft → Exment | 该账户的主日历（只读） | 每 15 分钟、［立即读取］ |

- 读入的日程作为该用户的日程放入，在 Exment 中不能更改。不会从 Exment 写入其他日历。
- 对其他人，按链接的显示设置，只显示“忙碌”（初始设置），或者也显示标题和地点。
- 通过导出的 URL，只能看到与未登录的人查看该用户日历时相同的内容（“所有人”的日程显示标题和地点，其他的显示“忙碌”等）。

### 设置
1. 在日历的［链接］→［创建地址］中创建导出的 URL（`https://（站点）/gw-calendar/ics/（令牌）.ics`），并登记到日历软件中。
2. 要读入其他日历时，在［添加日历］中输入名称、ICS 的 URL、对其他人的显示方式（每人最多 10 个）。
3. 要读入 Google、Microsoft 的日历时，由系统管理员在 Google、Microsoft 中登记应用，并在插件的设置（“日历：读取 Google 日历”等）中输入客户端 ID 和密钥。使用者用［连接 Google］［连接 Microsoft］登录。

### 间隔与手动运行
- 其他日历每 15 分钟、彼此错开一点地读取（插件的批处理 `php artisan exment:batch --name=ExmentGroupware --param1=calendar`，以及打开日历画面之后）。要立即读取时，点击［立即读取］。
- Google 只读取有变化的内容。

### 冲突与删除时
- 以其他日历为准。在其他日历中删除的日程，下一次读取时也会从 Exment 中消失。
- 读取失败时，会在该链接上留下原因，下一次会等待更长时间再读取（最长 4 小时）。不会因为无法读取的日历而导致画面出错。

### 停止方法与日志
- 要停止一个日历时，在［链接］画面中删除该链接。不想让别人知道导出的 URL 时，也在［链接］画面中处理。
- 要全部停止时，在功能管理中关闭“日历链接（ICS）”。
- 是否读取成功，会按每个链接显示在［链接］画面中。

### 密钥与权限
- 其他日历的 URL，以及 Google、Microsoft 的令牌，加密保存，不会显示在画面和日志中（画面中只显示主机名）。
- Google 只请求 `calendar.readonly`，Microsoft 只请求 `Calendars.Read`、`offline_access` 权限（只读）。
- 其他日历只读取互联网地址的 80、443、8080、8443 端口。不经过 HTTP 代理。
- 如果有路由缓存（`php artisan route:cache`），导出的 URL 可能无法使用。Exment 不使用路由缓存。如果有，请用 `php artisan route:clear` 删除。

## 功能管理（Exment v7.2.1 及以上版本）
- Web 邮件在“管理员设置”→“[功能管理](/zh/feature)”中显示为“邮件”（`exment_groupware.mail`）。由系统管理员选择使用或不使用，以及可以使用的角色组。
- 在以前就安装了本插件的站点上，更新后仍为“使用”。**在新安装的站点上，初始状态为“不使用”**。请在功能管理中把“邮件”设为“使用”（“不使用”期间，邮件的画面会返回 404）。
- Office 遵循文件共享的功能设置。文件共享为“不使用”时，无法使用文件共享中的“在 Office 中打开”。
- 日历显示为“日历”，与其他日历的对接显示为单独的功能。两者的初始状态都是“不使用”。

## 运行要求
- Exment 7.2 及以上和 PHP 8.2 及以上（Groupware 0.6.5 及以上）。
- 要打开文件共享中的文件，需要带有文件共享的 Exment（v7.2.1 及以上）。没有时，只有这一部分不能运行。
- 安装 ibisOffice 需要 PHP 的 `zip` 扩展，以及可写入的站点的 `public/`（约 125MB）。
- 使用 Office 需要支持 WebGPU 的浏览器（Chrome、Edge，或 Safari 26 及以上）和 HTTPS 的站点。
- 不需要 LibreOffice 和 Docker。在 XServer 等租用服务器上也能运行（服务器只负责提供文件，Office 在浏览器中运行）。

## 安装
1. 安装插件。Exment v7.2.1 及以上版本从“功能管理”安装，更早的版本上传 zip。详情请参阅[官方插件](/zh/plugin_official)。
2. 使用 Office 时，以系统管理员身份打开插件的画面（`/plugins/exment_groupware`），点击“安装 ibisOffice 0.8.9”。会下载 ibisOffice 的发行包（约 40MB，解压后 125MB），确认与规定的 SHA-256 一致之后，放到站点的 `public/vendor/exment_groupware/ibisoffice/` 中。

有多台 Web 服务器时，或无法写入 `public/` 时，请把解压后的发行包公开在其他位置。然后在插件设置的“ibisOffice 位置（URL）”中输入 `index.html` 所在文件夹的 URL。

### Web 服务器的设置
编辑器很大（`.wasm` 为 92MB，gzip 后约 24MB），所以压缩后发送并让浏览器缓存，就只需在第一次下载。不设置时，每次打开可能都要等待 10 秒左右。

**Apache（XServer 等租用服务器也一样）**
- 在 0.4.4 及以上版本中，安装时会创建大文件的 `.gz` 副本和 `public/vendor/exment_groupware/ibisoffice/.htaccess`。`.htaccess` 中设置了 `.wasm` 的 MIME 类型、1 年的缓存，以及向支持 gzip 的浏览器发送 `.gz` 副本（没有副本时用 `mod_deflate` 压缩）。
- 所有设置都写在 `IfModule` 之中，所以不存在的模块的设置会被忽略。因此只需确认 `.htaccess` 是有效的（`AllowOverride All`。Exment 本体的 `.htaccess` 也需要）。
- 用 0.4.3 及以前版本安装的 ibisOffice，在更新到 0.4.4 之后，在插件的画面中再安装一次，就会创建副本和 `.htaccess`。

**nginx**
nginx 不读取 `.htaccess`。请在站点的设置中添加以下内容，并重新加载设置。

```nginx
# 写在站点的 server { } 之中、location / 之前
location ^~ /vendor/exment_groupware/ibisoffice/ {
    gzip_static on;            # 发送安装时写入的 .gz 副本
    gzip on;                   # 没有副本的文件当场压缩
    gzip_types application/wasm text/javascript application/javascript text/css application/json image/svg+xml;
    types { application/wasm wasm; }
    expires 1y;
    add_header Cache-Control "public, max-age=31536000, immutable" always;
    # 在 location 中写 add_header 会使 server { } 中的失效，所以再写一次
    add_header X-Frame-Options SAMEORIGIN always;
    add_header X-Content-Type-Options nosniff always;
    add_header Referrer-Policy strict-origin-when-cross-origin always;
    try_files $uri =404;
}
```

**任何 Web 服务器都一样**
- **X-Frame-Options 不要设为 `DENY`，而要设为 `SAMEORIGIN`。** 编辑器显示在同一站点内的 `iframe` 中，所以设为 `DENY` 时浏览器会拒绝显示（画面一直是空白）。Content-Security-Policy 的 `frame-ancestors` 也设为 `'self'`。
- 设置了 Content-Security-Policy 的站点需要 `script-src 'self' 'wasm-unsafe-eval'`。
- 不需要 COOP、COEP 的响应头。

## ibisOffice 的许可证
ibisOffice 是 ibis 株式会社的软件，采用 AGPL-3.0-only 和商业许可证的双重许可。本插件把 ibisOffice 按发行包原样（不做修改）放在另一个框架中运行，插件本身不包含它（从 ibis 的发行包下载）。编辑器的画面和插件的画面上会显示“Powered by ibisOffice”。

## 常见问题
| 症状 | 要确认的事项 |
| --- | --- |
| 邮件的画面返回 404 | 是否已在功能管理中把“邮件”设为“使用”（在新安装的站点上，初始状态为“不使用”） |
| 无法用 Microsoft 365、Google 登录 | 是否已在插件的设置中登记应用。重定向 URI 是否与设置画面中显示的一致 |
| 无法用 Microsoft 365 发送 | 租户的管理员是否允许该用户使用 SMTP 认证（SMTP AUTH） |
| 无法连接公司内部的邮件服务器 | 是否已打开设置中的“允许内部网络上的邮件服务器” |
| 不显示“在 Office 中打开”、无法打开 | 文件共享是否为“使用”。是否已安装 ibisOffice。是否在 HTTPS 的站点上使用支持 WebGPU 的浏览器 |
| 编辑器的画面一直是空白 | X-Frame-Options 是否为 `DENY`（改为 `SAMEORIGIN`）。CSP 的 `frame-ancestors` 和 `script-src 'wasm-unsafe-eval'` |
| 每次打开都要等待 10 秒左右 | 在[Web 服务器的设置](#web-服务器的设置)中启用压缩和缓存 |

## 相关项目
- [官方插件](/zh/plugin_official)
- [文件共享](/zh/file_server)
- [README（GitHub）](https://github.com/exceedone/exment-plugins/blob/main/groupware/README.md)

## 下一页
[SNS 工具](/zh/plugin_sns)
