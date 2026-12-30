# Email sending settings
The settings for sending emails from Exment, and the steps to send a test email after the settings.  
This page is for system administrators. You need it to send notifications, two-factor authentication codes, password resets and other emails.

There are two steps.

1. Set how emails are sent (usually you enter the SMTP settings on the System Setting screen)
2. Send a test email and check that it arrives

> Note: matters of the email sending feature such as "emails do not arrive" or "emails are classified as junk mail" depend largely on each server and environment, so they are outside our inquiries.

## Overview
Exment sometimes sends emails from the system. Examples:

- Data update notifications
- Two-factor authentication
- Password resets

To send emails, settings such as SMTP are needed. There are two ways to set it.

| Way | When |
| --- | --- |
| [Set from the screen (default)](/mailsend_setting?id=setting-method-set-from-the-screen) | You send emails by ordinary SMTP. Enter the SMTP settings on the System Setting screen |
| [Set with a config file or the env file](/mailsend_setting?id=setting-method-set-with-config-file-or-env-file) | You send emails by a method that is not SMTP, such as Amazon SES. You edit setting files on the server and use composer. Note: for advanced users |

<figure class="dg" data-dg="mail_choose" role="group" aria-label="How to choose the way to send mail">
<div class="dg-row">
<div class="dg-node c-green main"><i class="dg-i i-window"></i><div class="dg-t"><b>Ordinary mail server (SMTP)</b><span class="dg-chips"><span>Usual choice</span></span><small>Enter it on the System Setting screen</small><small>Host name, port, user name, password</small></div></div>
<div class="dg-node c-blue"><i class="dg-i i-key"></i><div class="dg-t"><b>Microsoft 365, Google</b><small>OAuth 2.0, without a password</small><small>Turn it on in Feature management, then set it on the screen</small></div></div>
<div class="dg-node c-gray"><i class="dg-i i-terminal"></i><div class="dg-t"><b>Amazon SES and others</b><span class="dg-chips"><span>For advanced users</span></span><small>A method that is not SMTP</small><small>Set it in .env on the server</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-mail"></i><div class="dg-t"><b>Send a test email</b><small>Check that it arrives</small></div></div>
</div>
<figcaption>Choose one that fits your mail service. In every case, check with a test email at the end</figcaption>
</figure>

### Setting method-Set from the screen
1. The system administrator opens "Settings: System" → "System Setting" and switches to [Detail Setting] with the button at the top right.
2. In "System mail settings", enter the following items.

    | Item | What to enter | Example |
    | --- | --- | --- |
    | Host Name | The name of the SMTP server | `smtp.example.com` |
    | Port | The SMTP port | `587` (STARTTLS), `465` (SSL) |
    | Encryption Format | The encryption, in lower case | `tls`, `ssl` |
    | User Name, Password | The account for SMTP authentication | `info@example.com` |
    | System Email | The address used as From | `info@example.com` |
    | Email sender display name | The name the receivers see. A display name entered in a [notification template](/mail) takes priority | `Business System` |
    | Mail Body Type | "HTML" or text | HTML |

3. Press [Save] at the bottom of the screen.

![System setting screen](img/system_setting/system_setting_mail.png)

- When you enter "Host Name" and save, Exment sends emails by SMTP, using the settings of the screen.  
It sends by SMTP even when "MAIL_MAILER" in ".env" is still "log", the initial value of Laravel (a setting that writes the mail to the log without sending it).
- When "MAIL_MAILER" in ".env" is set to something other than "log" (sendmail, ses and so on), that sending method is used.
- When "EXMENT_MAIL_SETTING_ENV_FORCE=true" is set in ".env", the settings of the screen are not used. See [Set with a config file or the env file](/mailsend_setting?id=setting-method-set-with-config-file-or-env-file) for details.

