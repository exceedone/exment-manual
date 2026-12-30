# 메일 전송 설정
Exment에서 메일을 보내기 위한 설정과, 설정한 뒤에 테스트 메일을 보내는 절차입니다.  
이 페이지는 시스템 관리자용입니다. 알림, 2단계 인증 코드, 비밀번호 재설정 등의 메일을 보내려면 이 설정이 필요합니다.

절차는 다음 2가지입니다.

1. 메일을 보내는 방법을 설정한다(보통은 시스템 설정 화면에 SMTP의 설정을 입력합니다)
2. 테스트 메일을 보내서 도착하는지 확인한다

> ※ "메일이 도착하지 않는다", "메일이 스팸 메일로 분류된다"와 같은 메일 전송 기능에 대해서는 각 서버나 환경에 따른 부분이 크기 때문에, 문의 대상에서 제외합니다.  

## 개요
- Exment는 시스템에서 메일을 보내는 일이 있습니다.  
예:
    - 데이터 업데이트 알림
    - 2단계 인증
    - 비밀번호 재설정

- 메일을 보내려면 SMTP 등의 설정이 필요합니다.

- 설정 방법은 2가지가 있습니다.
    - [화면에서 설정(기본)](/ko/mailsend_setting?id=설정-방법-화면에서-설정) :   
    시스템 설정 화면에 SMTP의 설정을 입력합니다. 보통의 SMTP로 메일을 보낼 때는 이쪽을 씁니다.
    
    - [config 파일이나 env 파일로 설정](/ko/mailsend_setting?id=설정-방법-config-파일이나-env-파일로-설정):  
    Amazon SES 등 SMTP가 아닌 방법으로 메일을 보낼 때 씁니다. 서버에서 설정 파일을 고치거나 composer를 쓰거나 합니다. ※ 상급자용입니다.

<figure class="dg" data-dg="mail_choose" role="group" aria-label="메일 전송 방법의 선택">
<div class="dg-row">
<div class="dg-node c-green main"><i class="dg-i i-window"></i><div class="dg-t"><b>보통의 메일 서버(SMTP)</b><span class="dg-chips"><span>보통은 이쪽</span></span><small>시스템 설정 화면에 입력한다</small><small>호스트 이름·포트·사용자 이름·비밀번호</small></div></div>
<div class="dg-node c-blue"><i class="dg-i i-key"></i><div class="dg-t"><b>Microsoft 365·Google</b><small>비밀번호를 쓰지 않는 OAuth 2.0</small><small>기능 관리에서 켠 뒤 화면에서 설정</small></div></div>
<div class="dg-node c-gray"><i class="dg-i i-terminal"></i><div class="dg-t"><b>Amazon SES 등</b><span class="dg-chips"><span>상급자용</span></span><small>SMTP가 아닌 방법</small><small>서버의 .env에서 설정한다</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-mail"></i><div class="dg-t"><b>테스트 메일을 보낸다</b><small>도착하는지 확인한다</small></div></div>
</div>
<figcaption style="word-break:keep-all">사용하는 메일 서비스에 맞추어 하나를 고릅니다. 어느 방법이든 마지막에 테스트 메일로 확인합니다</figcaption>
</figure>

### 설정 방법-화면에서 설정
- 시스템 관리자가 시스템 설정 화면을 엽니다.

- 다음 설정을 입력합니다.
![시스템 설정 화면](../img/system_setting/system_setting_mail.png)  

- "설정: 시스템" → "시스템 설정"을 열고, 오른쪽 위의 버튼으로 [상세 설정]으로 바꿉니다. "시스템 메일 설정"에 다음 항목을 입력하고, 화면 아래의 [저장]을 누릅니다.

| 항목 | 입력할 내용 | 예 |
| --- | --- | --- |
| 호스트 이름 | SMTP 서버의 이름 | `smtp.example.com` |
| 포트 | SMTP의 포트 | `587`(STARTTLS), `465`(SSL) |
| 암호화 형식 | 암호화의 종류. 소문자로 입력합니다 | `tls`, `ssl` |
| 사용자 이름, 비밀번호 | SMTP 인증에 쓰는 계정 | `info@example.com` |
| 보낸 사람 주소 | 보낸 사람(From)으로 쓰는 주소 | `info@example.com` |
| 보낸 사람 표시 이름 | 받는 사람에게 보이는 이름. [알림 템플릿](/ko/mail)에 표시 이름을 입력했으면 그것이 우선입니다 | `Business System` |
| 메일 본문 유형 | "HTML" 또는 텍스트 | HTML |

