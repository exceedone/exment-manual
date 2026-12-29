# PHP 설정값 변경

PHP의 설정값을 바꾸는 절차입니다. 다음 5가지를 바꿀 수 있습니다.

| 설정 | 바꾸면 어떻게 되는가 |
| ---- | ---- |
| 파일 업로드 최대 크기 변경 | 화면에서 업로드할 수 있는 파일의 크기가 바뀝니다 |
| 메모리 양 변경 | Exment(PHP)가 쓰는 메모리의 양이 바뀝니다 |
| 타임아웃 시간 변경 | 시간이 걸리는 처리가 도중에 잘 멈추지 않게 됩니다 |
| 한 번에 POST할 수 있는 상한 수 | 항목이 많은 화면에서도 저장할 수 있게 됩니다 |
| 한 번에 저장할 수 있는 파일의 수 | 파일이 많은 폼에서도 모든 파일이 저장됩니다 |

바꾸는 방법은 아래의 "[설정 방법](/ko/additional_php_ini?id=설정-방법)"을 참조하십시오.


<figure class="dg" data-dg="phpini_which" role="group" aria-label="곤란한 점에서 바꿀 설정을 고르는 그림">
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-upload"></i><div class="dg-t"><b>큰 파일을 업로드할 수 없다</b><span class="dg-chips"><span>upload_max_filesize와 post_max_size</span></span><small>파일 1개의 상한과 전송 전체의 상한</small></div></div>
<div class="dg-node c-amber h"><i class="dg-i i-clock"></i><div class="dg-t"><b>가져오기나 백업이 도중에 멈춘다</b><span class="dg-chips"><span>max_execution_time</span></span><small>처리를 끊기까지의 시간</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-form"></i><div class="dg-t"><b>항목이 많은 화면에서 저장이 올바르게 되지 않는다</b><span class="dg-chips"><span>max_input_vars</span></span><small>한 번에 보낼 수 있는 항목의 수</small></div></div>
<div class="dg-node c-amber h"><i class="dg-i i-file"></i><div class="dg-t"><b>첨부한 많은 파일 중 일부가 저장되지 않는다</b><span class="dg-chips"><span>max_file_uploads</span></span><small>한 번에 저장할 수 있는 수. 초기값은 20</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-server"></i><div class="dg-t"><b>PHP가 쓰는 메모리를 늘리고 싶다</b><span class="dg-chips"><span>memory_limit</span></span><small>너무 크게 하면 서버의 동작에 영향을 줄 수 있다</small></div></div>
</div>
<figcaption style="word-break:keep-all">곤란한 점에 맞는 설정만 바꿉니다. 바꾼 뒤에는 서버를 다시 시작합니다</figcaption>
</figure>

#### 파일 업로드 최대 크기 변경
Exment에는 화면에서 파일을 업로드하는 기능이 있습니다.  
업로드할 수 있는 파일의 크기에는 서버마다 상한이 있습니다.  
(처음의 상한은 설치한 서버에 따라 다릅니다)  

#### 메모리 양 변경
Exment(PHP)가 쓰는 메모리의 양을 바꿉니다.  
메모리의 양이 클수록 처리가 빨라지거나, 한 번에 실행할 수 있는 내용이 달라집니다. 다만 너무 크면 서버의 동작에 영향을 줄 수 있습니다.

#### 타임아웃 시간 변경
PHP의 타임아웃 시간(처리를 중단할 때까지의 시간)을 바꿉니다.  
시간을 길게 하면 가져오기, 내보내기, 백업 등 시간이 걸리는 기능을 더 확실하게 실행할 수 있습니다.  
※시간이 걸리는 기능에는 타임아웃 시간을 늘리는 처리를 처음부터 Exment의 코드에도 넣어 두었습니다. 다만 환경에 따라서는 이 처리가 듣지 않을 수 있습니다. 타임아웃이 자주 일어날 때 이 설정을 하십시오.

#### 한 번에 POST할 수 있는 상한 수
한 번에 POST할 수 있는(화면에서 보낼 수 있는) 항목 수의 상한을 정합니다.  
데이터를 입력하는 화면에서 항목 수가 상한을 넘으면 올바르게 동작하지 않을 수 있습니다.  
※주로 다음 화면에서 상한이 모자라서 오류가 날 수 있습니다.  

- 워크플로 이용 설정에서 테이블 수와 워크플로 수가 많을 때
- 사용자 정의 폼 설정 화면에서 등록할 열 항목이 매우 많을 때
- 사용자 정의 데이터 입력 화면에서 항목이 매우 많을 때

