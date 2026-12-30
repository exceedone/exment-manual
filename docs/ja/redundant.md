# (上級者向け)冗長化
Web サーバーを 2 台以上にして、1 台が停止しても利用を続けられるようにする構成を、冗長化といいます。  
このページでは、Exment を冗長化構成で動かす手順を説明します。Web サーバーとロードバランサーを自分で構築できる、インフラ担当者向けのページです。

作業は、次の 2 つです。

1. Web サーバーをそれぞれ用意し、追加のライブラリをインストールする
2. `.env` ファイルで、ファイルの保存先と、セッション・キャッシュの保存先を変更する

## はじめに
このページでは、次のような構成を構築します。

<figure class="dg" data-dg="redundant" role="group" aria-label="冗長化の構成の図">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>ブラウザー</b><small>利用者</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-gray h"><i class="dg-i i-share"></i><div class="dg-t"><b>ロードバランサー</b><small>ALB など</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>Web サーバー 1</b><small>Exment</small></div></div>
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>Web サーバー 2</b><small>Exment（同じバージョン・同じ .env）</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>データベース</b><small>MySQL・MariaDB など</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-file"></i><div class="dg-t"><b>ファイル（S3）</b><small>添付・バックアップ・プラグイン</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-clock"></i><div class="dg-t"><b>Redis</b><small>セッション・キャッシュ</small></div></div>
</div>
<figcaption>ブラウザーからロードバランサーを通って 2 台の Web サーバーに分かれ、どちらの Web サーバーも同じデータベース、同じ S3、同じ Redis を使う</figcaption>
</figure>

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
- インストール画面での作業（データベースへの初期データの書き込み）は、1 台目だけで行います。2 台目以降は、1 台目の `.env` と、`storage` の中の `oauth-private.key`・`oauth-public.key`（API の鍵。ある場合）をコピーして使用します。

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
AWS_BUCKET_EXMENT=XXXXXX #添付ファイル用のバケット名
AWS_BUCKET_BACKUP=XXXXXX #バックアップ用のバケット名
AWS_BUCKET_PLUGIN=XXXXXX #プラグイン用のバケット名
AWS_BUCKET_TEMPLATE=XXXXXX #テンプレート用のバケット名

###セッション管理
SESSION_DRIVER=redis #redisに書き換え
REDIS_HOST=127.0.0.1 #redisのホスト名
REDIS_PASSWORD=XXXXXX #redisのパスワード
REDIS_PORT=6379 #redisのポート番号
#REDIS_CLIENT=predis #predis/predis を使うとき

###キャッシュ
CACHE_STORE=redis #キャッシュの保存先。サイトの config/cache.php が読む名前だけが使われるため、両方書きます
CACHE_DRIVER=redis
~~~

- ファイル保存先の詳しい設定は、[ファイル保存先変更](/ja/additional_file_saveplace)をご覧ください。
- `.env` を変更したあとは、どの Web サーバーでも `php artisan config:cache` を実行します（[書きかえを反映する](/ja/config?id=書きかえを反映する)）。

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
