# プラグインリファレンス(CRUDページ)
プラグイン(CRUDページ)を開発する方のためのページです。  
CRUDページのクラスで使える関数・プロパティをまとめています。

**関数の印の意味**

| 印 | 意味 |
| ---- | ---- |
| ★ | ほぼ必ず定義が必要です |
| ☆ | 場合により定義が必要です |

- このページは、CRUDページ専用です。ほかの種類のプラグインは、[プラグインリファレンス](/ja/plugin_reference)をご覧ください。
- カスタムテーブル・カスタム列・カスタムデータの関数は、[関数リファレンス](/ja/func_reference)をご覧ください。
- 主に、プラグインの開発者が定義するものを載せています。システムが使うもので、開発者に変えてほしくないものは省いています。
- 管理画面ライブラリのクラスは、Exment v7.0.0以降の名前空間(「ExmentAdminCore\Admin」)で書いています。v6.x以前をお使いの場合は、「Encore\Admin」に読み替えてください。くわしくは[更新手順 v7.0.0](/ja/update/v7_0_0)をご覧ください。

このページの例では、次のクラスを使っています。使うものを、`Plugin.php` の namespace の下に書いてください。例の中の `getSiteUrl()`・`getSiteDefinitions()`・`getOauthAccessToken()` は、プラグインの中で自分で作る関数です。

``` php
use ExmentAdminCore\Admin\Widgets\Box;
use ExmentAdminCore\Admin\Widgets\Form;
use ExmentAdminCore\Admin\Widgets\Form as WidgetForm;
use Exceedone\Exment\Validator\ExmentCustomValidator;
use GuzzleHttp\Client;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;
use Illuminate\Support\MessageBag;
```

## PluginCrudBase
プラグイン(CRUDページ)の抽象クラスです。CRUDページプラグインを開発する場合、こちらのクラスを継承してください。  

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Services\Plugin\PluginPageTrait

##### プロパティ

| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| title | string | 各ページに表示するタイトル |
| description | string | 各ページに表示する説明文 |
| icon | string | 各ページに表示するアイコン。config.json に `icon` を書いたときは、そちらが優先されます |
| gridClass・showClass・createClass・editClass・deleteClass | string | 一覧・詳細・新規作成・編集・削除の画面を作るクラスの名前。画面を大きく変えたいときに、`PluginCrud\CrudGrid` などを継承したクラスに変えます |


### 関数一覧

#### ★getFieldDefinitions
列定義を連想配列で取得する関数です。  
- 必ず"primary" => trueとなるキーを1つ追加してください。(現在、複合キーには対応していません)  
- "key"は、データ取得やHTMLの各要素のnameなどに設定する、項目名です。英数字で入力してください。  
- "label"は、一覧画面などの項目名に使用します。  
- "grid"は、一覧画面で表示する項目に設定してください。表示順に整数を記入してください。
- "show"は、詳細画面で表示する項目に設定してください。表示順に整数を記入してください。
- "create"は、新規作成画面で表示する項目に設定してください。表示順に整数を記入してください。
- "edit"は、編集画面で表示する項目に設定してください。表示順に整数を記入してください。


##### 引数
なし


##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| array | 列定義の配列 |


##### 例
``` php
/**
     * (2) 列定義を取得
     * Get fields definitions
     *
     * @return array|Collection
     */
    public function getFieldDefinitions()
    {
        return [
            ['key' => 'id', 'label' => 'ID', 'primary' => true, 'grid' => 1, 'show' => 1],
            ['key' => 'title', 'label' => 'タイトル', 'grid' => 2, 'show' => 2, 'create' => 1, 'edit' => 1],
            ['key' => 'date', 'label' => '作成日時', 'grid' => 3, 'show' => 3, 'create' => 2, 'edit' => 2],
            ['key' => 'content', 'label' => '本文', 'show' => 4, 'create' => 3, 'edit' => 3],
        ];
    }
```

---




#### getAuthType
CRUDページの認証の種類を表す文字列を返却します。  
※Exmentのログインとは別に、このCRUDページにアクセスするための認証を設定できます。アクセスしたいサービスの種類によって、認証種類を設定してください。


