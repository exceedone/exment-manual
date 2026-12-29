# ファイアウォール・プロキシに保存を止められるとき

Exment のサーバーの前に、ファイアウォール（AWS WAF・Cloudflare・社内のプロキシなど）を置いていると、保存の内容によっては、Exment に届く前に止められることがあります。  
このページでは、そのときの見分け方と、直し方の例を説明します。

> この知らせとセキュリティチェックの項目は、v7.3.x からです。

<figure class="dg" data-dg="fw_where" role="group" aria-label="保存が止められる場所">
<div class="dg-row">
<div class="dg-node c-teal"><i class="dg-i i-globe"></i><div class="dg-t"><b>ブラウザー</b><small>保存を押す</small></div></div>
<div class="dg-arrow"><span>保存の内容</span></div>
<div class="dg-node c-amber main"><i class="dg-i i-shield"></i><div class="dg-t"><b>ファイアウォール</b><small>AWS WAF・Cloudflare・</small><small>社内のプロキシなど</small></div></div>
<div class="dg-arrow"><span>問題なし</span></div>
<div class="dg-node c-violet"><i class="dg-i i-server"></i><div class="dg-t"><b>Exment</b><small>保存される</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-red h main"><i class="dg-i i-warn"></i><div class="dg-t"><b>攻撃に使われる言葉があると、<wbr>ファイアウォールで止められる</b><small>例：http://localhost/、../、&lt;script&gt;</small><small>Exment には届かない</small></div></div>
<div class="dg-node c-blue h"><i class="dg-i i-file"></i><div class="dg-t"><b>画面に出る知らせ</b><small>「保存が通信の途中で拒否されました（ファイアウォールなど）」</small><small>書いた内容は、フォームに残っている</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">Exment の権限の問題ではなく、<wbr>途中のファイアウォールが止めています</figcaption>
</figure>

## どんなときに起きるか

ファイアウォールは、送られた本文の中に、攻撃に使われる文字列がないかを確認しています。次のような文字列を書くと、通常の保存でも止められることがあります。

- `http://localhost/`・`http://127.0.0.1/`・`http://10.0.0.1/` のような、サーバー自身や社内のアドレス
- `169.254.169.254`（クラウドのメタデータのアドレス）
- `../`・`../../etc/passwd`・`C:\Windows\` のようなパス
- `<script>` のようなタグ、とても長い本文

たとえば、セキュリティの報告や、サーバーの手順を課題やコメントに書いたときです。

## 見分け方

### 画面の知らせ

Exment は、自分の応答に `X-Exment` というヘッダーを付けています。保存のときに、このヘッダーのない 403・406・413 などが返ると、画面の上に次のように表示します。

> 保存が通信の途中で拒否されました（ファイアウォールなど）

「権限がありません」とは表示しません。書いた内容は、フォームに残っています。  
「詳細」を押すと、ステータス・送り先・応答のヘッダーの名前・応答の最初の行が表示されます。管理者に伝えるときは、この内容をコピーしてください。

通常のフォームの保存（ページが切りかわる保存）が止められたときは、ファイアウォールのページが表示されます。ブラウザーの「戻る」でフォームに戻ると、「前の保存が Exment に届かなかったかもしれません（ファイアウォールなど）」と表示されます。

### ブラウザーのログ

「ブラウザーのログ」を使っているときは、そのリクエストの行に「not answered by Exment (a firewall or a proxy in front?)」と、応答のヘッダーの名前が残ります。本文の中身は残しません。

### セキュリティチェック

管理者は、「設定：システム」→「セキュリティチェック」の「サイト前段のファイアウォール」で、「テスト」を押します。このブラウザーから、上の文字列を入れた小さな本文を自分のサイトに送り、止められるかを確認します。

- 「問題なし」：前で止められていません。
- 「修正してください」：前で止められました。下の「対処方法」のとおりに、ファイアウォールの設定を見直してください。

### ファイアウォールの記録

どのルールで止めたかは、ファイアウォールの記録でわかります。

- AWS WAF：Web ACL の「サンプルリクエスト」、または `aws wafv2 get-sampled-requests`。ログを CloudWatch Logs などに出していれば、そのログ
- Cloudflare：「セキュリティ」→「イベント」

## 直し方

<figure class="dg" data-dg="fw_fix" role="group" aria-label="ファイアウォールの設定の直し方">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-search"></i><div class="dg-t"><b>止めたルールを調べる</b><small>ファイアウォールの記録を見る</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h main"><i class="dg-n corner">2</i><i class="dg-i i-link"></i><div class="dg-t"><b>保存の URL だけ、そのルールを外す</b><small>例：/admin/data/</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">3</i><i class="dg-i i-check"></i><div class="dg-t"><b>もう一度テストする</b><small>セキュリティチェックの「テスト」</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>止められた URL だけ外す</b><span class="dg-chips"><span>よい</span></span><small>ログインや API などは、今までどおり守られる</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>ルールを丸ごと外す</b><span class="dg-chips"><span>よくない</span></span><small>ほかの URL も、守られなくなる</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">外す所を、<wbr>できるだけせまくします</figcaption>
</figure>

**ルールを丸ごと外さないでください。** 止められた URL（パス）だけ、そのルールを外します。ほかの URL（ログイン・API など）は、今までどおり守ります。

### AWS WAF（マネージドルール）の例

AWS のマネージドルール `AWSManagedRulesCommonRuleSet` では、`EC2MetaDataSSRF_BODY`・`GenericRFI_BODY`・`GenericLFI_BODY`・`CrossSiteScripting_BODY`・`SizeRestrictions_BODY` などが、本文の文字列で止めます。

1. マネージドルールのグループで、止めているルールだけを「Count」（記録だけ）にします（ルールのアクションのオーバーライド）。
2. そのルールのラベル（例：`awswaf:managed:aws:core-rule-set:GenericLFI_Body`）が付いたリクエストを Block する、自分のルールを、マネージドルールのあとに足します。
3. その自分のルールに、「URI のパスが、保存の URL（例：`/admin/data/`・`/admin/files`・`/fileupload` で終わるもの）ならば止めない」という条件を入れます。

こうすると、保存の URL では本文の文字列で止めず、ほかの URL では今までどおり止めます。変更する前の Web ACL は、`aws wafv2 get-web-acl` で保存しておいてください。

### Cloudflare の例

「セキュリティ」→「WAF」で、止めているマネージドルールに「例外（スキップ）」を作ります。

- 条件：URI のパスが保存の URL で始まる（例：`/admin/data/`）
- スキップするもの：止めているルール（イベントに出たルールの ID）だけ

### 社内のプロキシ

プロキシの管理者に、止められたときの時刻・送り先のパス・ステータス（「詳細」の内容）を伝えて、その URL だけ外してもらってください。

## 本文が大きすぎるとき（413）

本文の大きさで止められるときは、ファイアウォールのほかに、Web サーバーの上限もあります。

- nginx：`client_max_body_size`（既定 1 MB）
- PHP：`post_max_size`・`upload_max_filesize`（[php.ini の設定](/ja/additional_php_ini)）
- Exment の文字の上限：`.env` の `EXMENT_CHAR_LENGTH_LIMIT_COUNT`（既定 63,999 文字）

## 関連

- [リバースプロキシを採用している場合の設定](/ja/additional_reverse_proxy)
- [トラブルシューティング](/ja/troubleshooting)
