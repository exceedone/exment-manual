# セキュリティチェック
このサイトを安全に動かすための設定を確かめます。「設定：システム」→「セキュリティチェック」（URL は `/security_check`）で、確かめたい設定と、今の状態が一覧で出ます。  
システム管理者と、サーバーの管理者のためのページです。インストールのあとと、アップデートのあとに開いてください。

※この画面は、Exment v7.2.1 以降で使えます。  
※この画面を見られるのは、システム管理者だけです。

![セキュリティチェック](img/security_check/security_check1.png)

## 画面の見方
- 項目ごとに、問題がなければ ✓（問題なし）、直してほしいものは ✕（直してください）、このサーバーからは確かめられなかったものは ⚠（確かめられませんでした）が付きます。
- 「直してください」の項目は、その下に出る「直し方」のとおりに設定してください。
- ［直す］ボタンがある項目は、この画面から直せます。直したことは操作ログに残ります。
- 「設定方法を確認」を押すと、その項目の設定のしかたが開きます。
- サーバーの設定（Web サーバー・php.ini・.env）は、サーバーの管理者に依頼してください。

インストールのときも、「システム要件の確認」の画面に、サーバーの項目のうち直したほうがよいものが出ます（見るだけ。インストールは止めません）。  
初期設定を保存したとき、すぐに直したほうがよい項目があると、この画面が開きます。

## 項目
| 項目 | 確かめること |
|---|---|
| 大事なファイルの権限 | `.env`・設定のキャッシュには、データベースのパスワードなどの秘密が入っています。サーバーのほかの利用者から読めないようにします（640 など）。storage も、だれでも読み書きできる形にしません |
| デバッグモード（APP_DEBUG） | デバッグモードでは、エラーの詳しい中身が画面に出ます。本番では OFF にします |
| PHP のエラー表示（display_errors） | Exment が受け取る前に起きた PHP のエラーが、ファイルの場所といっしょに画面に出ます。本番では Off にします（php.ini か `public/.user.ini` に `display_errors = Off`） |
| アプリケーションキー（APP_KEY） | 暗号化とセッションの署名に使うキーです。サイトごとに作った値が要ります |
| 動かし方（APP_ENV） | 本番のサイトは `production` にします |
| https | パスワードやデータが通信の途中で読まれないように、https で使います。Web サーバーに証明書を入れ、`.env` の `APP_URL` を `https://` から始まる URL にします |
| 安全のためのヘッダー | ほかのサイトの中に表示しない・ファイルの種類を推測しない・リンク元を出しすぎない・https だけを使う、とブラウザーに伝えるヘッダー（X-Frame-Options・X-Content-Type-Options・Referrer-Policy・Strict-Transport-Security）です。Web サーバーで設定します |
| 外から見えてはいけないもの | `.env`・`.git`・`storage`・`vendor` を、ブラウザーから開けないようにします（403 か 404 になること） |
| システム管理者のパスワード | 初めに入れたままのパスワードや、ユーザーコードと同じパスワードは使いません。右上のユーザーメニューの「設定」で変えます |
| 2 段階の認証 | パスワードのほかに、メールや認証アプリのコードでログインを確かめます（[ログイン設定](/ja/login_setting)） |
| Webhook の行き先 | 通知の Webhook を、サーバーの内側のネットワークのアドレスに送らないようにします（`.env` に `EXMENT_NOTIFY_WEBHOOK_DENY_PRIVATE=true`）。内側に送る使い方をしているサイトは、そのままにします |
| Exment とプラグインの版 | Exment と公式プラグインを新しい版にします。Exment は[アップデート](/ja/update)、公式プラグインは[機能の管理](/ja/feature)から更新します |
| PHP とデータベースの版 | 安全のための直しが出る版を使います（PHP 8.3 以上、MySQL 8.0・MariaDB 10.11・SQL Server 2016 以上） |
| セッションの cookie | ログインの cookie を、JavaScript から読めない・ほかのサイトからのリクエストで送らない・https のときは https だけで送る、の形にします |
| 秘密の入れ替え（v8.0.0） | APP_KEY と、データベース・メール・Redis のパスワードを 1 年以上変えていないとき、古い形の API キー（API 設定の「API キー」。データベースにそのまま保存）が残っているとき、1 年より前に作ったユーザーの API キーがまだ使えるときに知らせます。値は保存も表示もせず、変わったかどうかだけを見ます（値の指紋と、その値になった日だけを残します）。APP_KEY は `php artisan exment:app-key rotate` で入れ替えます。データベースなどのパスワードは、そのサービスで変えて `.env` を直します |
| 暗号化の鍵の置き場所 | 暗号化した列の鍵を鍵のサービス（AWS KMS・Secrets Manager・Vault）に置いているとき、今そこから読めるかを確かめます（[暗号化の鍵の置き場所](/ja/data_key_provider)）。v7.3.0 から |
| 暗号化の鍵の控え | 鍵を .env に置いていて暗号化した列があるとき、鍵の控えを作ったかを確かめます。`php artisan exment:data-key export` で控えを作るまで、注意が出ます。鍵をなくすと暗号化した値は読めず、Exment のバックアップには鍵は入りません（[鍵の控えをサーバーと別に残す](/ja/column_encrypted?id=鍵の控えをサーバーと別に残す)）。v8.0.0 から |

