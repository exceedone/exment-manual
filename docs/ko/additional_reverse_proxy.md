# 리버스 프록시를 쓰는 경우의 설정
Exment 서버 앞에 리버스 프록시(Web 요청을 먼저 받아서 Web 서버로 넘기는 서버)를 두었을 때의 설정입니다.  
Exment 쪽 설정과 리버스 프록시 서버 쪽 설정, 2가지를 합니다.

> 이 절차는 v3.7.2부터 일부를 고쳤습니다.

## 시작하기 전에
클라우드 서비스의 로드 밸런서 등, Web 요청을 받는 서버(서비스. 이하 리버스 프록시 서버)와 Web 서버가 따로 있는 경우가 있습니다.  
특히 다음과 같이 설정하는 경우가 있습니다.  

- 인터넷에서 리버스 프록시 서버까지의 통신 : HTTPS 통신
- 리버스 프록시 서버에서 Web 서버까지의 통신 : HTTP 통신

![리버스 프록시](../img/quickstart/reverse_proxy1.png)


이런 구성으로 할 때 필요한 리버스 프록시 서버와 Exment의 추가 설정을 아래에 적습니다.  



<figure class="dg" data-dg="proxy_shape" role="group" aria-label="리버스 프록시가 있을 때의 통신과 설정하는 곳">
<div class="dg-row">
<div class="dg-node c-teal"><i class="dg-i i-globe"></i><div class="dg-t"><b>브라우저</b><small>사용자의 PC·스마트폰</small></div></div>
<div class="dg-arrow"><span>HTTPS</span></div>
<div class="dg-node c-blue main"><i class="dg-i i-shield"></i><div class="dg-t"><b>리버스 프록시 서버</b><small>로드 밸런서, nginx 등</small></div></div>
<div class="dg-arrow"><span>HTTP</span></div>
<div class="dg-node c-violet main"><i class="dg-i i-server"></i><div class="dg-t"><b>웹 서버</b><small>Exment</small></div></div>
</div>
<div class="dg-row">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-shield"></i>리버스 프록시 쪽의 설정</div>
<div class="dg-node c-blue"><i class="dg-i i-share"></i><div class="dg-t"><b>전달할 때 헤더 4개를 붙인다</b><small>X-Forwarded-Host: 연 호스트 이름</small><small>X-Forwarded-For: 사용자의 IP 주소</small><small>X-Forwarded-Proto: http 또는 https</small><small>X-Forwarded-Port: 포트</small></div></div>
</div>
<div class="dg-group c-violet"><div class="dg-title"><i class="dg-i i-gear"></i>Exment 쪽의 설정(.env)</div>
<div class="dg-node c-violet sm"><i class="dg-i i-link"></i><div class="dg-t"><b>APP_URL</b><small>https://로 시작하는, 사용자가 여는 URL. "admin"은 필요 없음</small></div></div>
<div class="dg-node c-violet sm"><i class="dg-i i-lock"></i><div class="dg-t"><b>ADMIN_HTTPS와 ADMIN_USE_APP_URL</b><small>둘 다 true로 한다</small></div></div>
<div class="dg-node c-violet sm"><i class="dg-i i-check"></i><div class="dg-t"><b>ADMIN_TRUST_PROXY_IPS</b><small>리버스 프록시 서버의 IP 주소</small></div></div>
</div>
</div>
<figcaption style="word-break:keep-all">웹 서버에 도착하는 통신은 HTTP이므로, "사용자는 https로 열고 있다"는 것을 양쪽 설정으로 Exment에 알립니다</figcaption>
</figure>

### 설정 절차 - Exment

- .env 파일을 고칩니다.

~~~
# (이미 있는 값에 덧붙임) 리버스 프록시 서버까지의 URL. "admin"은 필요 없음
APP_URL=https://XXXX.com 

# 인터넷⇔리버스 프록시 서버를 HTTPS, 리버스 프록시 서버⇔Web 서버의 통신을 HTTP로 하는 경우에 새로 추가한다
ADMIN_HTTPS=true

# 위의 "APP_URL" 값을 URL 생성에 사용한다
ADMIN_USE_APP_URL=true

# Proxy를 허용할 리버스 프록시 서버의 IP 주소. IP 주소가 여러 개일 수 있으면 쉼표로 구분
# ※IP가 정해져 있지 않은 경우나, 존 설정으로 리버스 프록시 서버 외에는 접속이 없는 경우 등은 "*"로 지정할 수도 있음
ADMIN_TRUST_PROXY_IPS=172.0.1.1,172.0.1.2
#ADMIN_TRUST_PROXY_IPS=*

# AWS ELB인 경우 아래 값을 추가한다
ADMIN_TRUST_PROXY_HEADERS=HEADER_X_FORWARDED_AWS_ELB
~~~

- Exment 폴더에서 `php artisan config:cache`를 실행합니다. 실행할 때까지 변경이 적용되지 않습니다. 자세한 내용은 [변경을 적용한다](/ko/config?id=변경을-적용한다)를 참조하십시오.

- [SAML 인증](/ko/login_saml)을 쓰고 있을 때는 "옵션 설정"에서 "프록시 사용"을 YES로 하십시오.
![리버스 프록시](../img/quickstart/reverse_proxy2.png)


### 설정 절차 - 리버스 프록시 서버

- 리버스 프록시 서버(로드 밸런서, Nginx 등)에서 Web 서버로 전달할 때 다음 헤더를 붙여야 합니다.  
헤더가 붙어 있는지 확인하십시오.  
※이것들은 리버스 프록시 서버까지의 접속 정보를 전하는 헤더입니다. Web 서버 쪽에서 읽어서 씁니다.  
    - X-Forwarded-Host : 리버스 프록시 서버의 호스트 이름
    - X-Forwarded-For : 클라이언트의 IP 주소
    - X-Forwarded-Proto : http 또는 https
    - X-Forwarded-Port : 리버스 프록시 서버까지의 포트

- 예: nginx의 경우

```
    location / {
        proxy_set_header X-Forwarded-Host localhost;
        proxy_set_header X-Forwarded-For XXXX;
        proxy_set_header X-Forwarded-Proto https;
        proxy_set_header X-Forwarded-Port 10443;
    }
```

- ※확인을 위해 요청의 값과 헤더의 값을 출력하고 싶을 때는 루트 폴더의 ".env"에 다음 줄을 더합니다. storage/logs/laravel.log에 나옵니다.

```
EXMENT_DEBUG_MODE_REQUEST=1
```

- 적은 뒤에는 `php artisan config:cache`를 실행합니다. 확인이 끝나면 이 줄을 삭제하고 `php artisan config:cache`를 다시 실행하십시오.


[←추가 설정 목록으로 돌아가기](/ko/quickstart_more)
