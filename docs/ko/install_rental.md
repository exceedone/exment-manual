# 임대 서버(호스팅)에서 환경 구축
임대 서버에 Exment를 설치하는 절차입니다. 간단하게 환경을 만들어 운영하고 싶을 때의 선택지입니다.  
Xserver와 사쿠라 인터넷의 절차를 설명합니다.

> SSH 없이 파일 하나만 올려서 설치할 때는 [간편 설치(임대 서버)](/ko/install_rental_easy)를 보십시오.

| 사용하는 서버 | 볼 곳 |
|---|---|
| Xserver | [Xserver의 경우](/ko/install_rental?id=xserver의-경우) |
| 사쿠라 인터넷 | [사쿠라 인터넷의 경우](/ko/install_rental?id=사쿠라-인터넷의-경우) |

어느 쪽이든 큰 흐름은 같습니다.

1. Exment용 MySQL(데이터베이스)을 만든다
2. SSH로 서버에 접속하여 composer를 설치한다
3. 웹에 공개되지 않는 폴더에 Exment를 설치한다
4. Exment의 "public" 폴더만 웹에 공개한다
5. 브라우저에서 [초기 데이터 설치](/ko/quickstart_easy?id=초기-데이터-설치)를 한다
6. 작업 스케줄(cron)을 설정한다

<figure class="dg" data-dg="rental_shape" role="group" aria-label="임대 서버에 설치했을 때의 완성 모습">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>브라우저</b><small>사용자의 PC·스마트폰</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-blue"><div class="dg-title"><i class="dg-i i-server"></i>임대 서버</div>
<div class="dg-node c-green main"><i class="dg-i i-globe"></i><div class="dg-t"><b>공개하는 폴더</b><small>public_html 또는 www 안</small><small>보여 주는 것은 Exment의 public뿐</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-red"><i class="dg-i i-lock"></i><div class="dg-t"><b>공개하지 않는 폴더</b><small>Exment 본체·설정·첨부 파일</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>데이터베이스</b><small>서버 관리 화면에서 만듦</small></div></div>
</div>
</div>
<figcaption>인터넷에서 보이는 것은 public 폴더뿐입니다. 비밀번호가 든 설정은 공개하지 않는 폴더에 둡니다</figcaption>
</figure>

## 임대 서버에서 구축할 때의 주의점
- Exment에는 다음 환경이 필요합니다.
    1. PHP 8.2~8.4
    1. MySQL 8.0 이상(권장: 8.4)  
    또는 MariaDB 10.11 이상  
  <span class="red">특히 MySQL 버전은 임대 서버에 따라 조건을 충족하지 않는 경우가 있습니다.  
  사용하는 임대 서버가 조건을 충족하는지 먼저 확인하십시오.</span>

- 임대 서버에는 웹에 공개하는 폴더가 정해져 있습니다(/home/username/www 나 /public_html 등).  
<span class="red bold big">이 폴더 바로 아래에 Exment를 설치한 폴더를 그대로 넣지 마십시오. 데이터베이스 설정값이나 메일 비밀번호 등이 적힌 설정 파일 등이 외부에 공개되어 치명적인 정보 유출로 이어집니다.</span>  
이 페이지의 절차는 공개해야 할 폴더만 웹에 공개하도록 되어 있습니다. 이 절차대로 공개하십시오.

- 임대 서버에서는 SSH로 접속한 뒤 먼저 composer를 설치하고, 그다음에 Exment를 설치합니다.

- 임대 서버의 환경이나 서버 쪽 버전 등에 따라서는 이 페이지의 절차로 정상적으로 설정되지 않는 경우가 있습니다.

- 이 페이지에는 Exment를 임대 서버에서 동작시키기 위한 절차만 적혀 있습니다.  
SSH, 데이터베이스 생성, Linux 명령 등 일반적인 IT 지식은 다루지 않습니다. 양해 바랍니다.

## 임대 서버에 설치하는 절차

### Xserver의 경우
※ X10 플랜에서 동작을 확인했습니다.

**(1) MySQL을 만든다**

미리 Exment용 **빈** MySQL 데이터베이스를 만들어 둡니다. 서버 패널의 "MySQL設定"에서 데이터베이스와 사용자를 만들고, 사용자에게 데이터베이스 접근 권한을 줍니다.