### 安全のためのヘッダーの設定例
Web サーバーに、次の行を足します。足したら Web サーバーを読み込み直して（Apache の .htaccess はそのままで効きます）、この画面でもう一度確かめてください。

~~~
# nginx（server { } の中）
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
# https のときだけ
add_header Strict-Transport-Security "max-age=31536000" always;
~~~

~~~
# Apache（Exment の public/.htaccess の先頭、または Apache の設定。mod_headers が要ります）
<IfModule mod_headers.c>
    Header always set X-Frame-Options "SAMEORIGIN"
    Header always set X-Content-Type-Options "nosniff"
    Header always set Referrer-Policy "strict-origin-when-cross-origin"
    # https のときだけ
    Header always set Strict-Transport-Security "max-age=31536000"
</IfModule>
~~~

- Strict-Transport-Security は、https で使うサイトだけに付けます。付けると、ブラウザーはそのサイトを 1 年間 https でしか開きません。
- nginx で、`location { }` の中にも `add_header` があるときは、その `location` の中にも同じ行を書きます（中に書くと、外の `add_header` は使われません）。
- レンタルサーバー（Xserver など）では、.htaccess に書きます。

### 「確かめられませんでした」と出るとき
安全のためのヘッダーと、外から見えてはいけないものは、サーバーから自分のサイトに問い合わせて確かめます。サーバーから自分のサイトに届かない環境（Docker の中・ファイアウォールの内側など）では確かめられません。そのときは、画面に出るアドレスを、サーバーの外のパソコンのブラウザーで開いて確かめてください。

## よくある問題
| こまったこと | 見るところ |
|---|---|
| ⚠（確かめられませんでした）が出る | 下の「[「確かめられませんでした」と出るとき](/ja/security_check?id=「確かめられませんでした」と出るとき)」 |
| ヘッダーを足したのに ✕ のまま | Web サーバーを読み込み直したか。nginx の `location { }` の中にも `add_header` を書いたか |
| APP_KEY が見本の値のまま | サーバーで `php artisan key:generate` を実行します。キーを変えると、全員がログインし直しになり、暗号化して保存した値（メールのパスワードなど）は入れ直しが要ります |
| 直したいが、サーバーにさわれない | サーバーの管理者に、この画面の「直し方」を伝えてください |

## 関連項目
- [チューニング](/ja/tuning)
- [機能の管理](/ja/feature)
- [ログイン設定](/ja/login_setting)
