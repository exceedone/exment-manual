# Linux로 환경 구축(자세한 절차)
Linux 서버에 Exment를 설치하는 절차입니다. 하나씩 확인하면서 진행합니다.  
Linux 명령에 익숙한 분은 [짧은 절차](/ko/install_linux)도 이용하실 수 있습니다.  
Web 서버의 설치부터 시작해서, 아무것도 없는 상태에서 만듭니다.

큰 흐름은 다음과 같습니다.

1. (필요하면) MySQL·Redis를 준비한다
2. Web 서버에 PHP·Apache·composer를 설치한다
3. Exment의 파일을 두고 권한을 설정한다
4. 브라우저에서 Exment의 초기 설치를 한다
5. 작업 스케줄(cron)을 설정한다

<figure class="dg" data-dg="linux_shape" role="group" aria-label="Linux에 설치했을 때의 완성 모습">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>브라우저</b><small>사용자의 PC·스마트폰</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-blue"><div class="dg-title"><i class="dg-i i-server"></i>Linux 서버</div>
<div class="dg-node c-blue main"><i class="dg-i i-globe"></i><div class="dg-t"><b>Apache와 PHP</b><small>밖에서 보이는 것은 public뿐</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-violet"><i class="dg-i i-folder"></i><div class="dg-t"><b>Exment</b><small>/var/www/exment</small><small>첨부 파일도 이 안에</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>데이터베이스</b><small>MySQL. 다른 서버여도 됩니다</small></div></div>
</div>
</div>
<figcaption>브라우저에서 웹 서버를 거쳐 Exment를 씁니다. 데이터는 데이터베이스에, 파일은 Exment 폴더에 들어갑니다</figcaption>
</figure>

<!-- mv:server_linux -->
**동영상으로 보기(82초)**  
빈 Linux 서버에 Exment를 설치하고 로그인하기까지의 흐름을 알 수 있습니다.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/server_linux_en.webp" width="1280" height="720" aria-label="Linux로 환경 구축" style="max-width:100%;height:auto"><source src="/media/howto/server_linux_x.mp4" type="video/mp4"><track kind="captions" srclang="ko" label="한국어" src="/docs/media/howto/server_linux_ko.vtt" default></video>

<small>음성: 영어, Kokoro(합성 음성), 한국어 자막. 화면의 데이터와 이름은 가상입니다.</small>
<!-- /mv:server_linux -->

## 환경
이 페이지의 절차는 다음 환경에서 만들었습니다.  
- CentOS Stream
- Apache 2.4
- PHP 8.3.x
- MySQL 8

## 주의점

- 사용하는 환경이나 버전에 따라서는 이 절차대로 설정할 수 없는 경우가 있습니다. 양해해 주십시오.

- 이 페이지에는 Exment를 Linux에서 움직이기 위한 절차만 적었습니다.  
SSH·데이터베이스 만들기·Linux 명령 등 일반적인 IT 지식은 적지 않았습니다. 양해해 주십시오.  

- **이 절차는 관리자 계정으로 실행하는 것을 전제로 합니다. 관리자 계정이 아닌 사용자가 실행할 때는 명령 앞에 "sudo"를 붙이십시오**.

- 설치에서 오류가 났을 때는 [문제 해결](/ko/troubleshooting)을 참조하십시오.


## Linux에서의 설치 절차

### MySQL(선택)
필요한 분만 하십시오. MySQL 서버를 따로 만들 때 MySQL을 설치하는 절차입니다.  
※AWS RDS 등 외부 서비스를 쓸 때는 MySQL 서버 쪽 절차는 필요 없습니다.  
※절차는 [MySQL 설치 절차](/ko/install_mysql) 페이지로 옮겼습니다.

### Redis(선택)
※절차는 [세션·캐시의 드라이버 변경](/ko/additional_session_cache_driver) 페이지로 옮겼습니다.

### Web 서버
다음 순서로 진행합니다. 단계가 하나 끝날 때마다 오류가 나오지 않았는지 확인하십시오.

#### 1. 패키지를 업데이트하고 필요한 도구를 설치한다

~~~ bash
dnf -y upgrade
dnf install -y wget firewalld unzip git
~~~

#### 2. PHP 8.3을 설치한다

- PHP 8.3을 제공하는 Remi 저장소와, 여기에 필요한 EPEL을 추가합니다.

~~~ bash
dnf install epel-release -y
dnf install https://rpms.remirepo.net/enterprise/remi-release-9.rpm -y
dnf install dnf-utils -y
~~~

- PHP 8.3을 사용하도록 전환합니다.

~~~ bash
dnf module reset php -y
dnf module enable php:remi-8.3 -y
~~~

- 전환되었는지 확인합니다. 목록의 remi-8.3에 [e]가 붙어 있으면 됩니다.

~~~ bash
dnf module list php
~~~

- PHP와 관련 라이브러리를 설치합니다.

~~~ bash
dnf install php php-cli php-common php-mbstring php-mysqli php-dom php-gd php-zip php-sodium php-process -y
~~~

