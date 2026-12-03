# APIで429エラーが発生時
ExmentのAPIを呼び出したときに、429エラー(429 Too Many Requests)が返ることがあります。  
このページでは、その原因と、アクセス回数の上限を変更する方法を説明します。

- Exmentでは、APIへのアクセス回数を、ユーザーごと(未認証の場合はIPアドレスごと)に1分あたり60回までに制限しています。
- 上限を超えると、429 Too Many Requestsのエラーになります。
- この制限は、Exmentが使用しているフレームワーク(Laravel)の、大量のリクエストを制限する機能によるものです。

### 設定手順 
**(1)** プロジェクトのフォルダーにある「.env」ファイルを開きます。

**(2)** 「EXMENT_API_MAX_RATE_LIMIT」に、1分あたりのアクセス回数の上限を設定します。初期値は60です。  
※すでに同じキーがある場合は、その値を変更してください。

例：1分間に120回まで許可する場合

~~~
EXMENT_API_MAX_RATE_LIMIT=120
~~~

**(3)** 設定をキャッシュしている場合は、「php artisan config:cache」を再度実行してください。

> 設定値の詳細は、[Exment設定値一覧](/ja/config?id=apiのアクセス回数上限)をご確認ください。

### 注意点
- **独自のthrottleを設定している場合**：「app/Http/Kernel.php」や「bootstrap/app.php」で、apiのミドルウェアグループに回数を直接指定したthrottle(「throttle:60,1」など)を設定していると、そちらが優先され、「EXMENT_API_MAX_RATE_LIMIT」は使用されません。「EXMENT_API_MAX_RATE_LIMIT」で上限を設定する場合は、独自のthrottleの記述を削除してください。
- **v7.0.0以降**：apiのミドルウェアグループにthrottleの設定がない場合、Exmentが自動的に「throttle:api」を追加します。そのため、「app/Http/Kernel.php」のthrottleの記述をコメントアウトしても、制限は解除されません。制限をゆるめる場合は、「EXMENT_API_MAX_RATE_LIMIT」に大きな値を設定してください。
- **v6.x以前**：「app/Http/Kernel.php」のapiのミドルウェアグループにある「\Illuminate\Routing\Middleware\ThrottleRequests::class.':api'」(Laravel 10の既定の記述)によって制限されます。Exmentが「throttle:api」を自動的に追加することはないため、この記述をコメントアウトすると制限を解除できます。
- 「EXMENT_API_MAX_RATE_LIMIT」は、Exment v6.2.4以降で使用できます。

[←追加設定一覧へ戻る](/ja/quickstart_more)
