# AWS로 환경 구축 - 단일 구성
AWS의 Amazon Linux 2023에 Exment를 설치하는 절차입니다.  
Web 서버 설치부터 시작해서 새 환경을 처음부터 구축합니다.  
이 절차는 **단순한, Web 서버 1대의 구성**입니다.  
※이중화한(Web 서버를 여러 대로 한) AWS 구성은 [AWS로 환경 구축 - 이중화 구성](/ko/install_aws)을 참조하십시오.

<figure class="dg" data-dg="aws_single_shape" role="group" aria-label="AWS에 1대로 설치했을 때의 완성 모습">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>브라우저</b><small>사용자의 PC·스마트폰</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-amber"><div class="dg-title"><i class="dg-i i-cloud"></i>AWS</div>
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>웹 서버 1대(EC2)</b><small>Apache·PHP·Exment</small><small>첨부 파일도 이 서버 안에</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>데이터베이스</b><small>Amazon RDS 등 다른 서버</small></div></div>
</div>
</div>
<figcaption>웹 서버는 1대입니다. 이 서버가 멈추면 Exment도 멈춥니다. 잘 멈추지 않게 하려면 이중화 구성 페이지를 보십시오</figcaption>
</figure>

<figure class="dg" data-dg="aws_single_flow" role="group" aria-label="AWS에 Exment를 설치하는 흐름">
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-n corner">1</i><i class="dg-i i-cloud"></i><div class="dg-t"><b>서버 만들기</b><small>웹 서버(EC2)</small><small>데이터베이스(Amazon RDS 등)</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h main"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>필요한 것 설치하기</b><small>Apache·PHP·Composer</small><small>Exment 파일을 서버에 두기</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet"><i class="dg-n corner">3</i><i class="dg-i i-window"></i><div class="dg-t"><b>초기 설정하기</b><small>브라우저에서 /admin 열기</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-n corner">4</i><i class="dg-i i-check"></i><div class="dg-t"><b>대시보드가 열림</b><small>서버에서 파일 권한을 되돌리기</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal"><i class="dg-n corner">5</i><i class="dg-i i-shield"></i><div class="dg-t"><b>백업과 점검</b><small>백업하기</small><small>"보안 점검"과 "튜닝" 화면 보기</small></div></div>
</div>
<div class="dg-foot box">HTTPS·메일·정기 실행(cron) 설정은 이 흐름에 포함되어 있지 않습니다.</div>
<figcaption>1과 2는 AWS 화면과 명령어로 합니다. 3부터는 주로 브라우저에서 합니다</figcaption>
</figure>

## 환경
이 페이지의 절차는 다음 환경에서 확인했습니다.
- Amazon Linux 2023
    - 최신 Amazon Linux 2023 AMI(64비트(x86))
    - 인스턴스 유형: 임의(예: t3.micro)
- Apache 2.4.x
- PHP 8.3.x(php-fpm)
- MySQL 8.4.x(Amazon RDS 등 다른 서버)


## 주의점

- 사용하시는 환경이나 버전에 따라서는 이 절차대로 설정하지 못할 수 있습니다. 양해 부탁드립니다.

- 이 페이지에서는 Exment를 Linux에서 동작시키기 위한 절차만 설명합니다.  
SSH, 데이터베이스 작성, Linux 명령 등 일반적인 IT 지식은 설명하지 않습니다. 양해 부탁드립니다.

- 설치 중에 오류가 발생한 경우에는 [문제 해결](/ko/troubleshooting)을 참조하십시오.