- "호스트 이름"을 입력하고 저장하면 Exment는 화면의 설정을 써서 SMTP로 메일을 보냅니다.  
".env"의 "MAIL_MAILER"가 Laravel의 초기값인 "log"(메일을 보내지 않고 로그에 출력하는 설정) 그대로여도 SMTP로 보냅니다.  
※ ".env"의 "MAIL_MAILER"에 "log" 이외(sendmail, ses 등)를 설정했을 때는 그 전송 방법을 씁니다.  
※ ".env"에 "EXMENT_MAIL_SETTING_ENV_FORCE=true"를 설정했을 때는 화면의 설정은 쓰지 않습니다. 자세한 내용은 [config 파일이나 env 파일로 설정](/ko/mailsend_setting?id=설정-방법-config-파일이나-env-파일로-설정)을 보십시오.

※ SMTP 설정 예(Xserver의 경우): [여기](https://www.xserver.ne.jp/manual/man_mail_setting.php)  

※ SMTP 설정 예(사쿠라 인터넷의 경우): [여기](https://help.sakura.ad.jp/mail/2133/)  


### 설정 방법-config 파일이나 env 파일로 설정
Exment는 보통 화면의 "시스템 설정"에 등록한 값으로 메일을 보냅니다.  
Amazon SES 등 SMTP가 아닌 방법으로 메일을 보내고 싶을 때는 Laravel의 표준 방법(".env" 파일에 설정을 쓰는 방법)을 쓸 수 있습니다.  
이 방법을 쓸 때는 다음 설정을 하십시오. ※ 상급자용입니다.


- .env 파일을 열고 다음 설정값을 입력합니다.

~~~
EXMENT_MAIL_SETTING_ENV_FORCE=true
~~~

- 그런 뒤에 Laravel의 메일 전송 드라이버를 설정하십시오.

- 아울러 다음 설정도 .env에 입력하는 것을 권장합니다.

~~~
MAIL_FROM_ADDRESS=(보낸 사람 주소)
MAIL_FROM_NAME=(보낸 사람으로 표시되는 이름)
~~~

- Exment 폴더에서 `php artisan config:cache`를 실행합니다. 실행할 때까지 변경이 적용되지 않습니다. 자세한 내용은 [변경을 적용한다](/ko/config?id=변경을-적용한다)를 참조하십시오.

## OAuth 2.0으로 보내기(Microsoft 365, Google)
※ 이 기능은 Exment v7.3.0부터 쓸 수 있습니다.

Microsoft 365는 SMTP 기본 인증(사용자 이름과 비밀번호로 로그인)을 중단하고 있습니다. OAuth 2.0(SMTP XOAUTH2)을 쓰면 비밀번호 없이 Microsoft 365나 Google Workspace(Gmail)에서 메일을 보낼 수 있습니다.

### 기능 켜기
1. 시스템 관리자가 [기능 관리](/ko/feature)에서 "메일 OAuth 인증(Microsoft 365·Google)"을 켭니다.
2. 시스템 설정의 "시스템 메일 설정"에 다음을 입력합니다. 비밀번호는 비워 두어도 됩니다.

| 항목 | Microsoft 365 | Google |
|---|---|---|
| 호스트 이름 | smtp.office365.com | smtp.gmail.com |
| 포트 | 587 | 587 |
| 암호화 형식 | tls | tls |
| 사용자 이름 | 메일을 보내는 메일박스의 주소 | 메일을 보내는 Gmail·Workspace의 주소 |
| 보낸 사람 주소 | 사용자 이름과 같은 주소 | 사용자 이름과 같은 주소 |

호스트 이름과 포트를 입력하지 않으면 위의 값을 씁니다.

3. 시스템 설정 화면의 메뉴에서 "메일 OAuth 인증"을 열고, 아래와 같이 설정합니다.

### Microsoft 365
앱의 자격 증명(client credentials)으로 메일을 보냅니다. 범위(Scope)는 `https://outlook.office365.com/.default`(SMTP.SendAsApp)입니다.

1. [Microsoft Entra admin center](https://entra.microsoft.com/)에서 "App registrations" > "New registration"을 열고 앱을 등록합니다(리디렉션 URI는 필요 없습니다). "Application (client) ID"와 "Directory (tenant) ID"를 적어 둡니다.
2. "Certificates & secrets"에서 클라이언트 시크릿을 만들고 그 "Value"를 적어 둡니다(다시 표시되지 않습니다. 기한이 끝나기 전에 새로 만드십시오).
3. "API permissions" > "Add a permission" > "APIs my organization uses" > "Office 365 Exchange Online" > "Application permissions"에서 "SMTP.SendAsApp"을 추가한 뒤 "Grant admin consent"를 누릅니다.
4. Exchange Online PowerShell에서, 앱이 그 메일박스로 보낼 수 있게 합니다("Enterprise applications"에 표시되는 앱의 "Object ID"를 씁니다).

```powershell
Connect-ExchangeOnline
New-ServicePrincipal -AppId <Application (client) ID> -ObjectId <Enterprise application의 Object ID>
Add-MailboxPermission -Identity "<메일을 보내는 메일박스>" -User <Enterprise application의 Object ID> -AccessRights FullAccess
# 메일박스의 SMTP 인증이 꺼져 있을 때
Set-CASMailbox -Identity "<메일을 보내는 메일박스>" -SmtpClientAuthenticationDisabled $false
```

5. Exment의 "메일 OAuth 인증"에서 "Microsoft 365(앱 자격 증명)"를 고르고, 테넌트 ID·클라이언트 ID·클라이언트 시크릿을 입력한 뒤 저장합니다.
6. [테스트 메일](/ko/mailsend_setting?id=테스트-메일-전송)을 보내서 확인합니다.

Microsoft의 "[Authenticate an IMAP, POP or SMTP connection using OAuth](https://learn.microsoft.com/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth)"(영어)도 참고하십시오.

### Google
메일을 보내는 메일박스를 화면에서 한 번 "연결"합니다. Exment는 갱신 토큰(refresh token)을 암호화하여 저장하고, 메일을 보낼 때 액세스 토큰을 얻습니다. 범위(Scope)는 `https://mail.google.com/`입니다.

1. [Google Cloud console](https://console.cloud.google.com/)에서 프로젝트를 만들고 "OAuth consent screen"을 설정합니다. Google Workspace라면 사용자 유형 "Internal"이 가장 간단합니다.
"External"을 "Testing" 그대로 두면 갱신 토큰의 기한이 7일 만에 끝납니다. "In production"으로 바꾸십시오.
2. "Credentials" > "Create credentials" > "OAuth client ID"에서 "Web application" 유형으로 만듭니다. "Authorized redirect URI"에는 Exment의 "메일 OAuth 인증" 화면에 표시되는 URI를 그대로 복사해서 입력합니다(기본 설정에서는 `https://(Exment의 URL)/mail_oauth_setting/google/callback`, [URL에 "admin"이 붙는 사이트](/ko/additional_prefix)에서는 `https://(Exment의 URL)/admin/mail_oauth_setting/google/callback`). 클라이언트 ID와 클라이언트 시크릿을 적어 둡니다.
3. Exment의 "메일 OAuth 인증"에서 "Google(Workspace·Gmail)"을 고르고, 클라이언트 ID와 클라이언트 시크릿을 입력한 뒤 저장합니다.
4. "Google로 연결"을 누르고, 메일을 보내는 메일박스(시스템 설정의 사용자 이름)로 Google에 로그인하여 허용합니다. "메일박스를 연결했습니다"가 나오면 끝입니다.
5. [테스트 메일](/ko/mailsend_setting?id=테스트-메일-전송)을 보내서 확인합니다.

### 토큰을 얻을 수 없을 때
- 액세스 토큰은 보관해 두고, 기한이 끝나기 1분 전까지 다시 씁니다.
- 토큰을 얻을 수 없으면 메일 전송이 실패합니다([전송 오류가 났을 때](/ko/mailsend_setting?id=전송-오류가-났을-때)). 이때 시스템 관리자에게 화면의 종 모양 알림으로 알려 줍니다(1시간에 1번). Microsoft나 Google이 돌려준 오류 코드와 설명도 함께 표시됩니다.
- 자주 있는 원인: 클라이언트 시크릿의 기한이 끝남(Microsoft 365), 관리자 동의나 메일박스의 권한이 없음(Microsoft 365), 갱신 토큰이 취소되었거나 기한이 끝남(Google: "Google로 연결"을 다시 누르십시오).

## SPF 레코드 설정
- 보낸 메일이 스팸 메일이 될 때는 대부분 도메인의 "SPF 레코드" 설정이 모자랍니다. 도메인의 설정에서 SPF 레코드를 등록하십시오.  
DKIM과 DMARC도 설정하면 메일이 더 확실하게 도착합니다.  
[참고 1](https://sendgrid.kke.co.jp/blog/?p=3509)  
[참고 2](https://salt.iajapan.org/wpmu/anti_spam/admin/operation/information/spf_i01/)  


## 테스트 메일 전송
- 위의 설정으로 테스트 메일을 보낼 수 있습니다.  
화면에서도 명령으로도 보낼 수 있습니다.

<figure class="dg" data-dg="mail_test" role="group" aria-label="테스트 메일 전에 확인할 것">
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>포트와 암호화 형식을 맞춘다</b><span class="dg-chips"><span>좋은 예</span></span><small>587일 때는 tls</small><small>465일 때는 ssl</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>포트와 암호화 형식이 맞지 않는다</b><span class="dg-chips"><span>나쁜 예</span></span><small>예: 587인데 ssl. 테스트 메일이 오류가 될 수 있다</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>저장한 뒤에 테스트 메일을 보낸다</b><span class="dg-chips"><span>좋은 예</span></span><small>저장한 설정으로 보내진다</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>저장하기 전에 테스트 메일을 보낸다</b><span class="dg-chips"><span>나쁜 예</span></span><small>저장하지 않은 설정은 쓰이지 않는다</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-mail"></i><div class="dg-t"><b>오류는 없는데 도착하지 않을 때</b><small>스팸 메일함과 도메인의 SPF 레코드를 확인한다</small></div></div>
</div>
<figcaption style="word-break:keep-all">테스트 메일이 잘되지 않을 때는 이 3가지부터 확인합니다</figcaption>
</figure>

### 화면에서 실행
- 시스템 관리자가 시스템 설정 화면을 엽니다.

- "테스트 메일 받는 사람" 항목에 받는 사람을 입력하고 [테스트 메일 전송]을 누릅니다.

![시스템 설정 화면](../img/system_setting/system_setting_mail_testmail-b.png)  

※ 먼저 페이지 위쪽에 있는 "시스템 메일 설정"을 저장해야 합니다. 한 번 저장한 뒤에 테스트 메일을 보내십시오.


### 명령으로 실행
- 프로젝트의 루트 폴더에서 다음 명령을 실행하십시오.

~~~
php artisan exment:notifytest --to=(메일 받는 사람)
~~~

### 전송 오류가 났을 때
- "storage/logs/laravel.log"에 오류 로그가 나오니 확인하십시오.

## 자주 있는 문제
| 증상 | 확인할 것 |
| --- | --- |
| 테스트 메일이 오류가 된다 | 호스트 이름·포트·암호화 형식이 맞는지(587은 `tls`, 465는 `ssl`). 서버에서 SMTP의 포트로 연결할 수 있는지 |
| 오류는 없지만 메일이 도착하지 않는다 | `.env`의 `MAIL_MAILER`가 `log` 이외인지. 스팸 메일함. SPF 레코드 |
| 화면의 설정을 바꿔도 메일을 보내는 방법이 바뀌지 않는다 | `.env`에 `EXMENT_MAIL_SETTING_ENV_FORCE=true`가 있는지 |
| 알림을 설정했는데 메일이 가지 않는다 | 날짜로 보내는 알림에는 [작업 스케줄](/ko/additional_task_schedule)이 필요합니다. 큐를 쓰고 있으면 큐 워커가 동작하고 있는지([알림 처리의 지연 실행](/ko/additional_queue)) |

## 다음 페이지
- [알림·메일 전송 설정](/ko/notify)
- [알림 템플릿](/ko/mail)
