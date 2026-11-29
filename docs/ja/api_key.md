# API キー
ユーザーが自分で API キーを作り、プログラムや AI から、自分の権限で Exment の API を呼べます。OAuth のアクセストークンの代わりに、`Authorization: Bearer exk_...` として送ります。  
このページは、自分のスクリプトや AI のツールから Exment を使いたいユーザーと、それを許すシステム管理者のためのページです。

※この機能は、Exment v7.2.1 以降で使えます。  
※はじめは「使わない」です。システム管理者が「設定：システム」→「[機能の管理](/ja/feature)」で「ユーザーの API キー」を使う設定にし、使える役割グループを選んでください。  
※OAuth のアクセストークン（[API設定](/ja/api)）は、今までどおり使えます。どちらを使うかは、[どの方法で API を呼ぶか](/ja/api#どの方法で-api-を呼ぶか)をご覧ください。

<svg class="flow" viewBox="0 0 760 150" role="img" aria-label="API キーを使うまでの流れ">
<title>管理者が機能を使う設定にする、ユーザーがキーを作って控える、プログラムや AI がキーを付けて API を呼ぶ、要らなくなったら止める</title>
<defs><marker id="ak1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="30" width="170" height="80" rx="8"/><text x="95" y="56">1. 使う設定にする</text><text class="sub" x="95" y="82">システム管理者・機能の管理</text>
<rect class="box" x="204" y="30" width="170" height="80" rx="8"/><text x="289" y="56">2. キーを作る</text><text class="sub" x="289" y="82">ユーザー・1 回だけ表示</text>
<rect class="box main" x="398" y="30" width="170" height="80" rx="8"/><text x="483" y="56">3. API を呼ぶ</text><text class="sub" x="483" y="82">Bearer exk_...</text>
<rect class="box" x="592" y="30" width="158" height="80" rx="8"/><text x="671" y="56">4. 止める</text><text class="sub" x="671" y="82">要らなくなったら</text>
<path class="line" marker-end="url(#ak1)" d="M180 70H202"/>
<path class="line" marker-end="url(#ak1)" d="M374 70H396"/>
<path class="line" marker-end="url(#ak1)" d="M568 70H590"/>
</svg>

## 自分のキーを作る
1. 右上のユーザーメニューの「設定」を開き、［API キー・MCP］を押します（URL は `/auth/api_keys`）。システム管理者は、「API設定」の画面の［ユーザーの API キー・MCP］からも開けます。
2. 「キーを作る」の欄に、下の項目を入れます。
3. ［作る］を押します。
4. 画面の上に出た新しいキーを、すぐにコピーして控えます。

![API キー](img/api_key/api_key_mine.png)

| 項目 | 内容 |
|---|---|
| 名前 | キーの用途がわかる名前 |
| できること | 「読むだけ」（me・table_read・view_read・value_read・workflow_read・notify_read）、「MCP 用」（[MCP サーバー](/ja/mcp)の道具が読むもの）、または「選ぶ」で範囲を選ぶ |
| テーブル | 見られるテーブル全部か、選んだテーブルだけ。選ぶと、そのテーブルの API と、自分の情報（me）だけを呼べます |
| つないでよい IP | 1 行に 1 つ（範囲も可）。空なら、どこからでも（サイト全体の API の IP 制限はそのまま効きます） |
| 期限 | 7・30・90（初め）・180・365 日。SSO でログインしている人は 30 日までです |
| クライアント証明書 | 証明書の SHA-256 の指紋を入れると、その証明書を付けたときだけ使えます（証明書は手前の Web サーバーが確かめます） |
| 現在のパスワード | 作るときに、いまのパスワードを入れます。SSO でログインしている人は、少し前にサインインし直してから作ります |

- **キーは作ったときに 1 回だけ表示します**。控えて、人に渡さないでください。あとから見ることはできません。
- キーでできるのは、**そのユーザーが画面でできることのうち、キーに選んだ範囲だけ**です。
- 使えるキーは、1 人 10 個までです。
- 一覧に、最後に使った日時・IP・回数が出ます。要らなくなったキーは、一覧の［止める］で止めてください。止めたキーは、もとに戻せません。

## キーを使う
~~~
curl -H "Authorization: Bearer exk_xxxxxxxx" https://(ExmentのURL)/api/data/(テーブル名)
~~~

※「/admin」が付いているサイトでは、`https://(ExmentのURL)/admin/api/...` です（[URLに含む「admin」](/ja/additional_prefix)）。

キーは、期限が過ぎたとき・止めたとき・ユーザーやログインを消したとき・使える役割グループから外れたとき・つないでよい IP や証明書と合わないとき・選んだテーブルの外を呼んだときに使えなくなります（理由は返しません）。

### 例：自分の担当の「顧客」を読む
1. 「できること」は「読むだけ」、「テーブル」は「選んだテーブルだけ」で `customer` を選び、期限 30 日のキーを作ります。
2. 次のように呼びます。

~~~bash
curl -H "Authorization: Bearer exk_xxxxxxxx" "https://(ExmentのURL)/api/data/customer?count=20"
~~~

3. 画面であなたが見られる顧客だけが返ります。ほかのテーブルを呼ぶと、エラーになります。

## システム管理者：すべてのキー
「API キー」の管理の画面（URL は `/api_keys`、「API設定」の画面の［ユーザーの API キー・MCP］）で、このサイトのユーザーが作った API キーを見て、キーを 1 つ、またはユーザーのキーを全部、すぐに止められます。

![API キーの管理](img/api_key/api_key_admin.png)

- SSO の人は、IdP で止めても、期限か、ここで止めるまでキーが使えます。人がやめたときは「このユーザーのキーを全部止める」を使ってください。
- `.env` の `ADMIN_API_KEY_REQUIRE_CLIENT_CERT=true` で、すべてのキーにクライアント証明書を求められます。ロードバランサーなどの後ろでは、`ADMIN_TRUST_PROXY_IPS` を設定すると、本当の IP で比べます。
- キーの最長の日数・SSO の人の最長の日数・1 人あたりの数は、`.env` の `EXMENT_API_KEY_MAX_DAYS`（初め 365）・`EXMENT_API_KEY_MAX_DAYS_SSO`（初め 30）・`EXMENT_API_KEY_MAX_PER_USER`（初め 10）で変えられます。

## よくある問題
| こまったこと | 見るところ |
| --- | --- |
| ［API キー・MCP］のボタンがない | 機能の管理で「ユーザーの API キー」を使う設定にし、自分の役割グループが選ばれているか。「システム設定」の「APIを使用する」が YES か |
| キーをなくした | もう表示できません。止めて、作り直してください |
| 401 が返る | キーの期限・止めたか・つないでよい IP・クライアント証明書を確かめる |
| 403 が返る | キーの「できること」と「テーブル」の範囲の外か、そのテーブルの権限がないか |
| ロードバランサーの後ろで、IP が合わない | 管理者が `ADMIN_TRUST_PROXY_IPS` を設定しているか |

## 関連項目
- [MCP サーバー（AI から使う）](/ja/mcp)
- [API設定](/ja/api)
- [機能の管理](/ja/feature)

## 次のページ
[MCP サーバー（AI から使う）](/ja/mcp)