##### 認証種類
| 返却文字列 | 種類 | 説明 |
| ---- | ---- | ---- |
| (null) | 認証なし | CRUDページ専用の認証を行わない場合です。既定値です。 |
| key | アクセスキー | プラグインの設定ページにて、アクセスキーを設定します。アクセスキーが入力されていなかった場合、エラーが表示されます。 |
| id_password | IDパスワード | プラグインの設定ページにて、IDとパスワードを設定します。IDとパスワードが入力されていなかった場合、エラーが表示されます。 |
| oauth | OAuth | ログイン設定画面にて、OAuth設定を行います。ユーザーがCRUDページにアクセスするときに、OAuthでログインします。ログインできた場合のみ、CRUDページにアクセスできます。また、アクセストークンも使えます。 |



##### 引数
なし

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| ?string | 認証種類を表す文字列 |


##### 例
``` php
    /**
     * Get auth type.
     * Please set null or "key" or "id_password" or "oauth".
     *
     * @return string|null
     */
    public function getAuthType() : ?string
    {
        return 'oauth';
    }
```

---




#### enablePaginate
データの一覧をページネーション形式で表示するかを記載します。  
取得対象のサービスが、ページネーション形式（データの総数、ページ番号を指定してのデータ取得、ページごとのデータ取得）に対応している場合は、trueを返却してください。対応していない場合は、falseを返却してください。

##### 引数
なし


##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| boolean | ページネーション形式に対応しているかどうか。既定値：true |


##### 例
``` php
     /**
     * Whether use paginate
     * Default: true
     *
     * @return bool
     */
    public function enablePaginate() : bool
    {
        return true;
    }
```

---



#### ★getPaginate
データの一覧をページネーション形式で取得する関数です。  
取得したデータを、\Illuminate\Pagination\LengthAwarePaginator形式で返却してください。  
また、一覧の各要素は連想配列とし、この連想配列のキー値は、getFieldDefinitionsで設定しているキー値と同値としてください。  
※関数enablePaginateがtrueの場合は実装してください。


##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $options | array | 一覧画面表示で使用するオプション |
| $options['per_page'] | int | 1ページで表示する件数。画面で選んでいないときは入りません |
| $options['page'] | int | ページ番号。初期値は 1 |
| $options['query'] | string | 検索するときの検索文字列 |


##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| LengthAwarePaginator | 検索結果モデル |


##### 例
``` php
    /**
     * (3) データ一覧(Paginate)を取得
     * Get data paginate
     *
     * @return LengthAwarePaginator
     */
    public function getPaginate(array $options = []) : ?LengthAwarePaginator
    {
        $client = new Client([
            'base_uri' => $this->getSiteUrl(),
        ]);

        $query = [
            'per_page' => $options['per_page'] ?? 20,
            'page' => $options['page'] ?? 1
        ];

        if(array_has($options, 'query')){
            $query['search'] = array_get($options, 'query');
        }

        $response = $client->get('wp-json/wp/v2/posts', ['query' => $query]);

        $json = json_decode((string)$response->getBody());

        $result = collect($json)->map(function($j){
            $j = json_decode(json_encode($j), true);
            return (object)[
                'id' => array_get($j, 'id'),
                'title' => array_get($j, 'title.rendered'),
                'content' => array_get($j, 'content.rendered'),
                'date' => array_get($j, 'date'),
            ];
        });
        
        return new LengthAwarePaginator(
            $result, 
            array_get($response->getHeaders(), 'X-WP-Total')[0], 
            $query['per_page'],
            $query['page'],
            [
                'path' => $this->getFullUrl(),
            ]
        );
    }
```



---

#### ☆getList
データの一覧を取得する関数です。  
取得したデータを、Collection形式で返却してください。  
また、一覧の各要素は連想配列とし、この連想配列のキー値は、getFieldDefinitionsで設定しているキー値と同値としてください。  
※関数enablePaginateがfalseの場合は実装してください。


##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $options | array | 一覧画面表示で使用するオプション |
| $options['query'] | string | 検索するときの検索文字列 |


##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| \Illuminate\Support\Collection | 結果一覧 |