다음 네 가지를 메모해 둡니다. 절차 (6)의 설치 화면에서 입력합니다.

| 메모할 것 | 예 |
|---|---|
| 호스트 이름 | "MySQL設定"에 표시된 이름 |
| 데이터베이스 이름 | 만든 데이터베이스의 이름 |
| 사용자 이름 | 만든 사용자의 이름 |
| 비밀번호 | 사용자를 만들 때 정한 것 |

**(2) 명령에서 쓰는 PHP를 관리 화면과 같은 버전으로 맞춘다**

Xserver에서는 관리 화면에서 설정하는 PHP와, SSH로 접속하여 명령을 실행할 때의 PHP 버전이 다른 경우가 있습니다.  
그래서 명령에서 쓰는 PHP 버전을 설정합니다.

1. Xserver 관리 화면에서 "PHP Ver.切替"(PHP 버전 전환)를 클릭합니다.  
그런 다음 대상 도메인을 선택합니다.  
![Xserver 설정](../img/install/install_xserver2.png)  
![Xserver 설정](../img/install/install_xserver3.png)  

2. "PHPバージョン切替"(PHP 버전 전환)에 현재 버전이 적혀 있으므로 메모합니다.  
![Xserver 설정](../img/install/install_xserver4.png)  

3. Xserver에 SSH로 접속합니다.

4. 다음 명령으로 Xserver에 들어 있는 PHP를 조사합니다.  
결과 중에서 메모한 버전의 PHP 경로를 복사합니다. 다음 예의 `8.3.x`는 실제로 표시된 번호로 바꾸어 읽으십시오.

~~~ bash
find /opt/php-*/bin -type f -name 'php'

## /opt/php-8.3.x/bin/php ←이번 예에서는 이것
~~~

5. 폴더를 만들고, PHP로 가는 심볼릭 링크(다른 곳에 있는 파일을 가리키는 지름길 같은 것)를 만듭니다.

~~~
mkdir -p $HOME/bin
ln -s /opt/php-8.3.x/bin/php $HOME/bin/php
~~~

6. .bashrc 파일에 한 줄을 추가하여 이 PHP를 경로에 넣습니다.

~~~ bash
## 파일 끝에 줄바꿈이 없을 때만 먼저 줄바꿈을 넣는다
[ -z "$(tail -c1 ~/.bashrc)" ] || echo >> ~/.bashrc

## 파일 끝에 한 줄을 추가한다
echo 'export PATH=$HOME/bin:$PATH' >> ~/.bashrc

## 수정 내용을 반영한다
source ~/.bashrc
~~~

7. PHP 버전을 확인합니다. 관리 화면에 적힌 버전으로 되어 있으면 완료입니다.

~~~ bash
php --version
~~~

**(3) composer를 설치한다**

~~~ bash
cd ~
curl -sS https://getcomposer.org/installer | php -- --install-dir=$HOME/bin/
## 이름 변경
mv $HOME/bin/composer.phar $HOME/bin/composer
## 확인
composer --version
# "Composer version 2.…"처럼 버전이 표시되면 완료입니다
~~~

**(4) Exment를 설치한다**

<span class="red bold big">절대로 "$HOME/(도메인 이름)/public_html" 폴더 바로 아래에는 설치하지 마십시오. 데이터베이스 설정값이나 메일 비밀번호 등이 적힌 설정 파일 등이 외부에 공개되어 치명적인 정보 유출로 이어집니다.</span>  
여기서는 "$HOME/(도메인 이름)/laravel" 폴더를 만들고 그 안에 Exment를 설치합니다.

~~~ bash
cd ~/(도메인 이름)
mkdir laravel
cd laravel
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip
~~~

**(5) public 폴더만 공개한다**

"$HOME/(도메인 이름)/public_html"을 방금 만든 "$HOME/(도메인 이름)/laravel/exment/public" 폴더로 가는 심볼릭 링크로 만듭니다.  
이렇게 하면 Laravel 본체와 설정값은 웹에 공개되는 폴더 밖에 둔 채로, laravel의 public 폴더만 public_html에 있게 됩니다.

