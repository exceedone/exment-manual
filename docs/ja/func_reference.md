# 関数リファレンス
プラグインを作る開発者のためのページです。はじめての方は、先に[開発者ガイド](/ja/developer)と[はじめてのプラグイン](/ja/plugin_first)をご覧ください。

> 本リファレンスでは、プラグインなどのカスタマイズを行うにあたり、特に重要となるクラスと関数のみ、記載しています。

## はじめに
ExmentはPHPを使用したオープンソースシステムです。次のものを使用しています。

- フレームワーク：[Laravel](https://laravel.com/)
- 管理画面ライブラリ：[exment-admin-core](https://github.com/exceedone/exment-admin-core)(laravel-admin / open-adminをベースとしたライブラリ)
※Exment v6.x以前では、管理画面ライブラリに[laravel-admin](https://github.com/z-song/laravel-admin)を使用しています。

そのため、これらの関数やモデルは、すべて使用できます。

ただしExmentには、主にカスタムテーブルを実現するために、通常のLaravelのEloquentとは異なる、特殊な書き方が必要な箇所があります。
また、開発しやすくするための関数なども定義しています。
このページでは、Exmentで独自に定義している関数を説明します。


## ModelBase / モデルの基底クラス
各モデルの基底クラスです。

- namespace Exceedone\Exment\Model
- extends Illuminate\Database\Eloquent\Model

### プロパティ

| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| id | string(整数) | ID |
| created_user_id | string(整数) | データを作成したユーザーのID（カスタムデータ「ユーザー」のID） |
| updated_user_id | string(整数) | データを更新したユーザーのID（カスタムデータ「ユーザー」のID） |
| created_user | string | データを作成したユーザーの名前 |
| updated_user | string | データを更新したユーザーの名前 |
| created_user_value | CustomValue(user) | データを作成したユーザーのインスタンス |
| updated_user_value | CustomValue(user) | データを更新したユーザーのインスタンス |



## LoginUser / ログインユーザークラス
ログインユーザー情報です。

- namespace Exceedone\Exment\Model
- extends Exceedone\Exment\Model\ModelBase

### プロパティ

| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| id | string(整数) | ログインユーザーテーブルのID |
| base_user_id | string(整数) | カスタムデータ「ユーザー」のID。<br/><span class="red">※画面の作成ユーザーID、更新ユーザーIDなどは、すべてこちらのIDを使用</span> |
| user_code | string | ユーザーコード |
| user_name | string | ユーザー表示名 |
| email | string | Eメールアドレス |
| display_avatar | string | ユーザーアバター(未設定の場合、デフォルトのアバター) |
| login_type | string | ログインプロバイダ種類。<br/>pure:通常<br/>oauth:OAuth2認証<br/>saml:SAML認証<br/>ldap:LDAP認証 |
| login_provider | string | ログインプロバイダ名。通常のログイン以外で設定される。google、githubなど |



### 関数一覧

#### \Exment::user()
ログインしているユーザー情報を取得します。  
※LoginUserの関数ではありませんが、便宜上ここに記載しています。

##### 引数
なし

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| ?LoginUser | ログインしていれば、ログインユーザー情報。未ログインの場合はnull |

##### 使用例

~~~ php
$login_user = \Exment::user();
\Log::debug($login_user->user_code); //Ex. admin
\Log::debug($login_user->user_name); //Ex. Administrator
\Log::debug($login_user->email); //Ex. admin@admin.admin
~~~

---

#### getUserId
カスタムデータ「ユーザー」のIDを返します。

##### 引数
なし

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| string(整数) | カスタムデータ「ユーザー」のID |

##### 使用例

~~~ php
use Exceedone\Exment\Model\CustomTable;

$login_user = \Exment::user();
\Log::debug($login_user->getUserId()); //Ex.1
~~~

---


### 補足：idとbase_user_idについて
Exmentでは、ユーザーに関するDBテーブルとして、「カスタムデータの『ユーザー(user)』」テーブルと「ログインユーザー(login_users)」テーブルの2つがあります。  
主に、以下のような特徴があります。

- **「カスタムデータの『ユーザー(user)』」テーブル**
    - ユーザーコード・ユーザー名・Eメールアドレスを持つ
    - 画面では、URL「/data/user」で管理
    - APIから一覧取得可

- **「ログインユーザー(login_users)」テーブル**
    - ログインプロバイダ種類(デフォルト、LDAP、OAuthなど)、パスワード、アバターなどの情報を持つ<br/>(※ユーザーコード・ユーザー名・Eメールアドレス情報は、Laravelの関数で、プログラムで取得)
    - 画面では、URL「/loginuser」で管理
    - APIから一覧取得不可。自分のログイン情報のみ取得可能
    - 「カスタムデータの『ユーザー(user)』のID」をbase_user_id列に持つ。1:nの関係

#### 2つのテーブルのIDがずれる場合
**複数のログイン方法を設定している場合、「カスタムデータの『ユーザー(user)』」テーブルと、「ログインユーザー(login_users)」テーブルのIDがずれる場合があります**。これは、以下のようなケースです。

##### 「カスタムデータの『ユーザー(user)』」テーブル
| ID | ユーザーコード | ユーザー名 | Eメールアドレス |
| ---- | ---- | ---- | ---- |
| 1 | admin | Administrator | admin@admin.admin |
| 2 | user1 | User1 | user1@user1.user1 |

##### 「ログインユーザー(login_users)」テーブル
| ID | base_user_id | login_type | login_provider | ※補足 |
| ---- | ---- | ---- | ---- | ---- |
| 1 | 1 | pure | - | adminユーザーが、通常のログイン方法でログイン |
| 2 | 1 | oauth | google | adminユーザーが、GoogleによるOAuthでログイン |
| 3 | 1 | ldap | ad | adminユーザーが、LDAPによるログイン |
| 4 | 2 | pure | - | user1ユーザーが、通常のログイン方法でログイン |

このような場合、$login_user->idと、$login_user->getUserId()のIDが異なってきます。  

~~~ php
// 例：adminユーザーが、LDAPでログインした場合

$login_user = \Exment::user();
\Log::debug($login_user->id); //Ex.3
\Log::debug($login_user->getUserId()); //Ex.1
~~~

なお、<span class="red">※画面の作成ユーザーID、更新ユーザーIDなどは、すべてgetUserId()を使用しています。</span>そのため、プラグインなどでユーザーIDを取得する場合、すべてgetUserId()を使用してください。


## CustomTable / カスタムテーブル
カスタムテーブルのクラスです。

- namespace Exceedone\Exment\Model
- extends Exceedone\Exment\Model\ModelBase

### プロパティ

| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| table_name | string | テーブル名(英数字) |
| table_view_name | string | テーブル表示名 |
| description | string | 説明文 |


### プロパティ(hasMany)
LaravelのHasManyオブジェクトとして定義しているプロパティ一覧です。

| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| custom_columns | CustomColumn | カスタム列 |
| custom_forms | CustomForm | フォーム |
| custom_views | CustomView | ビュー |
| custom_operations | CustomOperation | 一括更新 |
| notifies | Notify | 通知 |
| custom_relations | CustomRelation | (そのテーブルが親となる)リレーション |
| child_custom_relations | CustomRelation | (そのテーブルが子となる)リレーション |

### 関数一覧


#### (static)getEloquent
カスタムテーブルのオブジェクトを取得します。  
キーとなる$objには、id、table_name、CustomTable、CustomColumn、CustomValueを使用できます。  
同じリクエストの中で一度取得したカスタムテーブルはメモリーに保持されるため、何度呼び出してもデータベースへの問い合わせは増えません。

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $obj | mixed | 取得したいテーブルのキー値（id、table_name、CustomTable、CustomColumn、CustomValue） |
| $withs | array | あわせて読み込むリレーション名の配列。初期値は空の配列 |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| CustomTable or null | 取得したカスタムテーブル。見つからない場合はnull |

##### 使用例

~~~ php
use Exceedone\Exment\Model\CustomTable;

$info = CustomTable::getEloquent('information');
\Log::debug($info->table_name); // information

$user = CustomTable::getEloquent(4);
\Log::debug($user->table_view_name); // user
~~~

---

#### getValueModel
カスタムデータのモデルを取得します。  
※カスタムデータのModelは、クラスCustomValueを元とし、そのクラスを継承した動的なクラス名によって、インスタンス化されます。

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $id | string,int,CustomValue | 特定のカスタムデータを取得したい場合、そのid。省略した場合(null)は、新しい空のモデルを返します。CustomValueを渡した場合は、そのまま返します。初期値はnull |
| $withTrashed | bool | 削除済みのデータも取得したい場合はtrue。初期値はfalse |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| CustomValue or null | カスタムデータ(を継承した、動的なクラス)のオブジェクト。$idを指定してデータが見つからない場合はnull |

##### 使用例

~~~ php
use Exceedone\Exment\Model\CustomTable;

// 1.お知らせのデータを取得するためのクエリ作成
$info = CustomTable::getEloquent('information');
$query = $info->getValueModel()->query();
// $queryに対し、データベースのクエリビルダを記述していく

// 2.お知らせデータのIDが1のデータを取得する
$value = $info->getValueModel(1);
\Log::debug($value->getValue('title')); // Exmentへようこそ！
\Log::debug($value->getValue('body')); // Exmentは、かんたん、お手頃なデータ管理Webシステムです。 ・・・・

~~~

---

#### getSearchEnabledColumns
検索可能なカスタム列一覧を取得します。

##### 引数
なし

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| Collection(CustomColumn) | カスタム列オブジェクト一覧 |

##### 使用例

~~~ php
use Exceedone\Exment\Model\CustomTable;

$info = CustomTable::getEloquent('information');
return $info->getSearchEnabledColumns();

~~~

---

#### getOption
カスタムテーブルのオプション設定を取得します。  

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $key | string | 取得する設定のキー。color、icon、search_enabledなど |
| $default | mixed | キー値が存在しなかった場合の既定値。指定しない場合はnull |


##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| mixed | カスタムテーブルのオプション値 |

##### 使用例

~~~ php
use Exceedone\Exment\Model\CustomTable;

$info = CustomTable::getEloquent('information');
\Log::debug($info->getOption('icon')); //fa-exclamation

~~~

---

#### hasPermission
ログインユーザーが、そのテーブルにアクセスする権限を持っているかどうかを判定します。  


##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $role_key | \Exceedone\Exment\Enums\Permission | 判定するパーミッションのキー。初期値はAVAILABLE_VIEW_CUSTOM_VALUE（カスタムテーブルの表示権限） |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| bool | 権限があればtrue、なければfalse |

##### 使用例

~~~ php

use Exceedone\Exment\Model\CustomTable;
use Exceedone\Exment\Enums\Permission;

// ログインユーザーが、「契約」テーブルに表示権限があるかどうかの判定
\Log::debug(CustomTable::getEloquent('contract')->hasPermission());

// ログインユーザーが、「売上」テーブルに編集権限があるかどうかの判定
\Log::debug(CustomTable::getEloquent('sale')->hasPermission(Permission::AVAILABLE_EDIT_CUSTOM_VALUE));

~~~

---

#### hasPermissionData
ログインユーザーが、指定のテーブルの指定のidを表示する権限を持っているかどうかを判定します。  

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $id | string,int | 対象のcustom_valueのid |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| bool | 権限があればtrue、なければfalse |

##### 使用例

~~~ php

use Exceedone\Exment\Model\CustomTable;
use Exceedone\Exment\Enums\Permission;

// ログインユーザーが、「契約」テーブルのid3のデータに表示権限があるかどうかの判定
\Log::debug(CustomTable::getEloquent('contract')->hasPermissionData(3));

~~~

---

#### hasPermissionEditData
ログインユーザーが、指定のテーブルの指定のidを編集する権限を持っているかどうかを判定します。  

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $id | string,int | 対象のcustom_valueのid |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| bool | 権限があればtrue、なければfalse |

##### 使用例

~~~ php

use Exceedone\Exment\Model\CustomTable;
use Exceedone\Exment\Enums\Permission;

// ログインユーザーが、「売上」テーブルのid5のデータに編集権限があるかどうかの判定
\Log::debug(CustomTable::getEloquent('sale')->hasPermissionEditData(5));

~~~


## CustomColumn / カスタム列
カスタム列のクラスです。

- namespace Exceedone\Exment\Model
- extends Exceedone\Exment\Model\ModelBase

### プロパティ

| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| column_name | string | カラム名(英数字) |
| column_view_name | string | カラム表示名 |
| required | bool | 必須列かどうか |
| index_enabled | bool | 検索インデックス列かどうか |
| unique | bool | ユニーク列かどうか |


### プロパティ(hasMany)
LaravelのHasManyオブジェクトとして定義しているプロパティ一覧です。

| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| custom_form_columns | CustomFormColumn | フォーム列 |
| custom_view_columns | CustomViewColumn | ビュー列 |


### プロパティ(belongsTo)
LaravelのbelongsToオブジェクトとして定義しているプロパティ一覧です。

| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| custom_table | CustomTable | カスタムテーブル |


### 関数一覧

#### (static)getEloquent
カスタム列オブジェクトを取得します。  
キーとなる$column_objには、id、column_name、CustomColumnを使用できます。  
同じリクエストの中で一度取得したカスタム列はメモリーに保持されるため、何度呼び出してもデータベースへの問い合わせは増えません。

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $column_obj | mixed | 取得を行いたいキー値（id、column_name、CustomColumn） |
| $table_obj | mixed | $column_objをcolumn_name指定した場合、テーブルを絞り込むために、対象のカスタムテーブルのid、table_name、CustomTableなど |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| CustomColumn | 取得したカスタム列の情報 |

##### 使用例

~~~ php
use Exceedone\Exment\Model\CustomTable;
use Exceedone\Exment\Model\CustomColumn;

// 「お知らせ」テーブルの「タイトル」列の情報を、カスタム列のIDを指定して取得
$column = CustomColumn::getEloquent(45);
\Log::debug($column->column_name); // title

// 「お知らせ」テーブルの「本文」列の情報を、カスタム列名を指定して取得。
// 列名は別テーブルでも使用している可能性があるため、テーブル情報も引数に必要
$column = CustomColumn::getEloquent('body', 'information');
\Log::debug($column->column_view_name); // 列表示名
~~~

---


#### getIndexColumnName
検索インデックスを有効にした列について、データベース上のインデックス用の列（仮想列）の名前を取得します。クエリでこの列を条件にすると、インデックスを使って検索できます。

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $alterColumn | bool | 仮想列がデータベースにない場合に、仮想列を作成するかどうか。初期値はtrue |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| string | 仮想列の名前（「column_」＋列のsuuid） |

##### 使用例

~~~ php
use Exceedone\Exment\Model\CustomTable;
use Exceedone\Exment\Model\CustomColumn;

// 「お知らせ」テーブルの「タイトル」が「Exment」ではじまる列の検索
$info = CustomTable::getEloquent('information');
$title = CustomColumn::getEloquent('title', $info);

$query = $info->getValueModel()->query();
$query->where($title->getIndexColumnName(), 'LIKE', 'Exment%')
    ->get();
~~~

---





## CustomValue / カスタムデータ
カスタムデータのクラスです。  
※このクラスは抽象クラスです。このクラスをbaseとし、各カスタムテーブルごとに、クラスが動的に生成されます。
各テーブルごとのカスタムデータクラスを取得したい場合は、[CustomTableクラスのgetValueModel](#getvaluemodel)をご覧ください。

- namespace Exceedone\Exment\Model
- extends Exceedone\Exment\Model\ModelBase

### プロパティ

| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| parent_type | string | そのデータに親テーブルがある場合、親テーブル名 |
| parent_id | int | そのデータに親テーブルがある場合、親テーブルのカスタムデータのid |
| label | string | そのデータを画面表示するときの見出し |


### プロパティ(belongsTo)
LaravelのbelongsToオブジェクトとして定義しているプロパティ一覧です。

| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| custom_table | CustomTable | カスタムテーブル |


### 関数一覧

#### notify
そのカスタムデータの通知を実行します。

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $notifySavedType | \Exceedone\Exment\Enums\NotifySavedType | 通知の種類 |

##### 戻り値
なし

##### 使用例

~~~ php
use Exceedone\Exment\Model\CustomTable;

// データ作成時の通知を、お知らせテーブルのid1のデータに対し実行
CustomTable::getEloquent('information')
    ->getValueModel(1)
    ->notify(\Exceedone\Exment\Enums\NotifySavedType::CREATE);
~~~

---

#### getValue
指定したカスタム列をキーとして、保存している値を取得します。  
※引数$valueTypeの内容によって、戻り値の型や内容が異なります。  
例えば、カスタム列種類が「選択肢 (他のテーブルの値一覧から選択)」で$valueTypeがfalseのときは、選択したデータのオブジェクトを返します。  
**※カスタム列種類ごとの戻り値は、[カスタム列リファレンス](/ja/column_reference)をご覧ください。**  

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $column | CustomColumn,string,int | CustomColumnのインスタンス,column_name,idのいずれか。column_nameをカンマ区切りで並べると(例：'client,client_name')、選択肢(他のテーブル)の参照先の値をたどって取得します |
| $valueType | bool or \Exceedone\Exment\Enums\ValueType | 戻り値の形式です。 <br />・省略、false、ValueType::VALUEのいずれか：valueを返します  <br /> ・true、ValueType::TEXTのいずれか：textを返します <br />・ValueType::HTML ： htmlを返します <br />・ValueType::PURE_VALUE ： pureValueを返します <br /><br />※pureValue、value、text、htmlの内容は[カスタム列リファレンス](/ja/column_reference)をご覧ください。 |
| $options | array | 取得方法のオプション |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| mixed | 指定した列の、カスタムデータの値 |


##### 使用例

~~~ php
use Exceedone\Exment\Model\CustomTable;
use Exceedone\Exment\Enums\ValueType;

// お知らせテーブルのid1のデータを取得
$value = CustomTable::getEloquent('information')->getValueModel(1);

$title = $value->getValue('title');  // Exmentへようこそ！
$priority = $value->getValue('priority');  // 3
$priority = $value->getValue('priority', ValueType::TEXT); // 通常 
~~~

---

#### setValue
指定したカスタム列をキーとして、値を代入します。  
※Exmentでは、カスタムデータに入力した値を、データベースの"value"列にjson型で保存します。  
CustomValueインスタンスでは、このvalueプロパティは連想配列にキャストされています。  
この関数は、value列の指定したキーに値を代入します。  
※そのテーブルにないカスタム列名を指定した場合、その値は無視されます。  
※値のチェック(バリデーション)は行いません。チェックしてから代入したい場合は、[setValueStrictly](#setvaluestrictly)を使用してください。

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $key | string,array | カスタム列名。「カスタム列名 => 値」の配列を渡すと、まとめて代入します |
| $val | mixed | 代入する値($keyが文字列の場合)。初期値はnull |
| $forgetIfNull | bool | $valがnullの場合、連想配列からキーを削除するかどうか。初期値はfalse |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| CustomValue | CustomValueインスタンス自身(メソッドチェーンに使えます) |


##### 使用例

~~~ php
use Exceedone\Exment\Model\CustomTable;

// お知らせテーブルのid1のデータを取得
$value = CustomTable::getEloquent('information')->getValueModel(1);

// 更新してデータベースに保存
$value->setValue('title', 'タイトル更新');
$value->save();
~~~

---

#### setValueStrictly

> 3.4.3より実装

指定したカスタム列と値の配列を、オブジェクトに代入します。  
※値を代入する前に、バリデーション(値のチェック)を行います。  
バリデーションエラーが発生した場合、\Illuminate\Validation\ValidationExceptionが発生します。  


##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $list | array | カスタム列名をキー、代入値を値とした配列 |
| $forgetIfNull | bool | $valがnullの場合、連想配列からキーを削除するかどうか。初期値はfalse |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| CustomValue | CustomValueインスタンス自身(メソッドチェーンに使えます) |


##### 使用例

~~~ php
use Exceedone\Exment\Model\CustomTable;
use Illuminate\Validation\ValidationException;

// テーブル"foo"のid1のデータを取得
$value = CustomTable::getEloquent('foo')->getValueModel(1);

try{
    // オブジェクトに値をセット。「カスタム列名 => 値」の配列
    $value->setValueStrictly(['value1' => '値1', 'value2' => 2]);
    //更新してデータベースに保存
    $value->save();
}
// バリデーションエラーが発生した場合
catch(ValidationException $ex){
    // エラー内容の取得
    $messages = $ex->validator->getMessages();
}

~~~

---



#### getLabel
カスタムデータの見出し文字列を取得します。  
※一度取得した見出しはインスタンスに保持され、2回目以降は同じ値を返します。

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $label_columns | string,null | 見出しの書式。[パラメータ変数](/ja/params)を使った文字列で指定します(例：'${value:code} ${value:name}')。省略した場合(null)は、テーブルの[見出し表示列](/ja/table?id=見出し表示列設定)の設定を使用します。初期値はnull |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| string | カスタムデータの見出し文字列 |

##### 使用例

~~~ php
use Exceedone\Exment\Model\CustomTable;

// お知らせテーブルのid1のデータを取得
$value = CustomTable::getEloquent('information')->getValueModel(1);

$label = $value->getLabel();  // Exmentへようこそ！
~~~

---

#### getUrl
カスタムデータのページへリンクするURLを取得します。  


##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $options | array | 取得方法を指定する連想配列です。 <br />tag : aタグとして取得したい場合true。初期値はfalse<br />list : 一覧ページとして取得したい場合true。初期値はfalse<br />icon : アイコンを追加したい場合、font-awesomeのクラス名   |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| string | URLもしくはタグ |

##### 使用例

~~~ php
use Exceedone\Exment\Model\CustomTable;

// お知らせテーブルのid1のデータを取得
$value = CustomTable::getEloquent('information')->getValueModel(1);

$value->getUrl(); // http://localhost/data/information/1
$value->getUrl(['tag' => true]); // <a href="http://localhost/data/information/1">Exmentへようこそ！</a>

~~~






## NotifyService / 通知サービス
通知を送るときに使うサービスです。

- namespace Exceedone\Exment\Services


### 関数一覧


#### (static)notifyMail
メールで通知します。


##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $params | array | 通知パラメータ。キーと説明は以下のとおりです |
| $params['prms'] | array | 件名と本文で置き換える、キー・値の配列 |
| $params['user'] | CustomValue(user) or string | メール送信先のユーザーオブジェクト、もしくはメールアドレス |
| $params['custom_value'] | CustomValue | メール送信対象のカスタムデータ |
| $params['mail_template'] | MailTemplate or string or id | 通知テンプレート情報 |
| $params['subject'] | string | 件名 |
| $params['body'] | string | 本文 |
| $params['to'] | string | メール送信先。複数の場合はカンマ区切り |
| $params['cc'] | string | メールCC。複数の場合はカンマ区切り |
| $params['bcc'] | string | メールBCC。複数の場合はカンマ区切り |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| Exceedone\Exment\Notifications\SenderBase | 送信に使用した送信オブジェクト |


##### 使用例

~~~ php
    use Exceedone\Exment\Model\CustomTable;
    use Exceedone\Exment\Services\NotifyService;

    // 例1 シンプルなメール送信
    NotifyService::notifyMail([
        'subject' => 'テスト',
        'body' => '本文です',
        'to' => 'user@example.com',
        'cc' => 'user1@example.com,user2@example.com',
        'bcc' => 'user3@example.com,user4@example.com',
    ]);
    

    // 例2 通知テンプレート使用
    $mail_template = CustomTable::getEloquent('mail_template')->getValueModel()->where('value->mail_key_name', 'foobar')->first();
    NotifyService::notifyMail([
        'mail_template' => $mail_template,
        'to' => 'user1@example.com',
    ]);
    

    // 例3 パラメータ置き換え
    NotifyService::notifyMail([
        'subject' => 'テスト ${prms1} ${prms2}',
        'body' => '本文です。${prms3} ${prms4}',
        'to' => 'user@example.com',
        'prms' => [
            'prms1' => 'AAA',
            'prms2' => 'BBB',
            'prms3' => 'CCC',
            'prms4' => 'DDD',
        ],
    ]);

    
    // 例4 カスタムデータでパラメータ置き換え
    $custom_value = CustomTable::getEloquent('contract')->getValueModel()->first();
    NotifyService::notifyMail([
        'subject' => 'テスト',
        'body' => '本文です。${value:contract_code}', // $custom_valueのcontract_codeの値で置き換え
        'custom_value' => $custom_value,
        'to' => 'user@example.com',
    ]);
~~~

---




#### (static)notifyNavbar
画面右上のヘッダーに通知を表示します。


##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $params | array | 通知パラメータ。キーと説明は以下のとおりです |
| $params['prms'] | array | 件名と本文で置き換える、キー・値の配列 |
| $params['user'] | CustomValue(user) | 通知送信先のユーザーオブジェクト |
| $params['custom_value'] | CustomValue | 通知対象のカスタムデータ |
| $params['mail_template'] | MailTemplate or string or id | 通知テンプレート情報 |
| $params['subject'] | string | 件名 |
| $params['body'] | string | 本文 |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| Exceedone\Exment\Notifications\SenderBase | 送信に使用した送信オブジェクト |


##### 使用例

~~~ php
    use Exceedone\Exment\Model\CustomTable;
    use Exceedone\Exment\Services\NotifyService;

    // 例1 ユーザーID1のユーザーに、シンプルな通知
    $user = CustomTable::getEloquent('user')->getValueModel()->find(1);
    NotifyService::notifyNavbar([
        'subject' => 'テスト',
        'body' => '本文です',
        'user' => $user,
    ]);
    

    // 例2 通知テンプレート使用
    $user = CustomTable::getEloquent('user')->getValueModel()->find(1);
    $mail_template = CustomTable::getEloquent('mail_template')->getValueModel()->where('value->mail_key_name', 'foobar')->first();
    NotifyService::notifyNavbar([
        'mail_template' => $mail_template,
        'user' => $user,
    ]);
    

    // 例3 パラメータ置き換え
    $user = CustomTable::getEloquent('user')->getValueModel()->find(1);
    NotifyService::notifyNavbar([
        'subject' => 'テスト ${prms1} ${prms2}',
        'body' => '本文です。${prms3} ${prms4}',
        'user' => $user,
        'prms' => [
            'prms1' => 'AAA',
            'prms2' => 'BBB',
            'prms3' => 'CCC',
            'prms4' => 'DDD',
        ],
    ]);

    
    // 例4 カスタムデータでパラメータ置き換え
    $user = CustomTable::getEloquent('user')->getValueModel()->find(1);
    $custom_value = CustomTable::getEloquent('contract')->getValueModel()->first();
    NotifyService::notifyNavbar([
        'subject' => 'テスト',
        'body' => '本文です。${value:contract_code}', // $custom_valueのcontract_codeの値で置き換え
        'custom_value' => $custom_value,
        'user' => $user,
    ]);
~~~

---




#### (static)notifySlack
Slackに通知を送信します。


##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $params | array | 通知パラメータ。キーと説明は以下のとおりです |
| $params['webhook_url'] | string | WebHookのURL |
| $params['webhook_name'] | string | Slackに投稿する名前 |
| $params['webhook_icon'] | string | Slackに投稿するアイコン |
| $params['prms'] | array | 件名と本文で置き換える、キー・値の配列 |
| $params['custom_value'] | CustomValue | 通知対象のカスタムデータ |
| $params['mail_template'] | MailTemplate or string or id | 通知テンプレート情報 |
| $params['subject'] | string | 件名 |
| $params['body'] | string | 本文 |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| Exceedone\Exment\Notifications\SenderBase | 送信に使用した送信オブジェクト |

※安全のため、Exmentのサーバー自身や社内ネットワークのアドレス(プライベートIPなど)へのWebHookは送信されず、ログに警告が記録されます。このようなホストに送信したい場合は、.envのEXMENT_NOTIFY_WEBHOOK_ALLOW_HOSTSにホスト名を追加してください。


##### 使用例

~~~ php
    use Exceedone\Exment\Model\CustomTable;
    use Exceedone\Exment\Services\NotifyService;

    // 例1 Slackにシンプルな通知
    NotifyService::notifySlack([
        'webhook_url' => 'https://hooks.slack.com/services/XXXXX/YYYY',
        'subject' => 'テスト',
        'body' => '本文です',
    ]);
    

    // 例2 通知テンプレート使用
    $mail_template = CustomTable::getEloquent('mail_template')->getValueModel()->where('value->mail_key_name', 'foobar')->first();
    NotifyService::notifySlack([
        'webhook_url' => 'https://hooks.slack.com/services/XXXXX/YYYY',
        'mail_template' => $mail_template,
    ]);
    

    // 例3 パラメータ置き換え
    NotifyService::notifySlack([
        'webhook_url' => 'https://hooks.slack.com/services/XXXXX/YYYY',
        'subject' => 'テスト ${prms1} ${prms2}',
        'body' => '本文です。${prms3} ${prms4}',
        'prms' => [
            'prms1' => 'AAA',
            'prms2' => 'BBB',
            'prms3' => 'CCC',
            'prms4' => 'DDD',
        ],
    ]);

    
    // 例4 カスタムデータでパラメータ置き換え
    $custom_value = CustomTable::getEloquent('contract')->getValueModel()->first();
    NotifyService::notifySlack([
        'webhook_url' => 'https://hooks.slack.com/services/XXXXX/YYYY',
        'subject' => 'テスト',
        'body' => '本文です。${value:contract_code}', // $custom_valueのcontract_codeの値で置き換え
        'custom_value' => $custom_value,
    ]);
~~~

---








#### (static)notifyTeams
Microsoft Teamsに通知を送信します。


##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $params | array | 通知パラメータ。キーと説明は以下のとおりです |
| $params['webhook_url'] | string | WebHookのURL |
| $params['prms'] | array | 件名と本文で置き換える、キー・値の配列 |
| $params['custom_value'] | CustomValue | 通知対象のカスタムデータ |
| $params['mail_template'] | MailTemplate or string or id | 通知テンプレート情報 |
| $params['subject'] | string | 件名 |
| $params['body'] | string | 本文 |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| Exceedone\Exment\Notifications\SenderBase | 送信に使用した送信オブジェクト |

※安全のため、Exmentのサーバー自身や社内ネットワークのアドレス(プライベートIPなど)へのWebHookは送信されず、ログに警告が記録されます。このようなホストに送信したい場合は、.envのEXMENT_NOTIFY_WEBHOOK_ALLOW_HOSTSにホスト名を追加してください。


##### 使用例

~~~ php
    use Exceedone\Exment\Model\CustomTable;
    use Exceedone\Exment\Services\NotifyService;

    // 例1 Teamsにシンプルな通知
    NotifyService::notifyTeams([
        'webhook_url' => 'https://outlook.office.com/webhook/XXXXX/YYYYYY',
        'subject' => 'テスト',
        'body' => '本文です',
    ]);
    

    // 例2 通知テンプレート使用
    $mail_template = CustomTable::getEloquent('mail_template')->getValueModel()->where('value->mail_key_name', 'foobar')->first();
    NotifyService::notifyTeams([
        'webhook_url' => 'https://outlook.office.com/webhook/XXXXX/YYYYYY',
        'mail_template' => $mail_template,
    ]);
    

    // 例3 パラメータ置き換え
    NotifyService::notifyTeams([
        'webhook_url' => 'https://outlook.office.com/webhook/XXXXX/YYYYYY',
        'subject' => 'テスト ${prms1} ${prms2}',
        'body' => '本文です。${prms3} ${prms4}',
        'prms' => [
            'prms1' => 'AAA',
            'prms2' => 'BBB',
            'prms3' => 'CCC',
            'prms4' => 'DDD',
        ],
    ]);

    
    // 例4 カスタムデータでパラメータ置き換え
    $custom_value = CustomTable::getEloquent('contract')->getValueModel()->first();
    NotifyService::notifyTeams([
        'webhook_url' => 'https://outlook.office.com/webhook/XXXXX/YYYYYY',
        'subject' => 'テスト',
        'body' => '本文です。${value:contract_code}', // $custom_valueのcontract_codeの値で置き換え
        'custom_value' => $custom_value,
    ]);
~~~

---


## File / ファイル管理クラス
Exmentにアップロードされた各種ファイル（ファイル列や画像列のファイル、添付ファイル、アバター画像など）を管理するクラスです。

- namespace Exceedone\Exment\Model
- extends Exceedone\Exment\Model\ModelBase

### プロパティ

| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| uuid | string | ファイルを管理する一意な文字列です。元のファイル名は重複する可能性があるため、Exmentではすべてのファイルにuuidを付与しています。 |
| file_type | string | ファイルの種類（1：カスタム列、2：添付ファイル、3：アバター、4：システム、5：フォーム画像、6：公開フォーム、8：帳票の発行元のロゴ・印影）。値は\Exceedone\Exment\Enums\FileTypeの定数です。7と50～99はExment SaaSやプラグイン用に予約されています |
| local_dirname | string | ファイルが保存されているディレクトリの名前 |
| local_filename | string | 保存されているファイル名（通常はuuid＋拡張子） |
| filename | string | アップロードした時点の本来のファイル名 |
| parent_type | string | ファイルが紐づいているCustomTableの名前 |
| parent_id | string | ファイルが紐づいているCustomValueのID |
| custom_column_id | integer | ファイルが紐づいているCustomColumnのID |
| custom_form_column_id | integer | ファイルが紐づいているCustomFormColumnのID |
| path | string | 保存されているファイルのパス。フルパスではなくアップロードストレージからの相対パスです。 |
| extension | string | ファイルの拡張子 |



### 関数一覧

#### (static)getUrl
ファイルにアクセスするためのURLを返します。

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $path | string | ファイルの相対パス、またはuuid |
| $options | array | 取得方法を指定する連想配列です。 <br />asApi : APIのURLを取得したい場合true。初期値はfalse  |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| string or null | ファイルのURL。ファイルが見つからない場合はnull |

##### 使用例

~~~ php
use Exceedone\Exment\Model\CustomTable;
use Exceedone\Exment\Model\File;

// テストテーブルのid1のデータを取得
$value = CustomTable::getEloquent('test')->getValueModel(1);
// ファイル列の値を取得（ファイル列や画像列には相対パスが格納されている）
$file_path = $value->getValue('file');
// URLを取得
$url = File::getUrl($file_path);
~~~

---

#### (static)storeAs
ファイルコンテンツをストレージに保存し、ファイル管理テーブルにデータを追加します。

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $file_type | string,null | ファイルの種類（FileTypeの定数。詳細はプロパティ参照） |
| $content | mixed | ファイルコンテンツ。UploadedFileや文字列（ファイルに書き込む内容）などを指定できます。 |
| $dirname | string | ファイルを保存するディレクトリの名前 |
| $name | string | 画面の表示やダウンロードで使うファイル名（filenameとして保存されます） |
| $options | array | 保存時のオプションを指定する連想配列です。<br />override : 同じディレクトリに同じファイル名のファイルがあるとき、そのファイルを上書きする場合true。初期値はfalse(常に新しいファイルとして保存)<br />options : ファイル管理テーブルのoptions列に保存する値 |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| File | ファイル管理テーブルに追加したデータのインスタンス |

##### 使用例
※saveCustomValue、saveDocumentModelを参照。

---

#### saveCustomValue
ファイル管理テーブルのデータにCustomValueの情報を付加して、保存します。  
※$custom_columnを指定した場合、同じデータの同じ列に紐づいていた古いファイルは削除されます（洗い替え）。古いファイルを残したい場合は、saveCustomValueAndColumn($custom_value_id, $custom_column, $custom_table, false)を使用してください。

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $custom_value_id | string,int | CustomValueのID |
| $custom_column | CustomColumn,string,int,null | ファイル種類がカスタム列の場合に、CustomColumnのインスタンス／カスタム列のID／列名(英数字)。初期値はnull |
| $custom_table | CustomTable | CustomTableのインスタンス。初期値はnull。$custom_value_idを渡すときは、必ず指定してください |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| File | ファイル管理テーブルのインスタンス自身 |

##### 使用例

~~~ php
use Exceedone\Exment\Model\CustomTable;
use Exceedone\Exment\Model\CustomColumn;
use Exceedone\Exment\Model\File;
use Exceedone\Exment\Enums\FileType;

// テストテーブルを取得
$custom_table = CustomTable::getEloquent('test');
// テストテーブルのid=1のデータを取得
$custom_value = $custom_table->getValueModel(1);
// テストテーブルのfile列を取得
$file_column = CustomColumn::getEloquent('file', $custom_table);
// 文字列「hogehoge」を「hoge.txt」という名前でストレージに保存。ファイル管理テーブルにデータを追加して、テストテーブルのid=1のデータのfile列と紐づける
$file = File::storeAs(FileType::CUSTOM_VALUE_COLUMN, 'hogehoge', $custom_table->table_name, 'hoge.txt')
    ->saveCustomValue(1, $file_column, $custom_table);

// テストテーブルのid=1のデータのfile列を更新する
$custom_value->setValue('file', $file->path);
$custom_value->save();
~~~

---


#### saveDocumentModel
ファイル管理テーブルのデータから、添付ファイルのドキュメント情報を作成します。ファイルを保存したあとに呼び出してください。

##### 引数
| 名前 | 種類 | 説明 |
| ---- | ---- | ---- |
| $custom_value | CustomValue | ドキュメントを紐づけるCustomValueインスタンス |
| $document_name | string | ドキュメントのファイル名 |

##### 戻り値
| 種類 | 説明 |
| ---- | ---- |
| CustomValue(document) | ドキュメントテーブルに追加したデータ(カスタムデータ)のインスタンス |

##### 使用例

~~~ php
use Exceedone\Exment\Model\CustomTable;
use Exceedone\Exment\Model\File;
use Exceedone\Exment\Enums\FileType;

// テストテーブルを取得
$custom_table = CustomTable::getEloquent('test');
// テストテーブルのid=1のデータを取得
$custom_value = $custom_table->getValueModel(1);

// 文字列「hogehoge」を「hoge.txt」という名前でストレージに保存。ファイル管理テーブルにデータを追加する
$file = File::storeAs(FileType::CUSTOM_VALUE_DOCUMENT, 'hogehoge', $custom_table->table_name, 'hoge.txt');
// ファイル管理テーブルのデータをテストテーブルのid=1のデータと紐づける
$file = $file->saveCustomValue(1, null, $custom_table);
// ドキュメント情報を作成する（テストテーブルのid=1のデータと紐づけ）
$document = $file->saveDocumentModel($custom_value, 'hoge.txt');
~~~

---



### 補足：ファイルの取り扱いについて
Exmentのカスタムデータでファイル列の情報を見ると、簡単な相対パスが設定されているだけです。  
実際のファイルはストレージに格納されています。そして、このストレージ上のファイルにアクセスするための情報やファイルの種類、どのカスタムデータに紐づけられているのか？を管理しているのがファイル管理テーブル(files)です。  
ファイル列や画像列にアップロードされたファイルの他、添付ファイル、アバター画像、システムのアイコンやロゴ等、様々なファイルを横断的に管理しています。（なお、添付ファイルは別途ドキュメントテーブルという独自のテーブルも利用しています）  
そのため、プラグインでファイル列にデータを設定したり、添付ファイルをつけたりする場合に、通常のフィールドよりも若干複雑な記述が必要になります。  
詳しくは上記「使用例」やサンプルプラグインをご覧ください。

## 次のページ
- [カスタム列リファレンス](/ja/column_reference)
- [プラグインリファレンス](/ja/plugin_reference)
- [開発者ガイド](/ja/developer)
