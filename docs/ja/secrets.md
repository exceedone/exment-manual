# 秘密の守り方（パスワード・鍵・APP_KEY）
データベースのパスワードや、暗号化に使う鍵などの「秘密」を、Exment がどう守るかと、サーバーを管理する人がすることを説明します。  
このページは、Exment のサーバーを管理する人のためのページです。

※この機能は、Exment v7.3.2 以降で使えます。  
※画面の「[機能の管理](/ja/feature)」で切りかえるものはありません。バックアップの動きは、v7.3.2 にすると変わります。サービスから秘密を読むことと、APP_KEY の入れかえは、設定やコマンドで使うときだけ動きます。

| したいこと | 見るところ |
|---|---|
| バックアップに何が入るか知りたい | バックアップと秘密 |
| 別のサーバーへリストアする | 別のサーバーへリストアするとき |
| DB のパスワードなどを .env に書かずに、秘密のサービスに置く | サーバーの秘密をサービスから読む |
| APP_KEY を新しいものに入れかえる | APP_KEY を入れかえる |
| プラグインを作っている | [プラグインの秘密と APP_KEY](/ja/plugin_app_key) |

## バックアップと秘密
### バックアップに入らない秘密
[バックアップ](/ja/backup)の「設定ファイル」には、`.env` の `EXMENT_` で始まる設定と、`APP_KEY`・`APP_LOCALE`・`APP_TIMEZONE` が入ります。  
v7.3.2 から、`EXMENT_` で始まる設定のうち、秘密はバックアップに入れません。名前が次で終わるものです。

| 名前の終わり | 例 |
|---|---|
| `_KEYS`・`_API_KEY`・`_SECRET_KEY`・`_ACCESS_KEY`・`_PRIVATE_KEY`・`_SIGNING_KEY` | `EXMENT_LOG_INTEGRITY_KEYS` |
| `_SECRET`・`_SECRETS` | |
| `_PASSWORD`・`_PASS` | |
| `_TOKEN` | |
| `_CREDENTIAL`・`_CREDENTIALS` | |

- `_KEY` だけで終わる名前（例：`EXMENT_DATA_KEY_VAULT_KEY`）は、多くは鍵の「名前」なので、バックアップに入ります。
- `EXMENT_API_KEY_MAX_DAYS` のような、ただの設定もバックアップに入ります。
- 暗号化した列の鍵（`DATA_ENCRYPTION_KEYS`）は、前の版から、バックアップに入りません。
- 入れなかった秘密の「名前」だけを、バックアップの中の `.env.left-out` というファイルに書きます。値は書きません。

### APP_KEY はバックアップに入ります
`APP_KEY` は、「設定ファイル」を選ぶと、今までどおりバックアップに入ります。二要素認証の鍵、SSO・LDAP の秘密、パスワードの列、共有リンクなど、`APP_KEY` で暗号にしている値があるからです。`APP_KEY` がないと、別のサーバーでこれらを読めません。

- バックアップの zip と、データベースの両方があれば、`APP_KEY` で暗号にした値を読めます。バックアップは、データベースと同じくらい大切に置いてください。
- バックアップには、`APP_KEY` そのものでなく、`APP_KEY` の「しるし」（SHA-256 の最初の 12 文字）も書きます。リストアのときに、`APP_KEY` が同じかを確かめるためです。

### データベースのパスワードの渡し方
バックアップとリストアで `mysqldump`・`mysql` を動かすとき、パスワードをコマンドの引数に入れません。PHP を動かすユーザーだけが読める一時ファイルに書いて、`--defaults-extra-file` で渡します。このファイルは、コマンドが終わると（失敗しても）消します。  
パスワードが空のときは、ファイルを作りません。

## 別のサーバーへリストアするとき
秘密はバックアップに入らないので、リストアする先のサーバーの `.env` に、自分で入れてください。