Note: SMTP setting example (Xserver): [here](https://www.xserver.ne.jp/manual/man_mail_setting.php)  
Note: SMTP setting example (Sakura Internet): [here](https://help.sakura.ad.jp/mail/2133/)

### Setting method-Set with config file or env file
Exment usually sends emails with the values saved in "System Setting" on the screen.  
When you want to send emails by a method that is not SMTP, such as Amazon SES, you can use the standard way of Laravel (writing the settings in the ".env" file).  
To use this way, make the following settings. Note: for advanced users.

1. Open the .env file and enter the following setting value.

    ~~~
    EXMENT_MAIL_SETTING_ENV_FORCE=true
    ~~~

2. After that, set up the mail sending driver of Laravel (`MAIL_MAILER` and so on).
3. We recommend also entering the following settings in .env.

    ~~~
    MAIL_FROM_ADDRESS=(sender address)
    MAIL_FROM_NAME=(name shown as the sender)
    ~~~

4. Run `php artisan config:cache` in the Exment folder. Until then, the change does not apply. See [Apply the change](/config#apply-the-change) for details.

## Sending with OAuth 2.0 (Microsoft 365, Google)
* This feature is available in Exment v7.3.0 and later.

Microsoft 365 is retiring SMTP basic authentication (login with a user name and a password). With OAuth 2.0 (SMTP XOAUTH2), mail is sent from Microsoft 365 or Google Workspace (Gmail) without a password.

### Turning it on
1. A system administrator turns on "Mail OAuth authentication (Microsoft 365, Google)" in [Feature management](/feature).
2. In "System Mail Settings" of the system settings, enter the following. The password can stay empty.

| Item | Microsoft 365 | Google |
|---|---|---|
| Host name | smtp.office365.com | smtp.gmail.com |
| Port | 587 | 587 |
| Encryption | tls | tls |
| User name | The address of the mailbox that sends | The Gmail / Workspace address that sends |
| From | The same address as the user name | The same address as the user name |

Without a host name and port, the values above are used.

3. Open "Mail OAuth authentication" from the menu of the system setting pages, and set it up as below.

### Microsoft 365
Mail is sent with the credentials of an app (client credentials). The scope is `https://outlook.office365.com/.default` (SMTP.SendAsApp).

1. In the [Microsoft Entra admin center](https://entra.microsoft.com/), open "App registrations" > "New registration" and register an app (no redirect URI is needed). Note the "Application (client) ID" and the "Directory (tenant) ID".
2. In "Certificates & secrets", create a client secret and note its "Value" (it is not shown again; make a new one before it expires).
3. In "API permissions" > "Add a permission" > "APIs my organization uses" > "Office 365 Exchange Online" > "Application permissions", add "SMTP.SendAsApp", then press "Grant admin consent".
4. In Exchange Online PowerShell, allow the app to send as the mailbox (use the "Object ID" of the app shown in "Enterprise applications").

```powershell
Connect-ExchangeOnline
New-ServicePrincipal -AppId <Application (client) ID> -ObjectId <Object ID of the enterprise application>
Add-MailboxPermission -Identity "<mailbox that sends>" -User <Object ID of the enterprise application> -AccessRights FullAccess
# when SMTP authentication is turned off for the mailbox
Set-CASMailbox -Identity "<mailbox that sends>" -SmtpClientAuthenticationDisabled $false
```

5. In "Mail OAuth authentication" of Exment, choose "Microsoft 365 (app credentials)", enter the tenant ID, the client ID and the client secret, and save.
6. Send a [test email](#send-test-email) to check.

See also Microsoft's "[Authenticate an IMAP, POP or SMTP connection using OAuth](https://learn.microsoft.com/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth)".

### Google
The mailbox that sends is "connected" once on the screen. Exment keeps its refresh token encrypted, and gets an access token when it sends. The scope is `https://mail.google.com/`.

1. In the [Google Cloud console](https://console.cloud.google.com/), create a project and set up the "OAuth consent screen". With Google Workspace, the user type "Internal" is the simplest.
With "External" left in "Testing", the refresh token expires in 7 days: set it to "In production".
2. In "Credentials" > "Create credentials" > "OAuth client ID", create one of the type "Web application". As the "Authorized redirect URI", copy and enter the URI shown on the "Mail OAuth authentication" page of Exment as it is (`https://(URL of Exment)/mail_oauth_setting/google/callback` with the default setting; on a [site whose URL has "admin"](/additional_prefix), `https://(URL of Exment)/admin/mail_oauth_setting/google/callback`). Note the client ID and the client secret.
3. In "Mail OAuth authentication" of Exment, choose "Google (Workspace / Gmail)", enter the client ID and the client secret, and save.
4. Press "Connect with Google", log in to Google with the mailbox that sends (the user name of the system settings) and allow it. When "The mailbox is connected" is shown, it is done.
5. Send a [test email](#send-test-email) to check.

### When there is no token
- An access token is kept and used again until a minute before it expires.
- When no token can be had, the mail fails ([In case of transmission error](#in-case-of-transmission-error)), and the system administrators are told by a bell on the screen (once an hour), with the error code and description Microsoft or Google returned.
- Common causes: an expired client secret (Microsoft 365), no admin consent or mailbox permission (Microsoft 365), a revoked or expired refresh token (Google: press "Connect with Google" again).

## SPF record settings
When the emails you send become junk mail, in many cases the "SPF record" setting of the domain is not enough. Register an SPF record in the settings of the domain. Setting DKIM and DMARC too makes the emails arrive more surely.  
[Reference 1](https://sendgrid.kke.co.jp/blog/?p=3509)  
[Reference 2](https://salt.iajapan.org/wpmu/anti_spam/admin/operation/information/spf_i01/)

## Send test email
With the settings above, you can send a test email, from the screen or by a command.

<figure class="dg" data-dg="mail_test" role="group" aria-label="What to check before the test email">
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Match the port and the encryption format</b><span class="dg-chips"><span>Good</span></span><small>tls for 587</small><small>ssl for 465</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>The port and the encryption format do not match</b><span class="dg-chips"><span>Avoid</span></span><small>Example: ssl with 587. The test email may give an error</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>Save, and then send the test email</b><span class="dg-chips"><span>Good</span></span><small>It is sent with the saved settings</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>Send the test email before you save</b><span class="dg-chips"><span>Avoid</span></span><small>Settings that are not saved are not used</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-mail"></i><div class="dg-t"><b>When there is no error but the mail does not arrive</b><small>Check the junk mail folder and the SPF record of the domain</small></div></div>
</div>
<figcaption>When the test email does not work, check these 3 points first</figcaption>
</figure>

### Run from screen
1. The system administrator opens [Detail Setting] of the System Setting screen.
2. Save "System mail settings" first (settings still being typed are not used).
3. In "Send TestMail" at the very bottom of the screen, enter the destination in "TestMail Send To" and press [Send TestMail].

![System setting screen](img/system_setting/system_setting_mail_testmail-b.png)

### Execute from command
Run the following command in the root folder of the project.

~~~
php artisan exment:notifytest --to=(mail destination)
~~~

### In case of transmission error
An error log is written to "storage/logs/laravel.log". Please check it.

## Common problems
| Problem | Where to look |
| --- | --- |
| The test email ends in an error | The combination of host name, port and encryption (587 with `tls`, 465 with `ssl`). Can the server reach the SMTP port? |
| No error, but nothing arrives | Is `MAIL_MAILER` in `.env` something other than `log`? The junk mail folder. The SPF record |
| Changing the settings on the screen does not change how mail is sent | Is `EXMENT_MAIL_SETTING_ENV_FORCE=true` in `.env`? |
| Notifications are set, but no email is sent | Notifications by date need the [task schedule](/additional_task_schedule). With a queue, is the queue worker running? ([Delayed execution of notification processing](/additional_queue)) |

## Next
- [Notifications](/notify)
- [Notification templates](/mail)
