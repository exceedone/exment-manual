# Teams の個人のチャットに通知する
Teams を利用している組織で、Exment の通知を Teams で受け取りたい管理者向けのページです。

通知を、ユーザーごとの **Teams の個人のチャット** に直接送信できます（Exment 7.2.6 以降）。
Exment が Teams の **ワークフロー**（Power Automate）に通知の内容を送信し、ワークフローがそのユーザーのチャットにボット（フロー ボット）として投稿します。

- 送信する内容は、件名・本文・データへのリンクです。Teams では、件名が太字の見出しになり、本文は段落や番号付きリストを保ったまま、「開く」ボタン付きのカード（Adaptive Card）として届きます
- 通知テンプレートの件名と本文は、受信者の言語（[ユーザーの言語](/ja/user_locale)）のものを使用します
- 送信先の Teams アカウントは、Exment のユーザーの **メールアドレス** で特定します

<svg class="flow" viewBox="0 0 760 150" role="img" aria-label="Teams の個人のチャットに届くまで">
<title>Exment の通知が、Teams のワークフローの URL に送られ、ワークフローがフロー ボットとして、その人のチャットに投稿する</title>
<defs><marker id="tm1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="30" width="200" height="80" rx="8"/><text x="110" y="56">Exment の通知</text><text class="sub" x="110" y="82">実施アクション「Teams（個人あて）」</text>
<rect class="box main" x="280" y="30" width="200" height="80" rx="8"/><text x="380" y="56">Teams のワークフロー</text><text class="sub" x="380" y="82">Webhook 要求を受信したとき</text>
<rect class="box" x="550" y="30" width="200" height="80" rx="8"/><text x="650" y="56">その人のチャット</text><text class="sub" x="650" y="82">フロー ボットからカード</text>
<path class="line" marker-end="url(#tm1)" d="M210 70H278"/>
<path class="line" marker-end="url(#tm1)" d="M480 70H548"/>
<text class="sub" x="380" y="135">送り先は、Exment のユーザーのメールアドレス（＝ Teams のアカウント）</text>
</svg>

> 従来のチャネルへの送信方法（[Webhook](/ja/notify_webhook) の Microsoft Teams）で使用している Office 365 コネクタは、Microsoft が廃止を進めています。同じワークフローを使って、チャネルにも送信できます（後述の「チャネルに送るとき」を参照）。

## 1. Teams でワークフローを作る

ワークフローは、Teams を利用している組織のユーザーが作成します（作成したユーザーのアカウントで実行されます）。

1. Teams の左側の「アプリ」から **ワークフロー**（Workflows）を開き、「作成」→「最初から作成」を選択します
2. トリガーに **「Teams Webhook 要求を受信したとき」**（When a Teams webhook request is received）を選択します
   - 「フローをトリガーできるユーザー」は **「すべてのユーザー」**（Anyone）にします。この場合、Exment からの要求は、アドレスを知っているかどうかだけで受け付けられます。**アドレスは外部に漏れないよう管理してください**
3. 「新しいステップ」で **「チャットまたはチャネルでカードを投稿する」**（Post card in a chat or channel）を追加します
   - 投稿者：**フロー ボット**
   - 投稿先：**フロー ボットとチャットする**
   - 受信者：「式」に `triggerBody()?['to_email']` と入力します
   - アダプティブ カード：「式」に `triggerBody()?['card']` と入力します
4. 保存すると、トリガーに **HTTP POST の URL** が生成されます。この URL をコピーします

### Exment が送る JSON

ワークフローは、次の形式の JSON を受け取ります。カード（`card`）は Exment が生成するため、ワークフローではそのまま投稿するだけです。

```json
{
  "to_email": "user1@example.com",
  "title": "課題が更新されました（No.123）",
  "body": "**ログインできない**\n\n1. 状態を「対応中」に変えました",
  "url": "https://exment.example.com/data/issue/123",
  "sender": "山田 太郎",
  "locale": "ja",
  "card": { "type": "AdaptiveCard", "version": "1.4", "body": [ ... ], "actions": [ ... ] }
}
```

トリガーの「要求本文の JSON スキーマ」を使用する場合は、次の内容を入力してください。

```json
{
  "type": "object",
  "properties": {
    "to_email": { "type": "string" },
    "title": { "type": "string" },
    "body": { "type": "string" },
    "url": { "type": ["string", "null"] },
    "sender": { "type": ["string", "null"] },
    "locale": { "type": "string" },
    "card": { "type": "object" }
  }
}
```

## 2. Exment に設定する

1. 「設定：システム」（以前のバージョンから使っているサイトでは「管理者設定」）→「機能の管理」で **「Teams の通知（個人のチャット）」** を「使う」にします（初期状態では「使わない」です）
2. 「システム設定」（詳細設定）の **「Teams（ワークフロー）」** の「新しいアドレス」に、コピーした URL を入力して保存します
   - アドレスは秘密の値のため、保存後は画面に表示されません（「設定済み（表示しません）」とだけ表示されます）。空欄のまま保存すると、現在のアドレスが引き続き使用されます。削除する場合は「アドレスを消す」をオンにして保存します
   - アドレスは操作ログにも記録されません
3. 通知の設定（[通知](/ja/notify)）で、「実施アクション」に **「Teams（個人あて）」** を選択し、「通知対象」（ユーザー・組織の列、作成者など）を選択します

## チャネルに送るとき

ワークフローの「投稿先」を **チャネル** にして、チームとチャネルを選択します（受信者の式は不要です）。Exment 側では、その通知の通知対象を 1 人にしてください（通知対象 1 人につき 1 回送信するため、通知対象が多いと同じカードが何度も投稿されます）。

## うまく届かないとき

- Exment のログ（storage/logs）に「the Teams workflow answered …」と出力されている場合は、ワークフローの実行履歴（Teams のワークフロー → 該当のフロー → 実行の履歴）で原因を確認します
- 受信者が見つからない場合は、Exment のユーザーのメールアドレスが、Teams のアカウント（組織のメールアドレス）と一致しているかを確認します
- 何も起きない場合は、機能の管理で「Teams の通知（個人のチャット）」が「使う」になっているか、システム設定にアドレスが入力されているかを確認します
- 同じカードがチャネルに何度も投稿される場合は、通知対象の人数を確認します（1 人につき 1 回送信します）

## 次のページ
- [通知](/ja/notify)
- [Webhookに通知を行う場合の設定](/ja/notify_webhook)（Slack・チャネルの Teams）
