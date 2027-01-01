# 백업·복원
Exment의 데이터를 저장해 두는 "백업"과, 저장한 데이터로 원래대로 되돌리는 "복원"의 방법입니다.

| 하고 싶은 일 | 볼 곳 |
|---|---|
| 지금 바로 백업한다 | 수동 백업 실행 |
| 매일 등, 정해진 시각에 자동으로 백업한다 | 자동 백업 실행 |
| 백업에서 원래대로 되돌린다 | 복원 |
| 명령으로 한다 | (상급자용)명령에 의한 백업·(상급자용)명령에 의한 복원 |

<!-- mv:backup -->
**동영상으로 보기(59초)**  
백업하는 방법, 확인하는 방법, 자동 백업 설정을 알 수 있습니다.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/backup_en.webp" width="1280" height="720" aria-label="백업·복원" style="max-width:100%;height:auto"><source src="/media/howto/backup_x.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="ko" label="한국어" src="/docs/media/howto/backup_ko.vtt?v=b1" default></video>

<small>음성: 영어, Kokoro(합성 음성), 한국어 자막. 화면의 데이터와 이름은 가상입니다.</small>
<!-- /mv:backup -->

## 개요
백업과 복원은 예를 들어 다음과 같은 때에 씁니다.

- 큰 데이터 업데이트 전에 백업해 두고, 잘되지 않았을 때 원래대로 되돌린다.
- 매일 백업해 두고, 예기치 못한 장애에 대비한다.
- 지금 있는 환경에서 다른 환경으로 모든 데이터를 옮긴다. (실시하기 전에 반드시 동작을 확인하십시오.)

백업 대상은 다음과 같습니다.
- 데이터베이스
- 플러그인 파일
- 첨부 파일
- 로그 파일
- 설정 파일

![데이터베이스와 파일을 하나의 zip으로 모으고, 다운로드하여 다른 곳에도 보관한다. 복원은 zip에서 한다](img/backup/fig-backup.webp)

백업 zip은 서버의 `storage/app/backup/list`에 놓입니다. 서버가 고장 났을 때를 위해, 다운로드하여 다른 곳에도 보관하십시오. 복원할 때는 목록에서 zip을 고르거나 업로드합니다.

## 주의
- 다른 환경으로 옮길 때는 환경에 따라 정상적으로 완료되지 않는 일이 있습니다.  
특히 다른 OS(Windows나 Linux), 다른 종류의 데이터베이스(MySQL이나 MariaDB), 다른 버전의 데이터베이스로 옮길 때는 여러 가지 요인으로 정상적으로 완료되지 않는 일이 있습니다.  
반드시 미리 확인하십시오.

- 미리 하는 확인으로, 주로 다음 일을 권장합니다.
    - 옮길 곳을 개발 환경 등으로 하여 실시한다.
    - 테이블 정의만 만든 단계에서 옮기기를 시험한다.
    - 데이터베이스의 종류, 데이터베이스의 버전을 맞춘다.

- <span class="red">현재 SQLServer에서는 자동 백업·복원을 지원하지 않습니다.  </span>
[백업·복원(SQL Server)](/ko/backup_sqlserver)의 순서로, 수동으로 백업·복원하십시오.

- [데이터 아카이브]를 사용하는 경우, 아카이브 파일(`storage/app/data_archive` 폴더)은 이 백업에 포함되지 않습니다. 폴더째 따로 복사하십시오. 파일 저장 위치가 "백업과 같은 위치(S3 등)"이면, 그 위치의 `data_archive` 폴더입니다.

## 화면
- 왼쪽 메뉴에서 "관리자 설정 > 백업"을 선택합니다.  
또는 아래의 URL에 접속하십시오.  
http(s)://(Exment의 URL)/backup  
그러면 백업 화면이 표시됩니다.
![백업 화면](../img/backup/backup1.png)

> ※URL은 "/admin"이 붙지 않는 표준 설정(v7.2.1 이후에 새로 설치한 사이트)의 경우입니다. `.env`의 `ADMIN_ROUTE_PREFIX`에 값이 있는 경우(이전 버전에서 설치한 사이트는 "admin")에는 사이트의 URL 뒤에 그 값을 붙이십시오(예: `http(s)://(Exment의 URL)/admin/backup`). 자세한 내용은 [URL에 포함된 "admin"의 변경·삭제](/ko/additional_prefix)를 보십시오.

