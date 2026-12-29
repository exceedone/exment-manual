# 설치 절차(수동 설치)
Exment를 명령으로 하나씩 수동으로 설치하는 절차입니다.  
※어느 방법을 쓸지 망설여진다면 zip으로 설치하는 [간편 설치](/ko/quickstart_easy)를 권장합니다. composer 없이 설치할 수 있습니다.  
※이 페이지는 Exment v7.0.0 이후의 설치 절차입니다. Exment v6.x 이전(Laravel10.X, 관리 화면 라이브러리는 laravel-admin)에서는 Laravel의 버전이나 설치하는 패키지 등이 다릅니다. v6.x와 v7.0.0의 차이는 [업데이트 절차 v7.0.0](/update/v7_0_0)(영어)을 확인하십시오.  

## 설치의 흐름
1. **서버를 준비한다**(웹 서버와 데이터베이스)
2. **Laravel의 프로젝트를 만든다**
3. **`.env`를 바꾼다**(데이터베이스, 언어, 시간대 등)
4. **Exment를 설치한다**
5. **명령을 실행한다**
6. **초기 설정을 한다**

<span class="red bold">3의 `.env` 변경은 반드시 4의 앞에 하십시오.</span>

<figure class="dg" data-dg="manual_order" role="group" aria-label="수동 설치의 순서">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-server"></i><div class="dg-t"><b>서버를 준비한다</b><small>웹 서버와 데이터베이스</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>Laravel 프로젝트를 만든다</b><small>composer 명령으로</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-pencil"></i><div class="dg-t"><b>.env를 바꾼다</b><small>데이터베이스, 언어, 시간대</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet h"><i class="dg-n corner">4</i><i class="dg-i i-download"></i><div class="dg-t"><b>Exment를 설치한다</b><small>composer require</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">5</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>명령을 실행한다</b><small>php artisan exment:install 등</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">6</i><i class="dg-i i-check"></i><div class="dg-t"><b>초기 설정을 한다</b><small>브라우저에서</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>3 다음에 4를 한다</b><span class="dg-chips"><span>좋은 예</span></span><small>.env의 데이터베이스 설정을 사용하는 것으로 바꾼 뒤에 Exment를 설치한다</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>3보다 먼저 4를 한다</b><span class="dg-chips"><span>나쁜 예</span></span><small>데이터베이스가 초깃값 sqlite 그대로여서 오류가 표시된다</small></div></div>
</div>
<figcaption style="word-break:keep-all">헷갈리기 쉬운 것은 3과 4의 순서입니다. .env는 반드시 Exment를 설치하기 전에 바꿉니다</figcaption>
</figure>

## 주의점
- 설치에서 오류가 나온 경우는 [문제 해결](/ko/troubleshooting)을 참조하십시오.
- ※현재 대단히 죄송하지만, 설치 절차나 서버 구축에 대한 개별 문의는 받지 않고 있습니다. 개별 대응을 원하는 경우는 유상 지원을 신청하십시오.  

## 서버 구축
서버를 아직 만들지 않은 경우는 웹 서버와 데이터베이스 서버를 준비하십시오.  
만드는 방법은 [여기](/ko/server)를 확인하십시오.


## Exment 앱 설정
서버의 준비가 되면 Exment 앱의 설정을 합니다.

### Laravel 설치(프로젝트 만들기)
- 명령줄에서 다음 명령을 실행합니다.  
※만든 프로젝트의 폴더를 이 매뉴얼에서는 "루트 디렉터리"라고 부릅니다.  
※Exment는 현재 Laravel의 버전 12.X만 지원합니다. 그 밖의 버전으로는 설치하지 않도록 부탁드립니다.  

~~~
composer create-project "laravel/laravel=12.*" (프로젝트 이름)
cd (프로젝트 이름)
composer config audit.ignore PKSA-2q83-1815-s24b
~~~

- `composer config audit.ignore PKSA-2q83-1815-s24b`는 Composer 2.9 이상에서 필요합니다. Composer 2.9 이상의 의존 패키지 보안 확인이 권고 `PKSA-2q83-1815-s24b` 때문에 Exment가 쓰는 오래된 PDF 라이브러리(tecnickcom/tcpdf 6)를 막아서, 뒤의 `composer require exceedone/exment`가 오류로 멈춥니다. 이 권고는 인터넷의 파일을 PDF로 읽어 들이는 기능에 관한 것이며, Exment는 이 기능을 쓰지 않습니다. 이 명령은 이 1건만 확인에서 뺍니다. Exment가 새 PDF 라이브러리로 옮기면 필요 없어집니다.


### .env 변경

".env"를 열고 아래의 내용을 추가·변경합니다.

- <span class="red bold">.env의 변경은 다음의 "Exment 설치" 앞에 하십시오.</span>Laravel12의 초기 설정에서는 데이터베이스가 "sqlite"로 되어 있습니다. 변경하기 전에 Exment를 설치하면 오류가 표시됩니다.
- <span class="red bold">특히 아래의 값을 확인하십시오.</span>

