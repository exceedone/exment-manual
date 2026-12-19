# URLに含む「admin」の変更・削除
Exment の画面の URL の先頭に付ける値（「/admin」など）は、`.env` の `ADMIN_ROUTE_PREFIX` で設定します。

- **v8.0 のセットアップの画面で新しく入れたサイト**：画面は「app」です。例： http://localhost/app 。API は `/api` です（下の「セットアップの画面の 3 つの頭」）。
- **v7.2.1〜v7.3 で新しく入れたサイト**：初期状態では何も付きません。例： http://localhost
- **それより前のバージョンでインストールしたサイト**：「admin」が付いています（`ADMIN_ROUTE_PREFIX=admin`、または設定がなく以前の初期値のまま）。例： http://localhost/admin 。アップデートしても変わりません。

本マニュアルの URL は、何も付かない初期設定で記載しています。「admin」などが付いているサイトでは、サイトの URL のあとにその値を補って読み替えてください（例：`(ExmentのURL)/auth/login` → `(ExmentのURL)/admin/auth/login`）。

新規インストール時は、セットアップの最後の画面の「**URL の頭に付ける値**」で設定できます（空欄の場合は何も付けません。「admin」と入力すると以前のバージョンと同じになります）。インストール後に変更する場合は、次の手順で `.env` を修正します。

### 変更手順

- Exmentのルートディレクトリで、「.env」ファイルを開きます。
- 以下のいずれかの値を記述します。

~~~
### 1.何も付けない（v7.2.1 以降の標準）
ADMIN_ROUTE_PREFIX=
# http://localhost が、ExmentのURLになる

### 2.「admin」を付ける（前の版のサイトと同じ）
ADMIN_ROUTE_PREFIX=admin
# http://localhost/admin が、ExmentのURLになる

### 3.別の名前にする
ADMIN_ROUTE_PREFIX=admin184628
# http://localhost/admin184628 が、ExmentのURLになる
~~~

- 「admin」が付いていたサイトを何も付けない設定に変更した場合、古い URL（`/admin/...`）を開くと、同じページ（`/...`）へリダイレクトされます（GET の場合のみ。v7.2.1 以降）。ブックマークや、メールに記載されたリンクも開けます。
- 「admin」を付けると、「admin」が付いていない URL（[http://localhost](http://localhost)）には、Exment とは別のページ（使用しているフレームワークの標準ページ）が表示されます。ここに、ログイン不要の一般利用者向けサイトを作成することもできます（[利用者向けサイト](/ja/public_site)）。
![Prefix変更](img/quickstart/route_prefix1.png)

### 変更・削除したときのURL
「admin」を変更・削除すると、画面のURLだけでなく、**APIやログインのコールバックなど、Exmentのすべての URL** が変わります。  
他のシステムに登録している URL（APIの認証・実行、SSOのコールバック URL、LINEのWebhook URL、プラグインの URL など）も、あわせて変更してください。古い `/admin/...` からリダイレクトされるのは画面を開く（GET）場合だけなので、API や Webhook の URL は変更が必要です。

| 用途 | 何も付けない（v7.2.1 以降の初期値） | 「admin」（以前のバージョンのサイト） | 「admin184628」に変更した場合 |
| ---- | ---- | ---- | ---- |
| ログイン画面 | (ExmentのURL)/auth/login | (ExmentのURL)/admin/auth/login | (ExmentのURL)/admin184628/auth/login |
| APIのトークン取得 | (ExmentのURL)/oauth/token | (ExmentのURL)/admin/oauth/token | (ExmentのURL)/admin184628/oauth/token |
| APIの実行 | (ExmentのURL)/api/data/(テーブル名) | (ExmentのURL)/admin/api/data/(テーブル名) | (ExmentのURL)/admin184628/api/data/(テーブル名) |
| APIアプリ設定 | (ExmentのURL)/api_setting | (ExmentのURL)/admin/api_setting | (ExmentのURL)/admin184628/api_setting |
| SSO(OAuth)のコールバック | (ExmentのURL)/auth/login/(provider名)/callback | (ExmentのURL)/admin/auth/login/(provider名)/callback | (ExmentのURL)/admin184628/auth/login/(provider名)/callback |
| プラグイン(ページ) | (ExmentのURL)/plugins/(URL) | (ExmentのURL)/admin/plugins/(URL) | (ExmentのURL)/admin184628/plugins/(URL) |


### セットアップの画面の 3 つの頭（v8.0.0 以降）
v8.0.0 のセットアップの画面には、URL の頭の欄が 3 つあります。

| 欄 | はじめの値 | `.env` |
| ---- | ---- | ---- |
| 公開サイト | （空） | `EXMENT_PUBLIC_ROUTE_PREFIX` |
| 画面 | `app`（例：`http://localhost/app`） | `ADMIN_ROUTE_PREFIX` |
| 設定 | `admin`（v8.0 では「/」を画面へ移すかどうかだけに使います。設定の画面は画面の頭の下のままです。例：`/app/system`） | `EXMENT_MANAGE_ROUTE_PREFIX` |

- この画面で入れたサイトは、API が画面と分かれて `/api`・`/oauth` になります（`EXMENT_API_ROUTE_PREFIX=` が空）。
- v7.3 から上げたサイトは、API を含めて URL がすべて今までどおりです（"admin" のサイトは `/admin/api`）。`.env` に `EXMENT_API_ROUTE_PREFIX` がないときは、今までどおり API は `ADMIN_ROUTE_PREFIX` の下です。
- `app` のときは、このマニュアルの画面の URL に `/app` を足してください（例：`(ExmentのURL)/app/auth/login`）。
- 公開サイトの頭は、機能「公開サイト」が「使う」のとき、公開フォームが使います（[機能の管理](/ja/feature)）。
- Exment が使う言葉（`api`・`oauth`・`publicform`・`forms`・`install`・`files` など）は使えません。

[←追加設定一覧へ戻る](/ja/quickstart_more)