1. リストアする先のサーバーの `.env` に、秘密（`EXMENT_` の鍵・パスワード・トークンなど）を入れます。
2. [リストア](/ja/backup?id=リストア)をします。
3. リストアの警告を見ます。次のような警告が出たら、`.env` を直します。

| 警告 | すること |
|---|---|
| バックアップに入っていない秘密で、このサーバーの .env にないものがあります：（名前）。… | 出た名前の秘密を `.env` に入れます。入れないと、その秘密を使う機能が動かないことがあります |
| APP_KEY がバックアップを取ったサイトのものと違います。… | バックアップを取ったサイトの `APP_KEY` を `.env` に入れます |

- どちらかの警告が出たリストアは、「成功」でなく「警告」で終わります。画面から戻したときは、終わりの画面に「一部の値が読めないかもしれません」と、はっきり出ます。足りない秘密の名前などは、サインインしたあと、バックアップの履歴とログで見られます。
- `.env` にあれば、`export NAME=...` の形でも、サーバーの環境変数でも「ある」とみなします。空の値や、コメントにした行は「ない」とみなします。
- 「設定ファイル」を入れずにバックアップしたときも、`APP_KEY` が違えば警告が出ます。
- v7.3.2 より前に取ったバックアップには、名前の一覧も `APP_KEY` のしるしもないので、警告は出ません。
- 下の「サーバーの秘密をサービスから読む」の `SECRETS_VAULT_TOKEN` は `EXMENT_` で始まらないので、バックアップに入らず、警告の一覧にも出ません。リストアする先でも、自分で入れてください。

![リストアの終わりの画面と履歴（警告）](img/secrets/s01c_restore_done_screen.png)
![リストアの終わりの画面と履歴（警告）](img/secrets/s01a_restore_history_row.png)

## サーバーの秘密をサービスから読む
データベースのパスワードなど、サーバーの秘密は、ふつうは `.env` に書きます。v7.3.2 から、秘密を「秘密のサービス」に置いて、Exment が起きるときにそこから読めます。使えるサービスは、AWS Secrets Manager と HashiCorp Vault です。

- はじめは `.env` から読みます（`EXMENT_SECRETS_PROVIDER=env`）。設定しなければ、何も変わりません。
- 設定は、サーバーの `.env`（か環境変数）に書きます。画面では設定しません。

### サービスから読める秘密
サービスの秘密に、次の名前で値を入れます。見つかった名前だけ、`.env` の値の代わりに使います。

| 名前 | 使うところ |
|---|---|
| `DB_PASSWORD` | データベースのパスワード |
| `MAIL_PASSWORD` | メール（SMTP）のパスワード |
| `REDIS_PASSWORD` | Redis のパスワード |
| `DATA_ENCRYPTION_KEYS` | 暗号化した列の鍵 |
| `EXMENT_LOG_INTEGRITY_KEYS` | ログの改ざんを見つけるための鍵 |
| `AWS_SECRET_ACCESS_KEY` | S3 に置くときのシークレットキー |

- 名前は大文字（英字・数字・`_`）で、値は文字か数字のものだけ読みます。
- サービスにない名前は、`.env` の値のままです。
- サービスの値が空のときも、`.env` の値のままです。
- `APP_KEY` は、サービスから読みません。
- ほかの名前を足すときは、`.env` に `EXMENT_SECRETS_MAP="NAME:setting.key,NAME2:setting.key2"` の形で書きます。1 つの名前を 2 つの設定に使うときは、その名前を 2 回書きます。`config/exment.php` を変える必要はありません。

    ```
    EXMENT_SECRETS_MAP="SMS_TOKEN:services.sms.token"
    ```

    - 名前は、大文字の英字・数字・`_` で書きます。
    - 設定のキーには、`.` を 1 つ以上ふくめます。
    - 秘密そのものの設定（`exment.secrets.*`）は、ここでは決められません。
    - SaaS（サーバーを運営する会社が管理するサービス）では、運営する会社の設定です。