## 백업
백업의 방법은 "수동"과 "자동"의 2가지입니다.

### 수동 백업 실행
원할 때 수동으로 백업하는 순서입니다.

- 페이지 오른쪽 위의 [백업] 버튼을 클릭합니다.  
![백업 화면](../img/backup/backup2.png)  

- 확인 대화 상자가 표시되므로, [확인]을 클릭하고 그대로 기다리십시오.  
**※백업은 시간이 매우 오래 걸립니다. 조작하지 말고 그대로 기다리십시오.**
![백업 화면](../img/backup/backup3.png)  

- 완료하면 메시지가 표시됩니다.  
백업 목록에, 작성 일시가 실행한 일시인 파일이 생깁니다.
![백업 화면](../img/backup/backup4.png)  
![백업 화면](../img/backup/backup5.png)  

- 만든 백업 파일은 다운로드할 수 있습니다.  
백업 행의 [다운로드] 링크를 클릭하십시오.  
![백업 화면](../img/backup/backup6.png)  

- 만든 백업의 파일 이름은 변경할 수 있습니다.  
백업 행의 [파일 이름 편집] 링크를 클릭하십시오.  
※반각 가나, 기호를 포함한 이름은 설정할 수 없습니다.
![백업 화면](../img/backup/backup9.png)  
- 파일 이름을 입력한 뒤 [전송] 버튼을 클릭하십시오.
![백업 화면](../img/backup/backup10.png)  

- 완료하면 메시지가 표시되고, 백업 목록의 파일 이름이 바뀝니다.
![백업 화면](../img/backup/backup11.png)  

![백업 화면](../img/backup/backup12.png)  

### 자동 백업 실행
정해진 시각에 자동으로 백업할 수 있습니다.  
정기적으로 백업해 두면, 데이터를 크게 잘못 업데이트해 버렸을 때 등에도 복원할 수 있습니다.  
**※미리 [작업 스케줄](/ko/additional_task_schedule) 설정을 해야 합니다.**

예로, "야간 3시"에 "1일 간격"으로 "7세대분의 백업"을 하는 설정 방법입니다.  

- "백업 설정"에서 "자동 백업"의 선택을 "YES"로 합니다.
![백업 화면](../img/backup/backup7.png)  

- 옵션의 설정을 변경합니다.
![백업 화면](../img/backup/backup8.png)  

- 그 뒤, 페이지 아래쪽의 [저장] 버튼을 클릭합니다.  

<h3 id="backup_command"><a href="#/ko/backup?id=backup_command" data-id="backup_command" class="anchor"><span>(상급자용)명령에 의한 백업</span></a></h3>

명령으로도 백업할 수 있습니다. 프로젝트의 루트 디렉터리에서 아래의 명령을 실행하십시오.

~~~
php artisan exment:backup
~~~

- "--target="을 지정하지 않는 경우에는 모든 대상(데이터베이스, 플러그인 파일, 첨부 파일, 로그 파일, 설정 파일)을 백업합니다.
- 대상을 좁히는 경우에는 "--target="에 아래의 키를 쉼표로 구분하여 지정합니다.
    - database : 데이터베이스
    - plugin : 플러그인 파일
    - attachment : 첨부 파일
    - log : 로그 파일
    - config : 설정 파일

~~~
# 예: 데이터베이스와 첨부 파일만 백업하는 경우
php artisan exment:backup --target=database,attachment
~~~


<a id="check-backup-db"></a>

<h3 id="check_backup_db"><a href="#/ko/backup?id=check_backup_db" data-id="check_backup_db" class="anchor"><span>백업에 DB가 들어 있는지 확인하기</span></a></h3>

6.2.19까지, 7.0, 7.1, 7.2.8까지의 버전에서는 mysqldump 클라이언트와 데이터베이스 서버의 조합에 따라, 백업이 「성공」으로 표시되어도 데이터베이스가 들어 있지 않은 경우가 있었습니다(`.sql` 파일이 0바이트). 예: MariaDB 11.4 이후의 클라이언트 도구와 자체 서명 인증서를 쓰는 MySQL 8, 또는 TLS가 없는 MariaDB의 조합입니다. mysqldump가 실패할 때도 같은 일이 일어납니다. **이런 백업으로 복원하면, 6.2·7.0·7.1과 7.2.8까지의 버전에서는 오류 없이 사용자·설정 등의 테이블이 비게 됩니다.**

