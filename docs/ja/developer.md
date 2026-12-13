# 開発者ガイド
Exment に機能を追加したい開発者向けのページです。  
作成できるプラグインの種類、選び方、動作する場所、セキュリティ上のルールをまとめています。

初めての方は、次の順にお読みください。

1. このページ（全体像）
2. [おすすめの開発環境](/ja/develop_environment)
3. [はじめてのプラグイン（10 分）](/ja/plugin_first)
4. [AI のコーディングツールで開発する](/ja/develop_ai)
5. 種類ごとの作成方法（[プラグイン作成方法](/ja/plugin_quickstart)）と[プラグインリファレンス](/ja/plugin_reference)

## プラグインは Exment のどこに入るか
プラグインは、Exment 本体（Laravel アプリケーション）の中で動作する PHP プログラムです。  
ログイン、権限、CSRF のチェック、操作ログは本体が処理します。プラグインはその内側で動作します。

<svg class="flow" viewBox="0 0 760 400" role="img" aria-label="Exment の中でのプラグインの位置づけ">
<title>ブラウザーや API から Exment 本体にアクセスし、本体の中でプラグインが動作して、データベース・ファイル・外部サービスを利用する</title>
<defs><marker id="dg1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="150" width="150" height="70" rx="8"/><text x="85" y="176">ブラウザー</text><text class="sub" x="85" y="198">ユーザー・管理者</text>
<rect class="box" x="10" y="250" width="150" height="70" rx="8"/><text x="85" y="276">API・MCP</text><text class="sub" x="85" y="298">他システム・AI</text>
<rect class="box group" x="200" y="10" width="340" height="380" rx="10"/><text x="370" y="32">Exment 本体（Laravel）</text>
<rect class="box main" x="220" y="50" width="300" height="44" rx="8"/><text x="370" y="72">ログイン・権限・CSRF・操作ログ</text>
<path class="line" marker-end="url(#dg1)" d="M370 94V106"/>
<rect class="box" x="220" y="108" width="300" height="46" rx="8"/><text x="370" y="124">画面の追加</text><text class="sub" x="370" y="143">ページ・ダッシュボード・ビュー・CRUD</text>
<rect class="box" x="220" y="164" width="300" height="46" rx="8"/><text x="370" y="180">操作に応じた処理</text><text class="sub" x="370" y="199">イベント・ボタン・バリデーション</text>
<rect class="box" x="220" y="220" width="300" height="46" rx="8"/><text x="370" y="236">データの入出力</text><text class="sub" x="370" y="255">インポート・エクスポート・ドキュメント</text>
<rect class="box" x="220" y="276" width="300" height="46" rx="8"/><text x="370" y="292">バックグラウンド処理</text><text class="sub" x="370" y="311">バッチ・API</text>
<rect class="box" x="220" y="332" width="300" height="46" rx="8"/><text x="370" y="348">画面の見た目の変更</text><text class="sub" x="370" y="367">スクリプト・スタイル</text>
<rect class="box" x="590" y="120" width="160" height="70" rx="8"/><text x="670" y="146">データベース</text><text class="sub" x="670" y="168">テーブル・データ</text>
<rect class="box" x="590" y="210" width="160" height="70" rx="8"/><text x="670" y="236">ファイル</text><text class="sub" x="670" y="258">添付・プラグイン</text>
<rect class="box" x="590" y="300" width="160" height="70" rx="8"/><text x="670" y="326">外部サービス</text><text class="sub" x="670" y="348">API・メールなど</text>
<path class="line" marker-end="url(#dg1)" d="M160 185H218"/>
<path class="line" marker-end="url(#dg1)" d="M160 285H218"/>
<path class="line" marker-end="url(#dg1)" d="M540 155H588"/>
<path class="line" marker-end="url(#dg1)" d="M540 245H588"/>
<path class="line" marker-end="url(#dg1)" d="M540 335H588"/>
</svg>

## 作れるもの（プラグインの種類）
config.json の `plugin_type` に指定する値です。値は Exment の `PluginType` の定義と同じです。

| 種類 | `plugin_type` | できること | 作成方法 |
| --- | --- | --- | --- |
| ページ | `page` | Exment に新しい画面を追加する | [ページ](/ja/plugin_quickstart_page) |
| ダッシュボード | `dashboard` | ダッシュボードに独自のアイテムを追加する | [ダッシュボード](/ja/plugin_quickstart_dashboard) |
| ビュー | `view` | データ一覧に独自の表示形式を追加する | [ビュー](/ja/plugin_quickstart_view) |
| CRUD ページ | `crud` | 外部のデータを、Exment に取り込まずに一覧表示・登録・更新・削除する | [CRUDページ](/ja/plugin_quickstart_crud) |
| ボタン | `button` | 一覧・カレンダー・詳細・新規作成・編集の画面にボタンを追加する | [ボタン](/ja/plugin_quickstart_button) |
| イベント | `event` | 保存の前後、削除後、ワークフロー実行時、通知時、画面の読み込み時に処理を実行する | [イベント](/ja/plugin_quickstart_event) |
| バリデーション | `validator` | 保存前に、入力値を独自にチェックする | [バリデーション](/ja/plugin_quickstart_validate) |
| バッチ | `batch` | 指定した時刻やコマンドで処理を実行する | [バッチ](/ja/plugin_quickstart_batch) |
| API | `api` | 独自の API を追加する | [API](/ja/plugin_quickstart_api) |
| インポート | `import` | 独自形式のファイルを取り込む | [インポート](/ja/plugin_quickstart_import) |
| エクスポート | `export` | データ一覧を独自形式で出力する | [エクスポート](/ja/plugin_quickstart_export) |
| ドキュメント | `document` | Excel のテンプレートから見積書などを作成する | [ドキュメント](/ja/plugin_quickstart_document) |
| スクリプト | `script` | 画面に JavaScript を追加する | [スクリプト](/ja/plugin_quickstart_script) |
| スタイル | `style` | 画面に CSS を追加する | [スタイル](/ja/plugin_quickstart_style) |
| トリガー | `trigger` | 旧形式です。新しく作成する場合は、ボタンまたはイベントを使用してください | [トリガー](/ja/plugin_quickstart_trigger) |

