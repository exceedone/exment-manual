# Exment設定値一覧
Exment(ならびに関連ライブラリ)では、プロジェクトのフォルダー内にある「.env」ファイルを書き換えることで、内部の設定を変更できます。  
このページは、「.env」ファイルで使える設定値の一覧です。項目ごとに、設定キー・既定値・役割を記載しています。  

## 設定方法
プロジェクトのフォルダーにある「.env」ファイルを開き、次のように「設定キー=値」の形で追記してください。  
※すでに同じ名前のキーがある場合は、その値を書き換えてください。

~~~
#例1
EXMENT_NOTIFY_NAVBAR=false

#例2
EXMENT_SEARCH_KEEP_DEFAULT_VIEW=true
~~~

※「=」の前後にはスペースを入れないようにしてください。

## 設定値一覧

#### アプリケーション言語
- 設定キー : APP_LOCALE
- 既定値 ： en
- 役割 : アプリケーションで表示する言語です。日本語の場合は「ja」を記入してください。


#### タイムゾーン
- 設定キー : APP_TIMEZONE
- 既定値 ： UTC
- 役割 : アプリケーションで使用するタイムゾーンです。日本の場合は「Asia/Tokyo」を記入してください。


#### 「/admin」URL変更
- 設定キー : ADMIN_ROUTE_PREFIX
- 既定値 ： admin
- 役割 : Exmentを表示する際のパス名です。詳細は[こちら](/ja/additional_prefix)をご確認ください。


#### 公開フォームの「/publicform」URI変更

- 設定キー : EXMENT_PUBLICFORM_ROUTE_PREFIX
- 既定値 ： publicform
- 役割 : 公開フォームを表示する際のパス名です。詳細は[こちら](/ja/publicform)の「URLに含む「publicform」の変更」をご確認ください。


#### キャッシュを有効にする
- 設定キー : EXMENT_USE_CACHE
- 既定値 ： false
- 役割 : trueの場合、キャッシュを有効にします。カスタムテーブルや列、ビュー、ワークフローなどのマスターデータをキャッシュ化します。環境によって、高速化する場合があります。


#### マニュアルURL
- 設定キー : EXMENT_MANUAL_URL
- 既定値 : https://exment.net/docs/#/
- 役割 : ExmentのマニュアルURLを設定します。


#### 更新履歴デフォルト値
- 設定キー : EXMENT_REVISION_COUNT
- 既定値 : 100
- 役割 : データ保存時に保持する更新履歴の、デフォルト値です。新規にテーブルを作成する際に使用します。


#### Composerパス
- 設定キー : EXMENT_COMPOSER_PATH
- 既定値 : (なし)
- 役割 : composerコマンドのパスです。特に指定がない場合、環境変数PATHが通っているものとします。


#### MySQLパス
- 設定キー : EXMENT_MYSQL_BIN_DIR
- 既定値 : (なし)
- 役割 : mysqlコマンドのパスです。特に指定がない場合、環境変数PATHが通っているものとします。


#### 検索インデックス件数
- 設定キー : EXMENT_COLUMN_INDEX_ENABLED_COUNT
- 既定値 : 20
- 役割 : 各テーブルで設定する、検索インデックス列数の上限値です。  
<span class="red">※設定値の変更は、自己責任で行ってください。開発元では、21件以上での動作確認を行っておりません。</span>


#### リバースプロキシを許可するIP
- 設定キー : ADMIN_TRUST_PROXY_IPS
- 既定値 : なし
- 役割 : 詳細は[こちら](/ja/additional_reverse_proxy)をご確認ください。


#### リバースプロキシの判別ヘッダー
- 設定キー : ADMIN_TRUST_PROXY_HEADERS
- 既定値 : なし
- 役割 : 詳細は[こちら](/ja/additional_reverse_proxy)をご確認ください。


#### Exment標準のエラーハンドリングを無効化
- 設定キー : EXMENT_DISABLE_EXMENT_EXCEPTION_HANDLER
- 既定値 : false
- 役割 : trueにすることで、Exmentパッケージで付与しているエラーハンドリングを無効化します。


#### ユーザーが選べる言語の追加
- 設定キー : EXMENT_SYSTEM_LOCALE_OPTIONS
- 既定値 : (なし)
- 役割 : ユーザーが選べる言語(日本語・英語と、Exmentに含まれる言語)に追加する言語を、カンマ区切りで記入します。(例：fr,de)Exmentの表示文字の翻訳が用意されている言語のみ追加されます。

#### ブラウザの言語を使用する
- 設定キー : EXMENT_LOCALE_FROM_BROWSER
- 既定値 : (なし)
- 役割 : 言語を選んでいないユーザーに、ブラウザの言語を使用するかどうかです。未設定の場合は、システム設定(詳細設定)の設定に従います(初期値は「使用する」)。true・falseを設定した場合は、システム設定よりもこの値が優先されます。

#### サーバーで使用不可にする機能
- 設定キー : EXMENT_FEATURES_LOCKED
- 既定値 : (なし)
- 役割 : [機能の管理](/ja/feature)で、管理者が何を選んでも使用できないようにする機能のキーを、カンマ区切りで記入します。(例：file_server,studio)提供しない機能がある場合(SaaSなど)に使用します。

#### プラグインのアップロード・コード編集を許可する
- 設定キー : EXMENT_PLUGIN_UPLOAD_ENABLED
- 既定値 : true
- 役割 : falseにすると、プラグインのアップロード、マーケットからのインストール、コード編集ができなくなります。プラグインはサーバー上でPHPのコードを実行するため、1つのサーバーを複数のサイトで共有する場合は、falseにして、サーバーの管理者がプラグインを配置することを推奨します。

#### チューニング画面からサーバー全体の設定を変更する
- 設定キー : EXMENT_TUNING_SERVER_ACTIONS
- 既定値 : true
- 役割 : falseにすると、[チューニング](/ja/tuning)画面のボタンから、サーバー全体に関わる設定(設定のキャッシュの作成・削除)を変更できなくなります。1つのサーバーを複数のサイトで共有する場合は、falseにしてください。

#### メンテナンス中も応答するパス
- 設定キー : EXMENT_MAINTENANCE_EXEMPT_PATHS
- 既定値 : /,/up
- 役割 : メンテナンス中でも応答するパス(完全一致。GET・HEADのみ)を、カンマ区切りで記入します。ロードバランサーのヘルスチェックに使用します。(「/」は、ログイン画面へ移動するだけです)


### ログイン
#### デフォルトログインプロバイダ表示
- 設定キー : EXMENT_SHOW_DEFAULT_LOGIN_PROVIDER
- 既定値 : true
- 役割 : ExmentのID・パスワードを使用したログインフォームを表示するかどうかを切り替えます。シングルサインオンを使用する場合に設定が有効になります。詳細は[こちら](/ja/login_sso)をご確認ください。

#### SSOログインプロバイダ文字列
- 設定キー : EXMENT_LOGIN_PROVIDERS
- 既定値 : (なし)
- 役割 : SSOで使用するプロバイダ名一覧を、カンマ区切りで設定します。詳細は[こちら](/ja/login_sso)をご確認ください。


#### ログイン失敗回数計測
- 設定キー : EXMENT_THROTTLE
- 既定値 : true
- 役割 : trueの場合、ログイン失敗が一定回数続いた場合に、一定時間経過するまでログインできなくなります。  

#### ログイン失敗回数
- 設定キー : EXMENT_MAX_ATTEMPTS
- 既定値 : 5
- 役割 : 一定時間ログインできなくなるまでの、ログイン失敗の回数です。  

#### ログイン失敗回復時間(分)
- 設定キー : EXMENT_DECAY_MINUTES
- 既定値 : 60
- 役割 : ログインできなくなった場合に、再度ログインできるようになるまでの時間(分)です。 

#### ブラウザを閉じた場合、自動的にログアウトする
- 設定キー : EXMENT_SESSION_EXPIRE_ON_CLOSE
- 既定値 : false
- 役割 : trueの場合、ブラウザを閉じた場合に、自動的にログアウトします。

#### ログイン画面のヘッダーロゴ未使用
- 設定キー : EXMENT_DISABLE_LOGIN_HEADER_LOGO
- 既定値 : false
- 役割 : trueの場合、Exmentのシステム設定でロゴを設定していても、ログイン画面にそのロゴを表示しません。

#### 2段階認証を使用する
- 設定キー : EXMENT_LOGIN_USE_2FACTOR
- 既定値 : false
- 役割 : trueの場合、ログイン設定画面に「2段階認証」の設定が表示され、2段階認証を使用できるようになります。詳細は[こちら](/ja/login_2factor_setting)をご確認ください。

#### 2段階認証(メール)の認証コードの有効時間(分)
- 設定キー : EXMENT_LOGIN_2FACTOR_VALID_PERIOD
- 既定値 : 10
- 役割 : メールによる2段階認証で、メールで送信した認証コードが有効な時間(分)です。

#### SSOログイン設定の無効化
- 設定キー : EXMENT_CUSTOM_LOGIN_DISABLED
- 既定値 : false
- 役割 : trueの場合、SSOなどのログイン設定を強制的に無効にし、ExmentのID・パスワードによるログインフォームのみを表示します。詳細は[こちら](/ja/login_sso)の「SSOログイン設定無効化」をご確認ください。

#### IP制限の無効化
- 設定キー : EXMENT_DISABLE_IP_FILTER
- 既定値 : false
- 役割 : trueの場合、システム設定のIPアドレス制限を強制的に無効にします。IPアドレス制限の設定を誤り、アクセスできなくなった場合などに使用します。詳細は[こちら](/ja/additional_ip_filter)をご確認ください。


#### パスワードの最小文字数
- 設定キー : EXMENT_PASSWORD_RULE_MIN
- 既定値 : 8
- 役割 : パスワードの最小文字数です。  
※ログイン設定で「複雑なパスワード」を有効にしている場合は使用されません(12文字以上になります)。