#### 한 번에 저장할 수 있는 파일의 수
한 번 저장할 때 보낼 수 있는 파일의 수를 정합니다(`max_file_uploads`).
PHP의 초기값은 20입니다. 한 번 저장할 때 20개를 넘는 파일을 보내면 PHP가 21번째부터의 파일을 받지 않아서 저장되지 않습니다.
파일 열이 많은 폼이나, 파일이 있는 상세 행(자식 테이블)이 많은 폼에서 한 번에 많은 파일을 첨부할 때는 이 값을 크게 하십시오(예: 100).
※한 번 저장할 때 보내는 파일은 모두 합쳐서 "파일 업로드 최대 크기 변경"의 `post_max_size` 안에 들어가야 합니다.




## 설정 방법
설정 방법 1과 2 중 하나로 설정하십시오.


<figure class="dg" data-dg="phpini_way" role="group" aria-label="설정 방법의 선택">
<div class="dg-row">
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-file"></i>설정 방법 1: php.ini</div>
<div class="dg-node c-green main"><i class="dg-i i-server"></i><div class="dg-t"><b>PHP의 설정 파일을 바꾼다</b><small>PHP-FPM 등의 서버에서는 이쪽을 사용한다</small></div></div>
</div>
<div class="dg-group c-gray"><div class="dg-title"><i class="dg-i i-file"></i>설정 방법 2: public/.htaccess</div>
<div class="dg-node c-gray"><i class="dg-i i-server"></i><div class="dg-t"><b>Apache가 PHP를 모듈로 실행할 때만</b><small>mod_php의 경우</small></div></div>
<div class="dg-node c-red"><i class="dg-i i-warn"></i><div class="dg-t"><b>PHP-FPM 등에서 쓰면 500 오류가 날 수 있다</b><span class="dg-chips"><span>나쁜 예</span></span><small>추가한 줄을 지우면 원래대로 돌아간다</small></div></div>
</div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue h main"><i class="dg-i i-update"></i><div class="dg-t"><b>서버를 다시 시작한다</b><small>어느 방법이든 마지막에 한다</small></div></div>
</div>
<figcaption style="word-break:keep-all">둘 중 한 가지 방법으로 설정합니다</figcaption>
</figure>

### 설정 방법 1 php.ini 수정

1. PHP를 설치한 폴더에 있는 "php.ini" 파일을 엽니다. ※php.ini 파일의 위치는 환경에 따라 다릅니다.

2. php.ini 파일의 다음 값을 고칩니다. ※이미 숫자가 들어 있는 경우가 많으므로 숫자를 바꿔 쓰십시오.

~~~
; 파일 업로드 최대 크기 변경
;POST 데이터에 허용되는 최대 크기
post_max_size=20M
;파일 1개의 업로드에 허용되는 최대 크기
upload_max_filesize=20M


; 메모리 양 변경
; 512M로 바꾸는 경우
memory_limit=512M


; 타임아웃 시간 변경
;240초로 바꾸는 경우
max_execution_time=240


; 한 번에 저장할 수 있는 파일의 수 변경
;100개로 바꾸는 경우
max_file_uploads=100


; 한 번에 POST할 수 있는 상한 수 변경
;10000건으로 바꾸는 경우
max_input_vars=10000
~~~

`memory_limit=-1`, `max_execution_time=0`으로 하면 무제한이 되지만, 처리 하나가 서버 전체를 멈추게 할 수 있으므로 권장하지 않습니다.

3. 서버를 다시 시작합니다.


### 설정 방법 2 .htaccess 파일 수정
이 방법은 Apache가 PHP를 모듈(mod_php)로 실행할 때만 사용할 수 있습니다. PHP-FPM 등으로 실행하는 서버에서는 500 오류가 날 수 있으므로 설정 방법 1을 사용하십시오. 500 오류가 나면 추가한 줄을 지우면 원래대로 돌아갑니다.

1. Exment를 설치한 폴더의 "public/.htaccess" 파일을 엽니다.

2. 다음 값을 추가합니다.

~~~
### 파일 업로드 최대 크기 변경
#POST 데이터에 허용되는 최대 크기
php_value post_max_size 20M
#파일 1개의 업로드에 허용되는 최대 크기
php_value upload_max_filesize 20M


### 메모리 양 변경
# 512M로 바꾸는 경우
php_value memory_limit 512M


### 타임아웃 시간 변경
#240초로 바꾸는 경우
php_value max_execution_time 240


### 한 번에 저장할 수 있는 파일의 수 변경
#100개로 바꾸는 경우
php_value max_file_uploads 100


### 한 번에 POST할 수 있는 상한 수 변경
#10000건으로 바꾸는 경우
php_value max_input_vars 10000
~~~

3. 서버를 다시 시작합니다.

## 운영 환경에서 권장하는 설정

운영 서버의 php.ini에서는 다음 값으로 설정하세요(PHP에 포함된 운영용 php.ini인 php.ini-production에는 처음부터 이 값이 설정되어 있습니다).

~~~
zend.exception_ignore_args = On
~~~

오류 로그(스택 트레이스)에 함수에 전달한 값(비밀번호 등)이 기록되지 않습니다.

[←추가 설정 목록으로 돌아가기](/ko/quickstart_more)
