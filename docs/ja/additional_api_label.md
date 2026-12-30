# APIで、label列を追加する
APIでデータの一覧を取得するときや、データを新規作成・更新するときに、結果に"label"列を追加できます。このページでは、その設定方法を説明します。

- "label"列は、データの[見出し表示列設定](/ja/table#見出し表示列設定)で決まる文言です。検索バーの候補や、選択肢の一覧に表示されます。
- 設定方法は2つあります。下記の「方法1」(全APIで追加)または「方法2」(そのリクエストのみ追加)をご覧ください。

> v3.1.1以前は、既定でlabel列を表示していましたが、パフォーマンス改善のため、現在は既定では取得しません。  
label列を取得したい場合は、このページの設定を行ってください。

### label設定を行った場合(一部抜粋)

~~~
{
    "data": [
        {
            "id": 1,
            "suuid": "16fc14bdcea8eef51303",
            "parent_type": null,
            "parent_id": null,
            "value": {
                "user_code": "admin",
                "user_name": "admin",
                "email": "admin@admin.admin"
            },
            "created_at": "2020-02-22 23:43:59",
            "updated_at": "2020-02-22 23:43:59",
            "deleted_at": null,
            "deleted_user_id": null,
            "created_user_id": null,
            "updated_user_id": null,
            "label": "admin"
        }
    ]
}
~~~

### label設定を行わない場合(一部抜粋)

~~~
{
    "data": [
        {
            "id": 1,
            "suuid": "16fc14bdcea8eef51303",
            "parent_type": null,
            "parent_id": null,
            "value": {
                "user_code": "admin",
                "user_name": "admin",
                "email": "admin@admin.admin"
            },
            "created_at": "2020-02-22 23:43:59",
            "updated_at": "2020-02-22 23:43:59",
            "deleted_at": null,
            "deleted_user_id": null,
            "created_user_id": null,
            "updated_user_id": null
        }
    ]
}
~~~


### 方法1：.envファイルに追加
すべてのAPIで、label列を追加します。  
.envファイルに、以下を追加してください。

~~~
EXMENT_API_APPEND_LABEL=true
~~~

書いたあと、`php artisan config:cache` を実行します（[書きかえを反映する](/ja/config?id=書きかえを反映する)）。

### 方法2 ： リクエスト値に「label=1」追加
そのリクエストのみ、label列を追加します。  
API の実行時に、「label=1」を追加してください。追加する場所は、次のとおりです。

| 実行する内容 | 「label=1」を追加する場所 |
| ---- | ---- |
| データ取得 | クエリ文字列 |
| データ新規追加 | POST値 |
| データ更新 | PUT値 |


[←追加設定一覧へ戻る](/ja/quickstart_more)