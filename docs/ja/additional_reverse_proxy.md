# リバースプロキシを採用している場合の設定
Exment のサーバーの前段にリバースプロキシ（Web のリクエストを先に受け付けて、Web サーバーへ転送するサーバー）を配置している場合の設定です。  
Exment 側とリバースプロキシサーバー側の、2 つの設定を行います。

> 本手順は、v3.7.2より、一部見直しを行いました。

## はじめに
クラウドサービスのロードバランサーなど、Web リクエストを受け付けるサーバー(サービス。以下、リバースプロキシサーバー)と、Web サーバーが別になっている場合があります。  
特に、次のような構成にすることがあります。  

- インターネットからリバースプロキシサーバーへの通信 : HTTPS通信
- リバースプロキシサーバーからWebサーバーへの通信 : HTTP通信

![リバースプロキシ](img/quickstart/reverse_proxy1.png)


このような構成で必要となる、リバースプロキシサーバーと Exment の追加設定を以下に説明します。  



<figure class="dg" data-dg="proxy_shape" role="group" aria-label="リバースプロキシがあるときの、通信と設定する場所">
<div class="dg-row">
<div class="dg-node c-teal"><i class="dg-i i-globe"></i><div class="dg-t"><b>ブラウザー</b><small>利用者の PC・スマホ</small></div></div>
<div class="dg-arrow"><span>HTTPS</span></div>
<div class="dg-node c-blue main"><i class="dg-i i-shield"></i><div class="dg-t"><b>リバースプロキシ<wbr>サーバー</b><small>ロードバランサー、nginx など</small></div></div>
<div class="dg-arrow"><span>HTTP</span></div>
<div class="dg-node c-violet main"><i class="dg-i i-server"></i><div class="dg-t"><b>Web サーバー</b><small>Exment</small></div></div>
</div>
<div class="dg-row">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-shield"></i>リバースプロキシ側の設定</div>
<div class="dg-node c-blue"><i class="dg-i i-share"></i><div class="dg-t"><b>転送するときに、4&nbsp;つのヘッダーを付ける</b><small>X-Forwarded-Host：開いたホスト名</small><small>X-Forwarded-For：利用者の IP アドレス</small><small>X-Forwarded-Proto：http か https</small><small>X-Forwarded-Port：ポート</small></div></div>
</div>
<div class="dg-group c-violet"><div class="dg-title"><i class="dg-i i-gear"></i>Exment 側の設定（.env）</div>
<div class="dg-node c-violet sm"><i class="dg-i i-link"></i><div class="dg-t"><b>APP_URL</b><small>https:// で始まる、利用者が開く URL。「admin」は不要</small></div></div>
<div class="dg-node c-violet sm"><i class="dg-i i-lock"></i><div class="dg-t"><b>ADMIN_HTTPS と ADMIN_USE_APP_URL</b><small>どちらも true にする</small></div></div>
<div class="dg-node c-violet sm"><i class="dg-i i-check"></i><div class="dg-t"><b>ADMIN_TRUST_PROXY_IPS</b><small>リバースプロキシサーバーの IP アドレス</small></div></div>
</div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">Web サーバーに届く通信は HTTP なので、<wbr>「利用者は https で開いている」ことを、<wbr>両方の設定で Exment に伝えます</figcaption>
</figure>

### 設定手順 - Exment

- .env ファイルを修正します。

~~~
# （すでにある値の追記）リバースプロキシサーバーまでのURL。"admin"は不要
APP_URL=https://XXXX.com 

# インターネット⇔リバースプロキシサーバーをHTTPS、リバースプロキシサーバー⇔Webサーバーの通信をHTTPにする場合、新規追加する
ADMIN_HTTPS=true

# 上記の"APP_URL"の値をURL生成に使用する
ADMIN_USE_APP_URL=true

# Proxyを許可するリバースプロキシサーバーのIPアドレス。複数のIPアドレスが想定される場合、カンマ区切り
# ※IPが不定の場合や、ゾーン設定によりリバースプロキシサーバー以外はアクセスがない場合などは、"*"で指定も可能
ADMIN_TRUST_PROXY_IPS=172.0.1.1,172.0.1.2
#ADMIN_TRUST_PROXY_IPS=*

# AWS ELBの場合、以下の値を追加する
ADMIN_TRUST_PROXY_HEADERS=HEADER_X_FORWARDED_AWS_ELB
~~~

- Exment のフォルダーで `php artisan config:cache` を実行します。実行するまで、書きかえは反映されません。くわしくは[書きかえを反映する](/ja/config?id=書きかえを反映する)をご覧ください。

- [SAML認証](/ja/login_saml)を使用している場合は、「オプション設定」の「Proxy使用」を YES にしてください。
![リバースプロキシ](img/quickstart/reverse_proxy2.png)


### 設定手順 - リバースプロキシサーバー

- リバースプロキシサーバー(ロードバランサー、Nginxなど)から Web サーバーへ転送する際に、次のヘッダーを付与する必要があります。  
ヘッダーが付与されているかをご確認ください。  
※これらは、リバースプロキシサーバーまでのアクセス情報を伝えるヘッダーで、Web サーバー側で読み取って使用します。  
    - X-Forwarded-Host : 利用者がブラウザーで開くホスト名
    - X-Forwarded-For : クライアントのIPアドレス
    - X-Forwarded-Proto : httpもしくはhttps
    - X-Forwarded-Port : リバースプロキシサーバーまでのポート

- 例：nginxの場合

```
    location / {
        proxy_set_header X-Forwarded-Host $host;
        proxy_set_header X-Forwarded-For $remote_addr;
        proxy_set_header X-Forwarded-Proto https;
        proxy_set_header X-Forwarded-Port 443;
    }
```
※ポートは、利用者がブラウザーで開くときのポートに合わせます。この例は、nginx がいちばん外側にあるときの書き方です。

- ※確認のためにリクエストの値やヘッダーの値を出力したい場合は、ルートフォルダーの「.env」に次の行を追加します。storage/logs/laravel.log に出力されます。

```
EXMENT_DEBUG_MODE_REQUEST=1
```

- 書いたあと、`php artisan config:cache` を実行します。確認が終わったら、この行を削除して、もう一度 `php artisan config:cache` を実行してください。


[←追加設定一覧へ戻る](/ja/quickstart_more)