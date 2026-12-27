# Groupware（公式プラグイン）
「Groupware」は、Exment のグループウェアの**公式プラグイン**です。無料で利用できます。  
このページは、Groupware をインストール・設定するシステム管理者と、Web メール・Office・チャット・カレンダーを利用するユーザー向けです。現在提供している機能は、次のとおりです。

- **Web メール**：Outlook・Gmail のような、ブラウザーで使うメールソフト
- **Office**：Word（.docx）・Excel（.xlsx）・PowerPoint（.pptx）のファイルを、ブラウザー上で動作する Office（株式会社アイビスの [ibisOffice](https://github.com/ibisjp/ibis-office)）で閲覧・編集する
- **チャット**：グループや 2 人のルームで話す。4 人までの声の通話も（機能の管理でオン）
- **カレンダー**：自分・ほかの人・部署の予定を見る・作る。会議室・備品も予約できる（機能の管理でオン）
- **カレンダーの連携**：自分のカレンダーを ICS で書き出す。ほかのカレンダー（ICS の URL・Google カレンダー・Microsoft 365 の予定表）を読みこむ

- ソースコード・説明：[exceedone/exment-plugins（groupware）](https://github.com/exceedone/exment-plugins/tree/main/groupware)
- ライセンス：GPL-3.0（Exment と同じ）。ibisOffice は AGPL-3.0-only です（[ibisOffice のライセンス](/ja/plugin_groupware?id=ibisoffice-のライセンス)）。
- プラグイン一覧での表示名：Exment Plugin Groupware。内部名は `ExmentGroupware`、URL は `/plugins/exment_groupware` です。

## はじめての方へ
システム管理者が入れて、使う機能をオンにすると、ユーザーはメニューから使えます。

<svg class="flow" viewBox="0 0 760 200" role="img" aria-label="Groupware を使いはじめるまで">
<title>機能の管理で入れる → メール・チャット・カレンダーをオン → 使える役割グループを選ぶ → Microsoft 365・Google の登録 → メールのアカウントを足す → Office でファイルを開く → チャットで話す → カレンダーをつなぐ</title>
<defs><marker id="gw0" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="38">システム</text>
<text class="left" x="18" y="56">管理者</text>
<rect class="box main" x="160" y="22" width="125" height="50" rx="8"/>
<text x="222" y="38" style="font-size:13px">機能の管理で</text>
<text x="222" y="56" style="font-size:13px">入れる</text>
<rect class="box" x="315" y="22" width="125" height="50" rx="8"/>
<text x="378" y="38" style="font-size:13px">メール・チャット・</text>
<text x="378" y="56" style="font-size:13px">カレンダーをオン</text>
<path class="line" marker-end="url(#gw0)" d="M285 47H313"/>
<rect class="box" x="470" y="22" width="125" height="50" rx="8"/>
<text x="532" y="38" style="font-size:13px">使える</text>
<text x="532" y="56" style="font-size:13px">役割グループを選ぶ</text>
<path class="line" marker-end="url(#gw0)" d="M440 47H468"/>
<rect class="box" x="625" y="22" width="125" height="50" rx="8"/>
<text x="688" y="38" style="font-size:13px">Microsoft 365・</text>
<text x="688" y="56" style="font-size:13px">Google の登録</text>
<path class="line" marker-end="url(#gw0)" d="M595 47H623"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">ユーザー</text>
<rect class="box" x="160" y="100" width="125" height="50" rx="8"/>
<text x="222" y="116" style="font-size:13px">メールの</text>
<text x="222" y="134" style="font-size:13px">アカウントを足す</text>
<rect class="box" x="315" y="100" width="125" height="50" rx="8"/>
<text x="378" y="116" style="font-size:13px">Office で</text>
<text x="378" y="134" style="font-size:13px">ファイルを開く</text>
<path class="line" marker-end="url(#gw0)" d="M285 125H313"/>
<rect class="box" x="470" y="100" width="125" height="50" rx="8"/>
<text x="532" y="116" style="font-size:13px">チャットで</text>
<text x="532" y="134" style="font-size:13px">話す</text>
<path class="line" marker-end="url(#gw0)" d="M440 125H468"/>
<rect class="box" x="625" y="100" width="125" height="50" rx="8"/>
<text x="688" y="116" style="font-size:13px">カレンダーを</text>
<text x="688" y="134" style="font-size:13px">つなぐ</text>
<path class="line" marker-end="url(#gw0)" d="M595 125H623"/>
<path class="line" marker-end="url(#gw0)" d="M688 72V86H222V98"/>
<text class="sub" x="380" y="186">Microsoft 365・Google の登録は、そのサインインを使うときだけです</text>
</svg>

## やりたいことから探す
| やりたいこと | 見るところ |
| --- | --- |
| 今のメールを、ブラウザーで読み書きする | [Web メール](/ja/plugin_groupware?id=Web-メール) |
| Microsoft 365・Gmail のメールをつなぐ | [Microsoft 365・Google を使うとき](/ja/plugin_groupware?id=Microsoft-365・Google-を使うとき) |
| Word・Excel・PowerPoint を、ダウンロードせずに開く・直す | [Office](/ja/plugin_groupware?id=Office) |
| 社内の連絡をチャットでする・声で話す | [チャット](/ja/plugin_groupware?id=チャット) |
| 予定を作る・ほかの人の予定を見る | [カレンダー](/ja/plugin_groupware?id=カレンダー) |
| 会議室・備品を予約する | [会議室・備品の予約](/ja/plugin_groupware?id=会議室・備品の予約) |
| Exment の予定を、ほかのカレンダーで見る | [カレンダーの連携](/ja/plugin_groupware?id=カレンダーの連携) |
| Google カレンダー・Microsoft 365 の予定を、Exment に読みこむ | [カレンダーの連携](/ja/plugin_groupware?id=カレンダーの連携) |
| うまく動かない | [よくある問題](/ja/plugin_groupware?id=よくある問題) |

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

![Web メールの受信トレイ](img/plugin_groupware/gw_mail.png)

### セキュリティ
- パスワード・トークンは、アプリケーションキー（`APP_KEY`）で暗号化して保存します。
- HTML メールは、サーバー側で危険な部分を除去したうえで、スクリプトが動作しない枠内に表示します。外部の画像は、「画像を表示」をクリックするまで読み込みません。
- 接続できるのは、インターネット上のアドレスのメール用ポートのみです。社内ネットワークのメールサーバーに接続する場合は、管理者が設定の「社内のネットワークのメールサーバーを許可する」をオンにします。

## Office
![Word のファイルを Office（ibisOffice）で開いた画面](img/plugin_groupware/gw_office.png)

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

### フォントのダウンロード
Office を初めて開いたとき、ibisOffice が約 100MB のフォントのダウンロードを案内します（BIZ UD ゴシック・明朝、外字や人名用の IPAmj 明朝・追加文字行政事務標準明朝などの日本語のフォントと、韓国語の Noto CJK）。このフォントがない PC でも、文書を作ったときと同じ見た目で表示・印刷するためのものです。

- ダウンロードしなくても Office は使えます。PC にあるフォントで表示するため、レイアウトが少し変わることがあります。あとから「ヘルプ → セットアップ」でダウンロードできます。
- フォントは ibisOffice の GitHub のサイトからダウンロードし（Exment のサーバーからではありません）、ブラウザーの中（IndexedDB）にだけ、ブラウザーごと・サイトごとに保存します。サーバーには保存しません。ブラウザーのサイトのデータを消すと消えます。

## チャット
グループや 2 人のルームで話します。初めは使いません。「管理者設定」→「機能の管理」で **チャット** をオンにすると、メニューの「チャット」から開けます。

![チャットのグループのルーム](img/plugin_groupware/gw_chat.png)

### 向いている会社
- 社内の連絡を、メールより気軽に、Exment の中で済ませたいところ。外のチャットのサービスにデータを置きたくないところ。

### できること
- **ルーム**：グループのルームは、作った人（持ち主）が名前とメンバーを決めます。だれでも出られます。2 人のルームは、2 人の間に 1 つです。
- **メッセージ**：改行・`code`・**太字**・リンク。`@名前` はその人に目立って見え、グループでは `@全員` も使えます。Ctrl+Enter で送ります。
- **ファイル**：付ける・貼りつける（10 個まで、1 つ 25 MB まで）。開けるのは、そのルームのメンバーだけです。
- **既読と未読**：自分のメッセージの下に「既読 n」、ルームの一覧に未読の数が出ます。
- **知らせ**：1 対 1 のメッセージと、自分の名前（か `@全員`）のあるメッセージで、ベルが鳴ります。プロジェクト管理（ExmentPM）があれば、その「通知」の設定のとおりメールや Teams にも送ります。「知らせを止める」で、そのルームの知らせを止められます。
- **残す期間**：ルームの持ち主は、メッセージを残す期間（30 日〜5 年、またはずっと）を決められます。古いものは、ファイルごと、プラグインのバッチが 5 分ごとに消します。
- **通話**：機能の管理で **通話** をオンにすると、ルームの［通話］で 4 人までの声の通話ができます。カメラと画面の共有もできます。ブラウザーどうしで直接つなぎ（WebRTC、暗号化）、録音はしません。カレンダーの予定からも、その予定の出席者のルームで通話を始められます。

### 動きと権限
- 新しいメッセージは、ページを見ている間は 3 秒ごと、ほかのタブのときは 30 秒ごとに確かめ、30 分なにもしないと止めます。新しいサーバーは要りません（Exment SaaS でも使えます）。
- ルームはメンバーだけが読めます。
- 使う人には、Groupware の「プラグインへのアクセス」のある役割グループが要ります（ないと 403 になります）。

## カレンダー
自分やほかの人の予定を、Exment の中で見る・作ることができます。会議室・備品の予約もできます。初めは使いません。「管理者設定」→「機能の管理」で **カレンダー** をオンにすると、メニューの「カレンダー」から開けます。

### できること
- **表示**：日・週・月・リストで見られます。「人を並べる」では、ほかの人の予定を横に並べて見られます（20 人まで）。日本の祝日も出ます。
- **予定**：件名・日時（終日も）・場所・メモ・参加者（100 人まで）を入れます。
- **くりかえし**：毎日・平日・毎週・毎月・毎年から選べます。変えるとき・削除するときは、「この回だけ」か「すべての回」を選びます。
- **参加者の返事**：参加者は、「出る」「出ない」「未定」で答えられます。
- **知らせ**：始まるとき、または 5 分前〜2 日前に、作った人と参加者（「出ない」と答えた人を除く）に、ベルとメールで知らせます。プロジェクト管理（ExmentPM）があれば、その「通知の受け取り方」に従います。
- **プロジェクト管理の課題**：ExmentPM があれば、課題の日程と期限を、カレンダーに重ねて見られます。
- **通話**：機能の管理で **通話** がオンなら、予定から通話を始められます。

### 使い方
1. 「予定を作る」を押すか、カレンダーの空いている所を押します。
2. 件名と日時を入れ、必要なら参加者・会議室・知らせを選びます。
3. 「公開の範囲」を選んで、保存します。

予定を変える・削除することができるのは、その予定を作った人だけです。

### 公開の範囲
| 公開の範囲 | 作った人・参加者 | それ以外の人 |
| --- | --- | --- |
| 全員 | すべて見える | すべて見える |
| 部署 | すべて見える | 選んだ部署の人は、すべて見える。ほかの人は「予定あり」だけ |
| 参加者だけ | すべて見える | 「予定あり」だけ |
| 「予定あり」とだけ見せる | すべて見える | 「予定あり」だけ |

「予定あり」のときに見えるのは、時間だけです。件名・場所・メモ・参加者・会議室は見えません。

### 会議室・備品の予約
1. システム管理者が、カレンダーの［会議室・備品］→［会議室・備品の一覧］で、会議室・備品を登録します（名前・種類・定員・メモ）。
2. 予定を作るときに、「会議室・備品」から選びます（1 つの予定に 10 個まで）。
3. ［会議室・備品］を押すと、その日の空きと予約が見られます。

- ほかの予定と時間が重なっていると、保存する前に知らせます。確かめてから保存することもできます。
- 重なった予約を保存させないときは、プラグインの設定の「会議室・備品が重なったとき」を「保存させない」にします。
- くりかえしの予定は、1 年先までの重なりを確かめます。
- 使わなくなった会議室は、一覧で「使う（予定で選べる）」を外します。前の予約は残ります。

## カレンダーの連携
自分のカレンダーをほかのカレンダーのソフトで見る（書き出し）ことと、ほかのカレンダーを Exment のカレンダーに読みこむことができます。初めは使いません。「管理者設定」→「機能の管理」で **カレンダーの連携（ICS）** をオンにすると（カレンダーが要ります）、カレンダーのツールバーに［連携］が出ます。

### 何がどちら向きに同期されるか
| 動き | 向き | 中身 | いつ |
| --- | --- | --- | --- |
| ICS の書き出し | Exment → カレンダーのソフト（Google カレンダーの「URL で追加」・Outlook・iPhone など） | その人の予定と参加する予定。30 日前から 365 日先まで。くりかえしは 1 回ずつに展開 | ソフトが URL を読むとき |
| ほかのカレンダー（ICS の URL） | ほかのカレンダー → Exment | 30 日前から 180 日先までの予定 | 15 分ごと・［今すぐ読む］ |
| Google カレンダー・Microsoft 365 の予定表 | Google・Microsoft → Exment | そのアカウントのメインのカレンダー（読むだけ） | 15 分ごと・［今すぐ読む］ |

- 読みこんだ予定は、その人のものとして入り、Exment では変えられません。Exment からほかのカレンダーへは書きません。
- ほかの人には、リンクの見せ方の設定のとおり「予定あり」だけ（初めの設定）か、件名と場所も見せます。
- 書き出しの URL では、ログインしていない人がその人のカレンダーを見たときと同じものだけが見えます（「全員」の予定は件名と場所、それ以外は「予定あり」など）。

### 設定
1. カレンダーの［連携］→［URL を作る］で、書き出しの URL（`https://（サイト）/gw-calendar/ics/（トークン）.ics`）を作り、カレンダーのソフトに登録します。
2. ほかのカレンダーを読むときは、［カレンダーを足す］で、名前・ICS の URL・ほかの人への見せ方を入れます（1 人 10 個まで）。
3. Google・Microsoft のカレンダーを読むときは、システム管理者が Google・Microsoft にアプリを登録し、プラグインの設定（「カレンダー：Google カレンダーの読みこみ」など）にクライアント ID とシークレットを入れます。使う人は［Google と連携］［Microsoft と連携］でサインインします。

![カレンダーの［連携］の画面](img/plugin_groupware/gw_calendar.png)

### 間隔と手で動かすとき
- ほかのカレンダーは、15 分ごとに少しずつずらして読みます（プラグインのバッチ `php artisan exment:batch --name=ExmentGroupware --param1=calendar` と、カレンダーの画面を開いたあと）。すぐ読むときは［今すぐ読む］を押します。
- Google は、変わったものだけを読みます。

### ぶつかったとき・消したとき
- ほかのカレンダーが正です。ほかのカレンダーで消した予定は、次に読んだときに Exment からも消えます。
- 読めなかったときは、そのリンクに理由を残し、次はもっと待ってから読みます（4 時間まで）。読めないカレンダーで、画面がエラーになることはありません。

### 止め方とログ
- 1 つのカレンダーを止めるときは、［連携］の画面でそのリンクを消します。書き出しの URL を知られたくなくなったときも、［連携］の画面で扱います。
- 全部止めるときは、機能の管理で「カレンダーの連携（ICS）」をオフにします。
- 読めたか・読めなかったかは、［連携］の画面のリンクごとに出ます。

### 鍵と権限
- ほかのカレンダーの URL と、Google・Microsoft のトークンは、暗号化して保存し、画面とログには出しません（画面に出るのはホスト名だけ）。
- Google は `calendar.readonly`、Microsoft は `Calendars.Read`・`offline_access` の許可だけを求めます（読むだけ）。
- ほかのカレンダーは、インターネットのアドレスの 80・443・8080・8443 番だけを読みます。HTTP のプロキシは通しません。
- 書き出しの URL はルートのキャッシュ（`php artisan route:cache`）があると動かないことがあります。キャッシュしているサイトは、プラグインを入れたあとに作りなおします。

## 機能の管理（Exment v7.2.1 以降）
- Web メールは、「管理者設定」→「[機能の管理](/ja/feature)」に「メール」（`exment_groupware.mail`）として表示されます。システム管理者が、使う・使わないと、利用できる役割グループを選択します。
- 以前からこのプラグインをインストールしていたサイトでは、更新後も「使う」のままです。**新規にインストールしたサイトでは、初期状態が「使わない」です**。機能の管理で「メール」を「使う」にしてください（「使わない」の間は、メールの画面は 404 になります）。
- Office は、ファイル共有の機能の設定に従います。ファイル共有が「使わない」の場合、ファイル共有の「Office で開く」は使用できません。
- カレンダーは「カレンダー」、ほかのカレンダーとの連携は「カレンダーの連携（ICS）」として表示されます。どちらも、初期状態は「使わない」です。

## 動作要件
- Exment 7.2 以上と PHP 8.2 以上（Groupware 0.6.5 以降）。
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
| 開くたびに 10 秒ほど待つ | [Web サーバーの設定](?id=web-サーバーの設定)で、圧縮とキャッシュを有効にする |

## 関連項目
- [公式プラグイン](/ja/plugin_official)
- [ファイル共有](/ja/file_server)
- [README（GitHub）](https://github.com/exceedone/exment-plugins/blob/main/groupware/README.md)

## 次のページ
[SNS ツール](/ja/plugin_sns)
