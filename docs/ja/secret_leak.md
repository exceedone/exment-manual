# 秘密が漏れたかもしれないときの手順
パスワードや鍵などの「秘密」が漏れたかもしれないときに、サーバーを管理する人がすることを、順にまとめます。  
このページは、Exment のサーバーを管理する人と、システム管理者のためのページです。

※コマンドの一部（`exment:app-key`）は、Exment v7.3.3 以降で使えます。ログの管理・暗号化の列は v7.3.0 以降です。古い版のときは、先に[アップデート](/ja/update)を考えてください。  
※漏れたかどうかがはっきりしないときも、「漏れた」として進めるのがおすすめです。秘密を入れかえても、困ることはほとんどありません。

<figure class="dg" data-dg="secret_leak" role="group" aria-label="秘密が漏れたかもしれないときの流れ">
<div class="dg-row">
<div class="dg-node c-amber"><i class="dg-n corner">1</i><i class="dg-i i-warn"></i><div class="dg-t"><b>止める</b><small>メンテナンスモード</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue main"><i class="dg-n corner">2</i><i class="dg-i i-key"></i><div class="dg-t"><b>入れかえる</b><small>鍵・パスワード</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue"><i class="dg-n corner">3</i><i class="dg-i i-search"></i><div class="dg-t"><b>確かめる</b><small>ログ</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-gray"><i class="dg-n corner">4</i><i class="dg-i i-box"></i><div class="dg-t"><b>片づける</b><small>キャッシュ・バックアップ</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-n corner">5</i><i class="dg-i i-bell"></i><div class="dg-t"><b>知らせる</b><small>使う人・記録</small></div></div>
</div>
<figcaption>止める、入れかえる、ログで確かめる、キャッシュとバックアップを片づける、知らせて記録する</figcaption>
</figure>

| したいこと | 見るところ |
|---|---|
| どれが秘密か知りたい | Exment の秘密 |
| すぐに使えないようにする | 1. まず止める |
| 鍵やパスワードを入れかえる | 2. 秘密を入れかえる |
| 使われたかを調べる | 3. ログで確かめる |
| 入れかえを効かせる | 4. キャッシュと動いている処理 |
| バックアップをどうするか | 5. バックアップ |
| 使う人に知らせる | 6. 知らせる・記録する |

## Exment の秘密
次のものが漏れたら、入れかえます。

| 秘密 | 置き場所 | 漏れると | 入れかえ方 |
|---|---|---|---|
| `APP_KEY` | `.env` | `APP_KEY` で暗号にした値（二段階認証の鍵、SSO・LDAP の秘密、パスワードのシステム設定、共有リンクなど）と、Cookie を作れる | 下の「APP_KEY」 |
| `DATA_ENCRYPTION_KEYS`（暗号化の列の鍵） | `.env`、または鍵のサービス | [暗号化の列](/ja/column_encrypted)の値を読める | 下の「暗号化の列の鍵」 |
| データベースのパスワード（`DB_PASSWORD`） | `.env`、または秘密のサービス | データベースのすべて | 下の「データベースのパスワード」 |
| メールのパスワード（`MAIL_PASSWORD`・メール送信設定） | `.env`、または画面 | サイトのアドレスからメールを送れる | 下の「メール」 |
| メールの OAuth のクライアントシークレット | 「メールの OAuth 認証」の画面 | 同上 | 下の「メール」 |
| SSO（OAuth・SAML・LDAP）の秘密 | ログイン設定の画面 | IdP によっては、ほかのアプリにも入れる | 下の「SSO」 |
| API の OAuth のクライアントシークレット・API キー | 「API設定」の画面 | プログラムから Exment を使える | 下の「API」 |
| ユーザーの API キー（`exk_...`） | 各ユーザーが作る | そのユーザーの権限で API・MCP を使える | 下の「API」 |
| 通知・データ同期・プラグインの秘密（Webhook の秘密、Chatwork のトークン、LINE WORKS の秘密鍵、つながる先の鍵など） | それぞれの設定の画面 | つながる先のサービスを使える | 下の「通知・データ同期・プラグイン」 |
| そのほかのサーバーの秘密（`REDIS_PASSWORD`、S3 の `AWS_SECRET_ACCESS_KEY`、`EXMENT_LOG_INTEGRITY_KEYS`、秘密のサービスのトークンなど） | `.env`、または秘密のサービス | それぞれ | 下の「そのほかのサーバーの秘密」 |
| バックアップの zip | `storage/app/backup/list`、ダウンロードした写し | データベースの中身と `APP_KEY` | 下の「5. バックアップ」 |
| ユーザーのパスワード | データベース（ハッシュ） | そのユーザーでログインできる | 下の「ユーザーのパスワード」 |

