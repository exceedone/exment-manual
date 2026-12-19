# API設定
ほかのシステムやプログラムから、API（プログラム同士がデータをやりとりするための窓口）を使用して、Exmentのデータを読み書きできます。
このページは、ほかのシステムと Exment を連携したいシステム管理者と開発者向けのページです。APIを使用するための設定と、認証（どのユーザーとして実行するかを確認すること）の方法を説明します。

## どの方法で API を呼ぶか
API は、常に特定の Exment ユーザーとして実行されます。そのユーザーが画面で操作できないことは、API でも実行できません。  
呼び出し方法は、次の中から選択してください。

| 用途 | 使用する方法 | トークン・キー |
| --- | --- | --- |
| 自作のスクリプトや AI ツールから、自分の権限で手軽に試したい | [API キー](/ja/api_key)（ユーザー自身が作成。v7.2.1 以降） | `exk_...` のキーをそのまま送信 |
| Claude などの AI にデータを読み取らせたい | [MCP サーバー](/ja/mcp)（認証には API キーか OAuth のトークンを使用） | 同上 |
| ほかの Web サービスから、各ユーザーが Exment にログインして利用する | [1. 画面ログイン形式](?id=_1-oauth-2-0-authorization-code-flow-画面ログイン形式) | アクセストークン（期限つき） |
| 画面を表示できないアプリから、ID とパスワードでログインする | [2. パスワード形式](?id=_2-password-grant-token-パスワード形式) | アクセストークン（期限つき） |
| 夜間のバッチなど、特定のユーザーで実行する | [3. APIキー形式](#_3-api-key-apiキー形式) か、そのユーザーの [API キー](/ja/api_key) | アクセストークン（期限つき） |

<svg class="flow" viewBox="0 0 760 200" role="img" aria-label="API を呼び出すときの流れ">
<title>プログラムがトークンかキーを付けて API を呼び出すと、Exment はそのユーザーの権限とスコープを確認してから、データを返す</title>
<defs><marker id="ap1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="60" width="160" height="80" rx="8"/><text x="90" y="88">プログラム・AI</text><text class="sub" x="90" y="112">ほかのシステム</text>
<rect class="box" x="210" y="10" width="170" height="64" rx="8"/><text x="295" y="34">トークンを取得</text><text class="sub" x="295" y="56">/oauth/token（OAuth）</text>
<rect class="box" x="210" y="126" width="170" height="64" rx="8"/><text x="295" y="150">API キー</text><text class="sub" x="295" y="172">exk_...（ユーザーが作成）</text>
<rect class="box main" x="420" y="50" width="190" height="100" rx="8"/><text x="515" y="76">Exment の API</text><text class="sub" x="515" y="100">/api/...</text><text class="sub" x="515" y="122">ユーザーの権限・スコープ・IP</text>
<rect class="box" x="650" y="60" width="100" height="80" rx="8"/><text x="700" y="88">データ</text><text class="sub" x="700" y="112">閲覧できる範囲</text>
<path class="line" marker-end="url(#ap1)" d="M170 90C190 90 190 42 208 42"/>
<path class="line" marker-end="url(#ap1)" d="M170 112C190 112 190 158 208 158"/>
<path class="line" marker-end="url(#ap1)" d="M380 42C400 42 400 80 418 80"/>
<path class="line" marker-end="url(#ap1)" d="M380 158C400 158 400 122 418 122"/>
<path class="line" marker-end="url(#ap1)" d="M610 100H648"/>
</svg>

## OAuth で使うまでの流れ
OAuth（このページで説明する 3 つの認証方式）で API を使用するまでの流れは、次のとおりです。

1. システム設定で「APIを使用する」をYESにします（[システム設定変更](/ja/api?id=システム設定変更)）。
2. 3種類の認証方式から1つを選び、APIアプリを登録します（[API認証方法](/ja/api?id=api認証方法)）。
3. アクセストークン（APIを呼び出すときに付与する、有効期限付きの認証情報）を取得します。
4. アクセストークンを付けて、APIを実行します（[API実行方法](/ja/api?id=api実行方法)）。

認証は、Exmentのアカウントを使用する、OAuthという方式です。  
Exmentでは、[laravel/passport](https://github.com/laravel/passport)を使用した認証を行っております。  
参考：[Laravel 12.x Laravel Passport](https://readouble.com/laravel/12.x/ja/passport.html)  
そのため、認証はlaravel/passportに依存した方式となります。当マニュアルでは、3種類の認証方式をご紹介します。

※ユーザーが自分でキーを作成して使用する「API キー」（v7.2.1以降）については、[API キー](/ja/api_key)をご覧ください。このページの「API Key(APIキー形式)」とは別の機能です。

## システム設定変更
ExmentでAPIを使用するには、メニュー「管理者設定 > システム設定」より、「APIを使用する」をYESに変更してください。

> ※API の URL は、v8.0 のセットアップの画面で新しく入れたサイトの形です（`http(s)://(ExmentのURL)/oauth/token`）。v7.2.1 より前に入れたサイトは、画面と同じく `/admin` を足します（例：`http(s)://(ExmentのURL)/admin/oauth/token`）。v7.2.1〜v7.3 で入れたサイトは、このままです。アップデートしても URL は変わりません。詳しくは[URLに含む「admin」の変更・削除](/ja/additional_prefix)をご覧ください。

> ※トークンの URL は、API の URL と同じ接頭辞の `<接頭辞>/oauth/token` です（接頭辞のないサイトは `/oauth/token`、接頭辞が admin のサイトは `/admin/oauth/token`）。接頭辞のあるサイトでも、`/oauth/token` でトークンを取れます。どちらの URL にも API の IP・国の制限とメンテナンスが効き、回数の制限（サイトと IP ごとに 1 分 60 回）があります。

## APIを使える人（7.3.0）
Exment 7.3.0 から、API を使える人を決められます。システム設定の［詳細設定］の「API を使えるユーザー」で、ユーザー・組織（その下の組織も）・役割グループを選びます。

- 何も選ばないとき（はじめの状態）は、今までどおり、すべてのユーザーが使えます。
- システム管理者は、いつも使えます。
- OAuth のアクセストークン・[API キー](/ja/api_key)・MCP・プラグインの API に効きます。画面の中で使う API（webapi）は、画面の一部なので変わりません。
- 使えない人が API を呼ぶと、HTTP ステータス 403、エラーコード 302 が返ります。
- 使えない人でも、`/oauth/token` でアクセストークンはもらえます。そのトークンで API を呼ぶと断られます。
- IT 監査のレポートの「ユーザー」の項目に「API」の列があり、一人ずつ「使える」「使えない」が出ます。

## API認証方法
認証方式は3種類です。用途に合わせて選択してください。

| 認証方式 | 適した用途 |
| --- | --- |
| 1. 画面ログイン形式 | Web上からAPIを実行する場合 |
| 2. パスワード形式 | Web画面を呼び出しにくい、クライアントアプリ |
| 3. APIキー形式 | バッチ実行 |

1. **OAuth 2.0, Authorization Code Flow(画面ログイン形式)**  
ユーザーがブラウザでログインし、アプリの利用を承認すると、APIを使用できるようになる形式です。Web上からAPIを実行する場合におすすめです。

1. **Password Grant Token(パスワード形式)**  
認証リクエストに、ログインID・パスワードを含めると、APIを使用できるようになる形式です。Web画面を呼び出しにくい、クライアントアプリにおすすめです。

1. **API Key(APIキー形式)**  
APIアプリの作成時に、APIキーを発行します。そのあと、認証リクエストにAPIキーを含めると、APIを使用できるようになる形式です。バッチ実行におすすめです。


### 1. OAuth 2.0, Authorization Code Flow(画面ログイン形式)
新規に構築するWebサービス（例：会計システム）から、ユーザーがExmentにログインして、APIを使用できるようになる形式です。処理は次の順に進みます。

- 認証のときに、Webブラウザ上で、ExmentのID・パスワードを入力する画面が表示されます。  

- ユーザーがID・パスワードを入力すると、アプリを承認するメッセージが表示されます。    

![API認証画面](img/api/authorize1.png)  

- ユーザーが承認すると、Webサービスに戻り（コールバック）、コードが返却されます。

※本マニュアルでは、Exmentとは別のWebサービスを、Laravelで構築した場合の例を記載します。  
他の言語やフレームワークでも構築可能です。  

#### 設定方法

##### Exmentページ内設定
- システム管理者が、以下のURLを入力します。  
http(s)://(ExmentのURL)/api_setting  
※上記の「システム設定変更」を行うと、開けるようになります。

- v7.1.0以降は、左メニューの「管理者設定」→「APIアプリ設定」からも開けます（「APIを使用する」がYESの場合）。
- v7.0以前は、「APIアプリ設定」はデフォルトの設定ではメニューに表示されません。メニューに追加する場合は、「管理者設定」 > 「メニュー」ページを開き、メニュー種類「システムメニュー」を選択します。対象に「APIアプリ設定」が表示されるので、選択して保存してください。


![API認証画面](img/api/api_setting1.png)  

- APIアプリ設定画面が表示されますので、［新規］をクリックします。  

- 必要事項を入力します。  

    **認証形式**  
	「画面ログイン形式」を選択します。  

	**アプリ名**  
	任意の名称を記入してください。  

	**リダイレクトURL**  
	ユーザーが画面から認証を完了した時に、リダイレクトするURLを記入してください。  

![API認証画面](img/api/api_setting2.png)  


- 保存完了後、認証に必要なClient IDとClient Secretが表示されるので、コピーします。  
※v8.0 から、Client Secret が出るのは、保存した直後のこの画面の 1 回だけです（目のアイコンをクリックすると表示されます）。画面を離れると、もう出せません。このときに必ず控えてください。  

![API認証画面](img/api/api_setting3.png)  

##### 独自で開発するWebサービス側の実装
- Webサービス側で、Exment認証画面を呼び出すためのエンドポイントを作成します。

~~~
http(s)://(ExmentのURL)/oauth/authorize  GET  
response_type: code
client_id: (コピーしたClient ID)
redirect_uri: (入力したcallback URL)
scope: (アクセスを行うためのスコープ。一覧は下記に記載。複数ある場合はスペース区切り)

例： http://localhost/oauth/authorize?response_type=code&client_id=aaaaaaaa-aaaa-aaaa-aaaaaaaa&redirect_uri=http://localhost/callback&scope=me value_read
~~~

- 例：
~~~ php
// Webサービス側の実装
Route::get('/redirect', function () {
    $query = http_build_query([
        'client_id' => '(コピーしたClient ID)',
        'redirect_uri' => '(入力したcallback URL)',
        'response_type' => 'code',
        'scope' => 'me',
    ]);

    return redirect('(ExmentのURL)/oauth/authorize?'.$query);
}
~~~

- Exment認証完了後に、アクセストークンを取得するためのエンドポイントを、Webサービス側で作成します。

~~~
http(s)://(ExmentのURL)/oauth/token  POST  
Content-Type: application/json

{
    "grant_type": "authorization_code",
    "client_id": "(コピーしたClient ID)",
    "client_secret": "(コピーしたClient Secret)",
    "redirect_uri": "(入力したcallback URL)",
    "code": "(リダイレクトされたURLより取得したcode)"
}
~~~

- 例：
~~~ php
// Webサービス側の実装。エンドポイントは、入力したcallback URL
Route::get('/callback', function (Request $request) {
    $http = new GuzzleHttp\Client;

    $response = $http->post('(ExmentのURL)/oauth/token', [
        'form_params' => [
            'grant_type' => 'authorization_code',
            'client_id' => '(コピーしたClient ID)',
            'client_secret' => '(コピーしたClient Secret)',
            'redirect_uri' => '(入力したcallback URL)',
            'code' => $request->code,
        ],
    ]);

    $json = json_decode((string) $response->getBody(), true);
});
~~~

- これにより、レスポンス値に、access_token、refresh_token、expires_in属性を含むjsonが返却されます。  

~~~ json
{
"token_type": "Bearer",
"expires_in": 31622400,
"access_token": "eyJ0eXAiOiJKV1Q.....",
"refresh_token": "def50200e5f5eb458....."
}
~~~

このアクセストークンを使用して、APIを実行します。


### 2. Password Grant Token(パスワード形式)
認証リクエストに、ログインID・パスワードを含めると、APIを使用できるようになる形式です。

- ユーザーが画面でID・パスワードを入力する必要がないため、バッチ処理などでも実行可能です。  

- ユーザーのID・パスワードを、認証リクエストに含める必要があります。  

- SSOのうち、LDAPに対応しております。OAuthとSAML認証には対応しておりません。

- 2段階認証を求められる利用者（サイト全体の2段階認証がオンのときは全員、ゲストの決まりで求めているゲスト）は、パスワード形式でトークンを取れません（v7.3.16 以降）。返事は `401` で、2段階認証が要るという文が付きます。そうした利用者には、APIキー形式か画面ログイン形式を使ってください。

※本マニュアルでは、Exmentとは別のWebサービスを、Laravelで構築した場合の例を記載します。  
他の言語やフレームワークでも構築可能です。  

#### 設定方法

##### Exmentページ内設定
- システム管理者が、以下のURLを入力します。  
http(s)://(ExmentのURL)/api_setting  
※上記の「システム設定変更」を行うと、開けるようになります。

- v7.1.0以降は、左メニューの「管理者設定」→「APIアプリ設定」からも開けます（「APIを使用する」がYESの場合）。
- v7.0以前は、「APIアプリ設定」はデフォルトの設定ではメニューに表示されません。メニューに追加する場合は、「管理者設定」 > 「メニュー」ページを開き、メニュー種類「システムメニュー」を選択します。対象に「APIアプリ設定」が表示されるので、選択して保存してください。

![API認証画面](img/api/api_setting1.png)  

- APIアプリ設定画面が表示されますので、［新規］をクリックします。  

- 必要事項を入力します。  

    **認証形式**  
	「パスワード形式」を選択します。  

	**アプリ名**  
	任意の名称を記入してください。

![API認証画面](img/api/api_setting4.png)  


- 保存完了後、認証に必要なClient IDとClient Secretが表示されるので、コピーします。  
※v8.0 から、Client Secret が出るのは、保存した直後のこの画面の 1 回だけです（目のアイコンをクリックすると表示されます）。画面を離れると、もう出せません。このときに必ず控えてください。  

![API認証画面](img/api/api_setting5.png)  


##### 独自で開発するプログラム側の実装
- アクセストークンを取得するためのリクエストを、呼び出し元で作成します。

~~~
http(s)://(ExmentのURL)/oauth/token  POST
Content-Type: application/json

{
    "grant_type": "password",
    "client_id": "(コピーしたClient ID)",
    "client_secret": "(コピーしたClient Secret)",
    "username": "(ログインするユーザーIDまたはメールアドレス)",
    "password": "(ログインするユーザーパスワード)",
    "scope": "(アクセスを行うスコープ。一覧は下記に記載。複数ある場合はスペース区切り)"
}
~~~

- これにより、レスポンス値に、access_token、refresh_token、expires_in属性を含むjsonが返却されます。  

~~~ json
{
"token_type": "Bearer",
"expires_in": 31622400,
"access_token": "eyJ0eXAiOiJKV1Q.....",
"refresh_token": "def50200e5f5eb458....."
}
~~~

このアクセストークンを使用して、APIを実行します。


##### 独自で開発するプログラム側の実装(LDAP認証の場合)
- LDAP認証の場合、以下のようにPOSTを行ってください。

~~~
http(s)://(ExmentのURL)/oauth/token  POST
Content-Type: application/json

{
    "grant_type": "password",
    "client_id": "(コピーしたClient ID)",
    "client_secret": "(コピーしたClient Secret)",
	"login_type": "ldap",
	"provider_name": "(ログイン設定画面で入力した、「LDAP名(英数字)」)",
    "username": "(ログインするユーザーIDまたはメールアドレス)",
    "password": "(ログインするユーザーパスワード)",
    "scope": "(アクセスを行うスコープ。一覧は下記に記載。複数ある場合はスペース区切り)"
}
~~~

~~~ json
{
"token_type": "Bearer",
"expires_in": 31622400,
"access_token": "eyJ0eXAiOiJKV1Q.....",
"refresh_token": "def50200e5f5eb458....."
}
~~~

このアクセストークンを使用して、APIを実行します。



### 3. API Key(APIキー形式)
APIアプリの作成時に、APIキーを発行します。そのあと、認証リクエストにAPIキーを含めると、APIを使用できるようになる形式です。

- ユーザーが画面でID・パスワードを入力する必要がありません。  
パスワードを実行元に設定する必要もありません。バッチ処理などを開発する場合でも、パスワードを埋め込まずに済むため、セキュリティリスクを低減できます。

- **この設定でAPIアプリを登録した場合、REST APIは、APIアプリを作成したユーザーとして実行されます。**  

※本マニュアルでは、Exmentとは別のWebサービスを、Laravelで構築した場合の例を記載します。  
他の言語やフレームワークでも構築可能です。  

#### (補足)API Keyで設定する場合に推奨するユーザー・役割グループ設定

この設定でAPIアプリを登録した場合、REST APIは、APIアプリを作成したユーザーとして実行されます。  
そのため、システム管理者がAPIアプリを登録することは、あまり推奨しません。  
以下のような手順で、ユーザー・役割グループを設定することをおすすめします。  

- [役割グループ設定](/ja/role_group)を新規作成します。
    - 「APIアプリ管理」権限を追加します。
	- APIで実行したいテーブルに対し、権限を追加します。

- APIで実行するユーザーを追加します。
    - 役割グループは、上記で作成した役割グループを選択します。

- 上記で作成したユーザーでログインを行い、APIアプリ設定画面を表示し、APIアプリを登録してください。


#### 設定方法

##### Exmentページ内設定
- システム管理者が、以下のURLを入力します。  
http(s)://(ExmentのURL)/api_setting  
※上記の「システム設定変更」を行うと、開けるようになります。

- v7.1.0以降は、左メニューの「管理者設定」→「APIアプリ設定」からも開けます（「APIを使用する」がYESの場合）。
- v7.0以前は、「APIアプリ設定」はデフォルトの設定ではメニューに表示されません。メニューに追加する場合は、「管理者設定」 > 「メニュー」ページを開き、メニュー種類「システムメニュー」を選択します。対象に「APIアプリ設定」が表示されるので、選択して保存してください。

![API認証画面](img/api/api_setting1.png)  

- APIアプリ設定画面が表示されますので、［新規］をクリックします。  

- 必要事項を入力します。  

    **認証形式**  
	「APIキー形式」を選択します。  

	**アプリ名**  
	任意の名称を記入してください。

![API認証画面](img/api/api_setting4.png)  


- 保存完了後、認証に必要なClient IDとClient Secret、APIキーが表示されるので、コピーします。  
※APIキーは、目のアイコンをクリックすると表示されます。Client Secret は、v8.0 から、保存した直後のこの画面の 1 回だけ出ます（目のアイコンをクリックすると表示されます）。画面を離れると、もう出せません。このときに必ず控えてください。  

![API認証画面](img/api/api_setting6.png)  


##### 独自で開発するプログラム側の実装
- アクセストークンを取得するためのリクエストを、呼び出し元で作成します。

~~~
http(s)://(ExmentのURL)/oauth/token  POST
Content-Type: application/json

{
    "grant_type": "api_key",
    "client_id": "(コピーしたClient ID)",
    "client_secret": "(コピーしたClient Secret)",
    "api_key": "(コピーしたAPIキー)",
    "scope": "(アクセスを行うスコープ。一覧は下記に記載。複数ある場合はスペース区切り)"
}
~~~

- これにより、レスポンス値に、access_token、refresh_token、expires_in属性を含むjsonが返却されます。  

~~~ json
{
"token_type": "Bearer",
"expires_in": 31622400,
"access_token": "eyJ0eXAiOiJKV1Q.....",
"refresh_token": "def50200e5f5eb458....."
}
~~~

このアクセストークンを使用して、APIを実行します。


## Client Secret の控え（v8.0 から）
- v8.0 の `php artisan exment:update` は、Client Secret をハッシュにして保存しなおします。今使っている API のクライアントは、そのまま動きます。
- 画面に Client Secret が出るのは、クライアントを作って保存した直後の画面の 1 回だけです。そのときに控えてください。あとで開くと`********`と出ます。控えていないときは、「APIアプリ設定」で新しいクライアントを作り、新しい Client ID と Client Secret（APIキー形式のときは APIキーも）を、API を使うプログラムに設定してください。
- v8.0 のデータベースのまま v7.3 に戻すと、API のクライアントはログインできません（Client Secret がハッシュになっているためです）。戻すときは、上げる前に取ったバックアップからデータベースを戻してください。[v8.0.0 へのアップデート](/ja/update/v8_0_0)をご覧ください。

## API実行方法
APIの実行には、リクエストヘッダに、以下を追加します。  
  
~~~
Content-Type: application/json  
Authorization: Bearer (取得したアクセストークン)  
~~~

例：
~~~  
http://localhost/api/data/user GET
ヘッダ値：
Content-Type: application/json
Authorization: Bearer eyJ0eXAiOiJKV1Qi......  
~~~

結果：
~~~
{
	"current_page": 1,
	"data": [
		{
			"id": 1,
			"suuid": "4853a244e9ca274ad8e1",
			"parent_type": null,
			"parent_id": null,
			"value": {
				"email": "admin@admin.admin",
				"user_code": "admin",
				"user_name": "admin"
			},
			"created_at": "2019-03-28 19:12:55",
			"updated_at": "2019-03-28 19:12:55",
			"deleted_at": null,
			"created_user_id": null,
			"updated_user_id": null,
			"deleted_user_id": null
		}
	],
	"first_page_url": "http://localhost/api/data/user?page=1",
	"from": 1,
	"last_page": 1,
	"last_page_url": "http://localhost/api/data/user?page=1",
	"next_page_url": null,
	"path": "http://localhost/api/data/user",
	"per_page": 20,
	"prev_page_url": null,
	"to": 1,
	"total": 1
}
~~~

> ※API の URL は、v8.0 のセットアップの画面で新しく入れたサイトの形です（`http(s)://(ExmentのURL)/oauth/token`）。v7.2.1 より前に入れたサイトは、画面と同じく `/admin` を足します（例：`http(s)://(ExmentのURL)/admin/oauth/token`）。v7.2.1〜v7.3 で入れたサイトは、このままです。アップデートしても URL は変わりません。詳しくは[URLに含む「admin」の変更・削除](/ja/additional_prefix)をご覧ください。

## 例：curl で「顧客」テーブルのデータを読む
バッチ用のユーザーで、テーブル名 `customer` のデータを取得するまでの一連の手順の例です。

1. 「管理者設定」→「システム設定」で、「APIを使用する」を YES にして保存します。
2. [役割グループ](/ja/role_group)を作成し、「APIアプリ管理」の権限と、`customer` テーブルの「全データの閲覧」などの権限を付与します。
3. バッチ用のユーザーを作成し、2 の役割グループに追加します。
4. そのユーザーでログインし、「管理者設定」→「APIアプリ設定」で［新規］をクリックします。認証形式は「APIキー形式」、アプリ名は「顧客の取り込み」などにして保存します。
5. 表示された Client ID・Client Secret・APIキーを控えます。
6. トークンを取得します。

~~~bash
curl -X POST https://(ExmentのURL)/oauth/token \
  -H "Content-Type: application/json" \
  -d '{"grant_type":"api_key","client_id":"(Client ID)","client_secret":"(Client Secret)","api_key":"(APIキー)","scope":"value_read"}'
~~~

7. 返された `access_token` を付けて、データを取得します。`count` で 1 回に取得する件数（最大 100）、`page` でページを指定します。

~~~bash
curl "https://(ExmentのURL)/api/data/customer?count=50&page=1" \
  -H "Authorization: Bearer (access_token)"
~~~

自分の権限で試すだけであれば、[API キー](/ja/api_key)を作成し、6 を省略して、7 の `(access_token)` の部分に `exk_...` のキーを指定しても実行できます。

## トークンリフレッシュ
アクセストークンは、一定時間が経過すると有効期限が切れ、使用できなくなります。  
その場合は、リフレッシュトークン（アクセストークンを再取得するための値）を使用して、アクセストークンを再取得できます。  
以下の内容で、HTTP POSTを実行してください。    

~~~
http(s)://(ExmentのURL)/oauth/token  POST  
Content-Type: application/json

{
    "grant_type": "refresh_token",
    "client_id": "(コピーしたClient ID)",
    "client_secret": "(コピーしたClient Secret)",
    "refresh_token": "(取得したリフレッシュトークン)"
}
~~~

結果：
~~~ json
{
"token_type": "Bearer",
"expires_in": 31622400,
"access_token": "eyJ0eXAiOiJKV1Q.....",
"refresh_token": "def50200e5f5eb458....."
}
~~~


## （参考）認証、トークン取得、API実行を画面で行う
プログラムを作成する前に、認証からAPIの実行までを、ブラウザとツールで試す手順です。  
アクセストークン取得までの流れを把握する際にご利用ください。    

- API設定にて、「画面ログイン形式」でアプリを作成します。

- 以下のURLにアクセスを行います。  
http(s)://(ExmentのURL)/oauth/authorize?client_id=(コピーしたClient ID)&redirect_uri=(入力したcallback URL)&response_type=code&scope=me  
  
例：  
http://localhost/oauth/authorize?client_id=1af52b10-BBBB-CCCC-XXXX-YYYYYYYY&redirect_uri=http%3a%2f%2flocalhost%2fauth%2fcallback&response_type=code&scope=me  


- これにより、アプリ認証のためのシンプルな画面が表示されます。  

![API認証画面](img/api/authorize1.png)  

「認証」をクリックします。  

- URL欄に、「code=xxxxx」というクエリが追加されています。  
このコードをコピーします。    
例：  auth/callback?code=def5020012c32121912561705255XXXXXXXX  

- POST通信ができるツールを使用し、以下のHTTP通信を実行します。  
  
~~~
http(s)://(ExmentのURL)/oauth/token  POST  
grant_type: authorization_code
client_id: (コピーしたClient ID)
client_secret: (コピーしたClient Secret)
redirect_uri: (入力したcallback URL)
code: (取得したcode値)  
~~~
  
例：  
~~~
http://localhost/oauth/token POST
grant_type: authorization_code
client_id: 1af52b10-BBBB-CCCC-XXXX-YYYYYYYY
client_secret: PKh1u3xxxx
redirect_uri: http://localhost/auth/callback
code: def5020012c32121912561705255XXXXXXXX  
~~~
  
- 正常に完了すると、以下のようなレスポンスが返却されます。  
![API認証画面](img/api/authorize2.png)  
このレスポンスのjson値より、access_tokenを取得します。  

- このアクセストークンを、APIのヘッダに追加して、APIを実行します。  
  
例：  
~~~
http://localhost/api/data/user GET
ヘッダ値：
Content-Type: application/json
Authorization: Bearer eyJ0eXAiOiJKV1Qi......  
~~~
  
結果：  
~~~
{
	"current_page": 1,
	"data": [
		{
			"id": 1,
			"suuid": "4853a244e9ca274ad8e1",
			"parent_type": null,
			"parent_id": null,
			"value": {
				"email": "admin@admin.admin",
				"user_code": "admin",
				"user_name": "admin"
			},
			"created_at": "2019-03-28 19:12:55",
			"updated_at": "2019-03-28 19:12:55",
			"deleted_at": null,
			"created_user_id": null,
			"updated_user_id": null,
			"deleted_user_id": null
		}
	],
	"first_page_url": "http://localhost/api/data/user?page=1",
	"from": 1,
	"last_page": 1,
	"last_page_url": "http://localhost/api/data/user?page=1",
	"next_page_url": null,
	"path": "http://localhost/api/data/user",
	"per_page": 20,
	"prev_page_url": null,
	"to": 1,
	"total": 1
}
~~~

## スコープ一覧
スコープは、そのアプリにAPIで許可する操作の範囲を決める値です。  
トークンを取得するときに指定したスコープの範囲まで、APIを実行できます。  
**※スコープの設定に関わらず、APIでアクセスできるのは、ログインユーザーがもつ役割・権限の情報のみです。**  
例えば、権限を持たないテーブルの情報は取得できませんし、権限を持たないカスタムデータの更新はできません。    


| パラメータ名 | 説明 |
| ---- | ---- |
| me | ログインユーザーの情報を取得できます。 |
| system_read | システム情報を取得できます。 (現在未使用。予約語として記載) |
| system_write | システム情報を取得・新規追加・更新・削除できます。(現在未使用。予約語として記載) |
| table_read | カスタムテーブルの設定情報を取得できます。 |
| table_write | カスタムテーブルの設定情報を取得・新規追加・更新・削除できます。(現在未使用。予約語として記載) |
| view_read | カスタムビューの設定情報を取得できます。 |
| value_read | カスタムデータの情報を取得できます。 |
| value_write | カスタムデータの情報を取得・新規追加・更新・削除できます。 |
| notify_read | 通知の情報を取得できます。 |
| notify_write | 通知を新規追加できます。 |
| workflow_read | ワークフローの情報を取得できます。 |
| workflow_execute | ワークフローの実行ができます。 |
| log | 操作ログの取得ができます。 |
| plugin | プラグインとして追加されたAPIを利用できます。詳細は[こちら](/ja/plugin_quickstart_api) |
| user_org_read | 組織に所属するユーザー（と、ユーザーの所属する組織）を取得できます。※1 |
| user_org_write | 組織に所属するユーザーを取得・追加・削除できます。※1 |
| role_group_read | 役割グループを取得できます。※1 |
| role_group_write | 役割グループのユーザー・組織を取得・追加・削除できます。※1 |

※1 [機能の管理](/ja/feature)で「API で組織と役割グループのメンバーを変える」を有効にした場合のみ使用できます（[API で組織・役割グループのメンバーを変える](/ja/api_members)）。使用できるのは、システム管理者と、役割グループの管理権限を持つユーザーのみです。システムの権限を持つ役割グループは、システム管理者のみが変更できます。

※複数のスコープを指定する場合、スペース区切りでパラメータに設定してください。  



## エラーコード一覧(確認中)
APIの実行でエラーが発生すると、エラーコードが返却されます。  
エラーコードと、HTTPレスポンスのステータスコードの一覧です。    

| Exmentエラーコード | HTTPステータスコード | 説明 | 
| ---- | ---- | ---- |
| 101 | 403 | そのエンドポイント・カスタムテーブルにアクセスするための権限がありません。実行するユーザーの権限を見直してください。 |
| 102 | 400 | 実行時のクエリ文字列や、送信された値に不備があります。値を見直してください。 |
| 103 | 400 | 主にデータの追加・更新の実施時に、送信された値のバリデーション(検証)で不備が発生しています。送信値を見直してください。 |
| 104 | 403 | 設定により、データの新規作成・更新・削除などのアクションが実行できない場合に発生します。 |
| 105 | 403 | 削除できないデータです。 |
| 106 | 403 | API認証時のスコープに誤りがあります。スコープの値を見直してください。 |
| 107 | 400 | idを指定して、特定のデータを取得する場合、その値が存在していません。idを指定してください。 |
| 108 | 401 | API認証時のアクセストークンに誤りがあるか、有効期限が切れています。アクセストークンを見直してください。 |
| 109 | 400 | データ新規作成時もしくは削除時に、同時に実施できる件数(標準：100件)を超過したリクエストを実施した場合に発生します。 |
| 110 | 403 | すでに削除されているデータに対し、データの更新などを実施した場合に発生します。 |
| 111 | 500 | プラグイン(API)の実施時に、指定したプラグインが存在しない場合に発生します。プラグイン名を見直してください。 |
| 112 | 400 | ビューを対象にしたAPIで、テーブルとビューが異なるものだった場合に発生します。 |
| 113 | 400 | ビューを対象にしたAPIで、サポートされていないビュー種類を指定していた場合に発生します。 |
| 201 | 403 | ワークフローのステータスにより、ロックされているデータに対し、データの更新・削除などを実施した場合に発生します。 |
| 202 | 400 | 「現在のワークフローの実行値」APIを実行時、ワークフローをスタートしていなかった場合に発生します。 |
| 203 | 400 | 「特定のデータに対し、作業ユーザーの一覧を取得」「特定のデータに対し、実行できる次のアクションの一覧を取得」APIを実行時、ワークフローが完了していた場合に発生します。 |
| 204 | 400 | 「特定のデータに対し、ワークフローを実行」APIを実行時、指定のアクションIDが、実行可能でなかった場合に発生します。 |
| 205 | 400 | 「特定のデータに対し、ワークフローを実行」APIを実行時、次の作業ユーザーが存在しない場合に発生します。 |
| 301 | 400 | IP制限により、APIが実行できません。 |
| 302 | 403 | システム設定の「API を使えるユーザー」で、このユーザーが API を使えません（7.3.0）。 |
| 401 | 403 | 公開フォーム用のAPIで、対象のテーブルが公開フォームに含まれていない場合に発生します。 |
| 402 | 403 | 「1件のみ登録可能」が設定されているテーブルに対し、2件目以降のデータを新規作成しようとした場合に発生します。 |

## 回数と件数の上限
| 上限 | 初期値 | 変更する場合（`.env`） |
| --- | --- | --- |
| 1 分間に呼び出せる回数（ユーザーごと。API キーはキーごと・IP ごと） | 60 回 | `EXMENT_API_MAX_RATE_LIMIT` |
| 一覧で 1 回に返す件数 | 20 件（`count` で最大 100 件） | `EXMENT_API_DEFAULT_DATA_COUNT`・`EXMENT_API_MAX_DATA_COUNT` |
| 1 回で作成・削除できるデータの件数 | 100 件 | `EXMENT_API_MAX_CREATE_COUNT`・`EXMENT_API_MAX_DELETE_COUNT` |

データの取り込みなどで一時的に回数を増やしたい場合は、[機能の管理](/ja/feature)で「API の上限の一時的な引き上げ」を有効にします。システム管理者が、ユーザーまたは API のクライアントごとに、期限付き（初期値は最長 24 時間）で回数を増やせます。

API を呼び出せる IP アドレスは、「管理者設定」→「システム設定」→［詳細設定］の「IPフィルタ設定」の「API」で設定できます。

## よくある問題
| 症状 | 確認すること |
| --- | --- |
| 「APIアプリ設定」がメニューに表示されない・開けない | 「システム設定」の「APIを使用する」が YES か |
| エラーコード 108（401） | アクセストークンの有効期限が切れていないか。[トークンリフレッシュ](#トークンリフレッシュ)で再取得する |
| エラーコード 106（403） | トークン取得時の `scope` に、その API のスコープが含まれているか（[スコープ一覧](?id=スコープ一覧)） |
| エラーコード 101（403） | 実行するユーザーに、そのテーブルの権限があるか |
| エラーコード 301 | 「IPフィルタ設定」の「API」に、呼び出し元の IP が登録されているか |
| 429 が返る | 1 分間に呼び出せる回数を超えています。しばらく待つか、[回数と件数の上限](#回数と件数の上限)を見直す |
| `/oauth/token` が 404 になる | URL に「/admin」が必要なサイトではないか（[URLに含む「admin」の変更・削除](/ja/additional_prefix)） |

## WebAPIリファレンス
APIのリファレンスは、[APIリファレンス](https://exment.net/reference/ja/webapi.html)をご参照ください。

## 次のページ
- [API キー](/ja/api_key)
- [MCP サーバー（AI から使う）](/ja/mcp)
- 独自の API を追加する場合：[API プラグイン](/ja/plugin_quickstart_api)