- 백업 zip을 열어 맨 위에 있는 `.sql` 파일들의 크기를 확인하세요. **0바이트이거나 1KB보다 작은(머리말만 있는) 파일이 있으면 데이터베이스가 제대로 들어 있지 않습니다. 그 백업으로 복원하지 마세요.**
- `table_definition.sql`을 텍스트 편집기로 열어 마지막 줄이 `-- Dump completed`로 시작하는지도 확인하세요. 없으면 도중에 멈춘 것입니다. 그 백업으로 복원하지 마세요.
- 6.2는 6.2.20 이상, 7.2는 7.2.9 이상으로 업데이트한 뒤 백업을 다시 만들고, 같은 방법으로 확인하세요. 7.0·7.1에서는 백업할 때마다 확인하세요.
- v7.2.9부터는 mysqldump가 실패하거나 빈 파일만 만들어지면 백업이 실패로 끝나고, 이유와 힌트가 표시됩니다. 복원은 데이터베이스를 바꾸기 전에 모든 파일과 연결을 확인하고, 확인에 실패하면 복원하지 않았고 데이터베이스는 바뀌지 않았다고 표시하고 멈춥니다. 자동 백업의 실패는 로그에 남습니다. 빈(0바이트) 백업 zip으로 복원할 때도 같은 방법으로 멈춥니다(전에는 「성공」으로 표시되었지만 아무것도 복원하지 않았습니다). 다만 0바이트가 아니라 도중에 잘린 파일은 v7.2.9 이상에서도 거부되지 않을 수 있습니다. 이전 버전에서 만든 백업은 복원하기 전에 위와 같이 확인하세요.
- 6.2.24, 7.0.10, 7.1.7부터는 이 버전들에서도, `.sql`이 비어 있거나 테이블 데이터의 `.sql`이 중간에 끊긴 것을 발견하면 데이터베이스를 바꾸기 전에 복원이 멈춥니다. `table_definition.sql`이 중간에 끊긴 것은 발견하지 못할 수 있으므로, 위의 설명대로 마지막 줄을 확인하십시오.
- 자동 백업에서는 6.2.19까지, 7.0, 7.1, 7.2.8까지의 버전에서 실패한 회차도 보존하는 백업 수에 포함됩니다. 실패가 이어지면 올바른 백업이 오래된 것부터 지워집니다. 자동 백업의 zip도 가끔 같은 방법으로 확인하세요.
- 백업을 두는 곳에 빈 공간이 있는지 확인하고, zip의 크기를 전날의 것과 비교하세요. 갑자기 작아졌으면 안을 확인합니다.
- 6.2.21, 7.2.10, 7.3.0부터는 데이터베이스의 뷰가 백업에 들어가지 않습니다. Exment의 뷰는 복원할 때 다시 만듭니다. 직접 만든 뷰가 있으면 따로 보관하세요.

<a id="backup-db-rights"></a>

#### 백업에 필요한 데이터베이스 사용자의 권한
[서버](/ko/server)의 절차대로 `GRANT ALL PRIVILEGES`로 만든 사용자라면 충분합니다. 권한을 제한하고 있을 때는 `SELECT` 외에 `LOCK TABLES`가 필요합니다. 6.2.20, 7.0.9, 7.1.6, 7.2.9까지의 버전은 뷰도 덤프하므로 `SHOW VIEW`도 필요합니다. 없으면 `mysqldump`가 실패합니다.

데이터베이스 관리자로 다음과 같이 권한을 부여합니다. 데이터베이스·사용자·호스트(`@` 뒤, `localhost`나 `%` 등)의 이름은 사이트가 사용하는 것으로 바꾸십시오. 사이트의 사용자로 접속하여 `SELECT CURRENT_USER();`를 실행하면 사용자와 호스트가 나옵니다. `Can't find any matching row in the user table`나 `You are not allowed to create a user with GRANT`라고 나오면 이 이름이 다른 것입니다.

