# DBテーブル定義
Exment が使うデータベースのテーブルの定義です。開発する方や、データベースを直接調べる方のためのページです。  
テーブルごとに、列の定義（テーブル定義）と INDEX 情報を載せています。「各種オプション設定」は、options 列などに入るキーの一覧です。

※随時メンテナンス中です。

## admin_menu
サイドバーに表示するメニューを管理するテーブルです。  
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| parent_id| 0| NO| int(11)| | | 親階層のID|
| order| 0| NO| int(11)| | | 並び順|
| title| | NO| varchar(50)| | | メニュー表示名|
| icon| | NO| varchar(50)| | | アイコン|
| uri| NULL| YES| varchar(2000)| | | URI|
| options| NULL| YES| longtext| | | 各種オプション|
| permission| NULL| YES| varchar(255)| | | (未使用)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| menu_type| | NO| varchar(255)| | | メニュー種類|
| menu_name| NULL| YES| varchar(255)| | | メニュー名|
| menu_target| NULL| YES| varchar(255)| | | 対象|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |

## admin_operation_log
操作ログを保存するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| user_id| | NO| int(11)| MUL| | ユーザーID|
| path| | NO| varchar(255)| | | アクセスしたパス|
| method| | NO| varchar(10)| | | 実行メソッド|
| ip| | NO| varchar(255)| | | IPアドレス|
| input| | NO| text| | | 入力情報・クエリ|
| created_at| NULL| YES| timestamp| MUL| | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| admin_operation_log_created_at_index| created_at| | |
| admin_operation_log_user_id_index| user_id| | |
| PRIMARY| id| UNIQUE| |

## api_rate_raises
APIの回数制限を一時的に上げる設定を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| target_type| | NO| varchar(16)| | | 対象の種類(user、client)|
| target_id| | NO| varchar(100)| | | ユーザーまたはAPIクライアントのID|
| per_minute| | NO| int(10) unsigned| | | 1分あたりの回数|
| expires_at| | NO| datetime| MUL| | 有効期限|
| reason| NULL| YES| varchar(1000)| | | 理由|
| created_user_id| NULL| YES| bigint(20) unsigned| | | 作成ユーザーID|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| api_rate_raises_expires_at_index| expires_at| | |

## audit_reports
作成したIT監査レポート(PDF)の記録を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| period_from| | NO| date| | | 対象期間(開始)|
| period_to| | NO| date| | | 対象期間(終了)|
| source| | NO| varchar(16)| | | 作成元(page、schedule)|
| sha256| | NO| char(64)| MUL| | ファイルのSHA-256|
| size| 0| NO| int(10) unsigned| | | サイズ(バイト)|
| file| NULL| YES| varchar(128)| | | 保管したファイル(NULL：ハッシュだけ)|
| made_user_id| NULL| YES| int(10) unsigned| | | 作成したユーザーID(NULL：ジョブ)|
| created_at| NULL| YES| timestamp| MUL| | 作成日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| audit_reports_created_at_index| created_at| | |
| audit_reports_sha256_index| sha256| | |

## backup_runs
バックアップと復元の実行状況・結果を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| uuid| | NO| varchar(36)| UNI| | 一意なランダム文字列|
| kind| | NO| varchar(16)| MUL| | 種類(backup、restore)|
| triggered_by| | NO| varchar(16)| | | 実行元(screen、command、schedule)|
| status| | NO| varchar(16)| MUL| | 状態(queued、running、succeeded、warning、failed、stalled)|
| stage| NULL| YES| varchar(32)| | | 今の段階|
| progress| 0| NO| tinyint(3) unsigned| | | 進み具合(%)|
| stage_done| 0| NO| bigint(20) unsigned| | | 今の段階で済んだ量|
| stage_total| 0| NO| bigint(20) unsigned| | | 今の段階の全体の量|
| stages| NULL| YES| longtext| | | 段階ごとの記録(JSON)|
| targets| NULL| YES| longtext| | | 対象(JSON)|
| file_name| NULL| YES| varchar(100)| | | バックアップファイル名(.zipなし)|
| file_size| NULL| YES| bigint(20) unsigned| | | ファイルサイズ(バイト)|
| sha256| NULL| YES| varchar(64)| | | バックアップファイルのSHA-256|
| warnings| 0| NO| int(10) unsigned| | | 警告の数|
| errors| 0| NO| int(10) unsigned| | | エラーの数|
| message| NULL| YES| text| | | メッセージ|
| log_path| NULL| YES| varchar(255)| | | 詳しいログのパス|
| heartbeat_at| NULL| YES| timestamp| | | 最後に動いていた日時|
| started_at| NULL| YES| timestamp| | | 開始日時|
| finished_at| NULL| YES| timestamp| | | 終了日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| backup_runs_kind_created_at_index| kind,created_at| | |
| backup_runs_status_index| status| | |
| backup_runs_uuid_unique| uuid| UNIQUE| |

## browser_logs
ブラウザーのログ(スクリプトのエラー、失敗したリクエスト、開いたページ)を管理するテーブルです。入力した値や本文は保存しません。  
ログ用のデータベース接続(EXMENT_LOG_DB_CONNECTION)を設定したときは、そちらのデータベースに作られます。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| base_user_id| NULL| YES| int(10) unsigned| MUL| | ユーザーID|
| kind| | NO| varchar(16)| MUL| | 種類(error、request、page)|
| path| NULL| YES| varchar(255)| | | パス|
| status| NULL| YES| smallint(5) unsigned| | | HTTPステータス(0：応答なし)|
| duration_ms| NULL| YES| int(10) unsigned| | | かかった時間(ミリ秒)|
| message| NULL| YES| varchar(500)| | | エラーのメッセージ|
| source| NULL| YES| varchar(255)| | | 発生場所(スクリプトと行)|
| count| 1| NO| int(10) unsigned| | | 同じエラーの回数|
| tab| NULL| YES| varchar(16)| | | ブラウザーのタブの印|
| browser| NULL| YES| varchar(50)| | | ブラウザー|
| os| NULL| YES| varchar(50)| | | OS|
| screen| NULL| YES| varchar(20)| | | 画面のサイズ|
| lang| NULL| YES| varchar(20)| | | 言語|
| created_at| NULL| YES| timestamp| MUL| | 作成日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| browser_logs_base_user_id_created_at_index| base_user_id,created_at| | |
| browser_logs_created_at_index| created_at| | |
| browser_logs_kind_created_at_index| kind,created_at| | |

## cell_style_presets
一覧の値の見た目(セルのスタイル)のプリセットを管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| suuid| | NO| varchar(20)| MUL| | 20桁のランダム文字列|
| preset_name| | NO| varchar(40)| | | プリセット名|
| column_types| NULL| YES| longtext| | | 使える列種類(JSON。空：すべて)|
| options| NULL| YES| longtext| | | スタイルの設定|
| order| 0| NO| int(10) unsigned| | | 並び順|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| cell_style_presets_suuid_index| suuid| | |

## conditions
各種条件を保存するPolymorphicテーブルです。フォーム優先度設定、データ更新設定、ワークフローアクション等の条件を保存します。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| morph_type| | NO| varchar(255)| MUL| | Polymorphicキー(種類)|
| morph_id| | NO| int(10) unsigned| | | Polymorphicキー(ID)|
| condition_type| | NO| int(11)| | | 条件項目の種類(*)|
| condition_key| | NO| int(11)| | | 検索条件の種類キー|
| target_column_id| NULL| YES| int(11)| | | 条件項目のID|
| condition_value| NULL| YES| varchar(1024)| | | 条件値|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

*) 0：カスタム列、1：システム列、2：親ID、3：ワークフロー、4：その他条件

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| conditions_morph_type_morph_id_index| morph_type,morph_id| | |
| PRIMARY| id| UNIQUE| |

## custom_columns
カスタム列を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| suuid| | NO| varchar(20)| MUL| | 20桁のランダム文字列|
| custom_table_id| | NO| int(10) unsigned| MUL| | カスタムテーブルのID|
| column_name| | NO| varchar(255)| MUL| | 列名(英数字)|
| column_view_name| | NO| varchar(255)| | | 列表示名|
| column_type| | NO| varchar(255)| MUL| | 列種類|
| description| NULL| YES| varchar(1000)| | | 説明|
| system_flg| 0| NO| tinyint(1)| | | システム管理フラグ|
| order| 0| NO| int(11)| | | 並び順|
| options| NULL| YES| longtext| | | 各種オプション(別表)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| custom_columns_column_name_index| column_name| | |
| custom_columns_column_type_index| column_type| | |
| custom_columns_custom_table_id_foreign| custom_table_id| | |
| custom_columns_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### 各種オプション設定
| キー | 対象となる列種類 |コメント | 
|---|---|---|
| required| 共通| 1：必須| 
| index_enabled| 共通| 1：検索インデックス| 
| freeword_search| 検索インデックス列のみ| 1：フリーワード検索対象| 
| unique| 共通| 1：ユニーク(一意)| 
| init_only| 共通| 1：1度のみ入力| 
| placeholder| 共通| プレースホルダー| 
| help| 共通| ヘルプ| 
| min_width| 共通| 列幅(最小値)| 
| max_width| 共通| 列幅(最大値)| 
| default| 共通(ファイル・画像は除く)| 初期値| 
| string_length| テキスト項目| 最大文字数| 
| available_characters| 1行テキスト| 使用可能文字| 
| suggest_input| 1行テキスト| 1：サジェスト入力する| 
| regex_validate| 1行テキスト| 正規表現(エキスパートモード時のみ表示)| 
| rows| 複数行テキスト| 高さ(行数)| 
| number_min| 数値項目| 最小値| 
| number_max| 数値項目| 最大値| 
| number_format| 数値項目| 数値 カンマ文字列| 
| calc_formula| 数値項目| 計算式| 
| updown_button| 整数| 1：+-ボタンを表示する| 
| decimal_digit| 小数、通貨| 小数点以下の桁数| 
| percent_format| 小数| パーセント表示| 
| currency_symbol| 通貨| 通貨の表示形式| 
| default_type| 日付関連項目、ユーザー| 初期値種類| 
| datetime_now_saving| 日付関連項目| 1：保存時に実行日時を登録| 
| datetime_now_creating| 日付関連項目| 1：作成時に実行日時を登録| 
| auto_number_type| 自動採番| 採番種類| 
| auto_number_format| 自動採番| 採番フォーマット| 
| select_item| 選択肢| 選択肢| 
| select_item_valtext| 選択肢(値・見出し)| 選択肢| 
| check_radio_enabled| 選択肢、選択肢(値・見出し)| 1：ラジオボタン・チェックボックス形式で表示| 
| free_input| 選択肢| 1：自由に入力可能にする| 
| select_target_table| 選択肢(他テーブル)| 対象テーブル| 
| select_target_view| 選択肢(他テーブル)、ユーザー、組織| 絞り込み条件ビュー| 
| select_import_column_id| 選択肢(他テーブル)、ユーザー、組織| インポート時のキー列| 
| select_export_column_id| 選択肢(他テーブル)、ユーザー、組織| エクスポート時のキー列| 
| select_load_ajax| 選択肢(他テーブル)、ユーザー、組織| 1：選択肢を都度検索する| 
| checkbox_enabled| YES/NO| 1：チェックボックス形式で表示| 
| required_yes| YES/NO| 1：YES必須| 
| true_value| 2値の選択| 選択肢1のときの値| 
| true_label| 2値の選択| 選択肢1のときの表示| 
| false_value| 2値の選択| 選択肢2のときの値| 
| false_label| 2値の選択| 選択肢2のときの表示| 
| multiple_enabled| ファイル項目、選択肢項目、ユーザー、組織| 1：複数選択を許可する| 
| accept_extensions| ファイル項目| アップロード許可する拡張子| 
| showing_all_user_organizations| ユーザー、組織| 権限をもたないユーザー・組織も表示する| 


## custom_column_multisettings
カスタムテーブルに関連する複数の設定（見出し表示列設定、複合ユニークキー設定、2つの列を比較、データ自動共有設定etc）を管理しています。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| suuid| | NO| varchar(20)| MUL| | 20桁のランダム文字列|
| custom_table_id| | NO| int(10) unsigned| | | カスタムテーブルのID|
| multisetting_type| 1| NO| int(11)| | | 設定の種類(*)|
| options| NULL| YES| longtext| | | 各種オプション設定(別表)|
| priority| 0| NO| int(10) unsigned| | | 並び順・優先度|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

*) 1：複合ユニークキー設定、2：見出し表示列設定、3：2つの列を比較、4：データ自動共有設定

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| custom_column_multisettings_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### 各種オプション設定
| キー | 対象となる設定 |コメント | 
|---|---|---|
| unique1_id| 複合ユニークキー設定| 複合ユニークキー１| 
| unique2_id| 複合ユニークキー設定| 複合ユニークキー２| 
| unique3_id| 複合ユニークキー設定| 複合ユニークキー３| 
| table_label_id| 見出し表示列設定| 対象列のID| 
| compare_column1_id| 2つの列を比較| 検証列(A)| 
| compare_column2_id| 2つの列を比較| 比較列(B)| 
| compare_type| 2つの列を比較| 条件| 
| share_trigger_type| データ自動共有設定| トリガー(1：新規作成時、2：更新時)| 
| share_column_id| データ自動共有設定| 対象列のID| 
| share_permission| データ自動共有設定| 対象の権限(1：編集、2：閲覧)| 

