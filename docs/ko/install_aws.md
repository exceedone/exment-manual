# (고급 사용자용, 베타 버전) AWS로 환경 구축 - 이중화 구성
AWS의 Amazon Linux 2023에 Exment를 설치하는 절차입니다.  
Web 서버의 설치부터 시작해서, 아무것도 없는 상태에서 만듭니다.  
이 절차는 **Web 서버를 이중화한(여러 대로 한) 구성**입니다.  
※단순한 1대 구성은 [AWS로 환경 구축 - 단일 구성](/ko/install_aws_single)을 참조하십시오.

큰 흐름은 다음과 같습니다.

1. 네트워크를 만든다(VPC·서브넷·인터넷 게이트웨이·라우팅 테이블·보안 그룹)
2. 저장 위치를 만든다(AWS S3·MySQL·Redis)
3. EC2를 만들고 Web 서버 A에 Exment를 설치한다
4. Web 서버 A의 AMI로 Web 서버 B를 만든다
5. 로드 밸런서(Amazon Elastic Load Balancing)를 만든다
6. Web 서버 A와 B 모두에 로드 밸런서를 쓰기 위한 설정을 한다

<figure class="dg" data-dg="aws_shape" role="group" aria-label="AWS에서 이중화했을 때의 완성 모습">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>브라우저</b><small>사용자의 PC·스마트폰</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-gray h"><i class="dg-i i-share"></i><div class="dg-t"><b>로드 밸런서</b><small>접속을 2대로 나눔</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>웹 서버 A</b><small>Exment</small></div></div>
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>웹 서버 B</b><small>A를 복사해 만듦. Exment도 같음</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>데이터베이스</b><small>Amazon RDS</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-file"></i><div class="dg-t"><b>파일</b><small>Amazon S3</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-clock"></i><div class="dg-t"><b>로그인 상태</b><small>Amazon ElastiCache(Redis)</small></div></div>
</div>
<div class="dg-foot box">작업할 때는 배스천 서버를 거쳐 웹 서버에 들어갑니다.</div>
<figcaption>두 웹 서버는 같은 데이터베이스·파일·로그인 상태를 씁니다. 1대가 멈춰도 다른 1대로 계속 쓰기 위한 구성입니다</figcaption>
</figure>

<figure class="dg" data-dg="aws_order" role="group" aria-label="AWS에서 이중화 구성을 만드는 순서와 .env를 편집하는 곳">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-share"></i><div class="dg-t"><b>네트워크를 만든다</b><small>VPC·서브넷·라우팅 테이블·보안 그룹</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">2</i><i class="dg-i i-data"></i><div class="dg-t"><b>저장할 곳을 만든다</b><small>파일: Amazon S3</small><small>데이터베이스: Amazon RDS</small><small>로그인 상태: ElastiCache(Redis)</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h main"><i class="dg-n corner">3</i><i class="dg-i i-server"></i><div class="dg-t"><b>웹 서버 A를 만든다</b><small>.env에 S3와 Redis의 값을 쓴다</small><small>브라우저에서 Exment를 설치한다</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">4</i><i class="dg-i i-box"></i><div class="dg-t"><b>A를 복사해 B를 만든다</b><small>A의 AMI(이미지)로 만든다</small><small>.env도 A와 같음</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-gray h"><i class="dg-n corner">5</i><i class="dg-i i-share"></i><div class="dg-t"><b>로드 밸런서를 만든다</b><small>A와 B를 모두 등록한다</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h main"><i class="dg-n corner">6</i><i class="dg-i i-gear"></i><div class="dg-t"><b>.env에 로드 밸런서용 값을 추가한다</b><small>A와 B 모두 같은 값으로 한다</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">.env를 편집하는 것은 3과 6입니다. 3은 A에서만, 6은 A와 B 모두에서 합니다</figcaption>
</figure>

## 환경
이 페이지의 절차는 다음 구성으로 만들었습니다.
- VPC
- 서브넷
    - 퍼블릭 A
    - 퍼블릭 B
- 라우팅 테이블
- 인터넷 게이트웨이
- 보안 그룹
- Amazon S3
- Amazon RDS
    - MySQL 8.4.x
- Amazon ElastiCache
    - Redis OSS 7.1
- Amazon Linux 2023-A
    - 최신 Amazon Linux 2023 AMI
    - Apache 2.4.x
    - PHP 8.3.x(php-fpm)
- Amazon Linux 2023-B
    - 최신 Amazon Linux 2023 AMI
    - Apache 2.4.x
    - PHP 8.3.x(php-fpm)
- Amazon Linux 2023-배스천(경유 서버)
    - 최신 Amazon Linux 2023 AMI
- Amazon Elastic Load Balancing
    - Application Load Balancer


## 주의점

- 사용하는 환경이나 버전에 따라서는 이 절차대로 설정할 수 없는 경우가 있습니다. 양해해 주십시오.