### AWS Secrets Manager を使う
1. Secrets Manager に秘密を 1 つ作り、値（SecretString）を JSON にします。

```json
{"DB_PASSWORD": "(データベースのパスワード)", "MAIL_PASSWORD": "(メールのパスワード)"}
```

2. サーバーに AWS SDK を入れます。

```
composer require aws/aws-sdk-php
```

3. サーバーのロール（IAM ロール）で、その秘密を読めるようにします（`secretsmanager:GetSecretValue`）。アクセスキーを `.env` に書く必要はありません。
4. `.env` に書きます。

```
EXMENT_SECRETS_PROVIDER=aws_secrets_manager
EXMENT_SECRETS_ID=(秘密の名前か ARN)
EXMENT_SECRETS_AWS_REGION=ap-northeast-1
```

- `EXMENT_SECRETS_AWS_REGION` が空のときは、`AWS_DEFAULT_REGION` を使います。

### HashiCorp Vault を使う
1. Vault の KV（バージョン 2）に、秘密を作ります。キーは上の表の名前です。
2. `.env` に書きます。

```
EXMENT_SECRETS_PROVIDER=vault
EXMENT_SECRETS_VAULT_ADDR=https://(Vault のアドレス):8200
EXMENT_SECRETS_VAULT_MOUNT=secret
EXMENT_SECRETS_VAULT_PATH=(秘密のパス。例：exment/prod)
EXMENT_SECRETS_VAULT_NAMESPACE=
SECRETS_VAULT_TOKEN=(Vault のトークン)
```

- `EXMENT_SECRETS_VAULT_MOUNT` を書かないときは `secret` です。
- `EXMENT_SECRETS_VAULT_NAMESPACE` は、名前空間を使うときだけ書きます。
- `EXMENT_SECRETS_VAULT_ADDR` は `https` にします。`http` は、同じサーバー（`127.0.0.1`・`::1`・`localhost`）のときだけ使えます。
- Vault がほかの場所へ転送（リダイレクト）しても、ついていきません。
- トークンの名前 `SECRETS_VAULT_TOKEN` は `EXMENT_` で始まらないので、バックアップに入りません。

### 読めないとき・速さ
- サービスにつながらないときは、`.env` の値のまま動きます。`.env` が空なら、データベースやメールが使えません。そのあと 60 秒は、サービスに聞き直しません。
- 読んだ値は、メモリーだけに持ちます。APCu があるときは、300 秒のあいだ APCu にも持ちます（`EXMENT_SECRETS_CACHE_SECONDS` で変えられます。0 なら持ちません）。APCu には、`APP_KEY` で暗号にして置きます。
- [セキュリティチェック](/ja/security_check)の「サーバーの秘密の置き場所」で、今読めるかを確かめられます。

| 結果 | 意味 |
|---|---|
| OK | 読めて、Exment が使う名前がある。`.env` から読む設定（初期値）のときも OK |
| 警告 | 読めるが、Exment が使う名前（`DB_PASSWORD` など）が 1 つもない |
| NG | 読めない。理由も出ます |

![セキュリティチェックの「サーバーの秘密の置き場所」](img/secrets/s02_security_check_row.png)

### 設定のキャッシュ（config:cache）
`php artisan config:cache` で作る設定のキャッシュには、サービスから読んだ秘密を書きません。

- `config:cache`・`optimize`・`config:show` を動かしているあいだは、サービスの秘密を使いません。
- キャッシュがあるときも、Exment が起きるたびに、メモリーの中でサービスの秘密を使います。

## インストールのときの APP_KEY（v8.0.0 以降）
- インストール（セットアップの画面と `php artisan exment:install`）は、`.env` の `APP_KEY` が空か、古いダウンロードの zip に入っていたキーのときに、新しい `APP_KEY` を作ります。インストールが済んだサイトは変えません。
- `APP_KEY` が配ったキーのままのサイトでは、システム管理者に、ダッシュボードと[セキュリティチェック](/ja/security_check)で警告と手順を出します。手順：バックアップを取り（`php artisan exment:backup`）、`php artisan exment:app-key rotate` と `php artisan exment:app-key migrate` を実行します。`php artisan exment:app-key status` で残りがなくなったら、`php artisan exment:app-key forget-previous` を実行します。全員がログインし直します。くわしくは下の「APP_KEY を入れかえる」をご覧ください。

