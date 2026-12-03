# シングルサインオン(OAuth)
OAuth を使用したシングルサインオン（SSO）の設定方法を説明します。Google や Microsoft などのアカウントで、Exment にログインできるようになります。  
Exment では、[ログイン設定](/ja/login_setting)でシングルサインオンを追加できます。追加すると、Exment 専用のログインパスワードを管理しなくても、プロバイダ（Google など、認証を担当するサービス）の ID とパスワードでログインできます。

設定は、次の 2 つの手順で行います。

1. **サーバーとプロバイダの準備**（プロバイダ側でアプリケーションを作成し、必要に応じてライブラリをインストールする）… 「サーバー・各プロバイダ設定」
2. **画面での設定**（ログイン設定画面で、プロバイダを追加する）… 「画面での設定」

1 の手順は、使用するプロバイダによって異なります。

| 使用するプロバイダ | 参照先 |
|---|---|
| Google、Facebook、Twitter、GitHub、LinkedIn、Bitbucket | (1) Socialite標準で用意されているプロバイダの場合 |
| Office365、Microsoft Graph | (2) Exment拡張で用意しているプロバイダの場合 |
| それ以外 | (3) 各自でプロバイダを用意する場合 |

#### 注意点
- Exmentでは、[Socialite](https://github.com/laravel/socialite)でシングルサインオン処理を実装しています。
- **このマニュアルは、OAuthに詳しい方向けの手順です。各プロバイダのClient IDやClient Secretの作成方法などは、それぞれの資料をご参照ください。**
- <span class="red">v3.0.16以下で、Googleログインができない方は、[こちらの手順](/ja/patch/sso_google)で、対応を行ってください。</span>

#### 参考リンク
- [オープンソースWebデータベース『Exment』で、GoogleアカウントによるSSOに対応する](https://qiita.com/hirossyi73/items/70dcc35305a96abace08)


## サーバー・各プロバイダ設定
ログイン設定画面でプロバイダを追加する前に、サーバーでコマンドを実行して、拡張機能をインストールする必要があります。

### (1) Socialite標準で用意されているプロバイダの場合
- Socialite が標準で用意しているプロバイダは次のとおりです。（カッコ内の文字列は、後で service を指定するときに使用します）
    - Google (google)
    - Facebook (facebook)
    - Twitter (twitter)
    - GitHub (github)
    - LinkedIn (linkedin)
    - Bitbucket (bitbucket)

- 各プロバイダで、Exment 用のアプリケーションを作成します。  
※callback URL は次のとおりです。  
http(s)://(ExmentのURL)/auth/login/(socialiteのprovider名)/callback  

    - 例1 GitHubの場合：http(s)://(ExmentのURL)/auth/login/github/callback  
    - 例2 Facebookの場合：http(s)://(ExmentのURL)/auth/login/facebook/callback  
    - 例3 Googleの場合：http(s)://(ExmentのURL)/auth/login/google/callback  

> ※URL は、「/admin」が付かない標準の設定（v7.2.1 以降に新しくインストールしたサイト）の場合です。`.env` の `ADMIN_ROUTE_PREFIX` に値がある場合（以前のバージョンでインストールしたサイトは「admin」）は、サイトの URL のあとにその値を追加してください（例：`http(s)://(ExmentのURL)/admin/auth/login/google/callback`）。詳しくは[URLに含む「admin」の変更・削除](/ja/additional_prefix)をご覧ください。

- 次のコマンドを、Exment のルートディレクトリで実行します。

~~~
composer require laravel/socialite=~5.1
~~~
※Exment v7.0.0以降では、「laravel/socialite」はExmentの依存ライブラリとして自動的にインストールされるため、このコマンドの実行は不要です。

- [画面での設定](#画面での設定)を行います。




### (2) Exment拡張で用意しているプロバイダの場合
- 一部のプロバイダは、Exment の拡張として用意しています。（カッコ内の文字列は、後で service を指定するときに使用します）
    - Office365、Microsoft Graph (graph)

- 各プロバイダで、Exment 用のアプリケーションを作成します。  
※callback URL は次のとおりです。  
http(s)://(ExmentのURL)/auth/login/(socialiteのprovider名)/callback  

    - 例 Office365の場合：http(s)://(ExmentのURL)/auth/login/graph/callback

- 次のコマンドを、Exment のルートディレクトリで実行します。

~~~
composer require exceedone/microsoft-graph
~~~

- [画面での設定](#画面での設定)を行います。


### (3) 各自でプロバイダを用意する場合
(1)(2) にないプロバイダの場合は、[Socialite Providers](https://socialiteproviders.github.io/)で非公式のプロバイダを追加します。  
非公式のプロバイダにも、アバター（ユーザーの画像）を取得する処理は含まれていません。アバターを取得する場合は、処理を追加します。(任意)  
  
※手順が複数あります。詳しくは[独自プロバイダ作成方法](#独自プロバイダ作成方法)をご確認ください。

- 手順が終わったら、[画面での設定](#画面での設定)を行います。



## 画面での設定
サーバーの設定が終わったら、[ログイン設定画面](/ja/login_setting)でプロバイダを追加します。

1. 管理者アカウントで、システム設定画面を開きます。  
ページ右上の「ログイン設定」ボタンから、ログイン設定画面を開きます。  
![ログイン設定画面](img/login/login_setting1.png)  

2. ［新規］ボタンをクリックして、ログイン設定を作成します。入力する項目は次のとおりです。

### プロバイダ種類
![ログイン設定作成画面](img/login/login_oauth1.png)  

- 「サーバー・各プロバイダ設定」で (1) のプロバイダを使用する場合は、そのプロバイダ名を選択してください。  

- 「サーバー・各プロバイダ設定」で (2)(3) のプロバイダを使用する場合は、「その他」を選択してください。  
「その他」を選択すると表示される「プロバイダ種類(英数字)」には、Socialite で指定されているプロバイダ種類の英数字を入力してください。  
例 Microsoft Graphの場合："graph"

![ログイン設定作成画面](img/login/login_oauth2.png)  


### クライアントID、クライアントシークレット
プロバイダから提供された文字列を入力してください。

### スコープ
ログインのみの場合、通常は設定する必要はありません。[アクセストークン取得](#アクセストークン取得)でアクセストークンを取得する場合は、設定することをおすすめします。

### オプション設定
選択したプロバイダ種類に応じたオプションを設定します。
(オプション設定のないプロバイダ種類を選択した場合は、表示されません。)

#### プロバイダ種類が「その他」の場合
![オプション設定](img/login/login_setting10.png) 

##### シングル・サインアウト
Exment からログアウトするときに、SSO でログインしたプロバイダからもログアウトします。<span class="red">※現在、Oktaには対応しておりません。</span>

<!---
  OAuth、Samlで同じものを記載
-->
### ユーザー設定
ログインしたユーザーの扱いを設定します。

![ユーザー設定](img/login/login_setting5.png)  

#### アカウント検索列
SSO で取得したアカウントのどの列を使って、Exment のアカウントを検索するかを設定します。

#### ユーザー新規作成
- YES の場合：ログインしたユーザーが Exment に存在しないとき、ログイン情報をもとに Exment のユーザーを新規作成します。
- NO の場合：事前に Exment にユーザーを作成しておく必要があります。ログインしたユーザーが Exment に存在しないときは、エラーが表示されます。

#### 役割グループ設定
YES の場合、Exment のユーザーを新規作成するときに、役割グループに紐付けることができます。  

#### ユーザー情報を更新する
YES の場合、2回目以降のログイン時に、ユーザー名などのユーザー情報を更新します。


- データを 1 回以上保存すると、［有効化する］ボタンと［ログインテスト］ボタンが表示されます。

- 有効フラグを YES にすると、ログイン画面に SSO 認証用のボタンが表示されます。  
※通常は、ユーザー ID とパスワードを入力する既定のログインフォームも一緒に表示されます。[SSO設定](/ja/system_setting?id=sso設定)で、画像のように非表示にすることもできます。  
![SSOログイン画面](img/quickstart/sso1.png)



### ログインボタン設定
ログイン画面に表示するログインボタンを設定します。  
※この設定を行わなくても、上記「(1) Socialite標準で用意されているプロバイダの場合」のプロバイダは、それぞれの形式で表示されます。

![ユーザー設定](img/login/login_setting6.png)  


### 有効化とログインテスト
- データを 1 回以上保存すると、［有効化する］ボタンと［ログインテスト］ボタンが表示されます。

![ユーザー設定](img/login/login_setting7.png)  

#### 有効化
- 有効化すると、ログイン画面に SSO 認証用のボタンが表示されます。  
![ユーザー設定](img/login/login_setting8.png)  

#### ログインテスト
- ［ログインテスト］ボタンをクリックすると、設定したログイン情報でログインのテストができます。ログイン設定を有効化していなくてもテストできます。  
**その際は、「テスト用リダイレクトURL」に表示されている URL を、プロバイダの OAuth 認証設定のコールバック URL に一時的に追加するか、変更してください。**

![ユーザー設定](img/login/login_setting9.png)  


- 「ログイン」ボタンをクリックすると、設定が正しいかをテストできます。  
結果は「実施結果」の項目に表示されます。


### アクセストークン取得

- ログイン後にアクセストークンとリフレッシュトークンを取得する場合は、次の方法で取得してください。

~~~ php
use Exceedone\Exment\Services\Login\LoginService;

$access_token = LoginService::getAccessToken();
$refresh_token = LoginService::getRefreshToken();
~~~



## 独自プロバイダ作成方法
(3) の詳しい手順です。[Socialite Providers](https://socialiteproviders.github.io/)で指定されているパッケージを追加します。  
また、アバターを取得するための独自プロバイダを作成します。（任意）

| 手順 | 要否 |
|---|---|
| プロバイダ設定・追加 | 必須 |
| アバター取得のための開発 | 任意 |
| サービスプロバイダ追加 | 必須 |
| オプション設定の追加 | プロバイダにより必須 |
| 画面設定の実施 | 必須 |

### (必須)プロバイダ設定・追加
- 各プロバイダで、Exment 用のアプリケーションを作成します。  
※callback URL は次のとおりです。  
http(s)://(ExmentのURL)/auth/login/(socialiteのprovider名)/callback  

    - 例 Microsoft Graphの場合：http(s)://(ExmentのURL)/auth/login/graph/callback

- 次のコマンドを、Exment のルートディレクトリで実行します。

~~~
composer require laravel/socialite=~5.1
~~~
※Exment v7.0.0以降では、「laravel/socialite」はExmentの依存ライブラリとして自動的にインストールされるため、このコマンドの実行は不要です。

- [Socialite Providers](https://socialiteproviders.github.io/)で指定されているパッケージを追加します。  

    - 例：Microsoft Graphの場合

~~~
composer require socialiteproviders/microsoft-graph
~~~

### (任意)アバター取得のための開発
※この独自プロバイダの作成は、アバターを取得するための任意の手順です。アバターを取得しない場合は、作成する必要はありません。

- アバターを取得するために、既存のプロバイダを継承したクラスを 2 つ、フォルダ「app/Socialite」に作成します。※フォルダ「app/Socialite」がない場合は、作成してください。  
1 つ目は、MicrosoftGraphProvider.php です。インタフェース ProviderAvatar を implements し、getAvatar を実装します。  
getAvatar メソッドには、アバターを取得するための API の処理を記述してください。取得に使用する URL やエンドポイントは、各 OAuth プロバイダでご確認ください。  
以下は、Microsoft Graph の例です。

~~~ php
<?php

namespace App\Socialite;

use Exceedone\Exment\Auth\ProviderAvatar;
use SocialiteProviders\Graph\Provider;

class MicrosoftGraphProvider extends Provider implements ProviderAvatar
{
    /**
     * Get avatar stream
     * @param mixed $token
     * @return string
     */
    public function getAvatar($token = null){
        try
        {
            $client = $this->getHttpClient();
            $response = $client->get('https://graph.microsoft.com/v1.0/me/photo/$value', [
                'headers' => [
                    'Authorization' => 'Bearer '.$token,
                    'Content-Type' => 'application/json;odata.metadata=minimal;odata.streaming=true'
                ],
                'http_errors' => false,
            ]);

            if($response->getStatusCode() == 404){
                return null;
            }

            return $response->getBody()->getContents();

        }
        catch (Exception $exception)
        {
            return null;
        }
        return null;
    }
}

~~~ 

- 2 つ目は、GraphExtendSocialite.php です。作成した MicrosoftGraphProvider を指定します。

~~~ php
<?php

namespace App\Socialite;

use SocialiteProviders\Manager\SocialiteWasCalled;

class GraphExtendSocialite
{
    /**
     * Execute the provider.
     */
    public function handle(SocialiteWasCalled $socialiteWasCalled)
    {
        $socialiteWasCalled->extendSocialite(
            'graph', __NAMESPACE__.'\MicrosoftGraphProvider'
        );
    }
}

~~~ 

### (必須)サービスプロバイダ追加
- ファイル app/Providers/EventServiceProvider.php に追加したプロバイダを記述して、サービスプロバイダを追加します。  
※アバターを取得するための独自開発を行ったかどうかで、記述内容が異なります。  
また、「@handle」に記述するクラス名は、多くの場合、[Socialite Providers](https://socialiteproviders.github.io/)で追加したプロバイダのマニュアルに記載されています。ご確認ください。

~~~ php

// 例：Microsoft Graphの場合

protected $listen = [
    ///// アバターの取得のために独自開発を行った場合
    'App\Events\Event' => [
        'App\Listeners\EventListener',
    ],
    
    /// 追加
    \SocialiteProviders\Manager\SocialiteWasCalled::class => [
        '\App\Socialite\GraphExtendSocialite@handle', ///// アバターの取得のために独自開発を行った場合
        // 'SocialiteProviders\\Graph\\GraphExtendSocialite@handle', ///// 通常の取得の場合は、こちらをコメントアウトして記載
    ],
];

~~~
~~~php

// 例：EntraIDの場合

protected $listen = [
    // ... other listeners
    \SocialiteProviders\Manager\SocialiteWasCalled::class => [
        // ... other providers
        \SocialiteProviders\Microsoft\MicrosoftExtendSocialite::class.'@handle',
    ],
];

~~~

※Exment v7.0.0以降で新規インストールした場合(Laravel12で作成したプロジェクト)、「app/Providers/EventServiceProvider.php」は存在しません。その場合は、「app/Providers/AppServiceProvider.php」のbootメソッドに、以下のように記載してください。

~~~php

// 例：EntraIDの場合

public function boot(): void
{
    \Illuminate\Support\Facades\Event::listen(
        \SocialiteProviders\Manager\SocialiteWasCalled::class,
        [\SocialiteProviders\Microsoft\MicrosoftExtendSocialite::class, 'handle']
    );
}

~~~


### (プロバイダにより必須)オプション設定の追加
OAuth サインインのプロバイダによっては、追加の設定が必要です。  

  
例：[OKTA](https://github.com/SocialiteProviders/Okta)の場合
- config/services.php を開き、次の記述を追加します。

``` php
'okta' => [    
  'base_url' => env('OKTA_BASE_URL'), 
],
```

- .env ファイルを開き、次の記述を追加します。

```
OKTA_BASE_URL='https://<OKTAのドメイン>'
```

> 本来、Socialiteでは、config/services.phpの"client_id", "client_secret", "redirect"の設定値を必須としており、ExmentのOAuth認証では、画面で設定した値を、自動的に付与するようになっています。  
プロバイダ独自の設定値を入力したい場合は、config/services.phpに、上記のように値を追加するようにしてください。


### (必須)画面設定の実施

- サーバー側の設定がすべて終わったら、[画面での設定](#画面での設定)を行います。

  
  
[←ログイン設定へ戻る](/ja/login_setting)