## custom_copies
データコピー設定を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| suuid| | NO| varchar(20)| MUL| | 20桁のランダム文字列|
| from_custom_table_id| | NO| int(10) unsigned| MUL| | コピー元テーブルのID|
| to_custom_table_id| | NO| int(10) unsigned| MUL| | コピー先テーブルのID|
| options| NULL| YES| longtext| | | 各種オプション設定(別表)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| custom_copies_from_custom_table_id_foreign| from_custom_table_id| | |
| custom_copies_suuid_index| suuid| | |
| custom_copies_to_custom_table_id_foreign| to_custom_table_id| | |
| PRIMARY| id| UNIQUE| |

#### 各種オプション設定
| キー | コメント | 
|---|---|
| label| ボタンのラベル| 
| icon| ボタンのアイコン| 
| button_class| ボタンのHTML class| 
| child_copy| 子テーブル設定| 

## custom_copy_columns
データコピー設定の子テーブル。対象となるカスタム列を管理します。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| custom_copy_id| | NO| int(10) unsigned| MUL| | データコピー設定のID|
| from_column_type| NULL| YES| int(11)| | | コピー元カスタム列の種類|
| from_column_table_id| NULL| YES| int(10) unsigned| | | コピー元カスタム列のテーブルID|
| from_column_target_id| NULL| YES| int(11)| | | コピー元カスタム列のID|
| to_column_type| 0| NO| int(11)| | | コピー先カスタム列の種類|
| to_column_table_id| | NO| int(10) unsigned| | | コピー先カスタム列のテーブルID|
| to_column_target_id| | NO| int(11)| | | コピー先カスタム列のID|
| copy_column_type| 0| NO| int(11)| | | 0：コピー列設定、1：入力ダイアログ設定|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| custom_copy_columns_custom_copy_id_foreign| custom_copy_id| | |
| PRIMARY| id| UNIQUE| |

## custom_forms
カスタムフォームを管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| suuid| | NO| varchar(20)| MUL| | 20桁のランダム文字列|
| custom_table_id| | NO| int(10) unsigned| MUL| | カスタムテーブルのID|
| form_view_name| | NO| varchar(256)| | | フォーム表示名|
| default_flg| 0| NO| tinyint(1)| | | 1：既定のフォーム|
| options| NULL| YES| longtext| | | 各種オプション設定(別表)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| custom_forms_custom_table_id_foreign| custom_table_id| | |
| custom_forms_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### 各種オプション設定
| キー | コメント | 
|---|---|
| form_label_type| 見出し表示方法| 
| show_grid_type| 詳細画面表示方法| 

## custom_form_blocks
カスタムフォームの子テーブル。フォームブロックを管理します。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| custom_form_id| | NO| int(10) unsigned| MUL| | カスタムフォームのID|
| form_block_view_name| NULL| YES| varchar(255)| | | フォームブロック名|
| form_block_type| | NO| int(11)| | | フォームブロックの種類(*)|
| form_block_target_table_id| NULL| YES| int(10) unsigned| MUL| | 対象カスタムテーブルのID|
| available| 0| NO| tinyint(1)| | | 1：使用する|
| options| NULL| YES| longtext| | | 各種オプション設定|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

*) 0：デフォルト、1：子テーブル(1対多)、2：子テーブル(多対多)

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| custom_form_blocks_custom_form_id_foreign| custom_form_id| | |
| custom_form_blocks_form_block_target_table_id_foreign| form_block_target_table_id| | |
| PRIMARY| id| UNIQUE| |

## custom_form_columns
フォームブロックの子テーブル。ブロック内のフォーム項目を管理します。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| suuid| NULL| YES| varchar(20)| MUL| | 20桁のランダム文字列|
| custom_form_block_id| | NO| int(10) unsigned| MUL| | フォームブロックのID|
| form_column_type| | NO| int(11)| | | フォーム項目の種類(*)|
| form_column_target_id| NULL| YES| int(11)| | | フォーム項目のID|
| row_no| 1| NO| int(11)| | | 配置位置(行No)|
| column_no| 1| NO| int(11)| | | 配置位置(列No)|
| width| NULL| YES| int(11)| | | 列幅|
| options| NULL| YES| longtext| | | 各種オプション設定(別表)|
| order| 0| NO| int(11)| | | 表示順|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

*) 0：カスタム列、1：システム列、99：その他項目

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| custom_form_columns_custom_form_block_id_foreign| custom_form_block_id| | |
| custom_form_columns_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### 各種オプション設定
| キー | 対象項目 | コメント | 
|---|---|---|
| form_column_view_name| カスタム列| フィールド表示名| 
| field_label_type| カスタム列| 見出し表示方法| 
| field_showing_type| カスタム列| フィールド種類| 
| required| カスタム列| 1：必須項目| 
| default_type| カスタム列| 初期値種類| 
| default| カスタム列| 初期値| 
| help| カスタム列| ヘルプ| 
| changedata_target_column_id| カスタム列| データ連動設定(対象列のID)| 
| changedata_column_id| カスタム列| データ連動設定(リンク列のID)| 
| relation_filter_target_column_id| カスタム列| 関連絞り込み(対象列のID)| 
| html| HTML、拡張HTML| HTML| 
| text| 見出し、説明文| テキスト| 
| append_hr| 見出し| 1：罫線を引く| 
| image_aslink| 画像| 1：画像をリンクとして表示| 

## custom_form_priorities
カスタムフォームの表示優先度を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| custom_form_id| | NO| int(10) unsigned| | | カスタムフォームのID|
| order| 0| NO| int(10) unsigned| | | 優先度判定順|
| options| NULL| YES| longtext| | | 各種オプション設定(別表)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |

#### 各種オプション設定
| キー | コメント | 
|---|---|
| condition_join| 条件の結合(and,or)| 

## custom_operations
データ更新設定を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| suuid| | NO| varchar(20)| MUL| | 20桁のランダム文字列|
| custom_table_id| | NO| int(10) unsigned| | | カスタムテーブルのID|
| operation_type| NULL| YES| varchar(255)| | | 更新のタイミング|
| operation_name| | NO| varchar(40)| | | 処理の名前|
| options| NULL| YES| longtext| | | 各種オプション設定(別表)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| custom_operations_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### 各種オプション設定
| キー | コメント | 
|---|---|
| button_label| ボタンのラベル| 
| button_icon| ボタンのアイコン| 
| button_class| ボタンのHTML class| 
| condition_join| 条件の結合(and,or)| 

## custom_operation_columns
データ更新設定の子テーブル。対象列と更新内容を管理します。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| custom_operation_id| | NO| int(10) unsigned| MUL| | データ更新設定のID|
| view_column_type| 0| NO| int(11)| | | 0：カスタム列<br>1：システム列|
| view_column_target_id| | NO| int(11)| | | 対象列のID|
| update_value_text| | NO| varchar(1024)| | | 更新値|
| operation_column_type| 0| NO| int(11)| | | 0：更新列設定、1：入力ダイアログ設定|
| options| NULL| YES| longtext| | | 各種オプション設定(別表)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| custom_operation_columns_custom_operation_id_foreign| custom_operation_id| | |
| PRIMARY| id| UNIQUE| |

#### 各種オプション設定
| キー | コメント | 
|---|---|
| operation_update_type| 更新の種類(default：固定値、system：システム値)| 

## custom_relations
カスタムテーブル間のリレーション設定を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| parent_custom_table_id| | NO| int(10) unsigned| MUL| | 親テーブルのID|
| child_custom_table_id| | NO| int(10) unsigned| MUL| | 子テーブルのID|
| relation_type| 0| NO| int(11)| | | 1：1対多<br>2：多対多|
| options| NULL| YES| longtext| | | 各種オプション設定(別表)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| custom_relations_child_custom_table_id_foreign| child_custom_table_id| | |
| custom_relations_parent_custom_table_id_foreign| parent_custom_table_id| | |
| PRIMARY| id| UNIQUE| |

#### 各種オプション設定
| キー | コメント | 
|---|---|
| parent_import_column_id| インポート時のキー列のID| 
| parent_export_column_id| エクスポート時のキー列のID| 

## custom_relation_values
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| parent_id| | NO| int(10) unsigned| MUL| | |
| child_id| | NO| int(10) unsigned| MUL| | |

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| custom_relation_values_child_id_index| child_id| | |
| custom_relation_values_parent_id_index| parent_id| | |
| PRIMARY| id| UNIQUE| |

## custom_tables
カスタムテーブルを管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| suuid| | NO| varchar(20)| MUL| | 20桁のランダム文字列|
| table_name| | NO| varchar(256)| | | テーブル名(英数字)|
| table_view_name| | NO| varchar(256)| | | テーブル表示名|
| description| NULL| YES| varchar(1000)| | | 説明|
| system_flg| 0| NO| tinyint(1)| | | 1：システムテーブル|
| showlist_flg| 1| NO| tinyint(1)| | | 1：一覧表示する|
| order| 0| NO| int(11)| | | 表示順|
| options| NULL| YES| longtext| | | 各種オプション設定(別表)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| custom_tables_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### 各種オプション設定
| キー | コメント | 
|---|---|
| color| 色| 
| icon| アイコン| 
| search_enabled| 1：検索可能| 
| use_label_id_flg| IDをラベルに使用する| 
| one_record_flg| 1：1件のみ登録可能| 
| attachment_flg| 1：添付ファイルを使用する| 
| comment_flg| 1：コメントを使用する| 
| revision_flg| 1：データ変更履歴を使用する| 
| revision_count| 変更履歴バージョン数| 
| all_user_editable_flg| 1：全ユーザーが編集可能| 
| all_user_viewable_flg| 1：全ユーザーが閲覧可能| 
| all_user_accessable_flg| 1：全ユーザーが参照可能| 

## custom_value_authoritables
データ毎の権限設定を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| parent_type| NULL| YES| varchar(255)| MUL| | 対象テーブルの英数字名|
| parent_id| NULL| YES| bigint(20) unsigned| | | 対象データのID|
| authoritable_type| | NO| varchar(255)| MUL| | 権限の種類|
| authoritable_user_org_type| | NO| varchar(255)| MUL| | 権限付与対象(ユーザーor組織)|
| authoritable_target_id| NULL| YES| int(11)| MUL| | 権限付与対象のID|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| custom_value_authoritables_authoritable_target_id_index| authoritable_target_id| | |
| custom_value_authoritables_authoritable_type_index| authoritable_type| | |
| custom_value_authoritables_authoritable_user_org_type_index| authoritable_user_org_type| | |
| custom_value_authoritables_parent_type_parent_id_index| parent_type,parent_id| | |
| PRIMARY| id| UNIQUE| |

## custom_views
カスタムビューを管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| suuid| | NO| varchar(20)| MUL| | 20桁のランダム文字列|
| custom_table_id| | NO| int(10) unsigned| MUL| | カスタムテーブルのID|
| view_type| 0| NO| int(11)| | | 0：システムビュー<br>1：ユーザービュー|
| view_kind_type| 0| NO| int(11)| | | ビューの種類(*)|
| view_view_name| | NO| varchar(40)| | | ビュー表示名|
| default_flg| 0| NO| tinyint(1)| | | 1：既定のビュー|
| order| 0| NO| int(11)| | | 表示順|
| options| NULL| YES| longtext| | | 各種オプション設定(別表)|
| custom_options| NULL| YES| longtext| | | プラグインで使用するオプション設定|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

*) 0：通常ビュー、1：集計ビュー、2：カレンダービュー、3：条件ビュー、4：プラグイン、9：全件ビュー

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| custom_views_custom_table_id_foreign| custom_table_id| | |
| custom_views_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### 各種オプション設定
| キー | コメント | 
|---|---|
| use_view_infobox| 1：ビューの情報ボックスを使用する| 
| view_infobox_title| 情報ボックス-タイトル| 
| view_infobox| 情報ボックス-本文| 
| pager_count| 表示件数| 
| condition_join| 条件の結合(and,or)| 

## custom_view_columns
カスタムビューの子テーブル。表示列を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| suuid| | NO| varchar(20)| MUL| | 20桁のランダム文字列|
| custom_view_id| | NO| int(10) unsigned| MUL| | カスタムビューのID|
| view_column_type| 0| NO| int(11)| | | 0：カスタム列<br>1：システム列|
| view_column_table_id| | NO| int(10) unsigned| | | 列のテーブルID|
| view_column_target_id| NULL| YES| int(11)| | | 列のID|
| order| 0| NO| int(10) unsigned| | | 表示順|
| options| NULL| YES| longtext| | | 各種オプション設定(別表)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|
| view_column_name| NULL| YES| varchar(40)| | | 別名表示|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| custom_view_columns_custom_view_id_foreign| custom_view_id| | |
| custom_view_columns_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### 各種オプション設定
| キー | ビューの種類 | コメント | 
|---|---|---|
| view_pivot_column_id| 共通| 参照キー列のID| 
| view_pivot_table_id| 共通| 参照キー列のテーブルID| 
| view_group_condition| 集計ビュー| 列タイプ| 
| sort_order| 集計ビュー| 並べ替え| 
| sort_type| 集計ビュー| 並び順(1：昇順、-1：降順)| 
| color| カレンダービュー| 表示色| 
| font_color| カレンダービュー| 文字色| 
| end_date_target| カレンダービュー| 終了日の列ID| 
| end_date_type| カレンダービュー| 終了日の列種類| 

