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
Note: SMTP setting example (Sakura Internet): [here](https://help.sakura.ad.jp/hc/ja/articles/206054132--%E3%83%A9%E3%82%A4%E3%83%88-%E3%82%B9%E3%82%BF%E3%83%B3%E3%83%80%E3%83%BC%E3%83%89-%E3%83%97%E3%83%AC%E3%83%9F%E3%82%A2%E3%83%A0-%E3%83%A1%E3%83%BC%E3%83%AB%E3%83%9C%E3%83%83%E3%82%AF%E3%82%B9-%E3%83%A1%E3%83%BC%E3%83%AB%E3%82%BD%E3%83%95%E3%83%88%E3%81%AE%E4%B8%80%E8%88%AC%E7%9A%84%E3%81%AA%E8%A8%AD%E5%AE%9A%E6%96%B9%E6%B3%95)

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

4. If you use the config cache, make it again with `php artisan config:cache`.

## SPF record settings
When the emails you send become junk mail, in many cases the "SPF record" setting of the domain is not enough. Register an SPF record in the settings of the domain. Setting DKIM and DMARC too makes the emails arrive more surely.  
[Reference 1](https://sendgrid.kke.co.jp/blog/?p=3509)  
[Reference 2](https://salt.iajapan.org/wpmu/anti_spam/admin/operation/information/spf_i01/)

## Send test email
With the settings above, you can send a test email, from the screen or by a command.

### Run from screen
1. The system administrator opens [Detail Setting] of the System Setting screen.
2. Save "System mail settings" first (settings still being typed are not used).
3. In "Send TestMail" at the very bottom of the screen, enter the destination in "TestMail Send To" and press [Send TestMail].

![System setting screen](img/system_setting/system_setting_mail_testmail.png)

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
