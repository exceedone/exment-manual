# はじめてのプラグイン（10 分）
小さなページのプラグインを作って、アップロードして、動かして、直すところまでを通して行います。  
手元の Exment を用意してから始めてください（[おすすめの開発環境](/ja/develop_environment)）。システム管理者でログインできることが必要です。

## 流れ
<svg class="flow" viewBox="0 0 760 150" role="img" aria-label="はじめてのプラグインの流れ">
<title>作る、zip にする、アップロード、動かす、直す。直したら zip からくり返す</title>
<defs><marker id="pf1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="24" width="124" height="72" rx="8"/><text x="72" y="48">1. 作る</text><text class="sub" x="72" y="72">3 つのファイル</text>
<rect class="box" x="162" y="24" width="124" height="72" rx="8"/><text x="224" y="48">2. zip にする</text><text class="sub" x="224" y="72">HelloExment.zip</text>
<rect class="box" x="314" y="24" width="124" height="72" rx="8"/><text x="376" y="48">3. アップロード</text><text class="sub" x="376" y="72">プラグインの画面</text>
<rect class="box main" x="466" y="24" width="124" height="72" rx="8"/><text x="528" y="48">4. 動かす</text><text class="sub" x="528" y="72">/plugins/hello_exment</text>
<rect class="box" x="618" y="24" width="124" height="72" rx="8"/><text x="680" y="48">5. 直す</text><text class="sub" x="680" y="72">版を上げる</text>
<path class="line" marker-end="url(#pf1)" d="M134 60H160"/>
<path class="line" marker-end="url(#pf1)" d="M286 60H312"/>
<path class="line" marker-end="url(#pf1)" d="M438 60H464"/>
<path class="line" marker-end="url(#pf1)" d="M590 60H616"/>
<path class="line" marker-end="url(#pf1)" d="M680 96V126H224V98"/>
<text class="sub" x="452" y="140">直したら、もう一度 zip にしてアップロード</text>
</svg>

作るのは、次のページです。

- ログインしている人の名前と、その人が見られる「お知らせ」の件数を出します。
- 名前を入れて送ると、あいさつを返します（フォームの送り方・CSRF・エスケープの見本です）。

## 1. ファイルを作る
`HelloExment` というフォルダーを作り、次の 3 つのファイルを置きます。

~~~
HelloExment/
├─ config.json
├─ Plugin.php
└─ resources/
   └─ views/
      └─ index.blade.php
~~~

### config.json
~~~json
{
    "plugin_name": "HelloExment",
    "plugin_view_name": "Hello Exment",
    "description": "はじめてのプラグインの見本です。",
    "uuid": "e4aadce0-b85b-49f1-a0e5-23a3678acb7f",
    "author": "(あなたの名前)",
    "version": "1.0.0",
    "plugin_type": "page",
    "route": [
        {
            "uri": "",
            "method": ["get"],
            "function": "index"
        },
        {
            "uri": "greet",
            "method": ["post"],
            "function": "greet"
        }
    ]
}
~~~

- **かならず書くもの**は、`plugin_name`・`plugin_view_name`・`uuid` です。ないと、アップロードのときにエラーになります。
- `plugin_name`：英字・数字・`_` で書きます。`-` や空白は使えません。PHP の namespace に使います。
- `uuid`：プラグインを見分けるための ID です。自分のプラグインには、新しく作ってください。  
  作り方の例：Mac・Linux は `uuidgen`、Windows の PowerShell は `[guid]::NewGuid()`。
- `plugin_type`：`page` はページのプラグインです。
- `route`：URL と、呼ぶ関数の組み合わせです。`uri` が空の GET は、ページを開いたときに呼ばれます（書かないときは、`index` が呼ばれます）。

