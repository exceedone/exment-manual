# 開発者ガイド
Exment に機能を足したい開発者のためのページです。  
何が作れるか、どれを選ぶか、どこで動くか、安全のための決まりを、このページにまとめました。

はじめての方は、次の順に読んでください。

1. このページ（全体の地図）
2. [おすすめの開発環境](/ja/develop_environment)
3. [はじめてのプラグイン（10 分）](/ja/plugin_first)
4. [AI のコーディングツールで開発する](/ja/develop_ai)
5. 種類ごとの作り方（[プラグイン作成方法](/ja/plugin_quickstart)）と[プラグインリファレンス](/ja/plugin_reference)

## プラグインは Exment のどこに入るか
プラグインは、Exment 本体（Laravel のアプリ）の中で動く PHP のプログラムです。  
ログイン・権限・CSRF のチェック・操作ログは本体が行います。プラグインはその内側で動きます。

<svg class="flow" viewBox="0 0 760 400" role="img" aria-label="プラグインが Exment のどこに入るかの図">
<title>ブラウザーや API から Exment 本体に入り、本体の中でプラグインが動き、データベース・ファイル・外部のサービスを使う</title>
<defs><marker id="dg1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="150" width="150" height="70" rx="8"/><text x="85" y="176">ブラウザー</text><text class="sub" x="85" y="198">利用者・管理者</text>
<rect class="box" x="10" y="250" width="150" height="70" rx="8"/><text x="85" y="276">API・MCP</text><text class="sub" x="85" y="298">ほかのシステム・AI</text>
<rect class="box group" x="200" y="10" width="340" height="380" rx="10"/><text x="370" y="32">Exment 本体（Laravel）</text>
<rect class="box main" x="220" y="50" width="300" height="44" rx="8"/><text x="370" y="72">ログイン・権限・CSRF・操作ログ</text>
<path class="line" marker-end="url(#dg1)" d="M370 94V106"/>
<rect class="box" x="220" y="108" width="300" height="46" rx="8"/><text x="370" y="124">画面を足す</text><text class="sub" x="370" y="143">ページ・ダッシュボード・ビュー・CRUD</text>
<rect class="box" x="220" y="164" width="300" height="46" rx="8"/><text x="370" y="180">操作に合わせて動く</text><text class="sub" x="370" y="199">イベント・ボタン・バリデーション</text>
<rect class="box" x="220" y="220" width="300" height="46" rx="8"/><text x="370" y="236">取り込む・書き出す</text><text class="sub" x="370" y="255">インポート・エクスポート・ドキュメント</text>
<rect class="box" x="220" y="276" width="300" height="46" rx="8"/><text x="370" y="292">裏で動く</text><text class="sub" x="370" y="311">バッチ・API</text>
<rect class="box" x="220" y="332" width="300" height="46" rx="8"/><text x="370" y="348">見た目を変える</text><text class="sub" x="370" y="367">スクリプト・スタイル</text>
<rect class="box" x="590" y="120" width="160" height="70" rx="8"/><text x="670" y="146">データベース</text><text class="sub" x="670" y="168">テーブル・データ</text>
<rect class="box" x="590" y="210" width="160" height="70" rx="8"/><text x="670" y="236">ファイル</text><text class="sub" x="670" y="258">添付・プラグイン</text>
<rect class="box" x="590" y="300" width="160" height="70" rx="8"/><text x="670" y="326">外部のサービス</text><text class="sub" x="670" y="348">API・メールなど</text>
<path class="line" marker-end="url(#dg1)" d="M160 185H218"/>
<path class="line" marker-end="url(#dg1)" d="M160 285H218"/>
<path class="line" marker-end="url(#dg1)" d="M540 155H588"/>
<path class="line" marker-end="url(#dg1)" d="M540 245H588"/>
<path class="line" marker-end="url(#dg1)" d="M540 335H588"/>
</svg>

## 作れるもの（プラグインの種類）
config.json の `plugin_type` に書く値です。値は Exment の `PluginType` の一覧と同じです。

| 種類 | `plugin_type` | できること | 作り方 |
| --- | --- | --- | --- |
| ページ | `page` | Exment に新しい画面を足す | [ページ](/ja/plugin_quickstart_page) |
| ダッシュボード | `dashboard` | ダッシュボードに独自の項目を足す | [ダッシュボード](/ja/plugin_quickstart_dashboard) |
| ビュー | `view` | データ一覧に独自の見せ方を足す | [ビュー](/ja/plugin_quickstart_view) |
| CRUD ページ | `crud` | 外部のデータを、Exment に入れずに一覧・登録・更新・削除する | [CRUDページ](/ja/plugin_quickstart_crud) |
| ボタン | `button` | 一覧・カレンダー・詳細・新規・編集の画面にボタンを足す | [ボタン](/ja/plugin_quickstart_button) |
| イベント | `event` | 保存の前後・削除のあと・ワークフロー・通知・画面の読み込みのときに動く | [イベント](/ja/plugin_quickstart_event) |
| バリデーション | `validator` | 保存の前に、入力の値を独自にチェックする | [バリデーション](/ja/plugin_quickstart_validate) |
| バッチ | `batch` | 決まった時間やコマンドで動く | [バッチ](/ja/plugin_quickstart_batch) |
| API | `api` | 独自の API を足す | [API](/ja/plugin_quickstart_api) |
| インポート | `import` | 独自の形式のファイルを取り込む | [インポート](/ja/plugin_quickstart_import) |
| エクスポート | `export` | 独自の形式でデータ一覧を書き出す | [エクスポート](/ja/plugin_quickstart_export) |
| ドキュメント | `document` | Excel のテンプレートから見積書などを作る | [ドキュメント](/ja/plugin_quickstart_document) |
| スクリプト | `script` | 画面に JavaScript を足す | [スクリプト](/ja/plugin_quickstart_script) |
| スタイル | `style` | 画面に CSS を足す | [スタイル](/ja/plugin_quickstart_style) |
| トリガー | `trigger` | 古い種類です。新しく作るときは、ボタンかイベントを使ってください | [トリガー](/ja/plugin_quickstart_trigger) |

