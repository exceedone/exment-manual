# メール送信設定
Exment からメールを送信するための設定と、設定後にテストメールを送信する手順を説明します。  
システム管理者向けのページです。通知・2 段階認証・パスワードの再設定などのメールを送信するには、この設定が必要です。

手順は、次の 2 つです。

1. メールの送信方法を設定する（通常は、システム設定画面で SMTP の設定を入力します）
2. テストメールを送信して、届くことを確認する

> ※「メールが届かない」「メールが迷惑メールに分類される」といった、メール送信機能については、各サーバーや環境による部分が大きいため、お問い合わせの対象外とさせていただきます。

## 概要
Exment は、次のような場面でシステムからメールを送信します。

- データ更新通知
- 2段階認証
- パスワードの再設定

メールを送信するには、SMTP などの設定が必要です。設定方法は、次の 2 つです。

| 方法 | 用途 |
| --- | --- |
| [画面から設定(既定)](/ja/mailsend_setting?id=設定方法-画面から設定) | 一般的な SMTP でメールを送信する場合。システム設定画面で SMTP の設定を入力します |
| [configファイルやenvファイルで設定](/ja/mailsend_setting?id=設定方法-configファイルやenvファイルで設定) | Amazon SES など、SMTP 以外の方法でメールを送信する場合。サーバー上で設定ファイルを編集したり、composer を使用したりします。※上級者向けです |

<figure class="dg" data-dg="mail_choose" role="group" aria-label="メールの送信方法の選び方">
<div class="dg-row">
<div class="dg-node c-green main"><i class="dg-i i-window"></i><div class="dg-t"><b>一般的なメールサーバー（SMTP）</b><span class="dg-chips"><span>通常は、こちら</span></span><small>システム設定の画面で入力する</small><small>ホスト名・ポート・ユーザー名・パスワード</small></div></div>
<div class="dg-node c-blue"><i class="dg-i i-key"></i><div class="dg-t"><b>Microsoft 365・Google</b><small>パスワードを使わない OAuth 2.0</small><small>機能の管理で有効にしてから、画面で設定する</small></div></div>
<div class="dg-node c-gray"><i class="dg-i i-terminal"></i><div class="dg-t"><b>Amazon SES など</b><span class="dg-chips"><span>上級者向け</span></span><small>SMTP 以外の方法</small><small>サーバーの .env で設定する</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-mail"></i><div class="dg-t"><b>テストメールを送信する</b><small>届くことを確認する</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">使用するメールのサービスに合わせて、<wbr>1 つを選びます。<wbr>どの方法でも、<wbr>最後にテストメールで確認します</figcaption>
</figure>

### 設定方法-画面から設定
1. システム管理者が、「設定：システム」→「システム設定」を開き、右上のボタンで［詳細設定］に切り替えます。
2. 「システムメール設定」に、次の項目を入力します。

    | 項目 | 内容 | 例 |
    | --- | --- | --- |
    | ホスト名 | SMTP サーバーのホスト名 | `smtp.example.com` |
    | ポート | SMTP のポート番号 | `587`（STARTTLS）・`465`（SSL） |
    | 暗号化形式 | 暗号化プロトコルの形式（小文字） | `tls`・`ssl` |
    | ユーザー名・パスワード | SMTP 認証に使用するアカウント | `info@example.com` |
    | 送信元アドレス | メールの From になるアドレス | `info@example.com` |
    | 送信元表示名 | 受信者に表示される名前。[通知テンプレート](/ja/mail)で表示名を入力した場合は、そちらが優先されます | `業務システム` |
    | メール本文種類 | 「HTML」か「テキスト」 | HTML |

3. 画面下部の［保存］をクリックします。

![システム設定画面](img/system_setting/system_setting_mail.png)

- 「ホスト名」を入力して保存すると、Exment は画面の設定を使用して、SMTP でメールを送信します。  
「.env」の「MAIL_MAILER」が、Laravel の初期値である「log」(メールを送信せず、ログに出力する設定)のままでも、SMTP で送信します。
- 「.env」の「MAIL_MAILER」に「log」以外(sendmail、sesなど)を設定している場合は、その送信方法を使用します。
- 「.env」に「EXMENT_MAIL_SETTING_ENV_FORCE=true」を設定している場合は、画面の設定は使用しません。詳しくは[configファイルやenvファイルで設定](/ja/mailsend_setting?id=設定方法-configファイルやenvファイルで設定)をご覧ください。