<span class="red bold">이미 홈페이지 등을 공개하고 있는 도메인에서는 지금의 페이지가 표시되지 않게 됩니다.</span> 먼저 "public_html"의 내용을 확인하고 필요한 파일을 저장하십시오. 다음 명령은 지금의 "public_html"을 지우지 않고 "public_html_old"라는 이름으로 남깁니다.

~~~ bash
## 지금의 public_html을 다른 이름으로 남기기
mv $HOME/(도메인 이름)/public_html $HOME/(도메인 이름)/public_html_old
ln -s $HOME/(도메인 이름)/laravel/exment/public $HOME/(도메인 이름)/public_html
~~~

원래 페이지로 되돌리려면 다음 명령을 실행합니다. 첫 줄에서 지워지는 것은 링크뿐이며 Exment 파일은 남습니다.

~~~ bash
unlink $HOME/(도메인 이름)/public_html
mv $HOME/(도메인 이름)/public_html_old $HOME/(도메인 이름)/public_html
~~~

**(6) 설치를 진행한다**

이제 Exment를 열 준비가 되었습니다.  
브라우저로 사이트를 열고 [간편 설치의 "초기 데이터 설치"](/ko/quickstart_easy?id=초기-데이터-설치) 절차대로 진행하십시오.  
<span class="red bold">데이터베이스 종류는 "MariaDB"를 선택하십시오.</span> Xserver의 데이터베이스는 MariaDB입니다. "MySQL"을 선택하면 "사용 중인 데이터베이스는 MariaDB인데 MySQL을 선택했습니다…"라고 표시되며 멈춥니다.  
※ 처음 설치할 때는 사이트 URL 끝에 "/admin"을 붙여 엽니다. "/admin"으로 열리지 않으면 붙이지 않고 여십시오. 설치 후의 URL은 설치 화면의 "URL 앞에 붙는 값"으로 정해집니다(비어 있으면 "/admin" 없음).  


**(7) 작업 스케줄(cron)을 설정한다**

알림과 자동 백업은 cron을 설정하지 않으면 동작하지 않습니다. 설치한 뒤 반드시 설정하십시오.

Xserver에서는 웹(관리 화면의 "PHP Ver.切替"에서 선택한 PHP)과, SSH나 cron에서 `php`라고 입력했을 때의 PHP가 <span class="red bold">다릅니다</span>.

- SSH에서 `php`라고 입력하면 `~/bin/php`(위에서 링크한 PHP)가 동작합니다. 링크하지 않았을 때는 서버의 표준 PHP(오래된 버전일 수 있습니다)가 동작합니다.
- cron은 `~/.bashrc`를 읽지 않습니다. `php`만 쓰면 서버의 표준 PHP(8.0 등)가 동작하여 Exment는 동작하지 않습니다.

그러므로 artisan 명령과 cron은 **관리 화면과 같은 버전의 PHP를 전체 경로로** 실행하십시오.

- 예(PHP 8.3일 때): `/usr/bin/php8.3`, 또는 위의 `find`로 찾은 `/opt/php-8.3.x/bin/php`
- 관리 화면에서 PHP 버전을 바꾸면 `~/bin/php` 링크와 cron의 경로도 같은 버전으로 바꿉니다.

[작업 스케줄](/ko/additional_task_schedule)은 Xserver 관리 화면의 "Cron設定"(Cron 설정)에서 다음과 같이 설정합니다(`(서버 ID)`와 `(도메인 이름)`은 자신의 것으로 바꿉니다).

~~~
* * * * * cd /home/(서버 ID)/(도메인 이름)/laravel/exment && nice -n 15 /usr/bin/php8.3 artisan schedule:run >> /dev/null 2>&1
~~~

큐([알림 처리의 지연 실행](/ko/additional_queue))는 임대 서버에서는 항상 동작하는 워커를 둘 수 없습니다. `.env`의 `QUEUE_CONNECTION`은 `sync`(설치했을 때의 값) 그대로 두십시오. `database`로 할 때는 cron으로 매분, 쌓인 작업을 처리합니다.

~~~
* * * * * cd /home/(서버 ID)/(도메인 이름)/laravel/exment && nice -n 15 /usr/bin/php8.3 artisan queue:work --stop-when-empty --max-time=50 >> /dev/null 2>&1
~~~