~~~sql
GRANT SELECT, LOCK TABLES, SHOW VIEW ON exment_database.* TO 'exment_user'@'localhost';
~~~

<a id="mysqldump-mysql"></a>

#### 직접 mysqldump를 사용할 때(MySQL 서버)
MySQL 서버에 MariaDB의 `mysqldump`를 사용하면 덤프는 오류 없이 끝나지만 **MySQL에 넣을 수 없습니다**. 검색 인덱스를 사용한 열이 있으면 넣을 때 `ERROR 3105`로 멈춥니다.

- MySQL 서버에서는 **MySQL의 `mysqldump`** 를 사용하거나 **Exment의 백업**(`php artisan exment:backup`)을 사용하십시오. v7.2.9부터의 Exment 백업은 어느 클라이언트로도 복원할 수 있습니다.
- `mysqldump --version`에 "MariaDB"가 나오면 MariaDB의 것입니다. Debian 등 `mysqldump`로 MariaDB의 것이 설치되는 OS가 있습니다.
- docker-exment의 PHP 이미지에 들어 있는 `mysqldump`도 MariaDB의 것입니다. MySQL 서버의 덤프는 MySQL 컨테이너에 들어 있는 `mysqldump`로 받으십시오.
- 데이터베이스 서버가 MariaDB인 사이트에는 해당되지 않습니다.

이미 받아 둔 덤프는 처음 두 줄로 알 수 있습니다. 첫째 줄이나 둘째 줄에 "MariaDB dump"가 있으면 MariaDB의 것이고, 첫째 줄이 "-- MySQL dump …"이면 MySQL의 것입니다. 마지막 줄이 "-- Dump completed on …"인지도 확인하십시오.

~~~
head -2 exment.sql
~~~

docker-exment에서 MySQL을 사용하는 사이트는 docker-exment 폴더에서 다음과 같이 받습니다. Linux 터미널에서 실행하십시오(Windows에서는 WSL 안에서).

~~~
# 덤프 받기
docker compose -f docker-compose.mysql.yml exec -T mysql sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysqldump -uroot --single-transaction --routines --triggers --hex-blob --default-character-set=utf8mb4 "$MYSQL_DATABASE"' > exment.sql

# 되돌리기(지금 데이터는 덮어써져 없어집니다)
docker compose -f docker-compose.mysql.yml exec -T mysql sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysql -uroot --default-character-set=utf8mb4 "$MYSQL_DATABASE"' < exment.sql
~~~

덤프 이후에 추가된 테이블은 되돌려도 없어지지 않고 남습니다.

<a id="mysqldump-mariadb"></a>

#### 직접 mysqldump를 사용할 때(MariaDB 서버)
행이 많은 테이블의 덤프를 MariaDB 서버에 넣으면, 다 넣은 뒤에도 데이터베이스의 CPU 사용률이 높은 채로 내려가지 않을 수 있습니다. MariaDB 10.6에서는 메모리를 다 써서 데이터베이스가 멈출 수도 있습니다. 검색 인덱스를 사용한 열이 있는 테이블에서 일어납니다. Exment의 버그가 아니라 MariaDB의 동작입니다.

- 덤프를 만들 때 **`--skip-add-locks`를 붙이십시오.** MariaDB 10.6, 10.11, 11.4에서 확인한 결과, 붙이면 일어나지 않았습니다.
- `mysqldump`가 없으면 `mariadb-dump`를 사용하십시오. 옵션은 같습니다.
- Exment의 백업과 복원에서는 일어나지 않았습니다(MariaDB 10.6, 10.11에서 확인).
- MySQL 서버에서는 붙일 필요가 없습니다.

~~~
mysqldump -h (서버) -u root -p --single-transaction --routines --triggers --hex-blob --default-character-set=utf8mb4 --skip-add-locks --result-file=exment.sql exment_database
~~~

이미 받아 둔 덤프는 테이블을 잠그는 줄을 빼면서 넣습니다. Linux 터미널에서 실행하십시오. 원래 파일은 바뀌지 않으며, 들어가는 데이터도 같습니다(MariaDB 10.6, 10.11, 11.4에서 확인).