- 이 절차는 [AWS 자습서](https://docs.aws.amazon.com/linux/al2023/ug/ec2-lamp-amazon-linux-2023.html)를 바탕으로 작성했습니다.


## Linux에서의 설치 절차

### MySQL(선택)
필요한 분만 하십시오. MySQL 서버를 따로 만들 때 MySQL을 설치하는 절차입니다.  
※AWS RDS 등 외부 서비스를 쓸 때는 MySQL 서버 쪽 절차는 필요 없습니다.  
※절차는 [MySQL 설치 절차](/ko/install_mysql) 페이지로 옮겼습니다.

### Redis(선택)
※절차는 [세션·캐시의 드라이버 변경](/ko/additional_session_cache_driver) 페이지로 옮겼습니다.


### Web 서버

- 다음 명령을 실행해서 패키지를 업데이트하고 필요한 소프트웨어를 설치합니다.

~~~
sudo dnf -y update
sudo dnf -y install httpd wget unzip mariadb1011-client-utils
sudo dnf -y install php8.3 php8.3-fpm php8.3-mysqlnd php8.3-pdo php8.3-gd php8.3-mbstring php8.3-xml php8.3-intl php8.3-zip php8.3-bcmath php8.3-opcache php8.3-sodium
~~~

※PHP는 Exment 7.3의 [동작 환경](/ko/server?id=동작-환경)에 맞춰 8.3을 설치합니다. `mariadb1011-client-utils`로 `mysql`과 `mysqldump` 명령이 설치됩니다(Exment의 백업에서 사용합니다). MySQL을 같은 서버에 설치하지 않을 때도 이 명령은 필요합니다.

- 다음 명령을 실행해서 php-fpm과 Apache를 시작하고 자동 시작을 켭니다.  
Amazon Linux 2023에서는 Apache가 php-fpm을 통해 PHP를 실행합니다.

~~~
sudo systemctl start php-fpm httpd
sudo systemctl enable php-fpm httpd
~~~

- 스왑 영역(메모리가 부족할 때 사용하는 디스크 영역)을 만듭니다.

~~~
sudo dd if=/dev/zero of=/swapfile bs=1M count=1024
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
~~~

- 서버를 다시 시작한 뒤에도 스왑 영역이 사용되도록 합니다.

~~~
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
~~~

- Composer를 설치합니다.

~~~
cd ~
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
php composer-setup.php
php -r "unlink('composer-setup.php');"
sudo mv composer.phar /usr/local/bin/composer
~~~

- PHP(php-fpm)가 Composer를 찾을 수 있게 합니다. 설정 파일을 열고 `;env[PATH] = /usr/local/bin:/usr/bin:/bin` 줄의 맨 앞에 있는 `;`를 지운 뒤 저장하고 php-fpm을 다시 시작합니다.

~~~
sudo vi /etc/php-fpm.d/www.conf
~~~

~~~
sudo systemctl restart php-fpm
~~~

- PHP의 설정값을 Exment의 권장값으로 바꿉니다([권장 설정](/ko/server?id=권장-설정)). OPcache(PHP를 빠르게 하는 기능)의 값도 [튜닝](/ko/tuning) 페이지의 권장값에 맞춥니다. 다음 명령으로 설정 파일을 만들고 php-fpm을 다시 시작합니다.  
[PHP 설정값 변경](/ko/additional_php_ini)에서 설명하는 메모리 사용량이나 타임아웃 시간 등을 바꿀 때도 이 파일을 고치십시오.

~~~
sudo tee /etc/php.d/99-exment.ini <<'EOF'
memory_limit = 512M
max_input_vars = 10000
upload_max_filesize = 10M
post_max_size = 10M
max_file_uploads = 100
max_execution_time = 180
opcache.memory_consumption = 256
opcache.interned_strings_buffer = 16
opcache.max_accelerated_files = 20000
EOF
sudo systemctl restart php-fpm
~~~

- httpd.conf를 수정합니다.

~~~
sudo vi /etc/httpd/conf/httpd.conf

# 아래 내용을 맨 끝에 추가

<VirtualHost *:80>
  DocumentRoot /var/www/exment/public
  <Directory /var/www/exment/public>
    AllowOverride All
    Require all granted
  </Directory>
</VirtualHost>
~~~

- Apache를 다시 시작합니다.

~~~
sudo systemctl restart httpd
~~~

- 파일의 권한 설정을 합니다. 아래 명령을 실행합니다.

~~~
# ec2-user 사용자를 apache 그룹에 추가한다
sudo usermod -a -G apache ec2-user
~~~

- Exment를 서버에 둡니다. 최신 Exment 파일을 다운로드해서 압축을 풉니다.  
※이것은 간편 설치의 절차입니다. 수동 설치일 때는 [수동 설치](/ko/quickstart_manual) 페이지를 보고 두십시오.

~~~
cd /var/www
sudo wget https://exment.net/downloads/en/exment.zip
sudo unzip exment.zip
sudo rm exment.zip -f
cd exment
~~~

- 파일의 권한 설정을 합니다. 아래 명령을 실행합니다.

~~~
# 최소한의 권한을 추가한다
sudo chmod 0775 /var/www/exment
sudo chown -R ec2-user:apache /var/www/exment

# 아래 명령을 실행해서 폴더의 권한을 준다. 1 또는 2를 실행한다
# 1. 간편 설치의 경우
sudo php artisan exment:setup-dir --easy=1
# 2. 수동 설치의 경우
sudo php artisan exment:setup-dir
~~~

※`exment:setup-dir`은 사용자 이름과 그룹 이름을 묻습니다. `[ ]` 안에 `ec2-user`와 `apache`가 표시되어 있으면 아무것도 입력하지 않고 Enter를 2번 누르십시오.

- 사용하시는 PC의 브라우저에서 만든 Web 서버의 IP 주소에 접속해서 Exment의 초기 설치를 마칩니다. 여는 주소는 `http://(서버의 IP 주소)/admin`입니다. `/admin`으로 열리지 않으면 붙이지 않고 여십시오.  
※시스템 요구 사항 확인에 경고만 있을 때는 다음으로 넘어갈 때 "경고 항목이 있습니다. 이대로 설치하시겠습니까?"라고 표시됩니다. 내용을 보고 괜찮으면 OK를 눌러 진행하십시오.

- ※간편 설치로 설치한 경우에는 초기 설치가 끝난 뒤에 다음 명령을 실행하십시오. 설치할 때만 필요한 권한을 원래대로 되돌립니다.

~~~
cd /var/www/exment
sudo php artisan exment:setup-dir --easy_clear=1
~~~

- 초기 설치가 끝난 뒤에 설정 파일(`.env`)을 다른 사람이 읽을 수 없게 합니다.

~~~
cd /var/www/exment
sudo chmod 640 .env
~~~


#### Web 서버 설정을 바꿀 때
- Exment를 업데이트했을 때, PHP 파일을 업데이트했을 때, 설정값을 바꿨을 때는 다음 명령을 실행하십시오. PHP는 php-fpm으로 동작하므로 php-fpm을 다시 시작합니다.

~~~
sudo systemctl restart php-fpm
~~~



## PHP 버전을 올릴 때의 대응
PHP의 버전을 바꿀 때는 다음 절차로 버전을 올리십시오.  
※버전을 올리는 작업 중에는 Exment에 접속할 수 없게 됩니다.  
※아래 예는 Amazon Linux 2023에서 PHP 8.2에서 PHP 8.3으로 올리는 절차입니다. 다른 버전도 명령의 "8.2"와 "8.3"을 바꿔 읽으면 같은 절차입니다.  
※Amazon Linux 2023에서는 PHP 버전마다 다른 패키지(php8.2, php8.3 등)가 있습니다. 동시에 설치할 수 있는 것은 1가지 버전뿐이므로, 이전 버전을 삭제한 뒤에 새 버전을 설치합니다.  
※Amazon Linux 2 서버는 그대로 Amazon Linux 2023으로 바꿀 수 없습니다. Amazon Linux 2023 서버를 새로 만들고 이 페이지의 절차로 설치한 뒤에 [백업](/ko/backup)으로 데이터를 옮기십시오.  
※환경이나 도입 시기, 버전이나 설치 방법에 따라 버전을 올리는 방법은 다를 수 있습니다.  

- 지금의 PHP 버전과 설치되어 있는 PHP 패키지를 확인합니다.

~~~
php -v
rpm -qa 'php*'
~~~

- 설치되어 있는 PHP 8.2 패키지를 삭제합니다.  
※`/etc/php.d/99-exment.ini`에 쓴 설정값은 삭제해도 남습니다.

~~~
sudo dnf -y remove 'php8.2*'
~~~

- PHP 8.3과 필요한 확장 기능을 설치합니다.

~~~
sudo dnf -y install php8.3 php8.3-fpm php8.3-mysqlnd php8.3-pdo php8.3-gd php8.3-mbstring php8.3-xml php8.3-intl php8.3-zip php8.3-bcmath php8.3-opcache php8.3-sodium
~~~

- PHP의 버전이 8.3.X인지 확인합니다.

~~~
php -v
~~~

- 아래 명령을 실행하십시오. php-fpm은 삭제할 때 자동 시작이 꺼지므로 다시 켭니다.

~~~
sudo systemctl enable php-fpm
sudo systemctl restart php-fpm
sudo systemctl restart httpd
~~~