## custom_view_filters
カスタムビューの子テーブル。データ表示条件を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| suuid| NULL| YES| varchar(20)| MUL| | 20桁のランダム文字列|
| custom_view_id| | NO| int(10) unsigned| MUL| | カスタムビューのID|
| view_column_type| 0| NO| int(11)| | | 0：カスタム列<br>1：システム列|
| view_column_table_id| | NO| int(10) unsigned| | | 列のテーブルID|
| view_column_target_id| NULL| YES| int(11)| | | 列のID|
| view_filter_condition| | NO| int(11)| | | 検索条件の種類|
| view_filter_condition_value_text| NULL| YES| varchar(1024)| | | 条件値|
| view_filter_condition_value_table_id| NULL| YES| int(10) unsigned| | | 条件値のテーブルID|
| view_filter_condition_value_id| NULL| YES| int(10) unsigned| | | 条件値の列ID|
| options| NULL| YES| longtext| | | 各種オプション設定(別表)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| custom_view_filters_custom_view_id_foreign| custom_view_id| | |
| custom_view_filters_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### 各種オプション設定
| キー | コメント | 
|---|---|
| view_pivot_column_id| 参照キー列のID| 
| view_pivot_table_id| 参照キー列のテーブルID| 

## custom_view_grid_filters
カスタムビューの子テーブル。ビューの「フィルタ」項目指定を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| suuid| | NO| varchar(20)| MUL| | 20桁のランダム文字列|
| custom_view_id| | NO| int(10) unsigned| MUL| | カスタムビューのID|
| view_column_type| 0| NO| int(11)| | | 0：カスタム列<br>1：システム列|
| view_column_table_id| | NO| int(10) unsigned| | | 列のテーブルID|
| view_column_target_id| NULL| YES| int(11)| | | 列のID|
| order| 0| NO| int(10) unsigned| | | 表示順|
| options| NULL| YES| longtext| | | 各種オプション設定(別表)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| custom_view_grid_filters_custom_view_id_foreign| custom_view_id| | |
| custom_view_grid_filters_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### 各種オプション設定
| キー | コメント | 
|---|---|
| view_pivot_column_id| 参照キー列のID| 
| view_pivot_table_id| 参照キー列のテーブルID| 

## custom_view_sorts
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| suuid| NULL| YES| varchar(20)| MUL| | 20桁のランダム文字列|
| custom_view_id| | NO| int(10) unsigned| MUL| | カスタムビューのID|
| view_column_type| 0| NO| int(11)| | | 0：カスタム列<br>1：システム列|
| view_column_table_id| | NO| int(10) unsigned| | | 列のテーブルID|
| view_column_target_id| NULL| YES| int(11)| | | 列のID|
| sort| 1| NO| int(11)| | | 1：昇順<br>-1：降順|
| priority| 0| NO| int(10) unsigned| | | 優先順位|
| options| NULL| YES| longtext| | | 各種オプション設定(別表)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| custom_view_sorts_custom_view_id_foreign| custom_view_id| | |
| custom_view_sorts_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### 各種オプション設定
| キー | コメント | 
|---|---|
| view_pivot_column_id| 参照キー列のID| 
| view_pivot_table_id| 参照キー列のテーブルID| 

## custom_view_summaries
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| suuid| | NO| varchar(20)| MUL| | 20桁のランダム文字列|
| custom_view_id| | NO| int(10) unsigned| MUL| | カスタムビューのID|
| view_column_type| 0| NO| int(11)| | | 0：カスタム列<br>1：システム列|
| view_column_table_id| | NO| int(10) unsigned| | | 列のテーブルID|
| view_column_target_id| NULL| YES| int(11)| | | 列のID|
| view_summary_condition| 0| NO| int(10) unsigned| | | 集計タイプ(*)|
| view_column_name| NULL| YES| varchar(40)| | | 別名表示|
| options| NULL| YES| longtext| | | 各種オプション設定(別表)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

*)1：合計、3：件数、4：最小値、5：最大値

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| custom_view_summaries_custom_view_id_foreign| custom_view_id| | |
| custom_view_summaries_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### 各種オプション設定
| キー | コメント | 
|---|---|
| view_pivot_column_id| 参照キー列のID| 
| view_pivot_table_id| 参照キー列のテーブルID| 
| sort_order| 並べ替え| 
| sort_type| 並び順(1：昇順、-1：降順)| 

## dashboards
ダッシュボードを管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| suuid| | NO| varchar(20)| MUL| | 20桁のランダム文字列|
| dashboard_type| 0| NO| int(11)| | | 0：システムダッシュボード、1：ユーザーダッシュボード|
| dashboard_name| | NO| varchar(256)| MUL| | ダッシュボード名(英数字)|
| dashboard_view_name| | NO| varchar(40)| | | ダッシュボード表示名|
| default_flg| 0| NO| tinyint(1)| | | 1：既定のダッシュボード|
| options| NULL| YES| longtext| | | 各種オプション設定(別表)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| dashboards_dashboard_name_index| dashboard_name| | |
| dashboards_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### 各種オプション設定
| キー | コメント | 
|---|---|
| row1| ダッシュボード1行目の列数| 
| row2| ダッシュボード2行目の列数| 
| row3| ダッシュボード3行目の列数| 
| row4| ダッシュボード4行目の列数| 

## dashboard_boxes
ダッシュボードの子テーブル。ダッシュボード内の表示アイテムを管理します。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| suuid| | NO| varchar(20)| MUL| | 20桁のランダム文字列|
| dashboard_id| | NO| int(10) unsigned| MUL| | ダッシュボードのID|
| row_no| | NO| int(11)| MUL| | 行No|
| column_no| | NO| int(11)| MUL| | 列No|
| dashboard_box_view_name| | NO| varchar(40)| | | アイテム表示名|
| dashboard_box_type| | NO| varchar(255)| | | アイテム種類|
| options| NULL| YES| longtext| | | 各種オプション設定(別表)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| dashboard_boxes_column_no_index| column_no| | |
| dashboard_boxes_dashboard_id_foreign| dashboard_id| | |
| dashboard_boxes_row_no_index| row_no| | |
| dashboard_boxes_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### 各種オプション設定
| キー | ダッシュボードの種類 | コメント | 
|---|---|---|
| target_table_id| 共通(システムを除く)| 対象のテーブル| 
| target_view_id| 共通(システムを除く)| 対象のビュー| 
| pager_count| データ一覧| 表示(システムに合わせるor表示件数)| 
| target_system_id| システム| 表示アイテム(*)| 
| content| システム| エディター本文| 
| html| システム| HTML| 
| chart_type| チャート| チャート種類| 
| chart_axisx| チャート| X軸の項目| 
| chart_axisy| チャート| Y軸の項目| 
| chart_axis_label| チャート| ラベルを表示する(1：X軸、2：Y軸)| 
| chart_axis_name| チャート| 項目名を表示する(1：X軸、2：Y軸)| 
| chart_options| チャート| オプション設定(1：０を起点にする、2：凡例を表示する)| 
| calendar_type| カレンダー| カレンダーの種類(月別、リスト)| 

*) 1：ガイドライン、2：Exment新着情報一覧、3：エディター、4：HTML

## data_access_daily
データの読み書きの日ごとの件数を管理するテーブルです。ITの監査レポートが読みます。  
ログ用のデータベース接続(EXMENT_LOG_DB_CONNECTION)を設定したときは、そちらのデータベースに作られます。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| date| | NO| date| MUL| | 日付|
| base_user_id| NULL| YES| int(10) unsigned| | | ユーザーID|
| custom_table_id| | NO| int(10) unsigned| | | カスタムテーブルのID|
| kind| | NO| varchar(16)| | | 種類|
| via| | NO| varchar(8)| | | 経路|
| count| | NO| int(10) unsigned| | | 件数|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| data_access_daily_date_base_user_id_index| date,base_user_id| | |
| data_access_daily_date_custom_table_id_index| date,custom_table_id| | |

## data_access_logs
データの読み書き(閲覧、一覧、作成、更新、削除、復元など)の記録を管理するテーブルです。  
ログ用のデータベース接続(EXMENT_LOG_DB_CONNECTION)を設定したときは、そちらのデータベースに作られます。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| base_user_id| NULL| YES| int(10) unsigned| MUL| | ユーザーID|
| custom_table_id| | NO| int(10) unsigned| MUL| | カスタムテーブルのID|
| record_id| NULL| YES| bigint(20) unsigned| | | データのID(NULL：一覧)|
| custom_view_id| NULL| YES| int(10) unsigned| | | 一覧のビューのID|
| custom_column_id| NULL| YES| int(10) unsigned| | | 暗号化した値を表示した列のID|
| kind| | NO| varchar(16)| | | 種類(read、list、export、create、update、delete、restore、force_delete)|
| via| | NO| varchar(8)| | | 経路(page、api、mcp、system)|
| ip| NULL| YES| varchar(64)| | | IPアドレス|
| created_at| NULL| YES| timestamp| MUL| | 作成日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| data_access_logs_base_user_id_created_at_index| base_user_id,created_at| | |
| data_access_logs_created_at_index| created_at| | |
| data_access_logs_custom_table_id_record_id_created_at_index| custom_table_id,record_id,created_at| | |

## data_archives
データアーカイブ(古い行をファイルに書き出したもの)を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| uuid| | NO| varchar(36)| UNI| | 一意なランダム文字列|
| kind| 'system'| NO| varchar(16)| | | 種類(system)|
| source| | NO| varchar(64)| MUL| | 対象(ログ・テーブル)|
| custom_table_id| NULL| YES| int(10) unsigned| | | カスタムテーブルのID|
| date_column| NULL| YES| varchar(64)| | | 日付で選ぶ列|
| before| NULL| YES| datetime| | | この日時より古い行が対象|
| range_from| NULL| YES| datetime| | | 行の範囲(開始)|
| range_to| NULL| YES| datetime| | | 行の範囲(終了)|
| row_count| 0| NO| bigint(20) unsigned| | | 行数|
| deleted_count| 0| NO| bigint(20) unsigned| | | 削除した行数|
| restored_count| 0| NO| bigint(20) unsigned| | | 復元した行数|
| bytes| 0| NO| bigint(20) unsigned| | | サイズ(バイト)|
| disk| | NO| varchar(16)| | | 保管先(local、backup)|
| path| NULL| YES| varchar(255)| | | ファイルのパス|
| sha256| NULL| YES| varchar(64)| | | ファイルのSHA-256|
| ids_hash| NULL| YES| varchar(64)| | | アーカイブした行のIDのSHA-256|
| exment_version| NULL| YES| varchar(32)| | | Exmentのバージョン|
| status| | NO| varchar(16)| MUL| | 状態(writing、verified、completed、restored、failed)|
| warning| 0| NO| tinyint(1)| | | 1：警告あり|
| message| NULL| YES| text| | | メッセージ|
| legal_hold| 0| NO| tinyint(1)| | | 1：リーガルホールド|
| deleted_at| NULL| YES| datetime| MUL| | ごみ箱に入れた日時|
| purge_at| NULL| YES| datetime| MUL| | 完全に消す予定の日時|
| purge_notified_at| NULL| YES| datetime| | | 消す前に知らせた日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| data_archives_deleted_at_index| deleted_at| | |
| data_archives_purge_at_index| purge_at| | |
| data_archives_source_index| source| | |
| data_archives_status_index| status| | |
| data_archives_uuid_unique| uuid| UNIQUE| |

## data_archive_events
データアーカイブの操作ごとの記録を管理するテーブルです。  
ログ用のデータベース接続(EXMENT_LOG_DB_CONNECTION)を設定したときは、そちらのデータベースに作られます。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| data_archive_id| NULL| YES| bigint(20) unsigned| MUL| | データアーカイブのID|
| source| NULL| YES| varchar(64)| | | 対象|
| action| | NO| varchar(16)| | | 操作(preview、archive、verify、restore など)|
| rows| NULL| YES| bigint(20) unsigned| | | 行数|
| detail| NULL| YES| varchar(500)| | | 詳細|
| user_id| NULL| YES| int(10) unsigned| | | ユーザーID|
| created_at| NULL| YES| timestamp| MUL| | 作成日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| data_archive_events_created_at_index| created_at| | |
| data_archive_events_data_archive_id_index| data_archive_id| | |