~~~
# 되돌리기(지금 데이터는 덮어써져 없어집니다)
sed -e '/^LOCK TABLES `.*` WRITE;$/d' -e '/^UNLOCK TABLES;$/d' exment.sql | mariadb -h (서버) -u root -p --default-character-set=utf8mb4 exment_database
~~~

<a id="mariadb-dump-memory"></a>

**MariaDB 10.11.17~10.11.19와 11.4.11~11.4.13에서는 덤프를 넣으면 데이터베이스의 메모리 사용량이 계속 늘어나 데이터베이스가 멈출 수 있습니다.** 다 넣은 뒤에도 계속 늘어납니다.

- **10.11은 10.11.20 이상, 11.4는 11.4.14 이상**을 권장합니다. 10.11.20과 11.4.14에서 확인한 결과, 일어나지 않았습니다.
- 위 버전 그대로 넣을 때는 `--skip-add-locks`와 `--skip-disable-keys` 두 가지를 붙여 덤프를 다시 만드십시오. 11.4.12에서 확인한 결과, 일어나지 않았습니다(Linux 터미널에서 실행합니다).

~~~
mariadb-dump --single-transaction --skip-add-locks --skip-disable-keys (데이터베이스 이름) > exment.sql
~~~

- 이미 일어났을 때는 데이터베이스를 재시작하니 멈췄습니다(11.4.12에서 확인). 같은 덤프를 다시 넣기 전에 위의 두 가지 중 하나를 하십시오.
- `php artisan exment:restore`로 복원할 때는 일어나지 않았습니다(11.4.12에서 확인).

#### mysqldump·mysql에 옵션 전달하기
클라이언트와 서버의 TLS 설정이 맞지 않을 때는 `.env`에서 옵션을 추가할 수 있습니다(v7.2.9부터).

~~~
# mysqldump(백업)에 추가하는 옵션
EXMENT_DB_DUMP_OPTIONS=--skip-ssl-verify-server-cert
# mysql(복원과 그 전의 연결 확인)에 추가하는 옵션
EXMENT_DB_RESTORE_OPTIONS=--skip-ssl-verify-server-cert
~~~

- MariaDB 클라이언트: `--skip-ssl-verify-server-cert` (my.cnf의 `[client]`에 `skip-ssl-verify-server-cert`라고 써도 됩니다)
- MySQL 클라이언트: `--ssl-mode=DISABLED`, 또는 CA 파일을 지정해 `--ssl-mode=VERIFY_CA --ssl-ca=...`
- 적은 뒤에는 `php artisan config:cache`를 실행합니다([변경을 적용한다](/ko/config?id=변경을-적용한다)).

#### MySQL 8에서 local_infile이 OFF인 경우
MySQL 8에서는 `local_infile`이 기본값으로 OFF입니다. 이 환경에서는 v7.2.8까지의 복원에서, 테이블을 바꾼 뒤 `LOAD DATA LOCAL INFILE`이 실패해 도중에 테이블이 비는 경우가 있었습니다. **이 환경에서는 v7.2.8까지의 복원을 쓰지 말고, v7.2.9로 올린 뒤 복원하세요.**

6.2.24, 7.0.10, 7.1.7, 7.2.9부터는 데이터베이스를 바꾸기 전에 이를 확인하고, 실패하면 힌트를 표시하고 멈춥니다. 복원하기 전에 MySQL 서버에서 `local_infile`을 ON으로 하세요(서버의 my.cnf에 아래처럼 쓰고 재시작하거나, `SET GLOBAL local_infile=1;`을 실행합니다).

~~~
[mysqld]
local_infile=1
~~~

- `LOAD DATA LOCAL INFILE`은 Exment(PHP)가 데이터베이스로 보냅니다(커스텀 테이블의 데이터를 넣을 때). 필요한 것은 데이터베이스 서버의 `local_infile=ON`과 PHP 접속의 옵션 `PDO::MYSQL_ATTR_LOCAL_INFILE`입니다. PHP 쪽은 Exment가 켜므로 설정할 필요가 없습니다. mysql 명령(테이블 정의를 넣을 때)에는 `--local-infile`이 필요 없습니다.

