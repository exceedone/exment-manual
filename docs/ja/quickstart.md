# インストールの流れ
Exment を自社のサーバーにインストールし、最初のデータを入れるまでの流れです。  
初めて Exment をインストールするインフラ担当者・管理者向けのページです。全体は 4 つの手順に分かれます。

![Exment を使い始めるまで](img/quickstart/quickstart_first1.png)

> **サーバーを用意せずに使いたい場合**  
> インストール不要で使える **Exment SaaS** もあります（上の図の 01・02 は不要です）。まず試してみたい場合は、[デモ](https://exment.net/demo-env/)をご利用ください。詳しくは[料金・サポート](https://exment.net/plan/)をご覧ください。

## インストール方法を選ぶ
どのインストール方法でも、最後は同じ「インストール画面」と「初期設定」に進みます。

<svg class="flow" viewBox="0 0 760 330" role="img" aria-label="Exment のインストール方法の図">
<title>かんたんインストール・レンタルサーバー用のインストーラー・手動インストール・Docker のいずれかでインストールすると、インストール画面、初期設定と進んで使い始める。Exment SaaS はインストール不要で使い始める</title>
<defs><marker id="qs1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="10" width="220" height="56" rx="8"/><text x="120" y="30">かんたんインストール</text><text class="sub" x="120" y="50">zip を配置して画面で進める</text>
<rect class="box" x="10" y="80" width="220" height="56" rx="8"/><text x="120" y="100">レンタルサーバー用</text><text class="sub" x="120" y="120">ファイル 1 つをアップロード</text>
<rect class="box" x="10" y="150" width="220" height="56" rx="8"/><text x="120" y="170">手動インストール</text><text class="sub" x="120" y="190">composer とコマンド</text>
<rect class="box" x="10" y="220" width="220" height="56" rx="8"/><text x="120" y="240">Docker</text><text class="sub" x="120" y="260">コンテナで動かす</text>
<rect class="box main" x="290" y="100" width="190" height="96" rx="8"/><text x="385" y="124">インストール画面</text><text class="sub" x="385" y="148">言語・データベース</text><text class="sub" x="385" y="166">要件の確認・インストール実行</text>
<rect class="box" x="530" y="100" width="100" height="96" rx="8"/><text x="580" y="140">初期設定</text><text class="sub" x="580" y="162">管理者・テンプレート</text>
<rect class="box" x="660" y="100" width="90" height="96" rx="8"/><text x="705" y="140">使い始める</text>
<rect class="box" x="10" y="290" width="220" height="34" rx="8"/><text x="120" y="307">Exment SaaS（インストール不要）</text>
<path class="line" marker-end="url(#qs1)" d="M230 38C262 38 262 120 288 120"/>
<path class="line" marker-end="url(#qs1)" d="M230 108C258 108 258 134 288 134"/>
<path class="line" marker-end="url(#qs1)" d="M230 178C258 178 258 162 288 162"/>
<path class="line" marker-end="url(#qs1)" d="M230 248C262 248 262 176 288 176"/>
<path class="line" marker-end="url(#qs1)" d="M480 148H528"/>
<path class="line" marker-end="url(#qs1)" d="M630 148H658"/>
<path class="line" marker-end="url(#qs1)" d="M230 307H705V198"/>
</svg>

| 用途 | インストール方法 | 手順 |
|---|---|---|
| 一般的な Web サーバーにインストールする（迷った場合はこちら） | かんたんインストール | [かんたんインストール](/ja/quickstart_easy) |
| レンタルサーバーで、SSH も composer も使わずにインストールしたい | レンタルサーバー用のインストーラー | [かんたんインストール（レンタルサーバー）](/ja/install_rental_easy) |
| バージョンを指定したい・コマンドでインストールしたい | 手動インストール | [手動インストール](/ja/quickstart_manual) |
| コンテナで動かしたい・ローカル環境で試したい | Docker | [Docker](/ja/install_docker) |
| 自社でサーバーを持ちたくない | Exment SaaS | [料金・サポート](https://exment.net/plan/) |

## 1. サーバーを用意する
Exment は、PHP が動作する Web サーバーとデータベースがあれば動作します。

| 必要なもの | 内容 |
|---|---|
| Web サーバー | Apache・nginx・IIS など |
| PHP | 8.2 以上（8.3 以上を推奨） |
| データベース | MySQL 8.0 以上・MariaDB 10.11 以上・SQL Server 13.0 以上のいずれか |

詳しい動作環境と設定は、[サーバー設定](/ja/server)をご覧ください。環境ごとの手順は次のとおりです。

| 環境 | 手順 |
|---|---|
| 自分のパソコンで試す | [XAMPP（Windows）](/ja/install_xampp)・[XAMPP（Mac）](/ja/install_xampp_mac) |
| レンタルサーバー（Xserver など） | [かんたんインストール（レンタルサーバー）](/ja/install_rental_easy)・[レンタルサーバー（SSH）](/ja/install_rental) |
| Linux サーバー | [Linux](/ja/install_linux) |
| クラウド | [AWS](/ja/install_aws)・[AWS（1 台）](/ja/install_aws_single) |
| Docker | [Docker](/ja/install_docker) |
| Windows サーバー | [IIS](/ja/install_iis) |

## 2. Exment をインストールする
上の「インストール方法を選ぶ」で選んだ手順でインストールします。

- 最新版の zip と、過去のバージョン・SHA-256 は[ダウンロード](https://exment.net/download/)のページにあります。
- インストール画面は、「言語とタイムゾーン」→「データベース設定」→「システム要件の確認」→「その他設定・初期データインストール」の 4 つです。最後に［インストール実行］をクリックすると、進み具合を表示する「インストール中です」の画面に切り替わり、終わると初期設定の画面が表示されます（[インストール中の画面](/ja/quickstart_easy#インストール中の画面)）。
- v7.2.1 以降に新規インストールした場合、URL に「/admin」は付きません（例：`http://localhost`）。付けたい場合は、インストール画面の「URL の頭に付ける値」で設定できます（[URL に含む admin](/ja/additional_prefix)）。

## 3. 初期設定をする
インストールが完了すると、初期設定の画面（Exment初期設定）が表示されます。

![初期設定画面](img/install/install1.png)

- サイト名と、システム管理者のアカウント（ユーザーコード・ユーザー名・メールアドレス・パスワード）を設定します。
- 「もっと速くするには（任意）」には、**Exment が自動で適用できる設定**（Exment のキャッシュ・設定のキャッシュ・ファイルの権限など）が、チェックの付いた状態で表示されます。高速かつ安全に使用するため、そのまま適用することをおすすめします（[チューニング](/ja/tuning)）。
- 使用するテンプレート（顧客管理・申請パックなど）を選択すると、テーブルやメニューが一括でインストールされます。

詳しくは[初期設定](/ja/first_setting)をご覧ください。

## 4. 使い始める

### まず、データを 1 件入れてみる
[例：顧客のテーブルを作る](/ja/table?id=例：顧客のテーブルを作る)のとおりに進めると、テーブルを 1 つ作り、データを 1 件入れるところまでできます。

一般的な業務（顧客管理・申請など）であれば、[テンプレート](/ja/template)をインポートする方法もあります。

### みんなで使い始める前に

| すること | 必要なサイト | ページ |
|---|---|---|
| タスクスケジュール（cron）を設定する。通知・スケジュール・自動バックアップなどが動作します | すべて | [タスクスケジュール](/ja/additional_task_schedule) |
| セキュリティとパフォーマンスの設定を確認する | すべて | [セキュリティチェック](/ja/security_check)・[チューニング](/ja/tuning) |
| メール送信を設定し、テストメールを送信する | メールを送信する場合 | [メール送信設定](/ja/mailsend_setting) |
| ユーザーを登録し、権限を決める | 2 人以上で使う場合 | [ユーザー](/ja/user)・[役割・権限の概要](/ja/permission) |
| 使用する機能と、無料の公式プラグイン（プロジェクト管理・サポートデスク・Groupware）を選択する | 必要な場合 | [機能の管理](/ja/feature) |
| 業務に合わせて、テーブル・フォーム・ビューを作成する | すべて | [テーブル](/ja/table)・[フォーム](/ja/form)・[ビュー](/ja/view) |

その他の設定（ファイルの保存先・キューなど）は、[追加設定](/ja/quickstart_more)をご覧ください。

## うまくいかないとき
| 症状 | 確認すること |
|---|---|
| インストール画面でエラーが発生する | [インストール時のエラー](/ja/install_error)・[トラブルシューティング](/ja/troubleshooting) |
| 「システム要件の確認」で ✗ が表示されて進めない | [システム要件確認](/ja/server?id=システム要件確認)の各項目の対処方法 |
| インストール中に 504 などのエラーが表示された | サーバー側ではインストールが続いている場合があります。数分待ってから、サイトの URL を開き直してください |
| 通知や自動バックアップが動作しない | [タスクスケジュール](/ja/additional_task_schedule)（cron）が設定されているか |

- インストールやサーバー構築についての個別のお問い合わせは、無償では承っておりません。個別対応をご希望の場合は、[有償サポート](https://exment.net/plan/)をご利用ください。

## 次のページ
- まだサーバーがない：[サーバー設定](/ja/server)
- サーバーはある：[かんたんインストール](/ja/quickstart_easy)
- インストールは終わった：[初期設定](/ja/first_setting) → [例：顧客のテーブルを作る](/ja/table?id=例：顧客のテーブルを作る)