- `.env` が漏れたときは、`.env` にある秘密を全部入れかえます。
- サーバーそのものに入られたかもしれないときは、サーバーにある秘密を全部入れかえます。鍵のサービス（AWS KMS など）に置いた鍵も、そのサーバーからは使えたので、入れかえの対象です（[暗号化の鍵の置き場所](/ja/data_key_provider)）。
- 秘密の置き場所と守り方は、[秘密の守り方](/ja/secrets)を見てください。

## 1. まず止める
広がりを止めます。どれが漏れたか分からないときや、サイトに入られたかもしれないときは、[メンテナンスモード](/ja/maintenance)にします。

```
php artisan exment:maintenance on --api=stop --message="点検のため、一時的に使えません。"
```

- 入れるのは、システム管理者・メンテナンスを始めた人・「アクセスを許可する IP アドレス」だけです。ログイン中のほかのユーザーはログアウトされます。
- `--api=stop` で、API（OAuth・API キー）も止めます。初期値の `admin` では、システム管理者の API は動きます。
- 公開フォーム・共有リンクなども止めます（`--keep-public` を付けると止めません）。
- 機能の管理で「メンテナンスモード」を使っていないときは、コマンドが止まります。画面で「使う」にするか、サーバーを管理する人が `--operator --allow-admins` を付けて動かします（`--allow-admins` がないと、システム管理者も入れません）。
- API だけを止めるときは、システム設定の「APIを使用する」を NO にする方法もあります。

止める前に、あとで調べるための写しを残します。

- ログ：「ログの管理」からダウンロード（システム管理者）、`storage/logs`、Web サーバーのアクセスログ
- サーバー：クラウドのときは、ディスクのスナップショット
- 写しには秘密や個人の情報が入ります。関係する人だけが見られる場所に置きます。

## 2. 秘密を入れかえる
漏れたかもしれない秘密を、新しい値に入れかえます。入れかえる前に、バックアップを取ります（`php artisan exment:backup`）。`APP_KEY` の入れかえは、7 日以内のバックアップがないと止まります。

### APP_KEY
`php artisan key:generate` で `APP_KEY` だけを変えないでください。前の `APP_KEY` で暗号にした値が読めなくなります。`exment:app-key` で入れかえます。くわしくは[秘密の守り方](/ja/secrets?id=app_key-を入れかえる)を見てください。

```
php artisan exment:backup
php artisan exment:app-key rotate
php artisan queue:restart
php artisan exment:app-key migrate --dry-run
php artisan exment:app-key migrate
php artisan exment:app-key status
php artisan exment:app-key forget-previous
```

- `rotate` のあと、前の `APP_KEY` は `APP_PREVIOUS_KEYS` に残ります。残っているあいだは、前の鍵で作った値（Cookie など）も受けつけます。漏れたときは、`migrate` と `forget-previous` まで、早めに終えてください。
- `status` の「to move」と「failed」が 0 になってから `forget-previous` を動かします。
- Web サーバーが何台もあるときは、どのサーバーの `.env` も同じにします。
- `APP_KEY` とデータベースの両方が漏れたかもしれないときは、`APP_KEY` で暗号にしていた値も漏れたと考えます。入れかえたあと、その値も作りなおします（二段階認証は登録しなおし、SSO・LDAP・通知などの秘密は下のとおり作りなおし）。