#### PHP 버전을 올릴 때의 대응
PHP 버전을 바꿀 때는 다음 절차로 진행하십시오.

- 버전을 올리는 작업 중에는 Exment에 접속할 수 없습니다.
- 아래 예는 PHP 8.2에서 PHP 8.3으로 변경하는 경우입니다.
- 환경, 도입한 시기, 버전, 설치 방법에 따라 절차가 다른 경우가 있습니다.

1. Xserver 관리 화면에서 "PHP Ver.切替"(PHP 버전 전환)를 클릭합니다.  
그런 다음 대상 도메인을 선택합니다.

2. "PHPバージョン切替"(PHP 버전 전환)에서 새 버전으로 바꾸고 "変更"(변경)을 클릭합니다.  
![Xserver 설정](../img/install/install_xserver6.png)  

3. Xserver에 SSH로 접속합니다.

4. 다음 명령으로 현재 PHP 버전을 확인합니다.  
(이 시점에서는 오래된 버전이 표시됩니다.)

~~~ 
php --version
~~~

5. "PHPバージョン切替"(PHP 버전 전환)에서 선택한 버전의 경로를 조사합니다.

~~~ bash
find /opt/php-*/bin -type f -name 'php'

## /opt/php-8.3.x/bin/php  ←이번 예에서는 이것
~~~

6. PHP로 가는 심볼릭 링크를 조사한 경로로 바꿉니다.

~~~
ln -sfn /opt/php-8.3.x/bin/php $HOME/bin/php
~~~

7. PHP 버전을 확인합니다. 새 버전으로 되어 있으면 완료입니다. cron에 적은 PHP 경로도 새 버전으로 바꾸십시오.

~~~ 
php --version
~~~

### 사쿠라 인터넷의 경우
※ 스탠더드 플랜에서 동작을 확인했습니다.  
※ 사쿠라 인터넷에서는 "composer" 실행이 도중에 끝나 버리는 경우가 있습니다.  
그래서 "nice -n 20 composer"처럼 "nice -n 20"을 붙여서 실행합니다.  
※ Exment 7.3까지는 Exment 폴더에서 `composer update`·`composer install`·`composer require`를 실행할 때 `--ignore-platform-req=ext-sodium`도 붙입니다(예: `nice -n 20 composer update --ignore-platform-req=ext-sodium`). 사쿠라 렌탈 서버의 PHP에는 sodium 확장 기능이 없기 때문입니다.  

**(1) MySQL을 만든다**

미리 Exment용 **빈** MySQL 데이터베이스를 만들어 둡니다. 컨트롤 패널의 데이터베이스에서 새로 추가합니다(문자 코드 utf8mb4).

다음 네 가지를 메모해 둡니다. 절차 (7)의 설치 화면에서 입력합니다.

| 메모할 것 | 예 |
|---|---|
| 호스트 이름 | 목록에 표시된 `mysqlNNN.db.sakura.ne.jp` |
| 데이터베이스 이름 | 만든 데이터베이스의 이름 |
| 사용자 이름 | 계정 이름 |
| 비밀번호 | 데이터베이스를 만들 때 정한 것 |

**(2) 공개할 폴더를 바꾼다**

1. 사쿠라 인터넷 관리 메뉴의 "ドメイン/SSL設定"(도메인/SSL 설정)에서 바꿀 도메인을 선택합니다.  
![사쿠라 인터넷 설정](../img/install/install_rental1.png)  

2. "マルチドメインの対象のフォルダ"(멀티 도메인의 대상 폴더)에서 지정 폴더를 바꿉니다. 여기서는 "/exment"로 합니다.  
![사쿠라 인터넷 설정](../img/install/install_rental2.png)  

**(3) SSH로 접속하여 셸과 경로를 설정한다**

1. 사용하는 ID와 비밀번호로 SSH 접속을 합니다.

2. 셸을 바꿉니다.

~~~
which bash
#  /usr/local/bin/bash

chsh -s /usr/local/bin/bash
# Password:  ## 비밀번호를 입력한다
# chsh: user information updated
~~~

3. .bash_profile에 한 줄을 추가합니다.

