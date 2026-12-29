# PHP設定値変更

PHP の設定値を変更する手順です。次の 5 つの設定を変更できます。

| 設定 | 変更による効果 |
| ---- | ---- |
| ファイルアップロード上限サイズ変更 | 画面からアップロードできるファイルのサイズが変わります |
| メモリ量変更 | Exment(PHP) が使用するメモリ量が変わります |
| タイムアウト時間変更 | 時間のかかる処理が、途中で中断されにくくなります |
| 一度にPOSTできる上限数 | 項目の多い画面でも保存できるようになります |
| 1 回に送れるファイルの数 | ファイルの多いフォームでも、全部のファイルを保存できるようになります |

変更方法は、下記の「[設定方法](/ja/additional_php_ini?id=設定方法)」をご覧ください。


<figure class="dg" data-dg="phpini_which" role="group" aria-label="困っていることから、変更する設定を選ぶ図">
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-upload"></i><div class="dg-t"><b>大きいファイルをアップロードできない</b><span class="dg-chips"><span>upload_max_filesize と post_max_size</span></span><small>1 つのファイルの上限と、送信全体の上限</small></div></div>
<div class="dg-node c-amber h"><i class="dg-i i-clock"></i><div class="dg-t"><b>インポートやバックアップが、途中で中断される</b><span class="dg-chips"><span>max_execution_time</span></span><small>処理を打ち切るまでの時間</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-form"></i><div class="dg-t"><b>項目の多い画面で、保存が正しく動作しない</b><span class="dg-chips"><span>max_input_vars</span></span><small>一度に送信できる項目の数</small></div></div>
<div class="dg-node c-amber h"><i class="dg-i i-file"></i><div class="dg-t"><b>たくさん付けたファイルの、一部が保存されない</b><span class="dg-chips"><span>max_file_uploads</span></span><small>1 回に送れるファイルの数。初期値は 20</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-server"></i><div class="dg-t"><b>PHP が使用するメモリを増やしたい</b><span class="dg-chips"><span>memory_limit</span></span><small>大きくしすぎると、サーバーの動作に影響することがある</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">困っていることに合う設定だけを、<wbr>変更します。<wbr>変更したあとは、<wbr>サーバーを再起動します</figcaption>
</figure>

#### ファイルアップロード上限サイズ変更
Exment には、画面からファイルをアップロードする機能があります。  
アップロードできるファイルのサイズには、サーバーごとに上限があります。  
（初期状態の上限は、インストールしたサーバーによって異なります）  

#### メモリ量変更
Exment(PHP) が使用するメモリ量を変更します。  
メモリ量を大きくすると、処理が速くなったり、一度に実行できる内容が変わったりします。ただし、大きくしすぎると、サーバーの動作に影響する場合があります。

#### タイムアウト時間変更
PHP のタイムアウト時間（処理を打ち切るまでの時間）を変更します。  
時間を長くすると、インポート・エクスポート・バックアップなど、時間のかかる機能をより確実に実行できます。  
※時間のかかる機能については、タイムアウト時間を延長する処理を、あらかじめ Exment のコードにも組み込んでいます。ただし、環境によってはこの処理が効かない場合があります。タイムアウトが頻繁に発生する場合に、この設定を行ってください。

#### 一度にPOSTできる上限数
一度に POST できる（画面から送信できる）項目数の上限を設定します。  
データ入力画面で項目数が上限を超えると、正しく動作しない場合があります。  
※主に次の画面で、上限が不足してエラーになることがあります。  

- ワークフロー利用設定で、テーブル数・ワークフロー数が多い場合
- カスタムフォーム設定画面で、登録する列の項目が非常に多い場合
- カスタムデータ入力画面で、項目が非常に多い場合

#### 1 回に送れるファイルの数
1 回の保存で送れるファイルの数の上限（`max_file_uploads`）を設定します。  
PHP の初期値は 20 です。1 回の保存で 20 個を超えるファイルを送ると、21 個目からのファイルは PHP が受け取らず、保存されません。  
ファイルの列や、ファイルのある明細（子テーブル）の多いフォームで、一度にたくさんのファイルを付けるときは、この値を大きくしてください（例：100）。  
※1 回の保存で送るファイルの合計のサイズは、「ファイルアップロード上限サイズ」の `post_max_size` までです。