##### 例
``` php
    /**
     * (3) データ一覧を取得
     * Get data list
     *
     * @return Collection
     */
    public function getList(array $options = []) : Collection
    {
        $client = new Client([
            'base_uri' => $this->getSiteUrl(),
        ]);

        $query = [];
        if(array_has($options, 'query')){
            $query['search'] = array_get($options, 'query');
        }

        $token = $this->getOauthAccessToken();
        $response = $client->get('v1.0/me/todo/lists', [
            'query' => $query, 
            'headers' => [
                'Authorization' => "Bearer $token",
                'Accept'        => 'application/json',
            ]
        ]);

        $json = json_decode((string)$response->getBody());

        $result = collect($json->value)->map(function($j){
            $j = json_decode(json_encode($j), true);
            return (object)[
                'id' => array_get($j, 'id'),
                'displayName' => array_get($j, 'displayName'),
            ];
        });

        return $result;
    }
```


---


#### getChunkCount
エクスポートで全件を出力するときに、getPaginate を 1 回呼ぶごとに取得する件数を返却します（`$options['per_page']` に入ります）。  

##### 引数
なし


##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| int | 1度に取得する件数。既定値：1000 |


##### 例
``` php
    /**
     * Get max chunk count.
     *
     * @return int
     */
    public function getChunkCount() : int
    {
        return 1000;
    }
```



---

#### ★getData
指定したIDのデータを1件取得し、返却します。  
また、データの各要素は連想配列とし、この連想配列のキー値は、getFieldDefinitionsで設定しているキー値と同値としてください。  

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $id | string | データのキー値 |
| $options | array | 現在未使用。予約引数。 |


##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| arrayもしくはCollection | 取得したデータ |


##### 例
``` php
    /**
     * (3) データ詳細(1件のデータ)を取得
     * read single data
     *
     * @return array|Collection
     */
    public function getData($id, array $options = [])
    {
        $client = new Client([
            'base_uri' => $this->getSiteUrl(),
        ]);
        $response = $client->request('GET', "wp-json/wp/v2/posts/{$id}");
        $json = json_decode((string)$response->getBody());
        
        $j = json_decode(json_encode($json), true);
        return (object)[
            'id' => array_get($j, 'id'),
            'title' => array_get($j, 'title.rendered'),
            'content' => array_get($j, 'content.rendered'),
            'date' => array_get($j, 'date'),
        ];
    }
```



---

#### ★postCreate
データを新規作成します。  
戻り値には、作成したデータのキー値を返却してください。保存のあと、そのデータの詳細画面に移ります。  

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $posts | array | ユーザーが入力したデータ。連想配列。getFieldDefinitionsで"create"を設定した項目だけが入ります（"primary"の項目は入りません）。setFormで独自に足した項目も、getFieldDefinitionsに定義してください。 |
| $options | array | 現在未使用。予約引数。 |


##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| string | 作成したデータのキー値を返却してください |


##### 例
``` php
    /**
     * post create value
     *
     * @return mixed
     */
    public function postCreate(array $posts, array $options = [])
    {
        $client = new Client([
            'base_uri' => $this->getSiteUrl(),
        ]);

        // create Authorization header 
        $id_password = $this->getAuthIdPassword();
        $Authorization = "Basic " . base64_encode("{$id_password['id']}:{$id_password['password']}");

        $response = $client->request('POST', "wp-json/wp/v2/posts", [
            'headers' => [
                'Authorization' => $Authorization,
                //'Content-Type' => 'application/json',
            ],
            'form_params' => [
                'title' => array_get($posts, 'title'),
                'content' => array_get($posts, 'content'),
                'status' => 'publish',
            ],
        ]);
        $json = json_decode((string)$response->getBody());
        $j = json_decode(json_encode($json), true);
        return array_get($j, 'id');
    }

```



---

#### ★putEdit
データを編集します。  
戻り値には、編集したデータのキー値を返却してください。保存のあと、そのデータの詳細画面に移ります。  

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $id | string | 編集するデータのキー値 |
| $posts | array | ユーザーが入力したデータ。連想配列。getFieldDefinitionsで"edit"を設定した項目だけが入ります（"primary"の項目は入りません）。 |
| $options | array | 現在未使用。予約引数。 |


