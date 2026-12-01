# MCP サーバー（AI から使う）
Claude などの AI から、ユーザーの権限のまま Exment のデータを読めます。Exment に MCP（Model Context Protocol）のサーバーが入っています。  
このページは、AI のツールに Exment のデータを探させたい・読ませたいユーザーと、それを許すシステム管理者のためのページです。

※この機能は、Exment v7.2.1 以降で使えます。  
※はじめは「使わない」です。システム管理者が「設定：システム」→「[機能の管理](/ja/feature)」で「MCP（AI からつなぐ）」を使う設定にし、使える役割グループを選んでください。「システム設定」の「APIを使用する」も YES にします。  
※できるのは**読むことだけ**です。

<svg class="flow" viewBox="0 0 760 170" role="img" aria-label="MCP サーバーのしくみ">
<title>AI のツールが API キーを付けて MCP サーバーを呼び、MCP サーバーはそのユーザーとして、見られるテーブルとデータだけを読む</title>
<defs><marker id="mc1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="40" width="190" height="90" rx="8"/><text x="105" y="70">AI のツール</text><text class="sub" x="105" y="96">Claude Code・Claude Desktop</text>
<rect class="box group" x="250" y="10" width="500" height="150" rx="10"/><text class="left" x="266" y="30">Exment</text>
<rect class="box main" x="270" y="50" width="200" height="90" rx="8"/><text x="370" y="78">MCP サーバー</text><text class="sub" x="370" y="102">/api/mcp・読むだけ</text><text class="sub" x="370" y="122">操作ログに「MCP」</text>
<rect class="box" x="520" y="50" width="210" height="90" rx="8"/><text x="625" y="78">テーブル・データ</text><text class="sub" x="625" y="102">そのユーザーが</text><text class="sub" x="625" y="122">見られるものだけ</text>
<path class="line" marker-end="url(#mc1)" d="M200 85H268"/>
<text class="sub" x="234" y="72">API キー</text>
<path class="line" marker-end="url(#mc1)" d="M470 95H518"/>
</svg>

## つなぎかた
- アドレス：`https://(ExmentのURL)/api/mcp`（「/admin」が付いているサイトでは `/admin/api/mcp`）
- ログイン：[API キー](/ja/api_key)（または OAuth のアクセストークン）を `Authorization: Bearer ...` で送ります

### 手順（Claude Code・Claude Desktop）
1. 右上のユーザーメニューの「設定」を開き、［API キー・MCP］を押します。
2. 「キーを作る」の「できること」で「MCP 用」を選び、名前と期限を決めて［作る］を押します。
3. 「AI で使う（MCP）」の欄に、いま作ったキーが入った設定が出ます（キーと同じく、今だけ表示します）。
4. その設定を、AI のツールに貼り付けます。
   - **Claude Code**：表示されたコマンドを、端末で実行します。

     ~~~
     claude mcp add --transport http exment https://(ExmentのURL)/api/mcp --header "Authorization: Bearer exk_xxxxxxxx"
     ~~~

   - **Claude Desktop**：表示された JSON を、`claude_desktop_config.json` に足します。`npx` を使うので、Node.js が要ります。
5. AI のツールで「Exment のテーブルの一覧を見せて」などと頼み、答えが返れば、つながっています。

## 使えるツール
| ツール | 内容 | スコープ |
|---|---|---|
| `list_tables` | 見られるテーブルの一覧 | table_read |
| `get_table` | テーブルの列など | table_read |
| `search_data` | データを探す（言葉を省くと新しい順） | value_read |
| `get_data` | データ 1 件 | value_read |
| `list_attachments` | 添付ファイルの一覧（名前などだけ） | value_read |
| `get_workflow_status` | ワークフローの状態 | workflow_read |
| `list_organization_users`・`list_user_organizations` | 組織のユーザー・ユーザーの組織 ※ | user_org_read |
| `list_role_groups`・`get_role_group` | 役割グループ ※ | role_group_read |

※機能の管理で「API で組織と役割グループのメンバーを変える」を使う設定にしたときだけ使えます。使えるのは、システム管理者と、役割グループの管理の権限がある人だけです。