#### パスワードの最大文字数
- 設定キー : EXMENT_PASSWORD_RULE_MAX
- 既定値 : 64
- 役割 : パスワードの最大文字数です。

#### パスワードに使用できる文字
- 設定キー : EXMENT_PASSWORD_RULE
- 既定値 : ^[ -~]+$
- 役割 : パスワードに使用できる文字を、正規表現で記入します。初期値は、半角の英数字・記号・スペースです。  
※ログイン設定で「複雑なパスワード」を有効にしている場合は使用されません。

#### 新しいサイトで推奨のパスワードポリシーを使用する
- 設定キー : EXMENT_PASSWORD_POLICY_NEW_SITE
- 既定値 : false
- 役割 : trueの場合、新しく初期設定を行うサイトで、推奨のパスワードポリシー(複雑なパスワード、初回ログイン時のパスワード変更、直近5回のパスワードの再使用禁止)を有効にします。すでにあるサイトの設定は変わりません。あとから管理者が変更できます。

#### 2段階認証のメールにアクセス元の国・地域を記載する
- 設定キー : EXMENT_LOGIN_LOCATION_HEADERS
- 既定値 : false
- 役割 : trueの場合、サイトの前段にあるCDN(CloudFront・Cloudflare)が付けるヘッダーから、アクセス元の国・地域を読み取り、2段階認証のメールに記載します。  
※これらのヘッダーを必ず付けるCDNを使用している場合のみ設定してください。CDNがない場合、だれでもこのヘッダーを送信できます。

#### IPv6アドレスを数える単位
- 設定キー : EXMENT_IPV6_LIMIT_PREFIX
- 既定値 : 64
- 役割 : ログイン失敗回数の計測と、APIなどのアクセス回数の上限で、IPv6アドレスを、このプレフィックス長のネットワーク単位で数えます(利用者は/64の中でアドレスを変えられるためです)。128にすると、アドレスごとに数えます。


### セキュリティ
#### 管理画面のX-Frame-Options
- 設定キー : EXMENT_X_FRAME_OPTIONS
- 既定値 : SAMEORIGIN
- 役割 : SAMEORIGINの場合、他のサイトは管理画面をフレーム内に表示できません。DENYの場合、フレームでの表示をすべて禁止します。空にした場合、ヘッダーを送信しません。(公開フォームには付けないため、他のサイトに埋め込めます)

#### HTMLで許可するタグ・属性
- 設定キー : EXMENT_HTML_ALLOWED、EXMENT_HTML_ALLOWED_ATTRIBUTES、EXMENT_CSS_ALLOWED_PROPERTIES、EXMENT_HTML_ALLOWED_EDITOR
- 既定値 : (なし。Exmentの既定の一覧を使用)
- 役割 : カスタム列「エディタ」などのHTMLを表示する際に残すタグ(EXMENT_HTML_ALLOWED)・属性(EXMENT_HTML_ALLOWED_ATTRIBUTES)・CSSのプロパティ(EXMENT_CSS_ALLOWED_PROPERTIES)と、エディタ(TinyMCE)で使用できるタグ(EXMENT_HTML_ALLOWED_EDITOR)を、HTML Purifierの形式で変更します。未設定の場合、安全なタグのみを許可する既定の一覧を使用します。  
<span class="red">※scriptやiframeなどを許可すると、脆弱性の原因になります。通常は設定しないでください。</span>

