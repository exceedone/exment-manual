# インストールの流れ
Exment を自分のサーバーに入れて、使い始めるまでの流れです。  
はじめて Exment を入れるインフラ担当者・管理者のためのページです。全体は 4 つの手順です。

![Exment を使い始めるまで](img/quickstart/quickstart_first1.png)

> **サーバーを用意せずに使いたいとき**  
> インストールなしで使える **Exment SaaS** もあります（上の 01・02 が要りません）。まずは触ってみたいときは、[デモ](https://exment.net/demo-env/)をどうぞ。くわしくは[料金・サポート](https://exment.net/plan/)を。

## 入れ方を選ぶ
どの入れ方でも、最後は同じ「インストールの画面」と「初期設定」に進みます。

<svg class="flow" viewBox="0 0 760 330" role="img" aria-label="Exment の入れ方の図">
<title>かんたんインストール・レンタルサーバー用のインストーラー・手動インストール・Docker のどれかで入れると、インストールの画面、初期設定と進んで使い始める。Exment SaaS はインストールなしで使い始める</title>
<defs><marker id="qs1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="10" width="220" height="56" rx="8"/><text x="120" y="30">かんたんインストール</text><text class="sub" x="120" y="50">zip を置いて画面で進める</text>
<rect class="box" x="10" y="80" width="220" height="56" rx="8"/><text x="120" y="100">レンタルサーバー用</text><text class="sub" x="120" y="120">ファイルを 1 つ上げるだけ</text>
<rect class="box" x="10" y="150" width="220" height="56" rx="8"/><text x="120" y="170">手動インストール</text><text class="sub" x="120" y="190">composer とコマンド</text>
<rect class="box" x="10" y="220" width="220" height="56" rx="8"/><text x="120" y="240">Docker</text><text class="sub" x="120" y="260">コンテナで動かす</text>
<rect class="box main" x="290" y="100" width="190" height="96" rx="8"/><text x="385" y="124">インストールの画面</text><text class="sub" x="385" y="148">言語・データベース</text><text class="sub" x="385" y="166">要件の確認・インストール実行</text>
<rect class="box" x="530" y="100" width="100" height="96" rx="8"/><text x="580" y="140">初期設定</text><text class="sub" x="580" y="162">管理者・テンプレート</text>
<rect class="box" x="660" y="100" width="90" height="96" rx="8"/><text x="705" y="140">使い始める</text>
<rect class="box" x="10" y="290" width="220" height="34" rx="8"/><text x="120" y="307">Exment SaaS（インストールなし）</text>
<path class="line" marker-end="url(#qs1)" d="M230 38C262 38 262 120 288 120"/>
<path class="line" marker-end="url(#qs1)" d="M230 108C258 108 258 134 288 134"/>
<path class="line" marker-end="url(#qs1)" d="M230 178C258 178 258 162 288 162"/>
<path class="line" marker-end="url(#qs1)" d="M230 248C262 248 262 176 288 176"/>
<path class="line" marker-end="url(#qs1)" d="M480 148H528"/>
<path class="line" marker-end="url(#qs1)" d="M630 148H658"/>
<path class="line" marker-end="url(#qs1)" d="M230 307H705V198"/>
</svg>

| こんなとき | 選ぶもの | 手順 |
|---|---|---|
| ふつうの Web サーバーに入れる（迷ったらこれ） | かんたんインストール | [かんたんインストール](/ja/quickstart_easy) |
| レンタルサーバーで、SSH も composer も使わずに入れたい | レンタルサーバー用のインストーラー | [かんたんインストール（レンタルサーバー）](/ja/install_rental_easy) |
| 版を決めて入れたい・コマンドで入れたい | 手動インストール | [手動インストール](/ja/quickstart_manual) |
| コンテナで動かしたい・手元で試したい | Docker | [Docker](/ja/install_docker) |
| サーバーを持ちたくない | Exment SaaS | [料金・サポート](https://exment.net/plan/) |

## 1. サーバーを用意する
Exment は、PHP が動く Web サーバーとデータベースがあれば動きます。

| 必要なもの | 内容 |
|---|---|
| Web サーバー | Apache・nginx・IIS など |
| PHP | 8.2 以上（8.3 以上をおすすめします） |
| データベース | MySQL 8.0 以上・MariaDB 10.11 以上・SQL Server 13.0 以上のいずれか |

くわしい動作環境と設定は、[サーバー設定](/ja/server)を見てください。環境ごとの手順もあります。

| 使う環境 | 手順 |
|---|---|
| 試しに自分のパソコンで | [XAMPP（Windows）](/ja/install_xampp)・[XAMPP（Mac）](/ja/install_xampp_mac) |
| レンタルサーバー（Xserver など） | [かんたんインストール（レンタルサーバー）](/ja/install_rental_easy)・[レンタルサーバー（SSH）](/ja/install_rental) |
| Linux サーバー | [Linux](/ja/install_linux) |
| クラウド | [AWS](/ja/install_aws)・[AWS（1 台）](/ja/install_aws_single)・[Azure Web Apps](/ja/install_azure_web_apps) |
| Docker | [Docker](/ja/install_docker) |
| Windows サーバー | [IIS](/ja/install_iis) |

## 2. Exment を入れる
上の「入れ方を選ぶ」で決めた手順で入れます。

- 最新版の zip と、過去の版・SHA-256 は[ダウンロード](https://exment.net/download/)にあります。
- インストールの画面は、「言語とタイムゾーン」→「データベース設定」→「システム要件の確認」→「その他設定・初期データインストール」の 4 つです。最後に［インストール実行］を押します。
- v7.2.1 以降の新しいインストールでは、URL に「/admin」が付きません（例：`http://localhost`）。付けたいときは、インストールの画面の「URL の頭に付ける値」で決められます（[URL に含む admin](/ja/additional_prefix)）。

## 3. 初期設定をする
インストールが終わると、初期設定の画面（Exment初期設定）が出ます。

![初期設定画面](img/install/install1.png)

- サイト名と、システム管理者のアカウント（ユーザーコード・ユーザー名・メールアドレス・パスワード）を決めます。
- 「もっと速くするには（任意）」に、**Exment が自分で入れられる設定**（Exment のキャッシュ・設定のキャッシュ・ファイルの権限など）が、チェックの付いた状態で出ます。速く・安全に使うために、そのまま入れるのがおすすめです（[チューニング](/ja/tuning)）。
- 使いたいテンプレート（顧客管理・申請パックなど）を選ぶと、テーブルやメニューがまとめて入ります。

くわしくは[初期設定](/ja/first_setting)を見てください。

## 4. 使い始める
1. **まず決めておくこと（どのサイトでも必要）**：[タスクスケジュール](/ja/additional_task_schedule)（cron）を設定してください。通知・スケジュール・自動バックアップなどが動きます。
2. [セキュリティチェック](/ja/security_check)と[チューニング](/ja/tuning)で、安全と速さの設定を確かめます。
3. メールを送るときは、[メール送信設定](/ja/mailsend_setting)をして、テストメールを送ります。
4. [機能の管理](/ja/feature)で、使う機能と、無料の公式プラグイン（プロジェクト管理・サポートデスク・Groupware）を選びます。
5. 業務に合わせて、[テーブル](/ja/table)・[フォーム](/ja/form)・[ビュー](/ja/view)を作ります。

そのほかの設定（ファイルの置き場所・キューなど）は[追加設定](/ja/quickstart_more)にあります。

## うまくいかないとき
| こまったこと | 見るところ |
|---|---|
| インストールの画面でエラーになる | [インストール時のエラー](/ja/install_error)・[トラブルシューティング](/ja/troubleshooting) |
| 「システム要件の確認」で ✗ が出て進めない | [システム要件確認](/ja/server?id=システム要件確認)の各項目の直し方 |
| インストール中に 504 などのエラーになった | サーバーではインストールが続いていることがあります。数分待ってから、サイトの URL を開き直してください |
| 通知や自動バックアップが動かない | [タスクスケジュール](/ja/additional_task_schedule)（cron）が入っているか |

- インストールやサーバー構築についての個別のお問い合わせは、無料ではお受けしていません。個別の対応が必要なときは、[有償のサポート](https://exment.net/plan/)をご利用ください。

## 次のページ
- [サーバー設定](/ja/server)
- [かんたんインストール](/ja/quickstart_easy)
