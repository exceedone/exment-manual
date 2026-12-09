# 追加設定
[インストール手順](/ja/quickstart)が終われば、Exment は動きます。  
ただし、一部の機能を使うには、追加の設定が必要です。インストールを終えたインフラ担当者・管理者のためのページです。  
下の一覧から、使いたい機能のページを開いて、手順のとおりに設定してください。

## どのサイトでも必要なこと
### タスクスケジュール
通知・自動バックアップ・スケジュール・プラグインのバッチなどは、決まった時刻に動きます。そのためには、サーバーの cron（Windows ではタスク スケジューラー）で、`php artisan schedule:run` を毎分動かす設定が必要です。

~~~
* * * * * cd /(Exmentのルートディレクトリ) && php artisan schedule:run >> /dev/null 2>&1
~~~

- くわしい手順（Linux・Windows・レンタルサーバー）は、[タスクスケジュール](/ja/additional_task_schedule)をご覧ください。
- 動いているかは、[決まった時間の処理](/ja/scheduled_jobs)の画面か、[チューニング](/ja/tuning)の「決まった時間の処理（schedule:run・cron）」で確かめられます。

## 設定内容一覧
| やりたいこと | ページ |
| --- | --- |
| URL の頭に付ける「/admin」などを変えたい・なくしたい（v7.2.1 以降の新しいインストールでは、標準で付きません） | [URLに含む「admin」の変更・削除](/ja/additional_prefix) |
| バックアップの自動作成や、期限の通知など、決まった時刻に処理を動かしたい | [タスクスケジュール](/ja/additional_task_schedule) |
| Exment の更新情報の取得など、外部のサーバーへの通信を止めたい | [サーバー外部通信オフ](/ja/additional_disable_outside_api) |
| テーブル・列・ビュー・ワークフローなどの定義をキャッシュして、速くしたい | [キャッシュの有効化](/ja/additional_cache) |
| ファイルの保存先を、FTP や AWS S3 などに変えたい | [ファイル保存先変更](/ja/additional_file_saveplace) |
| 添付ファイルのアップロードサイズ・PHP のメモリ・タイムアウトを変えたい | [PHP設定値変更](/ja/additional_php_ini) |
| Web ページと API を、IP アドレスで制限したい | [IPフィルター](/ja/additional_ip_filter) |
| 選んだ国からのアクセスだけを通したい | [国別のアクセス制限](/ja/country_filter) |
| API で 429 Too Many Requests が出る | [APIで429エラーが発生時](/ja/additional_429_too_many) |
| データ取得の API の結果に "label" 列を足したい | [データ取得APIで、label列を追加する](/ja/additional_api_label) |
| 「1行テキスト」の「使用可能文字」に、独自のオプションを足したい | [列種類「1行テキスト」の設定「使用可能文字」で、独自オプション追加](/ja/additional_available_characters) |
| 通知など、一部の処理をあとから動かしたい（キュー） | [通知処理の遅延実行](/ja/additional_queue) |
| リバースプロキシの後ろで動かしたい | [リバースプロキシ設定](/ja/additional_reverse_proxy) |
| データが多いので、全文検索エンジン「Meilisearch」で速く検索したい | [全文検索エンジン(Meilisearch)の利用](/ja/additional_meilisearch) |
| もっと細かい設定項目を画面に出したい | [エキスパートモード](/ja/additional_expert) |

## 速さと安全を確かめる
- [チューニング](/ja/tuning)：速くするための設定
- [セキュリティチェック](/ja/security_check)：安全のための設定
- [メール送信設定](/ja/mailsend_setting)：メールを送るための設定

## 次のページ
- [タスクスケジュール](/ja/additional_task_schedule)
- [チューニング](/ja/tuning)
