# (고급 사용자용, 베타 버전) Azure Web Apps로 환경 구축
Azure App Service(Web Apps)의 Linux와 Azure Database for MySQL에 Exment를 설치하는 절차입니다.

> **이 절차는 실제 Azure에서 끝까지 시험했습니다.**
> - 시험한 날과 크기: 2026년 12월 30일, Exment 7.3.23, App Service(Linux, PHP 8.3)의 Basic B1, Azure Database for MySQL Flexible Server 8.4의 B1ms
> - 동작한 것: 설치, 화면 표시, 작업 스케줄, 백업과 복원, 업데이트
> - 시험하지 않은 것: B1보다 큰 요금제, 웹 앱을 여러 대로 늘리는 구성, Azure Blob Storage, Redis, 가상 네트워크(VNet)
>
> Basic B1에서는 명령이 시작되기까지 시간이 걸립니다(절차 7). 운영 환경에서는 가상 머신(Linux)에 [Linux로 환경 구축](/ko/install_linux) 절차로 설치하는 방법이나 [Docker](/ko/install_docker)를 사용하는 방법도 검토하십시오.

전체 흐름은 다음과 같습니다.

1. MySQL 만들기
2. 웹 앱 만들기
3. 문서 루트를 `public`으로 하기
4. PHP 설정하기
5. Exment 올리기
6. 설치하기
7. 작업 스케줄(WebJobs) 설정하기
8. 파일·세션을 둘 곳 정하기(스케일 아웃할 때)

<figure class="dg" data-dg="azure_shape" role="group" aria-label="Azure에 설치했을 때의 완성된 구성">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>브라우저</b><small>사용자의 PC·스마트폰</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-amber"><div class="dg-title"><i class="dg-i i-cloud"></i>Azure</div>
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-server"></i>App Service(웹 앱)</div>
<div class="dg-node c-blue h main"><i class="dg-i i-window"></i><div class="dg-t"><b>Exment</b><small>nginx와 PHP로 동작</small></div></div>
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-i i-file"></i><div class="dg-t"><b>/home 폴더</b><small>Exment와 첨부 파일을 두는 곳</small><small>재시작해도 남음</small></div></div>
<div class="dg-node c-violet"><i class="dg-i i-clock"></i><div class="dg-t"><b>작업 스케줄</b><small>WebJobs로 1분마다 호출하도록 설정</small></div></div>
</div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-i i-data"></i><div class="dg-t"><b>데이터베이스</b><small>Azure Database for MySQL</small></div></div>
</div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">웹 앱 안에서 Exment가 동작하고 데이터는 Azure의 MySQL에 들어갑니다. /home 밖에서 변경한 내용은 재시작하면 사라집니다</figcaption>
</figure>

※Azure Portal의 항목 이름은 영어로 적었습니다. 포털을 한국어로 사용하는 경우에는 메뉴 이름이 다릅니다.

## 구성
이 페이지에서는 다음 구성으로 만듭니다.

- Azure App Service(Linux)
    - 런타임: PHP 8.3(Exment 7.3의 [동작 환경](/ko/server?id=동작-환경)은 PHP 8.2 이상이며, 8.3을 권장합니다)
    - 웹 서버: nginx(App Service의 PHP 환경에 들어 있습니다)
    - 요금제: Basic 이상("Always on"을 사용하기 위해)
- Azure Database for MySQL - Flexible Server
    - MySQL 8.4(8.0도 사용할 수 있지만, Azure의 표준 지원은 2027-01-31까지입니다)
- 필요할 때만
    - Azure Blob Storage(첨부 파일 등을 두는 곳)
    - Azure Managed Redis(세션·캐시를 두는 곳. 웹 앱을 여러 대로 할 때)

App Service에서는 `/home` 아래의 폴더만 남습니다(다시 시작해도 지워지지 않고, 여러 대가 함께 사용합니다). Exment는 `/home/site/wwwroot`에 둡니다. 그 밖의 곳에서 바꾼 내용은 다시 시작하면 사라집니다.

## 주의점