## data_share_authoritables
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| parent_type| NULL| YES| varchar(255)| MUL| | |
| parent_id| NULL| YES| bigint(20) unsigned| | | |
| authoritable_type| | NO| varchar(255)| MUL| | |
| authoritable_user_org_type| | NO| varchar(255)| MUL| | |
| authoritable_target_id| NULL| YES| int(11)| MUL| | |
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| data_share_authoritables_authoritable_target_id_index| authoritable_target_id| | |
| data_share_authoritables_authoritable_type_index| authoritable_type| | |
| data_share_authoritables_authoritable_user_org_type_index| authoritable_user_org_type| | |
| data_share_authoritables_parent_type_parent_id_index| parent_type,parent_id| | |
| PRIMARY| id| UNIQUE| |

## deleted_archives
完全に削除したデータのアーカイブを管理するテーブルです。あとで確認・復元できるように、削除の直前に保存します。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| custom_table_id| NULL| YES| int(10) unsigned| MUL| | カスタムテーブルのID|
| custom_table_name| | NO| varchar(256)| | | テーブル名(英数字)|
| value_id| | NO| bigint(20) unsigned| | | データのID|
| value| NULL| YES| longtext| | | データの値とシステム列(JSON)|
| children| NULL| YES| longtext| | | 子テーブル(1対多)のデータ(JSON)|
| comments| NULL| YES| longtext| | | コメント(JSON)|
| revisions| NULL| YES| longtext| | | 変更履歴(JSON)|
| files| NULL| YES| longtext| | | ファイルとその保管場所(JSON)|
| deleted_at| NULL| YES| timestamp| | | ごみ箱に入れた日時|
| archived_at| NULL| YES| timestamp| MUL| | アーカイブした日時|
| archived_by| NULL| YES| int(10) unsigned| | | アーカイブしたユーザーID(NULL：スケジュール)|
| purge_after| NULL| YES| date| MUL| | アーカイブを消してよい日(NULL：残す)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| deleted_archives_archived_at_index| archived_at| | |
| deleted_archives_custom_table_id_value_id_index| custom_table_id,value_id| | |
| deleted_archives_purge_after_index| purge_after| | |

## document_issuers
帳票(テンプレートなしの帳票)に印字する発行元を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| code| | NO| varchar(32)| UNI| | コード(レイアウトから指定する名前)|
| name| | NO| varchar(200)| | | 名前|
| postal_code| NULL| YES| varchar(16)| | | 郵便番号|
| address| NULL| YES| varchar(500)| | | 住所|
| tel| NULL| YES| varchar(32)| | | 電話番号|
| fax| NULL| YES| varchar(32)| | | FAX番号|
| email| NULL| YES| varchar(255)| | | Eメールアドレス|
| registration_number| NULL| YES| varchar(14)| | | 適格請求書発行事業者の登録番号|
| bank_account| NULL| YES| text| | | 振込先|
| logo_file_uuid| NULL| YES| varchar(36)| | | ロゴのファイル(files.uuid)|
| seal_file_uuid| NULL| YES| varchar(36)| | | 印影のファイル(files.uuid)|
| is_default| 0| NO| tinyint(1)| | | 1：既定の発行元|
| order| 0| NO| int(11)| | | 並び順|
| options| NULL| YES| longtext| | | 各種オプション設定|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| document_issuers_code_unique| code| UNIQUE| |

## document_issues
レイアウトから発行した帳票(PDF)の記録を管理するテーブルです。発行したものを、あとで確かめられるようにSHA-256を残します。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| document_layout_id| | NO| bigint(20) unsigned| MUL| | レイアウトのID|
| custom_table_id| | NO| int(10) unsigned| MUL| | カスタムテーブルのID|
| custom_value_id| | NO| bigint(20) unsigned| | | データのID|
| file_uuid| | NO| varchar(36)| MUL| | 添付ファイル(files.uuid)|
| file_name| | NO| varchar(255)| | | ファイル名|
| sha256| | NO| char(64)| MUL| | PDFのSHA-256|
| size| | NO| int(10) unsigned| | | サイズ(バイト)|
| pages| | NO| int(10) unsigned| | | ページ数|
| issued_user_id| NULL| YES| int(10) unsigned| | | 発行したユーザーID|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| document_issues_custom_table_id_custom_value_id_index| custom_table_id,custom_value_id| | |
| document_issues_document_layout_id_index| document_layout_id| | |
| document_issues_file_uuid_index| file_uuid| | |
| document_issues_sha256_index| sha256| | |

## document_layouts
帳票(テンプレートなしの帳票)のレイアウトを管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| uuid| | NO| varchar(36)| UNI| | 一意なランダム文字列|
| name| | NO| varchar(100)| | | 名前|
| custom_table_id| | NO| int(10) unsigned| MUL| | カスタムテーブルのID|
| definition| | NO| longtext| | | レイアウトの定義(JSON)|
| status| 'draft'| NO| varchar(16)| MUL| | 状態(draft：下書き、active：有効)|
| button_label| NULL| YES| varchar(100)| | | ボタンのラベル|
| source| 'screen'| NO| varchar(16)| | | 最後に保存した場所(screen、import、mcp)|
| options| NULL| YES| longtext| | | 各種オプション設定|
| activated_user_id| NULL| YES| int(10) unsigned| | | 有効にしたユーザーID|
| activated_at| NULL| YES| datetime| | | 有効にした日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| document_layouts_custom_table_id_index| custom_table_id| | |
| document_layouts_status_index| status| | |
| document_layouts_uuid_unique| uuid| UNIQUE| |

## document_number_sequences
帳票の番号(書類の種類・期間ごとの最後の番号)を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| sequence_key| | NO| varchar(64)| MUL| | 書類の種類(quote、invoice など)|
| period| ''| NO| varchar(8)| | | 番号を1に戻す期間(例：202612、2026。空：戻さない)|
| last_number| 0| NO| int(10) unsigned| | | 最後の番号|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| document_number_sequences_sequence_key_period_unique| sequence_key,period| UNIQUE| |

## document_versions
添付ファイル(ドキュメント)を差し替えたときの、前の版を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| document_id| | NO| bigint(20) unsigned| MUL| | ドキュメントのデータID|
| version_no| | NO| int(10) unsigned| | | 版の番号|
| file_uuid| | NO| varchar(64)| | | その版のファイル(files.uuid)|
| document_name| NULL| YES| varchar(1024)| | | ドキュメント名|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| bigint(20) unsigned| | | 作成ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| document_versions_document_id_version_no_unique| document_id,version_no| UNIQUE| |

## email_code_verifies
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| login_user_id| NULL| YES| int(10) unsigned| | | |
| verify_type| | NO| varchar(255)| | | |
| email| | NO| varchar(255)| | | |
| verify_code| | NO| varchar(255)| | | |
| valid_period_datetime| | NO| datetime| | | |
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |

## failed_jobs
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| |
| connection| | NO| text| | | |
| queue| | NO| text| | | |
| payload| | NO| longtext| | | |
| exception| | NO| longtext| | | |
| failed_at| current_timestamp()| NO| timestamp| | | |

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |

## files
アップロードされたファイルを管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| uuid| | NO| char(36)| PRI| | 一意なランダム文字列|
| file_type| NULL| YES| int(11)| MUL| | ファイルの種類|
| local_dirname| | NO| varchar(255)| MUL| | 保管ファイルのディレクトリ名|
| local_filename| | NO| varchar(255)| MUL| | 保管ファイルの名前|
| filename| | NO| varchar(255)| MUL| | 元のファイル名|
| parent_type| NULL| YES| varchar(255)| MUL| | 親データのテーブル名(英数字)|
| parent_id| NULL| YES| bigint(20) unsigned| | | 親データのID|
| custom_column_id| NULL| YES| int(11)| | | カスタム列のID|
| custom_form_column_id| NULL| YES| int(11)| MUL| | カスタムフォーム列のID|
| options| NULL| YES| longtext| | | 各種オプション設定|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| files_custom_form_column_id_index| custom_form_column_id| | |
| files_filename_index| filename| | |
| files_file_type_index| file_type| | |
| files_local_dirname_index| local_dirname| | |
| files_local_filename_index| local_filename| | |
| files_parent_type_parent_id_index| parent_type,parent_id| | |
| PRIMARY| uuid| UNIQUE| |

## file_audit_logs
ファイルサーバーの操作(閲覧、ダウンロード、共有、削除など)の記録を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| workspace_id| NULL| YES| int(10) unsigned| MUL| | ワークスペースのID|
| node_id| NULL| YES| int(10) unsigned| MUL| | フォルダー・ファイルのID(file_nodes)|
| node_name| NULL| YES| varchar(255)| | | その時のフォルダー・ファイルの名前|
| user_id| NULL| YES| int(10) unsigned| MUL| | ユーザーID(NULL：システム、またはリンクから)|
| link_id| NULL| YES| int(10) unsigned| | | 共有リンクのID|
| action| | NO| varchar(30)| MUL| | 操作|
| detail| NULL| YES| text| | | 詳細|
| ip| NULL| YES| varchar(45)| | | IPアドレス|
| user_agent| NULL| YES| varchar(255)| | | ユーザーエージェント|
| created_at| | NO| datetime| MUL| | 作成日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_audit_logs_action_index| action| | |
| file_audit_logs_created_at_index| created_at| | |
| file_audit_logs_node_id_index| node_id| | |
| file_audit_logs_user_id_index| user_id| | |
| file_audit_logs_workspace_id_index| workspace_id| | |

## file_comments
ファイルサーバーのファイルへのコメントを管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| workspace_id| | NO| int(10) unsigned| MUL| | ワークスペースのID|
| node_id| | NO| int(10) unsigned| MUL| | フォルダー・ファイルのID(file_nodes)|
| body| | NO| text| | | 本文|
| mentions| NULL| YES| text| | | @で呼んだユーザーのID(JSON)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_comments_node_id_index| node_id| | |
| file_comments_workspace_id_index| workspace_id| | |

## file_data_links
ファイルサーバーのファイル・フォルダーとExmentのデータのつながりを管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| workspace_id| | NO| int(10) unsigned| MUL| | ワークスペースのID|
| node_id| | NO| int(10) unsigned| MUL| | フォルダー・ファイルのID(file_nodes)|
| table_name| | NO| varchar(256)| MUL| | テーブル名(英数字)|
| data_id| | NO| int(10) unsigned| | | データのID|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_data_links_node_id_index| node_id| | |
| file_data_links_node_id_table_name_data_id_unique| node_id,table_name,data_id| UNIQUE| |
| file_data_links_table_name_data_id_index| table_name,data_id| | |
| file_data_links_workspace_id_index| workspace_id| | |

## file_favorites
ファイルサーバーのお気に入りを管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| user_id| | NO| int(10) unsigned| MUL| | ユーザーID|
| node_id| | NO| int(10) unsigned| MUL| | フォルダー・ファイルのID(file_nodes)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_favorites_node_id_index| node_id| | |
| file_favorites_user_id_node_id_unique| user_id,node_id| UNIQUE| |

## file_follows
ファイルサーバーのフォロー(変更を知らせる)を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| workspace_id| | NO| int(10) unsigned| MUL| | ワークスペースのID|
| node_id| NULL| YES| int(10) unsigned| MUL| | フォルダー・ファイルのID(NULL：ワークスペース)|
| user_id| | NO| int(10) unsigned| MUL| | ユーザーID|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_follows_node_id_index| node_id| | |
| file_follows_user_id_index| user_id| | |
| file_follows_workspace_id_index| workspace_id| | |
| file_follows_workspace_id_node_id_user_id_unique| workspace_id,node_id,user_id| UNIQUE| |

## file_metadata_fields
ファイルサーバーのワークスペースの列(メタデータ)を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| workspace_id| | NO| int(10) unsigned| MUL| | ワークスペースのID|
| name| | NO| varchar(64)| | | 列名(英数字)|
| label| | NO| varchar(256)| | | 表示名|
| field_type| | NO| varchar(20)| | | 種類(text、textarea、number、date、select、multiselect、boolean)|
| options| NULL| YES| text| | | 選択肢(1行に1つ)|
| required| 0| NO| tinyint(1)| | | 1：必須|
| default_value| NULL| YES| varchar(1000)| | | 初期値|
| show_in_list| 1| NO| tinyint(1)| | | 1：一覧に表示する|
| order| 0| NO| int(10) unsigned| | | 並び順|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_metadata_fields_workspace_id_index| workspace_id| | |
| file_metadata_fields_workspace_id_name_unique| workspace_id,name| UNIQUE| |