##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| string | 更新したデータのキー値を返却してください |


##### 例
``` php
    /**
     * edit posted value
     *
     * @return mixed
     */
    public function putEdit($id, array $posts, array $options = [])
    {
        $client = new Client([
            'base_uri' => $this->getSiteUrl(),
        ]);

        // create Authorization header 
        $id_password = $this->getAuthIdPassword();
        $Authorization = "Basic " . base64_encode("{$id_password['id']}:{$id_password['password']}");

        $response = $client->request('POST', "wp-json/wp/v2/posts/{$id}", [
            'headers' => [
                'Authorization' => $Authorization,
                //'Content-Type' => 'application/json',
            ],
            'form_params' => [
                'title' => array_get($posts, 'title'),
                'content' => array_get($posts, 'content'),
                'status' => 'publish',
            ],
        ]);
        $json = json_decode((string)$response->getBody());
        $j = json_decode(json_encode($json), true);
        return array_get($j, 'id');
    }

```



---

#### ★delete
データを削除します。  
この関数は、関数deletesから1件ずつ呼ばれます（一覧画面でまとめて削除したときも同じです）。戻り値は使われません。  

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $id | string | 削除するデータのキー値 |
| $options | array | 現在未使用。予約引数。 |


##### 戻り値
なし


##### 例
``` php
    /**
     * delete value
     *
     * @param $id string
     * @return mixed
     */
    public function delete($id, array $options = [])
    {
        $client = new Client([
            'base_uri' => $this->getSiteUrl(),
        ]);

        // create Authorization header 
        $id_password = $this->getAuthIdPassword();
        $Authorization = "Basic " . base64_encode("{$id_password['id']}:{$id_password['password']}");

        $response = $client->request('DELETE', "wp-json/wp/v2/posts/{$id}", [
            'headers' => [
                'Authorization' => $Authorization,
                //'Content-Type' => 'application/json',
            ],
        ]);
    }
```



---

#### enableCreate
新規作成できるかどうかを判定し、boolean型で返却します。  
連携サービスが新規作成に対応していない場合や、一部のユーザーに新規作成させない場合は、falseを返却してください。  
※ボタンやリンクを出さないだけです。URLを直接開いたときは止まらないため、必要なときは、postCreate・putEdit・deleteの中でも確認してください。  

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $options | array | 現在未使用。予約引数。 |


##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| boolean | 新規作成が可能な場合はtrue返却。既定値：true |

---


#### enableEditAll
編集できるかどうかを判定し、boolean型で返却します。  
連携サービスが編集に対応していない場合や、一部のユーザーに編集させない場合は、falseを返却してください。  
※ボタンやリンクを出さないだけです。URLを直接開いたときは止まらないため、必要なときは、postCreate・putEdit・deleteの中でも確認してください。  

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $options | array | 現在未使用。予約引数。 |


##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| boolean | 編集が可能な場合はtrue返却。既定値：true |

---


#### enableEdit
指定のデータを編集できるかどうかを判定し、boolean型で返却します。  
連携サービスが編集に対応していない場合や、一部のユーザーに編集させない場合は、falseを返却してください。  
※ボタンやリンクを出さないだけです。URLを直接開いたときは止まらないため、必要なときは、postCreate・putEdit・deleteの中でも確認してください。  

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $value | mixed | 一覧画面では、その行のデータ。詳細画面・編集画面では、キー値。 |
| $options | array | 現在未使用。予約引数。 |


##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| boolean | 編集が可能な場合はtrue返却。既定値：true |

---



#### enableDeleteAll
削除できるかどうかを判定し、boolean型で返却します。  
連携サービスが削除に対応していない場合や、一部のユーザーに削除させない場合は、falseを返却してください。  
※ボタンやリンクを出さないだけです。URLを直接開いたときは止まらないため、必要なときは、postCreate・putEdit・deleteの中でも確認してください。  

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $options | array | 現在未使用。予約引数。 |


##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| boolean | 削除が可能な場合はtrue返却。既定値：true |

---

