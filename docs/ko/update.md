# 업데이트
Exment를 새 버전으로 하는 절차입니다.  
어느 버전에서 무엇이 바뀌었는지는 [릴리스 노트](/release_note)(영어)를 보십시오.

<!-- mv:update -->
**동영상으로 보기(69초)**  
업데이트 순서를 알 수 있습니다. 먼저 백업하고, 마지막에 버전과 건수를 확인합니다.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/update_en.webp" width="1280" height="720" aria-label="업데이트" style="max-width:100%;height:auto"><source src="/media/howto/update_x.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="ko" label="한국어" src="/docs/media/howto/update_ko.vtt?v=b1" default></video>

<small>음성: 영어, Kokoro(합성 음성), 한국어 자막. 화면의 데이터와 이름은 가상입니다.</small>
<!-- /mv:update -->

## 업데이트의 흐름
1. **지금의 버전을 확인한다**
2. **백업을 받는다**
3. **업데이트한다**(지금의 버전에 따라 절차가 달라집니다)
4. **업데이트한 뒤에 확인한다**(포함된 공식 플러그인의 새 버전도 확인합니다)

## 1. 지금의 버전을 확인한다
- 화면에서 본다: "시스템 설정" → "시스템 버전 정보" → "현재 버전"
- 파일에서 본다: `composer.lock`의 `exceedone/exment`의 `version`

## 2. 백업을 받는다
업데이트하기 전에 데이터의 백업을 받으십시오. 자세한 내용은 [백업](/ko/backup)을 보십시오.

- 관리자로 Exment에 로그인하고 왼쪽 메뉴의 "관리자 설정" → "백업"을 엽니다.
- 오른쪽 위의 [백업] 버튼을 누릅니다. 데이터와 첨부 파일의 백업이 만들어집니다.
- 만들어진 백업 파일을 눌러 다운로드해 둡니다.
- 다운로드한 zip을 열어 이름이 `.sql`로 끝나는 파일의 크기를 확인합니다. 0바이트인 파일이 있으면 백업이 완전하지 않으므로, 다시 백업한 뒤 업데이트하십시오. 자세한 내용은 [백업 확인 방법](/ko/backup?id=check_backup_db)을 보십시오.
- 업데이트한 뒤에 비교할 수 있도록, 주요 테이블의 데이터 건수를 적어 둡니다.
- `composer.json`과 `composer.lock`도 Exment 폴더 밖에 복사해 둡니다. [업데이트 전 버전으로 되돌릴](/ko/update?id=go-back) 때 필요합니다.

※ 아래의 "업데이트 배치"를 쓸 때는 배치가 자동으로 백업을 받습니다.

※ MySQL 서버에서 직접 `mysqldump`로 덤프를 받는 사이트는 먼저 [직접 mysqldump를 사용할 때](/ko/backup?id=mysqldump-mysql)를 읽으십시오.

## 3. 업데이트한다
### 어느 절차를 쓸지
지금의 버전과 올리고 싶은 버전으로 정해집니다.

| 지금의 버전 | 할 일 |
|---|---|
| **v7.x**(v7 안에서 새롭게 한다) | 아래의 "[일반 업데이트](/ko/update?id=일반-업데이트)"로 올라갑니다. <span class="red bold">단, v7.2.x에서 v7.3.0 이상은 "[v7.3으로 업데이트](/ko/update/v7_3_0)"</span>(composer.json의 내용에 따라서는 `composer update`만으로는 v7.2 그대로입니다) |
| **v6.x 이하** | 먼저 아래의 "[오래된 버전에서 올릴 때](/ko/update?id=오래된-버전에서-올릴-때)"의 절차가 필요합니다 |

- v7.0.x에서 v7.1.0 이상으로 올리면 <span class="red bold">화면 디자인이 "모던"으로 바뀝니다.</span> 이전의 겉모습으로 되돌리려면 [시스템 설정](/ko/system_setting)의 "화면 디자인"에서 "클래식"을 고르십시오.

### 일반 업데이트
방법은 3가지 있습니다. 어느 것이든 하는 일은 같습니다(백업 → 새 프로그램을 받는다 → 데이터베이스를 새롭게 한다).

| 방법 | 맞는 사람 |
|---|---|
| **A. 업데이트 배치(권장)** | 서버에서 파일 하나를 실행하기만 하고 싶다 |
| **B. 명령으로 한다** | 하나씩 직접 실행하고 싶다 |
| **C. 자동 업데이트** | 매일 자동으로 새 버전으로 하고 싶다([자동 업데이트](/ko/update_auto)) |