## file_nodes
ファイルサーバーのフォルダーとファイルを管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| suuid| | NO| varchar(20)| MUL| | 20桁のランダム文字列|
| workspace_id| | NO| int(10) unsigned| MUL| | ワークスペースのID|
| parent_id| NULL| YES| int(10) unsigned| MUL| | 親フォルダーのID(NULL：ワークスペースの最上位)|
| node_type| | NO| varchar(10)| | | 種類(folder、file)|
| name| | NO| varchar(255)| | | 名前|
| has_unique_permissions| 0| NO| tinyint(1)| | | 1：独自の権限を持つ(0：親の権限)|
| current_version_id| NULL| YES| int(10) unsigned| | | 今の版のID(ファイルのみ)|
| size| 0| NO| bigint(20) unsigned| | | サイズ(バイト)|
| mime_type| NULL| YES| varchar(255)| | | MIMEタイプ|
| checked_out_user_id| NULL| YES| int(10) unsigned| | | チェックアウトしたユーザーID|
| checked_out_at| NULL| YES| datetime| | | チェックアウトした日時|
| trashed_at| NULL| YES| datetime| MUL| | ごみ箱に入れた日時|
| trashed_user_id| NULL| YES| int(10) unsigned| | | ごみ箱に入れたユーザーID|
| trash_root_id| NULL| YES| int(10) unsigned| MUL| | 一緒にごみ箱に入ったフォルダーのID|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|
| metadata| NULL| YES| text| | | 列(メタデータ)の値(JSON)|
| legal_hold| 0| NO| tinyint(1)| | | 1：リーガルホールド|
| requires_approval| 0| NO| tinyint(1)| | | 1：入れたファイルに承認が要る(フォルダー)|
| approval_status| NULL| YES| varchar(10)| MUL| | 承認の状態(draft、approved、rejected)|
| approval_user_id| NULL| YES| int(10) unsigned| | | 承認したユーザーID|
| approval_at| NULL| YES| datetime| | | 承認した日時|
| approval_comment| NULL| YES| varchar(1000)| | | 承認のコメント|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_nodes_approval_status_index| approval_status| | |
| file_nodes_parent_id_index| parent_id| | |
| file_nodes_suuid_index| suuid| | |
| file_nodes_trash_root_id_index| trash_root_id| | |
| file_nodes_trashed_at_index| trashed_at| | |
| file_nodes_workspace_id_index| workspace_id| | |
| file_nodes_workspace_id_parent_id_trashed_at_index| workspace_id,parent_id,trashed_at| | |

## file_node_texts
ファイルサーバーの検索のために、ファイルから取り出した文字を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| node_id| | NO| int(10) unsigned| UNI| | フォルダー・ファイルのID(file_nodes)|
| version_id| NULL| YES| int(10) unsigned| | | 版のID|
| content| NULL| YES| longtext| | | 取り出した文字|
| status| | NO| varchar(10)| | | 状態(done、none、failed)|
| method| NULL| YES| varchar(20)| | | 取り出し方(text、office、pdf、ocr)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_node_texts_node_id_unique| node_id| UNIQUE| |

## file_node_versions
ファイルサーバーのファイルの版を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| node_id| | NO| int(10) unsigned| MUL| | フォルダー・ファイルのID(file_nodes)|
| version_no| | NO| int(10) unsigned| | | 版の番号|
| path| | NO| varchar(512)| | | 保管場所のパス|
| size| 0| NO| bigint(20) unsigned| | | サイズ(バイト)|
| mime_type| NULL| YES| varchar(255)| | | MIMEタイプ|
| hash| NULL| YES| varchar(64)| | | ハッシュ値|
| comment| NULL| YES| varchar(1000)| | | コメント|
| thumbnail_path| NULL| YES| varchar(512)| | | サムネイルのパス|
| preview_path| NULL| YES| varchar(512)| | | プレビュー(PDF)のパス|
| rendition_status| NULL| YES| varchar(10)| | | プレビューの状態(NULL：未作成、done、none、failed)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_node_versions_node_id_index| node_id| | |
| file_node_versions_node_id_version_no_unique| node_id,version_no| UNIQUE| |

## file_path_histories
ファイルサーバーのフォルダー・ファイルの以前のパスを管理するテーブルです。名前の変更や移動のあとも、前のリンクで開けるようにします。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| workspace_id| | NO| int(10) unsigned| MUL| | ワークスペースのID|
| node_id| NULL| YES| int(10) unsigned| MUL| | フォルダー・ファイルのID(NULL：ワークスペース自身の前の名前)|
| path_key| | NO| char(64)| MUL| | パスのSHA-256|
| path| | NO| text| | | パス|
| created_at| NULL| YES| datetime| | | 作成日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_path_histories_node_id_index| node_id| | |
| file_path_histories_path_key_index| path_key| | |
| file_path_histories_workspace_id_index| workspace_id| | |

## file_permissions
ファイルサーバーのワークスペース・フォルダーの権限を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| workspace_id| | NO| int(10) unsigned| MUL| | ワークスペースのID|
| node_id| NULL| YES| int(10) unsigned| MUL| | フォルダー・ファイルのID(NULL：ワークスペースのメンバー)|
| target_type| | NO| varchar(20)| MUL| | 対象の種類(user、organization)|
| target_id| | NO| int(10) unsigned| | | ユーザーまたは組織のID|
| level| | NO| tinyint(3) unsigned| | | 権限(1：閲覧、2：アップロード、3：編集、4：管理)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_permissions_node_id_index| node_id| | |
| file_permissions_target_type_target_id_index| target_type,target_id| | |
| file_permissions_workspace_id_index| workspace_id| | |

## file_share_links
ファイルサーバーの共有リンク(外部への共有・ファイルの受け取り)を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| token| | NO| varchar(64)| UNI| | トークンのSHA-256|
| token_encrypted| NULL| YES| text| | | 暗号化したトークン(URLを再表示するため)|
| workspace_id| | NO| int(10) unsigned| MUL| | ワークスペースのID|
| node_id| | NO| int(10) unsigned| MUL| | フォルダー・ファイルのID(file_nodes)|
| kind| | NO| varchar(10)| | | 種類(share：共有、request：受け取り)|
| password_hash| NULL| YES| varchar(255)| | | パスワードのハッシュ|
| expires_at| NULL| YES| datetime| | | 有効期限|
| allow_download| 1| NO| tinyint(1)| | | 1：ダウンロードを許可する|
| max_access| NULL| YES| int(10) unsigned| | | 開ける回数の上限(NULL：上限なし)|
| access_count| 0| NO| int(10) unsigned| | | 開かれた回数|
| message| NULL| YES| varchar(1000)| | | メッセージ|
| revoked_at| NULL| YES| datetime| | | 無効にした日時|
| revoked_user_id| NULL| YES| int(10) unsigned| | | 無効にしたユーザーID|
| last_accessed_at| NULL| YES| datetime| | | 最後に開かれた日時|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|
| received_count| 0| NO| int(10) unsigned| | | 受け取ったファイルの数|
| received_bytes| 0| NO| bigint(20) unsigned| | | 受け取ったサイズ(バイト)|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_share_links_node_id_index| node_id| | |
| file_share_links_token_unique| token| UNIQUE| |
| file_share_links_workspace_id_index| workspace_id| | |

## file_upload_sessions
ファイルサーバーの分割アップロードの途中の状態を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| varchar(40)| PRI| | アップロードのID|
| workspace_id| | NO| int(10) unsigned| | | ワークスペースのID|
| parent_id| NULL| YES| int(10) unsigned| | | 入れる先のフォルダーのID|
| user_id| | NO| int(10) unsigned| | | ユーザーID|
| name| | NO| varchar(255)| | | ファイル名|
| relative_path| NULL| YES| varchar(1024)| | | フォルダーごとのアップロードでの相対パス|
| total_size| | NO| bigint(20) unsigned| | | 全体のサイズ(バイト)|
| received_size| 0| NO| bigint(20) unsigned| | | 受け取ったサイズ(バイト)|
| comment| NULL| YES| varchar(1000)| | | コメント|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |

## file_workspaces
ファイルサーバーのワークスペースを管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| suuid| | NO| varchar(20)| MUL| | 20桁のランダム文字列|
| name| | NO| varchar(256)| | | ワークスペース名|
| description| NULL| YES| text| | | 説明|
| quota_bytes| NULL| YES| bigint(20) unsigned| | | 容量の上限(バイト。NULL：上限なし)|
| trash_days| 30| NO| int(10) unsigned| | | ごみ箱に残す日数(0：手で消すまで)|
| version_limit| 50| NO| int(10) unsigned| | | ファイルごとに残す版の数|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| deleted_at| NULL| YES| timestamp| | | 削除日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|
| deleted_user_id| NULL| YES| int(10) unsigned| | | 削除ユーザーID|
| retention_days| NULL| YES| int(10) unsigned| | | 作ってから消せない日数(NULL：決まりなし)|
| retention_action| 'keep'| NO| varchar(10)| | | 保持期間のあと(keep：残す、delete：ごみ箱へ)|
| legal_hold| 0| NO| tinyint(1)| | | 1：リーガルホールド(何も消せない)|
| watermark| 0| NO| tinyint(1)| | | 1：プレビューに透かしを入れる|
| download_level| 1| NO| tinyint(3) unsigned| | | ダウンロードに要る権限(1：閲覧、3：編集)|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_workspaces_suuid_index| suuid| | |

## insight_daily
「インサイト」画面のための日ごとの数値を管理するテーブルです。毎晩ログから作ります。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| date| | NO| date| MUL| | 日付|
| metric| | NO| varchar(40)| MUL| | 指標|
| key| ''| NO| varchar(191)| | | キー(テーブル、結果、ツールなど。空：キーなし)|
| value| 0| NO| bigint(20)| | | 値|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| insight_daily_date_metric_key_unique| date,metric,key| UNIQUE| |
| insight_daily_metric_date_index| metric,date| | |

## jan_codes
データとJANコード(バーコード)の対応を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| table_id| | NO| int(10) unsigned| MUL| | カスタムテーブルのID|
| target_id| | NO| int(10) unsigned| | | 対象データのID|
| jan_code| | NO| varchar(40)| | | JANコード|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| jan_codes_table_id_foreign| table_id| | |

## line_account_links
ユーザーとLINEアカウントの連携を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| user_id| | NO| bigint(20) unsigned| UNI| | ユーザーID|
| line_user_id| NULL| YES| varchar(255)| UNI| | LINEのユーザーID|
| line_link_code| NULL| YES| varchar(255)| | | 連携用のコード|
| line_link_code_expires_at| NULL| YES| timestamp| | | 連携用コードの有効期限|
| linked_at| NULL| YES| timestamp| | | 連携した日時|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| line_account_links_line_user_id_unique| line_user_id| UNIQUE| |
| line_account_links_user_id_unique| user_id| UNIQUE| |

## login_logs
ログインの記録(誰が・いつ・どこから・どの方法で・結果)を管理するテーブルです。  
ログ用のデータベース接続(EXMENT_LOG_DB_CONNECTION)を設定したときは、そちらのデータベースに作られます。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| login_user_id| NULL| YES| int(10) unsigned| | | ログインユーザーID|
| base_user_id| NULL| YES| int(10) unsigned| MUL| | ユーザーID|
| login_name| NULL| YES| varchar(256)| | | 入力されたログイン名|
| provider| NULL| YES| varchar(32)| | | ログインの種類(pure、oauth、saml、ldap)|
| provider_name| NULL| YES| varchar(64)| | | ログイン設定の名前|
| result| | NO| varchar(16)| MUL| | 結果(success、failure、lockout、logout)|
| failure_reason| NULL| YES| varchar(32)| | | 失敗の理由|
| ip| NULL| YES| varchar(64)| | | IPアドレス|
| user_agent| NULL| YES| varchar(512)| | | ユーザーエージェント|
| created_at| NULL| YES| timestamp| MUL| | 作成日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| login_logs_base_user_id_created_at_index| base_user_id,created_at| | |
| login_logs_created_at_index| created_at| | |
| login_logs_result_created_at_index| result,created_at| | |

## login_settings
SSO認証や2段階認証などの拡張ログイン設定を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| login_view_name| | NO| varchar(255)| | | ログイン設定表示名|
| login_type| | NO| varchar(255)| | | ログイン種類|
| active_flg| 0| NO| tinyint(1)| | | 1：有効|
| options| NULL| YES| longtext| | | 各種オプション設定(別表)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |

#### 各種オプション設定
| キー | ログイン種類 | コメント | 
|---|---|---|
| oauth_provider_type| OAuth| プロバイダ種類| 
| oauth_provider_name| OAuth| プロバイダ種類(英数字)| 
| oauth_client_id| OAuth| クライアントID| 
| oauth_client_secret| OAuth| クライアントシークレット| 
| oauth_scope| OAuth| スコープ| 
| oauth_redirect_url| OAuth| リダイレクトURL| 
| saml_name| SAML| SAML名(英数字)| 
| saml_idp_entityid| SAML| IdP Entity ID| 
| saml_idp_sso_url| SAML| IdP サインオンURL| 
| saml_idp_ssout_url| SAML| IdP サインアウトURL| 
| saml_idp_x509| SAML| IdP X 509 Certificate| 
| saml_sp_name_id_format| SAML| SP Name ID Format| 
| saml_sp_entityid| SAML| SP Entity ID| 
| saml_sp_x509| SAML| SP X 509 Certificate| 
| saml_sp_privatekey| SAML| SP Private Key| 
| saml_option_name_id_encrypted| SAML| 1：SPによって送信するNameIDを暗号化する| 
| saml_option_authn_request_signed| SAML| 1：SPによって送信する認証リクエストを署名する| 
| saml_option_logout_request_signed| SAML| 1：SPによって送信するログアウトリクエストを署名する| 
| saml_option_logout_response_signed| SAML| 1：SPによって送信するログアウトレスポンスを署名する| 
| saml_option_proxy_vars| SAML| 1：リバースプロキシなどを使用している| 
| ldap_name| LDAP| LDAP名(英数字)| 
| ldap_hosts| LDAP| ホスト名| 
| ldap_port| LDAP| ポート番号| 
| ldap_base_dn| LDAP| 基本DN(識別名)| 
| ldap_search_key| LDAP| ユーザー検索属性| 
| ldap_account_prefix| LDAP| ログインコード接頭辞| 
| ldap_account_suffix| LDAP| ログインコード接尾辞| 
| ldap_use_ssl| LDAP| 1：SSLを使用する| 
| ldap_use_tls| LDAP| 1：TLSを使用する| 
| mapping_column_XX| 共通| マッピング設定(XX部分はユーザーテーブルのフィールド名)| 
| mapping_user_column| 共通| アカウント検索列| 
| sso_jit| 共通| 1：ユーザー新規作成| 
| jit_rolegroups| 共通| ユーザー作成時に付与する役割グループ| 
| update_user_info| 共通| 1：ユーザー情報を更新する| 
| login_button_label| 共通| ボタン表示名| 
| login_button_icon| SAML、OAuth| ボタンアイコン| 
| login_button_background_color| 共通| ボタンの背景色| 
| login_button_background_color_hover| 共通| ボタンの背景色(オンマウス)| 
| login_button_font_color| 共通| ボタンの文字色| 
| login_button_font_color_hover| 共通| ボタンの文字色(オンマウス)| 

## login_users
ユーザーのログイン情報を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| base_user_id| | NO| int(10) unsigned| MUL| | ユーザーID|
| login_type| 'pure'| NO| varchar(255)| MUL| | ログインの種類(通常、OAuth、SAML等)|
| login_provider| NULL| YES| varchar(32)| | | ログインプロバイダの種類|
| password_reset_flg| 0| NO| tinyint(1)| | | 1：パスワードをリセットする|
| password| | NO| varchar(1000)| | | パスワード|
| remember_token| NULL| YES| varchar(100)| | | |
| avatar| NULL| YES| varchar(512)| | | アバター画像のURI|
| auth2fa_key| NULL| YES| text| | | |
| auth2fa_available| 0| NO| tinyint(1)| | | |
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| login_users_base_user_id_index| base_user_id| | |
| login_users_login_type_index| login_type| | |
| PRIMARY| id| UNIQUE| |

## mail_failed_contents
送れなかったメールを、送り直せるように管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| mail_send_log_id| | NO| bigint(20) unsigned| MUL| | メール送信ログのID|
| content| NULL| YES| longtext| | | メールの内容(暗号化。NULL：保存しない)|
| reason| NULL| YES| varchar(32)| | | 保存しない理由(no_body、password、expired、resent)|
| tries| 1| NO| int(10) unsigned| | | 送った回数|
| resent_at| NULL| YES| datetime| | | 送り直した日時|
| resent_by| NULL| YES| varchar(32)| | | 送り直したユーザーID|
| created_at| NULL| YES| timestamp| MUL| | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| mail_failed_contents_created_at_index| created_at| | |
| mail_failed_contents_mail_send_log_id_index| mail_send_log_id| | |

## mcp_logs
MCPの呼び出しの記録を管理するテーブルです。  
ログ用のデータベース接続(EXMENT_LOG_DB_CONNECTION)を設定したときは、そちらのデータベースに作られます。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| base_user_id| NULL| YES| int(10) unsigned| MUL| | ユーザーID|
| method| NULL| YES| varchar(50)| | | JSON-RPCのメソッド|
| tool| NULL| YES| varchar(100)| MUL| | ツール名|
| status| | NO| varchar(16)| MUL| | 結果(ok、tool_error、error、refused)|
| reason| NULL| YES| varchar(255)| | | エラー・拒否の理由|
| rpc_code| NULL| YES| int(11)| | | JSON-RPCのエラーコード|
| duration_ms| NULL| YES| int(10) unsigned| | | かかった時間(ミリ秒)|
| result_bytes| NULL| YES| int(10) unsigned| | | 応答のサイズ(バイト)|
| args| NULL| YES| varchar(1000)| | | 引数(秘密の値は伏せる)|
| ip| NULL| YES| varchar(45)| | | IPアドレス|
| created_at| NULL| YES| timestamp| MUL| | 作成日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| mcp_logs_base_user_id_created_at_index| base_user_id,created_at| | |
| mcp_logs_created_at_index| created_at| | |
| mcp_logs_status_created_at_index| status,created_at| | |
| mcp_logs_tool_created_at_index| tool,created_at| | |

## meili_dictionaries
Meilisearch検索の辞書(同義語・ストップワード)を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| type| 'synonym'| NO| varchar(20)| | | 種類(synonym：同義語、stopword：ストップワード)|
| word| | NO| varchar(255)| | | 語|
| synonyms| NULL| YES| text| | | 同義語(カンマか改行で区切る)|
| order| 0| NO| int(11)| | | 並び順|
| enabled| 1| NO| tinyint(1)| | | 1：有効|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |

## meili_filter_settings
Meilisearch検索の絞り込み(フィルター)に使う列の設定を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| custom_table_id| | NO| int(10) unsigned| MUL| | カスタムテーブルのID|
| column_name| | NO| varchar(40)| | | 列名(英数字)|
| alias| NULL| YES| varchar(40)| | | 別名。同じ別名の列は1つのフィルターにまとめます|
| filter_type| 'equality'| NO| varchar(20)| | | フィルターの種類(equality：一致、range：範囲)|
| mode| 'include'| NO| varchar(20)| | | include：含める、exclude：除く|
| view_label| NULL| YES| varchar(255)| | | 表示名|
| order| 0| NO| int(11)| | | 並び順|
| enabled| 1| NO| tinyint(1)| | | 1：有効|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| meili_filter_settings_custom_table_id_column_name_unique| custom_table_id,column_name| UNIQUE| |

## meili_saved_searches
Meilisearch検索の保存した検索条件を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| name| | NO| varchar(100)| | | 名前|
| owner_user_id| | NO| int(10) unsigned| MUL| | 持ち主のユーザーID|
| query| NULL| YES| text| | | 検索キーワード|
| filters| NULL| YES| longtext| | | 絞り込み条件(JSON)|
| share_type| 'personal'| NO| varchar(20)| | | 共有の範囲(personal、all、role_group、organization)|
| share_targets| NULL| YES| longtext| | | 共有先の役割グループ・組織のID(JSON)|
| order| 0| NO| int(11)| | | 並び順|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| meili_saved_searches_owner_user_id_index| owner_user_id| | |

## migrations
データベースのマイグレーション状況を管理するテーブルです。  
<span class="red bold">※削除、内容変更等は絶対に行わないでください。</span>
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| migration| | NO| varchar(255)| | | マイグレーションファイル名|
| batch| | NO| int(11)| | | |

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |

## notifies
通知設定を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| suuid| | NO| varchar(20)| MUL| | 20桁のランダム文字列|
| target_id| NULL| YES| int(10) unsigned| MUL| | 通知対象のID(カスタムテーブル、ワークフロー)|
| notify_name| NULL| YES| varchar(256)| | | 通知名(英数字)|
| notify_view_name| | NO| varchar(256)| | | 通知表示名|
| active_flg| 1| NO| tinyint(1)| | | 1：有効|
| custom_table_id| | NO| int(10) unsigned| | | (廃止予定)|
| workflow_id| NULL| YES| int(10) unsigned| | | (廃止予定)|
| custom_view_id| NULL| YES| int(10) unsigned| | | 条件ビューのID|
| notify_trigger| | NO| int(11)| | | 実施トリガー|
| trigger_settings| NULL| YES| longtext| | | 実施トリガー設定(別表)|
| notify_actions| NULL| YES| varchar(50)| | | (廃止予定)|
| action_settings| NULL| YES| longtext| | | 通知アクション設定(別表)|
| mail_template_id| NULL| YES| int(11)| | | 通知テンプレートID|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| notifies_suuid_index| suuid| | |
| notifies_target_id_index| target_id| | |
| PRIMARY| id| UNIQUE| |

#### 実施トリガー設定
| キー | コメント | 
|---|---|
| notify_target_column| 日付対象列のID| 
| notify_target_table_id| 日付対象列のテーブルID| 
| view_pivot_column_id| 参照キー列のID| 
| view_pivot_table_id| 参照キー列のテーブルID| 
| notify_day| 通知日(加減する値)| 
| notify_beforeafter| 通知前後(-1：前、1：後)| 
| notify_hour| 通知時間| 
| notify_saved_trigger| 通知条件設定| 
| notify_myself| 1：作業実施者にも通知する| 
| notify_button_name| ボタン表示名| 

#### 通知アクション設定
| キー | コメント | 
|---|---|
| notify_action| 実施アクション(*)| 
| notify_action_target| 通知対象| 
| webhook_url| Webhook URL| 
| mention_here| 1：メンバー全員に通知を実施| 
| target_emails| 送信先メールアドレス| 

*) 1：Eメール、2：システム内アラート、3：Slack通知、4：Microsoft Teams通知

## notify_navbars
ナビゲーションバーや通知一覧に表示する通知データを保管するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| notify_id| | NO| int(10) unsigned| MUL| | 通知設定のID|
| parent_type| NULL| YES| varchar(255)| MUL| | 対象データのテーブル名(英数字)|
| parent_id| NULL| YES| bigint(20) unsigned| | | 対象データのID|
| target_user_id| | NO| int(10) unsigned| MUL| | 通知対象ユーザーID|
| trigger_user_id| NULL| YES| int(10) unsigned| | | 通知のトリガーとなる操作を行ったユーザーID|
| notify_subject| NULL| YES| varchar(200)| | | 通知件名|
| notify_body| NULL| YES| varchar(2000)| | | 通知本文|
| read_flg| 0| NO| tinyint(1)| MUL| | 1：既読|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| notify_navbars_notify_id_index| notify_id| | |
| notify_navbars_parent_type_parent_id_index| parent_type,parent_id| | |
| notify_navbars_read_flg_index| read_flg| | |
| notify_navbars_target_user_id_index| target_user_id| | |
| PRIMARY| id| UNIQUE| |

## oauth_access_tokens
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| varchar(100)| PRI| | |
| user_id| NULL| YES| int(11)| MUL| | |
| client_id| | NO| char(36)| | | |
| name| NULL| YES| varchar(255)| | | |
| scopes| NULL| YES| text| | | |
| revoked| | NO| tinyint(1)| | | |
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| expires_at| NULL| YES| datetime| | | |

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| oauth_access_tokens_user_id_index| user_id| | |
| PRIMARY| id| UNIQUE| |

## oauth_api_keys
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| char(36)| PRI| | |
| client_id| | NO| char(36)| | | |
| key| | NO| varchar(100)| MUL| | |

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| oauth_api_keys_key_index| key| | |
| PRIMARY| id| UNIQUE| |

## oauth_auth_codes
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| varchar(100)| PRI| | |
| user_id| | NO| int(11)| | | |
| client_id| | NO| char(36)| | | |
| scopes| NULL| YES| text| | | |
| revoked| | NO| tinyint(1)| | | |
| expires_at| NULL| YES| datetime| | | |

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |

## oauth_clients
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| char(36)| PRI| | |
| user_id| NULL| YES| int(11)| MUL| | |
| name| | NO| varchar(255)| | | |
| secret| | NO| varchar(100)| | | |
| provider| NULL| YES| varchar(255)| | | |
| redirect| | NO| text| | | |
| personal_access_client| | NO| tinyint(1)| | | |
| password_client| | NO| tinyint(1)| | | |
| api_key_client| 0| NO| tinyint(1)| | | |
| revoked| | NO| tinyint(1)| | | |
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| oauth_clients_user_id_index| user_id| | |
| PRIMARY| id| UNIQUE| |

## oauth_personal_access_clients
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| client_id| | NO| char(36)| MUL| | |
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| oauth_personal_access_clients_client_id_index| client_id| | |
| PRIMARY| id| UNIQUE| |

## oauth_refresh_tokens
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| varchar(100)| PRI| | |
| access_token_id| | NO| varchar(100)| MUL| | |
| revoked| | NO| tinyint(1)| | | |
| expires_at| NULL| YES| datetime| | | |

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| oauth_refresh_tokens_access_token_id_index| access_token_id| | |
| PRIMARY| id| UNIQUE| |

## password_histories
パスワード変更履歴を保管するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| login_user_id| | NO| int(10) unsigned| MUL| | 対象のユーザーID|
| password| | NO| varchar(1000)| | | パスワード|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| password_histories_login_user_id_index| login_user_id| | |
| PRIMARY| id| UNIQUE| |

## password_resets
以前のパスワードリセット用のテーブルです。Laravel 9 以前の構成で作ったアプリにだけあり、今の Exment は使いません。今は password_reset_tokens を使います。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| email| | NO| varchar(255)| MUL| | Eメールアドレス|
| token| | NO| varchar(255)| | | 一時的なアクセストークン|
| created_at| NULL| YES| timestamp| | | 作成日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| password_resets_email_index| email| | |