- 버전을 확인합니다. "PHP 8.3.…"이 표시되면 완료입니다.

~~~ bash
php -v
~~~

#### 3. Apache를 설치하고 시작한다
두 번째 줄은 서버를 다시 시작했을 때에도 Apache가 자동으로 시작되게 합니다.

~~~ bash
dnf install httpd -y
systemctl enable httpd.service
systemctl start httpd.service
~~~

#### 4. 방화벽에서 Web 접속을 허용한다
※필요한 보안에 맞추어 설정 내용을 변경하십시오.

~~~ bash
systemctl start firewalld
systemctl enable firewalld
firewall-cmd --add-service=http --zone=public --permanent
firewall-cmd --add-service=https --zone=public --permanent
systemctl reload firewalld
~~~

#### 5. composer를 설치한다

~~~ bash
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
mv composer.phar /usr/local/bin/composer
~~~

- Apache에서도 composer를 실행할 수 있도록 SELinux 레이블을 다시 붙입니다.

~~~ bash
restorecon /usr/local/bin/composer
~~~

- PHP(php-fpm)가 composer를 찾을 수 있게 합니다. 설정 파일을 열고 `;env[PATH] = /usr/local/bin:/usr/bin:/bin` 줄의 맨 앞에 있는 `;`를 지운 뒤 저장합니다.

~~~ bash
vi /etc/php-fpm.d/www.conf
~~~

- 확인합니다. "Composer version 2.…"처럼 버전이 표시되면 완료입니다.

~~~ bash
sudo -u apache /usr/local/bin/composer --version
~~~

※composer는 root가 아니라 일반 사용자나 apache로 실행하십시오. root로 실행하면 "Continue as root/super user [yes]?"라고 물으며, 답할 때까지 멈춥니다.

#### 6. PHP 설정값을 변경한다
Exment의 권장값([서버 설정](/ko/server?id=권장-설정)의 "권장 설정")을 적은 설정 파일을 만듭니다.  
[PHP 설정값 변경](/ko/additional_php_ini)에서 설명하는 메모리 사용량이나 타임아웃 시간 등을 변경할 때도 이 파일을 고치십시오.

~~~ bash
tee /etc/php.d/99-exment.ini <<'EOF'
memory_limit = 512M
max_input_vars = 10000
upload_max_filesize = 10M
post_max_size = 10M
max_file_uploads = 100
max_execution_time = 180
EOF
~~~

#### 7. Exment의 "public" 폴더만 공개한다
Apache의 설정 파일을 만듭니다. <span class="red bold">Web에 공개하는 것은 Exment의 `public` 폴더뿐입니다.</span> `exment` 폴더를 공개하면 비밀번호가 들어 있는 설정 파일(.env)을 외부에서 읽을 수 있게 됩니다.

~~~ bash
tee /etc/httpd/conf.d/exment.conf <<'EOF'
<VirtualHost *:80>
  DocumentRoot /var/www/exment/public
  <Directory /var/www/exment/public>
    AllowOverride All
    Require all granted
  </Directory>
</VirtualHost>
EOF
~~~

#### 8. (권장) 로그인 사용자를 apache 그룹에 추가한다
로그인 사용자가 exment 폴더 안의 파일을 편집할 수 있게 됩니다. 그룹은 SSH로 다시 접속한 뒤에 반영됩니다.  
※`(로그인 사용자 이름)`은 쓰시는 사용자 이름으로 바꾸십시오.

~~~ bash
usermod -aG apache (로그인 사용자 이름)
~~~

#### 9. (데이터베이스가 다른 서버에 있는 경우에만) mysql 명령을 설치한다
Exment는 백업 등에서 `mysql`과 `mysqldump` 명령을 사용합니다. MySQL을 같은 서버에 설치하는 경우 이 단계는 필요하지 않습니다.

- MySQL 저장소를 추가합니다.

~~~ bash
rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023
dnf clean packages
dnf update -y
~~~

- `mysql-community-client`를 찾을 수 있는지 확인합니다.

~~~ bash
dnf search mysql-community-client
~~~

- 설치합니다.

~~~ bash
dnf -y install mysql-community-client
~~~

"Error: Unable to find a match: mysql-community-client"가 표시되면 다음 명령을 실행한 뒤 다시 설치하십시오.

~~~ bash
dnf -y module disable mysql
~~~

#### 10. Exment 파일을 배치한다
최신 Exment를 다운로드하여 압축을 풉니다.  
※이것은 간편 설치의 절차입니다. 수동 설치일 때는 [수동 설치](/ko/quickstart_manual) 페이지를 보고 배치하십시오.

~~~ bash
cd /var/www
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip -f
cd exment
~~~

#### 11. 파일 권한을 설정한다

- 폴더의 소유자를 Apache를 실행하는 사용자(apache)로 변경합니다.

~~~ bash
chmod 0775 /var/www/exment
chown -R apache:apache /var/www/exment
~~~