~~~ bash
## .bash_profile이 없을 때만 먼저 만든다(.profile도 계속 읽히도록)
[ -f ~/.bash_profile ] || echo '[ -f ~/.profile ] && . ~/.profile' > ~/.bash_profile

## 파일 끝에 줄바꿈이 없을 때만 먼저 줄바꿈을 넣는다
[ -z "$(tail -c1 ~/.bash_profile)" ] || echo >> ~/.bash_profile

## 파일 끝에 한 줄을 추가한다
echo 'export PATH=$PATH:$HOME/bin:$HOME/usr/local/bin' >> ~/.bash_profile
~~~

4. 한 번 SSH를 끊고 다시 SSH로 접속합니다.

**(4) composer를 설치한다**

~~~ bash
cd ~
mkdir -p usr/local/bin/
curl -sS https://getcomposer.org/installer | php -- --install-dir=usr/local/bin/
## 이름 변경
mv usr/local/bin/composer.phar usr/local/bin/composer
## 확인
nice -n 20 composer --version
# "Composer version 2.…"처럼 버전이 표시되면 완료입니다
~~~

**(5) Exment를 설치한다**

<span class="red bold big">절대로 "$HOME/www/" 폴더 바로 아래에는 설치하지 마십시오. 데이터베이스 설정값이나 메일 비밀번호 등이 적힌 설정 파일 등이 외부에 공개되어 치명적인 정보 유출로 이어집니다.</span>  
여기서는 "$HOME/laravel" 폴더를 만들고 그 안에 Exment를 설치합니다.

~~~ bash
cd ~
mkdir laravel
cd laravel
wget https://exment.net/downloads/en/exment.zip
unzip exment.zip
rm exment.zip
~~~

**(6) public 폴더만 공개한다**

"$HOME/www/exment"를 방금 만든 "$HOME/laravel/exment/public" 폴더로 가는 심볼릭 링크로 만듭니다.  
이렇게 하면 Laravel 본체와 설정값은 웹에 공개되는 폴더 밖에 둔 채로, laravel의 public 폴더만 www 폴더 안에 있게 됩니다.

~~~
ln -s $HOME/laravel/exment/public $HOME/www/exment
~~~

**(7) 설치를 진행한다**

이제 Exment를 열 준비가 되었습니다.  
브라우저로 사이트를 열고 [간편 설치의 "초기 데이터 설치"](/ko/quickstart_easy?id=초기-데이터-설치) 절차대로 진행하십시오.  
※ 처음 설치할 때는 사이트 URL 끝에 "/admin"을 붙여 엽니다. "/admin"으로 열리지 않으면 붙이지 않고 여십시오. 설치 후의 URL은 설치 화면의 "URL 앞에 붙는 값"으로 정해집니다(비어 있으면 "/admin" 없음).  



**(8) 작업 스케줄(cron)을 설정한다**

알림과 자동 백업은 cron을 설정하지 않으면 동작하지 않습니다. [작업 스케줄](/ko/additional_task_schedule)의 "사쿠라 인터넷" 예를 보고 설정하십시오.  
사쿠라 인터넷에서는 SSH에서 `crontab` 명령을 사용할 수 없습니다. 제어판의 "スクリプト"(스크립트) → "CRON設定"(CRON 설정)에서 등록합니다.

#### PHP 버전을 올릴 때의 대응
PHP 버전을 바꿀 때는 다음 절차로 진행하십시오.

- 버전을 올리는 작업 중에는 Exment에 접속할 수 없습니다.
- 환경, 도입한 시기, 버전, 설치 방법에 따라 절차가 다른 경우가 있습니다.

1. 사쿠라 인터넷 관리 화면에서 "スクリプト設定"(스크립트 설정) → "言語のバージョン設定"(언어 버전 설정)을 클릭합니다.  
![사쿠라 인터넷 설정](../img/install/install_sakura1.png)  

2. "PHPのバージョン"(PHP 버전)에서 새 버전으로 바꾸고 "保存"(저장)을 클릭합니다.  
![사쿠라 인터넷 설정](../img/install/install_sakura2.png)  

3. 사쿠라 인터넷에 SSH로 접속합니다.

4. PHP 버전을 확인합니다. 새 버전으로 되어 있으면 성공입니다.

~~~ bash
php --version
~~~
