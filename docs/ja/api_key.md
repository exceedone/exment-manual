# API キー
ユーザーは自分で API キーを作成し、プログラムや AI から、自分の権限で Exment の API を呼び出せます。キーは、OAuth のアクセストークンの代わりに `Authorization: Bearer exk_...` として送信します。  
このページは、自分のスクリプトや AI ツールから Exment を利用したいユーザーと、その利用を許可するシステム管理者向けの説明です。

※この機能は、Exment v7.2.1 以降で利用できます。  
※初期状態では「使わない」に設定されています。システム管理者が「設定：システム」→「[機能の管理](/ja/feature)」で「ユーザーの API キー」を「使う」に設定し、利用できる役割グループを選択してください。  
※OAuth のアクセストークン（[API設定](/ja/api)）も、これまでどおり利用できます。どちらを使うかは、[どの方法で API を呼ぶか](/ja/api?id=どの方法で-api-を呼ぶか)をご覧ください。

<figure class="dg" data-dg="api_key" role="group" aria-label="API キーを利用するまでの流れ">
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-n corner">1</i><i class="dg-i i-gear"></i><div class="dg-t"><b>機能を有効にする</b><small>システム管理者・機能の管理</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber"><i class="dg-n corner">2</i><i class="dg-i i-key"></i><div class="dg-t"><b>キーを作成する</b><small>ユーザー・1 回だけ表示</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet main"><i class="dg-n corner">3</i><i class="dg-i i-code"></i><div class="dg-t"><b>API を呼び出す</b><small>Bearer exk_...</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-gray"><i class="dg-n corner">4</i><i class="dg-i i-lock"></i><div class="dg-t"><b>キーを止める</b><small>不要になったら</small></div></div>
</div>
<figcaption>管理者が機能を有効にし、ユーザーがキーを作成して控え、プログラムや AI がキーを付けて API を呼び出す。不要になったらキーを止める</figcaption>
</figure>

<!-- mv:api_keys -->
**動画で見る（90秒）**  
API キーを作り、AI から Exment のデータを読むまでの流れが分かります。

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/api_keys_ja.webp" width="1280" height="720" aria-label="API キー" style="max-width:100%;height:auto"><source src="/media/howto/api_keys_ja.mp4" type="video/mp4"><track kind="captions" srclang="ja" label="日本語" src="/docs/media/howto/api_keys_ja.vtt"></video>

<small>声：VOICEVOX:四国めたん（合成音声）。画面のデータと名前は架空です。</small>
<!-- /mv:api_keys -->

## 自分のキーを作る
1. 右上のユーザーメニューの「設定」を開き、［API キー・MCP］をクリックします（URL は `/auth/api_keys`）。システム管理者は、「APIアプリ設定」の画面の［ユーザーの API キー・MCP］からも開けます。
2. 「キーを作る」欄に、以下の項目を入力します。
3. ［作る］をクリックします。
4. 画面上部に表示された新しいキーを、すぐにコピーして控えてください。

![API キー](img/api_key/api_key_mine.png)

| 項目 | 内容 |
|---|---|
| 名前 | キーの用途がわかる名前 |
| 何に使いますか | 「読むだけ（自分で使う）」（me・table_read・view_read・value_read・workflow_read・notify_read）、「AI（MCP）から接続」（[MCP サーバー](/ja/mcp)のツールが読み取るもの）、「ほかのシステムから API で接続」（読み取りのほかに、登録・更新もします）、「WebDAV（ファイルサーバー）」（[ファイル共有を WebDAV で開く](/ja/file_server_webdav)ためのパスワード）から選びます。「選ぶ」で範囲を個別に選択することもできます |
| テーブル | 「閲覧できるすべてのテーブル」または「選んだテーブルだけ」。テーブルを選択した場合は、そのテーブルの API と、自分の情報（me）だけを呼び出せます |
| 接続を許可する IP | 1 行に 1 つ入力します（範囲指定も可）。IPv4 と IPv6（7.3.0 から：`2001:db8::/32`、`2001:db8:1:2::/64`）を書けます。空欄の場合は、どこからでも接続できます（サイト全体の API の IP 制限は引き続き適用されます） |
| 期限 | 7・30・90（初期値）・180・365 日。SSO でログインしているユーザーは 30 日までです |
| クライアント証明書 | 証明書の SHA-256 フィンガープリントを入力すると、その証明書を提示した場合だけキーを使用できます（証明書の検証は、前段の Web サーバーが行います） |
| 現在のパスワード | キーの作成時に、現在のパスワードを入力します。SSO でログインしているユーザーは、作成の直前にサインインし直してから作成します |