- Exment가 쓰는 폴더에 권한을 줍니다. 설치 방법에 맞추어 **둘 중 하나만** 실행하십시오.  
사용자 이름과 그룹 이름을 묻습니다. `[apache]`라고 표시되어 있으므로 그대로 Enter를 두 번 누릅니다.

~~~ bash
# 간편 설치인 경우
php artisan exment:setup-dir --easy=1
~~~

~~~ bash
# 수동 설치인 경우
php artisan exment:setup-dir
~~~

- Apache와 PHP(php-fpm)를 다시 시작합니다.

~~~ bash
systemctl restart php-fpm httpd
~~~

#### 12. SELinux 설정을 추가한다
SELinux는 Apache가 쓸 수 있는 곳과 접속할 수 있는 곳을 제한하는 Linux의 보안 기능입니다. <span class="red bold">끌 필요는 없습니다.</span> Exment에 필요한 허용만 추가합니다.  
※`getenforce`의 결과가 "Disabled"이면 이 단계는 필요하지 않습니다.

- 설정에 사용하는 명령을 설치합니다.

~~~ bash
dnf install -y policycoreutils-python-utils
~~~

- Exment가 항상 쓰는 폴더 2개에 쓰기를 허용합니다. 로그, 첨부 파일, 플러그인 등을 저장하는 데 필요합니다.

~~~ bash
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/storage(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/bootstrap/cache(/.*)?"
~~~

- (간편 설치인 경우에만) 설치하는 동안에만 쓰는 곳을 허용합니다. 끝나면 14단계에서 되돌립니다.

~~~ bash
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/\.env"
~~~

- 여기까지의 설정을 파일에 반영합니다.

~~~ bash
restorecon -R /var/www/exment
~~~

- 데이터베이스 접속을 허용합니다. 데이터베이스가 같은 서버에 있는 경우에도 필요합니다.

~~~ bash
setsebool -P httpd_can_network_connect_db on
~~~

- (필요한 경우에만) Webhook이나 첫 화면의 Exment 새 소식 등 https로 외부에 접속하는 기능을 사용하는 경우에는 외부 접속도 허용합니다.

~~~ bash
setsebool -P httpd_can_network_connect on
~~~

#### 13. 브라우저에서 초기 설치를 한다
내 PC의 브라우저에서 `http://(서버의 IP 주소)/admin`를 엽니다. 설치 화면이 나오면 [간편 설치](/ko/quickstart_easy)의 절차대로 진행하십시오. `/admin`으로 열리지 않으면 붙이지 않고 여십시오.

#### 14. (간편 설치인 경우에만) 권한을 되돌린다
초기 설치가 끝나면 다음 명령을 실행하십시오. 설치할 때만 필요한 권한을 원래대로 되돌립니다.  
여기에서도 사용자 이름과 그룹 이름을 묻습니다. 그대로 Enter를 두 번 누릅니다.

~~~ bash
cd /var/www/exment
php artisan exment:setup-dir --easy_clear=1
~~~

SELinux의 허용 중에서 설치하는 동안에만 필요한 것도 없앱니다.

~~~ bash
semanage fcontext -d "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -d "/var/www/exment/\.env"
restorecon -R /var/www/exment
~~~

※백업을 화면에서 복원할 때는 12단계의 "설치하는 동안에만 쓰는 곳"의 허용을 다시 추가하십시오.

#### 15. 설정 파일의 권한을 설정한다
설정 파일(`.env`)을 다른 사람이 읽을 수 없도록 합니다.

~~~ bash
chmod 640 /var/www/exment/.env
~~~

#### 16. 작업 스케줄(cron)을 설정한다
알림과 자동 백업은 cron을 설정하지 않으면 작동하지 않습니다. [작업 스케줄](/ko/additional_task_schedule) 페이지를 보고 설정하십시오.

## 잘되지 않을 때

| 상태 | 확인할 것 |
| --- | --- |
| 브라우저에서 열어도 응답이 없다 | 4단계의 방화벽 설정. 클라우드 서버에서는 클라우드 쪽 설정(AWS의 보안 그룹 등)에서도 80번 포트를 허용합니다 |
| Exment가 아니라 Apache의 테스트 페이지가 나온다 | 7단계의 설정 파일 내용과, 만든 뒤에 `systemctl restart httpd`를 실행했는지 |
| "Permission denied" 또는 .env에 쓸 수 없다는 오류가 나온다 | 11단계의 권한과 12단계의 SELinux 설정 |
| "Composer 설치를 확인할 수 없었습니다."라고 표시된다 | 5단계의 `restorecon`과 www.conf의 `env[PATH]` 설정. 고친 뒤에 `systemctl restart php-fpm`을 실행합니다 |
| `php -v`의 버전이 8.3이 아니다 | 2단계의 "PHP 8.3을 사용하도록 전환합니다"부터 다시 합니다 |
| 데이터베이스에 접속할 수 없다 | 호스트 이름, 포트, 사용자의 권한과 12단계의 `setsebool` 설정. 데이터베이스가 MariaDB이면 종류로 "MariaDB"를 선택합니다 |

그 밖의 오류는 [문제 해결](/ko/troubleshooting)을 참조하십시오.