ほかの項目は、[プラグインリファレンス](/ja/plugin_reference#config-json-の項目)にあります。

### Plugin.php
~~~php
<?php

namespace App\Plugins\HelloExment;

use Exceedone\Exment\Model\CustomTable;
use Exceedone\Exment\Services\Plugin\PluginPageBase;
use ExmentAdminCore\Admin\Widgets\Box;

class Plugin extends PluginPageBase
{
    /**
     * GET（uri ""）：ページを開いたとき
     */
    public function index()
    {
        return $this->page(null);
    }

    /**
     * POST（uri "greet"）：フォームを送ったとき
     */
    public function greet()
    {
        // 入れた名前。長すぎるときは切る
        $name = mb_substr(trim((string) request()->input('name', '')), 0, 50);

        return $this->page($name === '' ? null : $name);
    }

    protected function page(?string $name)
    {
        // 「お知らせ」のうち、ログインしている人が見られるものだけを数える
        $table = CustomTable::getEloquent('information');
        $count = (isset($table) && $table->hasPermission())
            ? $table->getValueQuery()->count()
            : null;

        return new Box($this->plugin->plugin_view_name, $this->pluginView('index', [
            'user_name' => \Exment::user()->user_name,
            'count' => $count,
            'name' => $name,
            'action' => admin_url($this->plugin->getRouteUri('greet')),
        ]));
    }
}
~~~

- **namespace** は `App\Plugins\(plugin_name をパスカルケースにしたもの)` です。ちがうと、アップロードのときにエラーになります。サブフォルダーの PHP は、namespace にフォルダー名も足します（例：`App\Plugins\HelloExment\Services`）。
- クラスの名前は `Plugin` で、`PluginPageBase` を継承します（種類ごとのクラスは[プラグインリファレンス](/ja/plugin_reference)）。
- `$this->pluginView('index', ...)` は、`resources/views/index.blade.php` を使います。
- `getValueQuery()` で読むと、権限で見られないデータは数えません。

### resources/views/index.blade.php
~~~blade
<p>{{ $user_name }} さん、こんにちは。</p>

@if (!is_null($count))
    <p>あなたが見られる「お知らせ」は {{ $count }} 件です。</p>
@endif

<form method="POST" action="{{ $action }}">
    @csrf
    <p>
        <label for="hello-name">名前</label>
        <input type="text" id="hello-name" name="name" maxlength="50" class="form-control">
    </p>
    <button type="submit" class="btn btn-primary">あいさつする</button>
</form>

@if (!is_null($name))
    <p>こんにちは、{{ $name }} さん！</p>
@endif
~~~

- `@csrf` を入れないと、CSRF のチェックで止まり、送ったときにエラーになります。
- 値は二重の波かっこで出します。HTML がエスケープされるので、名前に `<script>` を入れても動きません。

## 2. zip にする
`HelloExment` フォルダーの**中身**を zip にします（フォルダーごとでも動きます）。

~~~bash
cd HelloExment
# Mac・Linux
zip -r ../HelloExment.zip config.json Plugin.php resources
# Windows（10 以降。コマンド プロンプトか PowerShell で）
tar -a -c -f ..\HelloExment.zip config.json Plugin.php resources
~~~

> Windows PowerShell 5.1 の `Compress-Archive` は、フォルダーの区切りを `\` で書くことがあります。Linux のサーバーでは、フォルダーがうまくできません。`tar` か、エクスプローラーの「圧縮（zip 形式）フォルダーに送る」を使ってください。

## 3. アップロードする
1. 左のメニューの「プラグイン」を開きます（URL は `http(s)://(ExmentのURL)/plugin`）。
2. ［ファイルを選択］で `HelloExment.zip` を選び、［アップロード］を押します。
3. 下の一覧に「Hello Exment」が出れば、できあがりです。

エラーが出たときは、次を確かめてください。

| 画面のエラー | 見るところ |
| --- | --- |
| 必須の項目がない | config.json の `plugin_name`・`plugin_view_name`・`uuid` |
| namespace がちがう | Plugin.php の `namespace App\Plugins\HelloExment;` |
| config.json が読めない | JSON の書き方（最後の `,` など） |

## 4. 動かす
ブラウザーで `http(s)://(ExmentのURL)/plugins/hello_exment` を開きます。

- `hello_exment` は、`plugin_name` をスネークケースにしたものです。プラグインの編集画面の「URL」で変えられます。
- 「/admin」が付いているサイトでは、`/admin/plugins/hello_exment` です。
- メニューに出すときは、[メニュー](/ja/menu)で、種類「プラグイン」の項目を足します。
- システム管理者でないユーザーが使うには、[役割グループ](/ja/plugin#役割権限管理)で「利用・アクセス」をつけるか、プラグインの「すべてのユーザーが利用可能」を YES にします。

## 5. 直す
1. ファイルを直します（例：index.blade.php の文を変える）。
2. config.json の `version` を `1.0.1` にします。
3. もう一度 zip にして、同じ画面からアップロードします。

`plugin_name` と `uuid` が同じなら、新しいプラグインではなく**上書き**になります。有効・無効と、プラグイン独自の設定は残ります。config.json に書いた項目（対象のテーブルなど）は、config.json の値になります。  
`plugin_name` が同じで `uuid` がちがうと、エラーになります。

手元の環境で少しずつ直すときは、アップロードしたあとのフォルダー（`storage/app/plugins/HelloExment/`）を直接直しても動きます。くわしくは[作っているプラグインの置き場所](/ja/develop_environment#作っているプラグインの置き場所)をご覧ください。

## 次のページ
- [AI のコーディングツールで開発する](/ja/develop_ai)
- 種類ごとの作り方：[プラグイン作成方法](/ja/plugin_quickstart)