## APP_KEY を入れかえる
`APP_KEY` を知っている人が変わったときや、決まりで定期的に変えるときは、`php artisan exment:app-key` で入れかえます。  
`php artisan key:generate` で `APP_KEY` だけを変えると、前の `APP_KEY` で暗号にした値が読めなくなります。`exment:app-key` は、前の `APP_KEY` も読めるようにしたまま、値を新しい鍵へ移します。

### コマンド
Exment のフォルダーで実行します。

| コマンド | すること |
|---|---|
| `php artisan exment:app-key status` | 種類ごとに、今の形の値・移す値・読めない値・移せなかった値の数を出します。何も変えません。`exment:app-key` だけでも同じです |
| `php artisan exment:app-key migrate --dry-run` | 移す値を数えるだけです。何も変えません |
| `php artisan exment:app-key migrate` | 値を今の鍵へ移します。7 日以内のバックアップが要ります |
| `php artisan exment:app-key migrate --seconds=600` | 600 秒たったら止めます。次に動かすと、止めたところから続けます（`0` は止めません。初期値は `0`） |
| `php artisan exment:app-key rotate` | 新しい `APP_KEY` を作ります。前の `APP_KEY` は `APP_PREVIOUS_KEYS` の先頭に入れます。7 日以内のバックアップが要ります |
| `php artisan exment:app-key forget-previous` | `APP_PREVIOUS_KEYS` を消します。前の鍵が要らなくなったときだけ動きます。`storage/app/exment/app_key/` の `.env` の写しも消します |
| `php artisan exment:app-key rollback` | `APP_KEY` を、`APP_PREVIOUS_KEYS` の先頭の鍵に戻します |

- `APP_PREVIOUS_KEYS` は、前の `APP_KEY` をカンマで区切って並べたものです。ここにある鍵でも、値を読めます。
- `rotate`・`forget-previous`・`rollback` は、`.env` を書きかえる前に、`.env` の写しを `storage/app/exment/app_key/` に残します（作ったときから、PHP のユーザーだけが読めるファイルです）。
- 写しには前の鍵が入っています。そのため `forget-previous` は、終わるときに、このフォルダーの写しを全部消します。
- `.env` を書きかえると、設定のキャッシュ（`bootstrap/cache/config.php`）を消します。キャッシュを使うサイトでは、終わってからもう一度 `php artisan config:cache` を実行します。

### 7 日以内のバックアップ
`migrate` と `rotate` は、7 日以内のバックアップがないと、何も変えずに止まります（「No backup made in the last 7 days: make one first ...」）。入れかえを間違えると、どの鍵でも読めない値が残るからです。このしばりを外す方法はありません。  
数えるバックアップは、次のどちらかです。

- Exment のバックアップ（画面・コマンド・自動）で、成功したもの。警告つきで終わったものは数えません。
- サーバーが自分で取ったバックアップ（データベースのスナップショットなど）。サーバーの管理者が、`.env` の `EXMENT_APPKEY_EXTERNAL_BACKUP_CONFIRMED_AT` に、バックアップを確かめた時刻を書きます（例：`2026-12-01 10:00`）。7 日より前の時刻、先の時刻、時刻でない値は数えません。

```
php artisan exment:backup
```

### すすめる手順
1. バックアップを取ります（`php artisan exment:backup`）。
2. `APP_KEY` を入れかえます。

```
php artisan exment:app-key rotate
```

3. キューのワーカーを再起動します。設定のキャッシュを使っているときは、PHP-FPM も再起動します。

```
php artisan queue:restart
```

