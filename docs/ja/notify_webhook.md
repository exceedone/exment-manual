# Webhookに通知を行う場合の設定
Slack や Microsoft Teams に通知を送信するには、「Webhook URL」が必要です。Webhook URL は、通知を受信するための専用の URL です。  
このページでは、Webhook URL の取得方法と、Slack で特定のユーザーにメンションを付けるための設定について説明します。

| 目的 | 参照先 |
|---|---|
| Slack に通知する | [Slack取得手順](/ja/notify_webhook?id=slack取得手順) |
| Microsoft Teams に通知する | [Microsoft Teams取得手順](/ja/notify_webhook?id=microsoft-teams取得手順) |
| Microsoft Teams のチャネルに、ワークフローで通知する（v7.3.3 以降） | [Microsoft Teams のワークフローの URL](/ja/notify_webhook?id=microsoft-teams-のワークフローの-url) |
| Slack の通知で、ユーザーにメンションを付ける | [Slack ID設定方法](/ja/notify_webhook?id=slack-id設定方法) |
| 任意の URL に JSON で送信する（v7.3.0 以降） | [JSON の Webhook](/ja/notify_webhook?id=json-の-webhook) |

## Slack取得手順
Slack アプリを作成して、Incoming Webhook（着信 Webhook）を追加します。  
> 下の画像は以前の Slack の画面です。いまの画面とは異なる場合があります。

1. 次の URL を開き、Slack にサインインします。  
https://api.slack.com/apps  

2. 「Create New App」をクリックし、アプリ名と通知先のワークスペースを指定して、Slack アプリを作成します。すでに作成したアプリを使うこともできます。

3. アプリの設定画面で「Incoming Webhooks」を開き、「Activate Incoming Webhooks」をオンにします。

4. 「Add New Webhook to Workspace」をクリックし、通知先のチャンネルを選んで、アプリの投稿を許可します。  
![通知](img/notify/notify_slack1-b.png)  

5. 「Webhook URLs for Your Workspace」に Webhook URL が作成されるので、コピーします。  
![通知](img/notify/notify_slack2-b.png)  

6. コピーした Webhook URL を、Exment の通知設定に貼り付けます。

## Microsoft Teams のワークフローの URL
※v7.3.3 以降で使用できます。

実施アクション「Microsoft Teams通知」の Webhook URL に、Teams のワークフロー（Power Automate）の URL を入力できます。Office 365 コネクタ（Incoming Webhook）の廃止後も、チャネルに通知できます。

1. Teams で、通知したいチャネルの「…」（その他のオプション）から「ワークフロー」を開きます。
2. テンプレート「Webhook 要求を受信したらチャネルに投稿する」（Post to a channel when a webhook request is received）を選択します。
3. ワークフローの名前と接続を確認し、通知先のチームとチャネルを選択して、ワークフローを追加します。
4. 表示された URL をコピーします。
5. Exment の通知設定で、実施アクション「Microsoft Teams通知」を選択し、コピーした URL を Webhook URL に貼り付けます。

- Exment は URL のホスト名で送信の形式を切り替えます。ホスト名が `*.logic.azure.com`・`*.powerplatform.com`・`*.powerautomate.com`・`*.flow.microsoft.com` の場合は、Adaptive Card（件名を太字の見出し、本文を段落にしたカード。HTML のタグは除きます）として送信します。
- それ以外の URL（これまでのコネクタの URL）には、これまでと同じ形式で送信します。使用中のコネクタの設定は、変更しなくてもそのまま動作します。
- ワークフローの URL を知っている人は、だれでもそのチャネルに投稿できます。URL は外部に漏れないよう管理してください。
- ユーザー個人のチャットに送信する場合は、実施アクション「Teams（個人あて）」を使用します（[Teams の個人のチャットに通知する](/ja/notify_teams)）。

## Microsoft Teams取得手順
> **この方法で使う Office 365 コネクタ（Incoming Webhook）は、Microsoft が廃止を進めています。** これから設定する場合は、Teams のワークフロー（Power Automate）を使う方法をおすすめします。v7.3.3 以降は、上の「[Microsoft Teams のワークフローの URL](/ja/notify_webhook?id=microsoft-teams-のワークフローの-url)」の手順で、実施アクション「Microsoft Teams通知」のままワークフローに送信できます。また、実施アクション「Teams（個人あて）」で、ユーザー個人のチャットにも、チャネルにも送信できます（[Teams の個人のチャットに通知する](/ja/notify_teams)の「[チャネルに送るとき](/ja/notify_teams?id=チャネルに送るとき)」）。以下は、すでにコネクタを使っている場合の手順です。

