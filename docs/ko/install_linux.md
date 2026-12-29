# Linux로 환경 구축(짧은 절차)
Linux 서버에 Exment를 설치하는 절차입니다. Linux 명령에 익숙한 분을 위한 짧은 절차입니다.  
처음 하시는 분이나 하나씩 확인하면서 진행하고 싶은 분은 [자세한 절차](/ko/install_centos_stream)를 보십시오.  
Web 서버의 설치부터 시작해서, 아무것도 없는 상태에서 만듭니다.

큰 흐름은 다음과 같습니다.

1. (필요하면) MySQL·Redis를 준비한다
2. Web 서버에 PHP·Apache·composer를 설치한다
3. Exment의 파일을 두고 권한을 설정한다
4. 브라우저에서 Exment의 초기 설치를 한다

## 환경
이 페이지의 절차는 다음 환경에서 확인했습니다.  
- AlmaLinux 9.9·Rocky Linux 9.9 (Red Hat Enterprise Linux 9 호환)
- Apache 2.4.62
- PHP 8.3.x (Remi 리포지토리)
- MySQL 8.4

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
- 먼저 지금의 패키지를 최신으로 하고 필요한 라이브러리를 설치합니다.  

~~~
dnf -y upgrade
dnf install -y wget firewalld unzip git
~~~


- Remi 리포지토리의 구성 패키지와, 그것을 쓰는 데 필요한 EPEL을 설치합니다.

~~~
dnf install -y https://dl.fedoraproject.org/pub/epel/epel-release-latest-9.noarch.rpm  
dnf install -y https://rpms.remirepo.net/enterprise/remi-release-9.rpm
~~~

- php 패키지에서 쓰는 리포지토리를 바꿉니다.

~~~
dnf module reset php -y
dnf module enable php:remi-8.3 -y
~~~

- 지금 쓰고 있는 PHP 패키지와 쓸 수 있는 PHP 패키지의 목록을 확인합니다.  
remi-8.3에 [e]가 붙어 있으면 됩니다.

~~~
dnf module list php
~~~

- Apache·PHP와 관련 라이브러리를 설치합니다.

~~~
dnf install -y httpd php php-cli php-common php-fpm php-mbstring php-mysqlnd php-xml php-gd php-zip php-sodium php-intl php-bcmath php-opcache php-process
~~~

- PHP의 버전이 8.3으로 되어 있는지 확인합니다.  

~~~
php -v
~~~

- php-fpm과 Apache를 시작하고, 자동으로 시작되도록 설정합니다.  
RHEL 9 계열에서는 Apache가 php-fpm을 통해 PHP를 실행합니다.

~~~
systemctl enable php-fpm httpd
systemctl start php-fpm httpd
~~~

- 방화벽을 설정합니다.  
※필요한 보안에 맞추어 설정의 내용을 바꾸십시오.

~~~
systemctl start firewalld
systemctl enable firewalld
firewall-cmd --add-service=http --zone=public --permanent
firewall-cmd --add-service=https --zone=public --permanent
systemctl reload firewalld
~~~

- composer를 설치합니다.  

~~~
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
mv composer.phar /usr/local/bin/composer

# SELinux 레이블을 다시 붙인다
restorecon /usr/local/bin/composer
~~~

- php.ini를 필요에 맞게 고칩니다.  
특히 [PHP 설정값 변경](/ko/additional_php_ini)에 있는 메모리 사용량 변경·타임아웃 시간 변경 등을 할 때는 이 파일을 고치십시오.

~~~
vi /etc/php.ini
~~~

- httpd.conf를 고칩니다.

~~~
vi /etc/httpd/conf/httpd.conf

# 아래 내용을 끝에 추가

<VirtualHost *:80>
  DocumentRoot /var/www/exment/public
  <Directory /var/www/exment/public>
    AllowOverride All
    Require all granted
  </Directory>
</VirtualHost>
~~~

- php-fpm과 Apache를 다시 시작합니다. php.ini를 변경했을 때도 php-fpm을 다시 시작해야 합니다.

~~~
systemctl restart php-fpm httpd
~~~

- (권장) 로그인 사용자를 apache 그룹에 추가합니다. 이렇게 하면 로그인 사용자가 exment 폴더 안의 파일을 자유롭게 편집할 수 있습니다. 그룹은 SSH로 다시 접속한 뒤에 반영됩니다.  
※`(로그인 사용자 이름)`은 쓰시는 사용자 이름으로 바꾸십시오.