#### enableDelete
指定のデータを削除できるかどうかを判定し、boolean型で返却します。  
連携サービスが削除に対応していない場合や、一部のユーザーに削除させない場合は、falseを返却してください。  
※ボタンやリンクを出さないだけです。URLを直接開いたときは止まらないため、必要なときは、postCreate・putEdit・deleteの中でも確認してください。  

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $value | mixed | 一覧画面では、その行のデータ。詳細画面・編集画面では、キー値。 |
| $options | array | 現在未使用。予約引数。 |


##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| boolean | 削除が可能な場合はtrue返却。既定値：true |

---



#### enableExport
データをエクスポートできるかどうかを判定し、boolean型で返却します。  
データエクスポートは、場合によって、サービスのすべてのデータを取得します。データが多いときは注意してください。

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $options | array | 現在未使用。予約引数。 |


##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| boolean | データエクスポートが可能な場合はtrue返却。既定値：false |

---



#### enableFreewordSearch
データを検索できるかどうかを判定し、boolean型で返却します。  

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $options | array | 現在未使用。予約引数。 |


##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| boolean | データ検索が可能な場合はtrue返却。既定値：false |

---



#### callbackGridTool
GRID(データ一覧)画面で、ページの右上に独自のボタンを表示したい場合などに定義します。

##### 引数

| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $tools | \ExmentAdminCore\Admin\Widgets\Grid\Tools | ツール |


##### 戻り値
なし


##### 例
``` php
    /**
     * Callback tools. If add event, definition.
     * ※この例の場合：WordPress一覧ボタンを表示し、データ取得対象のWordPressを切り替える
     *
     * @param $tools
     * @return void
     */
    public function callbackGridTool($tools)
    {
        $menulist = [];

        foreach ($this->getSiteDefinitions() as $site) {
            $menulist[] = [
                'href' => admin_urls('plugins', $this->plugin->getOption('uri'), array_get($site, 'endpoint')),
                'label' => array_get($site, 'label'),
                'icon' => 'fa-wordpress',
            ];
        }
        $tools->prepend(view('exment::tools.menu-button', [
            'button_label' => 'サイト変更',
            'menulist' => $menulist,
        ])->render(), 'right');
    }

```

![callbackGridTool](img/plugin/plugin_crud2.png)  

---


#### callbackShowTool
SHOW(データ詳細)画面で、ページの右上に独自のボタンを表示したい場合などに定義します。

##### 引数

| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $id | string | キー値 |
| $box | \ExmentAdminCore\Admin\Widgets\Box | Box |


##### 戻り値
なし


##### 例
``` php
    /**
     * Callback show page tools. If add event, definition.
     *
     * @param Box $box
     * @return void
     */
    public function callbackShowTool($id, Box $box)
    {
        $box->tools(view('exment::tools.button', [
            'href' => $this->getSiteUrl() . "?p={$id}",
            'label' => '該当記事を表示',
            'icon' => 'fa-wordpress',
            'btn_class' => 'btn-primary',
            'target' => '_blank',
        ])->render());
    }
```

![callbackShowTool](img/plugin/plugin_crud3.png)  

---


#### callbackFormTool
CREATE(データ新規作成)画面もしくはEDIT(データ編集)画面で、ページの右上に独自のボタンを表示したい場合などに定義します。

##### 引数

| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $id | string | キー値 |
| $box | \ExmentAdminCore\Admin\Widgets\Box | Box |


##### 戻り値
なし


##### 例
``` php
    /**
     * Callback create or edit page tools. If add event, definition.
     *
     * @param Box $box
     * @return void
     */
    public function callbackFormTool($id, Box $box)
    {
        $box->tools(view('exment::tools.button', [
            'href' => $this->getSiteUrl() . "?p={$id}",
            'label' => '該当記事を表示',
            'icon' => 'fa-wordpress',
            'btn_class' => 'btn-primary',
            'target' => '_blank',
        ])->render());
    }
```

![callbackFormTool](img/plugin/plugin_crud3.png)  

---