| 항목 | 설명 |
|---|---|
| DB_CONNECTION | 사용하는 데이터베이스가 MySQL인지, MariaDB인지, SQL Server인지에 따라 값이 다릅니다 |
| 테이블 이름의 접두사(DB_PREFIX) | 사용할 수 없습니다. 비워 두십시오(`config/database.php`의 `prefix`도 같습니다) |
| APP_TIMEZONE, APP_LOCALE | 언어와 시간대입니다. 설치하기 전에 값을 넣으십시오 |
| APP_ENV, APP_DEBUG | 실제로 사용하는 사이트(운영 환경)에서는 `APP_ENV=production`, `APP_DEBUG=false`로 합니다. `APP_DEBUG=true`로 두면 오류가 났을 때 오류의 자세한 내용이 화면에 표시됩니다 |
| SESSION_DRIVER, CACHE_STORE, QUEUE_CONNECTION | 세션·캐시·큐의 설정입니다. 아래의 값으로 바꾸십시오(이유는 바로 아래를 보십시오) |

- Laravel12에서는 세션·캐시·큐의 초기값이 "database"로 되어 있습니다. 이대로 두면 설치하기 전에 화면을 열었을 때 오류가 나옵니다. 또한 메일 전송 등의 알림이 큐에 쌓인 채 실행되지 않습니다.
- v6.x 이전(Laravel10)과 같은 동작으로 하기 위해 아래의 값으로 바꾸십시오. 큐를 쓰는 경우는 [알림 처리의 지연 실행](/ko/additional_queue)을 참조하십시오.
- 다음 예는 MySQL의 경우입니다. `APP_URL`과 `DB_`로 시작하는 값을 사용하는 환경에 맞게 바꾸십시오. `.env`에 같은 이름의 행이 있을 때는 그 행을 바꿉니다(행의 처음에 `#`가 있을 때는 `#`를 지웁니다).

~~~
# 아래는 필수 설정 항목 --------------------
#기본 설정
APP_URL=http://XXXX.com #그 사이트에 접속하는 URL. "admin"은 필요 없음

# 운영 사이트의 설정. 오류의 자세한 내용을 화면에 표시하지 않습니다
APP_ENV=production
APP_DEBUG=false

# 데이터베이스의 설정값 변경
# DB_CONNECTION은 1행만 씁니다.
# MySQL의 경우는 mysql, MariaDB의 경우는 mariadb, SQL Server의 경우는 sqlsrv
DB_CONNECTION=mysql

DB_HOST=127.0.0.1 #데이터베이스의 호스트 이름
DB_PORT=3306 #데이터베이스의 포트 번호(SQL Server의 기본값은 1433)
DB_DATABASE=homestead #Exment용 데이터베이스 이름
DB_USERNAME=homestead #Exment용 데이터베이스의 사용자 이름
DB_PASSWORD=secret #Exment용 데이터베이스의 비밀번호

# 언어와 시간대의 설정(예는 일본어와 일본 시간). 복사·붙여넣기로 설정한다
APP_TIMEZONE=Asia/Tokyo
APP_LOCALE=ja

# 세션·캐시·큐의 설정. Laravel12의 초기값(database)에서 변경합니다
SESSION_DRIVER=file
CACHE_STORE=file
QUEUE_CONNECTION=sync


# 아래는 임의 설정 항목 --------------------

# https 통신의 경우는 다음 행의 처음에 있는 "# "를 지웁니다
# ADMIN_HTTPS=true

# 비밀번호 해시화(bcrypt)의 계산 비용(라운드 수). 임의 설정이며 기본값은 12입니다.
# OWASP는 10 이상을 권장합니다. 기본값을 바꾸고 싶은 경우에만 설정하십시오.
# 다른 비용으로 해시화된 비밀번호는 사용자가 다음에 로그인했을 때 자동으로 다시 해시됩니다.
# https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
BCRYPT_ROUNDS=12
~~~


### Exment 설치
- 루트 디렉터리에서 다음 명령을 실행합니다.  
※관리 화면 라이브러리 "exceedone/exment-admin-core"는 Exment의 의존 라이브러리로 자동으로 설치됩니다. 따로 설치할 필요는 없습니다.

~~~
composer config --no-plugins allow-plugins.kylekatarnls/update-helper true
composer require exceedone/exment=^7.0 -W

# Exment의 버전을 지정하고 싶은 경우는 대신 아래를 실행. 예: v7.0.0
composer require exceedone/exment=7.0.0 -W
~~~


### 명령 실행
- 다음 명령을 실행합니다.

~~~
php artisan vendor:publish --provider="Exceedone\Exment\ExmentServiceProvider"
php artisan passport:keys
php artisan exment:install
~~~

## 설정 완료
설치가 끝나면 이어서 [초기 설정](/ko/first_setting)을 하십시오.  


## 그 밖의 추가 설정
여기까지의 작업으로 Exment를 쓰기 시작할 수 있습니다. 다만 일부 기능을 쓰려면 추가 설정이 필요한 경우가 있습니다.  
다음 링크를 확인하십시오.  
- [추가 설정](/ko/quickstart_more)



[←설치-개요로 돌아가기](/ko/quickstart)