4. 移す値の数を見てから、値を移します。動かしているあいだは、[メンテナンスモード](/ja/maintenance)にするのがおすすめです。

```
php artisan exment:maintenance on
php artisan exment:app-key migrate --dry-run
php artisan exment:app-key migrate
php artisan exment:maintenance off
```

5. 残りを確かめます。「to move」（移す値）が全部 0 になるまで、4. をくり返します。「failed」が 0 でないときは、ログを見て直します。

```
php artisan exment:app-key status
```

6. 前の鍵を消します。

```
php artisan exment:app-key forget-previous
```

- Web サーバーが何台もあるときや、キューのワーカーを別のサーバーで動かしているときは、どのサーバーの `.env` も同じにします（同じ `APP_KEY` と `APP_PREVIOUS_KEYS`。[冗長化](/ja/redundant)）。`rotate`・`forget-previous`・`rollback` は、終わったときにこのことを知らせます。
- [Meilisearch](/ja/additional_meilisearch) を使っているときも、そのまま使えます。インデックスの持ち主のしるしは `APP_KEY` から作りますが、前の鍵（`APP_PREVIOUS_KEYS`）で作ったしるしは、この Exment のものとして、今の鍵で作りなおします（`migrate` のときにも作りなおします）。
- ログの IP アドレスを「ハッシュ」で残しているときは、鍵を変えた前と後で、同じ IP アドレスでも別の値になります（前の記録と並べて、同じ人かどうかは見分けられなくなります）。

### status の見方

```
php artisan exment:app-key status
```

| 列 | 意味 |
|---|---|
| kind | 値の種類 |
| the way of now | 今の形の値（そのままでよい） |
| to move | 移す値。古い形の値や、前の `APP_KEY` でしか読めない値 |
| not read | どの鍵でも読めない値。`migrate` はそのまま残します |
| failed | 移せなかった値。前の鍵では読めたが、新しく書いた値が元と同じにならなかったもの、またはプラグインの処理でエラーが出たもの。前の鍵が要ります。どのプラグインかはログに出ます |

| 種類（kind） | 値 |
|---|---|
| `system` | パスワードのシステム設定 |
| `auth2fa` | 二要素認証の鍵 |
| `login_settings` | ログイン設定（SAML）の証明書と秘密鍵 |
| `notify` | 通知の Webhook の秘密と Chatwork のトークン |
| `sync` | データ同期のつながりの秘密 |
| `share_links` | ファイル共有のリンク |
| `failed_mails` | 送れなかったメール |
| `plugins` | プラグインの設定の中の、暗号にした値 |
| `log_archives` | ログのアーカイブの、暗号にした行 |
| `plugin_tables` | プラグインが自分のテーブルに置いた秘密（プラグインが教えるもの） |

- 暗号化した列の鍵（`DATA_ENCRYPTION_KEYS`）があるサイトでは、秘密を列の鍵で暗号にするのが「今の形」です。ないサイトでは、今の `APP_KEY` です。
- `plugins` と `log_archives` は、形を変えずに、今の `APP_KEY` で暗号にしなおします。プラグインが自分で `decrypt()` して読むことがあるからです。
- 自分の秘密を教えないプラグインは「Plugins not checked」に名前が出ます。そのプラグインがあるあいだは、`forget-previous` を使えません。プラグインを作る人は、[プラグインの秘密と APP_KEY](/ja/plugin_app_key) を見てください。

### migrate のしくみ
- 値を 1 つずつ読み、今の形で暗号にし、もう一度読んで同じかを確かめてから保存します。
- どこまで進んだかを残します。止まっても（`--seconds`・エラー・プロセスが止まった）、次は続きからです。全部終わると、記録を消します。
- 読めない値は、そのまま残して数えます。
- 移せなかった値（failed）は、書きかえずに数えます。`migrate` の表の「failed (need the key before; see the log)」に出ます。ログを見て、直してからもう一度動かします。
- 保存の前にもう一度読み、そのあいだに変わった値は書きかえません。その値は、次に動かしたときに移します。
- 終わったときに前の鍵が要る値が残っていると、「… value(s) still need a key APP_KEY had before: keep APP_PREVIOUS_KEYS …」と出ます。