#### setForm
CREATE(データ新規作成)画面もしくはEDIT(データ編集)画面で、データの入力フォームを独自に作成する場合に定義します。  
※記法は、基本的に管理画面ライブラリ「exment-admin-core」の[フォーム](https://github.com/exceedone/exment-admin-core/blob/master/docs/en/model-form-fields.md)の追加する方式です(元となった[laravel-adminのフォーム](https://github.com/z-song/laravel-admin/blob/master/docs/en/model-form-fields.md)と同様です)。入力方法については、該当のページをご確認ください。  
※本関数を定義しない場合(nullを返した場合)は、getFieldDefinitions関数で、CREATE画面では"create"項目、EDIT画面では"edit"項目が定義されている列が、1行テキスト形式で表示されます。


##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $form | \ExmentAdminCore\Admin\Widgets\Form | 入力フォーム |
| $isCreate | bool | 新規作成の場合true |
| $options | array | 現在未使用。予約引数。 |


##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| ?\ExmentAdminCore\Admin\Widgets\Form | 作成したフォーム。nullを返した場合は、getFieldDefinitions関数の定義から入力フォームを作成します。 |


##### 例
``` php
    /**
     * set form info
     *
     * @return Form|null
     */
    public function setForm(Form $form, bool $isCreate, array $options = []) : ?Form
    {
        if(!$isCreate){
            $form->display('ID');    
        }
        $form->text('Name');

        // 国一覧取得
        $countries = \DB::connection('world')->table('country') ->pluck('Name', 'Code');
        $form->select('CountryCode')->options($countries);
        
        $form->number('Population');

        return $form;
    }
```

---



#### validate
CREATE(データ新規作成)画面もしくはEDIT(データ編集)画面で、データの保存前にバリデーションを定義する場合の関数です。  
定義しない場合は、setFormでフォームの項目に設定したルール(`rules`)でチェックします。エラーがある場合は、入力画面に戻ります。

##### 引数

| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $form | \ExmentAdminCore\Admin\Widgets\Form | 入力フォーム |
| $values | array | ユーザーの入力値 |
| $isCreate | bool | 新規作成の場合true |
| $id | string | キー値。新規作成の場合はnull |


##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| 以下のいずれか<br/>array<br/>\Illuminate\Support\MessageBag<br/>\Exceedone\Exment\Validator\ExmentCustomValidator | バリデーション結果。配列はエラーが1件以上、MessageBagはany()がtrue、ExmentCustomValidatorはfails()がtrueのときにエラーとします |


##### 例
``` php
    // ※例1。setForm関数で、フォームにバリデーションを追加する方法。
    // ※便宜上validate関数内に例を記載していますが、この例の場合は、validate関数は定義しないでください。
    /**
     * set form info
     *
     * @return Form|null
     */
    public function setForm(Form $form, bool $isCreate, array $options = []) : ?Form
    {
        if(!$isCreate){
            $form->display('ID');    
        }
        $form->text('Name')
            ->rules(['max:10']); // 追加

        // 国一覧取得
        $countries = \DB::connection('world')->table('country')->pluck('Name', 'Code');
        $form->select('CountryCode')->options($countries);
        
        $form->number('Population')
            ->rules([new \Exceedone\Exment\Validator\NumberMinRule(10)]);  // 追加

        return $form;
    }


    // ※例2。Laravelのバリデーションを使用する方法。
    /**
     * Validate form
     *
     * @param WidgetForm $form
     * @return array|MessageBag|ExmentCustomValidator
     */
    public function validate(WidgetForm $form, array $values, bool $isCreate, $id)
    {
        $validator = \Validator::make($values, 
        // 各フィールドのルールを定義
        [
            'Name' => 'max:10',
            'Population' => new \Exceedone\Exment\Validator\NumberMinRule(10),
        ], 
        // (任意)各ルールのメッセージを変更する場合
        [
            'max' => ':attributeの長さは10文字以内です。',
            'min' => ':attributeは10以上の値を入力してください',
        ], 
        // (任意)各フィールドの名前を変更する場合
        [
            'Name' => '名前',
            'Population' => '人口(推測)',
        ]);
        return $validator;
    }
    

    // ※例3。個別にバリデーションする方法。
    // エラーがある場合、キーをフィールド名、値をエラーメッセージとなる配列を返却する。
    /**
     * Validate form
     *
     * @param WidgetForm $form
     * @return array|MessageBag|ExmentCustomValidator
     */
    public function validate(WidgetForm $form, array $values, bool $isCreate, $id)
    {
        $errors = [];

        // 10文字以内か判定
        $Name = array_get($values, 'Name');
        if(!is_nullorempty($Name) && mb_strlen($Name) > 10){
            $errors['Name'] = '名前の長さは10文字以内です。';
        }
        
        // 10以上か判定
        $Population = array_get($values, 'Population');
        if(!is_nullorempty($Population) && intval($Population) < 10){
            $errors['Population'] = '人口(推測)は10以上の値を入力してください';
        }
        
        return $errors;
    }
```

---

## そのほかの関数
必要な場合に定義する関数と、プラグインの中で使える関数です。

##### 定義して動きを変える関数

| 関数 | 説明 |
| ---- | ---- |
| enableShow($value): bool | 詳細画面へのリンクを出すかどうか。既定値：true。$value は enableEdit と同じです |
| enableAccessCrud(array $options = []): bool | CRUDページ全体を使えるかどうか。false のときは、すべての画面でエラー（getCannotAccessTitle・getCannotAccessMessage の文言）を表示します。既定値：true |
| getCannotAccessTitle(array $options = []): ?string<br>getCannotAccessMessage(array $options = []): ?string | enableAccessCrud が false のときに表示する見出しと本文 |
| enableOAuthLogoutButton(array $options = []): bool | 認証種類が oauth のときに、ログアウトのボタンを表示するかどうか。既定値：true |
| getAllEndpoints(): ?Collection | 1つのプラグインで、いくつものエンドポイント（`plugins/(uri)/(エンドポイント)`）を使う場合に、その一覧を返却します。既定値：null（エンドポイントなし） |
| deletes(array $ids, array $options = []) | まとめて削除するときに呼ばれます。既定では、1件ずつ delete を呼びます |
| callbackGrid(Grid $grid) | 一覧のグリッドを作ったあとに呼ばれます |
| callbackGridAction($actions) | 一覧の各行の操作（詳細・編集・削除）を作るときに呼ばれます |
| callbackShow($id, WidgetForm $form, Box $box) | 詳細画面を作ったあとに呼ばれます |
| callbackCreate(WidgetForm $form, Box $box)<br>callbackEdit($id, WidgetForm $form, Box $box) | 新規作成画面・編集画面を作ったあとに呼ばれます |
| setGridColumnDifinition(Grid $grid, string $key, string $label) | 一覧の1列を追加します。既定では `$grid->column($key, $label)` |
| setShowColumnDifinition(WidgetForm $form, string $key, string $label) | 詳細画面の1項目を追加します。既定では `$form->display($key, $label)` |
| setCreateColumnDifinition(WidgetForm $form, string $key, string $label)<br>setEditColumnDifinition(WidgetForm $form, string $key, string $label) | setForm を定義しない場合に、新規作成画面・編集画面の1項目を追加します。既定では `$form->text($key, $label)` |
| setFormPrimaryDifinition(WidgetForm $form, string $key, string $label) | 新規作成画面・編集画面の、"primary"の項目を追加します。既定では `$form->display($key, $label)` |

##### プラグインの中で使う関数

| 関数 | 説明 |
| ---- | ---- |
| getAuthKey(): ?string | 認証種類が key のときに、プラグインの設定画面で入力したアクセスキーを返却します |
| getAuthIdPassword(): array | 認証種類が id_password のときに、プラグインの設定画面で入力したIDとパスワードを `['id' => ..., 'password' => ...]` で返却します |
| getOauthAccessToken(): ?string | 認証種類が oauth のときに、ログインしたユーザーのアクセストークンを返却します |
| getFullUrl(...$endpoint): string | このCRUDページ(今のエンドポイントを含む)のURLに、引数をつないだURLを返却します |
| getRootFullUrl(...$endpoint): string | エンドポイントを含まない、プラグインのURLに引数をつないだURLを返却します |
| getEndpoint() | 今のエンドポイントを返却します |
| getPrimaryKey(): string | getFieldDefinitionsで"primary"を設定した項目のキーを返却します |

---
