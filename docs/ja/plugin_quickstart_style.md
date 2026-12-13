# プラグイン(スタイル)
Exmentの画面上で、独自のスタイルシート(css)を読み込み、デザインを変更するプラグインです。

## 作成方法
ここではサンプルとして、サイト全体の文字色を赤色にするスタイルを作成します。  
![スタイル](img/plugin/plugin_style1.png)  

### config.json作成
- 以下のconfig.jsonファイルを作成します。  

~~~ json
{
    "plugin_name": "SetStyle",
    "uuid": "b5c0a5d2-2716-1937-98d0-b490c1ebc544",
    "plugin_view_name": "スタイルテスト",
    "description": "スタイルテスト",
    "author": "(Your Name)",
    "version": "1.0.0",
    "plugin_type": "style",
    "cdns": []
}
~~~

- plugin_nameは、半角英数で記入してください。
- uuidは、プラグインを識別するための文字列です。32文字とハイフンを合わせた、合計36文字です。ほかのプラグインと重複しない値を指定してください。  
次のURLなどで生成できます。  
https://www.famkruithof.net/uuid/uuidgen
- plugin_typeは、styleと記入してください。  
- (任意)cdnsは、関連ライブラリをCDNで読み込む場合に記入します。httpまたはhttpsで始まるフルパスを、配列で記載してください。

### cssファイル作成
- 以下のようなcssファイルを作成します。ファイル名は、半角英数であれば自由に付けられます。このサンプルでは、「style.css」としています。

~~~ css
/* style.css */
*{
    color:red !important;
}
~~~

- 作成したスタイルシートは、「public」フォルダー内に配置してください。  
スタイルシートは、拡張子が「css」であれば複数配置できます。関連ライブラリが必要な場合は、すべてフォルダー内に配置してください。  

### zipに圧縮
zipに圧縮します。  
zipファイル名は、「(plugin_name).zip」にしてください。  
- SetStyle.zip
    - config.json
    - publicフォルダー
        - style.css

### プラグインアップロード
作成したzipファイルを、[プラグイン](/ja/plugin)ページでアップロードしてください。

### 注意点
- アップロードしたcssファイルは、**画面の初回読み込み時に、すべて読み込まれます。**  
cssファイルが呼び出される順序は決まっていません（基本的には名前順ですが、jquery、bootstrap、adminLTEのcssよりは後になります）。
読み込み順序に依存しない書き方で実装してください。

- 各テーブルのデータ画面には、「custom_value_(テーブル名)」という名前のクラスが定義されています。  
特定のテーブルでのみスタイルを適用したい場合は、このクラス名で絞り込んでください。
※例：「ユーザー」画面の場合："custom_value_user"、「組織」画面の場合："custom_value_organization"


### サンプルプラグイン
[サンプルデザイン](https://github.com/exment-git/plugin-sample/tree/main/style/SetStyle)
