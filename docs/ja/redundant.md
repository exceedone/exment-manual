# (上級者向け)冗長化
Web サーバーを 2 台以上にして、1 台が止まっても使えるようにすること（冗長化）があります。  
このページは、Exment を冗長化の構成で動かすときの手順です。Web サーバーとロードバランサーを自分で組めるインフラ担当者のためのページです。

することは、次の 2 つです。

1. Web サーバーをそれぞれ用意し、追加のライブラリを入れる
2. `.env` ファイルで、ファイルの置き場所とセッション・キャッシュの置き場所を変える

## はじめに
本ページでは、以下のような構成を構築します。

<svg class="flow" viewBox="0 0 760 300" role="img" aria-label="冗長化の構成の図">
<title>ブラウザーからロードバランサーを通って 2 台の Web サーバーに分かれ、どちらの Web サーバーも同じデータベース、同じ S3、同じ Redis を使う</title>
<defs><marker id="rd1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="115" width="120" height="60" rx="8"/><text x="70" y="137">ブラウザー</text><text class="sub" x="70" y="157">利用者</text>
<rect class="box" x="170" y="115" width="140" height="60" rx="8"/><text x="240" y="137">ロードバランサー</text><text class="sub" x="240" y="157">ALB など</text>
<rect class="box main" x="350" y="40" width="150" height="70" rx="8"/><text x="425" y="66">Web サーバー 1</text><text class="sub" x="425" y="88">Exment</text>
<rect class="box main" x="350" y="180" width="150" height="70" rx="8"/><text x="425" y="206">Web サーバー 2</text><text class="sub" x="425" y="228">Exment（同じ版・同じ .env）</text>
<rect class="box" x="570" y="20" width="180" height="60" rx="8"/><text x="660" y="42">データベース</text><text class="sub" x="660" y="62">MySQL・MariaDB など</text>
<rect class="box" x="570" y="115" width="180" height="60" rx="8"/><text x="660" y="137">ファイル（S3）</text><text class="sub" x="660" y="157">添付・バックアップ・プラグイン</text>
<rect class="box" x="570" y="210" width="180" height="60" rx="8"/><text x="660" y="232">Redis</text><text class="sub" x="660" y="252">セッション・キャッシュ</text>
<path class="line" marker-end="url(#rd1)" d="M130 145H168"/>
<path class="line" marker-end="url(#rd1)" d="M310 140C330 140 330 75 348 75"/>
<path class="line" marker-end="url(#rd1)" d="M310 150C330 150 330 215 348 215"/>
<path class="line" marker-end="url(#rd1)" d="M500 70C535 70 535 50 568 50"/>
<path class="line" marker-end="url(#rd1)" d="M500 80C535 80 535 140 568 140"/>
<path class="line" marker-end="url(#rd1)" d="M500 90C540 90 540 235 568 235"/>
<path class="line" marker-end="url(#rd1)" d="M500 205C535 205 535 55 568 55"/>
<path class="line" marker-end="url(#rd1)" d="M500 215C535 215 535 150 568 150"/>
<path class="line" marker-end="url(#rd1)" d="M500 225C535 225 535 240 568 240"/>
</svg>

### 冗長化する際に考慮すること
Web サーバーが 1 台（シングル構成）のときと違い、次のことを考える必要があります。

| 考えること | なぜ | このページでの方法 |
| --- | --- | --- |
| **アップロードファイルを、Webサーバー以外の場所に配置する** | 画面からアップロードしたファイルを Web サーバーに置くと、もう 1 台の Web サーバーからは、そのファイルを開けません。プラグインやバックアップも同じです | AWS の S3 に置きます |
| **セッション管理方法を変更する** | Laravel の標準では、セッション（ログインの状態など）を、Web サーバーに置くファイルで管理します。冗長化すると、もう 1 台の Web サーバーにアクセスしたときにセッションがないので、ログインの状態が消えてしまいます | Redis に置きます |
| キャッシュの置き場所 | キャッシュが Web サーバーごとにあると、設定を変えたときに、もう 1 台に古い設定が残ります | Redis に置きます |
| 決まった時間の処理 | cron を両方の Web サーバーで動かすと、通知やバックアップが 2 回動くことがあります | cron（`schedule:run`）は、1 台だけで動かします |

## 構築方法
### Webサーバー構築
Web サーバーを、それぞれ用意します。  
[通常のインストール方法](/ja/quickstart)でインストールすればよいのですが、次のことだけ、追加で行ってください。

- どの Web サーバーにも、同じ版の Exment と、同じ `.env`（とくに同じ `APP_KEY`）を置きます。`APP_KEY` がちがうと、ほかのサーバーでログインの状態や暗号化した値が読めません。
- インストールの画面（データベースへの初期データの書き込み）は、1 台めだけで行います。2 台めからは、1 台めの `.env` をコピーして使います。

#### 追加ライブラリのインストール
composer で、次のライブラリを Web サーバーに入れてください。

~~~
# S3
composer require league/flysystem-aws-s3-v3

# Redis
composer require predis/predis
~~~

※PHP の redis 拡張（phpredis）を使うときは、`predis/predis` は要りません。`predis/predis` を使うときは、下の `.env` に `REDIS_CLIENT=predis` を足してください。

#### .envファイル修正
.env ファイルを開き、次の設定値を追加・変更します。

~~~
###ファイルアップロード管理
EXMENT_DRIVER_EXMENT=s3 #Exmentでファイルアップロードを行う先。s3に設定
EXMENT_DRIVER_BACKUP=s3 #バックアップの置き場所
EXMENT_DRIVER_PLUGIN=s3 #プラグインの置き場所
EXMENT_DRIVER_TEMPLATE=s3 #テンプレートの置き場所
AWS_ACCESS_KEY_ID=XXXXXX #AWSのS3のアクセスキー
AWS_SECRET_ACCESS_KEY=XXXXXX #AWSのS3のシークレットキー
AWS_DEFAULT_REGION=ap-northeast-1 #AWSのS3のリージョン
AWS_BUCKET=XXXXXX #AWSのS3のバケット名

###セッション管理
SESSION_DRIVER=redis #redisに書き換え
REDIS_HOST=127.0.0.1 #redisのホスト名
REDIS_PASSWORD=XXXXXX #redisのパスワード
REDIS_PORT=6379 #redisのポート番号
#REDIS_CLIENT=predis #predis/predis を使うとき

###キャッシュ
CACHE_DRIVER=redis #Laravel 11 以降の書き方の config/cache.php では CACHE_STORE=redis
~~~

- ファイルの置き場所のくわしい設定は、[ファイル保存先変更](/ja/additional_file_saveplace)をご覧ください。
- `.env` を変えたあと、設定のキャッシュを使っているときは、`php artisan config:cache` で作り直します。

## よくある問題
| こまったこと | 見るところ |
| --- | --- |
| ときどきログアウトされる | セッションが Redis になっているか（`SESSION_DRIVER=redis`）。全部の Web サーバーで `APP_KEY` が同じか |
| 添付ファイルが開けたり、開けなかったりする | `EXMENT_DRIVER_EXMENT=s3` が全部の Web サーバーに入っているか |
| あとから入れたプラグインが、片方のサーバーで動かない | `EXMENT_DRIVER_PLUGIN=s3` にしたか |
| 通知のメールが 2 回届く | cron（`schedule:run`）を 1 台だけで動かします |

## 次のページ
- [AWSに構築-冗長化](/ja/install_aws)
- [ファイル保存先変更](/ja/additional_file_saveplace)
- [チューニング](/ja/tuning)
