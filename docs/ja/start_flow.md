# Exmentで業務を開始するまでの流れ
Exment を入れてから、業務で使い始めるまでの流れです。  
はじめて Exment を入れる方と、社内で使い始める準備をする方のためのページです。だれが・何を・どの順にするかをまとめました。

## 全体の流れ
<svg class="flow" viewBox="0 0 760 210" role="img" aria-label="業務を始めるまでの流れ">
<title>インストール、初期設定、テーブルと列を作る、ユーザーと権限を決める、データを入れて使う、の順に進む</title>
<defs><marker id="sf1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="40" width="130" height="80" rx="8"/><text x="75" y="66">1. インストール</text><text class="sub" x="75" y="92">インフラ担当者</text>
<rect class="box" x="164" y="40" width="130" height="80" rx="8"/><text x="229" y="66">2. 初期設定</text><text class="sub" x="229" y="92">管理者</text>
<rect class="box" x="318" y="40" width="130" height="80" rx="8"/><text x="383" y="66">3. テーブル・列</text><text class="sub" x="383" y="92">管理者（テンプレートも）</text>
<rect class="box" x="472" y="40" width="130" height="80" rx="8"/><text x="537" y="66">4. ユーザー・権限</text><text class="sub" x="537" y="92">管理者</text>
<rect class="box main" x="626" y="40" width="124" height="80" rx="8"/><text x="688" y="66">5. 使う</text><text class="sub" x="688" y="92">ユーザー</text>
<path class="line" marker-end="url(#sf1)" d="M140 80H162"/>
<path class="line" marker-end="url(#sf1)" d="M294 80H316"/>
<path class="line" marker-end="url(#sf1)" d="M448 80H470"/>
<path class="line" marker-end="url(#sf1)" d="M602 80H624"/>
<rect class="box group" x="318" y="150" width="284" height="50" rx="8"/><text x="460" y="168">開発者（必要なときだけ）</text><text class="sub" x="460" y="188">プラグインで機能を足す</text>
<path class="line" marker-end="url(#sf1)" d="M460 150V122"/>
</svg>

## 役割
Exment にかかわる人の役割は、次の 4 つです。  
会社によっては、インフラ担当者が管理者もかねるなど、1 人がいくつかの役割を持つこともあります。

| 役割 | すること | Exment での権限 |
| --- | --- | --- |
| インフラ担当者 | サーバーに Exment を入れる・アップデートする・バックアップを確かめる | サーバーにログインできる人 |
| 管理者 | 初期設定・テーブルや列の追加・ユーザーと権限の設定 | システム管理者 |
| ユーザー（一般ユーザー） | 管理者が用意したテーブルに、データを登録・編集・削除する | 役割グループで決めた権限 |
| 開発者 | 標準の機能で足りないときに、プラグインを作る | システム管理者（プラグインのアップロード） |

## ステップ
### インフラ担当者
1. [インストール](/ja/quickstart)：サーバーに Exment を入れます。サーバーを用意したくないときは、Exment SaaS も選べます。
2. [アップデート](/ja/update)：新しい版が出たら、サーバーで更新します。
3. [バックアップ・リストア](/ja/backup)：毎日のバックアップが取れているかを確かめます。

### 管理者
1. [初期設定](/ja/first_setting)：インストールのすぐあとに、サイト名と、最初の管理者のログイン ID・パスワードを決めます。
2. テーブルを作ります。どちらかを選んでください。

   | こんなとき | 使うもの |
   | --- | --- |
   | 顧客管理・申請など、よくある業務から始めたい | [テンプレート](/ja/template)（テーブル・列・フォーム・メニューをまとめて入れる） |
   | 自分の業務に合わせて、1 から作りたい | [カスタムテーブル](/ja/table)と[カスタム列](/ja/column) |

3. 必要に応じて、入力の画面（[カスタムフォーム](/ja/form)）と一覧（[カスタムビュー](/ja/view)）を整えます。
4. [ユーザー・ログインユーザー](/ja/user)：使う人を登録し、ログインできるようにします。
5. [役割・権限](/ja/permission)：だれが、どのテーブルを見られる・直せるかを決めます。
6. [メニュー](/ja/menu)：画面の左のメニューに、作ったテーブルを並べます。

### ユーザー(一般ユーザー)
- [データ](/ja/data)：テーブルにデータを追加・更新・閲覧・削除します。
- [検索](/ja/search)：登録したデータを探します。

### 開発者
- [開発者ガイド](/ja/developer)：Exment の機能を広げる必要があるときに、プラグインを作ってアップロードします。

## よくある問題
| こまったこと | 見るところ |
| --- | --- |
| 何から作ればよいかわからない | まず[テンプレート](/ja/template)を入れて、中身を見てみてください |
| ユーザーがテーブルを開けない | 役割グループで、そのテーブルの権限をつけたか（[役割グループ・権限設定](/ja/role_group)） |
| 作ったテーブルがメニューに出ない | [メニュー](/ja/menu)に足したか |
| 画面が開かない・エラーが出る | [トラブルシューティング](/ja/troubleshooting) |

## 次のページ
[インストール（はじめに）](/ja/quickstart)