- 사용하는 환경이나 버전에 따라 이 절차대로 설정하지 못할 수 있습니다. 양해해 주십시오.
- 이 페이지에는 Exment를 Azure App Service에서 동작시키는 절차만 적었습니다. Azure 조작, SSH, 데이터베이스 등 일반적인 IT 지식은 설명하지 않습니다. 양해해 주십시오.
- 명령의 `<resource-group-name>`과 `<app-name>`은 사용하는 리소스 그룹 이름과 웹 앱 이름으로 바꾸십시오. `az` 명령은 [Azure Cloud Shell](https://shell.azure.com) 등에서 실행합니다.
- 설치 중에 오류가 나오면 [문제 해결](/ko/troubleshooting)과 이 페이지의 "[문제가 생겼을 때](/ko/install_azure_web_apps?id=문제가-생겼을-때)"를 보십시오.
- 이 절차는 Microsoft의 [Tutorial: PHP app with MySQL and Redis](https://learn.microsoft.com/en-us/azure/app-service/tutorial-php-mysql-app)와 [Configure a PHP app](https://learn.microsoft.com/en-us/azure/app-service/configure-language-php?pivots=platform-linux)을 바탕으로 했습니다.

## 절차

### 1. MySQL 만들기
Azure Portal에서 "Azure Database for MySQL flexible server"를 만듭니다.

- 버전: 8.4
- Compute + storage: 임의(작게 시작한다면 예를 들어 Burstable B1ms)
- 관리자 사용자 이름과 비밀번호: 임의
- 네트워크: 다음 중 하나
    - **Public access**: "Allow public access from any Azure service within Azure to this server"를 켭니다. ※이 설정은 다른 고객의 구독을 포함하여 Azure에서 오는 모든 접속을 허용합니다. 추측하기 어려운 비밀번호를 반드시 설정하십시오. 접속하는 곳을 더 제한하려면 이 설정을 끄고, 웹 앱을 만든 뒤에 웹 앱의 아웃바운드 IP 주소만 방화벽 규칙에 추가합니다.
    - **Private access(VNet integration)**: MySQL을 가상 네트워크 안에 둡니다. 웹 앱에도 같은 가상 네트워크로의 "VNet integration"이 필요합니다.

※웹 앱을 만드는 화면의 "Database" 탭에서 "MySQL - Flexible Server"를 선택하면 웹 앱, 가상 네트워크, MySQL(프라이빗)을 한꺼번에 만들 수도 있습니다(Microsoft 자습서의 방법입니다).

Azure Database for MySQL은 초깃값으로 암호화된 접속(TLS 1.2)만 받습니다(`require_secure_transport = ON`). 이 설정 그대로 사용합니다.

#### Exment용 데이터베이스와 사용자
MySQL에 접속하여 Exment용 **빈** 데이터베이스와 그 데이터베이스를 사용할 수 있는 사용자를 만듭니다. 자신의 PC에서 접속할 때는 방화벽 규칙에 PC의 IP 주소를 추가한 뒤 다음과 같이 접속합니다(인증서 파일은 [DigiCert Global Root G2](https://cacerts.digicert.com/DigiCertGlobalRootG2.crt.pem)입니다).

~~~
mysql -h (서버 이름).mysql.database.azure.com -u (관리자 사용자 이름) -p --ssl-mode=REQUIRED --ssl-ca=DigiCertGlobalRootG2.crt.pem
~~~

~~~sql
CREATE DATABASE exment_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'exment_user'@'%' IDENTIFIED BY '(비밀번호)';
GRANT ALL PRIVILEGES ON exment_database.* TO 'exment_user'@'%';
~~~

※MySQL이 웹 앱과 같은 가상 네트워크 안에만 있을 때는 절차 6의 SSH에서 접속해도 됩니다.

### 2. 웹 앱 만들기
Azure Portal에서 "App Service" → "Create" → "Web App"을 선택하고 다음 설정으로 만듭니다.

- Publish: Code
- Runtime stack: PHP 8.3
- Operating system: Linux
- Region: 임의(MySQL과 같은 지역으로 합니다)
- Pricing plan(요금제): Basic 이상  
※Basic B1에서 시험했을 때, 화면은 대부분 2~3초, 때때로 4~8초에 열렸고, `php artisan` 명령은 시작하는 데만 약 30초가 걸렸습니다. 시간은 그때의 혼잡한 정도에 따라 달라집니다. B1보다 큰 요금제의 속도는 확인하지 않았습니다.  
※새 구독에서는 선택할 수 있는 요금제가 제한될 수 있습니다("[문제가 생겼을 때](/ko/install_azure_web_apps?id=문제가-생겼을-때)").

만든 뒤에 웹 앱의 "Settings" → "Configuration" → "General settings"에서 다음과 같이 설정합니다.

- Always on: On  
※Off(초깃값) 그대로 두면 20분 동안 접속이 없을 때 앱이 멈추고, 절차 7의 작업 스케줄이 동작하지 않습니다. Always on은 Basic 이상의 요금제에서 사용할 수 있습니다.
- HTTPS Only: On

Azure CLI로 설정할 때는 다음 명령을 사용합니다.

~~~
az webapp config set --resource-group <resource-group-name> --name <app-name> --always-on true
~~~

### 3. 문서 루트를 `public`으로 하기
Exment(Laravel)는 `public` 폴더를 웹의 입구로 사용합니다. App Service의 PHP 환경은 nginx로 동작하며, 처음 설정에서는 `/home/site/wwwroot`가 입구입니다.  
nginx의 설정 파일(`/etc/nginx/sites-available/default`)을 직접 고쳐도 다시 시작하면 원래대로 돌아갑니다. 그래서 설정 파일을 Exment 폴더에 두고, 시작할 때마다 복사하도록 합니다.

**(1) Exment의 루트 폴더에 `default`라는 이름의 파일을 만듭니다.**  
다음 내용은 Microsoft의 샘플([laravel-tasks의 default](https://github.com/Azure-Samples/laravel-tasks/blob/main/default))에 업로드할 수 있는 파일의 크기(`client_max_body_size`)를 추가한 것입니다. nginx는 초깃값으로 1MB보다 큰 파일을 받지 않습니다. Exment의 권장값(10MB)까지의 파일을 업로드하려면 파일보다 조금 크게 합니다(보내는 데이터에는 다른 입력값도 들어가기 때문입니다). 시험했을 때 `10M`에서는 정확히 10MB(10,485,760바이트)인 파일이 "413"으로 거부되었고, `20M`에서는 받아들여졌습니다. 절차 4의 `post_max_size`도 같은 값으로 하십시오.

~~~
server {
    listen 8080;
    listen [::]:8080;
    root /home/site/wwwroot/public;
    index  index.php index.html index.htm;
    server_name  example.com www.example.com;
    port_in_redirect off;
    client_max_body_size 20M;

    location / {
        index  index.php index.html index.htm hostingstart.html;
        try_files $uri $uri/ /index.php?$args;
    }

    location = /50x.html {
        root   /html/;
    }

    # Disable .git directory
    location ~ /\.git {
        deny all;
        access_log off;
        log_not_found off;
    }

    location ~ [^/]\.php(/|$) {
        fastcgi_split_path_info ^(.+?\.php)(|/.*)$;
        fastcgi_pass 127.0.0.1:9000;
        include fastcgi_params;
        fastcgi_param HTTP_PROXY "";
        fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
        fastcgi_param PATH_INFO $fastcgi_path_info;
        fastcgi_param QUERY_STRING $query_string;
        fastcgi_intercept_errors on;
        fastcgi_connect_timeout         300;
        fastcgi_send_timeout           3600;
        fastcgi_read_timeout           3600;
        fastcgi_buffer_size 128k;
        fastcgi_buffers 4 256k;
        fastcgi_busy_buffers_size 256k;
        fastcgi_temp_file_write_size 256k;
    }
}
~~~

※이 파일은 줄바꿈 문자를 LF로 하여 저장하십시오(Windows의 CRLF 그대로이면 제대로 동작하지 않을 수 있습니다).

**(2) 시작 명령을 설정합니다.**  
웹 앱의 "Settings" → "Configuration" → "Stack settings"의 "Startup command"에 다음 명령을 넣고 저장합니다.

~~~
cp /home/site/wwwroot/default /etc/nginx/sites-available/default && service nginx reload
~~~

Azure CLI로 설정할 때는 다음 명령을 사용합니다.

~~~
az webapp config set --resource-group <resource-group-name> --name <app-name> --startup-file "cp /home/site/wwwroot/default /etc/nginx/sites-available/default && service nginx reload"
~~~

`default` 파일은 절차 5에서 Exment와 함께 올립니다.

### 4. PHP 설정하기

#### 확장 기능
App Service의 PHP 8.3 환경에는 Exment에 필요한 확장 기능(gd(FreeType 포함), mbstring, intl, zip, bcmath, pdo_mysql, sodium, opcache 등)이 처음부터 들어 있습니다.  
들어 있는 확장 기능은 절차 6의 SSH에서 `php -m`을 실행하여 확인할 수 있습니다.

#### php.ini의 설정값
Exment의 [권장 설정](/ko/server?id=권장-설정)에 맞추어 php.ini의 값을 바꿉니다. `/home/site/ini`에 .ini 파일을 두고, 그 폴더를 읽도록 설정합니다.

**(1) 앱 설정 `PHP_INI_SCAN_DIR`을 추가합니다.**  
다음 명령을 실행합니다(포털의 "Settings" → "Environment variables" → "App settings"에서 추가해도 됩니다).

~~~
az webapp config appsettings set --resource-group <resource-group-name> --name <app-name> --settings PHP_INI_SCAN_DIR="/usr/local/etc/php/conf.d:/home/site/ini"
~~~

※`/usr/local/etc/php/conf.d`는 원래의 설정 폴더입니다. 지우지 말고 `:`로 구분하여 `/home/site/ini`를 추가합니다. 원래의 폴더를 지우면 nginx가 404를 돌려주게 됩니다.

**(2) SSH에서 .ini 파일을 만듭니다.**  
웹 앱의 "Development Tools" → "SSH" → "Go"로 SSH를 열고 다음 명령을 실행합니다. 파일은 `echo`로 씁니다.

~~~
cd /home/site
mkdir ini
echo "memory_limit = 512M" >> ini/exment.ini
echo "max_input_vars = 10000" >> ini/exment.ini
echo "upload_max_filesize = 10M" >> ini/exment.ini
echo "post_max_size = 20M" >> ini/exment.ini
echo "max_file_uploads = 100" >> ini/exment.ini
echo "max_execution_time = 180" >> ini/exment.ini
~~~

**(3) 웹 앱을 다시 시작합니다**("Overview"의 "Restart").

### 5. Exment 올리기
App Service에 Exment 파일을 올립니다. 여기서는 자신의 PC에서 Exment 폴더를 만들고 zip으로 묶어 배포하는 방법을 설명합니다.

#### (1) PC에서 Exment 폴더 만들기
PC에 PHP 8.3과 composer를 설치하고, [수동 설치](/ko/quickstart_manual) 절차로 Exment 폴더를 만듭니다.  
※App Service와 같은 PHP 버전(8.3)으로 만드십시오.

~~~
composer create-project "laravel/laravel=12.*" exment
cd exment
composer config audit.ignore PKSA-2q83-1815-s24b
~~~

- `composer config audit.ignore PKSA-2q83-1815-s24b`는 Composer 2.9 이상에서 필요합니다. Composer 2.9 이상은 의존 패키지의 보안 확인(`PKSA-2q83-1815-s24b`) 때문에 Exment가 사용하는 오래된 PDF 라이브러리(tecnickcom/tcpdf 6)를 설치하지 않으며, 뒤의 `composer require exceedone/exment`가 오류로 멈춥니다. 이것은 PDF에 인터넷의 파일을 불러오는 기능의 문제이며, Exment는 이 기능을 사용하지 않습니다. 이 명령은 이 한 건만 확인에서 제외합니다. Exment가 새 PDF 라이브러리로 옮기면 필요 없게 됩니다.

이어서 `.env`를 열고 다음 값을 바꿉니다. 그 밖의 값(언어, 시간대 등)은 [수동 설치](/ko/quickstart_manual)의 ".env 변경"과 같습니다. **`.env`는 다음 `composer require`를 실행하기 전에 바꾸십시오.**

~~~
APP_URL=https://(웹 앱 이름).azurewebsites.net

DB_CONNECTION=mysql
DB_HOST=(서버 이름).mysql.database.azure.com
DB_PORT=3306
DB_DATABASE=exment_database
DB_USERNAME=exment_user
DB_PASSWORD=(비밀번호)
# Azure Database for MySQL에 암호화된 접속으로 연결하기 위한 인증서(App Service에 들어 있습니다)
MYSQL_ATTR_SSL_CA=/etc/ssl/certs/ca-certificates.crt

APP_TIMEZONE=Asia/Tokyo
APP_LOCALE=ja

SESSION_DRIVER=file
CACHE_STORE=file
QUEUE_CONNECTION=sync

# App Service에서는 로드 밸런서가 HTTPS를 받고, 웹 앱에는 HTTP로 도착합니다
ADMIN_HTTPS=true
ADMIN_USE_APP_URL=true
ADMIN_TRUST_PROXY_IPS=*
~~~

- `ADMIN_HTTPS` 등의 의미는 [리버스 프록시를 쓰는 경우의 설정](/ko/additional_reverse_proxy)을 보십시오.
- `MYSQL_ATTR_SSL_CA`는 Laravel 12의 `config/database.php`가 읽는 설정입니다. PC에는 이 파일이 없을 수 있으므로, PC에서는 Exment의 데이터베이스 처리를 실행하지 마십시오.

이어서 Exment를 설치합니다.

~~~
composer config --no-plugins allow-plugins.kylekatarnls/update-helper true
composer require exceedone/exment=^7.0 -W
php artisan vendor:publish --provider="Exceedone\Exment\ExmentServiceProvider"
php artisan passport:keys
~~~

※시험했을 때, PC에서 Azure의 MySQL에 접속할 수 없으면 PC의 `php artisan` 명령(`composer require` 마지막의 `package:discover` 등)이 몇 분 동안 멈추는 일이 있었습니다. 그럴 때는 명령 앞에 `DB_HOST=127.0.0.1`을 붙여 실행하십시오(예: `DB_HOST=127.0.0.1 php artisan passport:keys`). 그 명령을 실행하는 동안에만 값이 바뀌고 `.env`는 바뀌지 않습니다.

마지막으로 절차 3의 `default` 파일을 이 폴더(`artisan`과 같은 곳)에 둡니다.

#### (2) .env의 값을 앱 설정으로 하기(선택)
비밀번호 등의 비밀 정보를 zip에 넣고 싶지 않을 때는 `.env`의 값을 웹 앱의 "App settings"에 넣을 수도 있습니다. 앱 설정은 환경 변수로 PHP에 전달되며, 저장할 때 암호화됩니다. Laravel은 같은 이름의 환경 변수가 있으면 `.env`보다 환경 변수를 사용합니다.

~~~
az webapp config appsettings set --resource-group <resource-group-name> --name <app-name> --settings DB_PASSWORD="(비밀번호)"
~~~

- 앱 설정을 바꾸면 웹 앱이 다시 시작됩니다.
- **APP_KEY**는 데이터 암호화에 사용하는 키입니다. `composer create-project`를 실행할 때 `.env`에 들어갑니다. 앱 설정에 넣을 때는 `.env`의 값을 그대로 복사하십시오. 비어 있을 때는 PC에서 `php artisan key:generate --show`를 실행하여 만든 값을 넣습니다. **설치한 뒤에 APP_KEY를 바꾸면 암호화한 데이터를 읽을 수 없게 됩니다.**
- 절차 7의 작업 스케줄이 앱 설정의 값을 읽을 수 있는지는 확인하지 않았습니다. 처음에는 `.env`에 적어 두기를 권장합니다.

#### (3) zip으로 묶어 배포하기
Exment 폴더의 **내용**을 zip으로 묶습니다(폴더 자체는 넣지 않습니다. zip을 열었을 때 맨 위에 `artisan`과 `public`이 보이도록 합니다). Windows에서는 WSL이나 Git Bash 등에서 다음 명령을 실행합니다.

~~~
cd exment
zip -r ../exment.zip .
~~~

다음 명령으로 App Service에 배포합니다. 내용은 `/home/site/wwwroot`에 풀리고, 웹 앱이 다시 시작됩니다.

~~~
az webapp deploy --resource-group <resource-group-name> --name <app-name> --src-path ../exment.zip
~~~

- zip 배포는 초깃값으로 빌드(`composer install`)를 하지 않습니다. 위의 절차에서는 `vendor`도 zip에 들어 있으므로 그대로 두면 됩니다(앱 설정 `SCM_DO_BUILD_DURING_DEPLOYMENT=true`로 하면 배포할 때 `composer install`이 실행됩니다).
- zip의 크기 상한은 2,048MB입니다.
- **설정을 바꾸거나 다시 시작한 직후에는 2~3분 기다린 뒤 배포하십시오.** 다시 시작하는 도중에 배포하면 502 오류로 실패할 수 있습니다.
- **"504"나 "GatewayTimeout"이 나와도 바로 다시 실행하지 마십시오.** Basic B1에서는 약 4분 만에 명령의 시간이 초과되었지만, 배포는 계속되어 약 6분 만에 성공했습니다. 다음 명령이나 포털의 "Deployment Center"의 "Logs"에서 끝났는지 확인합니다.

~~~
az webapp log deployment list --resource-group <resource-group-name> --name <app-name>
~~~

- GitHub Actions 등 다른 배포 방법을 사용해도 됩니다.

※[간편 설치](/ko/quickstart_easy)용 zip(`https://exment.net/downloads/en/exment.zip`)을 사용할 수도 있습니다. 압축을 풀면 `exment` 폴더가 생기므로 다음 순서로 진행합니다.

1. `exment` 폴더 안에 절차 3의 `default`를 둡니다.
2. `exment` 폴더 안의 `.env`를 편집기로 열고, 위의 "(1) PC에서 Exment 폴더 만들기"와 같은 값(`APP_URL`, `DB_…`, `MYSQL_ATTR_SSL_CA`, `ADMIN_…`)으로 바꿉니다. 같은 이름의 행이 있으면 그 행을 고칩니다. 없는 행은 파일 끝에 줄바꿈을 넣은 뒤 새 행에 추가합니다.
3. `exment` 폴더의 **내용**을 zip으로 묶어 배포합니다.

`.env`를 바꾸지 않고 배포하면 화면의 URL이 `http`가 되고, 화면 디자인이 깨질 수 있습니다.

### 6. 설치하기
웹 앱의 "Development Tools" → "SSH" → "Go"로 SSH를 열고 다음 명령을 실행합니다.

~~~
cd /home/site/wwwroot
php artisan exment:install
~~~

설치가 끝나면 브라우저에서 `https://(웹 앱 이름).azurewebsites.net/admin`을 열고 [초기 설정](/ko/first_setting)을 합니다. `/admin`으로 열리지 않으면 붙이지 않고 여십시오.

![설치한 뒤에 열리는 초기 설정 화면(영어)](../img/install/azure_initialize.webp)

초기 설정을 마치고 로그인하면 대시보드가 열립니다. 이 페이지의 그림은 영어 화면입니다.

![로그인한 뒤의 대시보드(영어)](../img/install/azure_home.webp)

- 간편 설치용 zip을 사용했을 때는 위의 SSH 명령 외에, 브라우저에서 웹 앱의 URL(끝에 `/admin`을 붙입니다)을 열고 화면의 안내([간편 설치](/ko/quickstart_easy))에 따라 설치하는 방법도 있습니다.
- 초기 설정의 "저장"은 Basic B1에서 40초 정도 걸렸습니다. 끝날 때까지 화면을 닫지 말고 기다리십시오.
- SSH에서 바꾼 파일 가운데 남는 것은 `/home` 아래뿐입니다.
- 권한 오류(Permission denied)가 나오면 SSH에서 `php artisan exment:setup-dir`을 실행하십시오([파일 권한 설정](/ko/server?id=파일-권한-설정)).
- App Service의 `/home`에서는 파일의 권한을 바꿀 수 없습니다. 그래서 [보안 점검](/ko/security_check)의 "중요 파일의 권한"과 "로그와 개인 정보"는 "수정이 필요합니다" 그대로 남습니다. SSH와 "Advanced Tools(Kudu)"는 꼭 필요한 사람만 열 수 있게 하십시오.

"중요 파일의 권한"은 다음과 같이 표시됩니다(12월 30일에 시험했을 때의 화면).

![보안 점검의 "중요 파일의 권한"(영어)](../img/install/azure_security.webp)

### 7. 작업 스케줄(WebJobs) 설정하기
Exment의 알림, 자동 백업 등에는 `php artisan schedule:run`을 1분마다 실행하는 설정이 필요합니다([작업 스케줄](/ko/additional_task_schedule)).  
App Service(Linux)에는 cron이 없으므로 App Service의 **WebJobs**(정해진 시간에 실행되는 스크립트)를 사용합니다.

**(1) 앱 설정을 추가합니다.** Linux에서 WebJobs를 사용할 때는 `WEBSITE_SKIP_RUNNING_KUDUAGENT`를 `false`로 합니다.

~~~
az webapp config appsettings set --resource-group <resource-group-name> --name <app-name> --settings WEBSITE_SKIP_RUNNING_KUDUAGENT=false
~~~

**(2) PC에서 다음 2개의 파일을 만듭니다.** 둘 다 줄바꿈 문자는 LF로 합니다.

`run.sh`

~~~
#!/bin/bash
cd /home/site/wwwroot
php artisan schedule:run
~~~

`settings.job`(매분 0초에 실행하는 설정입니다. WebJobs의 CRON은 맨 앞에 "초"가 있습니다)

~~~
{
    "schedule": "0 * * * * *"
}
~~~

**(3) 2개의 파일을 zip으로 묶습니다.** zip의 맨 위에 `run.sh`와 `settings.job`이 있도록 합니다. `run.sh`에는 실행 권한을 줍니다.

~~~
chmod +x run.sh
zip exment-schedule.zip run.sh settings.job
~~~

**(4) WebJob을 추가합니다.** 웹 앱의 "Settings" → "WebJobs" → "Add"에서 다음과 같이 넣습니다.

- Name: 임의(예: exment-schedule)
- File Upload: 만든 zip
- Type: Triggered
- Triggers: Scheduled
- CRON Expression: `0 * * * * *`

**(5) 동작하는지 확인합니다.** WebJob의 "Logs"에서 1분마다 실행되는지 확인합니다. Exment 쪽에서는 `.env`에 `EXMENT_DEBUG_MODE_SCHEDULE=true`를 추가하고 `LOG_LEVEL`을 `debug`로 한 뒤 `php artisan config:clear`를 실행하면, `storage/logs/laravel.log`에 1분마다 로그가 나옵니다([작업 스케줄](/ko/additional_task_schedule)의 "로그 출력"). 확인이 끝나면 추가한 행을 지우고 `LOG_LEVEL`을 원래 값으로 되돌린 뒤 `php artisan config:clear`를 다시 실행하십시오(설정 캐시를 사용하는 경우에는 `php artisan config:cache`). SSH에서 `echo`로 추가할 때는 먼저 `.env`의 마지막 행이 줄바꿈으로 끝나는지 확인하십시오(설치한 뒤에는 줄바꿈이 없을 수 있으며, 그대로 추가하면 마지막 행에 이어 붙습니다).

이 방법의 주의점입니다.

- **Always on이 필요합니다**(절차 2). Off이면 20분 동안 접속이 없을 때 앱이 멈추고 WebJob도 실행되지 않습니다. Always on은 Basic 이상의 요금제에서 사용할 수 있습니다.
- 스케줄로 실행되는 WebJob은 웹 앱을 여러 대로 늘려도 그중 1대에서만 실행됩니다(같은 처리가 두 번 실행되지 않습니다).
- 배포를 GitHub 등의 소스 관리에 연결한 경우에는 포털에서 WebJob을 추가할 수 없습니다. 이 경우에는 `run.sh`와 `settings.job`을 Exment 폴더의 `App_Data/jobs/triggered/exment-schedule/`에 두고 함께 배포합니다.
- 시험한 결과(Basic B1): 1번의 처리는 대부분 30초~1분에 끝났고, 거의 모든 시간에 1분마다 실행되었습니다. 배포나 복원 같은 무거운 처리를 하는 동안에는 1번에 4분 정도 걸리거나 도중에 중지되었습니다. 혼잡한 정도에 따라 3~4분마다 실행될 수도 있습니다. 사용하는 요금제에서의 간격은 위의 (5)로 확인하십시오. **반드시 1분마다 실행하려면 작은 Linux 가상 머신이나 Docker에서 cron으로 `php artisan schedule:run`을 실행하십시오.** 이 경우 첨부 파일 등을 App Service의 `/home`에 두면 다른 서버에서 읽을 수 없으므로, 절차 8의 Azure Blob Storage에 두어야 합니다.

### 8. 파일·세션(스케일 아웃할 때)

#### 파일
첨부 파일, 백업, 템플릿, 플러그인은 초깃값으로 Exment 폴더의 `storage` 아래(`/home/site/wwwroot/storage`)에 저장됩니다. `/home`은 다시 시작해도 지워지지 않고 웹 앱을 여러 대로 늘려도 함께 사용하므로, 그대로 사용할 수 있습니다.  
Azure Blob Storage에 두려면 [파일 저장 위치 변경](/ko/additional_file_saveplace)의 "Azure Blob" 절차로 설정하십시오.

#### 세션·캐시
웹 앱이 1대일 때는 `SESSION_DRIVER=file`과 `CACHE_STORE=file` 그대로 두면 됩니다.  
웹 앱을 여러 대로 늘릴 때는 세션과 캐시를 Redis에 두기를 권장합니다. Azure에서는 Azure Managed Redis를 사용합니다. 설정은 [세션·캐시의 드라이버 변경](/ko/additional_session_cache_driver)의 "Web 서버 쪽"을 보십시오.

- App Service의 PHP 환경에는 Redis 확장 기능(phpredis)이 들어 있습니다.
- Azure Managed Redis는 암호화된 접속(TLS)으로 연결합니다. Microsoft의 자습서에서는 포트를 10000으로 하고, `config/database.php`의 Redis 접속에 `'scheme' => 'tls',`를 추가합니다. Exment에서는 세션이 사용하는 `default`와 캐시가 사용하는 `cache` 양쪽에 추가합니다.

~~~php
        'default' => [
            'scheme' => 'tls',
            'url' => env('REDIS_URL'),
            'host' => env('REDIS_HOST', '127.0.0.1'),
            // (이하는 그대로)
~~~

### 백업
App Service의 PHP 환경에는 `mysql`과 `mysqldump` 명령이 들어 있습니다(2026년 12월 현재 MariaDB 10.11의 클라이언트). 시험했을 때 MySQL 8.4에 대해 `php artisan exment:backup`의 백업과 `php artisan exment:restore`의 복원이 모두 오류 없이 끝났습니다(데이터가 거의 없는 상태에서 백업 약 2분, 복원 약 4분). [백업](/ko/backup)을 보십시오.  
또한 데이터베이스는 Azure Database for MySQL의 자동 백업도 사용하십시오(초깃값으로 매일 만들어지고 7일 동안 남습니다. 1~35일로 바꿀 수 있으며, 원하는 시점으로 되돌릴 수 있습니다). 첨부 파일 등은 `/home/site/wwwroot/storage`를 따로 저장하거나 Azure Blob Storage에 두십시오.

### 업데이트

<figure class="dg" data-dg="azure_update" role="group" aria-label="Azure에 설치한 Exment를 업데이트하는 흐름">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-n corner">1</i><i class="dg-i i-zip"></i><div class="dg-t"><b>백업하기</b><small>서버의 .env와 storage도 저장하기</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-box"></i><div class="dg-t"><b>새 Exment의 zip 준비하기</b><small>zip에 .env와 storage를 넣지 않기</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-upload"></i><div class="dg-t"><b>zip을 Azure에 배포하기</b><small>"504"가 나와도 바로 다시 하지 말고, 끝났는지 확인하기</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">4</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>SSH에서 명령어 실행하기</b><small>php artisan exment:update --force</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-n corner">5</i><i class="dg-i i-check"></i><div class="dg-t"><b>확인하기</b><small>버전이 새 버전인지</small><small>화면이 열리는지</small></div></div>
</div>
<div class="dg-foot box" style="word-break:keep-all;overflow-wrap:anywhere">zip에 .env와 storage를 넣지 않으면 서버에 있는 두 가지는 그대로 남습니다.</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">먼저 백업하고, zip을 배포한 다음, 마지막에 명령어를 실행합니다</figcaption>
</figure>

Exment를 업데이트할 때는 다음 순서로 진행합니다. 자세한 내용은 [업데이트](/ko/update)도 보십시오.

1. 서버에서 [백업](/ko/backup)을 만듭니다. 서버의 `.env`와 `storage` 폴더도 PC에 저장합니다.
2. PC의 폴더에서 `composer update`를 실행합니다.
3. PC의 폴더 내용을 zip으로 묶습니다. **이때 `.env`와 `storage` 폴더는 zip에 넣지 않습니다.** 넣지 않으면 서버의 `.env`와 첨부 파일은 그대로 남습니다.

~~~
zip -r ../exment-update.zip . -x ".env" "storage/*"
~~~

4. 절차 5의 (3)과 같은 명령으로 이 zip을 배포합니다.
5. SSH에서 다음 명령을 실행합니다.

~~~
cd /home/site/wwwroot
php artisan exment:update --force
~~~

※이전 버전에만 있던 파일은 서버에 남습니다.

## 문제가 생겼을 때
로그는 웹 앱의 "Monitoring" → "App Service logs"에서 "Application logging"을 File System으로 하면 "Log stream"에서 볼 수 있습니다. Exment의 로그는 `/home/site/wwwroot/storage/logs/laravel.log`에도 나옵니다.

| 증상 | 확인할 것 |
| --- | --- |
| Exment 화면이 아니라 App Service의 처음 페이지나 404가 나온다 | 절차 3의 시작 명령이 저장되어 있는지, `/home/site/wwwroot/default`가 있는지, `default`의 줄바꿈 문자가 LF인지. Log stream에서 시작할 때의 로그를 확인합니다 |
| "413 Request Entity Too Large"가 나온다 | `default`의 `client_max_body_size`와 절차 4의 `upload_max_filesize`, `post_max_size` |
| `PHP_INI_SCAN_DIR`을 추가했더니 모두 404가 되었다 | 값이 `/usr/local/etc/php/conf.d:/home/site/ini`처럼 원래의 폴더를 `:`로 구분하여 남기고 있는지 |
| php.ini의 값이 바뀌지 않는다 | `/home/site/ini`에 .ini가 있는지, 웹 앱을 다시 시작했는지. SSH에는 앱 설정이 전달되지 않으므로 SSH의 `php -i`는 `/home/site/ini`를 읽지 않습니다. `PHP_INI_SCAN_DIR=/usr/local/etc/php/conf.d:/home/site/ini php -i`로 확인합니다 |
| "Connections using insecure transport are prohibited"가 나온다 | `MYSQL_ATTR_SSL_CA=/etc/ssl/certs/ca-certificates.crt`가 `.env`나 앱 설정에 있는지 |
| 요금제를 선택하면 "additional quota"(할당량 부족) 오류가 나온다 | 그 구독에서 사용할 수 있는 수(할당량)가 0입니다. 포털의 "Quotas"에서 App Service의 증가를 신청하거나, 다른 요금제나 지역을 선택합니다 |
| 배포 명령이 "502"나 "504"로 끝난다 | 절차 5의 (3). 바로 다시 실행하지 말고 배포 로그에서 결과를 확인합니다 |
| 데이터베이스에 접속할 수 없다(시간 초과) | MySQL의 네트워크 설정(Azure 서비스에서의 접근 허용 또는 VNet integration). 방화벽을 바꾼 내용이 반영되기까지 5분 정도 걸릴 수 있습니다 |
| 화면의 URL이 http가 된다, 화면 디자인이 깨진다, 로그인한 뒤 되돌아간다 | `APP_URL`이 https인지, `ADMIN_HTTPS`, `ADMIN_USE_APP_URL`, `ADMIN_TRUST_PROXY_IPS`([리버스 프록시](/ko/additional_reverse_proxy)) |
| "No application encryption key has been specified." 등의 오류 | `APP_KEY`가 `.env`나 앱 설정에 있는지 |
| 알림이나 자동 백업이 동작하지 않는다 | Always on이 On인지, `WEBSITE_SKIP_RUNNING_KUDUAGENT=false`인지, WebJob의 로그, `EXMENT_DEBUG_MODE_SCHEDULE=true`와 `LOG_LEVEL=debug`의 로그(절차 7) |
| 백업이 실패한다 | `storage/app/backup-runs`의 로그. 데이터베이스는 Azure Database for MySQL의 자동 백업도 사용할 수 있습니다(위의 "백업") |
| SSH에서 바꾼 파일이 다시 시작한 뒤 원래대로 돌아갔다 | `/home` 밖의 파일은 남지 않습니다. 설정은 `/home` 아래에 두고, 시작할 때마다 사용하는 것은 시작 명령으로 복사합니다 |
| 로그에 `GET /robots933456.txt`의 404가 나온다 | App Service가 동작하는지 확인하기 위한 것이며 문제가 없습니다 |