## password_reset_tokens
パスワードリセット実行時の一時データを管理します。Exment はこのテーブルを使います。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| email| | NO| varchar(255)| PRI| | Eメールアドレス|
| token| | NO| varchar(255)| | | 一時的なアクセストークン|
| created_at| NULL| YES| timestamp| | | 作成日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| email| UNIQUE| |

## permission_change_logs
役割グループの変更(権限・メンバーの追加と削除)の記録を管理するテーブルです。  
ログ用のデータベース接続(EXMENT_LOG_DB_CONNECTION)を設定したときは、そちらのデータベースに作られます。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| role_group_id| NULL| YES| int(10) unsigned| MUL| | 役割グループID|
| role_group_name| NULL| YES| varchar(256)| | | その時の役割グループ名|
| change| | NO| varchar(16)| | | 変更(added、removed)|
| kind| | NO| varchar(16)| | | 種類(group、permission、member)|
| role_type| NULL| YES| varchar(8)| | | 権限の種類(0：システム、1：テーブル、3：プラグイン)|
| target_type| NULL| YES| varchar(32)| | | メンバーの種類(user、organization)|
| target_id| NULL| YES| int(10) unsigned| | | 対象のテーブル・プラグイン・ユーザー・組織のID|
| permission| NULL| YES| varchar(64)| | | 権限|
| changed_user_id| NULL| YES| int(10) unsigned| | | 変更したユーザーID(NULL：ジョブ・コマンド)|
| source| NULL| YES| varchar(32)| | | 変更元(page、api、plugin など)|
| created_at| NULL| YES| timestamp| MUL| | 作成日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| permission_change_logs_created_at_index| created_at| | |
| permission_change_logs_role_group_id_created_at_index| role_group_id,created_at| | |

## plugins
プラグインを管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| uuid| | NO| varchar(255)| UNI| | 一意なランダム文字列|
| plugin_name| | NO| varchar(256)| MUL| | プラグイン名(英数字)|
| plugin_view_name| | NO| varchar(256)| | | プラグイン表示名|
| author| NULL| YES| varchar(256)| | | 作者|
| plugin_types| NULL| YES| varchar(255)| | | プラグインの種類|
| version| NULL| YES| varchar(128)| | | バージョン|
| description| NULL| YES| varchar(1000)| | | 説明|
| active_flg| 1| NO| tinyint(1)| | | 1：有効|
| options| NULL| YES| longtext| | | 各種オプション設定(別表)|
| custom_options| NULL| YES| longtext| | | カスタムオプション設定|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| plugins_plugin_name_index| plugin_name| | |
| plugins_uuid_unique| uuid| UNIQUE| |
| PRIMARY| id| UNIQUE| |

#### 各種オプション設定
| キー | プラグインの種類 | コメント | 
|---|---|---|
| target_tables| ボタン、イベント、トリガー、ドキュメント、インポート、エクスポート、バリデーション、ビュー| 対象テーブル名(英数字)| 
| event_triggers| ボタン、イベント、トリガー| 実施トリガー| 
| icon| ページ、ビュー、ボタン、トリガー、ドキュメント、エクスポート| ボタンのアイコン| 
| label| ページ、ビュー、ボタン、トリガー、ドキュメント、エクスポート| ボタンのラベル| 
| button_class| ページ、ビュー、ボタン、トリガー、ドキュメント| ボタンのHTML class| 
| uri| API、ページ| URI| 
| endpoint_page| ページ| エンドポイント(ページ)| 
| endpoint_api| API| エンドポイント(API)| 
| batch_hour| バッチ| バッチの実行時間(時)| 
| batch_cron| バッチ| バッチ実行cron| 
| command_only| バッチ| 1：コマンド実行限定| 
| grid_menu_title| ビュー| メニューでのタイトル| 
| grid_menu_description| ビュー| メニューでの説明文| 
| all_user_enabled| ページ、トリガー、ドキュメント、API、ダッシュボード、インポート、エクスポート、ボタン| 1：すべてのユーザーが利用可能| 
| export_types| エクスポート| エクスポートの種類| 
| export_description| エクスポート| 説明文| 

## postal_codes
サーバーに取り込んだ日本郵便の郵便番号データを管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| import_id| | NO| int(10) unsigned| MUL| | 取り込みのID|
| kind| 1| NO| tinyint(3) unsigned| | | 1：地域(KEN_ALL)、2：事業所(JIGYOSYO)|
| postal_code| | NO| varchar(7)| | | 郵便番号|
| jis_code| NULL| YES| varchar(5)| | | 全国地方公共団体コード|
| prefecture| | NO| varchar(10)| | | 都道府県|
| city| | NO| varchar(100)| | | 市区町村|
| town| NULL| YES| varchar(255)| | | 町域|
| town_note| NULL| YES| varchar(255)| | | 町域の注記|
| street| NULL| YES| varchar(255)| | | 番地(事業所)|
| office_name| NULL| YES| varchar(255)| | | 事業所名|
| prefecture_kana| NULL| YES| varchar(20)| | | 都道府県(カナ)|
| city_kana| NULL| YES| varchar(100)| | | 市区町村(カナ)|
| town_kana| NULL| YES| varchar(255)| | | 町域(カナ)|
| office_kana| NULL| YES| varchar(255)| | | 事業所名(カナ)|
| search_text| NULL| YES| varchar(500)| | | 住所での検索用の文字|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| postal_codes_import_id_postal_code_index| import_id,postal_code| | |

## public_forms
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| uuid| | NO| char(36)| UNI| | 一意なランダム文字列|
| custom_form_id| | NO| int(10) unsigned| MUL| | カスタムフォームのID|
| public_form_view_name| | NO| varchar(256)| | | 公開フォーム表示名|
| active_flg| 0| NO| tinyint(1)| | | 1：有効|
| proxy_user_id| | NO| int(10) unsigned| MUL| | 実行ユーザーのID|
| options| NULL| YES| longtext| | | 各種オプション設定(別表)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| public_forms_custom_form_id_foreign| custom_form_id| | |
| public_forms_proxy_user_id_index| proxy_user_id| | |
| public_forms_uuid_unique| uuid| UNIQUE| |

#### 各種オプション設定
| キー | タブ | コメント | 
|---|---|---|
| validity_period_start| 基本設定| 公開有効期限(from)| 
| validity_period_end| 基本設定| 公開有効期限(to)| 
| use_header| デザイン設定| 1：ヘッダーを使用する| 
| header_background_color| デザイン設定| ヘッダー-背景色| 
| header_logo| デザイン設定| ヘッダー-ロゴ| 
| header_label| デザイン設定| ヘッダー文字列| 
| header_text_color| デザイン設定| ヘッダー文字色| 
| background_color_outer| デザイン設定| 背景色-外枠| 
| background_color| デザイン設定| 背景色| 
| use_footer| デザイン設定| 1：フッターを使用する| 
| footer_label| デザイン設定| フッター文字列| 
| footer_text_color| デザイン設定| フッター文字色| 
| use_confirm| 回答確認・完了設定| 1：回答確認を使用する| 
| confirm_title| 回答確認・完了設定| 確認タイトル| 
| confirm_text| 回答確認・完了設定| 確認テキスト| 
| complete_title| 回答確認・完了設定| 完了タイトル| 
| complete_text| 回答確認・完了設定| 完了テキスト| 
| complete_link_url| 回答確認・完了設定| 完了リンク先URL| 
| complete_link_text| 回答確認・完了設定| 完了リンク先テキスト| 
| use_notify_complete_user| 回答確認・完了設定| 1：完了通知を一般ユーザーに行う| 
| use_notify_complete_admin| 回答確認・完了設定| 1：完了通知を管理者に行う| 
| error_title| エラー設定| エラータイトル| 
| error_text| エラー設定| エラーテキスト| 
| error_link_url| エラー設定| エラーリンク先URL| 
| error_link_text| エラー設定| エラーリンク先テキスト| 
| use_notify_error| エラー設定| 1：エラー通知を行う| 
| custom_css| CSS・Javascript| カスタムCSS| 
| plugin_css| CSS・Javascript| プラグイン(CSS)| 
| custom_js| CSS・Javascript| カスタムJavascript| 
| plugin_js| CSS・Javascript| プラグイン(Javascript)| 
| use_default_query| オプション設定| 1：初期値をURLから設定可能にする| 
| analytics_tag| オプション設定| Googleアナリティクス| 
| use_recaptcha| オプション設定| 1：Google reCAPTCHAを使用する| 

## revisions
更新履歴を保管するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| suuid| | NO| varchar(20)| MUL| | 20桁のランダム文字列|
| revisionable_type| | NO| varchar(255)| MUL| | 対象テーブル名(英数字)|
| revisionable_id| | NO| int(11)| MUL| | 対象データID|
| revision_no| 0| NO| int(10) unsigned| | | リビジョンNo|
| key| | NO| varchar(255)| MUL| | 対象項目キー|
| old_value| NULL| YES| text| | | 変更前の値|
| new_value| NULL| YES| text| | | 変更後の値|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| deleted_at| NULL| YES| timestamp| | | 削除日時|
| create_user_id| NULL| YES| int(11)| | | 作成ユーザーID|
| delete_user_id| NULL| YES| int(11)| | | 削除ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| revisions_key_index| key| | |
| revisions_revisionable_id_revisionable_type_index| revisionable_id,revisionable_type| | |
| revisions_revisionable_type_created_at_index| revisionable_type,created_at| | |
| revisions_suuid_index| suuid| | |

## role_groups
役割グループを管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| role_group_name| | NO| varchar(256)| UNI| | 役割グループ名(英数字)|
| role_group_view_name| | NO| varchar(256)| | | 役割グループ表示名|
| role_group_order| 0| NO| int(11)| MUL| | 並び順|
| description| NULL| YES| varchar(1000)| | | 説明|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| role_groups_role_group_name_unique| role_group_name| UNIQUE| |
| role_groups_role_group_order_index| role_group_order| | |

## role_group_permissions
役割グループの子テーブル。権限設定を管理します。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| role_group_id| | NO| int(10) unsigned| MUL| | 役割グループID|
| role_group_permission_type| | NO| varchar(255)| MUL| | 権限の種類(*)|
| role_group_target_id| NULL| YES| int(11)| MUL| | 権限対象項目のID|
| permissions| NULL| YES| longtext| | | 許可されている操作|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

*) 0：システム、1：テーブル、3：プラグイン

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| role_group_permissions_role_group_id_foreign| role_group_id| | |
| role_group_permissions_role_group_permission_type_index| role_group_permission_type| | |
| role_group_permissions_role_group_target_id_index| role_group_target_id| | |

## role_group_user_organizations
役割グループの子テーブル。役割グループに所属するユーザー、組織を管理します。

### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| role_group_id| | NO| int(10) unsigned| MUL| | 役割グループID|
| role_group_user_org_type| | NO| varchar(255)| MUL| | ユーザー・組織区分|
| role_group_target_id| NULL| YES| int(11)| MUL| | 対象ユーザーまたは組織のID|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| role_group_user_organizations_role_group_id_foreign| role_group_id| | |
| role_group_user_organizations_role_group_target_id_index| role_group_target_id| | |
| role_group_user_organizations_role_group_user_org_type_index| role_group_user_org_type| | |

## scheduled_job_runs
スケジュール実行するジョブの実行結果を管理するテーブルです。ジョブごとに直近の分だけを残します。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| job_key| | NO| varchar(191)| MUL| | ジョブ名(例：exment:schedule)|
| command| NULL| YES| varchar(1000)| | | コマンド|
| started_at| NULL| YES| datetime| | | 開始日時|
| finished_at| NULL| YES| datetime| | | 終了日時|
| duration_ms| NULL| YES| bigint(20) unsigned| | | かかった時間(ミリ秒)|
| result| | NO| varchar(16)| | | 結果(running、success、failed、skipped)|
| exit_code| NULL| YES| int(11)| | | 終了コード|
| output_tail| NULL| YES| text| | | 出力の末尾(4KBまで)|
| triggered_by| 'system'| NO| varchar(32)| | | 実行したもの(system、またはユーザーID)|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| scheduled_job_runs_job_key_id_index| job_key,id| | |

## sync_connections
データ同期の、ほかのサービスへの接続を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| name| | NO| varchar(100)| | | 名前|
| connector| | NO| varchar(40)| | | コネクターの種類|
| settings| NULL| YES| longtext| | | 設定(JSON)|
| secrets| NULL| YES| longtext| | | 秘密の値(1つずつ暗号化、JSON)|
| enabled| 0| NO| tinyint(1)| | | 1：有効|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |

## sync_links
データ同期の、相手の項目とデータの対応を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| sync_mapping_id| | NO| int(10) unsigned| MUL| | 対応設定のID|
| remote_id| | NO| varchar(191)| | | 相手の項目のID|
| custom_value_id| NULL| YES| bigint(20) unsigned| | | データのID|
| remote_url| NULL| YES| text| | | 相手の項目のURL|
| remote_updated_at| NULL| YES| timestamp| | | 相手での更新日時|
| local_updated_at| NULL| YES| timestamp| | | Exmentでの更新日時|
| hash| NULL| YES| varchar(64)| | | 内容のハッシュ|
| remote_deleted_at| NULL| YES| timestamp| | | 相手で消えた日時|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| sync_links_sync_mapping_id_custom_value_id_index| sync_mapping_id,custom_value_id| | |
| sync_links_sync_mapping_id_remote_id_unique| sync_mapping_id,remote_id| UNIQUE| |

