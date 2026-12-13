# MCP サーバー（AI から使う）
Claude などの AI から、ユーザーの権限で Exment のデータを読み取れます。Exment には MCP（Model Context Protocol）サーバーが組み込まれています。  
このページは、AI ツールに Exment のデータを検索・参照させたいユーザーと、その利用を許可するシステム管理者向けの説明です。

※この機能は、Exment v7.2.1 以降で利用できます。  
※初期状態では「使わない」に設定されています。システム管理者が「設定：システム」→「[機能の管理](/ja/feature)」で「MCP（AI からつなぐ）」を「使う」に設定し、利用できる役割グループを選択してください。あわせて、「システム設定」の「APIを使用する」も YES にします。  
※できるのは**データの読み取りだけ**です。

<svg class="flow" viewBox="0 0 760 170" role="img" aria-label="MCP サーバーのしくみ">
<title>AI ツールが API キーを付けて MCP サーバーを呼び出し、MCP サーバーはそのユーザーとして、閲覧できるテーブルとデータだけを読み取る</title>
<defs><marker id="mc1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="40" width="190" height="90" rx="8"/><text x="105" y="70">AI ツール</text><text class="sub" x="105" y="96">Claude Code・Claude Desktop</text>
<rect class="box group" x="250" y="10" width="500" height="150" rx="10"/><text class="left" x="266" y="30">Exment</text>
<rect class="box main" x="270" y="50" width="200" height="90" rx="8"/><text x="370" y="78">MCP サーバー</text><text class="sub" x="370" y="102">/api/mcp・読み取り専用</text><text class="sub" x="370" y="122">操作ログに「MCP」</text>
<rect class="box" x="520" y="50" width="210" height="90" rx="8"/><text x="625" y="78">テーブル・データ</text><text class="sub" x="625" y="102">そのユーザーが</text><text class="sub" x="625" y="122">閲覧できるものだけ</text>
<path class="line" marker-end="url(#mc1)" d="M200 85H268"/>
<text class="sub" x="234" y="72">API キー</text>
<path class="line" marker-end="url(#mc1)" d="M470 95H518"/>
</svg>

## つなぎかた
- アドレス：`https://(ExmentのURL)/api/mcp`（URL に「/admin」が付いているサイトでは `/admin/api/mcp`）
- 認証：[API キー](/ja/api_key)（または OAuth のアクセストークン）を `Authorization: Bearer ...` ヘッダーで送信します

### 手順（Claude Code・Claude Desktop）
1. 右上のユーザーメニューの「設定」を開き、［API キー・MCP］をクリックします。
2. 「キーを作る」の「できること」で「MCP 用」を選択し、名前と期限を設定して［作る］をクリックします。
3. 「AI で使う（MCP）」欄に、作成したキーを含む設定が表示されます（キーと同様に、このときだけ表示されます）。
4. その設定を AI ツールに登録します。
   - **Claude Code**：表示されたコマンドを、ターミナルで実行します。

     ~~~
     claude mcp add --transport http exment https://(ExmentのURL)/api/mcp --header "Authorization: Bearer exk_xxxxxxxx"
     ~~~

   - **Claude Desktop**：表示された JSON を、`claude_desktop_config.json` に追加します。`npx` を使用するため、Node.js が必要です。
5. AI ツールで「Exment のテーブルの一覧を見せて」などと依頼し、回答が返れば接続できています。

## 使えるツール
| ツール | 内容 | スコープ |
|---|---|---|
| `list_tables` | 閲覧できるテーブルの一覧 | table_read |
| `get_table` | テーブルの列などの定義 | table_read |
| `search_data` | データの検索（キーワードを省略すると新しい順） | value_read |
| `get_data` | データ 1 件の取得 | value_read |
| `list_attachments` | 添付ファイルの一覧（ファイル名などのみ） | value_read |
| `get_workflow_status` | ワークフローの状態 | workflow_read |
| `list_organization_users`・`list_user_organizations` | 組織のユーザー・ユーザーの所属組織 ※ | user_org_read |
| `list_role_groups`・`get_role_group` | 役割グループ ※ | role_group_read |

※機能の管理で「API で組織と役割グループのメンバーを変える」を「使う」に設定した場合だけ使用できます。利用できるのは、システム管理者と、役割グループの管理権限を持つユーザーだけです。