**v7.3.10·v7.2.14 이하의 사이트**: 처음 한 번은 별도의 절차가 필요할 수 있습니다(평소 절차로는 오류 없이 이전 버전에 머무르거나, Composer 2.9 이상에서 `composer update`가 멈출 수 있습니다). [Updating Exment](/update_vs_upgrade)(영어)를 참조하세요.

#### A. 업데이트 배치(권장)
**(1) 배치를 다운로드한다(처음 한 번만)**

Exment를 설치한 폴더(프로젝트의 루트 디렉터리)에 둡니다.

| 서버 | 할 일 |
|---|---|
| Windows | [ExmentUpdateWindows.bat](https://exment.net/downloads/cmd/ExmentUpdateWindows.bat)을 다운로드하여 폴더에 둔다 |
| Linux | 아래의 명령(`ExmentUpdateLinux.sh`) |
| Xserver | 아래의 명령(`ExmentUpdateLinuxXserver.sh`) |
| 사쿠라 인터넷 | 아래의 명령(`ExmentUpdateLinuxSakura.sh`) |
| Mac | [ExmentUpdateLinux.sh](https://exment.net/downloads/cmd/ExmentUpdateLinux.sh)를 다운로드하여 폴더에 두고 `chmod 775 ExmentUpdateLinux.sh`를 실행한다 |

Linux·Xserver·사쿠라 인터넷은 폴더 안에서 다음 명령을 실행합니다(쓰시는 서버의 2행만).

~~~
# Linux
wget https://exment.net/downloads/cmd/ExmentUpdateLinux.sh
chmod 775 ExmentUpdateLinux.sh

# Xserver
wget https://exment.net/downloads/cmd/ExmentUpdateLinuxXserver.sh
chmod 775 ExmentUpdateLinuxXserver.sh

# 사쿠라 인터넷
wget https://exment.net/downloads/cmd/ExmentUpdateLinuxSakura.sh
chmod 775 ExmentUpdateLinuxSakura.sh
~~~

※ 2021년 4월 13일보다 전에 다운로드한 배치를 쓰시는 경우는 새것으로 바꾸십시오.

**(2) 배치를 실행한다**

폴더 안에서 실행합니다.

~~~
# Linux·Mac
sh ExmentUpdateLinux.sh

# Xserver
sh ExmentUpdateLinuxXserver.sh

# 사쿠라 인터넷
sh ExmentUpdateLinuxSakura.sh

# Windows
ExmentUpdateWindows.bat
~~~

배치는 다음 일을 차례로 합니다.

- 데이터의 백업
- 새 프로그램을 받아서 바꿔 넣는다
- 데이터베이스를 새롭게 한다

**백업 확인(2번째 줄이 `v1.4.2` 이상인 배치):** 업데이트 전에 방금 만든 백업의 내용을 확인합니다. 데이터베이스 파일이 비어 있거나 도중에 잘려 있거나 필요한 테이블이 없으면, 아무것도 바꾸지 않고 멈춥니다. 사이트는 이전 그대로입니다. 모든 파일을 끝까지 보는 것은 아니므로, 주요 테이블 5개 이외의 `.sql`이 도중에 잘린 것은 알아차리지 못할 수 있습니다. 아래 항목도 `v1.4.2` 이상인 배치의 동작입니다.

- Windows용은 2번째 줄이 `v1.4.2` 이상인 파일만 사용하십시오. `v1.4.0` 파일이 남아 있으면 새 파일로 바꾸십시오.
- 멈췄을 때는 그 백업으로 복원하지 마십시오. 화면(자동 실행일 때는 로그)에 나오는 이유를 해결하고 다시 실행합니다.
- 데이터베이스 사용자의 권한이 부족한 경우가 많습니다. [필요한 권한과 부여하는 명령](/ko/backup?id=backup-db-rights)을 보십시오.
- 권한을 부여할 수 없을 때(호스팅 서버 등)는 phpMyAdmin 등 다른 방법으로 데이터베이스를 백업하고, 아래의 "B. 명령으로 한다"로 업데이트하십시오.
- 백업을 S3·FTP·SFTP 등에 두는 사이트에서는 배치가 안을 볼 수 없습니다. 이에 대한 안내를 한 줄 표시하고 그대로 업데이트합니다. [백업 확인 방법](/ko/backup?id=check_backup_db)대로 직접 확인하십시오.
- 업데이트할 수 있는 버전은 Exment 6.2·7.0·7.1·7.2·7.3이며, 각 계열 안에서 업데이트합니다. 다른 버전(개발 버전 등)이거나 버전을 알 수 없을 때는 업데이트 전에 멈춥니다.
- 같은 폴더에서 두 개를 동시에 실행할 수 없습니다(Linux·Mac·Xserver·Sakura용). 실행 중에는 Exment 폴더에 `exment-update.lock` 폴더가 생기고, 끝나면 없어집니다. 강제로 끝났을 때(서버가 멈췄을 때 등)는 남습니다. 12시간보다 오래된 것은 한 줄 안내를 표시하고 그대로 업데이트를 계속합니다. 그 전에는 "Another run of this script is going on …"이라고만 나오고 아무것도 하지 않습니다. 바로 실행하려면, 다른 실행이 없는지 확인한 뒤 Exment 폴더에서 `rm -r exment-update.lock`을 실행하고 다시 실행하십시오. Windows용도 동시에 두 개를 실행할 수 없습니다. 강제로 끝나도 지워야 할 것은 남지 않습니다.
- 업데이트가 도중에 끊겨 Exment가 시작되지 않을 때는, 다시 실행하면 해야 할 일이 표시됩니다(Linux·Xserver·Sakura용은 이전 패키지로 되돌리고, Windows용은 새 패키지를 다시 설치합니다). 그대로 실행한 뒤 한 번 더 실행하십시오. `composer.lock`이 없던 사이트는 이전 버전으로 돌아가지 않고, 다음 실행에서 업데이트가 끝납니다.
- 이전의 `composer update`가 도중에 끊겨 `composer.lock`의 버전과 설치된 Exment의 계열이 다를 때는, 업데이트 전에 멈추고 계속하는 방법을 표시합니다. 그대로 실행한 뒤 다시 실행하십시오.
- SQL Server 사이트에서는 쓸 수 없습니다. Exment의 백업이 동작하지 않아 항상 업데이트 전에 멈춥니다. [SQL Server 백업](/ko/backup_sqlserver)을 받고, 아래의 "B. 명령으로 한다"로 업데이트하십시오.
- v1.4.2는 Xserver와 Sakura Internet의 실제 서버에서는 아직 확인하지 않았습니다.
- 데이터베이스 업데이트에서 멈추고 해결할 수 없을 때는 [업데이트 전 버전으로 되돌리기](/ko/update?id=go-back)를 보십시오.

#### B. 명령으로 한다
먼저 위의 "2. 백업을 받는다"를 하십시오.  
그런 뒤에 폴더 안에서 다음 명령을 실행합니다.

~~~
cd (프로젝트의 루트 디렉터리)
composer update
php artisan exment:update
~~~

**7.2·7.1·7.0을 유지하면서 업데이트할 때와 7.0·7.1에서 7.2로 올릴 때**는 위의 명령 대신 다음 4줄을 실행하십시오(7.2로 올릴 때는 그대로 `~7.2.0`입니다. 7.1을 유지하면 `~7.1.0`, 7.0을 유지하면 `~7.0.0`으로 씁니다). composer.json의 내용에 따라서는 `composer update`만으로 7.3 등 새 계열로 올라갑니다.

~~~
composer require --no-update "exceedone/exment:~7.2.0"
composer config audit.ignore PKSA-2q83-1815-s24b
composer update
php artisan exment:update
~~~

- 두 번째 줄은 번호 목록을 새로 씁니다. config → audit → ignore에 직접 넣은 번호는 없어집니다. 있으면 모든 번호를 공백으로 구분하여 하나의 명령에 쓰십시오.
- composer.json에 `aacotroneo/laravel-saml2`가 남아 있는 사이트는 [릴리스 노트](/release_note)의 명령(7.1·7.0, 영어)이나 [Updating Exment](/update_vs_upgrade)의 명령(7.2, 영어)을 사용하십시오.
- 7.1·7.0의 운영 사이트(APP_ENV=production)에서는 `php artisan exment:update`가 "Are you sure you want to run this command?"라고 묻습니다. 처음에는 No가 선택되어 있으므로 y를 눌러 "● Yes"가 된 것을 확인한 뒤 Enter를 누르십시오. 그대로 Enter를 누르면 "Command cancelled."라고 나오고 데이터베이스는 업데이트되지 않습니다(그때는 다시 실행하십시오). cron 등 터미널이 없는 곳에서는 묻지 않고 "Command cancelled."라고 나오며 데이터베이스는 업데이트되지 않습니다(종료 코드는 0입니다). 그때는 이어서 `php artisan migrate --force`를 실행하십시오.

**6.2 사이트**는 다음 3줄입니다. `-W`는 붙이지 않습니다. 패키지 이름을 쓰지 않는 `composer update`도 사용하지 않습니다.

~~~
composer require --no-update "exceedone/exment:~6.2.24"
composer update exceedone/exment exceedone/laravel-admin
php artisan exment:update
~~~

- composer.json에 `aacotroneo/laravel-saml2`가 남아 있는 사이트는 6.2 최신 버전의 [릴리스 노트](/release_note)(영어)에 있는 해당 사이트용 절차를 사용하십시오.
- 6.2의 운영 사이트(APP_ENV=production)에서는 `php artisan exment:update`가 "Are you sure you want to run this command?"라고 묻습니다. 처음에는 No가 선택되어 있으므로 y를 눌러 "● Yes"가 된 것을 확인한 뒤 Enter를 누르십시오. 그대로 Enter를 누르면 "Command cancelled."라고 나오고 데이터베이스는 업데이트되지 않습니다(그때는 다시 실행하십시오). cron 등 터미널이 없는 곳에서는 묻지 않고 "Command cancelled."라고 나오며 데이터베이스는 업데이트되지 않습니다(종료 코드는 0입니다). 그때는 이어서 `php artisan migrate --force`를 실행하십시오.

어느 경우든 마지막에 두 가지를 확인하십시오. `php artisan migrate:status`에 Pending이 없는 것(버전만으로는 데이터베이스가 업데이트되었는지 알 수 없습니다)과 `composer show exceedone/exment`의 버전입니다. 해당 계열의 최신 버전이 아니면 그 버전의 [릴리스 노트](/release_note)(영어)를 보십시오.

- 새 버전이 나온 직후에는 아직 찾지 못할 수 있습니다. 그때는 10~20분 기다린 뒤에 다시 실행하십시오.
- (7.0~7.3 사이트) `composer update`가 "security advisories"로 멈출 때는 composer.json의 config → audit → ignore를 보세요. 아무것도 없으면 `composer config audit.ignore PKSA-2q83-1815-s24b`를 실행한 뒤 다시 합니다. 이미 번호가 있으면 지워지지 않도록 그 목록에 추가하세요(tcpdf에 관한 알림입니다. 공식 zip 사이트에는 처음부터 들어 있습니다). 멈춰도 사이트는 이전 버전 그대로입니다. 7.3.12 이후 사이트는 그대로 `php artisan exment:update`를 실행해도 이를 고쳐서 업데이트합니다.
- (7.2·7.3 사이트) "security advisories"와 함께 `robrichards/xmlseclibs` 이름이 나오며 멈출 때는 `composer update exceedone/exment -o`를 실행한 뒤 `php artisan exment:update --no-composer`로 진행하세요. Exment만 업데이트되고 다른 패키지는 현재 버전 그대로입니다. 멈춰도 사이트는 이전 버전 그대로입니다. 이 알림을 무시 목록에 넣지 마세요. `--no-composer`를 붙이면 고칠 항목과 직접 실행할 명령(`composer require …`, `composer update -W`)이 화면에 나오지만, 지금은 실행하지 마세요.
- 운영 사이트(`APP_ENV=production`)에서는 데이터베이스를 바꾸기 전에 확인하는 질문이 나옵니다. 화면이 없는 곳(스크립트·cron·CI)에서 실행할 때는 `php artisan exment:update --force`를 쓰십시오. 6.2, 7.0, 7.1에서는 `--force`를 쓸 수 없습니다. `php artisan exment:update`를 실행한 뒤 `php artisan migrate --force`를 실행하십시오.

**임대 서버(Xserver 등)일 때**

- Xserver에서는 `composer update` 대신 `composer update --ignore-platform-reqs`를 실행하십시오. Xserver는 PHP의 Sodium 확장이 처음부터 들어 있지 않기 때문입니다(꼭 넣고 싶을 때는 Xserver의 지원 창구에 문의하십시오).
- 사쿠라 인터넷에서는 `composer update` 대신 `nice -n 20 composer update --ignore-platform-req=ext-sodium`을 실행하십시오. 사쿠라 렌탈 서버의 PHP에는 sodium 확장 기능이 없기 때문입니다. 업데이트 배치와 자동 업데이트도 같은 이유로 멈출 수 있습니다. 멈추면 이 항목(B)의 명령으로 업데이트하십시오.
- SSH에서 쓰는 `php`가 서버의 관리 화면에서 고른 PHP와 다른 버전일 수 있습니다. `php --version`으로 같은 버전인지 확인하십시오. 다를 때는 `~/bin/php`를 그 버전에 링크하거나, `/usr/bin/php8.3 artisan exment:update`처럼 위치를 전부 써서 실행합니다([임대 서버](/ko/install_rental)).

#### C. 자동 업데이트
매일 새 버전이 있는지를 조사하여, 있으면 업데이트 배치를 실행합니다. 설정 방법은 [자동 업데이트](/ko/update_auto)를 보십시오.

- 자동 업데이트로 올라가는 것은 "일반 업데이트"로 올라가는 범위뿐입니다. **v6에서 v7과 같은 큰 버전의 경계는 올라가지 않습니다**. 자세한 내용은 아래의 "[버전 번호와 올라가는 범위](/ko/update?id=버전-번호와-올라가는-범위)"를 보십시오.

#### D. zip으로 교체한다(composer 명령을 쓸 수 없을 때)
zip으로 설치한 사이트는 먼저 백업한 뒤 다음과 같이 합니다(지금 버전 계열의 zip을 씁니다. 6.2 사이트는 6.2의 최신 zip입니다. 파일은 [다운로드](https://exment.net/download/)의 표에서 사용 중인 계열의 행에서 고르십시오).

<span class="red bold">지금 폴더 위에도, 옆에도 압축을 풀지 마십시오(zip 안의 `.env`로 데이터베이스 설정과 `APP_KEY`가 바뀝니다. zip 안의 폴더 이름이 `exment`이므로 옆에 풀어도 덮어쓰게 됩니다).</span>

1. zip을 `/tmp` 등 다른 폴더에 풉니다.
2. 지금 사이트를 유지보수 표시로 합니다.

    ```
    php artisan down --render="errors::503"
    ```

3. 새 폴더의 `storage`를 지우고, 지금의 `storage`·`.env`·`app/Exment`·`app/Admin`(있을 때)과 직접 추가·변경한 `public`·`config` 파일을 복사합니다(소유자와 권한도 같게). 새 폴더의 `bootstrap/cache/*.php`를 지웁니다(폴더는 남깁니다).
4. 폴더 이름을 바꿉니다(예: 지금 폴더를 `exment_old`로, 새 폴더를 `exment`로. 오래된 폴더는 남깁니다).
5. 새 폴더에서 다음을 실행합니다. `migrate:status`에 Pending이 없는 것을 확인한 뒤 `up` 합니다.

    ```
    php artisan exment:update
    php artisan migrate:status
    php artisan up
    ```

- 오래된 폴더로 되돌렸을 때도 `php artisan up`을 실행하십시오.
- composer로 부품을 추가한 사이트(SAML·LDAP·S3 등)는 composer 절차로 업데이트하십시오.

### 오래된 버전에서 올릴 때
다음 버전의 경계에는 손으로 하는 절차가 있습니다. 업데이트 배치나 자동 업데이트로는 올라가지 않습니다.  
지금의 버전에서 최신 버전까지 사이에 있는 경계의 페이지를 모두 확인하십시오.

| 버전의 경계 | 절차 페이지 |
|---|---|
| v3.x 이하 → v4.0.x | [v4.0으로 업데이트](/update/v4_0)(영어) |
| v4.3.x 이하 → v4.4.x 이상 | [v4.4로 업데이트](/update/v4_4)(영어) |
| v4.4.x 이하 → v5.0.0 이상 | [v5.0으로 업데이트](/update/v5_0_php8)(영어) |
| v5.0.x 이하 → v6.0.0 이상 | [v6.0으로 업데이트](/update/v6_0_php8)(영어) |
| <span class="red bold">v6.x 이하 → v7.0.0 이상</span> | <span class="red bold">[v7.0으로 업데이트](/update/v7_0_0)(영어)</span>(Laravel의 버전과 관리 화면 라이브러리의 네임스페이스가 바뀝니다) |
| <span class="red bold">v7.2.x 이하 → v7.3.0 이상</span> | <span class="red bold">[v7.3으로 업데이트](/ko/update/v7_3_0)</span>(관리 화면 라이브러리가 2.x가 됩니다. composer.json의 내용에 따라서는 `composer update`만으로는 v7.2 그대로입니다) |

- 어느 버전이 언제까지 수정되는지는 [지원 기간](/ko/support_policy)을 보십시오.

## 4. 업데이트한 뒤에 확인한다
- 브라우저에서 **Ctrl+F5**(강력 새로 고침)를 눌러 화면을 다시 읽어 들이십시오.
- "시스템 설정" → "시스템 버전 정보"에서 새 버전이 되어 있는지를 확인합니다.
- 주요 테이블의 데이터 건수가 업데이트 전과 같은지 봅니다.
- 데이터를 몇 개 열어 값과 첨부 파일이 나오는지 확인합니다. 평소 쓰는 화면(목록·새로 만들기·저장·서식 인쇄 등)도 한 번씩 시험해 보십시오.
- 서버에서 `php artisan migrate:status`를 실행하여 "Pending"이 없는지 확인합니다. 남아 있으면 `php artisan exment:update`를 다시 실행하십시오.
- 오류가 나왔을 때는 [문제 해결](/ko/troubleshooting)을 보십시오.
- 업데이트한 뒤에 "기능 관리"에서 포함된 공식 플러그인의 새 버전을 확인합니다(아래의 "[업데이트와 포함된 공식 플러그인](/ko/update?id=업데이트와-포함된-공식-플러그인)").

<a id="go-back"></a>

### 업데이트 전 버전으로 되돌리기
먼저 화면이나 로그에 나온 이유를 해결하고 다시 업데이트하십시오. 해결할 수 없을 때만 다음 절차로 업데이트 전 버전으로 되돌립니다(composer로 설치한 사이트의 예입니다. Windows에서는 탐색기 등으로 같은 작업을 합니다).

<span class="red bold">백업 후에 입력하거나 수정한 데이터는 없어집니다.</span> 필요한 것은 먼저 내보내십시오.

**되돌리기 전에 백업의 날짜와 시각을 확인하십시오.** 업데이트 배치가 두 번 연속으로 멈췄을 때, 화면에 나오는 절차는 첫 번째 업데이트 전의 백업을 사용합니다. 첫 번째 이후에도 사이트를 사용했다면 그 사이에 입력한 데이터는 없어집니다. 두 번째 실행을 시작할 때 만들어진 새 백업(`storage/app/backup/list`)은 삭제하지 마십시오. 첫 번째 이후에 데이터를 입력했다면, 되돌리기 전에 사이트 관리자나 설치를 맡은 회사와 상의하십시오.

필요한 것: 업데이트 전의 `composer.json`과 `composer.lock`, 업데이트 전의 백업 zip(`storage/app/backup/list`에 있습니다). 먼저 [zip의 내용을 확인](/ko/backup?id=check_backup_db)하십시오. `v1.4.2` 이상의 업데이트 배치가 데이터베이스 업데이트에서 멈춘 사이트에서는, 업데이트 전의 두 파일이 Exment 폴더에 `composer.json.before-update`, `composer.lock.before-update`라는 이름으로 남아 있습니다.

1. cron, 큐 워커, 자동 업데이트를 멈춥니다.
2. Exment 폴더에서 다음 명령을 실행합니다. **프로그램을 먼저, 데이터베이스를 나중에 되돌립니다**(반대로 하면 데이터베이스가 다시 새 형태가 됩니다). zip 파일명은 `.zip`을 빼고 씁니다.

~~~
mv vendor vendor.failed
cp (복사본이 있는 폴더)/composer.json composer.json
cp (복사본이 있는 폴더)/composer.lock composer.lock
composer install --no-plugins
php artisan exment:restore (zip파일명) --yes
php artisan exment:update
~~~

- Xserver에서는 `composer install`에 `--ignore-platform-reqs`도 붙입니다.
- 사쿠라 인터넷에서는 `composer install`에 `--ignore-platform-req=ext-sodium`도 붙입니다.
- **6.2 버전으로 되돌릴 때:** `composer install` 후, 복원 전에 [6.2에서 복원하기 전에](/ko/backup?id=restore-emoji-62)의 한 줄을 실행하십시오.
- 마지막 `php artisan exment:update`는 운영 사이트(APP_ENV=production)에서 물으면 yes라고 답합니다. 생략하지 마십시오. 새 버전의 화면 파일이 남아, 로그인 후의 화면이 오류(500)가 될 수 있습니다.
- 되돌리는 도중(`composer install`부터 마지막 `exment:update`까지)에는 화면이 오류(500)가 될 수 있습니다. 끝까지 실행하면 열립니다.
- 되돌린 뒤에도 로그인 화면이 오류(500)이면 새 버전에서 만들어진 화면 파일이 남아 있을 수 있습니다. `php artisan view:clear`는 지우지 못했을 때도 "cleared successfully"라고 표시합니다. Linux에서 명령을 입력하는 사용자와 웹 서버의 사용자가 다를 때는 Exment 폴더에서 `sudo -u www-data find storage/framework/views -maxdepth 1 -type f -name '*.php' -delete` 명령을 실행하십시오(`www-data`는 그 서버의 웹 서버 사용자 이름으로 바꿉니다. `apache`, `nginx` 등일 수도 있습니다). 지워지는 것은 화면 파일뿐이며, 사이트를 열면 다시 만들어집니다.
- 업데이트 배치의 화면에 되돌리는 줄로 `php artisan view:clear`가 나와 있으면, 그 앞의 `composer install` 끝에 오류가 나와도 `php artisan view:clear`까지 입력하십시오. 그다음 오류의 원인을 고치고, 화면에 나와 있는 `composer install` 줄을 다시 입력합니다.
- 오래된 Composer(2.5 등)에서는 `composer install`이 "TypeError"로 멈출 수 있습니다. 그때는 같은 줄을 한 번 더 실행한 다음, 다음 줄로 진행하십시오.
- 되돌린 버전이 7.2.16 이상(7.2 계열) 또는 7.3.12 이상(7.3 계열)이면 마지막 줄을 `php artisan exment:update --no-composer`로 하십시오. 붙이지 않으면 composer가 다시 새 버전으로 올립니다. 이 방식은 7.2 계열에서, Linux와 Windows에서 확인했습니다.
- MySQL 8에서 6.2, 7.0, 7.1 또는 7.2.8까지의 버전으로 되돌릴 때는, 복원 전에 MySQL 서버에서 `local_infile`을 ON으로 하십시오([백업](/ko/backup)). OFF인 채로는 테이블이 비게 될 수 있습니다.
- 큐 워커를 쓰고 `.env`의 `QUEUE_CONNECTION`이 `database`인 사이트: `exment:restore` 전에 워커를 멈춰 두고, 복원한 뒤 워커를 실행하기 전에 `php artisan queue:clear database --queue=default --force`를 실행하십시오. 백업할 때 기다리고 있던 메일과 webhook이 다시 보내지는 것을 막습니다. 기다리고 있던 다른 처리와 아직 보내지 않은 것도 지워집니다.
- 로그인할 수 있는지와 `composer show exceedone/exment`의 버전을 확인한 뒤, 멈춘 것을 다시 시작합니다. `vendor.failed` 폴더는 그 후에 삭제할 수 있습니다.
- `composer.lock`의 복사본이 없을 때, 버전 번호를 써서 `composer require`를 하는 방법은 보안 정보가 있는 이전 버전에서는 거부될 수 있습니다. 폴더 전체의 백업이 있으면 그것으로 되돌립니다.
- 계열을 넘어 올렸을 때(7.2 → 7.3 등)는 그 버전 페이지의 되돌리는 방법을 보십시오. `php artisan migrate:rollback`은 사용하지 마십시오.

## 업데이트와 포함된 공식 플러그인
Exment v7.2.1부터 무료 공식 플러그인(프로젝트 관리·서포트 데스크·Groupware)이 Exment에 포함되어 있습니다(패키지 exceedone/exment-plugins-release).

`composer update`와 `php artisan exment:update`(업데이트 배치·자동 업데이트도 같음)로 새 Exment와 함께 새 포함 플러그인도 옵니다. **다만 사이트에서 쓰고 있는 플러그인은 자동으로 바뀌지 않습니다.** 플러그인에는 데이터와 설정이 있으므로, 언제 바꿀지는 시스템 관리자가 정합니다.

그래서 업데이트한 뒤의 사이트에는 다음 두 가지가 있습니다.

| | 어디에 있는가 | 바뀌는 때 |
| --- | --- | --- |
| 쓰고 있는 플러그인 | 사이트의 플러그인 폴더와 데이터베이스 | 시스템 관리자가 "기능 관리"에서 바꿨을 때 |
| 포함된 플러그인 | Exment 패키지 안(exceedone/exment-plugins-release) | Exment를 업데이트했을 때 |

### 바꾸는 방법
1. "[기능 관리](/ko/feature?id=무료-공식-플러그인-exment에-포함)"를 엽니다. "무료 공식 플러그인(Exment에 포함)" 칸에 포함된 플러그인이 나옵니다.
2. 새 버전이 있을 때는 "새 버전 ○○을(를) 사용할 수 있습니다."라고 나옵니다. "이 버전으로 업데이트"를 누르면 바뀝니다. 설정·메뉴·권한은 남습니다.
3. 바꾸기 전의 버전은 남아 있습니다. 잘 동작하지 않을 때는 "이전 버전(○○)으로 되돌리기"로 되돌릴 수 있습니다.

- 나오는 것은 엑시드원(Exceed One)의 서명을 확인할 수 있었던 공식 플러그인뿐입니다.
- 새 버전에 보안 수정이 들어 있을 때는, 시스템 관리자의 홈 알림과 종 모양의 알림(메일을 보낼 수 있는 사이트에서는 메일도)으로 한 번만 알립니다([보안 수정 알림](/ko/feature?id=보안-수정-알림)).
- 아직 "사용"을 누르지 않은 플러그인은 업데이트해도 설치되지 않습니다.
- 운영자가 버전을 바꾸는 사이트(Exment SaaS 등)에서는 버튼이 나오지 않습니다. 운영자가 바꿉니다.

### 포함된 플러그인의 새 버전이 올 때
- Exment 7.2.x는 패키지 exceedone/exment-plugins-release를 `~7.2.0` 범위에서 씁니다. 그래서 `composer update`를 하면 **Exment에 새 버전이 없을 때도** 7.2.x의 최신 포함 플러그인이 옵니다(예: ExmentPM 1.7.24는 패키지 7.2.22로 옵니다).
- 와도 쓰고 있는 플러그인은 바뀌지 않습니다. 바뀌는 것은 시스템 관리자가 "기능 관리"에서 "이 버전으로 업데이트"를 눌렀을 때뿐입니다.
- exment.net에서 내려받는 zip에는 그 zip을 만든 날의 포함 플러그인이 들어 있습니다. zip은 Exment의 새 버전이 나왔을 때만 다시 만듭니다. zip으로 설치한 사이트에도 다음에 `composer update`를 했을 때 새 포함 플러그인이 옵니다.
- Exment 7.3에도 7.2와 같은 포함 플러그인이 옵니다(공식 플러그인은 7.2와 7.3 모두에서 동작합니다. Exment 7.3은 이 패키지를 `^7.2` 범위에서 씁니다).

## 버전 번호와 올라가는 범위
Exment의 버전 번호는 "메이저 . 마이너 . 패치"(예: v7.1.0)입니다. 어느 숫자가 올라가는지에 따라 업데이트 방법이 달라집니다.

| 종류 | 예 | 내용 | 업데이트 방법 |
|---|---|---|---|
| 패치 | v7.0.2 → v7.0.3 | 결함·취약점의 수정뿐 | 일반 업데이트로 올라갑니다 |
| 마이너 | v7.0.x → v7.1.0 | 새 기능이 들어갑니다. 화면이 조금 바뀔 수 있습니다 | 일반 업데이트로 올라갑니다. 올리기 전에 [릴리스 노트](/release_note)(영어)를 확인하십시오 |
| 메이저 | v6.x → v7.0 | Laravel·PHP의 요건이나 프로그램의 구조가 크게 바뀝니다 | **일반 업데이트로는 올라가지 않습니다**. "오래된 버전에서 올릴 때"의 절차로 올리십시오 |

### 왜 메이저 버전은 자동으로 올라가지 않는가
- 업데이트 배치와 자동 업데이트는 `composer update`를 씁니다. `composer update`는 `composer.json`에 적혀 있는 범위 안에서 가장 새로운 버전으로 합니다.
- 예를 들어 `"exceedone/exment": "^7.0"`이라고 적혀 있으면 v7.x의 최신까지입니다. v8은 되지 않습니다. `"^6.2"`라면 v7이 나와 있어도 v6.x의 최신까지입니다.
- v6을 쓰시는 채로 자동 업데이트를 실행하고 있으면, 자동 업데이트는 "더 새로운 버전(v7)이 있다"고 판단하여 매일 업데이트 배치를 실행합니다(버전은 v6.x의 최신 그대로입니다). v7로 올릴지, 올리지 않는 동안은 자동 업데이트를 멈출지를 검토하십시오.

## 그 밖에
- 개발 중인 버전을 설치한다, 이전 버전으로 되돌린다, 프로그램을 일시적으로 바꿔 넣는다: [개발 버전·과거 버전의 도입](/ko/update_tmp)