※SMTP設定例(Xserverの場合) ： [こちら](https://www.xserver.ne.jp/manual/man_mail_setting.php)  
※SMTP設定例(さくらインターネットの場合) ： [こちら](https://help.sakura.ad.jp/mail/2133/)

### 設定方法-configファイルやenvファイルで設定
Exment は通常、画面の「システム設定」に登録した値でメールを送信します。  
Amazon SES など、SMTP 以外の方法でメールを送信したい場合は、Laravel の標準の方法（「.env」ファイルに設定を記述する方法）を使用できます。  
この方法を使用する場合は、次の設定を行ってください。※上級者向けです。

1. .env ファイルを開き、次の設定値を入力します。

    ~~~
    EXMENT_MAIL_SETTING_ENV_FORCE=true
    ~~~

2. 続けて、Laravel のメール送信ドライバを設定してください（`MAIL_MAILER` など）。
3. あわせて、次の設定も .env に入力することをおすすめします。

    ~~~
    MAIL_FROM_ADDRESS=(送信元アドレス)
    MAIL_FROM_NAME=(送信元に表示される名前)
    ~~~

4. Exment のフォルダーで `php artisan config:cache` を実行します。実行するまで、書きかえは反映されません。くわしくは[書きかえを反映する](/ja/config?id=書きかえを反映する)をご覧ください。

## OAuth 2.0 で送る（Microsoft 365・Google）
※この機能は、Exment v7.3.0 以降で使用できます。

Microsoft は、Microsoft 365 での SMTP の基本認証（ユーザー名とパスワードによる認証）の廃止を進めています。OAuth 2.0（SMTP の XOAUTH2）を使用すると、パスワードを使わずに Microsoft 365・Google Workspace（Gmail）からメールを送信できます。

### 使えるようにする
1. システム管理者が「[機能の管理](/ja/feature)」で「メールの OAuth 認証（Microsoft 365・Google）」を有効にします。
2. システム設定の「システムメール設定」に、次のとおり入力します。パスワードは空欄でかまいません。

| 項目 | Microsoft 365 | Google |
|---|---|---|
| ホスト名 | smtp.office365.com | smtp.gmail.com |
| ポート | 587 | 587 |
| 暗号化形式 | tls | tls |
| ユーザー名 | 送信に使用するメールボックスのアドレス | 送信に使用する Gmail・Workspace のアドレス |
| 送信元アドレス | ユーザー名と同じアドレス | ユーザー名と同じアドレス |

ホスト名とポートを入力しない場合も、上の値が使用されます。

3. システム設定ページのメニューから「メールの OAuth 認証」を開き、以下の手順で設定します。

### Microsoft 365 の場合
アプリの資格情報（クライアントの資格情報、client credentials）を使用して送信します。使用する権限（スコープ）は `https://outlook.office365.com/.default`（SMTP.SendAsApp）です。

1. [Microsoft Entra 管理センター](https://entra.microsoft.com/)で、「アプリの登録」→「新規登録」を開き、アプリを登録します（リダイレクト URI は不要です）。「アプリケーション（クライアント）ID」と「ディレクトリ（テナント）ID」を控えておきます。
2. 「証明書とシークレット」で、クライアントシークレットを作成し、「値」を控えておきます（あとから確認することはできません。有効期限が切れる前に再作成してください）。
3. 「API のアクセス許可」→「アクセス許可の追加」→「所属する組織で使用している API」→「Office 365 Exchange Online」→「アプリケーションの許可」で「SMTP.SendAsApp」を追加し、「管理者の同意を与えます」をクリックします。
4. Exchange Online PowerShell で、アプリにメールボックスからの送信を許可します（「エンタープライズ アプリケーション」に表示される、そのアプリの「オブジェクト ID」を使用します）。

```powershell
Connect-ExchangeOnline
New-ServicePrincipal -AppId <アプリケーション（クライアント）ID> -ObjectId <エンタープライズ アプリケーションのオブジェクト ID>
Add-MailboxPermission -Identity "<送るメールボックス>" -User <エンタープライズ アプリケーションのオブジェクト ID> -AccessRights FullAccess
# そのメールボックスで SMTP の認証が止まっているときは
Set-CASMailbox -Identity "<送るメールボックス>" -SmtpClientAuthenticationDisabled $false
```

5. Exment の「メールの OAuth 認証」で、「認証のしかた」に「Microsoft 365（アプリの資格情報）」を選択し、テナント ID・クライアント ID・クライアントシークレットを入力して保存します。
6. [テストメール](#テストメール送信)を送信して確認します。

詳しくは、Microsoft の資料「[OAuth を使用して IMAP、POP、SMTP 接続を認証する](https://learn.microsoft.com/ja-jp/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth)」をご覧ください。

### Google の場合
送信に使用するメールボックスを、画面で一度 Exment と連携します。Exment は、そのときに取得した更新トークンを暗号化して保存し、送信のたびにアクセストークンを取得します。使用する権限（スコープ）は `https://mail.google.com/` です。

1. [Google Cloud コンソール](https://console.cloud.google.com/)でプロジェクトを作成し、「OAuth 同意画面」を設定します。Google Workspace の場合は、ユーザーの種類を「内部」にすると簡単です。
「外部」で「テスト」のままだと、更新トークンが 7 日で失効します。「本番」にしてください。
2. 「認証情報」→「認証情報を作成」→「OAuth クライアント ID」で、種類「ウェブ アプリケーション」のクライアントを作成します。「承認済みのリダイレクト URI」には、Exment の「メールの OAuth 認証」画面に表示される URI を、そのままコピーして入力します（標準の設定では `https://（Exment の URL）/mail_oauth_setting/google/callback` です。[URL に「admin」が付くサイト](/ja/additional_prefix)では、`https://（Exment の URL）/admin/mail_oauth_setting/google/callback` です）。クライアント ID とクライアントシークレットを控えておきます。
3. Exment の「メールの OAuth 認証」で、「認証のしかた」に「Google（Workspace・Gmail）」を選択し、クライアント ID・クライアントシークレットを入力して保存します。
4. ［Google でつなぐ］をクリックし、送信に使用するメールボックス（システム設定のユーザー名）で Google にログインして、アクセスを許可します。画面に「メールボックスをつないでいます」と表示されれば完了です。
5. [テストメール](#テストメール送信)を送信して確認します。

### トークンが取れないとき
- アクセストークンは、有効期限の 1 分前まで保持して再利用します。
- トークンを取得できない場合、メールは送信されずに失敗します（[送信エラー時](#送信エラー時)）。あわせて、システム管理者に画面の通知（ベル）でお知らせします（1 時間に 1 回）。お知らせには、Microsoft・Google から返されたエラーコードと説明が記載されます。
- 主な原因：クライアントシークレットの有効期限切れ（Microsoft 365）、管理者の同意またはメールボックスの許可の不足（Microsoft 365）、更新トークンの取り消し・失効（Google。再度［Google でつなぐ］をクリックします）。

## SPFレコード設定
送信したメールが迷惑メールに分類される場合、多くはドメインの「SPFレコード」の設定が不足しています。ドメインの設定で、SPF レコードを登録してください。DKIM・DMARC も設定すると、さらに届きやすくなります。  
[参考1](https://sendgrid.kke.co.jp/blog/?p=3509)  
[参考2](https://salt.iajapan.org/wpmu/anti_spam/admin/operation/information/spf_i01/)

## テストメール送信
上記の設定を行ったら、テストメールを送信できます。画面からもコマンドからも送信できます。

<figure class="dg" data-dg="mail_test" role="group" aria-label="テストメールの前に確認すること">
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>ポートと暗号化形式を合わせる</b><span class="dg-chips"><span>よい</span></span><small>587 のときは tls</small><small>465 のときは ssl</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>ポートと暗号化形式が合っていない</b><span class="dg-chips"><span>よくない</span></span><small>例：587 なのに ssl。テストメールがエラーになることがある</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>保存してから、テストメールを送信する</b><span class="dg-chips"><span>よい</span></span><small>保存した設定で送信される</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>入力の途中で、テストメールを送信する</b><span class="dg-chips"><span>よくない</span></span><small>入力中の設定は使用されない</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-mail"></i><div class="dg-t"><b>エラーは出ないのに、届かないとき</b><small>迷惑メールフォルダーと、ドメインの SPF レコードを確認する</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">テストメールがうまくいかないときは、<wbr>この 3 つから確認します</figcaption>
</figure>

### 画面から実行
1. システム管理者が、システム設定画面の［詳細設定］を開きます。
2. 先に「システムメール設定」を保存します（入力途中の設定は使用されません）。
3. 画面最下部の「テストメール送信」で、「テストメール送信先」に送信先を入力し、［テストメール送信］をクリックします。

![システム設定画面](img/system_setting/system_setting_mail_testmail.png)

### コマンドから実行
プロジェクトのルートフォルダーで、次のコマンドを実行してください。

~~~
php artisan exment:notifytest --to=(メール送信先)
~~~

### 送信エラー時
「storage/logs/laravel.log」にエラーログが出力されますので、ご確認ください。

## よくある問題
| 症状 | 確認すること |
| --- | --- |
| テストメールでエラーになる | ホスト名・ポート・暗号化形式の組み合わせ（587 は `tls`、465 は `ssl`）。サーバーから SMTP のポートに接続できるか |
| エラーは出ないのにメールが届かない | `.env` の `MAIL_MAILER` が `log` 以外になっていないか。迷惑メールフォルダー。SPF レコード |
| 画面の設定を変更しても、送信方法が変わらない | `.env` に `EXMENT_MAIL_SETTING_ENV_FORCE=true` が設定されていないか |
| 通知を設定したのに、メールが送信されない | 日時の通知には[タスクスケジュール](/ja/additional_task_schedule)が必要です。キューを使用している場合は、キューのワーカーが動作しているか（[通知処理の遅延実行](/ja/additional_queue)） |

## 次のページ
- [通知](/ja/notify)
- [通知テンプレート](/ja/mail)
