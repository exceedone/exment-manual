# はじめてのプラグイン（10 分）
小さなページのプラグインを作成し、アップロード・動作確認・修正までを一通り行います。  
事前に、ローカル環境に Exment を用意してください（[おすすめの開発環境](/ja/develop_environment)）。システム管理者でログインできる必要があります。

## 流れ
<svg class="flow" viewBox="0 0 760 150" role="img" aria-label="はじめてのプラグインの流れ">
<title>作成、zip 化、アップロード、動作確認、修正。修正したら zip 化から繰り返す</title>
<defs><marker id="pf1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="24" width="124" height="72" rx="8"/><text x="72" y="48">1. 作成</text><text class="sub" x="72" y="72">3 つのファイル</text>
<rect class="box" x="162" y="24" width="124" height="72" rx="8"/><text x="224" y="48">2. zip 化</text><text class="sub" x="224" y="72">HelloExment.zip</text>
<rect class="box" x="314" y="24" width="124" height="72" rx="8"/><text x="376" y="48">3. アップロード</text><text class="sub" x="376" y="72">プラグインの画面</text>
<rect class="box main" x="466" y="24" width="124" height="72" rx="8"/><text x="528" y="48">4. 動作確認</text><text class="sub" x="528" y="72">/plugins/hello_exment</text>
<rect class="box" x="618" y="24" width="124" height="72" rx="8"/><text x="680" y="48">5. 修正</text><text class="sub" x="680" y="72">版を上げる</text>
<path class="line" marker-end="url(#pf1)" d="M134 60H160"/>
<path class="line" marker-end="url(#pf1)" d="M286 60H312"/>
<path class="line" marker-end="url(#pf1)" d="M438 60H464"/>
<path class="line" marker-end="url(#pf1)" d="M590 60H616"/>
<path class="line" marker-end="url(#pf1)" d="M680 96V126H224V98"/>
<text class="sub" x="452" y="140">修正後、もう一度 zip にしてアップロード</text>
</svg>

作成するのは、次のページです。

- ログイン中のユーザーの名前と、そのユーザーが閲覧できる「お知らせ」の件数を表示します。
- 名前を入力して送信すると、あいさつを返します（フォームの送信・CSRF・エスケープのサンプルです）。

## 1. ファイルを作る
`HelloExment` というフォルダーを作成し、次の 3 つのファイルを配置します。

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

- **必須の項目**は、`plugin_name`・`plugin_view_name`・`uuid` です。記述がないと、アップロード時にエラーになります。
- `plugin_name`：英字・数字・`_` で記述します。`-` や空白は使用できません。PHP の namespace に使用します。
- `uuid`：プラグインを識別するための ID です。独自のプラグインには、新しく生成した ID を指定してください。  
  生成方法の例：Mac・Linux では `uuidgen`、Windows の PowerShell では `[guid]::NewGuid()`。
- `plugin_type`：`page` はページのプラグインです。
- `route`：URL と、呼び出す関数の組み合わせです。`uri` が空の GET は、ページを開いたときに呼び出されます（記述しない場合は、`index` が呼び出されます）。

そのほかの項目は、[プラグインリファレンス](/ja/plugin_reference#config-json-の項目)をご覧ください。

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

- **namespace** は `App\Plugins\(plugin_name をパスカルケースにしたもの)` です。異なる場合は、アップロード時にエラーになります。サブフォルダー内の PHP ファイルは、namespace にフォルダー名も追加します（例：`App\Plugins\HelloExment\Services`）。
- クラス名は `Plugin` とし、`PluginPageBase` を継承します（種類ごとのクラスは[プラグインリファレンス](/ja/plugin_reference)をご覧ください）。
- `$this->pluginView('index', ...)` は、`resources/views/index.blade.php` を使用します。
- `getValueQuery()` で取得すると、権限がなく閲覧できないデータは件数に含まれません。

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

- `@csrf` を記述しないと、CSRF のチェックで拒否され、送信時にエラーになります。
- 値は二重の波かっこで出力します。HTML がエスケープされるため、名前に `<script>` を入力しても実行されません。

## 2. zip にする
`HelloExment` フォルダーの**中身**を zip にします（フォルダーごと zip にしても動作します）。

~~~bash
cd HelloExment
# Mac・Linux
zip -r ../HelloExment.zip config.json Plugin.php resources
# Windows（10 以降。コマンド プロンプトか PowerShell で）
tar -a -c -f ..\HelloExment.zip config.json Plugin.php resources
~~~

> Windows PowerShell 5.1 の `Compress-Archive` は、フォルダーの区切りを `\` で記録することがあります。その場合、Linux のサーバーではフォルダーが正しく展開されません。`tar` か、エクスプローラーの「圧縮（zip 形式）フォルダーに送る」を使用してください。

## 3. アップロードする
1. 左メニューの「プラグイン」を開きます（URL は `http(s)://(ExmentのURL)/plugin`）。
2. ［ファイルを選択］で `HelloExment.zip` を選択し、［アップロード］をクリックします。
3. 下の一覧に「Hello Exment」が表示されれば完了です。

エラーが表示された場合は、次の点を確認してください。

| 画面のエラー | 確認する箇所 |
| --- | --- |
| 必須の項目がない | config.json の `plugin_name`・`plugin_view_name`・`uuid` |
| namespace がちがう | Plugin.php の `namespace App\Plugins\HelloExment;` |
| config.json が読めない | JSON の書式（末尾の `,` など） |

## 4. 動かす
ブラウザーで `http(s)://(ExmentのURL)/plugins/hello_exment` を開きます。

- `hello_exment` は、`plugin_name` をスネークケースにしたものです。プラグインの編集画面の「URI」で変更できます。
- 「/admin」が付いているサイトでは、`/admin/plugins/hello_exment` です。
- メニューに表示する場合は、[メニュー](/ja/menu)で、種類が「プラグイン」の項目を追加します。
- システム管理者以外のユーザーが使用するには、[役割グループ](/ja/plugin#役割権限管理)で「利用・アクセス」の権限を付与するか、プラグインの「すべてのユーザーが利用可能」を YES にします。

## 5. 直す
1. ファイルを修正します（例：index.blade.php の文言を変更する）。
2. config.json の `version` を `1.0.1` にします。
3. もう一度 zip にして、同じ画面からアップロードします。

`plugin_name` と `uuid` が同じ場合は、新しいプラグインではなく**上書き**になります。有効・無効の設定と、プラグイン独自の設定は引き継がれます。config.json に記述した項目（対象テーブルなど）は、config.json の値で更新されます。  
`plugin_name` が同じで `uuid` が異なる場合は、エラーになります。

ローカル環境で少しずつ修正する場合は、アップロード後のフォルダー（`storage/app/plugins/HelloExment/`）を直接編集しても動作します。詳しくは[作っているプラグインの置き場所](/ja/develop_environment?id=作っているプラグインの置き場所)をご覧ください。

## 次のページ
- [AI のコーディングツールで開発する](/ja/develop_ai)
- 種類ごとの作り方：[プラグイン作成方法](/ja/plugin_quickstart)