- **キーは作成時に 1 回だけ表示されます**。控えたキーは、他人に渡さないでください。後から再表示することはできません。
- キーで実行できる操作は、**そのユーザーが画面で実行できる操作のうち、キーに設定した範囲だけ**です。
- 有効なキーは、1 ユーザーにつき 10 個までです。
- 一覧には、最終利用日時・IP・利用回数が表示されます。不要になったキーは、一覧の［止める］で停止してください。停止したキーは元に戻せません。

## キーを使う
~~~
curl -H "Authorization: Bearer exk_xxxxxxxx" https://(ExmentのURL)/api/data/(テーブル名)
~~~

※URL に「/admin」が付いているサイトでは、`https://(ExmentのURL)/admin/api/...` となります（[URLに含む「admin」](/ja/additional_prefix)）。

キーは、期限切れ・停止・ユーザーやログインの削除・利用できる役割グループからの除外・「接続を許可する IP」や証明書との不一致の場合、および選択したテーブル以外を呼び出した場合に使用できなくなります（理由は返しません）。

### 例：自分の担当の「顧客」を読む
1. 「何に使いますか」で「読むだけ（自分で使う）」を、「テーブル」で「選んだテーブルだけ」を選び、`customer` を選択して、期限 30 日のキーを作成します。
2. 次のように呼び出します。

~~~bash
curl -H "Authorization: Bearer exk_xxxxxxxx" "https://(ExmentのURL)/api/data/customer?count=20"
~~~

3. 画面であなたが閲覧できる顧客だけが返されます。ほかのテーブルを呼び出すと、エラーになります。

## システム管理者：すべてのキー
「API キー」の管理画面（URL は `/api_keys`。「APIアプリ設定」の画面の［ユーザーの API キー・MCP］から開けます）では、このサイトのユーザーが作成した API キーを確認できます。キーは 1 つずつ、またはユーザー単位ですべて、すぐに停止できます。

![API キーの管理](img/api_key/api_key_admin.png)

- SSO のユーザーは、IdP 側で無効にしても、期限切れになるか、この画面で停止するまでキーを使用できます。退職などの場合は「このユーザーのキーを全部止める」を使用してください。
- `.env` に `ADMIN_API_KEY_REQUIRE_CLIENT_CERT=true` を設定すると、すべてのキーでクライアント証明書を必須にできます。ロードバランサーなどの後ろで運用する場合は、`ADMIN_TRUST_PROXY_IPS` を設定すると、クライアントの実際の IP で照合します。
- キーの最長日数・SSO ユーザーの最長日数・1 ユーザーあたりの上限数は、`.env` の `EXMENT_API_KEY_MAX_DAYS`（初期値 365）・`EXMENT_API_KEY_MAX_DAYS_SSO`（初期値 30）・`EXMENT_API_KEY_MAX_PER_USER`（初期値 10）で変更できます。

## よくある問題
| 症状 | 確認すること |
| --- | --- |
| ［API キー・MCP］のボタンが表示されない | 機能の管理で「ユーザーの API キー」が「使う」になっていて、自分の役割グループが選択されているか。「システム設定」の「APIを使用する」が YES になっているか |
| キーを紛失した | 再表示はできません。キーを停止して、作成し直してください |
| 401 が返る | キーの期限、停止されていないか、「接続を許可する IP」、クライアント証明書を確認します |
| 403 が返る | キーの「何に使いますか」で選んだ範囲や「テーブル」の外か、そのテーブルの権限がない可能性があります |
| ロードバランサーの後ろで IP が一致しない | 管理者が `ADMIN_TRUST_PROXY_IPS` を設定しているかを確認します |

## 関連項目
- [MCP サーバー（AI から使う）](/ja/mcp)
- [API設定](/ja/api)
- [機能の管理](/ja/feature)

## 次のページ
[MCP サーバー（AI から使う）](/ja/mcp)
