# MySQL 설치 절차
Exment에서 MySQL을 쓰기 위해 MySQL을 설치하고 설정하는 절차입니다.  
※절차는 OS·버전·설치하는 시기 등에 따라 다를 수 있습니다.  

사용하는 서버에 맞추어 다음 중 하나를 보십시오.

| 서버 | 볼 곳 |
| ---- | ---- |
| Windows | 아래의 "MySQL 설정(Windows)" |
| Linux | 아래의 "MySQL 설정(Linux)"(MySQL5.7이 이미 있는지 없는지에 따라 절차가 나뉩니다) |


## MySQL 설정(Windows)


- 권장: 업그레이드하기 전에 [데이터베이스 백업](https://dev.mysql.com/doc/refman/8.4/en/mysqldump-sql-format.html)을 받으십시오.

- MySQL 5.7의 데이터를 계속 사용할 때는 MySQL을 멈추기 전에 아래 "MySQL 설정(Linux)"의 "MySQL5.7이 있는 경우"를 읽으십시오. 새로 설치한 8.4에는 5.7의 데이터가 없습니다.

- (MySQL이 시작되어 있는 경우) 관리자로 명령 프롬프트를 열고 MySQL을 멈춥니다.  
시작 버튼 오른쪽에 있는 "검색 창"에 "명령 프롬프트"라고 입력합니다.  
"가장 정확한 검색 결과"의 윗줄에 나오는 "명령 프롬프트"를 오른쪽 클릭합니다.  
나온 메뉴에서 "관리자 권한으로 실행"을 고릅니다.
![MySQL 설치 화면](../img/xampp/mysql_cmd1.png)   

~~~
net stop mysql57
net stop mysql80
~~~

- 다음 사이트를 열고 MySQL을 다운로드합니다.  
※MySQL Installer는 MySQL 8.0 계열에만 준비되어 있습니다. MySQL 8.1 이후(8.4 포함)는 MySQL Server를 MSI 또는 ZIP으로 다운로드하십시오.  
[MySQL Community Server Downloads](https://downloads.mysql.com/archives/community/)  

- Select Version에서 "8.4.X"를 고르고, OS는 Windows (x86, 64-bit)를 고릅니다.  
![MySQL 설치 화면](../img/xampp/mysql18.png)

- 아래 중 하나를 다운로드합니다.
	- MSI Installer
![MySQL 설치 화면](../img/xampp/mysql19.png)

- 다운로드한 MSI 파일을 실행하고, 화면의 안내(마법사)에 따라 설치합니다.
	- Welcome 화면에서 "Next"를 클릭합니다.

	- License Agreement에 동의하고 "Next"를 클릭합니다.

	- Setup Type은 "Complete"를 고릅니다.

		![MySQL 설치 화면](../img/xampp/mysql21.png)
	- "Install"을 클릭합니다.

	- 설치가 끝나면 "Run MySQL Configurator"에 체크가 되어 있는지 확인하고 "Finish"를 클릭합니다.

- MSI의 설치가 끝나면 MySQL Server Configurator가 자동으로 열립니다.
	- "Welcome to the MySQL Server Configurator"에서 "Next"를 클릭합니다.

- Data Directory는 처음 값 그대로 "Next"를 클릭합니다.

- Type and Networking:
	- Config Type: Development Computer
	- Connectivity: TCP/IP (기본 포트는 3306)
	- "Next"를 클릭합니다.

		![MySQL 설치 화면](../img/xampp/mysql33.png)

- Accounts and Roles: root 사용자의 비밀번호를 정하고 "Next"를 클릭합니다.

	![MySQL 설치 화면](../img/xampp/mysql34.png)

- Windows Service: 서비스 이름(예: MySQL84)을 정하고 "Next"를 클릭합니다.

	![MySQL 설치 화면](../img/xampp/mysql35.png)

- Server File Permissions는 처음 값 그대로 "Next"를 클릭합니다.

- Sample Databases는 건너뛰고 "Next"를 클릭합니다.

- Apply Configuration에서 "Execute"를 클릭하고, 끝나면 "Next" "Finish"를 클릭합니다.

	![MySQL 설치 화면](../img/xampp/mysql38.png)

- my.ini를 고칩니다. (C:\ProgramData\MySQL\MySQL Server 8.4\my.ini)

~~~
# 아래 내용을 끝에 추가

local-infile=1
~~~

- MySQL을 다시 시작합니다. (서비스 이름은 환경에 따라 다릅니다)

~~~
net stop MySQL84
net start MySQL84
~~~

### 환경 변수 추가 

- 탐색기에서 "내 PC"를 오른쪽 클릭하고 "속성"을 클릭합니다.
![MySQL 환경 변수](../img/xampp/mysql_command1.png)

- "고급 시스템 설정"을 클릭합니다.
![MySQL 환경 변수](../img/xampp/mysql_command2.png)

- "환경 변수"를 클릭합니다.  
![MySQL 환경 변수](../img/xampp/mysql_command3.png)

- "사용자 변수"의 "Path"를 클릭하고 "편집"을 클릭합니다.  
![MySQL 환경 변수](../img/xampp/mysql_command4.png)


- "C:\Program Files\MySQL\MySQL Server 5.7\bin" 줄이 있을 때는 삭제합니다.
![MySQL 환경 변수](../img/xampp/mysql_command_env1.png)

- "새로 만들기"를 클릭하고 다음 줄을 추가합니다.  
 "C:\Program Files\MySQL\MySQL Server 8.4\bin"   
![MySQL 환경 변수](../img/xampp/mysql_command_env4.png)

- 입력했으면 열려 있는 대화 상자를 모두 "확인"으로 닫습니다.  


## MySQL 설정(Linux)
Linux에 MySQL을 설치하는 절차입니다.  
※필요하면 명령 앞에 sudo를 붙이십시오.  
※설치하는 곳이 CentOS8·RHEL8 등일 때는 yum이 아니라 dnf 명령을 쓰십시오.

MySQL5.7이 이미 들어 있는지 없는지에 따라 절차가 다릅니다.

| 지금의 상태 | 볼 곳 |
| ---- | ---- |
| MySQL5.7이 들어 있다 | "MySQL5.7이 있는 경우(MySQL5.7→MySQL8.4로 업데이트)" |
| MySQL5.7이 들어 있지 않다 | "MySQL5.7이 없는 경우(MySQL8.4의 새 설치)" |

<figure class="dg" data-dg="mysql_choose" role="group" aria-label="MySQL을 설치하는 방법의 선택(Linux)">
<div class="dg-row">
<div class="dg-group wide c-gray"><div class="dg-title"><i class="dg-i i-data"></i>MySQL 5.7이 설치되어 있다</div>
<div class="dg-node c-green main"><i class="dg-i i-share"></i><div class="dg-t"><b>새 서버를 준비할 수 있다</b><span class="dg-chips"><span>권장</span></span><small>방법 A: 데이터를 옮긴다</small><small>이전 서버는 그대로 남는다</small></div></div>
<div class="dg-node c-amber"><i class="dg-i i-update"></i><div class="dg-t"><b>서버를 1대만 쓸 수 있다</b><small>방법 B: 지금의 서버를 올린다</small><small>5.7 → 8.0 → 8.4 순서로. 8.0은 건너뛸 수 없다</small></div></div>
</div>
<div class="dg-group c-gray"><div class="dg-title"><i class="dg-i i-server"></i>MySQL 5.7이 없다</div>
<div class="dg-node c-blue main"><i class="dg-i i-download"></i><div class="dg-t"><b>새로 설치한다</b><small>MySQL 8.4의 새 설치로 간다</small></div></div>
</div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>먼저 백업을 만든다</b><span class="dg-chips"><span>좋은 예</span></span><small>데이터베이스의 덤프와 Exment 폴더 전체</small><small>크기가 0이 아닌지도 확인한다</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>5.7의 데이터를 남겨 둔 채 바로 8.4를 설치한다</b><span class="dg-chips"><span>나쁜 예</span></span><small>MySQL이 시작되지 않는다</small></div></div>
</div>
<figcaption style="word-break:keep-all">지금의 상태와 쓸 수 있는 서버의 수로 방법을 고릅니다. 5.7의 데이터가 있을 때는 먼저 백업을 만듭니다</figcaption>
</figure>

### MySQL5.7이 있는 경우(MySQL5.7→MySQL8.4로 업데이트)
**MySQL 5.7의 데이터를 남겨 둔 채 바로 8.4를 설치하지 마십시오. MySQL이 시작되지 않습니다.** 5.7의 데이터를 계속 사용할 때는 아래 두 방법 중 하나로 옮깁니다.

- <span class="red bold">시작하기 전에 데이터베이스의 덤프와 Exment 폴더 전체의 백업을 만드십시오.</span> 파일이 있고 크기가 0이 아닌지 직접 확인합니다.
- **되돌릴 때:** 아래 방법 A에서는 `.env`의 `DB_HOST`를 이전 서버로 되돌리기만 하면 됩니다. 이전 서버는 한동안 지우지 말고 남겨 두십시오. 전환한 뒤에 넣은 데이터는 이전 서버에 없습니다.
- <span class="red bold">새 버전으로 사용한 데이터는 이전 버전으로 되돌릴 수 없다고 생각하십시오.</span> MySQL 8.x에서 5.7로 되돌리는 것은 만든 회사가 지원하지 않습니다([MySQL 매뉴얼](https://dev.mysql.com/doc/refman/8.4/en/downgrading.html), 영어). 서버 자체를 올렸을 때(방법 B)는 백업에서 다시 만드는 것 외에 되돌아갈 방법이 없습니다.

#### 방법 A(권장): 새 서버를 준비하여 데이터를 옮기기
이전 서버를 건드리지 않으므로 가장 안전합니다. 같은 컴퓨터의 다른 포트여도, 다른 서버여도 됩니다. 예의 데이터베이스 이름은 `exment_database`, 사용자 이름은 `exment_user`입니다. 자신의 사이트의 `.env`에 맞추어 바꾸십시오.

<figure class="dg" data-dg="mysql_move" role="group" aria-label="방법 A의 전체 그림">
<div class="dg-row">
<div class="dg-node c-gray"><i class="dg-i i-data"></i><div class="dg-t"><b>이전 서버</b><small>MySQL 5.7</small><small>한동안 지우지 않고 남긴다</small></div></div>
<div class="dg-arrow"><span>덤프를 만든다<em>mysqldump</em></span></div>
<div class="dg-node c-teal"><i class="dg-i i-file"></i><div class="dg-t"><b>exment.sql</b><small>마지막 줄이 "Dump completed on …"인지 확인한다</small></div></div>
<div class="dg-arrow"><span>덤프를 넣는다<em>mysql</em></span></div>
<div class="dg-node c-blue main"><i class="dg-i i-data"></i><div class="dg-t"><b>새 서버</b><small>MySQL 8.4</small><small>빈 데이터베이스와 사용자를 먼저 만든다</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet h main"><i class="dg-i i-gear"></i><div class="dg-t"><b>Exment의 .env</b><small>DB_HOST를 새 서버로 바꾼다</small></div></div>
</div>
<div class="dg-foot box" style="word-break:keep-all">되돌릴 때는 DB_HOST를 이전 서버로 되돌립니다. 전환한 뒤에 넣은 데이터는 이전 서버에 없습니다.</div>
<figcaption style="word-break:keep-all">이전 서버는 건드리지 않고 데이터를 복사하여 옮깁니다. 마지막에 Exment의 접속 대상을 바꿉니다</figcaption>
</figure>

1. **새 서버를 준비합니다.** 새 서버를 설치하는 방법은 아래 "MySQL5.7이 없는 경우(MySQL8.4의 새 설치)"를 보십시오. 두 서버에서 다음을 실행하여 **시간대 설정이 같은지** 확인합니다. 다르면 옮긴 뒤에 생성 일시와 수정 일시가 어긋나 표시됩니다.

   ~~~
   SELECT @@system_time_zone, @@global.time_zone, NOW();
   ~~~

2. Exment를 유지보수 표시로 하고 cron과 큐 워커를 멈춥니다.

   ~~~
   php artisan down --render="errors::503"
   ~~~

3. 이전 서버에서 덤프를 만듭니다. **`--default-character-set=utf8mb4`를 반드시 붙이십시오.** MySQL 5.7에서 붙이지 않으면 이모지 등이 "?"로 바뀝니다.

   **MySQL 서버에서는 MySQL의 `mysqldump`를 사용하십시오.** `mysqldump --version`에 "MariaDB"가 나오면 그 덤프는 MySQL에 넣을 수 없습니다([자세히](/ko/backup?id=mysqldump-mysql)).

   ~~~
   mysqldump -h (이전 서버) -u root -p --single-transaction --routines --triggers --hex-blob --default-character-set=utf8mb4 --result-file=exment.sql exment_database
   ~~~

   **MariaDB 서버의 덤프를 만들 때**는 `--skip-add-locks`도 붙이십시오. 10.11.17~10.11.19와 11.4.11~11.4.13에서는 `--skip-disable-keys`도 붙입니다([자세히](/ko/backup?id=mysqldump-mariadb)).

   <span class="red bold">같은 컴퓨터의 다른 포트에 새 서버를 둘 때는 모든 명령에 `-h 127.0.0.1 -P (포트)`를 붙이십시오.</span> 붙이지 않으면 덤프를 이전 서버에 넣어 버릴 수 있습니다.

4. 새 서버에 빈 데이터베이스와 사용자를 만듭니다.

   ~~~
   CREATE DATABASE exment_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   CREATE USER 'exment_user'@'%' IDENTIFIED BY '(비밀번호)';
   GRANT ALL ON exment_database.* TO 'exment_user'@'%';
   ~~~

5. 덤프를 넣습니다. 새 서버에 딸린 `mysql`을 사용하십시오.

   ~~~
   mysql -h (새 서버) -u root -p --default-character-set=utf8mb4 exment_database < exment.sql
   ~~~

6. `.env`의 `DB_HOST`(포트가 다르면 `DB_PORT`도)를 새 서버로 바꿉니다.

   ~~~
   DB_HOST=(새 서버)
   ~~~

7. "Connected"가 나오면 연결된 것입니다. 유지보수 표시를 끝내고 바로 로그인할 수 있는지, 목록의 건수와 일시가 전과 같은지, 데이터를 저장할 수 있는지 확인합니다. 괜찮으면 cron과 워커를 실행합니다.

   ~~~
   php artisan config:clear
   php artisan exment:check-connection
   php artisan up
   ~~~

- 덤프의 마지막 줄이 "-- Dump completed on ..."인지 확인하십시오.
- "you need (at least one of) the PROCESS privilege(s)"가 나오면 `mysqldump`에 `--no-tablespaces`를 추가합니다.
- Exment의 복원을 쓸 수 있도록 새 서버의 설정에 `local_infile=1`을 넣어 둡니다.
- 덤프에는 비밀번호 등의 비밀도 들어 있습니다. 끝나면 안전한 곳으로 옮기거나 지우십시오.

#### 방법 B: 지금의 서버를 그대로 올리기
서버를 1대만 쓸 수 있을 때의 방법입니다. <span class="red bold">도중에 멈추면 백업에서 다시 만들 수밖에 없습니다.</span> 자세한 절차는 만든 회사의 매뉴얼을 보십시오.

- **MySQL 5.7에서는 먼저 8.0으로, 그다음 8.4로 올립니다.** 8.0을 건너뛸 수 없습니다([MySQL 매뉴얼](https://dev.mysql.com/doc/refman/8.4/en/upgrade-paths.html), 영어). 시험해 보니, 5.7의 데이터 폴더 그대로 8.4를 넣으면 MySQL이 시작되지 않았습니다. 5.7에서 8.0으로 올리는 절차는 [여기](https://dev.mysql.com/doc/refman/8.0/en/upgrading.html)(영어)에 있습니다.
- **8.4로 올리기 전에, 8.0에서 사용자의 비밀번호 방식을 바꿉니다.** 5.7부터 쓰던 사용자는 이전 방식(`mysql_native_password`) 그대로이며, 8.4에서는 처음부터 사용할 수 없습니다. 바꾸지 않고 올리면 Exment도 root도 로그인할 수 없습니다. `mysql.user`의 `plugin`이 `mysql_native_password`인 사용자(`root`도)를 모두 바꾸십시오(`mysql.session`과 `mysql.sys`는 그대로 둡니다).

  ~~~
  SELECT user, host, plugin FROM mysql.user;
  ALTER USER 'exment_user'@'%' IDENTIFIED WITH caching_sha2_password BY '(비밀번호)';
  ALTER USER 'root'@'localhost' IDENTIFIED WITH caching_sha2_password BY '(비밀번호)';
  ~~~

### MySQL5.7이 없는 경우(MySQL8.4의 새 설치)
- MySQL8.4를 설치하고 시작합니다.
<div style="margin-left: 2em;">※OS의 버전에 따라 rpm이 다릅니다.</div>
<div style="margin-left: 2em;">예를 들어 AlmaLinux9.5의 경우,</div><br>

~~~
[root@localhost ~]# uname -a
Linux localhost.localdomain 5.14.0-503.11.1.el9_5.x86_64 #1 SMP PREEMPT_DYNAMIC Tue Nov 12 09:26:13 EST 2024 x86_64 x86_64 x86_64 GNU/Linux
~~~
<div style="margin-left: 2em;">이면,</div><br>

~~~
sudo rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
~~~
<div style="margin-left: 2em;">이 됩니다.</div><br>

~~~
# CENTOSSTREAM의 경우

rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023
dnf clean packages
dnf update -y

# mysql-community-server를 설치하고 시작한다
dnf install mysql-community-server -y
systemctl start mysqld
systemctl enable mysqld
~~~


~~~
# CENTOS 8의 경우
sudo rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el8-2.noarch.rpm
sudo rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023

# 이것을 실행해서 mysql-community-server가 있는지 확인합니다
sudo yum search mysql-community-server

# 위 명령에서 "Error: Unable to find a match: mysql-community-server"처럼 없다는 메시지가 나온 경우에는 먼저 아래 명령을 실행하십시오
sudo yum -y module disable mysql

# mysql-community-server를 설치하고 시작한다
sudo yum -y install mysql-community-server
sudo systemctl enable mysqld.service
sudo systemctl start mysqld
~~~



- MySQL의 초기 비밀번호를 확인합니다.

~~~
cat /var/log/mysqld.log | grep -i 'temporary password'

#아래와 같은 로그가 나오므로 비밀번호를 확인한다
2025-03-25T04:35:28.567119Z 6 [Note] [MY-010454] [Server] A temporary password is generated for root@localhost: et5k>Y.b0eJ.
~~~

- (선택) 비밀번호 정책을 끕니다.

~~~
vi /etc/my.cnf

#아래의 validate_password를 추가
[mysqld]
validate_password=OFF
~~~


- MySQL을 다시 시작합니다.

~~~
sudo systemctl restart mysqld
~~~

- MySQL의 초기 설정을 합니다. 아래 명령을 실행합니다.

~~~
mysql_secure_installation

Enter password for user root: (앞에서 복사한 비밀번호를 입력)

New password: (새 비밀번호를 입력)
Re-enter new password: (새 비밀번호를 입력)

Change the password for root? : n

Remove anonymous users? : y #익명 사용자 계정을 삭제
Disallow root login remotely? : y # 로컬 호스트 외에서 접속할 수 있는 root 계정을 삭제
Remove test database and access to it? : y # test 데이터베이스의 삭제
Reload privilege tables now? : y #privilege 테이블을 다시 읽음
~~~

- MySQL에 로그인합니다. 비밀번호를 물으면 위에서 설정한 비밀번호를 입력합니다.

~~~
mysql -u root -p
~~~
- my.cnf를 수정합니다.

~~~
vi /etc/my.cnf

# 아래 내용을 끝에 추가

local-infile=1
~~~

- MySQL을 다시 시작합니다.

~~~
sudo systemctl restart mysqld
~~~

- Exment용 데이터베이스와 사용자를 만듭니다. Exment를 설치하는 서버에 맞추어 다음 중 하나를 실행하십시오.  
※여기서는 데이터베이스 이름을 "exment_database", 사용자를 "exment_user"라고 합니다.

**Exment와 MySQL을 같은 서버에서 쓰는 경우**

~~~
CREATE DATABASE exment_database;
CREATE USER 'exment_user'@'localhost' IDENTIFIED BY '(exment_user용 비밀번호)';
GRANT ALL ON exment_database.* TO 'exment_user'@'localhost';
FLUSH PRIVILEGES;
~~~

이것으로 MySQL 준비가 끝났습니다. 다음의 방화벽 설정은 필요 없습니다.

**Exment를 다른 서버에서 쓰는 경우**  
※여기서는 접속하는 쪽(Exment 서버)의 IP 주소를 "192.168.137.%"라고 합니다.

~~~
CREATE DATABASE exment_database;
CREATE USER 'exment_user'@'192.168.137.%' IDENTIFIED BY '(exment_user용 비밀번호)';
GRANT ALL ON exment_database.* TO 'exment_user'@'192.168.137.%';
FLUSH PRIVILEGES;
~~~

- **(Exment를 다른 서버에서 쓰는 경우에만)** 방화벽 설정에서, 접속하는 쪽의 IP 주소에서 오는 MySQL 접속만 허용합니다.  
※여기서는 접속하는 쪽의 IP 주소를 "192.168.137.%"라고 합니다.

~~~
firewall-cmd --permanent --new-zone=from_webserver
firewall-cmd --reload
firewall-cmd --permanent --zone=from_webserver --add-source="192.168.137.0/24"
firewall-cmd --permanent --zone=from_webserver --add-port=3306/tcp
firewall-cmd --zone=from_webserver --add-service=mysql
firewall-cmd --reload
~~~