- 이 페이지에는 Exment를 Linux에서 움직이기 위한 절차만 적었습니다.  
AWS·SSH·데이터베이스 만들기·Linux 명령 등 일반적인 IT 지식은 적지 않았습니다. 양해해 주십시오.

- **이 절차는 관리자 계정으로 실행하는 것을 전제로 합니다. 관리자 계정이 아닌 사용자가 실행할 때는 명령 앞에 "sudo"를 붙이십시오**.

- 설치에서 오류가 났을 때는 [문제 해결](/ko/troubleshooting)을 참조하십시오.

- 이 절차는 [AWS 자습서](https://docs.aws.amazon.com/linux/al2023/ug/ec2-lamp-amazon-linux-2023.html)를 바탕으로 만들었습니다.

## 절차

### VPC
VPC를 다음 설정으로 만듭니다.

- 이름 : 임의 (예 : exment-vpc)
- IPv4 CIDR 블록 : XXX.XXX.0.0/16 (예 : 172.31.0.0/16)
- IPv6 CIDR 블록 : 없음
- 테넌시 : 기본값
- DNS 확인, DNS 호스트 이름이 비활성화되어 있는 경우 각각 "활성화"로 변경

### 서브넷
서브넷을 다음 설정으로 만듭니다.

#### 퍼블릭 서브넷 A
- 이름 : 임의 (예 : exment-subnet-public1)
- VPC : 위에서 만든 VPC
- 가용 영역 : ap-northeast-1a
- IPv4 CIDR 블록 : XXX.XXX.1.0/24 (예 : 172.31.1.0/24)

#### 퍼블릭 서브넷 B
- 이름 : 임의 (예 : exment-subnet-public2)
- VPC : 위에서 만든 VPC
- 가용 영역 : ap-northeast-1c
- IPv4 CIDR 블록 : XXX.XXX.2.0/24 (예 : 172.31.2.0/24)


### 인터넷 게이트웨이
- 이름 : 임의 (예 : exment-igw)
- 만든 뒤, 앞에서 만든 VPC에 연결(attach)

### 라우팅 테이블
- 앞에서 만든 VPC에 라우팅 테이블이 자동으로 만들어져 있습니다.  
Name은 편집할 수 있습니다. (예 : exment-rt)

- 그 라우팅 테이블을 고르고, 페이지 아래 탭의 "라우팅"에서 다음 내용을 추가합니다.
    - 대상(목적지) : 0.0.0.0/0
    - 대상(타깃) : Internet Gateway(위에서 만든 인터넷 게이트웨이)

- 페이지 아래 탭의 "서브넷 연결"에서 퍼블릭 서브넷 A, 퍼블릭 서브넷 B를 추가합니다.


### 보안 그룹
보안 그룹을 다음 설정으로 만듭니다.

#### 보안 그룹-SSH
- 이름 : 임의 (예 : exment-sg-ssh)
- 설명 : 임의 (예 : exment-sg-ssh)
- VPC : 위에서 만든 VPC

■만든 뒤, 인바운드 규칙 추가
- 유형 : SSH
- 포트 : 22
- 소스 : SSH 접속을 하는 IP 주소
- VPC : 위에서 만든 VPC

#### 보안 그룹-SSH 프라이빗
- 이름 : 임의 (예 : exment-sg-ssh-private)
- 설명 : 임의 (예 : exment-sg-ssh-private)
- VPC : 위에서 만든 VPC

■만든 뒤, 인바운드 규칙 추가
- 유형 : SSH
- 포트 : 22
- 소스 :  ("보안 그룹-SSH"의 그룹 ID)
- VPC : 위에서 만든 VPC

#### 보안 그룹-Web
- 이름 : 임의 (예 : exment-sg-web)
- 설명 : 임의 (예 : exment-sg-web)

■만든 뒤, 인바운드 규칙 추가
- 유형 : HTTP
- 포트 : 80
- 소스 : 0.0.0.0/0, ::/0

로드 밸런서의 리스너를 HTTPS로 할 때는 다음 규칙도 추가합니다.
- 유형 : HTTPS
- 포트 : 443
- 소스 : 0.0.0.0/0, ::/0

#### 보안 그룹-MySQL
- 이름 : 임의 (예 : exment-sg-mysql)
- 설명 : 임의 (예 : exment-sg-mysql)

■만든 뒤, 인바운드 규칙 추가
- 유형 : MYSQL/Aurora
- 포트 : 3306
- 소스 : ("보안 그룹-Web"의 그룹 ID)

#### 보안 그룹-Redis
- 이름 : 임의 (예 : exment-sg-redis)
- 설명 : 임의 (예 : exment-sg-redis)

■만든 뒤, 인바운드 규칙 추가
- 유형 : 사용자 지정 TCP 규칙
- 포트 : 6379
- 소스 : ("보안 그룹-Web"의 그룹 ID)


### AWS S3
- AWS S3의 버킷과 IAM을 만듭니다.  
※참고: [아주 간단! Laravel에서 S3를 쓰는 절차](https://qiita.com/tiwu_official/items/ecb115a92ebfebf6a92f)(일본어)  
위 URL의 "S3용 IAM 만들기" "Bucket 만들기"를 하십시오.  
※버킷은 "첨부 파일용" "백업 파일용" "플러그인용" "템플릿용"의 4종류를 만드십시오.


### MySQL
> 여기서는 Amazon RDS로 MySQL을 만들 때의 설정을 적었습니다. 인스턴스를 따로 만들어 MySQL을 설치하고, 각 Web 서버에서 접속하는 방법으로도 만들 수 있습니다.  
MySQL을 서버에 설치하는 방법은 [MySQL 설치 절차](/ko/install_mysql)를 참조하십시오.

- 엔진 : MySQL
- 버전 : 8.4.x
- 인스턴스 식별자 : 임의 (예 : exment-db)
- DB 인스턴스 클래스 : 임의 (예 : db.t4g.micro)
- 사용자 이름, 비밀번호 : 각자 설정
- Virtual Private Cloud : 앞에서 만든 VPC
- 추가 연결 설정
    - VPC 보안 그룹 : 보안 그룹-MySQL
    - 가용 영역 : 지정 없음


### Redis
> 여기서는 ElastiCache로 Redis를 만들 때의 설정을 적었습니다. 인스턴스를 따로 만들어 Redis를 설치하고, 각 Web 서버에서 접속하는 방법으로도 만들 수 있습니다.  
※Redis를 서버에 설치하는 방법은 [세션·캐시의 드라이버 변경](/ko/additional_session_cache_driver) 페이지로 옮겼습니다.

- 클러스터 엔진 : Redis OSS
- 이름 : 임의 (예 : exment-redis)
- 엔진 버전 호환성 : 7.1
- 포트 : 6379
- 노드 유형 : 임의 (예 : cache.t4g.micro)
- 서브넷 그룹 : 새로 만들기
    - 이름 : 임의 (예 : exment-redis-subnet)
    - VPC : 앞에서 만든 VPC
    - 서브넷 : 모든 정보를 입력
- 보안 그룹 : 보안 그룹-Redis


### EC2
EC2 인스턴스를 2종류 만듭니다. (배스천 서버와 Web 서버 1대. 2번째 Web 서버는 나중에 복제합니다)  
배스천 서버(경유 서버)는 Web 서버에 SSH로 접속할 때 먼저 접속하는 서버입니다.

#### 배스천 서버
- AMI : Amazon Linux 2023 AMI(64비트(x86), 최신)
- 인스턴스 크기 : 임의 (예 : t3.nano)
- 인스턴스 수 : 1
- 네트워크 : 앞에서 만든 VPC
- 서브넷 : 임의
- 퍼블릭 IP 자동 할당 : 활성화
- 태그 : 키-Name, 값-임의 (예 : exment-step)
- 보안 그룹 : 보안 그룹-SSH

#### Web 서버
- AMI : Amazon Linux 2023 AMI(64비트(x86), 최신)
- 인스턴스 크기 : 임의 (예 : t3.micro)
- 인스턴스 수 : 1
- 네트워크 : 앞에서 만든 VPC
- 서브넷 : 퍼블릭 서브넷 A
- 퍼블릭 IP 자동 할당 : 활성화
- 태그 : 키-Name, 값-임의 (예 : exment-web1)
- 보안 그룹 : 보안 그룹-SSH 프라이빗, 보안 그룹-Web


### Web 서버-A

#### Web 서버-A에 접속
- SSH로 **배스천 서버**에 접속합니다.

- EC2 인스턴스에 접속하는 데 필요한 key(여기서는 "exment_key.pem"이라고 합니다)를 배스천 서버로 보냅니다.

- 다음 명령을 실행해서 SSH 키의 권한을 바꿉니다.

~~~
chmod 700 exment_key.pem
~~~

- 다음 명령을 실행해서 Web 서버 A에 SSH로 접속합니다.

~~~
ssh -i ~/exment_key.pem ec2-user@(Web 서버 A의 프라이빗 IP 주소)
~~~

#### Web 서버 설정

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

- Redis와 AWS S3에 접속하기 위해 다음 명령을 실행합니다.

~~~
cd /var/www/exment
composer require league/flysystem-aws-s3-v3 ~3.0
composer require predis/predis
~~~

- .env 파일을 고칩니다.

~~~

# 이미 있는 설정값의 변경
CACHE_STORE=redis #캐시의 저장 위치. 사이트의 config/cache.php가 읽는 이름만 사용되므로 둘 다 씁니다
CACHE_DRIVER=redis
SESSION_DRIVER=redis #세션의 저장 위치를 바꾸는 경우. redis로 바꿔 씀
REDIS_CLIENT=predis #위에서 설치한 "predis"를 써서 Redis에 접속한다
REDIS_HOST=127.0.0.1 #redis의 호스트 이름
REDIS_PASSWORD=XXXXXX #redis의 비밀번호. 설정한 경우에만 적음
REDIS_PORT=6379 #redis의 포트 번호. 6379가 아닌 경우에만 적음


# 새로 설정값 추가
EXMENT_DRIVER_EXMENT=s3
EXMENT_DRIVER_BACKUP=s3
EXMENT_DRIVER_TEMPLATE=s3
EXMENT_DRIVER_PLUGIN=s3
AWS_ACCESS_KEY_ID=(S3 액세스 키)
AWS_SECRET_ACCESS_KEY=(S3 시크릿 액세스 키)
AWS_DEFAULT_REGION=(S3 리전. 예: ap-northeast-1)
AWS_BUCKET_EXMENT=(첨부 파일에 쓰는 AWS S3의 버킷)
AWS_BUCKET_BACKUP=(백업에 쓰는 AWS S3의 버킷)
AWS_BUCKET_TEMPLATE=(템플릿에 쓰는 AWS S3의 버킷)
AWS_BUCKET_PLUGIN=(플러그인에 쓰는 AWS S3의 버킷)
~~~

※로드 밸런서를 쓰기 위한 값은 여기에서 추가하지 않습니다. 로드 밸런서를 만든 뒤에 "[기타](/ko/install_aws?id=기타)"의 절차에서 추가합니다.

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
- Exment를 업데이트했을 때, PHP 파일을 업데이트했을 때, 설정값을 바꿨을 때는 다음 명령을 실행하십시오.

~~~
sudo systemctl restart php-fpm
~~~


#### Web 서버의 AMI 설정

Web 서버를 이중화할 때 등을 위해 Web 서버의 AMI(서버의 이미지)를 만듭니다.

- AWS Console의 EC2 메뉴에서 "작업"→"이미지"→"이미지 생성"을 클릭합니다.

- 이미지 이름 등(예 : exment-ami)을 입력하고 이미지를 만듭니다.

- 몇 분 지나면 왼쪽 메뉴의 "AMI"에 방금 만든 이미지가 생겨 있습니다.


#### AMI로 Web 서버 B 만들기
- 왼쪽 메뉴의 "AMI"에서 위에서 만든 이미지를 고르고 "시작" 버튼을 클릭합니다.

다음 설정으로 Web 서버를 만듭니다.
  - 인스턴스 크기 : 임의 (예 : t3.micro)
  - 인스턴스 수 : 1
  - 네트워크 : 앞에서 만든 VPC
  - 서브넷 : 퍼블릭 서브넷 B
  - 퍼블릭 IP 자동 할당 : 활성화
  - 태그 : 키-Name, 값-임의 (예 : exment-web2)
  - 보안 그룹 : 보안 그룹-SSH 프라이빗, 보안 그룹-Web


### Amazon Elastic Load Balancing
- 로드 밸런서의 종류 : Application Load Balancer
- 이름 : 임의 (예 : exment-alb)
- 리스너 : HTTP 또는 HTTPS
- VPC : 만든 VPC
- 가용 영역 : 모두 선택
- 보안 그룹 : 보안 그룹-Web
- 대상 그룹 : 임의 (예 : exment-alb-tg)
- 대상 그룹 인스턴스 : 만든 Web 서버 2종류를 고르고 "등록됨"에 추가

설정이 끝나면 로드 밸런서의 DNS를 통해 Web 서버에 접속할 수 있게 됩니다.


### 기타
로드 밸런서를 만들었으면 **Web 서버 A와 B 모두**에 로드 밸런서를 쓰기 위한 설정을 합니다.

- `.env` 파일에 [리버스 프록시를 쓰는 경우의 설정](/ko/additional_reverse_proxy)의 값을 추가합니다. 두 대 모두 같은 값으로 하십시오.  
로드 밸런서의 리스너를 HTTPS, Web 서버와의 통신을 HTTP로 하는 경우에는 `ADMIN_HTTPS=true`도 추가합니다.
- 설정 캐시를 다시 만듭니다. 실행할 때까지 `.env`의 변경은 반영되지 않습니다.

~~~
cd /var/www/exment
sudo -u apache php artisan config:cache
~~~

- php-fpm을 다시 시작합니다.

~~~
sudo systemctl restart php-fpm
~~~


## PHP 버전을 올릴 때의 대응
[AWS로 환경 구축 - 단일 구성의 "PHP 버전을 올릴 때의 대응"](/ko/install_aws_single)으로 옮겼습니다.
