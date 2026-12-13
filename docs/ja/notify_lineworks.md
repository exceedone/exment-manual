# LINE WORKS に通知する

通知を **LINE WORKS** の Bot から、トークルームや個人あてに送信できます（Exment 7.3.0 以降）。
LINE WORKS API 2.0 の Bot を使用します。

- **LINE WORKS（トークルーム）**：Bot が参加しているトークルーム（チャンネル）に送信します
- **LINE WORKS（個人あて）**：通知対象のユーザーに、1 人ずつ送信します。送信先は、ユーザーの LINE WORKS の ID（初期値はメールアドレス）です。受信者の言語（[ユーザーの言語](/ja/user_locale)）で送信します
- 送信する内容は、件名・本文（テキストのみ）・データへのリンクです（2000 文字まで）

## 1. LINE WORKS Developers Console で準備する

LINE WORKS の管理者が行います。

1. [LINE WORKS Developers Console](https://dev.worksmobile.com/) で **アプリ** を作成し、**Client ID** と **Client Secret** を控えます
2. アプリの **OAuth Scopes** に `bot` を追加します
3. アプリの **Service Account** を発行し、**Private Key** をダウンロードします。Service Account（`xxxx.serviceaccount@...`）を控えます
4. **Bot** を作成し、**Bot ID** を控えます
5. LINE WORKS の管理画面で、Bot をテナントに追加し、利用するユーザーに公開します
6. トークルームに送信する場合は、そのトークルームに Bot を招待し、トークルームの **チャンネル ID** を控えます

> Client Secret と Private Key は秘密の情報です。これらを持っている人は、Bot としてメッセージを送信できます。

## 2. Exment で設定する

システム管理者が行います。

1. [機能の管理](/ja/feature) で **「LINE WORKS への通知」** を「使う」にします（初期状態では「使わない」です）
2. 「システム設定」→「詳細設定」の **「LINE WORKS（Bot）」** に、Client ID・Client Secret・Service Account・Private Key・Bot ID を入力して保存します
    - Private Key には、ダウンロードした鍵ファイルの内容をそのまま貼り付けます
    - Client Secret と Private Key は暗号化して保存され、保存後は画面に表示されません。変更する場合は新しい値を入力し、削除する場合は「Client Secret を消す」「Private Key（秘密鍵） を消す」をオンにします
3. 個人あてに、メールアドレスではない LINE WORKS の ID で送信する場合は、**「LINE WORKS の ID の列」** で、その ID を入力したユーザーの列を選択します

## 3. 通知を作る

[通知の設定](/ja/notify) の「実施アクション」で選択します。

- **LINE WORKS（トークルーム）**：「LINE WORKS のトークルームの ID」に、チャンネル ID を入力します
- **LINE WORKS（個人あて）**：「通知対象」を選択します（メールなどと同じです）

## 送れなかったとき

- 送信に失敗した場合は、何回か再送します（キューのワーカーがある場合は 1 分後・5 分後）
- それでも送信できない場合は、通知を作成したユーザー（不明な場合はシステム管理者）の画面のお知らせに、送信先と原因が届きます
- 送信先の接続は、[Webhook](/ja/notify_webhook) と同様に確認します。サーバーから `auth.worksmobile.com` と `www.worksapis.com` に https で接続できるようにしてください
