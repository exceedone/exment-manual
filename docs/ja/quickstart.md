# インストールの流れ
Exment を自社のサーバーにインストールし、最初のデータを入れるまでの流れです。  
初めて Exment をインストールするインフラ担当者・管理者向けのページです。全体は 4 つの手順に分かれます。

<figure class="dg" data-dg="quickstart_steps" role="group" aria-label="Exment を使い始めるまで">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-server"></i><div class="dg-t"><b>サーバーの準備</b><span class="dg-chips"><span>サーバーの管理者</span></span><small>Web サーバー（Apache・nginx・IIS）</small><small>PHP 8.2〜8.4</small><small>MySQL・MariaDB・SQL Server</small><small>Docker・レンタルサーバー・AWS も</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-download"></i><div class="dg-t"><b>インストール</b><span class="dg-chips"><span>サーバーの管理者</span></span><small>zip を展開（かんたん）</small><small>composer（手動）・Docker</small><small>画面でデータベースを設定</small><small>URL の頭の値（/admin なしが標準）</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-n corner">3</i><i class="dg-i i-user"></i><div class="dg-t"><b>初期設定</b><span class="dg-chips"><span>システム管理者</span></span><small>会社名・管理者のアカウント</small><small>おすすめの設定（速さ・安全）</small><small>テンプレートを選ぶ</small><small>セキュリティチェック・チューニング</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h main"><i class="dg-n corner">4</i><i class="dg-i i-rocket"></i><div class="dg-t"><b>使い始める</b><span class="dg-chips"><span>みんな</span></span><small>テーブル・フォーム・ビューを作る</small><small>申請・承認、通知、ダッシュボード</small><small>機能の管理で使う機能を選ぶ</small><small>公式プラグイン（無料・同梱）</small></div></div>
</div>
<figcaption>サーバーを用意して、zip を置いて、画面の案内どおりに進めるだけ。SaaS なら 1・2 は不要です。</figcaption>
</figure>

> **サーバーを用意せずに使いたい場合**  
> インストール不要で使える **Exment SaaS** もあります（サーバーの準備とインストールは不要です）。まず試してみたい場合は、[デモ](https://exment.net/demo-env/)をご利用ください。詳しくは[料金・サポート](https://exment.net/plan/)をご覧ください。

## インストール方法を選ぶ
どのインストール方法でも、最後は同じ「インストール画面」と「初期設定」に進みます。

<figure class="dg" data-dg="quickstart" role="group" aria-label="Exment のインストール方法の図">
<div class="dg-row">
<div class="dg-group c-gray"><div class="dg-title"><i class="dg-i i-server"></i>インストール方法</div><div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-i i-zip"></i><div class="dg-t"><b>かんたんインストール</b><small class="dg-when">どれでもない・迷ったとき</small><small>zip を配置して画面で進める</small></div></div>
<div class="dg-node c-blue h"><i class="dg-i i-upload"></i><div class="dg-t"><b>レンタルサーバー用</b><small class="dg-when">レンタルサーバーで、SSH を使わない</small><small>ファイル 1 つをアップロード</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-i i-terminal"></i><div class="dg-t"><b>手動インストール</b><small class="dg-when">バージョンの指定・コマンドで入れる</small><small>composer とコマンド</small></div></div>
<div class="dg-node c-blue h"><i class="dg-i i-box"></i><div class="dg-t"><b>Docker</b><small class="dg-when">コンテナで動かしたい・ローカルで試すときにも</small><small>コンテナで動かす</small></div></div>
</div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue main"><i class="dg-i i-window"></i><div class="dg-t"><b>インストール画面</b><small>言語・データベース</small><small>要件の確認・インストール実行</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue"><i class="dg-i i-gear"></i><div class="dg-t"><b>初期設定</b><small>管理者・テンプレート</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-check"></i><div class="dg-t"><b>使い始める</b></div></div>
<div class="dg-arrow back c-teal" aria-hidden="true"></div>
<div class="dg-node c-teal ghost"><i class="dg-i i-cloud"></i><div class="dg-t"><b>Exment SaaS</b><small>インストール不要</small><small class="dg-when">サーバーを自社で持たない</small></div></div>
</div>
<div class="dg-foot">サーバーに入れる方法は、最後は同じ「インストール画面」→「初期設定」です。</div>
<figcaption>かんたんインストール・レンタルサーバー用のインストーラー・手動インストール・Docker のいずれかでインストールすると、インストール画面、初期設定と進んで使い始める。Exment SaaS はインストール不要で使い始める</figcaption>
</figure>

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
| PHP | 8.2〜8.4（8.3 以上を推奨） |
| データベース | MySQL 8.0 以上・MariaDB 10.11 以上・SQL Server 13.0 以上のいずれか |

詳しい動作環境と設定は、[サーバー設定](/ja/server)をご覧ください。環境ごとの手順は次のとおりです。

| 環境 | 手順 |
|---|---|
| 自分のパソコンで試す | [XAMPP（Windows）](/ja/install_xampp)・[XAMPP（Mac）](/ja/install_xampp_mac) |
| レンタルサーバー（Xserver など） | [かんたんインストール（レンタルサーバー）](/ja/install_rental_easy)・[レンタルサーバー（SSH）](/ja/install_rental) |
| Linux サーバー | [Linux（くわしい手順）](/ja/install_centos_stream)・[Linux（短い手順）](/ja/install_linux) |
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