~~~
usermod -aG apache (로그인 사용자 이름)
~~~

- **(MySQL을 같은 서버에 설치하지 않는 경우에만)**  
MySQL을 같은 서버에 설치하지 않을 때도 mysql 명령을 실행할 수 있도록 mysql 클라이언트를 설치해야 합니다.  
※MySQL을 같은 서버에 설치할 때는 이 절차를 건너뛰십시오.

~~~
rpm -ivh https://dev.mysql.com/get/mysql84-community-release-el9-2.noarch.rpm
rpm --import https://repo.mysql.com/RPM-GPG-KEY-mysql-2023

# mysql-community-client 설치
dnf -y install mysql-community-client
~~~


- Exment를 서버에 둡니다. 최신 Exment 파일을 다운로드해서 압축을 풉니다.  
※이것은 간편 설치의 절차입니다. 수동 설치일 때는 [수동 설치](/ko/quickstart_manual) 페이지를 보고 두십시오.

~~~
cd /var/www
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip -f
cd exment
~~~

- 파일의 권한을 설정합니다. 다음 명령을 실행합니다.

~~~
# 최소한의 권한을 추가한다
chmod 0775 /var/www/exment
chown -R apache:apache /var/www/exment

# 아래 명령을 실행해서 폴더의 사용자·그룹 권한을 준다. 1 또는 2를 실행한다  
# ※권한이 모자란 경우 등에는 sudo를 붙이는 등 강한 권한으로 실행하십시오
# 1. 간편 설치의 경우
php artisan exment:setup-dir --easy=1 --user=apache --group=apache
# 2. 수동 설치의 경우
php artisan exment:setup-dir --user=apache --group=apache
~~~

- SELinux(Apache가 쓸 수 있는 곳과 접속할 수 있는 곳을 제한하는 Linux의 보안 기능)는 켜 둔 채로 Exment에 필요한 허용을 추가합니다.  
※`getenforce`의 결과가 "Disabled"이면 이 단계는 필요하지 않습니다.

~~~
dnf install -y policycoreutils-python-utils

# Exment가 항상 쓰는 폴더에 쓰기를 허용한다
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/storage(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/bootstrap/cache(/.*)?"

# 간편 설치인 경우에만: 설치하는 동안에만 쓰는 곳을 허용한다
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -a -t httpd_sys_rw_content_t "/var/www/exment/\.env"

# 설정을 파일에 반영한다
restorecon -R /var/www/exment

# 데이터베이스 접속을 허용한다(같은 서버에 있는 경우에도 필요)
setsebool -P httpd_can_network_connect_db on
~~~

- (필요한 경우에만) Webhook이나 첫 화면의 Exment 새 소식 등 https로 외부에 접속하는 기능을 사용하는 경우에는 외부 접속도 허용합니다.

~~~
setsebool -P httpd_can_network_connect on
~~~

- 내 PC의 브라우저에서, 만든 Web 서버의 IP 주소를 열고 Exment의 초기 설치를 끝냅니다. 여는 주소는 `http://(서버의 IP 주소)/admin`입니다. `/admin`으로 열리지 않으면 붙이지 않고 여십시오.

- ※간편 설치로 설치했을 때는 초기 설치가 끝나면 다음 명령을 실행하십시오. 설치할 때만 필요한 권한을 원래대로 되돌립니다.

~~~
cd /var/www/exment
php artisan exment:setup-dir --easy_clear=1 --user=apache --group=apache

# SELinux의 허용 중에서 설치하는 동안에만 필요한 것을 없앤다
semanage fcontext -d "/var/www/exment/(app|config|public|resources)(/.*)?"
semanage fcontext -d "/var/www/exment/\.env"
restorecon -R /var/www/exment
~~~

※SELinux가 "Disabled"이면 `semanage`와 `restorecon` 줄은 필요하지 않습니다.
※백업을 화면에서 복원할 때는 "설치하는 동안에만 쓰는 곳"의 허용을 다시 추가하십시오.

- 설정 파일(`.env`)을 다른 사람이 읽을 수 없도록 합니다.

~~~
chmod 640 /var/www/exment/.env
~~~