## 返すもの
- **キーやトークンのユーザーが見られるものだけ**を返します。テーブルとデータの権限、キーの範囲（`table_read`・`value_read`・`workflow_read`）、キーに選んだテーブルが、API と同じように効きます。
- 1 回に返す件数は `.env` の `EXMENT_MCP_MAX_ROWS`（初め 50、最大 100）、1 人 1 分あたりの回数は `EXMENT_MCP_CALLS_PER_MINUTE`（初め 60）です。
- 使ったツールは、操作ログに残ります（メソッド `MCP`）。v7.3.0 からは、下の「呼び出しの記録」でも見られます。システム管理者は、「API設定」の画面の「MCP サーバー」の欄で、最近 30 日に使った人を見られます。
- API の IP の制限も、そのまま効きます。

## よくある問題
| こまったこと | 見るところ |
| --- | --- |
| 「このサイトでは MCP サーバーを使っていません（または、あなたは使えません）」と出る | 機能の管理で「MCP（AI からつなぐ）」を使う設定にし、自分の役割グループが選ばれているか |
| AI のツールが、何も返さない | 「システム設定」の「APIを使用する」が YES か |
| 401 が返る | キーの期限・止めたか・つないでよい IP を確かめる（[API キー](/ja/api_key)） |
| ツールが「スコープがない」と言う | キーを「MCP 用」で作り直すか、「選ぶ」で、そのツールのスコープを入れる |
| ほしいデータが出てこない | 画面で、そのユーザーがそのデータを見られるか。キーで選んだテーブルに入っているか |
| Claude Desktop がつながらない | Node.js が入っているか（`npx` を使います） |

## 呼び出しの記録（MCP の記録）
※この機能は、Exment v7.3.0 以降で使えます。

AI（MCP）からの呼び出しだけを、ログの管理の画面で見られます。操作ログ（メソッド `MCP`）も、今までどおり残ります。

### 使えるようにする
はじめは「使わない」です。システム管理者が「[機能の管理](/ja/feature)」で「MCP の記録」を使う設定にします。

### 見る
「設定：システム」→「ログの管理」の一覧で、「MCP の記録」の「開く」を押します。**システム管理者と、「監査」の権限がある役割グループのユーザーだけ**が見られます。

1 回の呼び出しごとに、次のことを残します。

| 項目 | 内容 |
|---|---|
| 日時・ユーザー・IP アドレス | 呼び出した人（IP アドレスは、ログの管理の「IP アドレスの残し方」のとおり） |
| ツール | 使ったツール（`search_data` など）。ツールでない呼び出しは、そのメソッド（`initialize`・`ping` など） |
| 結果 | 成功・ツールのエラー（データがない、権限がないなど）・エラー（JSON-RPC のエラーとコード）・ことわった |
| 理由 | エラーやことわった理由（`rate_limited`：回数が多すぎる、`parse_error`：JSON でない、`unsupported_version`：MCP の版がちがう など） |
| かかった時間・答えの大きさ | ミリ秒・バイト |
| 引数 | 操作ログと同じく残します。パスワード・トークン・秘密のキーなどの値は隠します。ログの管理で「入力をログに残す」を使わないときは、項目の名前だけです |

- 日時・ユーザー・ツール・結果でしぼりこめます。
- ログインしていない呼び出しは残しません。
- 回数の制限（MCP の 1 分あたりの回数と、API の回数の制限）でことわった呼び出しは、1 人につき 1 分に 1 行だけ残します。
- 残す日数は、はじめ 90 日です。画面の下で、システム管理者が変えられます（0：消さない）。

### IT 監査のレポート
MCP の記録を使っているときは、IT 監査のレポートに「MCP の呼び出し」が出ます。期間の中の呼び出しを、ユーザーごとに 1 行でまとめます。

| 項目 | 内容 |
|---|---|
| ユーザーコード・ユーザー名 | 呼び出した人 |
| 呼び出し・エラー・ことわった | 回数 |
| ツール | 使ったツール |
| 最初・最後 | 期間の中の、最初と最後の呼び出しの日時 |

回数とツールだけで、引数は出しません。ほかの部分と同じく、CSV でもダウンロードできます。

## 関連項目
- [API キー](/ja/api_key)
- [機能の管理](/ja/feature)
- [API設定](/ja/api)
- [AI のコーディングツールで開発する](/ja/develop_ai)

## 次のページ
[プラグイン](/ja/plugin)