#### セキュリティチェックで確認するサイトのURL
- 設定キー : EXMENT_SITE_PROBE_URL
- 既定値 : (なし)
- 役割 : [セキュリティチェック](/ja/security_check)が、サイトのページ(ヘッダーや、外から見えてはいけないファイル)を確認する際のURLです。未設定の場合は、APP_URLを使用します。サーバー自身からAPP_URLに接続できない場合(コンテナの中など。docker-exmentでは http://web)に設定します。

#### 列の暗号化の鍵
- 設定キー : DATA_ENCRYPTION_KEYS
- 既定値 : (なし)
- 役割 : [列の暗号化](/ja/column_encrypted)で使用する鍵です。「ID:鍵」の形で、カンマ区切りで記入し、先頭の鍵で暗号化します。鍵は「php artisan exment:data-key generate」で作成できます。APP_KEYとは別の鍵です。  
<span class="red">※鍵をなくすと、暗号化した値は読めなくなります。安全な場所に控えを保管してください。</span>

#### 列の暗号化の鍵の取得先
- 設定キー : EXMENT_DATA_KEY_PROVIDER
- 既定値 : env
- 役割 : 列の暗号化の鍵を取得する場所です。env(DATA_ENCRYPTION_KEYS)・aws_kms・aws_secrets_manager・vaultのいずれかを設定します。それぞれに必要な設定値は、[こちら](/ja/data_key_provider)をご確認ください。

#### 暗号化した値を表示しておく時間(秒)
- 設定キー : EXMENT_ENCRYPTED_REVEAL_SECONDS
- 既定値 : 30
- 役割 : 暗号化した列の値を「表示」ボタンで表示してから、再び伏せるまでの時間(秒)です。


### ログ
#### ログファイルの権限
- 設定キー : EXMENT_LOG_FILE_PERMISSION
- 既定値 : 0640
- 役割 : 新しく作成するアプリケーションログのファイルの権限(8進数)です。cronをWebサーバーとは別のユーザーで実行し、同じファイルに書き込む場合は、0660にしてください。詳細は[こちら](/ja/log_management)をご確認ください。

#### ログの書き込み方法
- 設定キー : EXMENT_LOG_WRITE_MODE
- 既定値 : after_response
- 役割 : 操作ログ・ログイン履歴・APIキーの最終使用日時を書き込むタイミングです。after_response(レスポンスを返した後)・queue(キューで実行。QUEUE_CONNECTIONがsync以外の場合)・sync(すぐに書き込む。以前の動作)のいずれかを設定します。書き込めなかった記録は、storage/logs/exment-log-fallback.log に保存されます。

#### ログのデータベース
- 設定キー : EXMENT_LOG_DB_CONNECTION
- 既定値 : (なし)
- 役割 : ログのテーブル(login_logs・permission_change_logs・browser_logs・data_access_logs・data_access_daily)を保存する、config/database.php の接続名です。未設定の場合は、既定の接続を使用します。すでにテーブルがあるサイトでは、設定した後に「php artisan exment:log-db --copy」を実行してください。

#### ログの容量の警告(MB)
- 設定キー : EXMENT_LOG_SIZE_WARN_MB
- 既定値 : 1024
- 役割 : ログ全体(テーブル・ファイル・アーカイブ)がこの容量(MB)を超えると、ログの管理画面とセキュリティチェックで警告を表示します。0の場合、警告しません。


### 検索
#### 検索時全文一致
> システム設定画面から変更するように変更になりました。以前の設定キー「EXMENT_FILTER_SEARCH_FULL」は、現在は使用されません。


#### 検索画面から一覧画面へ遷移時の、フィルタ有無
- 設定キー : EXMENT_SEARCH_LIST_LINK_FILTER
- 既定値 : true
- 役割 : trueにすると、全データ検索画面／関連データ検索画面から、データ一覧画面へ移動時に、入力した検索条件をフィルタとして維持したまま、一覧表示を行うことができます。


#### 検索バーから検索時、カスタムデータの「添付ファイル」のファイル名を検索対象にする
- 設定キー : EXMENT_SEARCH_DOCUMENT
- 既定値 : false
- 役割 : trueにすることで、検索バーから検索時、カスタムデータの「添付ファイル」のファイル名を検索対象にすることができます。
<span class="red">※trueの場合、検索画面では全文検索エンジン(Meilisearch)が使用されません。詳細は[こちら](/ja/additional_meilisearch)をご確認ください。</span>


#### キーワード検索最大件数
- 設定キー : EXMENT_KEYWORD_SEARCH_COUNT
- 既定値 : 1000
- 役割 : キーワード検索時に、1つのテーブルあたりに取得する最大件数です。


#### 関連データ検索最大件数
- 設定キー : EXMENT_KEYWORD_SEARCH_RELATION_COUNT
- 既定値 : 5000
- 役割 : 関連データ検索時に、1つのテーブルあたりに取得する最大件数です。


#### フリーワード検索時にビュー維持
- 設定キー : EXMENT_SEARCH_KEEP_DEFAULT_VIEW
- 既定値 : false
- 役割 : trueの場合、テーブル単位のフリーワード検索時に、その時選択しているビューが維持されます。
（falseの場合、全件ビューでフリーワード検索します。）



#### 全文検索エンジン(Meilisearch)の設定について
以下の「MEILISEARCH_」で始まる設定値は、全文検索エンジン「Meilisearch」を使用する場合の設定です。詳細は[こちら](/ja/additional_meilisearch)をご確認ください。
<span class="red">※このうち、「MEILISEARCH_HOST」「MEILISEARCH_KEY」「MEILISEARCH_INDEX」「MEILISEARCH_GLOBAL_SEARCH」「MEILISEARCH_REALTIME_SYNC」「MEILISEARCH_BATCH_SIZE」「MEILISEARCH_REPAIR_ENABLED」「MEILISEARCH_REPAIR_AT」「MEILISEARCH_FILTER_MODE」は、メニュー「設定：システム > 全文検索設定」から設定することを推奨します（v7.2 以前は「管理者設定 > システム設定(詳細設定)」）。この画面を保存すると、これらの項目は画面の値が「.env」よりも優先され、「.env」の変更は反映されなくなります。「.env」で設定する場合の注意点は、[こちら](/ja/additional_meilisearch?id=画面の項目をenvで設定する)をご確認ください。</span>
※上記以外の設定値は、「.env」でのみ設定することができます。


#### Meilisearchサーバーの接続先
- 設定キー : MEILISEARCH_HOST
- 既定値 : http://127.0.0.1:7700
- 役割 : Meilisearchサーバーの接続先です。


#### Meilisearchのマスターキー
- 設定キー : MEILISEARCH_KEY
- 既定値 : (なし)
- 役割 : Meilisearchへ接続するためのマスターキーです。Meilisearchのインストール時に生成したキーを記入します。


#### 検索時にMeilisearchを使用する
- 設定キー : MEILISEARCH_GLOBAL_SEARCH
- 既定値 : false
- 役割 : trueの場合、フリーワード検索時に、データベースではなくMeilisearchを使用して検索を行います。


#### 更新内容をリアルタイムでMeilisearchへ反映する
- 設定キー : MEILISEARCH_REALTIME_SYNC
- 既定値 : false
- 役割 : trueの場合、カスタムデータの新規作成・更新・削除時に、その内容をMeilisearchのインデックスへ反映します。
※この設定を使用する場合、キューの設定と、キューワーカの実行が必要です。


#### Meilisearchのインデックス自動修復
- 設定キー : MEILISEARCH_REPAIR_ENABLED
- 既定値 : false
- 役割 : trueの場合、データベースとMeilisearchのインデックスの差異を、1日1回自動的に修復します。
※この設定を使用する場合、タスクスケジュールの設定が必要です。


#### Meilisearchのインデックス自動修復 実行時刻
- 設定キー : MEILISEARCH_REPAIR_AT
- 既定値 : 03:00
- 役割 : インデックスの自動修復を実行する時刻です。「HH:MM」の形式で記入します。
※「HH:MM」以外の形式を設定した場合、自動修復は実行されず、ログに警告が出力されます。


#### Meilisearchのインデックス名
- 設定キー : MEILISEARCH_INDEX
- 既定値 : exment_global
- 役割 : Meilisearchに作成する、インデックスの名前です。  
※変更した場合、「php artisan exment:meili-index」を実行し、インデックスを作成しなおしてください。  
※1つのMeilisearchサーバーを複数のExmentで使用する場合、インデックス名はExmentごとに別の名前にしてください。他のExmentが使用しているインデックスは使用できません。  
(インデックスを使用しているExmentは、「(インデックス名)__owner」というインデックスに、「APP_KEY」から生成した識別子で記録されます。そのため、「APP_KEY」を変更した場合も、別のExmentとして扱われます。)


#### Meilisearchのインデックス作成単位
- 設定キー : MEILISEARCH_BATCH_SIZE
- 既定値 : 1000
- 役割 : インデックスの作成時に、1回のリクエストで送信するドキュメントの件数です。


#### Meilisearchの接続タイムアウト時間
- 設定キー : MEILISEARCH_CONNECT_TIMEOUT
- 既定値 : 1.0
- 役割 : Meilisearchサーバーへの接続時の、タイムアウト時間(秒)です。


#### Meilisearchのタイムアウト時間
- 設定キー : MEILISEARCH_TIMEOUT
- 既定値 : 5.0
- 役割 : Meilisearchサーバーへのリクエストの、タイムアウト時間(秒)です。


#### Meilisearchの接続失敗時の待機時間
- 設定キー : MEILISEARCH_UNREACHABLE_BACKOFF
- 既定値 : 10
- 役割 : Meilisearchサーバーに接続できなかった場合に、再度接続を試みるまでの時間(秒)です。この時間内は、Meilisearchへの接続を試みずに、すぐにエラーとして扱います(検索時は、データベースによる検索に切り替わります)。Meilisearchの停止中に、処理のたびに接続タイムアウトまで待たされることを防ぎます。  
※0を設定した場合、待機を行わず、毎回接続を試みます。


#### Meilisearchの検索一致条件
- 設定キー : MEILISEARCH_MATCHING_STRATEGY
- 既定値 : all
- 役割 : 複数の単語で検索した場合の、一致条件です。allの場合、すべての単語を含むデータを検索します。lastの場合、一致する件数が少ない場合に、末尾の単語から順に条件を除外して検索します。


#### Meilisearchの権限フィルタ取得件数
- 設定キー : MEILISEARCH_PERMISSION_SCAN_CAP
- 既定値 : 1000
- 役割 : 検索結果に対してユーザーの権限による絞り込みを行うため、あらかじめ多めに取得する件数の上限です。


#### Meilisearchのファセット最大値
- 設定キー : MEILISEARCH_MAX_FACET_VALUES
- 既定値 : 1000
- 役割 : 検索結果の絞り込み(ファセット)で、1つの項目あたりに取得する値の上限です。
※1000未満の値を設定した場合、1000として扱われます。


#### Meilisearchのフィルタ動作
- 設定キー : MEILISEARCH_FILTER_MODE
- 既定値 : override
- 役割 : 検索結果画面の絞り込み(ファセット)で、対象とする列の決定方法です。
overrideの場合、列の種類から自動で対象を決定したうえで、「検索フィルター設定」画面で追加した列を加え、除外した列を取り除きます。(画面では「自動 ＋ カスタム」)
manualの場合、「検索フィルター設定」画面で追加した列のみを対象とします。(画面では「カスタムのみ」)  
※変更した場合、インデックスの作成しなおしが必要です。「php artisan exment:meili-index」を実行してください。


#### 選択肢(他のテーブルの値一覧から選択)でMeilisearchを使用する
- 設定キー : MEILISEARCH_SELECT_TABLE
- 既定値 : false
- 役割 : trueの場合、カスタム列「選択肢 (他のテーブルの値一覧から選択)」の入力補完(フォーム・API)で、Meilisearchを使用します。「MEILISEARCH_GLOBAL_SEARCH」とは独立した設定です。
※trueにした場合、候補の検索方法が、保存された値に対する部分一致から、単語単位の前方一致に変わります。


#### Meilisearchのインデックス再作成単位
- 設定キー : MEILISEARCH_REINDEX_CHUNK_SIZE
- 既定値 : 500
- 役割 : カスタムテーブル・カスタム列の設定変更にともなうインデックスの再作成で、1回の処理あたりに登録するドキュメントの件数です。


#### Meilisearchの保存済検索条件の上限
- 設定キー : MEILISEARCH_SAVED_SEARCH_LIMIT
- 既定値 : 50
- 役割 : 1人のユーザーが保存できる、検索条件の最大件数です。


#### Meilisearchの同期キュー名
- 設定キー : MEILISEARCH_SYNC_QUEUE
- 既定値 : default
- 役割 : カスタムデータ1件単位の同期処理を実行する、キューの名前です。


#### Meilisearchの再作成キュー名
- 設定キー : MEILISEARCH_REINDEX_QUEUE
- 既定値 : (MEILISEARCH_SYNC_QUEUEと同じ値。初期状態ではdefault)
- 役割 : テーブル単位でインデックスを作成しなおす処理を実行する、キューの名前です。  
この処理は重いため、カスタムデータ1件単位の同期処理と分けて実行する場合は、「meili-reindex」など、MEILISEARCH_SYNC_QUEUEとは異なる名前を設定してください。その場合、キューワーカの「--queue=」にも、その名前を追加する必要があります。


#### Meilisearchの検索対象言語
- 設定キー : MEILISEARCH_LOCALES
- 既定値 : jpn
- 役割 : Meilisearchが文章を単語に分割する(分かち書き)際に使用する、言語の設定です。ISO-639-3の言語コードを、カンマ区切りで記入します。(例:「jpn」「jpn,eng」)空にした場合、この設定はインデックスから削除され、Meilisearchが自動的に言語を判定します。
※この設定を使用するには、Meilisearch v1.10以降が必要です。変更した場合、「php artisan exment:meili-settings」を実行してください。


### メール・通知設定
#### ページ右上の通知バー表示・非表示
- 設定キー : EXMENT_NOTIFY_NAVBAR
- 既定値 : true
- 役割 : falseの場合、ヘッダー右上の通知アイコンが非表示になります。

#### メール設定値をenvファイルより使用
- 設定キー : EXMENT_MAIL_SETTING_ENV_FORCE
- 既定値 : false
- 役割 : trueにすると、メール設定を、.envファイルの設定から使用します。  
(falseの場合、システム設定画面で記入した設定値を使用します。システム設定画面で「ホスト名」を設定していると、.envの「MAIL_MAILER」が「log」のままでも、SMTPで送信します。)  
詳細は[こちら](/ja/mailsend_setting)をご確認ください。

#### メール連続通知無視時間(分)
- 設定キー : EXMENT_NOTIFY_SAVED_SKIP_MINUTES
- 既定値 : 5
- 役割 : データ新規作成・更新でのメール通知時、同一のデータの連続した更新では、2件目以降のメールはスキップされます。その連続した通知の件数を判定するための時間(分)です。

#### メールの添付ファイル暗号化
- 設定キー : EXMENT_ARCHIVE_MAIL_ATTACHMENT
- 既定値 : false
- 役割 : trueにすることで、画面からメールで添付ファイルを送信する場合に、添付ファイルをzip暗号化し送信します。  
復号化パスワードは別途送信されます。  
※以前の設定キー「ARCHIVE_MAIL_ATTACHMENT」も、引き続き使用できます。

#### 通知対象がログインユーザーだった場合、通知をスキップする
- 設定キー : EXMENT_NOTIFY_SKIP_SELF_TARGET
- 既定値 : true
- 役割 : trueの場合、通知時、通知対象がログインユーザー自身だった場合、通知をスキップします。falseの場合、ログインユーザー自身にも通知を行います。

#### 通知アイコンの更新間隔(秒)
- 設定キー : EXMENT_NOTIFY_NAVBAR_INTERVAL
- 既定値 : 60
- 役割 : ヘッダー右上の通知アイコンで、新しい通知を確認する間隔(秒)です。30未満の値を設定した場合は、30秒になります。同じブラウザで開いている複数のタブは1回の確認を共有し、表示していないタブは確認しません。

#### 保存時の通知を作成するタイミング
- 設定キー : EXMENT_NOTIFY_MODE
- 既定値 : (なし。下記の自動判定)
- 役割 : データ保存時の通知を作成するタイミングです。queue(キューワーカーで実行)・after_response(レスポンスを返した後に、同じプロセスで実行)・sync(保存の完了を待って実行。v7.3より前の動作)のいずれかを設定します。未設定の場合、QUEUE_CONNECTIONがsync以外ならqueue、syncなら画面からの保存ではafter_response、コマンドではsyncになります。詳細は[こちら](/ja/additional_queue)をご確認ください。

#### 送信できなかったメールの保存日数
- 設定キー : EXMENT_MAIL_QUEUE_KEEP_DAYS
- 既定値 : 30
- 役割 : 「メールの再送とキュー」画面を使用している場合に、送信できなかったメールを(暗号化して)保存する日数です。保存している間は、画面から再送信できます。

#### Webhookでプライベートネットワークへの送信を禁止する
- 設定キー : EXMENT_NOTIFY_WEBHOOK_DENY_PRIVATE
- 既定値 : false
- 役割 : Slack・Teamsなどのwebhookは、サーバー自身とリンクローカルのアドレスには送信しません。trueにすると、プライベートネットワーク(10/8・172.16/12・192.168/16・fc00::/7)への送信も禁止します。複数の利用者で共有するサービスで使用します。

#### Webhookの送信を許可するホスト
- 設定キー : EXMENT_NOTIFY_WEBHOOK_ALLOW_HOSTS
- 既定値 : (なし)
- 役割 : 上記で禁止されるアドレスであっても、webhookの送信を許可するホスト名を、カンマ区切りで記入します。(例：localhost,chat.internal)


### ワークフロー

#### 未処理タスクのアイコンの表示・非表示
- 設定キー : EXMENT_WORKFLOW_TASK_NAVBAR
- 既定値 : true
- 役割 : falseの場合、ヘッダー右上の[未処理タスク](/ja/workflow_task)のアイコンが非表示になります。  
未処理タスク一覧の画面は、URL「/workflow_task」から表示できます。

#### 未処理タスクのアイコンの更新間隔(秒)
- 設定キー : EXMENT_WORKFLOW_TASK_NAVBAR_INTERVAL
- 既定値 : 300
- 役割 : ヘッダー右上の未処理タスクのアイコンで、件数を自動で更新する間隔(秒)です。30未満の値を設定した場合は、30秒になります。  
※更新のたびに、すべてのワークフローのデータを確認します。間隔を短くするほど、サーバーの負荷が高くなります。

#### 同じ組織のメンバーへの通知
- 設定キー : EXMENT_SAME_ORG_WORKFLOW_NOTIFY
- 既定値 : true
- 役割 : 組織あてのワークフローのアクションを組織のメンバーが実行した場合に、同じ組織のほかのメンバーへシステム内アラートで通知します。falseの場合、通知しません。  
詳細は[未処理タスク](/ja/workflow_task?id=同じ組織のメンバーへの通知)をご確認ください。

#### ワークフローのIDを表示する
- 設定キー : EXMENT_SHOW_WORKFLOW_ID
- 既定値 : false
- 役割 : trueの場合、ワークフロー設定画面に、ワークフローのIDと、アクションのIDを表示します。プラグインやAPIなどでIDを確認したい場合に使用します。

### LINE連携

#### チャネルアクセストークン
- 設定キー : LINE_CHANNEL_ACCESS_TOKEN
- 既定値 : (なし)
- 役割 : [LINE連携](/ja/line)で使用する、LINEのチャネルアクセストークンです。システム設定画面の「LINE設定」で保存した値が優先されます。

#### チャネルシークレット
- 設定キー : LINE_CHANNEL_SECRET
- 既定値 : (なし)
- 役割 : LINEのチャネルシークレットです。システム設定画面の「LINE設定」で保存した値が優先されます。

#### LINE公式アカウントのベーシックID
- 設定キー : LINE_OA_BASIC_ID
- 既定値 : (なし)
- 役割 : LINE公式アカウントのベーシックID(「@」から始まるID)です。システム設定画面の「LINE設定」で保存した値が優先されます。

#### LINE通知(時間の経過)の重複送信を防止する時間(分)
- 設定キー : LINE_DEDUPE_MINUTES
- 既定値 : 0
- 役割 : 実施トリガー「時間の経過」のLINE通知で、同じユーザーに同じデータについてのLINEメッセージを送信してから、この時間(分)は再度送信しません。他の通知設定で送信したメッセージや、送信に失敗したメッセージも対象です。0の場合、この機能は無効です。

#### LINE連携コードの有効期限(分)
- 設定キー : LINE_LINK_CODE_TTL_MINUTES
- 既定値 : 10
- 役割 : [LINEアカウント連携](/ja/line?id=lineアカウント連携)で使用する、連携コードの有効期限(分)です。

#### LINE連携コードの送信失敗回数
- 設定キー : LINE_LINK_MAX_ATTEMPTS
- 既定値 : 5
- 役割 : 誤った連携コードを送信できる回数です。この回数を超えると、一定時間連携できなくなります。

#### LINE連携コードの送信失敗を数える時間(分)
- 設定キー : LINE_LINK_ATTEMPT_DECAY_MINUTES
- 既定値 : 10
- 役割 : 誤った連携コードの送信回数を数える時間(分)です。最初に誤ったコードを送信してからこの時間内に「LINE_LINK_MAX_ATTEMPTS」の回数を誤ると、この時間が過ぎるまで連携できません。

#### LINE通信のタイムアウト(秒)
- 設定キー : LINE_HTTP_TIMEOUT
- 既定値 : 10
- 役割 : LINEのサーバーと通信する際の、タイムアウト時間(秒)です。

#### LINE Messaging APIのURL
- 設定キー : LINE_API_BASE
- 既定値 : https://api.line.me
- 役割 : LINE Messaging APIのURLです。通常は変更しないでください。

### 安否確認

#### 地震情報の取得先URL
- 設定キー : EXMENT_SAFETY_CHECK_FEED_URL
- 既定値 : https://api.p2pquake.net/v2/history
- 役割 : [安否確認](/ja/safety_check)の地震発生時の自動送信で、地震情報を取得するAPIのURLです。通常は変更しないでください。

#### 地震情報の取得件数
- 設定キー : EXMENT_SAFETY_CHECK_FEED_LIMIT
- 既定値 : 10
- 役割 : 1回の確認で取得する、最新の地震情報の件数です。1～100の範囲で設定します。(確認の間隔は「EXMENT_SAFETY_CHECK_WATCH_INTERVAL」で設定します)

#### 地震情報の確認間隔(分)
- 設定キー : EXMENT_SAFETY_CHECK_WATCH_INTERVAL
- 既定値 : 5
- 役割 : 地震情報を確認する間隔(分)です。1・5・10・15のいずれかを設定します。それ以外の値は、5として扱われます。


### API

#### API有効・無効
> システム設定画面から変更するように変更になりました。設定キー「EXMENT_API」は、システム設定に値が保存されていない場合の初期値としてのみ使用されます。

#### APIの標準取得件数
- 設定キー : EXMENT_API_DEFAULT_DATA_COUNT
- 既定値 ： 20
- 役割 : APIのデータ一覧取得で、countを指定しない場合のデータ取得件数です。  
※以前の設定キー「API_DEFAULT_DATA_COUNT」も、引き続き使用できます。

#### APIの一覧取得件数上限
- 設定キー : EXMENT_API_MAX_DATA_COUNT
- 既定値 ： 100
- 役割 : APIのデータ一覧取得で、同時に取得できる最大件数です。

#### APIの一括新規作成件数上限
- 設定キー : EXMENT_API_MAX_CREATE_COUNT
- 既定値 ： 100
- 役割 : APIの一括新規作成で、同時に新規作成できる最大件数です。

#### APIの一括削除件数上限
- 設定キー : EXMENT_API_MAX_DELETE_COUNT
- 既定値 ： 100
- 役割 : APIの一括削除で、同時に削除できる最大件数です。

#### APIのアクセス回数上限
※v6.2.4より利用できます。

- 設定キー : EXMENT_API_MAX_RATE_LIMIT
- 既定値 ： 60
- 役割 : APIの、ユーザー毎(未認証の場合はIPアドレス毎)の、1分あたりのアクセス回数の上限です。上限を超えた場合、429エラー(Too Many Requests)となります。詳細は[こちら](/ja/additional_429_too_many)をご確認ください。
- v7.3.3 以降：設定しない場合は、システム設定の画面の「API のアクセス回数の上限（1 分あたり）」の値（空欄なら 60）が使われます。設定した場合は、画面の値より優先されます。

#### API のアクセス回数上限を画面で変えるか
※v7.3.3 より利用できます。

- 設定キー : EXMENT_API_MAX_RATE_LIMIT_SETTING
- 既定値 ： true
- 役割 : false にすると、システム設定の画面に「API のアクセス回数の上限（1 分あたり）」を表示せず、画面の値も使いません（SaaS など、共有のサーバーでテナントごとに上げられないようにする場合）。画面の値は「EXMENT_API_MAX_RATE_LIMIT_CEILING」より大きくできません。

#### データのlabel（）
- 設定キー : EXMENT_API_APPEND_LABEL
- 既定値 ： false
- 役割 : trueにすることで、データ一覧取得、もしくはデータ新規作成・更新の実行時に、label列を含めることができます。


#### APIキーの有効期限の最長日数
- 設定キー : EXMENT_API_KEY_MAX_DAYS
- 既定値 : 365
- 役割 : [APIキー](/ja/api_key)の有効期限の最長日数です(365日まで)。

#### SSOユーザーのAPIキーの有効期限の最長日数
- 設定キー : EXMENT_API_KEY_MAX_DAYS_SSO
- 既定値 : 30
- 役割 : SSOでログインしたユーザーが作成するAPIキーの、有効期限の最長日数です。IdPでユーザーを停止しても、Exmentには伝わらないため、短くしています。

#### 1ユーザーが持てるAPIキーの数
- 設定キー : EXMENT_API_KEY_MAX_PER_USER
- 既定値 : 10
- 役割 : 1人のユーザーが同時に持てる、APIキーの数の上限です。

#### APIキーにクライアント証明書を必須にする
- 設定キー : ADMIN_API_KEY_REQUIRE_CLIENT_CERT
- 既定値 : false
- 役割 : trueにすると、クライアント証明書がない場合、すべてのAPIキーが使用できなくなります。証明書は、ADMIN_API_CLIENT_CERT_HEADERのヘッダーから受け取ります。詳細は[こちら](/ja/api_key)をご確認ください。

#### クライアント証明書のヘッダー
- 設定キー : ADMIN_API_CLIENT_CERT_HEADER
- 既定値 : (なし)
- 役割 : 前段のサーバー(nginx・ALBなど)が確認したクライアント証明書を受け取る、ヘッダーの名前です。値は、証明書のSHA-256のフィンガープリント、またはURLエンコードしたPEM(例：ALBのX-Amzn-Mtls-Clientcert)です。信頼するプロキシ(ADMIN_TRUST_PROXY_IPS)からのリクエストでのみ読み取ります。  
<span class="red">※前段のサーバーでは、このヘッダーを必ず上書きしてください(証明書を確認しなかった場合は空にします)。</span>

#### APIのContent-Typeを厳密に確認する
- 設定キー : EXMENT_API_STRICT_CONTENT_TYPE
- 既定値 : false
- 役割 : trueにすると、APIとMCPへのPOST・PUT・PATCHで、Content-Typeがapplication/json(添付ファイルのAPIでは、multipart/form-dataも可)以外の場合、415エラーになります。

#### APIのアクセス回数を処理の重さで数える
- 設定キー : EXMENT_API_RATE_COST
- 既定値 : false
- 役割 : trueの場合、APIのアクセス回数の上限を、処理の重さに応じたポイントで数えます(データ一覧は1＋50件ごとに1、など)。logの場合、上限はこれまでどおりで、ポイントも数え、ポイントで上限を超えたクライアントをログに記録します。falseの場合、すべての呼び出しを1回と数えます。

#### APIのアクセス回数上限の一時的な引き上げの最長時間
- 設定キー : EXMENT_API_RATE_RAISE_MAX_HOURS
- 既定値 : 24
- 役割 : 「API の上限の一時的な引き上げ」画面で、システム管理者がユーザーやAPIクライアントのアクセス回数の上限を引き上げられる、最長の時間(時間)です。

#### 一時的な引き上げで設定できる、1分あたりのアクセス回数の上限
- 設定キー : EXMENT_API_MAX_RATE_LIMIT_CEILING
- 既定値 : (なし。上限なし)
- 役割 : 「API の上限の一時的な引き上げ」で設定できる、1分あたりのアクセス回数の上限です。SaaSなどで、引き上げの範囲を制限する場合に使用します。

#### MCPで1回に返す件数
- 設定キー : EXMENT_MCP_MAX_ROWS
- 既定値 : 50
- 役割 : [MCPサーバー](/ja/mcp)の1回のツールの呼び出しで返す、データの最大件数です(100件まで)。

#### MCPの1分あたりの呼び出し回数
- 設定キー : EXMENT_MCP_CALLS_PER_MINUTE
- 既定値 : 60
- 役割 : 1人のユーザーが、1分間にMCPサーバーを呼び出せる回数の上限です。

#### MCPのデータ検索の最長時間(秒)
- 設定キー : EXMENT_MCP_SEARCH_SECONDS
- 既定値 : 0
- 役割 : MCPのsearch_dataでデータを読み込む最長の時間(秒)です。この時間を超えると、それまでに読み込んだデータと、続きを読むためのnext_cursorを返します。0の場合、制限はありません(PHPの実行時間のみ)。


### 一覧(グリッド)

#### 行クリック時の画面遷移無効
- 設定キー : EXMENT_GRIDROW_SELECT_DISABLED
- 既定値 : false
- 役割 : trueにすることで、一覧画面の行をクリックしたときの画面遷移が無効になります。

#### 行クリック時に編集画面遷移
- 設定キー : EXMENT_GRIDROW_SELECT_EDIT
- 既定値 : false
- 役割 : trueにすることで、一覧画面の行をクリックしたとき、データ編集画面に遷移します。（既定はデータ詳細画面です。）

#### カスタムデータの一覧画面での、表示件数の選択肢の設定
- 設定キー : EXMENT_GRID_PER_PAGES
- 既定値 : なし
- 役割 : カスタムデータの一覧画面での、表示件数の選択肢の設定値を入力してください。複数の場合はカンマ区切りにしてください。例：100,200,500,1000

#### カスタムデータのコピーリンクを表示する
- 設定キー : EXMENT_GRIDROW_SHOW_COPY_BUTTON
- 既定値 : false
- 役割 : trueにすることで、一覧画面の操作欄にコピーリンクを表示します。

#### 画面のデザイン
- 設定キー : EXMENT_UI_DESIGN
- 既定値 : なし
- 役割 : ログイン画面と管理画面のデザインを、サーバー側で固定します。「modern」(モダン)または「classic」(クラシック)を入力してください。設定した場合、[システム設定](/ja/system_setting?id=画面のデザイン)の「画面のデザイン」よりもこの値が優先され、システム設定画面では変更できなくなります。未設定の場合は、システム設定の「画面のデザイン」(初期値は「モダン」)に従います。

※v7.1.0より利用できます。

#### 一覧画面の列の最小幅(px)
- 設定キー : EXMENT_GRID_MIN_WIDTH
- 既定値 : 100
- 役割 : 一覧画面の列の、最小幅(px)の既定値です。

#### 一覧画面の列の最大幅(px)
- 設定キー : EXMENT_GRID_MAX_WIDTH
- 既定値 : 300
- 役割 : 一覧画面の列の、最大幅(px)の既定値です。

#### 一覧画面で表示する最大文字数
- 設定キー : EXMENT_GRID_MAX_LENGTH
- 既定値 : 50
- 役割 : 一覧画面で、1つの項目に表示する最大文字数です。この文字数を超える値は、超えた部分を省略し、末尾に「...」を付けて表示します。


### カスタムデータ

#### カスタムデータ画面の「テーブル詳細」ボタン非表示
- 設定キー : EXMENT_TABLE_BUTTON_DISABLED
- 既定値 : false
- 役割 : trueにすることで、カスタムデータ画面の「テーブル詳細」ボタンが非表示になります。

#### カスタムデータ画面の「テーブル詳細」ボタン非表示(ユーザーのみ)
- 設定キー : EXMENT_TABLE_BUTTON_DISABLED_USER
- 既定値 : false
- 役割 : trueにすることで、カスタムデータ画面の「テーブル詳細」ボタンが非表示になります。※一般ユーザーのみです。システム管理者、そのテーブルの管理者は表示されます。

#### カスタムデータ画面の「ビュー変更」ボタン非表示
- 設定キー : EXMENT_VIEW_BUTTON_DISABLED
- 既定値 : false
- 役割 : trueにすることで、カスタムデータ画面の「ビュー変更」ボタンが非表示になります。

#### カスタムデータ画面の「ビュー変更」ボタン非表示(ユーザーのみ)
- 設定キー : EXMENT_VIEW_BUTTON_DISABLED_USER
- 既定値 : false
- 役割 : trueにすることで、カスタムデータ画面の「ビュー変更」ボタンが非表示になります。※一般ユーザーのみです。システム管理者、そのテーブルの管理者は表示されます。

#### 「選択肢(他のテーブルへの参照)」「ユーザー」「組織」のデータ検索ダイアログ機能無効化
- 設定キー : EXMENT_SELECT_TABLE_MODAL_SEARCH_DISABLED
- 既定値 : false
- 役割 : trueにすることで、カスタムデータ入力画面で、「選択肢(他のテーブルへの参照)」「ユーザー」「組織」のデータ検索ダイアログ機能が無効化されます。

#### 「選択肢(他のテーブルへの参照)」「ユーザー」「組織」について、「選択肢を都度検索する」形式に切り替える件数
- 設定キー : EXMENT_SELECT_TABLE_LIMIT_COUNT
- 既定値 : 100
- 役割 : カスタムデータ新規作成・編集画面で、選択項目を「選択肢を都度検索する」形式に切り替える件数を設定します。  

#### カスタム列「エディター」の、画像アップロード機能を無効にする
- 設定キー : EXMENT_DIABLE_UPLOAD_IMAGES_EDITOR
- 既定値 : false
- 役割 : trueにすることで、カスタムデータ編集画面で、カスタム列「エディター」での画像アップロード機能を無効にします。

#### カスタムデータの添付ファイルで、1度にアップロードできるファイル数
- 設定キー : EXMENT_DOCUMENT_UPLOAD_MAX_COUNT
- 既定値 : 5
- 役割 : カスタムデータの添付ファイルのフォームで、1度にアップロードできる件数です。

#### コメントに貼り付けられる画像の最大サイズ
- 設定キー : EXMENT_COMMENT_IMAGE_MAX_SIZE_KB
- 既定値 : 10240
- 役割 : データのコメント欄に、貼り付け・ドラッグ＆ドロップできる画像（PNG・JPEG・GIF・WebP）の最大サイズ(KB)です。※v7.1.0より利用できます。

#### カスタムデータの詳細画面で、「読み取り専用」フィールドを表示しないようにする
- 設定キー : EXMENT_DISABLE_SHOW_FIELD_READONLY
- 既定値 : false
- 役割 : trueにすることで、カスタムデータの詳細画面で、「読み取り専用」に設定されている項目を非表示にします。

#### カスタムデータの詳細画面で、「表示専用」フィールドを表示しないようにする
- 設定キー : EXMENT_DISABLE_SHOW_FIELD_VIEWONLY
- 既定値 : false
- 役割 : trueにすることで、カスタムデータの詳細画面で、「表示専用」に設定されている項目を非表示にします。

#### カスタム列「複数行テキスト」「エディタ」の最大文字数
- 設定キー : EXMENT_CHAR_LENGTH_LIMIT_COUNT
- 既定値 : 63999
- 役割 : カスタム列「複数行テキスト」「エディタ」で入力できる最大文字数です。カスタム列「1行テキスト」の「最大文字数」に設定できる上限にもなります。

#### 論理削除を利用せず、常に物理削除を行う
- 設定キー : EXMENT_DELETE_FORCE_CUSTOM_VALUE
- 既定値 : false
- 役割 : trueにすることで、カスタムデータの論理削除を使用せず、常に物理削除を実施します。

#### カスタム列「複数行テキスト」の半角スペースの表示
- 設定キー : EXMENT_TEXTAREA_SPACE_TAG
- 既定値 : true
- 役割 : trueの場合、カスタム列「複数行テキスト」の値を一覧画面や詳細画面で表示する際に、半角スペースを、幅を持つタグに置き換えます。連続した半角スペースも、入力したとおりの幅で表示されます。falseの場合、置き換えを行いません。

#### 関連絞り込みの無効化
- 設定キー : SELECT_RELATION_LINKAGE_DISABLED
- 既定値 : false
- 役割 : trueにすることで、カスタムフォームの「関連絞り込み」(ある項目を選択したときに、他の項目の選択肢を絞り込む機能)を、すべてのフォームで無効にします。

#### 特定のテーブルでユーザービューを使用不可にする
- 設定キー : EXMENT_USERVIEW_UNAVAILABLE_TABLE
- 既定値 : (なし)
- 役割 : ユーザービューを使用不可にするテーブルの名前(英数字)を、カンマ区切りで記入します。(例：information,contract)記入したテーブルでは、システム設定でユーザービューを使用可能にしていても、ビューを作成・編集できるのは、テーブルの管理者など、システムビューの権限を持つユーザーのみになります。

#### カレンダービューの表示時、IDと各項目のデータも取得する
- 設定キー : EXMENT_CALENDAR_DATA_GET_VALUE
- 既定値 : false
- 役割 : trueにすることで、カスタムビューの表示時、IDと各項目のデータも取得するようにします。  
※[プラグイン(スクリプト)](/ja/plugin_quickstart_script)で、カスタムビューの表示を書き換える際に、各データの値を使用したい場合はtrueにしてください。

#### カレンダービューの最大取得件数
- 設定キー : EXMENT_CALENDAR_MAX_SIZE_COUNT
- 既定値 : 300
- 役割 : カレンダービューで、表示している期間のデータを取得する際の、最大件数です。

#### カンバンビューの最大表示件数
- 設定キー : EXMENT_KANBAN_MAX_SIZE_COUNT
- 既定値 : 300
- 役割 : [カンバンビュー](/ja/view_kanban)に表示するデータの最大件数の既定値です。新しくカンバンビューを作成する際の「最大表示件数」の初期値になります。  
※ビューの「最大表示件数」が設定されている場合、ビューの設定が優先されます。件数が多いと表示が遅くなります。

#### 「custom_value_(テーブル名)」クラスの位置
- 設定キー : EXMENT_SHOW_PAGE_CLASS_TYPE
- 既定値 : 1
- 役割 : 「custom_value_(テーブル名)」クラスの挿入位置を設定します。以下の中から選択してください。
    - 1 OR 設定無し: 添付ファイル、コメント等のオプション情報の親コンテナにクラスが設定される
    - 2 : カスタム列の項目を表示しているコンテナにクラスが設定される
    - 3 : 上記1と2の両方にクラスが設定される

#### 添付ファイルの以前の版を保持する数
- 設定キー : EXMENT_DOCUMENT_VERSION_LIMIT
- 既定値 : 10
- 役割 : 添付ファイルを差し替えた場合に、元のファイルを以前の版として保持する数(添付ファイルごと)です。超えた場合は、古い版から削除します。0の場合、保持しません。

#### 完全に削除したデータのアーカイブの保存日数
- 設定キー : EXMENT_DELETED_ARCHIVE_KEEP_DAYS
- 既定値 : 365
- 役割 : [ごみ箱](/ja/trash)から完全に削除したデータのアーカイブを保存する日数です。0の場合、削除しません。

#### 完全に削除したデータのアーカイブの保存先
- 設定キー : EXMENT_DELETED_ARCHIVE_DISK
- 既定値 : (なし)
- 役割 : アーカイブにコピーする添付ファイルの保存先(ディスク)です。未設定の場合は、添付ファイルと同じ保存先です。

#### 完全に削除したデータのアーカイブのフォルダー
- 設定キー : EXMENT_DELETED_ARCHIVE_FOLDER
- 既定値 : archives/deleted
- 役割 : アーカイブの保存先の中の、フォルダーの名前です。

#### 帳票に埋め込むフォント
- 設定キー : EXMENT_DOCUMENT_FONT_FILE
- 既定値 : (なし)
- 役割 : [帳票レイアウト](/ja/document_layout)で「"font": "embedded"」を指定したレイアウトが埋め込む、TrueTypeフォントのファイルです(使用する文字のみ埋め込みます)。未設定の場合は、PDFにフォントを埋め込まず、CIDフォント(cid0jp)を使用します。


### 組織設定

#### 組織一覧ページで階層表示を行う
- 設定キー : EXMENT_SHOW_ORGANIZATION_TREE
- 既定値 : false
- 役割 : trueにすることで、組織一覧ページで、組織を階層で表示できるようになります。

#### 組織の階層数
- 設定キー : EXMENT_ORGANIZATION_DEEPS
- 既定値 : 4
- 役割 : 親組織・子組織をたどる、階層数の上限です。権限の判定などで、この階層数まで、親組織・子組織を取得します。

### 並び順設定

#### ユーザー編集画面の所属組織設定の並び順
- 設定キー : EXMENT_SORT_ORG_BY_DEFAULT_VIEW
- 既定値 : false
- 役割 : trueにすることで、ユーザー編集画面の所属組織設定で組織の並び順を（組織の）既定ビューの並び順に合わせます。falseの場合はid順になります。

#### 役割グループ設定の並び順
- 設定キー : EXMENT_SORT_ROLE_GROUP_BY_ORDER
- 既定値 : false
- 役割 : trueにすることで、ユーザー編集画面や組織編集画面の役割グループ設定の並び順、及び役割グループ一覧画面の並び順を（役割グループの）表示順に合わせます。falseの場合はid順になります。

#### カスタムビューのソート順
- 設定キー : EXMENT_SORT_CUSTOM_VIEW_OPTIONS
- 既定値 : 0
- 役割 : カスタムビューメニューボタンに表示されるビューの並び順を設定します。以下の中から選択してください。  
0 : 第１キー：システムビュー／ユーザービュー、第２キー：ビューの種類、第３キー：id  
1 : 第１キー：システムビュー／ユーザービュー、第２キー：ビューの種類、第３キー：order   
2 : 第１キー：システムビュー／ユーザービュー、第２キー：order

### インポート・エクスポート

#### インポートの無効
- 設定キー : EXMENT_IMPORT_DISABLED
- 既定値 : false
- 役割 : trueにすることで、全テーブルの一覧画面で、データのインポート機能を非表示にします。

#### エクスポートの無効
- 設定キー : EXMENT_EXPORT_DISABLED
- 既定値 : false
- 役割 : trueにすることで、全テーブルの一覧画面で、データのエクスポート機能を非表示にします。

#### エクスポート(ビュー)の無効
- 設定キー : EXMENT_EXPORT_VIEW_DISABLED
- 既定値 : false
- 役割 : trueにすることで、全テーブルの一覧画面で、データのエクスポート(ビュー)機能を非表示にします。

#### csv形式によるインポート・エクスポートの無効
- 設定キー : EXMENT_IMPORT_EXPORT_DISABLED_CSV
- 既定値 : false
- 役割 : trueにすることで、全テーブルの一覧画面で、データのインポート・エクスポートボタンから、csv形式が表示されなくなります。

#### xlsx形式によるインポート・エクスポートの無効
- 設定キー : EXMENT_IMPORT_EXPORT_DISABLED_EXCEL
- 既定値 : false
- 役割 : trueにすることで、全テーブルの一覧画面で、データのインポート・エクスポートボタンから、xlsx形式が表示されなくなります。

#### csv形式のエクスポート時、BOMを追加
- 設定キー : EXMENT_EXPORT_APPEND_CSV_BOM
- 既定値 : false
- 役割 : trueにすることで、CSVデータのエクスポート時、BOMを追加します。(Excelで開いても文字化けが発生しません。)

#### 画面からのインポートの最大行数
- 設定キー : EXMENT_IMPORT_MAX_ROW_COUNT
- 既定値 : 5000
- 役割 : 画面からデータをインポートする際に、1度に取り込める最大行数です。この行数を超えるファイルは、エラーになります。  
※行数を増やすと、タイムアウトやメモリ不足が発生する場合があります。大量のデータを取り込む場合は、[大量データ投入](/ja/data_bulk_insert)をご検討ください。

#### 役割グループのインポート・エクスポートの有効化
- 設定キー : ROLE_GROUP_IMPORT_EXPORT
- 既定値 : false
- 役割 : trueにすることで、役割グループ設定画面で、データのインポート・エクスポートボタンが表示されます。  
※Exmentの権限管理について十分な知識がある方向けの拡張機能です。必ず事前にバックアップを取るなどして慎重に作業してください。

### ダッシュボード

#### ダッシュボード行数
- 設定キー : EXMENT_DASHBOARD_ROWS
- 既定値 : 4
- 役割 : ダッシュボードに配置できる行数を変更します。  


#### ダッシュボードの最新バージョン通知無効
- 設定キー : EXMENT_DISABLE_LATEST_VERSION_DASHBOARD
- 既定値 : false
- 役割 : trueにすることで、ダッシュボードに表示される、最新バージョン通知機能を無効にします。

#### 一覧ビューのグラフで読み込む最大行数
- 設定キー : EXMENT_CHART_LIST_MAX_ROWS
- 既定値 : 5000
- 役割 : 一覧ビューのグラフは、1行を1つの点として描きます。読み込む行数の上限で、超えた場合はその旨を表示します。0の場合、上限はありません。大きいテーブルのグラフは、集計ビューで作成してください。

#### グラフの集計結果を保持する時間(秒)
- 設定キー : EXMENT_DASHBOARD_CACHE_SECONDS
- 既定値 : 0
- 役割 : 集計ビューのグラフの集計結果を保持する時間(秒)です。0の場合、表示のたびに集計します。保持はユーザーごとで、データの保存・削除時には集計しなおします。

#### ダッシュボードのグラフ表示の色を変更
- 設定キー : EXMENT_CHART_BG_COLOR
- 既定値 : #FF6384,#36A2EB,#FFCE56,#339900,#FF6633,#CC0099
- 役割 : ダッシュボードに表示するグラフの色の種類を、カンマ区切りで変更できます。指定した色数を超えた件数のグラフを表示する場合は、循環して色を指定します。

※この設定は、v3.4.3より追加されています。v3.4.2以下でExmentのインストールを行ったユーザーは、上記の設定値が固定値になっています。  
変更する場合、"config/exment.php"ファイルを開き、以下の記載の変更を行ってください。  

``` php
///// from
    // 'chart_backgroundColor' => [
    //     "#FF6384",
    //     "#36A2EB",
    //     "#FFCE56",
    //     "#339900",
    //     "#ff6633",
    //     "#cc0099"
    // ],

///// to
    'chart_backgroundColor' => env('EXMENT_CHART_BG_COLOR', '#FF6384,#36A2EB,#FFCE56,#339900,#ff6633,#cc0099'),
```


### ファイル

#### 添付ファイルを、アップロード者以外が削除できないようにする
- 設定キー : EXMENT_FILE_DELETE_USERONLY
- 既定値 : false
- 役割 : trueにすることで、データ詳細画面でアップロードされているファイルは、アップロード者以外は削除できないようになります。

#### ファイルのドラッグ＆ドロップの無効
- 設定キー : EXMENT_FILE_DRAG_DROP_DISABLED
- 既定値 : false
- 役割 : trueにすることで、カスタム列のファイル・画像列などのドラッグ＆ドロップ表示項目を無効にします。

#### 「画面からの変更不可」で削除を禁止しているテーブルでも、添付ファイルを削除できるようにする
- 設定キー : EXMENT_ALLOW_DELETE_ATTACHMENT
- 既定値 : false
- 役割 : カスタムテーブル設定の「画面からの変更不可」で「削除」にチェックしているテーブルでは、通常、データ詳細画面の添付ファイルも削除できません。trueにすることで、このようなテーブルでも、データを編集できるユーザーは添付ファイルを削除できるようになります。

#### ファイルの保存先
- 設定キー : EXMENT_DRIVER_EXMENT、EXMENT_DRIVER_BACKUP、EXMENT_DRIVER_TEMPLATE、EXMENT_DRIVER_PLUGIN
- 既定値 : local
- 役割 : 添付ファイル、バックアップ、テンプレート、プラグインの保存先(ローカル、FTP、SFTP、Amazon S3、Azure Blobなど)を、それぞれ変更します。保存先ごとに必要な設定値(AWS_BUCKET_EXMENTなど)を含め、詳細は[こちら](/ja/additional_file_saveplace)をご確認ください。

#### 7-Zipのフォルダー(Windows)
- 設定キー : EXMENT_7ZIP_DIR
- 既定値 : C:\Program Files\7-Zip
- 役割 : Windowsのサーバーで、「メールの添付ファイル暗号化」(EXMENT_ARCHIVE_MAIL_ATTACHMENT)を使用する場合に、パスワード付きzipの作成に使用する、7-Zipのインストール先フォルダーです。「7z.exe」があるフォルダーを記入します。

#### 添付ファイルをクリックした時に、ブラウザ上で表示する拡張子の変更
- 設定キー : EXMENT_FILE_DOWNLOAD_INLINE_EXTENSIONS
- 既定値 : なし
- 役割 : 添付ファイルをクリックした時に、ブラウザ上で表示する拡張子を、ドットなしで、拡張子区切りで記載します。(例：png,jpg,gif)  
- その他特記事項 : ファイルクリックの挙動について、以前は全ファイルをブラウザ上で表示していましたが、[脆弱性の指摘](/ja/weakness/20200819_2)を受け、添付ファイルはダウンロードする形式にしています。  
上記のような背景がありますので、<span class="red">この設定は、自己責任でお願いします。</span>

#### ファイルダウンロード時の一時URLの有効期限
- 設定キー : EXMENT_FILE_DOWNLOAD_TEMPORARY_URL_MINUTES
- 既定値 : 15
- 役割 : [ファイルの保存先](/ja/additional_file_saveplace)をAmazon S3など、一時URL(署名付きURL)を発行できるストレージにした場合の、一時URLの有効期限(分)です。  
このようなストレージの場合、ファイルのダウンロード時は、ストレージの一時URLへリダイレクトされ、ブラウザがストレージから直接ファイルをダウンロードします。  
※有効期限はダウンロードの開始時に確認されるため、ダウンロード中に有効期限を過ぎても、ダウンロードは中断されません。ただし、通信エラーなどで中断したダウンロードを再開する場合、有効期限を過ぎていると失敗します。



#### クラウドストレージのファイルをサーバー経由で送るサイズの上限
- 設定キー : EXMENT_FILE_STREAM_MAX_BYTES
- 既定値 : 20971520 (20MB)
- 役割 : 添付ファイルのプレビューなど、画面のJavaScriptがクラウドストレージのファイルを読み込む場合、ストレージは画面からの読み込みを許可しない(CORS)ため、このサイズ(バイト)まではサーバーを経由して送ります。超えるファイルは、ストレージから直接送ります。0の場合、サーバーを経由しません。


### ファイル共有
[ファイル共有](/ja/file_server)の主な設定値(ワークスペースを作れる人、アップロードの上限、共有リンク、プレビュー、検索、操作の記録など)は、ファイル共有のページの「主な設定（.env）」をご確認ください。そのほかの設定値は、次のとおりです。

| 設定キー | 既定値 | 役割 |
|----|----|----|
| EXMENT_FILE_SERVER_REQUEST_MAX_FILES | 100 | 受け取り用のリンク1つで受け取れるファイル数(0は上限なし) |
| EXMENT_FILE_SERVER_REQUEST_MAX_BYTES | 1073741824 (1GB) | 受け取り用のリンク1つで受け取れる合計サイズ(バイト。0は上限なし) |
| EXMENT_FILE_SERVER_REQUEST_MAX_FILE_SIZE | 104857600 (100MB) | 受け取り用のリンクで受け取る1ファイルの最大サイズ(バイト。0は上限なし) |
| EXMENT_FILE_SERVER_REQUEST_DENY_EXTENSIONS | (なし) | 受け取り用のリンクで受け取らない拡張子(カンマ区切り)。未設定の場合は、Exmentの既定の一覧 |
| EXMENT_FILE_SERVER_REQUEST_ALLOW_EXTENSIONS | (なし) | 受け取り用のリンクで受け取る拡張子(カンマ区切り)。未設定の場合は、受け取らない拡張子以外すべて |
| EXMENT_FILE_SERVER_ZIP_MAX_BYTES | 2147483648 (2GB) | zipでダウンロードできるフォルダーの最大サイズ(バイト。0は上限なし) |
| EXMENT_FILE_SERVER_PREVIEW_MAX_PIXELS | 20000000 | サムネイルを作成する画像の最大ピクセル数(0は上限なし) |
| EXMENT_FILE_SERVER_PREVIEW_MAX_BYTES | 104857600 (100MB) | Imagick・LibreOfficeでプレビューを作成するファイルの最大サイズ(バイト。0は上限なし) |
| EXMENT_FILE_SERVER_SOFFICE_TIMEOUT | 120 | LibreOfficeでPDFに変換する際のタイムアウト(秒) |
| EXMENT_FILE_SERVER_SOFFICE_MAX_PDF_BYTES | 209715200 (200MB) | 変換サーバーから受け取るPDFの最大サイズ(バイト) |
| EXMENT_FILE_SERVER_TEXT_MAX_CHARS | 1000000 | 検索のために、1ファイルから取り出す最大文字数 |
| EXMENT_FILE_SERVER_TEXT_TIMEOUT | 120 | ファイルから文字を取り出す際のタイムアウト(秒) |
| EXMENT_FILE_SERVER_OCR_LANG | jpn+eng | OCR(tesseract)で使用する言語 |
| EXMENT_FILE_SERVER_OCR_MAX_PAGES | 10 | OCRで読み取るPDFの最大ページ数 |
| EXMENT_FILE_SERVER_MEILI_INDEX | exment_files | Meilisearchで検索する場合の、インデックス名 |
| EXMENT_FILE_SERVER_AUDIT_DAYS | 0 | 操作の記録を保存する日数(0はすべて保存) |
| EXMENT_FILE_SERVER_NOTIFY_MAIL | true | フォローのお知らせを、メールでも送信するか |


### バックアップ
[バックアップ・リストア](/ja/backup)の設定値です。

| 設定キー | 既定値 | 役割 |
|----|----|----|
| EXMENT_DB_DUMP_OPTIONS | (なし) | mysqldump(バックアップ)に追加するオプション(スペース区切り)。例：--skip-ssl-verify-server-cert |
| EXMENT_DB_RESTORE_OPTIONS | (なし) | mysql(リストア)に追加するオプション(スペース区切り) |
| EXMENT_BACKUP_EXCLUDE_DATA_TABLES | (なし) | データをバックアップしないテーブル(カンマ区切り。テーブルの定義はバックアップします)。郵便番号(postal_codes)は常に対象外 |
| EXMENT_BACKUP_USE_QUEUE | true | キューワーカーが動いている場合に、画面からのバックアップをキューで実行するか(リストアは常に、要求した処理の中で実行) |
| EXMENT_BACKUP_JOB_TIMEOUT | 21600 | キューで実行するバックアップの最長時間(秒) |
| EXMENT_BACKUP_STALE_MINUTES | 30 | 進行状況がこの時間(分)更新されない実行は、止まったものとみなし、別の実行を開始できる |
| EXMENT_BACKUP_KEEP_RUNS | 100 | 履歴に残す実行の数(ログを含む) |
| EXMENT_BACKUP_LOG_MAX_BYTES | 1048576 | 1回の実行のログの最大サイズ(バイト)。超えた後は、警告とエラーのみ記録 |
| EXMENT_BACKUP_NOTIFY | true | 結果をシステム管理者に知らせるか(通知アイコンとメール) |
| EXMENT_BACKUP_KEEP_SAFETY | 3 | リストアの前に自動で作成するバックアップを、保持する数 |
| EXMENT_BACKUP_SKIP_UNCHANGED | true | リストアで、サイズとハッシュが同じファイルは書き込みなおさない |
| EXMENT_BACKUP_LOW_FREE_BYTES | 1073741824 (1GB) | バックアップ先の空き容量がこれ(または最大のバックアップ2つ分)を下回ると、少ないと表示 |
| EXMENT_BACKUP_VERIFY | true | リストアの前に、バックアップを検証するか(sha256の確認と、すべての項目の読み込み) |


### 公開フォーム(Google reCAPTCHA)

#### Google reCAPTCHA v3のスコアのしきい値
- 設定キー : EXMENT_RECAPTCHA_V3_SCORE_THRESHOLD
- 既定値 : 0.5
- 役割 : [公開フォーム](/ja/publicform)でGoogle reCAPTCHA v3を使用する場合の、スコアのしきい値です。reCAPTCHA v3は、0.0(ボットの可能性が高い)～1.0(人間の可能性が高い)のスコアを返却し、スコアがこの値未満の場合、送信はエラーとなります。スパムの送信が続く場合は値を大きく、正規の利用者がエラーになる場合は値を小さくしてください。  
※システム設定画面で、Google reCAPTCHAに「V3」を選択している場合のみ使用されます。  
※0～1の範囲外の値を設定した場合、0.5として扱われます。

#### 公開フォームのフッターの「Powered by Exment」を非表示にする
- 設定キー : EXMENT_DISABLE_PUBLICFORM_USE_FOOTER_LABEL
- 既定値 : false
- 役割 : trueにすることで、公開フォームのフッターに表示される「Powered by Exment」を非表示にします。

#### 公開フォームAPIの「/publicformapi」URI変更
- 設定キー : EXMENT_PUBLICFORMAPI_ROUTE_PREFIX
- 既定値 : publicformapi
- 役割 : 公開フォームが内部で使用するAPI(選択肢の取得など)の、URLのパス名です。

#### Google reCAPTCHAの確認を行わないIPアドレス
- 設定キー : なし(「config/exment.php」の「recaptcha_skip_ips」で設定)
- 既定値 : [] (なし)
- 役割 : Google reCAPTCHAの確認を行わない、IPアドレスの一覧です。社内から公開フォームの動作確認を行う場合などに使用します。  
<span class="red">※ここに記入したIPアドレスからの送信は、reCAPTCHAの確認がすべて行われません。本番環境では、設定しないことを推奨します。</span>  
※この設定は「.env」では設定できません。"config/exment.php"ファイルを開き、以下のように記載してください。  
※Exment v6.x以前で、「config/no-captcha.php」の「skip-ips」を設定していた場合、v7.0.0以降は、この設定に記載しなおしてください。

``` php
    'recaptcha_skip_ips' => [
        '192.168.0.1',
    ],
```



### その他

#### 公開フォームで、カスタム列「選択肢(他のテーブルから選択)」「ユーザー」「組織」で、suuid(20桁のランダム文字列)でのみ初期値をセットできるようにする

- 設定キー : EXMENT_PUBLICFORM_URLPARAM_SUUID
- 既定値 ： false
- 役割 :詳細は[こちら](/ja/publicform)の「カスタム列「選択肢(他のテーブルから選択)」「ユーザー」「組織」で、suuid(20桁のランダム文字列)でのみ初期値をセットできるようにしたい場合」をご確認ください。


#### HTTPレスポンス内の改行コード削除
- 設定キー : EXMENT_REMOVE_RESPONSE_SPACE
- 既定値 : false
- 役割 : trueにすることで、レスポンス内の改行コードを削除します。

#### ユーザービュー無効

> v3.5.0より、システム設定画面から変更するように変更になりました。

#### ユーザーダッシュボード無効

> v3.5.0より、システム設定画面から変更するように変更になりました。

#### データ詳細画面で「隠しフィールド」を非表示にする
- 設定キー : EXMENT_HIDE_HIDDENFIELD
- 既定値 : true
- 役割 : trueにすることで、データ詳細画面で、フォーム設定で「隠しフィールド」になっているデータを非表示にします。

#### デモモード
- 設定キー : EXMENT_DEMO_MODE
- 既定値 : false
- 役割 : 管理者のログインを公開するデモサイト向けの設定です。trueにすると、システム管理者でも、サーバーでコードを動かす操作・サーバーや他のサイトを変える操作・外へ何かを送る操作・秘密の値が見える操作を止めます（プラグインのアップロードとコード編集、バックアップ、テンプレートのインポート、メール・ログイン・APIの設定、パスワードの変更など）。メールはログに書くだけになり、Slack・Teams・LINEのメッセージは送りません。画面の上に「デモ環境です」と表示します。コンソールのコマンド（cronでの夜間のリストアなど）は止めません。ふだんの運用の環境では設定しないでください。

※v7.1.0より利用できます。



#### 決まった時間の処理の履歴の件数
- 設定キー : EXMENT_SCHEDULED_JOBS_KEEP_RUNS
- 既定値 : 20
- 役割 : [決まった時間の処理](/ja/scheduled_jobs)画面で、処理ごとに保存する、直近の実行の件数です。

#### 決まった時間の処理の失敗を知らせる回数
- 設定キー : EXMENT_SCHEDULED_JOBS_ALERT_FAILURES
- 既定値 : 3
- 役割 : 処理がこの回数続けて失敗した場合、赤で表示し、システム管理者に1回知らせます(通知アイコンとメール)。


### デバッグ・開発者向け

#### エキスパートモード
- 設定キー : EXMENT_EXPART_MODE
- 既定値 ： false
- 役割 : trueにすることで、より柔軟で、システムに詳しい方向けの設定を行うことができるようになります。


#### デバッグモード(リクエスト値出力)
- 設定キー : EXMENT_DEBUG_MODE_REQUEST
- 既定値 ： false
- 役割 : trueにすることで、ExmentのWebサービスへのリクエスト値をログ出力します。  


#### デバッグモード(SQLログ出力)
- 設定キー : EXMENT_DEBUG_MODE_SQL
- 既定値 ： false
- 役割 : trueにすることで、ExmentでSQLを実行時、SQL文をログ出力することができます。※開発用です。


#### デバッグモード(SQLログ出力 - 関数表示)
- 設定キー : EXMENT_DEBUG_MODE_SQLFUNCTION
- 既定値 ： false
- 役割 : ExmentでSQLを実行時で、「EXMENT_DEBUG_MODE_SQL」がtrueのときに、trueにすることで、SQL文と同時に、呼び出し元の関数一覧をログ出力することができます。※開発用です。


#### デバッグモード(SQLログ出力 - 関数1つ表示)
- 設定キー : EXMENT_DEBUG_MODE_SQLFUNCTION1
- 既定値 : false
- 役割 : 「EXMENT_DEBUG_MODE_SQL」がtrueのときに、trueにすることで、SQL文と同時に、呼び出し元の関数を1つだけログに出力します。※開発用です。

#### デバッグモード(スケジューリングログ出力)
- 設定キー : EXMENT_DEBUG_MODE_SCHEDULE
- 既定値 ： false
- 役割 : スケジューリング実施時に、trueにすることで、スケジューリング定義や実行の途中経過を確認することができます。詳細は[こちら](/ja/additional_task_schedule)の「うまく動作しない場合の検証」をご確認ください。※検証用です。

### 二次元バーコード
#### ボタン表示名（日本語）
- 設定キー : EXMENT_TEXT_QR_BUTTON_JA
- 既定値 : 二次元バーコード
- 役割 : 二次元バーコード新規作成、二次元バーコードダウンロードの「二次元バーコード」の日本語表示名を設定します。

#### ボタン表示名（英語）
- 設定キー : EXMENT_TEXT_QR_BUTTON_EN
- 既定値 : 2D barcode
- 役割 : 二次元バーコード新規作成、二次元バーコードダウンロードの「二次元バーコード」の英語表示名を設定します。

### 二次元／JANバーコード
#### ボタン表示名（日本語）
- 設定キー : EXMENT_TEXT_SCAN_BUTTON_JA
- 既定値 : 二次元／JANバーコード
- 役割 : 二次元／JANバーコード読込ボタンの「二次元／JANバーコード」の日本語表示名を設定します。

#### ボタン表示名（英語）
- 設定キー : EXMENT_TEXT_SCAN_BUTTON_EN
- 既定値 : 2D barcode／JANcode
- 役割 : 二次元／JANバーコード読込ボタンの「二次元／JANバーコード」の英語表示名を設定します。