# Groupware（公式プラグイン）
「Groupware」は、Exment のグループウェアの**公式プラグイン**です。無料で利用できます。  
このページは、Groupware をインストール・設定するシステム管理者と、Web メール・Office を利用するユーザー向けです。現在提供している機能は、次の 2 つです。

- **Web メール**：Outlook・Gmail のような、ブラウザーで使うメールソフト
- **Office**：Word（.docx）・Excel（.xlsx）・PowerPoint（.pptx）のファイルを、ブラウザー上で動作する Office（株式会社アイビスの [ibisOffice](https://github.com/ibisjp/ibis-office)）で閲覧・編集する

- ソースコード・説明：[exceedone/exment-plugins（groupware）](https://github.com/exceedone/exment-plugins/tree/main/groupware)
- ライセンス：GPL-3.0（Exment と同じ）。ibisOffice は AGPL-3.0-only です（[ibisOffice のライセンス](/ja/plugin_groupware?id=ibisoffice-のライセンス)）。
- プラグイン一覧での表示名：Exment Plugin Groupware。内部名は `ExmentGroupware`、URL は `/plugins/exment_groupware` です。

<!-- 画面写真：Web メール（img/plugin_groupware/gw_mail.png）と、Office で開いたファイル（img/plugin_groupware/gw_office.png）。あとで足す -->

## Web メール
Exment はメールサーバーを持ちません。Outlook と同様に、社内で現在使用しているメールサーバーに **IMAP**（受信）と **SMTP**（送信）で接続します。メールはサーバーに残るため、Outlook やスマートフォンのメールアプリと併用できます。Exment にメールはコピーされません。

- フォルダー・一覧（新しい順、1 ページ 50 件）・閲覧ウィンドウ・検索（件名・差出人・宛先・本文。日本語にも対応）・未読／フラグ付きでの絞り込み・フラグ・移動（フォルダーへのドラッグにも対応）・迷惑メール・ごみ箱への削除・フォルダーの作成
- 新規作成・返信・全員に返信・転送（添付ファイルを含む）・Cc／Bcc・添付（1 通 25MB まで）・簡単な書式設定・署名・下書き。`Ctrl+Enter` で送信
- 1 人のユーザーが複数のアカウントを使用できます。受信トレイの未読数は 1 分ごとに確認します。
- 日本語のメール（ISO-2022-JP・Shift_JIS）もそのまま表示できます。

| サービス | ログイン | サーバー |
| --- | --- | --- |
| Xserver | パスワード（ユーザー名はメールアドレス） | `sv****.xserver.jp`、IMAP 993／SMTP 465（SSL） |
| KAGOYA | パスワード（ユーザー名はメールアカウント名） | IMAP `m***.kagoya.net` 993、SMTP `smtp.kagoya.net` 465（SSL） |
| Microsoft 365 | Microsoft でサインイン（OAuth 2.0） | `outlook.office365.com` 993、`smtp.office365.com` 587（STARTTLS） |
| Gmail・Google Workspace | Google でサインイン（OAuth 2.0）、またはアプリ パスワード | `imap.gmail.com` 993、`smtp.gmail.com` 465 |
| そのほか | パスワード | 任意の IMAP・SMTP サーバー |

### Microsoft 365・Google を使うとき
システム管理者がアプリを一度登録し、その情報をプラグインの設定（「管理者設定」→「プラグイン」→「Exment Plugin Groupware」→「設定」）に入力します。登録に使うリダイレクト URI（`…/plugins/exment_groupware/mail/oauth/callback`）は、設定画面に表示されます。

- Microsoft：Azure portal の「アプリの登録」で Web アプリを作成します。Office 365 Exchange Online の委任されたアクセス許可 `IMAP.AccessAsUser.All`・`SMTP.Send` と、`offline_access openid email profile` が必要です。また、テナントの管理者が、そのユーザーの SMTP 認証（SMTP AUTH）を許可している必要があります。
- Google：Google Cloud console で OAuth クライアント ID（ウェブ アプリケーション）を作成します。スコープは `https://mail.google.com/` です。社内で使用する Google Workspace の場合は、アプリを「内部」にすれば Google の審査は不要です。

### 使い方
1. 左メニューの「メール」（または `/plugins/exment_groupware/mail`）を開きます。
2. 「アカウントを追加する」をクリックし、サービスを選択します。
3. Xserver・KAGOYA・そのほかの場合は、パスワードを入力します。Microsoft 365・Google の場合は「サインイン」をクリックし、それぞれの画面でログインします。

### セキュリティ
- パスワード・トークンは、アプリケーションキー（`APP_KEY`）で暗号化して保存します。
- HTML メールは、サーバー側で危険な部分を除去したうえで、スクリプトが動作しない枠内に表示します。外部の画像は、「画像を表示」をクリックするまで読み込みません。
- 接続できるのは、インターネット上のアドレスのメール用ポートのみです。社内ネットワークのメールサーバーに接続する場合は、管理者が設定の「社内のネットワークのメールサーバーを許可する」をオンにします。

## Office
### ファイル共有のファイル
[ファイル共有](/ja/file_server)で Word・Excel・PowerPoint のファイルを表示すると、「Office で開く」ボタンが表示されます。

- クリックすると、新しいタブでエディターが開きます。**保存**すると、ファイルの新しい版として保存されます（以前の版は版の履歴に残ります）。
- 編集のために開いている間は**チェックアウト**の状態になり、ほかのユーザーは変更できません。エディターを閉じるとチェックインします。閲覧権限のみのユーザーや、ほかのユーザーがチェックアウト中のファイルは、読み取り専用で開きます。
- 編集中にほかのユーザーが保存していた場合は、保存を受け付けないため、上書きで内容が失われることはありません。
- サーバーに LibreOffice がない場合は、ファイル画面のプレビュー欄に、エディターを読み取り専用で埋め込みます。**LibreOffice は不要です**（ibisOffice はブラウザー内で動作します）。
- 右上の閉じるボタン（×）をクリックすると、チェックインしてエディターを終了します。「Office で開く」で開いたタブは閉じ、それ以外の場合はファイルの画面に戻ります（0.4.4 以降）。プレビューには閉じるボタンを表示しません。
- **中身が空のファイル**（0 バイト。Windows の「新規作成 → Word 文書」で作成したものなど）は、拡張子（docx・xlsx・pptx）に応じた種類の新しい文書として開きます。保存すると、その名前の正式な文書になります（0.4.4 以降。それより前は表計算として開いていました）。

### データの添付ファイル
データに添付した Word・Excel・PowerPoint のファイルも、ブラウザー上の Office で閲覧できます（プロジェクト管理の課題・Wiki・プロジェクトのファイルなど）。ファイル共有を使用していなくても動作します。

- 閲覧できるのは、そのファイルをダウンロードできるユーザーのみです。
- そのデータを編集できるユーザーには「編集する」が表示されます。保存すると添付ファイルの中身が更新され、URL は変わりません。データには、編集したユーザーと、以前の中身へのリンクがコメントとして記録されます。
- Exment v7.2.1 以降では、以前の中身は添付ファイルの「前の版」（「版 n」）として残ります（[差し替えと前の版](/ja/data_details)）。保持できるのは 1 つの添付ファイルにつき 10 個まで（`EXMENT_DOCUMENT_VERSION_LIMIT`）です。上限を超えると古いものから削除され、添付ファイルを削除すると一緒に削除されます。
- それより前のバージョンの Exment では、以前の中身は別のファイルとして残り、コメントのリンクからのみ開けます。添付ファイルを削除しても、このファイルは削除されません。
- 編集できるのは添付ファイルのみです（ファイル列の値は対象外）。`EXMENT_FILE_DELETE_USERONLY` が `true` のサイトでは、ファイルをアップロードしたユーザーのみが編集できます。保存できるファイルサイズは 50MB までです（Exment のアップロード上限のほうが小さい場合は、その値）。

## 機能の管理（Exment v7.2.1 以降）
- Web メールは、「管理者設定」→「[機能の管理](/ja/feature)」に「メール」（`exment_groupware.mail`）として表示されます。システム管理者が、使う・使わないと、利用できる役割グループを選択します。
- 以前からこのプラグインをインストールしていたサイトでは、更新後も「使う」のままです。**新規にインストールしたサイトでは、初期状態が「使わない」です**。機能の管理で「メール」を「使う」にしてください（「使わない」の間は、メールの画面は 404 になります）。
- Office は、ファイル共有の機能の設定に従います。ファイル共有が「使わない」の場合、ファイル共有の「Office で開く」は使用できません。

## 動作要件
- Exment 7.1 以上（7.1・7.2 で動作確認済み）と PHP 8.2 以上。Web メールとデータの添付ファイルは、どちらのバージョンでも動作します。
- ファイル共有のファイルを開くには、ファイル共有を備えた Exment（v7.2.1 以降）が必要です。ない場合は、その部分のみ動作しません。
- ibisOffice のインストールには、PHP の `zip` 拡張と、書き込み可能なサイトの `public/`（約 125MB）が必要です。
- Office を使用するには、WebGPU に対応したブラウザー（Chrome・Edge、または Safari 26 以降）と、HTTPS のサイトが必要です。
- LibreOffice や Docker は不要です。XServer などのレンタルサーバーでも動作します（サーバーはファイルを配信するだけで、Office はブラウザー内で動作します）。

## インストール
1. プラグインをインストールします。Exment v7.2.1 以降は「機能の管理」から、それより前のバージョンでは zip をアップロードします。詳しくは[公式プラグイン](/ja/plugin_official)をご覧ください。
2. Office を使用する場合は、システム管理者でプラグインの画面（`/plugins/exment_groupware`）を開き、「ibisOffice 0.8.9 をインストールする」をクリックします。ibisOffice のリリース（約 40MB、展開後 125MB）をダウンロードし、所定の SHA-256 と一致することを確認してから、サイトの `public/vendor/exment_groupware/ibisoffice/` に配置します。

Web サーバーが複数台の場合や、`public/` に書き込めない場合は、展開したリリースを別の場所で公開します。そのうえで、プラグインの設定の「ibisOffice の場所（URL）」に、`index.html` があるフォルダーの URL を入力します。

### Web サーバーの設定
エディターはサイズが大きいため（`.wasm` が 92MB、gzip で約 24MB）、圧縮して配信し、ブラウザーにキャッシュさせることで、ダウンロードは初回のみになります。設定しない場合、開くたびに 10 秒ほど待つことがあります。

**Apache（XServer などのレンタルサーバーも）**
- 0.4.4 以降では、インストール時に、大きいファイルの `.gz` の複製と、`public/vendor/exment_groupware/ibisoffice/.htaccess` を作成します。`.htaccess` には、`.wasm` の MIME タイプ・1 年間のキャッシュ・gzip に対応したブラウザーへの `.gz` の複製の配信（複製がない場合は `mod_deflate` で圧縮）を設定します。
- どの設定も `IfModule` の中に書かれているため、存在しないモジュールの設定は無視されます。そのため、`.htaccess` が有効であること（`AllowOverride All`。Exment 本体の `.htaccess` にも必要です）だけを確認してください。
- 0.4.3 以前でインストールした ibisOffice は、0.4.4 に更新した後、プラグインの画面でもう一度インストールすると、複製と `.htaccess` が作成されます。

**nginx**
nginx は `.htaccess` を読み込みません。サイトの設定に次の内容を追加し、設定を再読み込みします。

```nginx
# サイトの server { } の中、location / より前に
location ^~ /vendor/exment_groupware/ibisoffice/ {
    gzip_static on;            # インストールのときに書いた .gz の複製を送る
    gzip on;                   # 複製のないものはその場で圧縮
    gzip_types application/wasm text/javascript application/javascript text/css application/json image/svg+xml;
    types { application/wasm wasm; }
    expires 1y;
    add_header Cache-Control "public, max-age=31536000, immutable" always;
    # location の中で add_header を書くと server { } のものが消えるので、もう一度書く
    add_header X-Frame-Options SAMEORIGIN always;
    add_header X-Content-Type-Options nosniff always;
    add_header Referrer-Policy strict-origin-when-cross-origin always;
    try_files $uri =404;
}
```

**どの Web サーバーでも**
- **X-Frame-Options は `DENY` ではなく `SAMEORIGIN` にします。** エディターは同じサイト内の `iframe` で表示されるため、`DENY` だとブラウザーが表示を拒否します（画面が空白のままになります）。Content-Security-Policy の `frame-ancestors` も `'self'` にします。
- Content-Security-Policy を設定しているサイトでは、`script-src 'self' 'wasm-unsafe-eval'` が必要です。
- COOP・COEP のヘッダーは不要です。

## ibisOffice のライセンス
ibisOffice は株式会社アイビスのソフトウェアで、AGPL-3.0-only と商用ライセンスのデュアルライセンスです。このプラグインは、ibisOffice をリリースのまま（改変せずに）別の枠で動作させ、プラグイン自体には含めません（アイビスのリリースからダウンロードします）。エディターの画面とプラグインの画面には「Powered by ibisOffice」を表示します。

## よくある問題
| 症状 | 確認すること |
| --- | --- |
| メールの画面が 404 になる | 機能の管理で「メール」を「使う」にしているか（新規にインストールしたサイトでは、初期状態が「使わない」です） |
| Microsoft 365・Google でサインインできない | プラグインの設定にアプリを登録しているか。リダイレクト URI が、設定画面に表示されるものと一致しているか |
| Microsoft 365 で送信できない | テナントの管理者が、そのユーザーの SMTP 認証（SMTP AUTH）を許可しているか |
| 社内のメールサーバーに接続できない | 設定の「社内のネットワークのメールサーバーを許可する」をオンにしているか |
| 「Office で開く」が表示されない・開かない | ファイル共有が「使う」になっているか。ibisOffice をインストールしているか。HTTPS のサイトで、WebGPU に対応したブラウザーを使っているか |
| エディターの画面が空白のまま | X-Frame-Options が `DENY` になっていないか（`SAMEORIGIN` にする）。CSP の `frame-ancestors` と `script-src 'wasm-unsafe-eval'` |
| 開くたびに 10 秒ほど待つ | [Web サーバーの設定](#web-サーバーの設定)で、圧縮とキャッシュを有効にする |

## 関連項目
- [公式プラグイン](/ja/plugin_official)
- [ファイル共有](/ja/file_server)
- [README（GitHub）](https://github.com/exceedone/exment-plugins/blob/main/groupware/README.md)

## 次のページ
[リリースノート](/ja/release_note)