## 設定方法
設定方法 1・2 のどちらかで設定してください。


<figure class="dg" data-dg="phpini_way" role="group" aria-label="設定方法の選び方">
<div class="dg-row">
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-file"></i>設定方法 1：php.ini</div>
<div class="dg-node c-green main"><i class="dg-i i-server"></i><div class="dg-t"><b>PHP の設定ファイルを変更する</b><small>PHP-FPM などのサーバーは、こちらを使用する</small></div></div>
</div>
<div class="dg-group c-gray"><div class="dg-title"><i class="dg-i i-file"></i>設定方法 2：public/.htaccess</div>
<div class="dg-node c-gray"><i class="dg-i i-server"></i><div class="dg-t"><b>Apache が PHP をモジュールとして動かしているときだけ</b><small>mod_php の場合</small></div></div>
<div class="dg-node c-red"><i class="dg-i i-warn"></i><div class="dg-t"><b>PHP-FPM などで使うと、500 エラーになることがある</b><span class="dg-chips"><span>よくない</span></span><small>足した行を消すと、元に戻る</small></div></div>
</div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue h main"><i class="dg-i i-update"></i><div class="dg-t"><b>サーバーを再起動する</b><small>どちらの方法でも、最後に行う</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">どちらか 1 つの方法で設定します</figcaption>
</figure>

### 設定方法1 php.ini修正

1. PHP をインストールしたフォルダーにある「php.ini」ファイルを開きます。※php.ini ファイルの場所は環境によって異なります。

2. php.ini ファイルの次の値を修正します。※すでに数値が記述されていることが多いため、その数値を書き換えてください。

~~~
; ファイルアップロード上限サイズ変更
;POSTデータに許可される最大サイズ
post_max_size=20M
;1つのファイルアップロードに許可される最大サイズ
upload_max_filesize=20M


; メモリ量変更
; 512Mに変更する場合
memory_limit=512M


; タイムアウト時間変更
;240秒に変更する場合
max_execution_time=240


; 1 回に送れるファイルの数の変更
;100個に変更する場合
max_file_uploads=100


; 一度にPOSTできる上限数変更
;10000件に変更する場合
max_input_vars=10000
~~~

`memory_limit` は `-1`、`max_execution_time` は `0` にすると無制限になりますが、1 つの処理がサーバー全体を止めるおそれがあるため、おすすめしません。

3. サーバーを再起動します。


### 設定方法2 .htaccessファイル修正
この方法は、Apache が PHP をモジュール（mod_php）として動かしているときだけ使えます。PHP-FPM などで動いているサーバーでは、500 エラーになることがあるので、設定方法1 を使ってください。500 エラーになったときは、足した行を消すと元に戻ります。

1. Exment をインストールしたフォルダーの「public/.htaccess」ファイルを開きます。

2. 次の値を追加します。

~~~
### ファイルアップロード上限サイズ変更
#POSTデータに許可される最大サイズ
php_value post_max_size 20M
#1つのファイルアップロードに許可される最大サイズ
php_value upload_max_filesize 20M


### メモリ量変更
# 512Mに変更する場合
php_value memory_limit 512M


### タイムアウト時間変更
#240秒に変更する場合
php_value max_execution_time 240


### 1 回に送れるファイルの数の変更
#100個に変更する場合
php_value max_file_uploads 100


### 一度にPOSTできる上限数変更
#10000件に変更する場合
php_value max_input_vars 10000
~~~

3. サーバーを再起動します。

## 本番環境でおすすめの設定

本番環境の php.ini では、次の値にしてください（PHP に付いている本番用の php.ini（php.ini-production）では、はじめからこの値です）。

~~~
zend.exception_ignore_args = On
~~~

エラーのログ（スタックトレース）に、関数に渡した値（パスワードなど）が書かれなくなります。

[←追加設定一覧へ戻る](/ja/quickstart_more)
