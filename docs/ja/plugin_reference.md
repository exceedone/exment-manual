# プラグインリファレンス
プラグインを開発する方のためのページです。  
プラグインの種類ごとに、継承するクラスと、そのクラスで使える関数・プロパティをまとめています。  
はじめての方は、[開発者ガイド](/ja/developer)と[はじめてのプラグイン](/ja/plugin_first)を先にご覧ください。

- カスタムテーブル・カスタム列・カスタムデータの関数は、[関数リファレンス](/ja/func_reference)をご覧ください。
- プラグイン(CRUDページ)のくわしい説明は、[プラグインリファレンス(CRUDページ)](/ja/plugin_reference_crud)をご覧ください。
- 管理画面ライブラリのクラスは、Exment v7.0.0以降の名前空間(「ExmentAdminCore\Admin」)で書いています。v6.x以前をお使いの場合は、「Encore\Admin」に読み替えてください。くわしくは[更新手順 v7.0.0](/ja/update/v7_0_0)をご覧ください。



## config.json の項目
プラグインの zip に入れる `config.json` の項目です。アップロードのとき、Exment がこの内容を読みます。

| 項目 | 必須 | 使う種類 | 説明 |
| ---- | ---- | ---- | ---- |
| plugin_name | ○ | すべて | プラグインの名前。英字・数字・`_` で書きます（`-` や空白は使えません）。namespace は `App\Plugins\(この名前のパスカルケース)` になります |
| plugin_view_name | ○ | すべて | 画面に出す名前 |
| uuid | ○ | すべて | プラグインを見分ける ID（36 文字）。`plugin_name` と `uuid` が同じなら、アップロードは上書きになります |
| plugin_type | | すべて | 種類。`page`・`dashboard`・`view`・`crud`・`button`・`event`・`validator`・`batch`・`api`・`import`・`export`・`document`・`script`・`style`・`trigger` のどれか。カンマ区切りでいくつも書けます |
| description・author・version | | すべて | 説明・作った人・版。一覧に出ます |
| route | | page・dashboard・api・view | URL と関数の組み合わせの一覧。`uri`・`method`（`get`・`post`・`put`・`patch`・`delete`。配列でいくつも書けます）・`function` を書きます。`uri` が空の GET を書かないときは、自動で足されます（呼ぶ関数は page・api は `index`、dashboard は `body`、view は `grid`）。1 つの URL ごとに、`middleware`（登録済みのミドルウェアの別名）と `middleware_except`（下の行と同じ値）も書けます |
| middleware_except | | page・dashboard・api・view・crud | 外すミドルウェア。`admin.morph`・`admin.bootstrap`・`admin.bootstrap2`・`admin.pjax` だけを書けます（ほかの値は無視されます）。JSON だけを返す URL を速くするときに使います。ログインや権限、ログのミドルウェアは外せません |
| uri | | page・api・crud | URL のプラグインの部分。書かないときは、`plugin_name` のスネークケース。あとから画面で変えられます |
| target_tables | | button・event・validator・import・export・document・view・trigger | 対象のテーブル名（カンマ区切り） |
| event_triggers | | button・event・trigger | 動くとき。ボタン：`grid_menubutton`・`calendar_menubutton`・`form_menubutton_show`・`form_menubutton_create`・`form_menubutton_edit`。イベント：`loading`・`loaded`・`saving`・`saved`・`deleted`・`workflow_action_executing`・`workflow_action_executed`・`notify_executing`・`notify_executed` |
| label・icon・button_class | | button・document・export など | ボタンの文字・アイコン・クラス |
| export_types | | export | 出力できる範囲。`all`（すべてのデータ）・`current_page`（表示中のページ）。書かないときは両方です |
| export_description | | export | エクスポートの画面の説明 |
| batch_hour・batch_cron | | batch | 毎日動く時刻（0〜23）か、cron の書き方 |
| command_only | | batch | `true` のときは、決まった時間には動かさず、コマンドだけで動かします |
| cdns | | script・style | CDN から読むファイルの URL（配列） |
| all_user_enabled | | page・api・button など | `true` のときは、すべてのユーザーが使えます |
| requirement | | すべて | 必要なライブラリのチェック。[くわしく](/ja/plugin_quickstart?id=インストール時に必須ライブラリチェックを行う) |
| templates | | すべて | `true` のときは、`templates` フォルダーのテンプレートも入れます。[くわしく](/ja/plugin_quickstart?id=インストール時にテンプレートをインストールする) |
| storage_column_ready | | すべて | 8.0 から。`true` のときは、このプラグインが作る新しいテーブルが、サイトの「新しいテーブルの保存方式」（物理列）に従います。書かないときは JSON です。[くわしく](#storage-column-ready-と-storage-mode) |
| storage_mode | | すべて | 8.0 から。`json` のときは、このプラグインが作るテーブルを、いつも JSON にします（`storage_column_ready` より強い） |
| storage_physical_only_ready | | すべて | 8.0 から。`true` のときは、このプラグインが値の JSON を直接読み書きしないことを宣言します。このプラグインが作る新しいテーブルを物理列だけ（JSON の写しなし）で作り、このプラグインが使うテーブルの写しを片づけられます。書かないときは対応していないものとします。 |

- target_tables・event_triggers・label・icon・batch_hour などは、アップロードのあとの初めの値です。画面で変えられます。
- 新しく入れたプラグインは、有効の状態で始まります。ただし、種類がバッチだけのプラグインは、無効の状態で始まります。
- 上書きのアップロードでは、有効・無効と、プラグイン独自の設定（`setCustomOptionForm`）は変わりません。config.json に書いた項目は、config.json の値に戻ります。`templates` のテンプレートも、管理者が変えたテーブル・ビュー・フォームなどを残して入れます。
- PHP のファイルは、どれも namespace を `App\Plugins\(名前)`（サブフォルダーでは、そのあとにフォルダー名）にします。`resources`・`database`・`templates` のフォルダー、Blade のファイル、ionCube で暗号化したファイルは、チェックしません。
- `resources/views` の Blade は `exment_(plugin_name のスネークケース)::` で、`resources/lang` の言語ファイルも同じ名前で読めます。ページ・ダッシュボード・ボタン・ビュー・CRUDページのクラスでは、`$this->pluginView('Blade の名前', $data)` と書くと、この名前を付けずに Blade を読めます。
- 種類を 1 つだけ書いたときは、クラスのファイルを `Plugin.php` にします。カンマ区切りでいくつも書いたときは、種類ごとに `PluginPage.php`・`PluginBatch.php` のように分けます（独自の設定は `PluginSetting.php`。[PluginSettingBase](#pluginsettingbase) をご覧ください）。
- `database/migrations` に Laravel のマイグレーションを入れると、アップロードのときに動きます。ふつうは[カスタムテーブル](/ja/table)（テンプレート）で足ります。

### storage_column_ready と storage_mode
Exment 8.0 では、テーブルの値を物理列（列ごとの型を持つデータベースの列）にも持てます。プラグインがデータベースに直接書くと、物理列の値がずれるおそれがあるため、プラグインが作るテーブルは、プラグインが対応を宣言したときだけ物理列になります。

- 対象は、このプラグインが作る**新しいテーブル**だけです（`templates` のテンプレート、セットアップやアップグレードのコードで取り込むテンプレート）。
- すでにある JSON のテーブルは変わりません。物理列にするときは、管理者が「テーブル保存方式の変換」の画面で変換します。
- `"storage_mode": "json"` のときは、`storage_column_ready` があっても JSON にします。

`"storage_column_ready": true` を書く前に、次をすべて確かめてください。

1. カスタムデータのテーブル（`exm__` で始まるテーブル）に、直接書いていないこと。`DB::table(...)->insert / update`・生の SQL・`value` への `JSON_SET` などを使わないでください。
2. 保存は、すべて Exment のモデル（`CustomValue` の `save()`）か、Exment のまとめての書き込み（`ValueBulkWriter`）を通していること。
3. 移行や取り込みで、どうしても行を直接入れるときは、Exment の変換（`Exceedone\Exment\Services\Storage\Projection`）で物理列の値も一緒に書いていること（ExmentPM のデータ移行がこの書き方です）。
4. 物理列のテーブルで、セットアップ・保存・読み込み・一覧の並べ替えと絞り込みを試したこと。

宣言していないプラグインが作ったテーブルも、管理者は変換できます。そのときは、プラグインが直接書いていないことを作者に確かめてから変換してください。

#### storage_physical_only_ready

Exment 8.0.0 では、物理列のテーブルを「物理列だけ（JSON の写しなし）」で持てます（[機能の管理](/ja/feature)）。このテーブルでは、単一値の列の値が値の JSON（`value`）に入っていません。`value->列` の SQL などで JSON を直接読むと単一値の列が空に見え、JSON に単一値の列のキーを書いた行は保存を断られます。

- `"storage_physical_only_ready": true` と `"storage_column_ready": true` の両方を書いたときだけ、このプラグインが作る新しいテーブルは物理列だけになります。どちらかがなければ、写しありの物理列（または JSON）です。
- 有効なプラグインが使うテーブル（`target_tables` のテーブル、またはそのプラグインが作ったテーブル）は、そのプラグインが宣言していないと、管理者は写しを片づけられません（`php artisan exment:storage-clean` が断ります）。
- 書く前に、上の 1〜3 に加えて、値の JSON を直接読んでいないこと（`value->`・`json_extract`・`select('value')` だけの読み込みなど）を確かめ、物理列だけのテーブルで、セットアップ・保存・読み込み・一覧の並べ替えと絞り込みを試してください。

### キャッシュに入れる値（v8.0）
プラグインで `Cache::put`・`Cache::remember` を使うときは、配列と、文字・数などの値だけを入れてください（`->toArray()`・`->all()`、日時は文字かタイムスタンプ）。モデル・Collection・Carbon は、読んだあとに作りなおします。

v8.0 の zip か Laravel 13 のスケルトンで新しく入れたサイトと、v8.0 の zip で上げたサイトでは、`config/cache.php` に `'serializable_classes' => false` があります。このサイトでは、オブジェクトを入れると、作った 1 回目（`Cache::remember`）は動き、次にキャッシュから読むと `__PHP_Incomplete_Class` になります。composer で上げたサイトは、今までの `config/cache.php` のままなので、この設定は入りません。

~~~php
// 使えない書き方：モデルの Collection を入れる
$rows = Cache::remember('my_plugin.rows', 60, fn () => MyModel::all());

// 使える書き方：配列を入れる
$rows = Cache::remember('my_plugin.rows', 60, fn () => MyModel::all()->toArray());
~~~

## PluginBase / プラグイン共通クラス

##### プロパティ
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| plugin | Plugin | プラグインのEloquentインスタンス |
| pluginOptions | PluginOptionBase | プラグインの各種プロパティを格納するクラスインスタンス（PluginOptionBaseを継承する） |
| useCustomOption | bool | プラグイン独自の設定を使用するかどうか。初期値はfalse |

※ 従来はプラグインの種類ごとに抽象クラスにプロパティを直接定義していましたが、この方式ではユーザーが独自に定義したプロパティと名前の衝突を起こす可能性があります。  
そのため、v4.2.2以降で追加するプロパティは、pluginOptions内に定義することにしました。  「$this->pluginOptions->プロパティ名」でアクセス可能です。また、既存のプロパティについては互換性を維持するため、今までどおりに利用できます。

### 関数一覧

#### setCustomOptionForm
プラグイン独自の設定を定義します。詳細は[こちら](/ja/plugin_quickstart?id=プラグイン設定画面で独自の設定を行う)をご参照ください。  

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| &$form | \ExmentAdminCore\Admin\Form | 管理画面ライブラリ(exment-admin-core、v6.x以前はlaravel-admin)のフォームインスタンス |

##### 戻り値
なし

##### 使用例
[こちら](/ja/plugin_quickstart?id=プラグイン設定画面で独自の設定を行う)をご参照ください。

---



## PluginApiBase
プラグイン(API)の抽象クラスです。APIプラグインを開発する場合、こちらのクラスを継承してください。  
詳細は[こちら](/ja/plugin_quickstart_api)をご参照ください。

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Controllers\ApiTrait

##### プロパティ
なし

### 関数一覧

#### getRouteUri
独自のAPIのエンドポイントを取得します。

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $endpoint | string | 追加するエンドポイントURL。初期値はnull |


##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| string | 独自のAPIのエンドポイント |


---




## PluginBatchBase
プラグイン(バッチ)の抽象クラスです。バッチプラグインを開発する場合、こちらのクラスを継承してください。  
詳細は[こちら](/ja/plugin_quickstart_batch)をご参照ください。

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase

##### プロパティ

##### PluginOptionBatch（PluginOptionBaseを継承）
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| command_options | array | バッチに渡されたコマンドライン引数 |

### 関数一覧

#### execute
バッチを実行します。実行したい処理を、こちらの関数内に記載してください。

##### 引数
なし

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| bool,int,null | コマンドの終了コードになります。何も返さないときと true は 0（成功）、false は 1（失敗）、数値はその値です |

---




## PluginButtonBase
プラグイン(ボタン)の抽象クラスです。ボタンプラグインを開発する場合、こちらのクラスを継承してください。  
詳細は[こちら](/ja/plugin_quickstart_button)をご参照ください。

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Services\Plugin\PluginButtonTrait
- trait Exceedone\Exment\Services\Plugin\PluginPageTrait

##### プロパティ
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| custom_table | CustomTable | カスタムテーブルのインスタンス |
| custom_value | CustomValue | 詳細画面でボタンが押された場合に、そのページのカスタムデータのEloquentインスタンス |
| selected_custom_values | Collection | 一覧画面でボタンが押された場合に、選択されたカスタムデータのEloquentインスタンスのコレクション（選択がないときは空） |


### 関数一覧

#### execute
ボタンが押されたときの処理を実行します。実行したい処理を、こちらの関数内に記載してください。

##### 引数
なし

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| mixed | 何も返さないときは、「実行しました」と表示します。false はエラー、配列は画面への応答（`result`・`toastr`・`swaltext`・`redirect` など）、RedirectResponse はその URL への移動、Response はそのまま返します |

---

#### enableRender
ボタンを表示するかどうかを返します。データの状態によってボタンを出さないときに使います。

##### 引数
なし

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| bool | false のときは、ボタンを表示しません。初期値は true |

---

#### render
ボタンを独自に描画します。  
特殊な見た目にする場合や固有のスクリプトを埋め込む場合は、こちらの関数内に記載してください。

##### 引数
なし

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| string,Renderable | 独自に描画したボタン |


---



## PluginDashboardBase
プラグイン(ダッシュボード)の抽象クラスです。ダッシュボードプラグインを開発する場合、こちらのクラスを継承してください。  
詳細は[こちら](/ja/plugin_quickstart_dashboard)をご参照ください。

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Services\Plugin\PluginPageTrait

##### プロパティ
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| dashboard_box | DashboardBox | 配置したダッシュボードBoxのインスタンス |


### 関数一覧

#### header
ダッシュボードBOXのヘッダー部分のHTMLを返却します。  
ヘッダー部分にHTMLを出力したい場合、継承したプラグインファイルで、この関数内に、HTMLを返却する処理を追加してください。

##### 引数
なし

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| string | ヘッダー部分のHTML |

---


#### body
ダッシュボードBOXの本体部分のHTMLを返却します。  
本体部分にHTMLを出力したい場合、継承したプラグインファイルで、この関数内に、HTMLを返却する処理を追加してください。

##### 引数
なし

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| string | 本体部分のHTML |

---


#### footer
ダッシュボードBOXのフッター部分のHTMLを返却します。  
フッター部分にHTMLを出力したい場合、継承したプラグインファイルで、この関数内に、HTMLを返却する処理を追加してください。

##### 引数
なし

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| string | フッター部分のHTML |

---

#### getDashboardUri
個々のダッシュボードBOXのエンドポイントを取得します。  
ダッシュボードBOX内で値をGET、POST、PUTなどを行う場合、こちらの関数を使用して、URI部分を取得してください。

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $endpoint | string | 追加するエンドポイントURL。初期値はnull |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| string | ダッシュボードBOXまでのエンドポイント |


---



## PluginDocumentBase
プラグイン(ドキュメント)の抽象クラスです。ドキュメントプラグインを開発する場合、こちらのクラスを継承してください。  
詳細は[こちら](/ja/plugin_quickstart_document)をご参照ください。

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase

##### プロパティ
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| custom_table | CustomTable | カスタムテーブルのインスタンス |
| custom_value | CustomValue | カスタムデータのインスタンス |
| document_value | CustomValue | 出力したドキュメントデータのインスタンス（executed関数内のみ参照可能） |


### 関数一覧

#### (protected)executing
ドキュメント出力前に呼び出される関数です。  
実行前にカスタムデータに値を保存したい場合など、個別に処理が必要な場合は、こちらの関数を使用してください。

##### 引数
なし

##### 戻り値
なし

---

#### (protected)executed
ドキュメント出力後に呼び出される関数です。  
個別に処理が必要な場合は、こちらの関数を使用してください。

##### 引数
なし

##### 戻り値
なし

---

#### (protected)called
Excel のテンプレート（document.xlsx）を読み込んだ直後、データの値を書き込む前に呼び出される関数です。  
シートに独自の値を足すときに使います。

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $spreadsheet | \PhpOffice\PhpSpreadsheet\Spreadsheet | 出力中のブック |

##### 戻り値
なし

---

#### (protected)saving
データの値を書き込んだあと、ファイルを保存する直前に呼び出される関数です。  
書き込んだ結果に手を加えるときに使います。

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $spreadsheet | \PhpOffice\PhpSpreadsheet\Spreadsheet | 出力中のブック |

##### 戻り値
なし

---




## PluginEventBase
プラグイン(イベント)の抽象クラスです。イベントプラグインを開発する場合、こちらのクラスを継承してください。  
詳細は[こちら](/ja/plugin_quickstart_event)をご参照ください。

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Services\Plugin\PluginEventTrait

##### プロパティ
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| custom_table | CustomTable | カスタムテーブルのインスタンス |
| custom_value | CustomValue | カスタムデータのEloquentインスタンス（カスタムデータに関わらないイベントの時はnull） |
| isCreate | bool | 新規作成データかどうか |
| isDelete | bool | 削除済データかどうか |
| isForceDelete | bool | 完全に削除するデータかどうか（deleted のイベント） |
| workflow_action | WorkflowAction | 実行したワークフローのアクション（ワークフローのイベントのときだけ） |
| notify | Notify | 実行した通知（通知のイベントのときだけ） |

##### PluginOptionEvent（PluginOptionBaseを継承）
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| is_modal | bool | イベントが発生したページがモーダルフォームかどうか |
| event_type | PluginEventType | イベントの種類<br>（loading：読み込み時、loaded：読み込み後、saving：保存前、saved：保存後、deleted：削除後、workflow_action_executing：ワークフロー実行直前、workflow_action_executed：ワークフロー実行直後、notify_executing：通知実行直前、notify_executed：通知実行後） |
| page_type | PluginPageType | イベントが発生したページの種類<br>（list：一覧画面、create：新規作成画面、edit：編集画面、show：詳細画面） |


### 関数一覧

#### execute
イベント発生時に実行したい処理を、こちらの関数内に記載してください。

##### 引数
なし

##### 戻り値
なし

---



## PluginExportBase
プラグイン(エクスポート)の抽象クラスです。エクスポートプラグインを開発する場合、こちらのクラスを継承してください。  
詳細は[こちら](/ja/plugin_quickstart_export)をご参照ください。

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase

##### プロパティ
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| custom_table | CustomTable | カスタムテーブルのインスタンス |


### 関数一覧

#### defaultProvider
既定のエクスポートプロバイダーを設定する関数です。  

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| default_provider | ProviderBase | エクスポートプロバイダーのインスタンス |


##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| PluginExportBase | 本クラスのインスタンス |

---

#### viewProvider
ビュープロバイダーを設定する関数です。  

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| view_provider | ProviderBase | エクスポート用のビュープロバイダーのインスタンス |


##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| PluginExportBase | 本クラスのインスタンス |

---


#### execute
エクスポート処理として呼び出される関数です。  
こちらの関数に、エクスポート処理を実装してください。抽象関数のため、必ず定義します。

##### 引数
なし

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| string,mixed | 作ったファイルの一時パス（`getTmpFullPath()` で取得したパスなど）。このファイルがダウンロードされ、そのあと自動で削除されます |

---


#### getFileName
エクスポート処理の結果としてダウンロードされるファイルの名前を設定する関数です。  
抽象関数のため、必ず定義します。戻り値の型 `: string` も書いてください（`public function getFileName(): string`）。

##### 引数
なし

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| string | エクスポート結果のダウンロードファイル名 |


---

#### そのほかに使える関数
execute の中で使える関数です。

| 名前 | 戻り値 | 説明 |
| ---- | ---- | ---- |
| (protected)getData() | array | 出力するデータ。1 件ごとに、列名（`id`・`value.列名`・`created_at` など）をキーにした連想配列 |
| (protected)getViewData() | array | 今のビューの列で出力するデータ。1 件ごとの連想配列です |
| (protected)getRecords() | Collection | 出力するカスタムデータのコレクション |
| getTmpFullPath() | string | 一時ファイルのフルパス。呼ぶたびに同じパスを返します |


---






## PluginImportBase
プラグイン(インポート)の抽象クラスです。インポートプラグインを開発する場合、こちらのクラスを継承してください。  
詳細は[こちら](/ja/plugin_quickstart_import)をご参照ください。

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase

##### プロパティ
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| custom_table | CustomTable | カスタムテーブルのインスタンス |
| file | File | 画面からインポートしたファイル |


### 関数一覧

#### execute
インポート処理として呼び出される関数です。  
こちらの関数に、インポート処理を追加してください。

##### 引数
なし

##### 戻り値
なし

---




## PluginPageBase
プラグイン(ページ)の抽象クラスです。ページプラグインを開発する場合、こちらのクラスを継承してください。  
詳細は[こちら](/ja/plugin_quickstart_page)をご参照ください。

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Services\Plugin\PluginPageTrait

##### プロパティ
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| showHeader | bool | ページ上部のヘッダー部分に、アイコンとタイトルを表示するかどうか。true:表示 / false:非表示。初期値はtrue |

### 関数一覧

#### getRouteUri
独自のページのエンドポイントを取得します。  
独自ページでGET、POST、PUTなどを行う場合、こちらの関数を使用して、URI部分を取得してください。

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $endpoint | string | 追加するエンドポイントURL。初期値はnull |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| string | 独自のページのエンドポイント |

---



## PluginPublicBase
プラグイン(スクリプト、スタイル)の抽象クラスです。スクリプトプラグインやスタイルプラグインを開発する場合、こちらのクラスを継承してください。  
詳細は[プラグイン(スクリプト)](/ja/plugin_quickstart_script)または[プラグイン(スタイル)](/ja/plugin_quickstart_style)をご参照ください。

- namespace Exceedone\Exment\Services\Plugin

##### プロパティ
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| plugin | Plugin | プラグインのEloquentインスタンス |

### 関数一覧

#### css
CSSファイルのパスを取得する関数です。  

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| skipPath | bool | cssファイルをpublicフォルダー直下に格納している場合はtrueにします。（初期値はfalse） |


##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| array | CSSファイルのパスの配列 |

---

#### js
jsファイルのパスを取得する関数です。  

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| skipPath | bool | jsファイルをpublicフォルダー直下に格納している場合はtrueにします。（初期値はfalse） |


##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| array | jsファイルのパスの配列 |


---

#### getCssJsUrl
public フォルダーのファイルの URL を取得する関数です。URL の末尾には、プラグインの版（`?ver=版`）が付きます。

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| fileName | string | public フォルダーからのファイルのパス |
| asPublicForm | bool | 公開フォームの画面で使う URL にするときは true。（初期値は false） |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| string,null | ファイルの URL。公開フォームの画面でないのに asPublicForm を true にしたときは null |


---



## PluginSettingBase
種類をいくつも持つプラグインで、プラグイン独自の設定を定義するための抽象クラスです。  
`PluginSetting.php` にこのクラスを継承したクラスを作り、`useCustomOption` を true にして、`setCustomOptionForm` を定義してください。  
種類が 1 つだけのプラグインでは使いません（その種類のクラスに定義します）。

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase

##### プロパティ
なし

---



## PluginTriggerBase
プラグイン(トリガー)のクラスです。ボタンとイベントの両方で動くプラグインを作るときに継承します。  
config.json の `event_triggers` に、ボタンの値とイベントの値を混ぜて書けます。

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Services\Plugin\PluginEventTrait
- trait Exceedone\Exment\Services\Plugin\PluginButtonTrait

##### プロパティ
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| custom_table | CustomTable | カスタムテーブルのインスタンス |
| custom_value | CustomValue | カスタムデータのEloquentインスタンス |
| isCreate | bool | 新規作成データかどうか |
| workflow_action | WorkflowAction | 実行したワークフローのアクション（ワークフローのイベントのときだけ） |
| notify | Notify | 実行した通知（通知のイベントのときだけ） |

### 関数一覧

#### execute
ボタンが押されたとき、またはイベントが発生したときに実行したい処理を、こちらの関数内に記載してください。

##### 引数
なし

##### 戻り値
なし

---



## PluginValidatorBase
プラグイン(バリデーション)の抽象クラスです。バリデーションプラグインを開発する場合、こちらのクラスを継承してください。  
詳細は[こちら](/ja/plugin_quickstart_validate)をご参照ください。

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase

##### プロパティ
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| custom_table | CustomTable | カスタムテーブルのインスタンス |
| original_value | CustomValue | カスタムデータの変更前インスタンス |
| input_value | array | 画面入力値を格納した連想配列（キー：列名、値：入力値） |
| called_type | ValidateCalledType | 呼び出し元の種類<br>（form：フォーム、import：インポート、api：API） |
| messages | array | (protected)エラーメッセージを格納します<br>（キー：列名、値：エラーメッセージ※複数ある場合は配列）。キーの頭には、自動で「value.」が付きます |


### 関数一覧

#### validate
バリデーションを実行します。実行したい処理は、こちらの関数内に記載してください。

##### 引数
なし

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| boolean | バリデーションの結果（true：正常、false：エラーあり）。false のときに、messages のエラーメッセージを表示します |

#### validateDestroy
カスタムデータ削除前に、バリデーションを実行します。実行したい処理は、こちらの関数内に記載してください。

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $model | CustomValue | 削除するカスタムデータのインスタンス  |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| array,false,null | バリデーションの結果とメッセージ（`status` が false のときは削除しません）。false を返すと、決まったエラーメッセージで削除を止めます。何も返さないときは、削除します |

~~~ php
        [
            'status'  => false,
            'message' =>  '重要度が高いデータは削除できません。',
        ]
~~~


---





## PluginViewBase
プラグイン(ビュー)の抽象クラスです。ビュープラグインを開発する場合、こちらのクラスを継承してください。  
詳細は[こちら](/ja/plugin_quickstart_view)をご参照ください。

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Services\Plugin\PluginPageTrait

##### プロパティ
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| custom_table | CustomTable | カスタムテーブルのインスタンス |
| custom_view | CustomView | カスタムビューのインスタンス |
| useBox | bool | 一覧を枠（ビューの名前とボタンのある Box）で囲むかどうか。false のときは、grid の内容だけを表示します（ボタンも出ません）。初期値は true |
| useBoxButtons | array | 枠に表示するボタン<br>（newButton：新規、menuButton：メニュー、viewButton：ビュー）。初期値は 3 つすべて |


### 関数一覧

#### grid
一覧表示処理として呼び出される関数です。  

##### 引数
なし

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| string,Renderable | グリッドに表示する内容 |

---

#### setViewOptionForm
ビュー独自の設定を定義します。詳細は[こちら](/ja/plugin_quickstart?id=プラグイン設定画面で独自の設定を行う)をご参照ください。  
引数は参照渡し（`&`）ではありません。`public function setViewOptionForm($form)` と書いてください。

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $form | \ExmentAdminCore\Admin\Form | 管理画面ライブラリ(exment-admin-core、v6.x以前はlaravel-admin)のフォームインスタンス |

##### 戻り値
なし

---

#### setColumnFields・setFilterFields・setSortFields
setViewOptionForm の中で呼ぶと、ふつうのビューと同じ「表示する列」「絞り込み」「並べ替え」の設定欄をフォームに足します。

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| &$form | \ExmentAdminCore\Admin\Form | 設定のフォーム |

##### 戻り値
なし

---






## PluginCrudBase
プラグイン(CRUDページ)の抽象クラスです。CRUDページプラグインを開発する場合、こちらのクラスを継承してください。  
詳細は[こちら](/ja/plugin_quickstart_crud)をご参照ください。

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Services\Plugin\PluginPageTrait

##### プロパティ
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| title | string | プラグインの各ページに表示するタイトル |
| description  | string | プラグインの各ページに表示する説明文 |
| icon | string | プラグインの各ページに表示するアイコン |


### 関数一覧(開発者による実装が必要)

#### getFieldDefinitions
列定義を連想配列で返却する関数です。各ページで表示する項目の定義を記載してください。

##### 引数
なし

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| array | 各ページの項目の定義を連想配列で返却 |

##### 戻り値-連想配列の定義
| 種類 | 説明 |
| ---- | ---- |
| key | データ取得やHTMLの各要素のnameなどに設定する、項目名。英数字で入力してください |
| label | 一覧画面などの項目名に使用する文言 |
| primary | キーの項目に true を設定。必ず 1 つだけ設定してください |
| grid | 一覧画面で表示する項目に設定。表示順に整数を記入してください |
| show | 詳細画面で表示する項目に設定。表示順に整数を記入してください |
| create | 新規作成画面で表示する項目に設定。表示順に整数を記入してください |
| edit | 編集画面で表示する項目に設定。表示順に整数を記入してください |


##### 実装例

``` php
/**
     * Get fields definitions
     *
     * @return array|Collection
     */
    public function getFieldDefinitions()
    {
        return [
            ['key' => 'ID', 'label' => 'ID', 'primary' => true, 'grid' => 1, 'show' => 1, 'edit' => 1],
            ['key' => 'Name', 'label' => '都市名', 'grid' => 2,'show' => 2, 'create' => 1, 'edit' => 2],
            ['key' => 'CountryCode', 'label' => '国コード', 'grid' => 3, 'show' => 3, 'create' => 2,'edit' => 3],
            ['key' => 'Population', 'label' => '人口', 'show' => 5, 'create' => 4,'edit' => 5],
        ];
    }
```

#### getPaginate
データの一覧をページネーション形式で取得する関数です。  
取得したデータを、LengthAwarePaginator形式で返却してください。  
また、一覧の各要素は連想配列とし、この連想配列のキー値は、getFieldDefinitionsで設定しているキー値と同値としてください。  
※画面で検索を行った場合、引数$optionsに値が設定されます

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $options | array | 一覧画面で呼び出しを行った際のオプション値を設定 |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| LengthAwarePaginator | 取得したデータの一覧 |

##### 実装例
[プラグインリファレンス(CRUDページ)](/ja/plugin_reference_crud)をご覧ください。






