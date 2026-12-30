# Exmentで業務を開始するまでの流れ
Exment をインストールしてから、業務で使い始めるまでの流れを説明します。  
初めて Exment を導入する方や、社内での利用開始に向けて準備する方向けのページです。だれが・何を・どの順に行うかをまとめています。

## 全体の流れ
<figure class="dg" data-dg="start_flow" role="group" aria-label="業務を始めるまでの流れ">
<div class="dg-row">
<div class="dg-node c-gray"><i class="dg-n corner">1</i><i class="dg-i i-server"></i><div class="dg-t"><b>インストール</b><small>インフラ担当者</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue"><i class="dg-n corner">2</i><i class="dg-i i-gear"></i><div class="dg-t"><b>初期設定</b><small>管理者</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-col wide3">
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-n corner">3</i><i class="dg-i i-table"></i><div class="dg-t"><b>テーブル・列</b><small>管理者（テンプレートも）</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue"><i class="dg-n corner">4</i><i class="dg-i i-users"></i><div class="dg-t"><b>ユーザー・権限</b><small>管理者</small></div></div>
</div>
<div class="dg-arrow back" aria-hidden="true"></div>
<div class="dg-node c-violet ghost"><i class="dg-i i-code"></i><div class="dg-t"><b>開発者（必要なときだけ）</b><small>プラグインで機能を追加</small></div></div>
</div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green main"><i class="dg-n corner">5</i><i class="dg-i i-check"></i><div class="dg-t"><b>利用</b><small>ユーザー</small></div></div>
</div>
<figcaption>インストール、初期設定、テーブルと列の作成、ユーザーと権限の設定、データの登録と利用、の順に進む</figcaption>
</figure>

## 役割
Exment に関わる人の役割は、次の 4 つです。  
会社によっては、インフラ担当者が管理者を兼ねるなど、1 人が複数の役割を持つこともあります。

| 役割 | 作業内容 | Exment での権限 |
| --- | --- | --- |
| インフラ担当者 | サーバーへの Exment のインストール・アップデート・バックアップの確認 | サーバーにログインできるユーザー |
| 管理者 | 初期設定・テーブルや列の追加・ユーザーと権限の設定 | システム管理者 |
| ユーザー（一般ユーザー） | 管理者が用意したテーブルで、データを登録・編集・削除する | 役割グループで決めた権限 |
| 開発者 | 標準機能で不足する場合に、プラグインを開発する | システム管理者（プラグインのアップロード） |

## ステップ
### インフラ担当者
1. [インストール](/ja/quickstart)：サーバーに Exment をインストールします。サーバーを用意しない場合は、Exment SaaS も選択できます。
2. [アップデート](/ja/update)：新しいバージョンがリリースされたら、サーバーで更新します。
3. [バックアップ・リストア](/ja/backup)：毎日のバックアップが取得できているかを確認します。

### 管理者
1. [初期設定](/ja/first_setting)：インストール直後に、サイト名と、最初の管理者のログイン ID・パスワードを設定します。
2. テーブルを作成します。次のどちらかを選択してください。

   | 目的 | 使用する機能 |
   | --- | --- |
   | 顧客管理・申請など、一般的な業務から始めたい | [テンプレート](/ja/template)（テーブル・列・フォーム・メニューをまとめて追加） |
   | 自社の業務に合わせて、一から作成したい | [カスタムテーブル](/ja/table)と[カスタム列](/ja/column) |

3. データを 1 件入れて試します。初めての方は、[例：顧客のテーブルを作る](/ja/table?id=例：顧客のテーブルを作る)のとおりに進めると、テーブルの作成から 1 件目の登録までできます。
4. 必要に応じて、入力画面（[カスタムフォーム](/ja/form)）と一覧（[カスタムビュー](/ja/view)）を調整し、[検索](/ja/search)で探せることを確認します。
5. [インポート](/ja/data_import_export)：Excel や CSV のデータがある場合は、まとめて入れます。
6. [役割・権限の概要](/ja/permission)：だれがどのテーブルを閲覧・編集できるようにするかを決めます。
7. [ユーザー・ログインユーザー](/ja/user)：利用するユーザーを登録し、ログインできるようにします。
8. [役割グループ](/ja/role_group)：決めた権限を設定し、ユーザーを登録します。
9. [メニュー](/ja/menu)：左のメニューを分類ごとに分けたい場合に使用します。テーブルの作成時に「メニューに追加する」を YES にしていれば、テーブルを追加し直す必要はありません。

### ユーザー(一般ユーザー)
- [データ](/ja/data)：テーブルにデータを追加・更新・閲覧・削除します。
- [検索](/ja/search)：登録したデータを検索します。

### 開発者
- [開発者ガイド](/ja/developer)：Exment の機能を拡張する必要がある場合に、プラグインを開発してアップロードします。

## よくある問題
| 症状 | 確認すること |
| --- | --- |
| 何から作ればよいかわからない | まず[テンプレート](/ja/template)を取り込んで、内容を確認してください |
| ユーザーがテーブルを開けない | 役割グループで、そのテーブルの権限を付与したか（[役割グループ・権限設定](/ja/role_group)） |
| 作成したテーブルがメニューに表示されない | [メニュー](/ja/menu)に追加したか |
| 画面が開かない・エラーが表示される | [トラブルシューティング](/ja/troubleshooting) |

## 次のページ
- まだインストールしていない方：[インストール（はじめに）](/ja/quickstart)
- インストールが終わった方：[初期設定](/ja/first_setting)