- 1 つのプラグインで、いくつかの種類をまとめられます（例：`"plugin_type": "page,dashboard"`）。くわしくは[複数のプラグイン種類を1つのプラグインで対応する](/ja/plugin_quickstart#複数のプラグイン種類を1つのプラグインで対応する)をご覧ください。
- PDF の帳票は、[Docurain](/ja/plugin_quickstart_docurain) を使う方法もあります。

## どれを選ぶか
| やりたいこと | 選ぶ種類 |
| --- | --- |
| 専用の画面を作りたい | ページ |
| トップの画面に小さく出したい | ダッシュボード |
| データ一覧をカンバンや地図のように見せたい | ビュー |
| 保存したときに、ほかの列やテーブルを自動で変えたい | イベント（`saving`・`saved`） |
| 人がボタンを押したときだけ処理したい | ボタン |
| 項目どうしの関係をチェックしたい | バリデーション |
| 毎晩まとめて処理したい | バッチ |
| ほかのシステムから呼べる入口がほしい | API（標準の [API](/ja/api) で足りないとき） |
| 外部のデータベースのデータを、Exment の画面で直したい | CRUD ページ |
| 画面の見た目だけ少し変えたい | スタイル・スクリプト |

> プラグインを作る前に、標準の機能でできないかを確かめてください。[データ更新設定](/ja/operation)・[通知](/ja/notify)・[ワークフロー](/ja/workflow_setting)・[計算式の列](/ja/column)などで、足りることがよくあります。

## プラグインが動く場所
- **サーバーの上**で動きます。プラグインの PHP は、Exment と同じ権限で、同じデータベースにつながります。
- アップロードした zip は、サーバーの `storage/app/plugins/(プラグイン名)/` に入ります（ファイルの置き場所をクラウドにしている場合は、そちらにも入ります）。
- 画面・API・バッチは、Exment のログインと権限のチェックを通ったあとに呼ばれます。
- 使える PHP と Laravel の版は、Exment と同じです（Exment 7.x：PHP 8.2 以上、Laravel 12）。

## 安全のための決まり
プラグインは、サーバーの上で何でもできるプログラムです。次のことを守ってください。

- **権限を確かめる**：データは `CustomTable::getEloquent('テーブル名')->getValueQuery()` で読むと、ログインしているユーザーが見られるものだけになります。テーブルの権限は `hasPermission()` で確かめられます。DB を直接 SQL で読むと、権限のチェックが効きません。
- **プラグインを使える人を決める**：ページ・API などは、[役割グループ](/ja/plugin#役割権限管理)で使える人を選べます。「すべてのユーザーが利用可能」は、必要なときだけ YES にしてください。
- **CSRF**：ページの POST・PUT・DELETE には CSRF のチェックが効きます。フォームには `@csrf` を入れてください。このチェックは外せません。
- **エスケープ**：画面に出す値は、下の 1 行めのように Blade の二重の波かっこで出してください（自動でエスケープされます）。2 行めの書き方は、エスケープしません。自分で作った安全な HTML だけに使ってください。
  ```blade
  <p>{{ $name }}</p>
  <div>{!! $safe_html !!}</div>
  ```
- **秘密をコードに書かない**：API のキーやパスワードは、プラグインの設定画面（`setCustomOptionForm`）に入れてもらい、`$this->plugin->getCustomOption('キー')` で読んでください。zip や Git に入れないでください。
- **アップロードできる人**：プラグインのアップロードと[コードの編集](/ja/plugin#プラグイン管理)は、サーバーで PHP を動かすことと同じです。いくつもの会社で 1 つの Exment を使うときは、`.env` に `EXMENT_PLUGIN_UPLOAD_ENABLED=false` を書くと、画面からのアップロードと編集を止められます。
- **本番の前に手元で試す**：はじめは手元の Exment で動かしてください（[おすすめの開発環境](/ja/develop_environment)）。

## Exment 本体を直したいとき
プラグインではなく、Exment 本体に手を入れたいときは、GitHub の [exceedone/exment](https://github.com/exceedone/exment) をご覧ください。

- 開発環境の作り方：[docs/development.md](https://github.com/exceedone/exment/blob/master/docs/development.md)
- プルリクエストの送り方：[CONTRIBUTING.md](https://github.com/exceedone/exment/blob/master/CONTRIBUTING.md)

## 次のページ
[おすすめの開発環境](/ja/develop_environment)