## 返すもの
- **キーやトークンのユーザーが閲覧できるものだけ**を返します。テーブルとデータの権限、キーのスコープ（`table_read`・`value_read`・`workflow_read`）、キーで選択したテーブルの制限が、API と同様に適用されます。
- 1 回に返す件数は `.env` の `EXMENT_MCP_MAX_ROWS`（初期値 50、最大 100）、1 ユーザーあたり 1 分間の呼び出し回数は `EXMENT_MCP_CALLS_PER_MINUTE`（初期値 60）です。
- 使用したツールは、操作ログに記録されます（メソッド `MCP`）。v7.3.0 以降は、下記の「呼び出しの記録」でも確認できます。システム管理者は、「APIアプリ設定」の画面の「MCP サーバー」欄で、過去 30 日間に利用したユーザーを確認できます。
- API の IP 制限も、同様に適用されます。

## よくある問題
| 症状 | 確認すること |
| --- | --- |
| 「このサイトでは MCP サーバーを使っていません（または、あなたは使えません）」と表示される | 機能の管理で「MCP（AI からつなぐ）」が「使う」になっていて、自分の役割グループが選択されているか |
| AI ツールに何も返ってこない | 「システム設定」の「APIを使用する」が YES になっているか |
| 401 が返る | キーの期限、停止されていないか、「つないでよい IP」を確認します（[API キー](/ja/api_key)） |
| ツールが「スコープがない」と応答する | キーを「MCP 用」で作成し直すか、「選ぶ」でそのツールに必要なスコープを追加します |
| 目的のデータが表示されない | そのユーザーが画面でそのデータを閲覧できるか。キーで選択したテーブルに含まれているか |
| Claude Desktop から接続できない | Node.js がインストールされているか（`npx` を使用します） |

## 呼び出しの記録（MCP の記録）
※この機能は、Exment v7.3.0 以降で利用できます。

AI（MCP）からの呼び出しだけを、ログの管理画面で確認できます。操作ログ（メソッド `MCP`）も、これまでどおり記録されます。

### 使えるようにする
初期状態では「使わない」に設定されています。システム管理者が「[機能の管理](/ja/feature)」で「MCP の記録」を「使う」に設定します。

### 見る
「設定：システム」→「ログの管理」の一覧で、「MCP の記録」の「開く」をクリックします。閲覧できるのは、**システム管理者と、「監査」権限を持つ役割グループのユーザーだけ**です。

呼び出しごとに、次の内容を記録します。

| 項目 | 内容 |
|---|---|
| 日時・ユーザー・IP アドレス | 呼び出したユーザー（IP アドレスは、ログの管理の「ログの IP アドレス」の設定に従います） |
| ツール | 使用したツール（`search_data` など）。ツール以外の呼び出しは、そのメソッド（`initialize`・`ping` など） |
| 結果 | 成功・ツールのエラー（データがない、権限がないなど）・エラー（JSON-RPC のエラーとコード）・ことわった |
| 理由 | エラーや拒否の理由（`rate_limited`：呼び出し回数の超過、`parse_error`：JSON として解析できない、`unsupported_version`：MCP のバージョンが異なる など） |
| かかった時間・答えの大きさ | ミリ秒・バイト |
| 引数 | 操作ログと同様に記録します。パスワード・トークン・秘密鍵などの値は伏せます。ログの管理で「ログに入力の値を残す」がオフの場合は、項目名だけを記録します |

- 日時・ユーザー・ツール・結果で絞り込めます。
- 認証されていない呼び出しは記録しません。
- 回数制限（MCP の 1 分あたりの回数と、API の回数制限）で拒否した呼び出しは、1 ユーザーにつき 1 分に 1 行だけ記録します。
- 保存期間の初期値は 90 日です。画面の下部で、システム管理者が変更できます（0：削除しない）。

### IT 監査のレポート
MCP の記録を有効にしている場合は、IT 監査のレポートに「MCP の呼び出し」が表示されます。期間内の呼び出しを、ユーザーごとに 1 行にまとめます。

| 項目 | 内容 |
|---|---|
| ユーザーコード・ユーザー名 | 呼び出したユーザー |
| 呼び出し・エラー・ことわった | 回数 |
| ツール | 使用したツール |
| 最初・最後 | 期間内の最初と最後の呼び出し日時 |

出力するのは回数とツールだけで、引数は出力しません。レポートのほかの項目と同様に、CSV でもダウンロードできます。

## 関連項目
- [API キー](/ja/api_key)
- [BYO AI：AI エージェント](/ja/byo_ai)（v7.5.0 以降。いつもの AI に作業を任せる・伏せ字）
- [機能の管理](/ja/feature)
- [API設定](/ja/api)
- [AI のコーディングツールで開発する](/ja/develop_ai)

## 次のページ
[プラグイン](/ja/plugin)