- 1 つのプラグインで、複数の種類に対応できます（例：`"plugin_type": "page,dashboard"`）。詳しくは[複数のプラグイン種類を1つのプラグインで対応する](/ja/plugin_quickstart?id=複数のプラグイン種類を1つのプラグインで対応する)をご覧ください。
- PDF の帳票は、[Docurain](/ja/plugin_quickstart_docurain) を使用して作成する方法もあります。

## どれを選ぶか
| やりたいこと | 選ぶ種類 |
| --- | --- |
| 専用の画面を作成したい | ページ |
| トップ画面に小さく表示したい | ダッシュボード |
| データ一覧をカンバンや地図の形式で表示したい | ビュー |
| 保存時に、他の列やテーブルを自動で更新したい | イベント（`saving`・`saved`） |
| ユーザーがボタンをクリックしたときだけ処理したい | ボタン |
| 項目間の整合性をチェックしたい | バリデーション |
| 毎晩まとめて処理したい | バッチ |
| 他のシステムから呼び出せるエンドポイントが必要 | API（標準の [API](/ja/api) では足りない場合） |
| 外部データベースのデータを、Exment の画面で編集したい | CRUD ページ |
| 画面の見た目だけを少し変更したい | スタイル・スクリプト |

> プラグインを作成する前に、標準機能で実現できないかを確認してください。[データ更新設定](/ja/operation)・[通知](/ja/notify)・[ワークフロー](/ja/workflow_setting)・[計算式の列](/ja/column)などで対応できる場合がよくあります。

## プラグインが動く場所
- **サーバー上**で動作します。プラグインの PHP は、Exment と同じ権限で、同じデータベースに接続します。
- アップロードした zip は、サーバーの `storage/app/plugins/(プラグイン名)/` に配置されます（ファイルの保存先をクラウドにしている場合は、そちらにも保存されます）。
- 画面・API・バッチは、Exment のログインと権限のチェックを通過した後に呼び出されます。
- 利用できる PHP と Laravel のバージョンは、Exment と同じです（Exment 7.x：PHP 8.2 以上、Laravel 12）。

## 安全のための決まり
プラグインは、サーバー上で任意の処理を実行できるプログラムです。次の点を守ってください。

- **権限を確認する**：データを `CustomTable::getEloquent('テーブル名')->getValueQuery()` で取得すると、ログインユーザーが閲覧できるデータだけが対象になります。テーブルの権限は `hasPermission()` で確認できます。SQL で DB を直接参照すると、権限のチェックが効きません。
- **プラグインを利用できるユーザーを限定する**：ページ・API などは、[役割グループ](/ja/plugin#役割権限管理)で利用できるユーザーを指定できます。「すべてのユーザーが利用可能」は、必要な場合だけ YES にしてください。
- **CSRF**：ページの POST・PUT・DELETE には CSRF のチェックが適用されます。フォームには `@csrf` を記述してください。このチェックは無効にできません。
- **エスケープ**：画面に表示する値は、下の 1 行目のように Blade の二重波かっこで出力してください（自動でエスケープされます）。2 行目の書き方ではエスケープされません。自分で生成した安全な HTML にだけ使用してください。
  ```blade
  <p>{{ $name }}</p>
  <div>{!! $safe_html !!}</div>
  ```
- **秘密情報をコードに書かない**：API キーやパスワードは、プラグインの設定画面（`setCustomOptionForm`）で入力してもらい、`$this->plugin->getCustomOption('キー')` で取得してください。zip や Git には含めないでください。
- **アップロードできるユーザー**：プラグインのアップロードと[コードの編集](/ja/plugin?id=プラグイン管理)は、サーバー上で PHP を実行することと同じです。複数の会社で 1 つの Exment を共用する場合は、`.env` に `EXMENT_PLUGIN_UPLOAD_ENABLED=false` を記述すると、画面からのアップロードと編集を無効にできます。
- **本番環境の前にローカルで試す**：まずはローカル環境の Exment で動作を確認してください（[おすすめの開発環境](/ja/develop_environment)）。

## Exment 本体を直したいとき
プラグインではなく Exment 本体を修正したい場合は、GitHub の [exceedone/exment](https://github.com/exceedone/exment) をご覧ください。

- 開発環境の構築方法：[docs/development.md](https://github.com/exceedone/exment/blob/master/docs/development.md)
- プルリクエストの送り方：[CONTRIBUTING.md](https://github.com/exceedone/exment/blob/master/CONTRIBUTING.md)

## 次のページ
[おすすめの開発環境](/ja/develop_environment)