1. Teams を開き、通知したいチームの「チームを管理」をクリックします。  
![通知](img/notify/notify_teams1.png)  

2. 「アプリ」タブをクリックします。  
![通知](img/notify/notify_teams2.png)

3. 「その他のアプリ」タブをクリックします。  
![通知](img/notify/notify_teams3.png)

4. 「Incoming Webhook」をクリックします。  
![通知](img/notify/notify_teams4.png)

5. 「インストール」をクリックします。  
![通知](img/notify/notify_teams5.png)

6. 通知先のチャネルを選択し、「設定」をクリックします。  
![通知](img/notify/notify_teams6.png)

7. 通知に使用する名前を入力し、「作成」をクリックします。  
![通知](img/notify/notify_teams7.png)

8. Webhook URL が作成されるので、URL をコピーし、「完了」をクリックします。  
![通知](img/notify/notify_teams8-b.png)

9. コピーした Webhook URL を、Exment の通知設定に貼り付けます。


## Slack ID設定方法
Slack の通知で、特定のユーザーにメンションを付けるための設定です。  
ユーザーごとの Slack ID を登録する列を作成し、システム設定でその列を選択します。この設定は、最初に 1 回だけ行います。

1. [カスタムテーブル](/ja/table)設定画面で、「ユーザー」テーブルの「カスタム列設定」リンクをクリックします。  
![通知](img/notify/notify_slack3.png) 

2. 「ユーザー」テーブルの[カスタム列](/ja/column)設定画面で、次のカスタム列を追加します。
    - 列名(英数字)、列表示名：任意の名称
    - 列種類：「1行テキスト」

    ![通知](img/notify/notify_slack4.png) 

3. [システム設定](/ja/system_setting)画面の「詳細設定」で、「Slack ID設定列(ユーザー)」に、追加した Slack ID の列を選択します。  
![通知](img/notify/notify_slack5.png) 