#### docker-exment를 쓰는 경우
docker-exment의 PHP 이미지에서 `mysql`·`mysqldump`는 MariaDB 클라이언트입니다. 최신 docker-exment는 이 클라이언트가 스택의 MySQL·MariaDB에 연결되도록 설정 파일을 이미지에 넣었습니다. 최신 docker-exment를 받고(`git pull`) PHP 이미지를 다시 빌드하세요(예: `docker compose build php` 후 `docker compose up -d`). 자세한 내용은 [docker-exment의 README](https://github.com/exceedone/docker-exment#the-mysql-and-mysqldump-clients-in-the-php-container)를 보세요.

## 복원
데이터를 복원하는 방법은 "백업 목록에서 선택"과 "업로드"의 2가지입니다.  

<span class="red bold">복원하면 현재 데이터는 백업했을 때의 데이터로 바뀝니다. 백업한 뒤에 입력하거나 변경한 데이터는 없어집니다.</span>

복원하기 전에 다음을 하십시오.

1. **현재 상태를 백업합니다.** 잘되지 않았을 때는 이 백업을 복원하면 현재 상태로 되돌릴 수 있습니다.  
v7.3.0 이후에는 복원 화면의 "현재 데이터를 백업하기(권장)"를 YES로 두면, 복원하기 전에 자동으로 백업합니다(파일 이름은 "beforerestore"와 일시입니다). 그 이전 버전에서는 먼저 [수동 백업](/ko/backup?id=수동-백업-실행)을 하십시오.
2. **복원할 파일의 이름과 날짜를 확인합니다.**

### 복원할 때의 주의
- 백업했을 때의 Exment 버전과 현재 설치되어 있는 Exment 버전이 다를 때는, 복원한 뒤 데이터베이스의 최신화가 필요합니다.  
예: 
    - 백업 시점의 버전: v1.1.6 
    - 현재의 버전: v1.2.0  
    →데이터베이스의 최신화가 필요  
    
그 경우, 복원한 뒤 아래의 명령을 실행하십시오.  

~~~
php artisan exment:update
~~~

- **기다리는 알림(큐 워커를 쓰는 사이트):** 되돌리기 전에 워커를 멈추고 `jobs` 테이블을 비웁니다. 보내야 할 알림이 남아 있지 않은지 먼저 보십시오. 남긴 채 되돌리면, 되돌린 뒤에 워커가 실행하여 기다리던 메일이 발송됩니다.

    ~~~sql
    -- MySQL / MariaDB
    SELECT id, queue, FROM_UNIXTIME(created_at), LEFT(payload, 3000) FROM jobs;
    DELETE FROM jobs;
    ~~~

    `DELETE FROM jobs;`는 알림뿐만 아니라 기다리는 다른 작업(백업, 검색 인덱스 갱신 등)도 지웁니다.

    백업 안에도 그때 기다리던 알림이 들어 있을 수 있습니다. 되돌린 뒤, 워커를 실행하기 전에 다시 한번 보십시오.

- 복원한 뒤에는 자동으로 로그아웃됩니다. 백업되어 있던 사용자의 ID와 비밀번호로 로그인하십시오.  
- 복원한 뒤, 주요 테이블과 사용자의 데이터 건수가 백업했을 때와 맞는지 보십시오. 화면에서 만든 테이블이나 사용자의 데이터 파일(`.tsv`)이 중간에 끊겨 있으면, "성공"이라고 나와도 일부 데이터가 돌아오지 않고 로그인할 수 없는 사람이 생길 수 있습니다.  

- v4.1.0부터, 복원을 실시하는 동안은 유지보수 모드가 됩니다.  
복원이 끝나면 유지보수 모드는 자동으로 해제됩니다. 만일 어떤 이유로 유지보수 모드가 해제되지 않게 된 경우, [유지보수 모드 해제](/ko/troubleshooting)의 순서로 유지보수 모드를 해제하십시오.


### 백업 목록에서 선택
과거에 실시한 백업 목록에서 복원할 파일을 선택하여 데이터를 복원하는 방법입니다.  

- 백업 목록에서 복원할 파일의 이름과 날짜를 확인한 뒤, 그 행의 [복원]을 클릭합니다.  
![백업 화면](../img/backup/restore1.png)  

- 확인 화면이 표시됩니다. 현재 데이터가 바뀌어도 되는지 확인하고, 화면의 안내에 따라 진행합니다.  
v7.3.0 이후에는 "바뀌는 내용"과 "현재 데이터를 백업하기(권장)"가 표시됩니다. 내용을 확인하고 "키워드"에 `restore me`를 입력하여 전송합니다.
- 복원이 시작되면 그대로 기다리십시오.  
**※복원은 시간이 매우 오래 걸립니다. 조작하지 말고 그대로 기다리십시오.**
![백업 화면](../img/backup/restore2.png)  

- 완료 메시지가 표시되면, 백업한 시점의 환경으로 돌아가 있습니다.  
자동으로 로그인 페이지로 이동합니다.  
![백업 화면](../img/backup/restore3.png)  

### 업로드
가까이(로컬)에 저장해 둔 백업을 Exment에 업로드하여 데이터를 복원하는 방법입니다.  
**※업로드 파일의 용량이 너무 크면 정상적으로 완료되지 않는 경우가 있습니다.** 그 경우, 아래의 [파일 크기가 커서 업로드할 수 없는 경우](/ko/backup?id=파일-크기가-커서-업로드할-수-없는-경우)를 보십시오.  

- 페이지 오른쪽 위의 [복원] 버튼을 클릭합니다.  
![백업 화면](../img/backup/restore4.png)  

- 파일 업로드의 대화 상자가 표시되므로, 로컬에 다운로드한 백업 파일을 선택합니다. 파일의 이름과 날짜를 확인하고 "전송"을 클릭합니다.  
v7.3.0 이후에는 "전송"을 클릭하기 전에 "현재 데이터를 백업하기(권장)"가 YES로 되어 있는지 확인하고, "키워드"에 `restore me`를 입력합니다.  
![백업 화면](../img/backup/restore5.png)  

- "전송" 버튼을 클릭했으면 그대로 기다리십시오.  
**※복원은 시간이 매우 오래 걸립니다. 조작하지 말고 그대로 기다리십시오.**

- 완료 메시지가 표시되면, 백업한 시점의 환경으로 돌아가 있습니다.
![백업 화면](../img/backup/restore6.png)  



### 파일 크기가 커서 업로드할 수 없는 경우
"업로드"로 복원할 때, 백업 파일의 용량이 너무 크면 복원에 실패하는 일이 있습니다.  
그때는 다음 중 어느 한 순서로 복원하십시오.  


#### (1)업로드 상한을 변경한다

- [PHP 설정값 변경](/ko/additional_php_ini)의 순서로 업로드 상한 크기를 변경하십시오.

#### (2)서버에 직접 백업 파일을 둔다

- 다운로드한 백업 파일을 서버의 아래 경로에 둡니다.  

~~~
(프로젝트의 루트 디렉터리)/storage/app/backup/list
~~~

- 백업 화면을 다시 읽어 들입니다.  

- 백업 목록에, 둔 백업 파일이 추가되어 있습니다. 위의 "백업 목록에서 선택"의 순서로 복원하십시오.


### 백업 화면이나 명령에서 오류가 표시되는 경우
백업 화면이나 명령에서 아래와 같은 메시지가 표시되는 경우가 있습니다.

![백업 화면](../img/backup/backup_error.png)  

이 오류가 나올 때는 백업·복원에 필요한 설정이 서버에 되어 있지 않을 수 있습니다.  
[문제 해결](/ko/troubleshooting)을 확인하고, 서버 설정을 변경하십시오.


### 복원한 뒤 사용자 정의 데이터 등을 초기화하는 경우
복원한 뒤, 저장되어 있던 Exment의 사용자 정의 데이터 등을 리프레시하여 데이터를 처음부터 만들 수 있습니다.  
자세한 내용은 [사용자 정의 데이터의 리프레시](/ko/refresh_data)를 참조하십시오.


### SQL Server를 쓰는 경우
SQLServer를 쓰는 경우, 현재 Exment에서는 화면에서의 백업/복원을 지원하지 않습니다. 수동으로 작업해야 합니다.  
자세한 내용은 [백업·복원(SQL Server)](/ko/backup_sqlserver)을 참조하십시오.

<a id="restore-emoji-62"></a>

### 6.2에서 복원하기 전에(이모지와 "𠮷" 같은 한자)
6.2.23까지의 버전에서는 사용자 정의 테이블의 데이터에 이모지나 "𠮷" 같은 한자가 있으면 복원에서 올바르게 돌아오지 않을 수 있습니다. MySQL 8에서는 오류(1300)로 멈추고 사용자 정의 테이블이 비게 됩니다. MariaDB에서는 오류 없이 "????"가 될 수 있습니다. 백업 안의 사용자 정의 테이블 데이터는 올바른 그대로입니다. 7.0 이상에서는 일어나지 않습니다.

6.2.24에서 고쳤습니다. 6.2.24에서는 아래의 한 줄이 필요하지 않습니다.

6.2.23까지의 버전에서 복원할 때는, 복원 전에 Exment 폴더에서 다음 한 줄을 한 번 실행하십시오.

Linux, Mac

~~~
sed -i.bak "s/CHARACTER SET 'UTF8'/CHARACTER SET 'utf8mb4'/" vendor/exceedone/exment/src/Database/MySqlConnection.php
~~~

Windows(**명령 프롬프트**에서 실행합니다. PowerShell에서는 쓸 수 없습니다)

~~~
php -r "$f='vendor/exceedone/exment/src/Database/MySqlConnection.php';$q=chr(39);file_put_contents($f,str_replace('CHARACTER SET '.$q.'UTF8'.$q,'CHARACTER SET '.$q.'utf8mb4'.$q,file_get_contents($f)));"
~~~

- 복원이 오류(1300)로 멈추고 사용자 정의 테이블이 비었을 때도 백업(zip)은 남아 있습니다. 위의 한 줄을 실행한 뒤 같은 zip을 다시 복원하면 사용자 정의 테이블의 데이터가 돌아옵니다(6.2와 MySQL 8.4에서 확인했습니다).
- 이미 "????"가 된 데이터는 돌아오지 않습니다. 원래의 백업(zip)이 남아 있으면, 위의 한 줄을 실행한 뒤 다시 복원하십시오. 지금의 데이터는 백업 당시의 데이터로 바뀝니다.
- 다른 테이블(설정 등)에서는 백업을 만들 때 이 문자가 없어졌을 수 있습니다.



<h3 id="restore_command"><a href="#/ko/backup?id=restore_command" data-id="restore_command" class="anchor"><span>(상급자용)명령에 의한 복원</span></a></h3>

명령으로도 복원할 수 있습니다.

- 다운로드한 백업 파일을 서버의 아래 경로에 둡니다.  

~~~
(프로젝트의 루트 디렉터리)/storage/app/backup/list
~~~

- 프로젝트의 루트 디렉터리에서 아래의 명령을 실행하십시오.

~~~
php artisan exment:restore (zip 파일 이름)
~~~

- zip 파일 이름을 생략한 경우에는 백업 목록이 표시되므로, 복원할 파일을 선택하십시오.
- 실행하기 전에 확인 메시지가 표시됩니다. 확인 메시지를 표시하지 않고 실행하는 경우에는 "--yes"를 지정하십시오.

~~~
# 예: 확인 메시지를 표시하지 않고 복원하는 경우
php artisan exment:restore (zip 파일 이름) --yes
~~~

<h3 id="change_backup_target"><a href="#/ko/backup?id=change_backup_target" data-id="change_backup_target" class="anchor"><span>(상급자용)백업 저장 위치의 변경</span></a></h3>

보통, 백업 파일은 웹 서버 안에 놓입니다.  
백업 파일을 다른 곳에 둘 수도 있습니다. 다른 곳에 두면, 웹 서버가 고장 나서 시작할 수 없게 되어도 그곳에서 백업 파일을 다운로드하여 Exment를 복원할 수 있습니다.

※설정 방법의 순서는 [파일 저장 위치 변경](/ko/additional_file_saveplace)으로 옮겼습니다.


### 주의 사항
- 서버에 따라서는 백업 저장 위치를 변경할 수 없는 일이 있습니다.  
특히 임대 서버의 경우, **제공 회사의 설정에 따라 FTP 등을 제한하는 경우가 있습니다**. 미리 양해해 주십시오.