### 暗号化の列の鍵
[暗号化の列](/ja/column_encrypted)の鍵（`DATA_ENCRYPTION_KEYS`）を入れかえます。

1. 新しい鍵を作ります（`.env` は書きかえません）。

    ```
    php artisan exment:data-key generate
    ```

2. 出た鍵を、`DATA_ENCRYPTION_KEYS` の**先頭**に足します。前の鍵は、うしろに残します。例：`DATA_ENCRYPTION_KEYS="k2:(新しい鍵),k1:(前の鍵)"`
3. 書きかえを反映してから、値を新しい鍵で暗号にしなおします。

    ```
    php artisan config:cache
    php artisan exment:data-key rotate
    ```

    `rotate` のコマンドも、[メンテナンスモード](/ja/maintenance)にして、だれもデータを保存しない間に実行してください。実行の間に保存した内容が、前の値にもどることがあります。

4. 2 段階認証・ログイン設定・通知・共有リンクなどの秘密も、同じ鍵で暗号化しています。`data-key status` の数には入らないので、0 でも前の鍵が要ることがあります。[バックアップ](/ja/backup)を取り、`php artisan exment:app-key migrate` を実行してください。
5. `php artisan exment:app-key status` の「to move」「not read」「failed」がすべて 0 で、`php artisan exment:data-key status` でも前の鍵の値が 0 なのを確かめます。0 になっても、すぐには外さないでください。もう一度 `php artisan exment:data-key rotate` を実行し、「left as they are」を含む注意が 1 つも表示されないことを確認してから、前の鍵を外し、もう一度 `php artisan config:cache` を実行します。前のバックアップを残す間は、前の鍵の写しを、サーバーとは別の安全な場所に残してください。前の鍵の値が 0 でないときや、この注意が表示されたときは、前の鍵を残してください。外すと、読めなくなる値があります。分からないときは、[お問い合わせ](https://exment.net/inquiry/)ください。

- 鍵を AWS KMS・AWS Secrets Manager・Vault に置いているときは、[暗号化の鍵の置き場所](/ja/data_key_provider)の「鍵の入れ替え」を見てください。サーバーに入られたときは、そのサーバーの鍵のサービスの権限（IAM ロール・Vault のトークンなど）も見なおします。
- 鍵とデータベースの両方が漏れたかもしれないときは、暗号化の列の値も漏れたと考えます。入れかえても、もう読まれた値は戻りません。

### データベースのパスワード
1. データベースで、Exment のユーザーのパスワードを変えます。
2. `.env` の `DB_PASSWORD`（秘密のサービスに置いているときは、そのサービスの値）を新しくします。
3. 下の「4. キャッシュと動いている処理」をします。

- Exment のユーザーに、要らない権限（GRANT・SUPER など）がないか、どこからつなげるか（アプリのサーバーだけか）も見なおします。

### メール
- SMTP のパスワード：メールのサービスでパスワードを変え、[メール送信設定](/ja/mailsend_setting)の画面か、`.env` の `MAIL_PASSWORD` を直します。送れるかを確かめます。

    ```
    php artisan exment:notifytest --to=(送り先)
    ```

- OAuth 2.0（Microsoft 365・Google）：Microsoft Entra ID や Google Cloud で新しいクライアントシークレットを作り、前のものを消します。「メールの OAuth 認証」の画面に新しい値を入れて保存し、トークンを取りなおします。

### SSO
[OAuth](/ja/login_oauth)・[SAML](/ja/login_saml)・[LDAP](/ja/login_ldap) の秘密（クライアントシークレット・証明書と秘密鍵・LDAP のパスワード）を、IdP や LDAP のサーバーで作りなおし、Exment のログイン設定の画面に入れなおします。前のものは、IdP 側で消します。

### API
- ユーザーの API キー：システム管理者が「API キー」の管理画面（URL は `/api_keys`）で止めます。「このユーザーのキーを全部止める」も使えます。使う人には、新しいキーを作ってもらいます（[API キー](/ja/api_key)）。
- API アプリ（OAuth のクライアント・API キー形式）：クライアントシークレットは作りなおせません。「API設定」で、そのアプリを削除して新しく作ります。そのアプリを使っていたプログラムに、新しいクライアント ID・シークレット（API キー）を入れ、トークンを取りなおします。

### 通知・データ同期・プラグイン
- 通知（[Webhook](/ja/notify_webhook)・[Chatwork](/ja/notify_chatwork)・[LINE WORKS](/ja/notify_lineworks)・[Teams](/ja/notify_teams)）：相手のサービスで秘密や URL を作りなおし、Exment の通知の設定に入れなおします。
- [データ同期](/ja/sync)：つながる先のサービスで鍵を作りなおし、つながりの設定に入れなおします。
- プラグイン：プラグインの設定にある鍵やトークンを、そのサービスで作りなおし、プラグインの設定に入れなおします。

### そのほかのサーバーの秘密
- `REDIS_PASSWORD`、S3 の `AWS_SECRET_ACCESS_KEY` など：それぞれのサービスで変え、`.env` を直します。AWS では、アクセスキーをやめて、サーバーのロール（IAM ロール）にするのがおすすめです。
- `EXMENT_LOG_INTEGRITY_KEYS`（ログの改ざんの検知の鍵）：新しい鍵を先頭に足します。前の鍵は、その鍵でつないだ行が消えるまで残します（[ログの見張り](/ja/log_watch?id=鍵を取りかえる)）。
- 秘密のサービス（AWS Secrets Manager・Vault）のトークンや権限：そのサービスで作りなおします（[秘密の守り方](/ja/secrets?id=サーバーの秘密をサービスから読む)）。

### ユーザーのパスワード
ユーザーのパスワードが知られたかもしれないときは、パスワードを変えてもらいます。サーバーから、ランダムなパスワードにしてメールで送ることもできます（[ログイン設定](/ja/login_setting?id=パスワードリセットコマンド)）。

```
php artisan exment:resetpassword --user_code=(ユーザーコード) --random=1 --send=1
```

## 3. ログで確かめる
秘密が使われたかを、漏れたかもしれない時から今までについて調べます。

| 見るもの | 場所 | 見ること |
|---|---|---|
| ログインの記録 | 「設定：システム」→「[ログの管理](/ja/log_management)」 | ふだんと違う時間・場所からのログイン、続けての失敗 |
| 操作ログ | 「設定：システム」→「[ログ](/ja/logs)」 | ユーザー・役割グループ・API アプリ・ログイン設定・プラグインの追加や変更 |
| データの読み書き | 「ログの管理」→「データの読み書き」（[ログの見張り](/ja/log_watch)） | たくさんのデータの閲覧・出力・削除 |
| API キー | 「API キー」の管理画面（`/api_keys`） | 知らないキー、最後に使った日時と IP |
| MCP の記録 | 「ログの管理」→「MCP の記録」（[MCP サーバー](/ja/mcp)。使っているときだけ） | AI からの呼び出し |
| アプリのログ | `storage/logs`（「ログの管理」からも） | エラー、ふだんと違うリクエスト |
| Web サーバー・データベース・クラウドのログ | それぞれのサービス | Exment を通らないアクセス |

- [ログの改ざんの検知](/ja/log_watch)を使っているときは、ログが書きかえられていないかを確かめます。

    ```
    php artisan exment:log-verify
    ```

- [ログの警告](/ja/log_watch)を使っていないときは、このあと使うのがおすすめです。
- 見られるのは、システム管理者と、役割グループで「監査」を持つ人です。

## 4. キャッシュと動いている処理
`.env` を変えたあとは、新しい値を効かせます。どのサーバーでも動かします。

```
php artisan config:clear
php artisan cache:clear
php artisan exment:cache-clear
php artisan queue:restart
```

- 設定のキャッシュを使っているサイト（`config:cache`）では、`config:clear` のあとに `php artisan config:cache` を動かします。
- PHP-FPM（か Web サーバー）を再起動します。動いているプロセスは、前の値を持っていることがあります。
- `queue:restart` で、キューのワーカーは今の仕事を終えてから止まります。ワーカーを見張るもの（Supervisor など）が、新しい値で起こしなおします。
- 前のセッションを残したくないときは、メンテナンスモードにすると、ログイン中の人はログアウトします（上の「1. まず止める」）。

終わったら、[セキュリティチェック](/ja/security_check)を開いて、警告がないかを見ます。メンテナンスモードを終えます。

```
php artisan exment:maintenance off
```

`--operator` で始めたときは、`php artisan exment:maintenance off --operator` で終えます。

## 5. バックアップ
- 入れかえが終わったら、すぐに新しいバックアップを取ります。
- 前のバックアップには、前の `APP_KEY` と、そのときのデータベースが入っています。前のバックアップの zip が漏れたら、`APP_KEY` とデータベースの中身が漏れたと考えます（上の「APP_KEY」）。`DATA_ENCRYPTION_KEYS` はバックアップに入らないので、暗号化の列は、鍵が漏れていなければ読めません。
- 前のバックアップの zip とダウンロードした写しは、要らなくなったら消します。残すときは、関係する人だけが見られる場所に置きます。
- 前のバックアップをリストアするときは、前の `APP_KEY` が要ります。リストアしたあとは、もう一度 `APP_KEY` を入れかえます。
- バックアップをほかの場所（S3 など）に置いているときは、その場所に入れる人と鍵も見なおします。

## 6. 知らせる・記録する
- 使う人に知らせます：何が起きたか、使う人がすること（パスワードを変える、API キーを作りなおす、二段階認証を登録しなおすなど）。
- 個人の情報が漏れたかもしれないときは、法令や契約で決まった先への報告が要ることがあります。会社の決まりに沿って進めてください。
- 記録します：いつ気づいたか、何が漏れたかもしれないか、何をいつ入れかえたか、ログで分かったこと。
- 秘密をソースコードや Git の履歴から消すだけでは足りません。写しが残っていることがあるので、値そのものを入れかえます。

## 前もってしておくこと
- `.env` は、PHP のユーザーだけが読めるようにし（600 など）、公開するフォルダーの外に置きます。Git に入れません。
- `APP_KEY` と `DATA_ENCRYPTION_KEYS` の写しを、サーバーやバックアップとは別の安全な場所に残します。
- 本番では `APP_DEBUG=false` にします。調査用の詳しいログは、調べ終わったら止めます。
- 秘密は、秘密のサービスに置くこともできます（[秘密の守り方](/ja/secrets)）。
- [セキュリティチェック](/ja/security_check)を、ときどき開きます。
- このページの手順を、だれが何をするかと一緒に、前もって決めておきます。

## チェックリスト
- [ ] メンテナンスモードにした（要るとき）
- [ ] ログとサーバーの写しを残した
- [ ] バックアップを取った
- [ ] 漏れたかもしれない秘密を入れかえた（`APP_KEY`・`DATA_ENCRYPTION_KEYS`・データベース・メール・SSO・API・通知・データ同期・プラグイン・そのほか）
- [ ] `forget-previous` まで終えた（`APP_KEY` を入れかえたとき）
- [ ] キャッシュを消し、ワーカーと PHP を再起動した（どのサーバーも）
- [ ] ログで、使われたかを確かめた
- [ ] セキュリティチェックを見た
- [ ] メンテナンスモードを終えた
- [ ] 新しいバックアップを取り、前の写しを片づけた
- [ ] 使う人に知らせ、記録した

## 関連項目
- [秘密の守り方](/ja/secrets)
- [暗号化の鍵の置き場所](/ja/data_key_provider)
- [セキュリティチェック](/ja/security_check)
- [ログの管理](/ja/log_management)
- [ログの見張り](/ja/log_watch)
- [メンテナンスモード](/ja/maintenance)
- [バックアップ・リストア](/ja/backup)