4. ユーザーデータの編集画面で、各ユーザーの Slack ID を入力します。そのユーザーへの通知に、メンションが付きます。  
※ Slack の画面でユーザー ID を確認する方法は、[こちら](https://auto-worker.com/blog/?p=27)をご確認ください。  
![通知](img/notify/notify_slack6.png) 

以上で、通知設定画面から、ユーザーデータに入力した Slack ID にメンションを付けられるようになります。  
通知設定画面では、「通知対象」の表示が次のように変わります。（上：Slack ID を設定していない場合、下：設定した場合）

![通知](img/notify/notify_slack7.png) 
![通知](img/notify/notify_slack8.png) 

## JSON の Webhook
※この機能は、Exment v7.3.0 以降で使えます。

「実施アクション」で「Webhook（JSON）」を選択すると、データを JSON 形式で任意の URL に送信します。Zapier・n8n・Power Automate や、独自に作成したプログラムで受信できます。

### 使えるようにする
データの値を外部に送信するため、初期状態では使用できません。システム管理者が「[機能の管理](/ja/feature)」で「Webhook の通知（JSON）」を有効にしてください。

### 通知の設定
通知設定の「実施アクション」で「Webhook（JSON）」を選択し、次の 3 項目を入力します。

| 項目 | 説明 |
|---|---|
| Webhook URL | 送信先の URL（http または https）。このサーバー自身や、社内のアドレスには送信できません（Slack・Teams と同様） |
| 送る列 | 送信するデータの列。選択しなかった列は送信しません。データの ID・名前・URL は常に送信します |
| 署名の秘密の値 | 入力すると、送信する JSON に署名を付けます。受信側で同じ値を使って、正規の送信であるかを検証できます。保存すると暗号化され、後から確認することはできません |

### 送る JSON
`Content-Type: application/json` の本文を POST で送信します。

```json
{
  "event": "exment.notify",
  "id": "3f2c6a1e-6c1b-4d8e-9a57-2f1d0c9b7e11",
  "sent_at": "2026-11-26T10:15:30+09:00",
  "trigger": "create_update_data",
  "action": "updated",
  "notify": { "id": 12, "name": "案件の更新" },
  "table": { "name": "deal", "label": "案件" },
  "record": {
    "id": 101,
    "label": "A 社 更新",
    "url": "https://exment.example.com/admin/data/deal/101",
    "created_at": "2026-11-20T09:00:00+09:00",
    "updated_at": "2026-11-26T10:15:29+09:00",
    "deleted": false,
    "values": { "status": "2", "amount": 1200000 },
    "texts": { "status": "商談中", "amount": "1,200,000" }
  },
  "user": { "id": 3, "name": "山田 太郎" },
  "subject": "[案件 101]データが更新されました",
  "body": "…メールテンプレートの本文…"
}
```

| 項目 | 説明 |
|---|---|
| trigger | 通知のトリガー。time（日時）・create_update_data（データの作成・更新）・button（ボタン）・workflow（ワークフロー） |
| action | データの作成・更新時の操作内容。created・updated・comment・attachmented |
| record.values | 選択した列の保存値（ユーザーや他のテーブルのデータは ID） |
| record.texts | 選択した列の、画面に表示される値 |
| subject・body | 通知のメールテンプレートの件名と本文 |

あわせて、次のヘッダーを送信します。

| ヘッダー | 内容 |
|---|---|
| X-Exment-Event | `exment.notify` |
| X-Exment-Delivery | 送信ごとに異なる ID（本文の `id` と同じ）。同じ ID が 2 回届いた場合、2 回目は無視できます |
| X-Exment-Timestamp | 送信時刻（UNIX 時間、秒） |
| X-Exment-Signature | 「署名の秘密の値」を入力した場合のみ。`sha256=` のあとに、「時刻 + `.` + 本文」の HMAC-SHA256（16 進） |

### 受け取る側で署名を確かめる
本文は、受信したバイト列のまま使用してください（JSON を解析してから再生成すると、署名が一致しません）。また、タイムスタンプが古いリクエストを拒否すると、同じ通知を再送するリプレイ攻撃を防げます。

PHP の例：

```php
$secret = '（署名の秘密の値）';
$body = file_get_contents('php://input');
$timestamp = $_SERVER['HTTP_X_EXMENT_TIMESTAMP'] ?? '';
$signature = $_SERVER['HTTP_X_EXMENT_SIGNATURE'] ?? '';

$expected = 'sha256=' . hash_hmac('sha256', $timestamp . '.' . $body, $secret);
if (!hash_equals($expected, $signature) || abs(time() - (int)$timestamp) > 300) {
    http_response_code(401);
    exit;
}
$data = json_decode($body, true);
```

Node.js（Express）の例：

```js
const crypto = require('crypto');
app.post('/exment', express.raw({ type: 'application/json' }), (req, res) => {
  const timestamp = req.get('X-Exment-Timestamp') || '';
  const expected = 'sha256=' + crypto.createHmac('sha256', process.env.EXMENT_SECRET)
    .update(timestamp + '.' + req.body).digest('hex');
  const signature = req.get('X-Exment-Signature') || '';
  const ok = signature.length === expected.length
    && crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
    && Math.abs(Date.now() / 1000 - Number(timestamp)) <= 300;
  if (!ok) return res.sendStatus(401);
  const data = JSON.parse(req.body);
  res.sendStatus(204);
});
```

### 送れなかったとき
- 受信側は、2xx（200・204 など）を返してください。それ以外の応答は、送信失敗として扱います。
- 5xx・408・429 が返った場合や、接続できなかった場合は、合計 3 回まで再送します。再送の間隔は、キューのワーカーがある場合は 1 分後・5 分後、ない場合（`QUEUE_CONNECTION=sync`）は 1 秒後・2 秒後です。
- それ以外の 4xx と、別の URL へのリダイレクト（3xx）では再送しません。リダイレクト先への送信も行いません。
- 最終的に送信できなかった場合は、その通知を作成したユーザーに、画面のお知らせ（ベル）に表示します。お知らせには、送信先のホスト名のみを記載します。
- 送信は、データ保存時の画面の応答のあと（またはキュー）で行います。そのため、保存処理が送信を待つことはありません（[通知を送るとき](/ja/additional_queue?id=通知を送るとき)）。