## sync_mappings
データ同期の、相手の単位とテーブルの対応を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| sync_connection_id| | NO| int(10) unsigned| MUL| | 接続のID|
| name| | NO| varchar(100)| | | 名前|
| remote_object| | NO| varchar(255)| | | 相手の単位|
| remote_label| NULL| YES| varchar(255)| | | 相手の単位の表示名|
| custom_table_id| | NO| int(10) unsigned| | | カスタムテーブルのID|
| direction| 'import'| NO| varchar(16)| | | 向き(import)|
| interval_minutes| 30| NO| int(10) unsigned| | | 実行の間隔(分)|
| conflict_rule| 'remote'| NO| varchar(16)| | | 競合したとき(remote、local、newer)|
| delete_rule| 'mark'| NO| varchar(16)| | | 相手で消えたとき(mark、delete)|
| field_map| NULL| YES| longtext| | | 項目の対応(JSON)|
| options| NULL| YES| longtext| | | 各種オプション設定|
| enabled| 0| NO| tinyint(1)| | | 1：有効|
| cursor| NULL| YES| text| | | 前回の続きの位置|
| next_run_at| NULL| YES| timestamp| | | 次に実行する日時|
| last_run_at| NULL| YES| timestamp| | | 最後に実行した日時|
| failures| 0| NO| int(10) unsigned| | | 続けて失敗した回数|
| deletes_checked_at| NULL| YES| timestamp| | | 削除を確かめた日時|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| sync_mappings_sync_connection_id_index| sync_connection_id| | |

## sync_runs
データ同期の実行結果を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| sync_mapping_id| | NO| int(10) unsigned| MUL| | 対応設定のID|
| dry_run| 0| NO| tinyint(1)| | | 1：試しの実行|
| trigger| | NO| varchar(16)| | | 実行のきっかけ(schedule、manual)|
| status| | NO| varchar(16)| | | 状態(running、succeeded、partial、failed)|
| counts| NULL| YES| longtext| | | 件数(JSON)|
| message| NULL| YES| text| | | メッセージ|
| cursor| NULL| YES| text| | | 続きの位置|
| started_at| NULL| YES| timestamp| | | 開始日時|
| finished_at| NULL| YES| timestamp| | | 終了日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| sync_runs_sync_mapping_id_index| sync_mapping_id| | |

## sync_run_errors
データ同期の実行で起きたエラーを管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| sync_run_id| | NO| bigint(20) unsigned| MUL| | 実行のID|
| remote_id| NULL| YES| varchar(191)| | | 相手の項目のID|
| message| | NO| text| | | エラーのメッセージ|
| created_at| NULL| YES| timestamp| | | 作成日時|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| sync_run_errors_sync_run_id_index| sync_run_id| | |

## systems
システム設定を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| system_name| | NO| varchar(255)| PRI| | システム設定名(英数字)|
| system_value| NULL| YES| text| | | 設定値|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| system_name| UNIQUE| |

## user_api_keys
ユーザーのAPIキーを管理するテーブルです。キーそのものは保存せず、ハッシュだけを保存します。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| 主キー|
| user_id| | NO| bigint(20) unsigned| MUL| | ユーザーID|
| login_user_id| NULL| YES| bigint(20) unsigned| | | ログインユーザーID|
| name| | NO| varchar(256)| | | 名前|
| key_prefix| | NO| varchar(32)| | | キーの先頭の文字(見分けるため)|
| key_hash| | NO| varchar(64)| UNI| | キーのSHA-256|
| scopes| | NO| text| | | APIのスコープ(JSON)|
| tables| NULL| YES| text| | | 使えるテーブル(JSON。NULL：すべて)|
| allowed_ips| NULL| YES| text| | | 許可するIPアドレス(1行に1つ。空：制限なし)|
| client_cert_fingerprint| NULL| YES| varchar(64)| | | 必要なクライアント証明書のフィンガープリント|
| expires_at| | NO| datetime| | | 有効期限|
| last_used_at| NULL| YES| datetime| | | 最後に使った日時|
| last_used_ip| NULL| YES| varchar(64)| | | 最後に使ったIPアドレス|
| use_count| 0| NO| bigint(20) unsigned| | | 使った回数|
| last_refused_at| NULL| YES| datetime| | | 最後に拒否した日時|
| last_refused_reason| NULL| YES| varchar(32)| | | 最後に拒否した理由|
| revoked_at| NULL| YES| datetime| | | 無効にした日時|
| revoked_user_id| NULL| YES| bigint(20) unsigned| | | 無効にしたユーザーID|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| bigint(20) unsigned| | | 作成ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| user_api_keys_key_hash_unique| key_hash| UNIQUE| |
| user_api_keys_user_id_index| user_id| | |

## user_settings
ログインユーザー毎の設定を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| base_user_id| | NO| int(10) unsigned| MUL| | ユーザーID|
| settings| NULL| YES| longtext| | | 各種設定値|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| user_settings_base_user_id_index| base_user_id| | |

## workflows
ワークフロー設定を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| suuid| | NO| varchar(20)| MUL| | 20桁のランダム文字列|
| workflow_type| 0| NO| int(11)| | | ワークフロー種類(0：汎用、1：テーブル専用)|
| workflow_view_name| | NO| varchar(30)| | | ワークフロー表示名|
| start_status_name| | NO| varchar(30)| | | 開始ステータス名|
| setting_completed_flg| 0| NO| tinyint(1)| | | 1：設定完了済|
| options| NULL| YES| longtext| | | 各種オプション設定(別表)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| deleted_at| NULL| YES| timestamp| | | 削除日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| workflows_suuid_index| suuid| | |

#### 各種オプション設定
| キー | コメント | 
|---|---|
| workflow_edit_flg| 1：次の作業ユーザーに編集権限を付与する| 

## workflow_actions
ワークフロー設定の子テーブル。アクション設定を管理します。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| workflow_id| | NO| int(10) unsigned| MUL| | ワークフローID|
| status_from| | NO| varchar(255)| | | 実行前ステータス(start又はID)|
| action_name| | NO| varchar(30)| | | アクション名|
| ignore_work| 0| NO| tinyint(1)| MUL| | 1：特殊なアクション|
| options| NULL| YES| longtext| | | 各種オプション設定(別表)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| deleted_at| NULL| YES| timestamp| | | 削除日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| workflow_actions_ignore_work_index| ignore_work| | |
| workflow_actions_workflow_id_index| workflow_id| | |

#### 各種オプション設定
| キー | コメント | 
|---|---|
| work_target_type| 作業ユーザーの指定方法(action_select：前アクションの実行ユーザーが選択、fix：事前に設定、get_by_userinfo：実行ユーザー情報から取得)| 
| comment_type| コメントタイプ(required：必須、nullable：任意、not_use：使用しない)| 
| flow_next_type| 次のステータスへ進む条件(some：X人以上実行、all：全員実行)| 
| flow_next_count| 次のステータスへ進むのに必要な人数| 

## workflow_authorities
ワークフローのアクション設定の子テーブル。アクション実行可能なユーザーを管理します。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| related_id| | NO| varchar(255)| MUL| | 対象のID|
| related_type| | NO| varchar(255)| | | 対象の種類(ユーザー、組織、カスタム列、システム)|
| workflow_action_id| | NO| int(10) unsigned| MUL| | アクション設定のID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| workflow_authorities_related_id_related_type_index| related_id,related_type| | |
| workflow_authorities_workflow_action_id_index| workflow_action_id| | |

## workflow_condition_headers
ワークフローのアクション設定の子テーブル。アクション分岐設定を管理します。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| workflow_action_id| | NO| int(10) unsigned| MUL| | アクション設定のID|
| status_to| | NO| varchar(255)| | | 実行後のステータスID|
| enabled_flg| 0| NO| tinyint(1)| | | 1：有効|
| options| NULL| YES| longtext| | | 各種オプション設定(別表)|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| workflow_condition_headers_workflow_action_id_index| workflow_action_id| | |

#### 各種オプション設定
| キー | コメント | 
|---|---|
| condition_join| 条件の結合(and,or)| 

## workflow_statuses
ワークフロー設定の子テーブル。ステータス設定を管理します。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| workflow_id| | NO| int(10) unsigned| MUL| | ワークフローID|
| status_type| 0| NO| int(10) unsigned| MUL| | (廃止予定)|
| order| | NO| int(10) unsigned| MUL| | 並び順|
| status_name| | NO| varchar(30)| | | ステータス名|
| datalock_flg| 0| NO| tinyint(1)| | | 1：データの編集不可|
| completed_flg| 0| NO| tinyint(1)| | | 1：完了ステータス|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| workflow_statuses_order_index| order| | |
| workflow_statuses_status_type_index| status_type| | |
| workflow_statuses_workflow_id_index| workflow_id| | |

## workflow_tables
ワークフロー設定の子テーブル。利用設定を管理します。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| workflow_id| | NO| int(10) unsigned| MUL| | ワークフローID|
| custom_table_id| NULL| YES| int(10) unsigned| MUL| | 対象となるカスタムテーブルのID|
| active_flg| 0| NO| tinyint(1)| | | 1：使用する|
| active_start_date| NULL| YES| date| | | 使用開始日|
| active_end_date| NULL| YES| date| | | 使用終了日|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| workflow_tables_custom_table_id_foreign| custom_table_id| | |
| workflow_tables_workflow_id_index| workflow_id| | |

## workflow_task_reads
ワークフローの未処理の作業を、ユーザーごとに既読にしたか・一覧から外したかを管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| target_user_id| | NO| int(10) unsigned| MUL| | ユーザーID|
| custom_table_id| | NO| int(10) unsigned| MUL| | カスタムテーブルのID|
| morph_id| | NO| bigint(20) unsigned| | | 対象データのID|
| hidden_flg| 0| NO| tinyint(1)| | | 1：一覧から外した|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| | | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| wf_task_reads_table_morph| custom_table_id,morph_id| | |
| wf_task_reads_user_table_morph| target_user_id,custom_table_id,morph_id| UNIQUE| |

## workflow_values
個々のデータに対するワークフローの実行履歴を管理するテーブルです。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| 主キー|
| suuid| | NO| varchar(20)| MUL| | 20桁のランダム文字列|
| workflow_id| | NO| int(10) unsigned| MUL| | ワークフローID|
| morph_type| | NO| varchar(255)| MUL| | Polymorphicキー(種類)|
| morph_id| | NO| bigint(20) unsigned| | | Polymorphicキー(ID)|
| workflow_action_id| NULL| YES| int(10) unsigned| MUL| | アクション設定のID|
| workflow_status_from_id| NULL| YES| int(10) unsigned| MUL| | 実行前のステータスID|
| workflow_status_to_id| NULL| YES| int(10) unsigned| MUL| | 実行後のステータスID|
| comment| NULL| YES| varchar(1000)| | | コメント|
| action_executed_flg| 0| NO| tinyint(1)| MUL| | 1：ワークフロー実行中|
| latest_flg| 0| NO| tinyint(1)| MUL| | 1：最新データ|
| created_at| NULL| YES| timestamp| | | 作成日時|
| updated_at| NULL| YES| timestamp| | | 更新日時|
| created_user_id| NULL| YES| int(10) unsigned| MUL| | 作成ユーザーID|
| updated_user_id| NULL| YES| int(10) unsigned| | | 更新ユーザーID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| workflow_values_action_executed_flg_index| action_executed_flg| | |
| workflow_values_created_user_id_index| created_user_id| | |
| workflow_values_latest_flg_index| latest_flg| | |
| workflow_values_morph_type_morph_id_index| morph_type,morph_id| | |
| workflow_values_suuid_index| suuid| | |
| workflow_values_workflow_action_id_index| workflow_action_id| | |
| workflow_values_workflow_id_index| workflow_id| | |
| workflow_values_workflow_status_from_id_index| workflow_status_from_id| | |
| workflow_values_workflow_status_to_id_index| workflow_status_to_id| | |

## workflow_value_authorities
ワークフロー実行時に指定された次の作業ユーザーを保管しています。
### テーブル定義
| 列名 | デフォルト | NULL | 型 | キー | その他 | コメント 
|---|---|---|---|---|---|---|
| related_id| | NO| varchar(255)| MUL| | 対象のID|
| related_type| | NO| varchar(255)| | | 対象の種類(ユーザー、組織、カスタム列、システム)|
| workflow_value_id| | NO| int(10) unsigned| MUL| | ワークフロー実行履歴のID|

### INDEX情報
| INDEX名 | INDEX列 | UNIQUE |コメント | 
|---|---|---|---|
| workflow_value_authorities_related_id_related_type_index| related_id,related_type| | |
| workflow_value_authorities_workflow_value_id_index| workflow_value_id| | |
