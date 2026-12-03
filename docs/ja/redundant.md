# (上級者向け)冗長化
Web サーバーを 2 台以上にして、1 台が停止しても利用を続けられるようにする構成を、冗長化といいます。  
このページでは、Exment を冗長化構成で動かす手順を説明します。Web サーバーとロードバランサーを自分で構築できる、インフラ担当者向けのページです。

作業は、次の 2 つです。

1. Web サーバーをそれぞれ用意し、追加のライブラリをインストールする
2. `.env` ファイルで、ファイルの保存先と、セッション・キャッシュの保存先を変更する

## はじめに
このページでは、次のような構成を構築します。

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
Web サーバーが 1 台（シングル構成）の場合と異なり、次の点を考慮する必要があります。

| 考慮すること | 理由 | このページでの対応 |
| --- | --- | --- |
| **アップロードファイルを、Webサーバー以外の場所に配置する** | 画面からアップロードしたファイルを Web サーバーに保存すると、もう 1 台の Web サーバーからは、そのファイルを参照できません。プラグインやバックアップも同様です | AWS の S3 に保存します |
| **セッション管理方法を変更する** | Laravel の標準では、セッション（ログイン状態など）を、Web サーバー上のファイルで管理します。冗長化すると、もう 1 台の Web サーバーにアクセスしたときにセッションが存在せず、ログイン状態が失われます | Redis に保存します |
| キャッシュの保存先 | キャッシュが Web サーバーごとにあると、設定を変更したときに、もう 1 台に古い設定が残ります | Redis に保存します |
| 定期実行の処理 | cron を両方の Web サーバーで実行すると、通知やバックアップが 2 回実行されることがあります | cron（`schedule:run`）は、1 台だけで実行します |

## 構築方法
### Webサーバー構築
Web サーバーを、それぞれ用意します。  
[通常のインストール方法](/ja/quickstart)でインストールしますが、次の点だけ追加で対応してください。

- すべての Web サーバーに、同じバージョンの Exment と、同じ `.env`（特に同じ `APP_KEY`）を配置します。`APP_KEY` が異なると、ほかのサーバーでログイン状態や暗号化した値を読み取れません。
- インストール画面での作業（データベースへの初期データの書き込み）は、1 台目だけで行います。2 台目以降は、1 台目の `.env` をコピーして使用します。

#### 追加ライブラリのインストール
composer で、次のライブラリを Web サーバーにインストールしてください。

~~~
# S3
composer require league/flysystem-aws-s3-v3

# Redis
composer require predis/predis
~~~

※PHP の redis 拡張（phpredis）を使用する場合、`predis/predis` は不要です。`predis/predis` を使用する場合は、下の `.env` に `REDIS_CLIENT=predis` を追加してください。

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
CACHE_DRIVER=redis #Exment の config/cache.php は CACHE_DRIVER を読みます（自分で config/cache.php を Laravel 11 以降の形にした場合は CACHE_STORE=redis）
~~~

- ファイル保存先の詳しい設定は、[ファイル保存先変更](/ja/additional_file_saveplace)をご覧ください。
- `.env` を変更したあと、設定のキャッシュを使用している場合は、`php artisan config:cache` で再作成します。

## よくある問題
| 症状 | 確認すること |
| --- | --- |
| ときどきログアウトされる | セッションの保存先が Redis になっているか（`SESSION_DRIVER=redis`）。すべての Web サーバーで `APP_KEY` が同じか |
| 添付ファイルを開ける場合と開けない場合がある | `EXMENT_DRIVER_EXMENT=s3` がすべての Web サーバーに設定されているか |
| 後から追加したプラグインが、一方のサーバーで動作しない | `EXMENT_DRIVER_PLUGIN=s3` に設定しているか |
| 通知メールが 2 回届く | cron（`schedule:run`）を 1 台だけで実行しているか |

## 次のページ
- [AWSに構築-冗長化](/ja/install_aws)
- [ファイル保存先変更](/ja/additional_file_saveplace)
- [チューニング](/ja/tuning)
