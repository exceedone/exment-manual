# Groupware(공식 플러그인)
"Groupware"는 Exment의 그룹웨어 **공식 플러그인**입니다. 무료로 사용할 수 있습니다.  
이 페이지는 Groupware를 설치·설정하는 시스템 관리자와, 웹 메일·Office·채팅·캘린더를 사용하는 사용자를 위한 페이지입니다. 지금 제공하는 기능은 다음과 같습니다.

- **웹 메일**: Outlook·Gmail과 같은, 브라우저에서 쓰는 메일 소프트웨어
- **Office**: Word(.docx)·Excel(.xlsx)·PowerPoint(.pptx) 파일을 브라우저에서 동작하는 Office(주식회사 ibis의 [ibisOffice](https://github.com/ibisjp/ibis-office))로 보기·편집하기
- **채팅**: 그룹이나 2명의 방에서 이야기하기. 4명까지의 음성 통화도(기능 관리에서 켜기)
- **캘린더 연동**: 내 캘린더를 ICS로 내보내기. 다른 캘린더(ICS의 URL·Google 캘린더·Microsoft 365의 일정표)를 가져오기

- 소스 코드·설명: [exceedone/exment-plugins(groupware)](https://github.com/exceedone/exment-plugins/tree/main/groupware)
- 라이선스: GPL-3.0(Exment와 같음). ibisOffice는 AGPL-3.0-only입니다([ibisOffice의 라이선스](?id=ibisoffice의-라이선스)).
- 플러그인 목록에 표시되는 이름: Exment Plugin Groupware. 내부 이름은 `ExmentGroupware`, URL은 `/plugins/exment_groupware` 입니다.

<!-- 화면 사진: 웹 메일(img/plugin_groupware/gw_mail.png)과, Office로 연 파일(img/plugin_groupware/gw_office.png). 나중에 추가 -->

## 웹 메일
Exment는 메일 서버를 가지고 있지 않습니다. Outlook과 마찬가지로, 회사가 지금 쓰고 있는 메일 서버에 **IMAP**(수신)과 **SMTP**(전송)로 연결합니다. 메일은 서버에 남으므로 Outlook이나 스마트폰의 메일 앱과 함께 쓸 수 있습니다. Exment에 메일을 복사하지 않습니다.

- 폴더·목록(최신순, 한 페이지 50건)·읽기 창·검색(제목·보낸 사람·받는 사람·본문. 일본어도 지원)·안 읽음/플래그 지정으로 좁히기·플래그·이동(폴더로 끌어다 놓기도 지원)·스팸 메일·휴지통으로 삭제·폴더 만들기
- 새 메일·답장·전체 답장·전달(첨부 파일 포함)·Cc/Bcc·첨부(한 통에 25MB까지)·간단한 서식·서명·초안. `Ctrl+Enter` 로 전송
- 한 사용자가 여러 계정을 사용할 수 있습니다. 받은 편지함의 안 읽은 수는 1분마다 확인합니다.
- 일본어 메일(ISO-2022-JP·Shift_JIS)도 그대로 표시할 수 있습니다.

| 서비스 | 로그인 | 서버 |
| --- | --- | --- |
| Xserver | 비밀번호(사용자 이름은 메일 주소) | `sv****.xserver.jp`, IMAP 993/SMTP 465(SSL) |
| KAGOYA | 비밀번호(사용자 이름은 메일 계정 이름) | IMAP `m***.kagoya.net` 993, SMTP `smtp.kagoya.net` 465(SSL) |
| Microsoft 365 | Microsoft로 로그인(OAuth 2.0) | `outlook.office365.com` 993, `smtp.office365.com` 587(STARTTLS) |
| Gmail·Google Workspace | Google로 로그인(OAuth 2.0), 또는 앱 비밀번호 | `imap.gmail.com` 993, `smtp.gmail.com` 465 |
| 그 밖 | 비밀번호 | 어느 IMAP·SMTP 서버든 |

### Microsoft 365·Google을 사용할 때
시스템 관리자가 앱을 한 번 등록하고, 그 정보를 플러그인의 설정("관리자 설정" → "플러그인" → "Exment Plugin Groupware" → "설정")에 입력합니다. 등록에 쓰는 리디렉션 URI(`…/plugins/exment_groupware/mail/oauth/callback`)는 설정 화면에 표시됩니다.

- Microsoft: Azure portal의 "앱 등록"에서 웹 앱을 만듭니다. Office 365 Exchange Online의 위임된 권한 `IMAP.AccessAsUser.All`·`SMTP.Send` 와 `offline_access openid email profile` 이 필요합니다. 또한 테넌트의 관리자가 그 사용자의 SMTP 인증(SMTP AUTH)을 허용해야 합니다.
- Google: Google Cloud console에서 OAuth 클라이언트 ID(웹 애플리케이션)를 만듭니다. 스코프는 `https://mail.google.com/` 입니다. 사내에서 쓰는 Google Workspace라면 앱을 "내부"로 하면 Google의 심사는 필요 없습니다.

### 사용 방법
1. 왼쪽 메뉴의 "메일"(또는 `/plugins/exment_groupware/mail`)을 엽니다.
2. "계정 추가"를 클릭하고 서비스를 선택합니다.
3. Xserver·KAGOYA·그 밖의 경우에는 비밀번호를 입력합니다. Microsoft 365·Google의 경우에는 "로그인"을 클릭하고 각각의 화면에서 로그인합니다.

### 보안
- 비밀번호·토큰은 애플리케이션 키(`APP_KEY`)로 암호화하여 저장합니다.
- HTML 메일은 서버에서 위험한 부분을 없앤 뒤, 스크립트가 동작하지 않는 틀 안에 표시합니다. 외부 이미지는 "이미지 표시"를 클릭할 때까지 읽어 들이지 않습니다.
- 연결할 수 있는 것은 인터넷 주소의 메일용 포트뿐입니다. 사내 네트워크의 메일 서버에 연결할 때는 관리자가 설정의 "내부 네트워크의 메일 서버 허용"을 켭니다.

## Office
### 파일 공유의 파일
[파일 공유](/ko/file_server)에서 Word·Excel·PowerPoint 파일을 표시하면 "Office에서 열기" 버튼이 표시됩니다.

- 클릭하면 새 탭에서 편집기가 열립니다. **저장**하면 파일의 새 버전으로 저장됩니다(이전 버전은 버전 기록에 남습니다).
- 편집하려고 열어 둔 동안은 **체크아웃** 상태가 되어 다른 사용자는 변경할 수 없습니다. 편집기를 닫으면 체크인합니다. 보기 권한만 있는 사용자나, 다른 사용자가 체크아웃한 파일은 읽기 전용으로 엽니다.
- 편집하는 동안 다른 사용자가 저장한 경우에는 저장을 받지 않으므로, 덮어써서 내용이 사라지는 일은 없습니다.
- 서버에 LibreOffice가 없을 때는 파일 화면의 미리 보기 칸에 편집기를 읽기 전용으로 끼워 넣습니다. **LibreOffice는 필요 없습니다**(ibisOffice는 브라우저 안에서 동작합니다).
- 오른쪽 위의 닫기 버튼(×)을 클릭하면 체크인하고 편집기를 끝냅니다. "Office에서 열기"로 연 탭은 닫고, 그 밖의 경우에는 파일 화면으로 돌아갑니다(0.4.4 이상). 미리 보기에는 닫기 버튼을 표시하지 않습니다.
- **내용이 빈 파일**(0바이트. Windows의 "새로 만들기 → Word 문서"로 만든 것 등)은 확장자(docx·xlsx·pptx)에 맞는 종류의 새 문서로 엽니다. 저장하면 그 이름의 정식 문서가 됩니다(0.4.4 이상. 그보다 이전에는 스프레드시트로 열었습니다).

### 데이터의 첨부 파일
데이터에 첨부한 Word·Excel·PowerPoint 파일도 브라우저의 Office로 볼 수 있습니다(프로젝트 관리의 과제·Wiki·프로젝트의 파일 등). 파일 공유를 사용하지 않아도 동작합니다.

- 볼 수 있는 것은 그 파일을 다운로드할 수 있는 사용자뿐입니다.
- 그 데이터를 편집할 수 있는 사용자에게는 "편집"이 표시됩니다. 저장하면 첨부 파일의 내용이 업데이트되고, URL은 바뀌지 않습니다. 데이터에는 편집한 사용자와 이전 내용으로 가는 링크가 코멘트로 기록됩니다.
- Exment v7.2.1 이상에서는 이전 내용이 첨부 파일의 "이전 버전"("버전 n")으로 남습니다([교체와 이전 버전](/ko/data_details)). 보관할 수 있는 것은 첨부 파일 하나에 10개까지(`EXMENT_DOCUMENT_VERSION_LIMIT`)입니다. 상한을 넘으면 오래된 것부터 삭제되고, 첨부 파일을 삭제하면 함께 삭제됩니다.
- 그보다 이전 버전의 Exment에서는 이전 내용이 다른 파일로 남고, 코멘트의 링크에서만 열 수 있습니다. 첨부 파일을 삭제해도 이 파일은 삭제되지 않습니다.
- 편집할 수 있는 것은 첨부 파일뿐입니다(파일 열의 값은 대상이 아님). `EXMENT_FILE_DELETE_USERONLY` 가 `true` 인 사이트에서는 파일을 업로드한 사용자만 편집할 수 있습니다. 저장할 수 있는 파일 크기는 50MB까지입니다(Exment의 업로드 상한이 더 작으면 그 값).

## 채팅
그룹이나 2명의 방에서 이야기합니다. 처음에는 사용하지 않습니다. "관리자 설정" → "기능 관리"에서 **채팅**을 켜면 메뉴의 "채팅"에서 열 수 있습니다.

### 잘 맞는 회사
- 사내 연락을 메일보다 가볍게, Exment 안에서 끝내고 싶은 곳. 외부 채팅 서비스에 데이터를 두고 싶지 않은 곳.

### 할 수 있는 것
- **방**: 그룹 방은 만든 사람(소유자)이 이름과 멤버를 정합니다. 누구나 나갈 수 있습니다. 2명의 방은 두 사람 사이에 하나입니다.
- **메시지**: 줄바꿈·`code`·**굵게**·링크. `@이름` 은 그 사람에게 눈에 띄게 보이고, 그룹에서는 `@全員`(전원)도 쓸 수 있습니다. Ctrl+Enter로 보냅니다.
- **파일**: 첨부·붙여 넣기(10개까지, 1개 25 MB까지). 열 수 있는 것은 그 방의 멤버뿐입니다.
- **읽음과 안 읽음**: 내 메시지 아래에 "읽음 n", 방 목록에 안 읽은 수가 나옵니다.
- **알림**: 1대1 메시지와, 내 이름(또는 `@全員`)이 있는 메시지에서 벨이 울립니다. 프로젝트 관리(ExmentPM)가 있으면, 그 "알림" 설정대로 메일이나 Teams로도 보냅니다. "알림 끄기"로 그 방의 알림을 멈출 수 있습니다.
- **보관 기간**: 방의 소유자는 메시지를 남기는 기간(30일~5년, 또는 계속)을 정할 수 있습니다. 오래된 것은 파일까지 플러그인의 배치가 5분마다 지웁니다.
- **통화**: 기능 관리에서 **통화**를 켜면, 방의 [통화]로 4명까지의 음성 통화를 할 수 있습니다. 카메라와 화면 공유도 할 수 있습니다. 브라우저끼리 직접 연결하며(WebRTC, 암호화), 녹음은 하지 않습니다. 캘린더의 일정에서도 그 일정 참석자의 방에서 통화를 시작할 수 있습니다.

### 동작과 권한
- 새 메시지는 페이지를 보고 있는 동안은 3초마다, 다른 탭에 있을 때는 30초마다 확인하고, 30분 동안 아무것도 하지 않으면 멈춥니다. 새 서버는 필요 없습니다(Exment SaaS에서도 사용할 수 있습니다).
- 방은 멤버만 읽을 수 있습니다.
- 사용하는 사람에게는 Groupware의 "사용·접근"이 있는 역할 그룹이 필요합니다(없으면 403이 됩니다).

## 캘린더 연동
내 캘린더를 다른 캘린더 소프트웨어에서 보는 것(내보내기)과, 다른 캘린더를 Exment의 캘린더로 가져오는 것을 할 수 있습니다. 처음에는 사용하지 않습니다. "관리자 설정" → "기능 관리"에서 **캘린더 연동(ICS)**을 켜면(캘린더가 필요합니다), 캘린더의 도구 모음에 [연동]이 나옵니다.

### 무엇이 어느 방향으로 동기화되는가
| 동작 | 방향 | 내용 | 언제 |
| --- | --- | --- | --- |
| ICS 내보내기 | Exment → 캘린더 소프트웨어(Google 캘린더의 "URL로 추가"·Outlook·iPhone 등) | 그 사람의 일정과 참가하는 일정. 30일 전부터 365일 뒤까지. 반복은 한 번씩으로 펼침 | 소프트웨어가 URL을 읽을 때 |
| 다른 캘린더(ICS의 URL) | 다른 캘린더 → Exment | 30일 전부터 180일 뒤까지의 일정 | 15분마다·[지금 가져오기] |
| Google 캘린더·Microsoft 365의 일정표 | Google·Microsoft → Exment | 그 계정의 기본 캘린더(읽기만) | 15분마다·[지금 가져오기] |

- 가져온 일정은 그 사람의 것으로 들어가며, Exment에서는 바꿀 수 없습니다. Exment에서 다른 캘린더로는 쓰지 않습니다.
- 다른 사람에게는 링크의 보이기 설정대로 "일정 있음"만(처음 설정) 보이거나, 제목과 장소도 보입니다.
- 내보내기 URL에서는 로그인하지 않은 사람이 그 사람의 캘린더를 봤을 때와 같은 것만 보입니다("전체" 일정은 제목과 장소, 그 밖은 "일정 있음" 등).

### 설정
1. 캘린더의 [연동] → [URL 만들기]에서 내보내기 URL(`https://（サイト）/gw-calendar/ics/（トークン）.ics`)을 만들고, 캘린더 소프트웨어에 등록합니다.
2. 다른 캘린더를 읽을 때는 [캘린더 추가]에서 이름·ICS의 URL·다른 사람에게 보이는 방식을 넣습니다(1인당 10개까지).
3. Google·Microsoft의 캘린더를 읽을 때는 시스템 관리자가 Google·Microsoft에 앱을 등록하고, 플러그인의 설정("캘린더: Google 캘린더 가져오기" 등)에 클라이언트 ID와 시크릿을 넣습니다. 사용하는 사람은 [Google 연결]·[Microsoft 연결]로 로그인합니다.

### 간격과 직접 동작시킬 때
- 다른 캘린더는 15분마다 조금씩 시간을 어긋나게 하여 읽습니다(플러그인의 배치 `php artisan exment:batch --name=ExmentGroupware --param1=calendar` 와, 캘린더 화면을 연 뒤). 바로 읽을 때는 [지금 가져오기]를 누릅니다.
- Google은 바뀐 것만 읽습니다.

### 충돌했을 때·지웠을 때
- 다른 캘린더가 원본입니다. 다른 캘린더에서 지운 일정은 다음에 읽었을 때 Exment에서도 사라집니다.
- 읽지 못했을 때는 그 링크에 이유를 남기고, 다음에는 더 기다린 뒤 읽습니다(4시간까지). 읽지 못하는 캘린더 때문에 화면이 오류가 되는 일은 없습니다.

### 멈추는 방법과 로그
- 캘린더 하나를 멈출 때는 [연동] 화면에서 그 링크를 지웁니다. 내보내기 URL을 다른 사람이 알지 않게 하고 싶을 때도 [연동] 화면에서 다룹니다.
- 모두 멈출 때는 기능 관리에서 "캘린더 연동(ICS)"을 끕니다.
- 읽었는지·읽지 못했는지는 [연동] 화면의 링크마다 나옵니다.

### 키와 권한
- 다른 캘린더의 URL과 Google·Microsoft의 토큰은 암호화하여 저장하고, 화면과 로그에는 표시하지 않습니다(화면에 나오는 것은 호스트 이름뿐).
- Google은 `calendar.readonly`, Microsoft는 `Calendars.Read`·`offline_access` 권한만 요청합니다(읽기만).
- 다른 캘린더는 인터넷 주소의 80·443·8080·8443번 포트만 읽습니다. HTTP 프록시는 거치지 않습니다.
- 내보내기 URL은 라우트 캐시(`php artisan route:cache`)가 있으면 동작하지 않을 수 있습니다. 캐시하고 있는 사이트는 플러그인을 설치한 뒤에 다시 만듭니다.

## 기능 관리(Exment v7.2.1 이상)
- 웹 메일은 "관리자 설정" → "[기능 관리](/ko/feature)"에 "메일"(`exment_groupware.mail`)로 표시됩니다. 시스템 관리자가 사용·사용 안 함과, 사용할 수 있는 역할 그룹을 선택합니다.
- 전부터 이 플러그인을 설치해 둔 사이트에서는 업데이트 뒤에도 "사용"인 채입니다. **새로 설치한 사이트에서는 처음 상태가 "사용 안 함"입니다**. 기능 관리에서 "메일"을 "사용"으로 해 주십시오("사용 안 함"인 동안은 메일 화면이 404가 됩니다).
- Office는 파일 공유 기능의 설정을 따릅니다. 파일 공유가 "사용 안 함"인 경우에는 파일 공유의 "Office에서 열기"를 사용할 수 없습니다.

## 동작 요건
- Exment 7.1 이상(7.1·7.2에서 동작 확인)과 PHP 8.2 이상. 웹 메일과 데이터의 첨부 파일은 어느 버전에서도 동작합니다.
- 파일 공유의 파일을 열려면 파일 공유가 있는 Exment(v7.2.1 이상)가 필요합니다. 없는 경우에는 그 부분만 동작하지 않습니다.
- ibisOffice의 설치에는 PHP의 `zip` 확장과, 쓰기 가능한 사이트의 `public/`(약 125MB)이 필요합니다.
- Office를 사용하려면 WebGPU를 지원하는 브라우저(Chrome·Edge, 또는 Safari 26 이상)와 HTTPS 사이트가 필요합니다.
- LibreOffice나 Docker는 필요 없습니다. XServer 등의 임대 서버에서도 동작합니다(서버는 파일을 전달할 뿐이고, Office는 브라우저 안에서 동작합니다).

## 설치
1. 플러그인을 설치합니다. Exment v7.2.1 이상은 "기능 관리"에서, 그보다 이전 버전에서는 zip을 업로드합니다. 자세한 내용은 [공식 플러그인](/ko/plugin_official)을 참조하십시오.
2. Office를 사용하는 경우에는 시스템 관리자로 플러그인 화면(`/plugins/exment_groupware`)을 열고 "ibisOffice 0.8.9 설치"를 클릭합니다. ibisOffice의 릴리스(약 40MB, 압축을 풀면 125MB)를 다운로드하고, 정해진 SHA-256과 일치하는지 확인한 뒤 사이트의 `public/vendor/exment_groupware/ibisoffice/` 에 둡니다.

웹 서버가 여러 대인 경우나 `public/` 에 쓸 수 없는 경우에는, 압축을 푼 릴리스를 다른 곳에서 공개합니다. 그런 다음 플러그인 설정의 "ibisOffice 위치(URL)"에 `index.html` 이 있는 폴더의 URL을 입력합니다.

### 웹 서버의 설정
편집기는 크기가 크므로(`.wasm` 이 92MB, gzip으로 약 24MB), 압축하여 전달하고 브라우저에 캐시하게 하면 다운로드는 처음 한 번뿐이 됩니다. 설정하지 않으면 열 때마다 10초쯤 기다릴 수 있습니다.

**Apache(XServer 등의 임대 서버도)**
- 0.4.4 이상에서는 설치할 때 큰 파일의 `.gz` 복제본과 `public/vendor/exment_groupware/ibisoffice/.htaccess` 를 만듭니다. `.htaccess` 에는 `.wasm` 의 MIME 타입·1년간의 캐시·gzip을 지원하는 브라우저로의 `.gz` 복제본 전달(복제본이 없으면 `mod_deflate` 로 압축)을 설정합니다.
- 어느 설정이나 `IfModule` 안에 적혀 있으므로, 없는 모듈의 설정은 무시됩니다. 그러므로 `.htaccess` 가 유효한지(`AllowOverride All`. Exment 본체의 `.htaccess` 에도 필요합니다)만 확인해 주십시오.
- 0.4.3 이하로 설치한 ibisOffice는 0.4.4로 업데이트한 뒤 플러그인 화면에서 다시 한 번 설치하면 복제본과 `.htaccess` 가 만들어집니다.

**nginx**
nginx는 `.htaccess` 를 읽지 않습니다. 사이트의 설정에 다음 내용을 추가하고 설정을 다시 읽어 들입니다.

```nginx
# 사이트의 server { } 안, location / 보다 앞에
location ^~ /vendor/exment_groupware/ibisoffice/ {
    gzip_static on;            # 설치할 때 쓴 .gz 복제본을 보낸다
    gzip on;                   # 복제본이 없는 것은 그 자리에서 압축
    gzip_types application/wasm text/javascript application/javascript text/css application/json image/svg+xml;
    types { application/wasm wasm; }
    expires 1y;
    add_header Cache-Control "public, max-age=31536000, immutable" always;
    # location 안에서 add_header를 쓰면 server { } 의 것이 사라지므로 다시 한 번 쓴다
    add_header X-Frame-Options SAMEORIGIN always;
    add_header X-Content-Type-Options nosniff always;
    add_header Referrer-Policy strict-origin-when-cross-origin always;
    try_files $uri =404;
}
```

**어느 웹 서버에서나**
- **X-Frame-Options는 `DENY` 가 아니라 `SAMEORIGIN` 으로 합니다.** 편집기는 같은 사이트 안의 `iframe` 으로 표시되므로, `DENY` 이면 브라우저가 표시를 거부합니다(화면이 빈 채로 있습니다). Content-Security-Policy의 `frame-ancestors` 도 `'self'` 로 합니다.
- Content-Security-Policy를 설정한 사이트에서는 `script-src 'self' 'wasm-unsafe-eval'` 이 필요합니다.
- COOP·COEP 헤더는 필요 없습니다.

## ibisOffice의 라이선스
ibisOffice는 주식회사 ibis의 소프트웨어이며, AGPL-3.0-only와 상용 라이선스의 듀얼 라이선스입니다. 이 플러그인은 ibisOffice를 릴리스 그대로(수정하지 않고) 다른 틀에서 동작시키며, 플러그인 자체에는 포함하지 않습니다(ibis의 릴리스에서 다운로드합니다). 편집기 화면과 플러그인 화면에는 "Powered by ibisOffice"를 표시합니다.

## 자주 있는 문제
| 증상 | 확인할 것 |
| --- | --- |
| 메일 화면이 404가 됨 | 기능 관리에서 "메일"을 "사용"으로 했는지(새로 설치한 사이트에서는 처음 상태가 "사용 안 함"입니다) |
| Microsoft 365·Google로 로그인할 수 없음 | 플러그인 설정에 앱을 등록했는지. 리디렉션 URI가 설정 화면에 표시된 것과 일치하는지 |
| Microsoft 365로 보낼 수 없음 | 테넌트의 관리자가 그 사용자의 SMTP 인증(SMTP AUTH)을 허용했는지 |
| 사내 메일 서버에 연결할 수 없음 | 설정의 "내부 네트워크의 메일 서버 허용"을 켰는지 |
| "Office에서 열기"가 표시되지 않음·열리지 않음 | 파일 공유가 "사용"으로 되어 있는지. ibisOffice를 설치했는지. HTTPS 사이트에서 WebGPU를 지원하는 브라우저를 쓰고 있는지 |
| 편집기 화면이 빈 채로 있음 | X-Frame-Options가 `DENY` 로 되어 있지 않은지(`SAMEORIGIN` 으로 함). CSP의 `frame-ancestors` 와 `script-src 'wasm-unsafe-eval'` |
| 열 때마다 10초쯤 기다림 | [웹 서버의 설정](?id=웹-서버의-설정)에서 압축과 캐시를 켭니다 |

## 관련 항목
- [공식 플러그인](/ko/plugin_official)
- [파일 공유](/ko/file_server)
- [README(GitHub)](https://github.com/exceedone/exment-plugins/blob/main/groupware/README.md)

## 다음 페이지
[SNS 도구](/ko/plugin_sns)
