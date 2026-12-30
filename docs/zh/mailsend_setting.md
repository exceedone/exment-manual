# 邮件发送设置
这是从 Exment 发送邮件所需的设置，以及设置之后发送测试邮件的步骤。  
本页面向系统管理员。要发送通知、双重验证的验证码、重置密码等邮件，需要进行这些设置。

步骤有下面 2 个。

1. 设置邮件的发送方法（通常是在系统设置的页面输入 SMTP 的设置）
2. 发送测试邮件，确认能否收到

> ※“收不到邮件”“邮件被归为垃圾邮件”等邮件发送功能方面的问题，很大程度上取决于各服务器和环境，所以不在咨询的范围内。  

## 概要
- Exment 有时会从系统发送邮件。  
例：
    - 数据更新通知
    - 双重验证
    - 重置密码

- 要发送邮件，需要 SMTP 等的设置。

- 设置方法有 2 种。
    - [从页面设置（默认）](/zh/mailsend_setting?id=设置方法-从页面设置) :   
    在系统设置页面输入 SMTP 的设置。用普通的 SMTP 发送邮件时使用这种方法。
    
    - [用config文件或env文件设置](/zh/mailsend_setting?id=设置方法-用config文件或env文件设置)：  
    用 Amazon SES 等不是 SMTP 的方法发送邮件时使用。要在服务器上修改设置文件或使用 composer。※面向高级用户。

<figure class="dg" data-dg="mail_choose" role="group" aria-label="邮件发送方法的选择">
<div class="dg-row">
<div class="dg-node c-green main"><i class="dg-i i-window"></i><div class="dg-t"><b>普通的邮件服务器（SMTP）</b><span class="dg-chips"><span>通常用这种</span></span><small>在系统设置页面输入</small><small>主机名、端口、用户名、密码</small></div></div>
<div class="dg-node c-blue"><i class="dg-i i-key"></i><div class="dg-t"><b>Microsoft 365、Google</b><small>不使用密码的 OAuth 2.0</small><small>在功能管理中启用后，在页面上设置</small></div></div>
<div class="dg-node c-gray"><i class="dg-i i-terminal"></i><div class="dg-t"><b>Amazon SES 等</b><span class="dg-chips"><span>面向高级用户</span></span><small>SMTP 以外的方法</small><small>在服务器的 .env 中设置</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-mail"></i><div class="dg-t"><b>发送测试邮件</b><small>确认能收到</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">根据使用的邮件服务选择一种。<wbr>无论哪种方法，<wbr>最后都用测试邮件确认</figcaption>
</figure>

### 设置方法-从页面设置
- 系统管理员打开系统设置页面。

- 输入下面的设置。
![系统设置页面](../img/system_setting/system_setting_mail.png)  

- 打开“设置：系统”→“系统设置”，用右上角的按钮切换到［详细设置］。在“系统邮件设置”中输入下面的项目，然后点击页面下方的［保存］。

| 项目 | 输入内容 | 例 |
| --- | --- | --- |
| 主机名 | SMTP 服务器的名称 | `smtp.example.com` |
| 端口 | SMTP 的端口 | `587`（STARTTLS）、`465`（SSL） |
| 加密方式 | 加密的种类，用小写字母输入 | `tls`、`ssl` |
| 用户名、密码 | SMTP 认证用的账户 | `info@example.com` |
| 发件人地址 | 作为发件人（From）使用的地址 | `info@example.com` |
| 发件人显示名称 | 收件人看到的名称。[通知模板](/zh/mail)中输入了显示名称时，以通知模板为准 | `Business System` |
| 邮件正文类型 | “HTML”或文本 | HTML |

- 输入“主机名”并保存后，Exment 会使用页面的设置，用 SMTP 发送邮件。  
即使“.env”的“MAIL_MAILER”仍然是 Laravel 的初始值“log”（不发送邮件、输出到日志的设置），也会用 SMTP 发送。  
※“.env”的“MAIL_MAILER”设置为“log”以外的值（sendmail、ses 等）时，使用那种发送方法。  
※“.env”中设置了“EXMENT_MAIL_SETTING_ENV_FORCE=true”时，不使用页面的设置。详情请看[用config文件或env文件设置](/zh/mailsend_setting?id=设置方法-用config文件或env文件设置)。