### forget-previous が止まるとき
`forget-previous` は、次のときは何も変えずに止まります。このしばりを外す方法はありません。

| 出るメッセージ | すること |
|---|---|
| `APP_PREVIOUS_KEYS is empty: nothing to forget.` | 消す鍵がありません |
| `… value(s) failed to move (read with a key before only, or a plugin failed; see the log): they would be lost.` | 前の鍵を消すと、その値がなくなります。ログを見て直し、`status` の「failed」を 0 にします |
| `… value(s) still need a key APP_KEY had before: run exment:app-key migrate first.` | `migrate` をして、`status` の「to move」を 0 にします |
| `Plugins not checked (their own secrets are not known): …` | 名前の出たプラグインを新しい版にするか、プラグインを作った人に聞きます |

### 元に戻す（rollback）

```
php artisan exment:app-key rollback
```

- `APP_KEY` を `APP_PREVIOUS_KEYS` の先頭の鍵に戻します。今の `APP_KEY` は `APP_PREVIOUS_KEYS` の先頭に入れるので、新しい鍵で書いた値も読めます。
- `APP_PREVIOUS_KEYS` が空のときは使えません。そのときは、`storage/app/exment/app_key/` に残した `.env` の写しを見て、手で戻します。`forget-previous` のあとは写しも消えているので、戻せません。
- 戻したあとも、手順の 3. のように、キューのワーカーなどを再起動します。

### PHP が .env を書けないサイト
クラウドのサービスなど、PHP が `.env` を書けないサイトでは、`rotate`・`forget-previous`・`rollback` は何も変えずに止まります（「.env cannot be written by PHP here ...」）。サーバーの管理者が、`.env` を書きかえます。

1. 新しい鍵を作ります（`.env` は変わりません）。

```
php artisan key:generate --show
```

2. `.env` を、次のようにします。

```
APP_KEY=(新しい鍵)
APP_PREVIOUS_KEYS=(前の APP_KEY)
```

3. あとは、「すすめる手順」の 3. からと同じです。`migrate` と `status` は、PHP が `.env` を書けなくても使えます。
4. 前の鍵が要らなくなったら（`status` の「to move」と「failed」が 0 で、「Plugins not checked」が出ないとき）、`.env` から `APP_PREVIOUS_KEYS` を消します。

- サーバーが自分でバックアップを取るときは、`EXMENT_APPKEY_EXTERNAL_BACKUP_CONFIRMED_AT` で知らせます（上の「7 日以内のバックアップ」）。

## よくある問題
| こまったこと | 見るところ |
|---|---|
| リストアのあと、二要素認証やSSOが使えない | `APP_KEY` が違います。バックアップを取ったサイトの `APP_KEY` を `.env` に入れます |
| リストアのあと、一部の機能が動かない | リストアの警告に出た名前の秘密を、`.env` に入れます |
| `migrate`・`rotate` が「No backup made in the last 7 days」で止まる | バックアップを取ってから、もう一度実行します |
| `forget-previous` が止まる | 上の「forget-previous が止まるとき」 |
| 二要素認証の鍵が読めないと出る | 管理者が、そのユーザーの二要素認証を設定しなおしてもらいます（登録の画面で新しい鍵ができます） |
| セキュリティチェックの「サーバーの秘密の置き場所」が NG | 出た理由を見て、`EXMENT_SECRETS_*` の設定と、サービスにつながるかを確かめます |

## 次のページ
- [バックアップ・リストア](/ja/backup)
- [セキュリティチェック](/ja/security_check)
- [プラグインの秘密と APP_KEY](/ja/plugin_app_key)
- [秘密が漏れたかもしれないときの手順](/ja/secret_leak)