※SMTP 设置示例（Xserver 时）： [这里](https://www.xserver.ne.jp/manual/man_mail_setting.php)  

※SMTP 设置示例（Sakura Internet 时）： [这里](https://help.sakura.ad.jp/mail/2133/)  


### 设置方法-用config文件或env文件设置
Exment 通常用页面的“系统设置”中登记的值发送邮件。  
想用 Amazon SES 等不是 SMTP 的方法发送邮件时，可以使用 Laravel 的标准方法（在“.env”文件中写设置的方法）。  
使用这种方法时，请进行下面的设置。※面向高级用户。


- 打开 .env 文件，输入下面的设置值。

~~~
EXMENT_MAIL_SETTING_ENV_FORCE=true
~~~

- 然后，请设置 Laravel 的邮件发送驱动。

- 另外，推荐把下面的设置也输入到 .env 中。

~~~
MAIL_FROM_ADDRESS=(发件人地址)
MAIL_FROM_NAME=(显示为发件人的名称)
~~~

- 在 Exment 的文件夹中执行 `php artisan config:cache`。执行之前，修改不会生效。详情请参阅[使修改生效](/zh/config?id=使修改生效)。

## 用 OAuth 2.0 发送（Microsoft 365、Google）
※这个功能可以在 Exment v7.3.0 及以后的版本中使用。

Microsoft 365 正在停止 SMTP 基本认证（用用户名和密码登录）。使用 OAuth 2.0（SMTP XOAUTH2），不用密码就可以从 Microsoft 365 或 Google Workspace（Gmail）发送邮件。

### 启用功能
1. 系统管理员在[功能管理](/zh/feature)中启用“邮件 OAuth 认证（Microsoft 365、Google）”。
2. 在系统设置的“系统邮件设置”中输入下面的内容。密码可以留空。

| 项目 | Microsoft 365 | Google |
|---|---|---|
| 主机名 | smtp.office365.com | smtp.gmail.com |
| 端口 | 587 | 587 |
| 加密方式 | tls | tls |
| 用户名 | 用来发送的邮箱地址 | 用来发送的 Gmail / Workspace 地址 |
| 发件人地址 | 与用户名相同的地址 | 与用户名相同的地址 |

没有输入主机名和端口时，使用上面的值。

3. 从系统设置页面的菜单打开“邮件 OAuth 认证”，按下面的说明设置。

### Microsoft 365
使用应用的凭据（client credentials）发送邮件。范围（scope）是 `https://outlook.office365.com/.default`（SMTP.SendAsApp）。

1. 在 [Microsoft Entra admin center](https://entra.microsoft.com/) 中打开“App registrations” > “New registration”，注册一个应用（不需要重定向 URI）。记下“Application (client) ID”和“Directory (tenant) ID”。
2. 在“Certificates & secrets”中创建客户端密钥，并记下它的“Value”（之后不会再次显示。请在到期之前创建新的密钥）。
3. 在“API permissions” > “Add a permission” > “APIs my organization uses” > “Office 365 Exchange Online” > “Application permissions”中添加“SMTP.SendAsApp”，然后点击“Grant admin consent”。
4. 在 Exchange Online PowerShell 中，允许该应用以这个邮箱发送（使用“Enterprise applications”中显示的应用的“Object ID”）。

```powershell
Connect-ExchangeOnline
New-ServicePrincipal -AppId <Application (client) ID> -ObjectId <Enterprise application 的 Object ID>
Add-MailboxPermission -Identity "<用来发送的邮箱>" -User <Enterprise application 的 Object ID> -AccessRights FullAccess
# 邮箱的 SMTP 认证处于关闭状态时
Set-CASMailbox -Identity "<用来发送的邮箱>" -SmtpClientAuthenticationDisabled $false
```

5. 在 Exment 的“邮件 OAuth 认证”中选择“Microsoft 365（应用凭据）”，输入租户 ID、客户端 ID、客户端密钥，然后保存。
6. 发送[测试邮件](/zh/mailsend_setting?id=发送测试邮件)进行确认。

另请参考 Microsoft 的“[Authenticate an IMAP, POP or SMTP connection using OAuth](https://learn.microsoft.com/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth)”（英语）。

### Google
用来发送的邮箱，只需在页面上“连接”一次。Exment 会加密保存刷新令牌（refresh token），并在发送时获取访问令牌。范围（scope）是 `https://mail.google.com/`。

1. 在 [Google Cloud console](https://console.cloud.google.com/) 中创建项目，并设置“OAuth consent screen”。使用 Google Workspace 时，用户类型选“Internal”最简单。
如果“External”一直是“Testing”，刷新令牌会在 7 天后到期。请改为“In production”。
2. 在“Credentials” > “Create credentials” > “OAuth client ID”中，创建类型为“Web application”的客户端。在“Authorized redirect URI”中，原样复制并输入 Exment 的“邮件 OAuth 认证”页面上显示的 URI（默认设置时是 `https://(Exment 的 URL)/mail_oauth_setting/google/callback`；[URL 中带有“admin”的网站](/zh/additional_prefix)是 `https://(Exment 的 URL)/admin/mail_oauth_setting/google/callback`）。记下客户端 ID 和客户端密钥。
3. 在 Exment 的“邮件 OAuth 认证”中选择“Google（Workspace、Gmail）”，输入客户端 ID 和客户端密钥，然后保存。
4. 点击“用 Google 连接”，用发送邮件的邮箱（系统设置的用户名）登录 Google 并允许访问。显示“已连接邮箱”就完成了。
5. 发送[测试邮件](/zh/mailsend_setting?id=发送测试邮件)进行确认。

### 无法获取令牌时
- 访问令牌会被保留，在到期前 1 分钟之前重复使用。
- 无法获取令牌时，邮件发送失败（[发送出错时](/zh/mailsend_setting?id=发送出错时)），并通过页面上的铃铛通知系统管理员（每小时一次），同时显示 Microsoft 或 Google 返回的错误代码和说明。
- 常见原因：客户端密钥已到期（Microsoft 365）、没有管理员同意或邮箱权限（Microsoft 365）、刷新令牌被撤销或已到期（Google：请再次点击“用 Google 连接”）。

## SPF 记录设置
- 发送的邮件变成垃圾邮件时，多数情况是域名的“SPF 记录”设置不够。请在域名的设置中登记 SPF 记录。  
同时设置 DKIM 和 DMARC，邮件能更可靠地送达。  
[参考1](https://sendgrid.kke.co.jp/blog/?p=3509)  
[参考2](https://salt.iajapan.org/wpmu/anti_spam/admin/operation/information/spf_i01/)  


## 发送测试邮件
- 用上面的设置可以发送测试邮件。  
从页面和从命令都可以发送。

<figure class="dg" data-dg="mail_test" role="group" aria-label="发送测试邮件之前要确认的事项">
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>端口和加密方式一致</b><span class="dg-chips"><span>正确</span></span><small>587 时用 tls</small><small>465 时用 ssl</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>端口和加密方式不一致</b><span class="dg-chips"><span>避免</span></span><small>例：587 却用 ssl。测试邮件可能出错</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>先保存，再发送测试邮件</b><span class="dg-chips"><span>正确</span></span><small>用已保存的设置发送</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>在保存之前发送测试邮件</b><span class="dg-chips"><span>避免</span></span><small>不会使用尚未保存的设置</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-mail"></i><div class="dg-t"><b>没有错误却收不到时</b><small>请确认垃圾邮件文件夹和域名的 SPF 记录</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">测试邮件不成功时，请先确认这 3 点</figcaption>
</figure>

### 从页面执行
- 系统管理员打开系统设置页面。

- 在“测试邮件收件人”的项目中输入收件人，然后点击［发送测试邮件］。

![系统设置页面](../img/system_setting/system_setting_mail_testmail-b.png)  

※需要先保存页面上方的“系统邮件设置”。请保存一次之后再发送测试邮件。


### 从命令执行
- 请在项目的根文件夹中执行下面的命令。

~~~
php artisan exment:notifytest --to=(邮件收件人)
~~~

### 发送出错时
- “storage/logs/laravel.log”中会输出错误日志，请确认。

## 常见问题
| 问题 | 确认事项 |
| --- | --- |
| 测试邮件出错 | 主机名、端口、加密方式是否一致（587 用 `tls`，465 用 `ssl`）。服务器能否连接到 SMTP 的端口 |
| 没有出错，但收不到邮件 | `.env` 的 `MAIL_MAILER` 是否是 `log` 以外的值。垃圾邮件文件夹。SPF 记录 |
| 更改页面上的设置，邮件的发送方法也没有改变 | `.env` 中是否有 `EXMENT_MAIL_SETTING_ENV_FORCE=true` |
| 设置了通知，但没有发送邮件 | 按日期发送的通知需要[任务计划](/zh/additional_task_schedule)。使用队列时，队列 worker 是否在运行（[通知处理的延迟执行](/zh/additional_queue)） |

## 下一页
- [通知与邮件发送设置](/zh/notify)
- [通知模板](/zh/mail)
