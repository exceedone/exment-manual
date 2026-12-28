# 公式プラグインとパックの一覧
公式プラグインは、カジトリが作り、テストし、サポートしている、Exment の無料のプラグインです。どれもソースコードを公開しています（[exceedone/exment-plugins](https://github.com/exceedone/exment-plugins)、GPL-3.0）。  
パックは、Exment 本体に入っている業務のテーブル・ビュー・ダッシュボードのまとまりです。「機能の管理」で使うと入ります。多くの公式プラグインは、パックの上で動く業務アプリです。  
このページは、公式プラグインとパックを選んで入れる・更新するシステム管理者のためのページです。

## やりたいことから選ぶ
| やりたいこと | 使うもの |
| --- | --- |
| プロジェクトと課題（チケット）を、チームで進めたい | [プロジェクト管理](/ja/plugin_pm) |
| 問い合わせ・依頼・障害を、1 つの窓口で受けたい | [サポートデスク](/ja/plugin_support_desk) |
| メール・Office のファイル・チャット・カレンダーを、Exment の中で使いたい | [Groupware](/ja/plugin_groupware) |
| Exment の知らせを LINE で受け取り、LINE から承認したい | [LINE連携](/ja/line)（Exment 本体） |
| お客さまに LINE でメッセージを送りたい（一斉配信・ステップ配信） | [SNS ツール](/ja/plugin_sns) |
| 営業の案件・見積・請求をまとめたい | 営業パック と [営業](/ja/plugin_crm)・[帳票](/ja/plugin_sales) |
| 申請と承認を回したい | 申請パック と [申請と承認](/ja/plugin_requests) |
| kintone・Misoca・freee・Backlog のデータを取りこみたい | [データ同期](/ja/sync) と、下の「同期・連携」の表 |

## 選び方
どの業務をしたいかで選びます。業務アプリのプラグインは、先にそのパックを入れてください（プラグインの「最初の設定」に書いてあります）。

<svg class="flow" viewBox="0 0 760 278" role="img" aria-label="公式プラグインとパックを入れる順番">
<title>やりたい業務を決める → このページの表で選ぶ → パックを入れる（機能の管理） → 業務アプリのプラグインを入れる → 使う人を役割グループに入れる → 同期・連携のプラグインを入れる → 動かして確かめる</title>
<defs><marker id="of1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">決める</text>
<rect class="box main" x="160" y="22" width="280" height="50" rx="8"/>
<text x="300" y="38" style="font-size:13px">やりたい業務を</text>
<text x="300" y="56" style="font-size:13px">決める</text>
<rect class="box" x="470" y="22" width="280" height="50" rx="8"/>
<text x="610" y="38" style="font-size:13px">このページの</text>
<text x="610" y="56" style="font-size:13px">表で選ぶ</text>
<path class="line" marker-end="url(#of1)" d="M440 47H468"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">システム管理者</text>
<rect class="box" x="160" y="100" width="177" height="50" rx="8"/>
<text x="248" y="116" style="font-size:13px">パックを入れる</text>
<text x="248" y="134" style="font-size:13px">（機能の管理）</text>
<rect class="box" x="367" y="100" width="177" height="50" rx="8"/>
<text x="455" y="116" style="font-size:13px">業務アプリの</text>
<text x="455" y="134" style="font-size:13px">プラグインを入れる</text>
<path class="line" marker-end="url(#of1)" d="M337 125H365"/>
<rect class="box" x="573" y="100" width="177" height="50" rx="8"/>
<text x="662" y="116" style="font-size:13px">使う人を</text>
<text x="662" y="134" style="font-size:13px">役割グループに入れる</text>
<path class="line" marker-end="url(#of1)" d="M543 125H571"/>
<rect class="box group" x="6" y="170" width="748" height="66" rx="10"/>
<text class="left" x="18" y="203">外とつなぐとき</text>
<rect class="box" x="160" y="178" width="280" height="50" rx="8"/>
<text x="300" y="194" style="font-size:13px">同期・連携の</text>
<text x="300" y="212" style="font-size:13px">プラグインを入れる</text>
<rect class="box" x="470" y="178" width="280" height="50" rx="8"/>
<text x="610" y="194" style="font-size:13px">動かして</text>
<text x="610" y="212" style="font-size:13px">確かめる</text>
<path class="line" marker-end="url(#of1)" d="M440 203H468"/>
<path class="line" marker-end="url(#of1)" d="M610 72V86H248V98"/>
<path class="line" marker-end="url(#of1)" d="M662 150V164H300V176"/>
<text class="sub" x="380" y="264">パックの要らないプラグイン（プロジェクト管理・サポートデスク・Groupware）は、パックを飛ばします</text>
</svg>

## 業務アプリ
| プラグイン | できること | 使うパック | 版 | 料金 |
| --- | --- | --- | --- | --- |
| [プロジェクト管理](/ja/plugin_pm)（ExmentPM） | プロジェクトと課題（チケット）・ボード・ガントチャート・Wiki・ファイル・Backlog からの取りこみ | なし（自分でテーブルを作る） | 1.12 | 無料 |
| [サポートデスク](/ja/plugin_support_desk)（ExmentSupportDesk） | IT サポートと問い合わせの窓口。メール受付・ログインなしの進み具合の共有・顧客ポータル・SLA・ナレッジ・監視のアラートの受け口 | なし（自分でテーブルを作る） | 1.3 | 無料 |
| [Groupware](/ja/plugin_groupware)（ExmentGroupware） | Web メール・Office ファイルをブラウザーで開く・編集する・チャット（通話）・カレンダーの連携（ICS・Google・Microsoft 365） | なし | 0.6 | 無料 |
| [SNS ツール](/ja/plugin_sns)（ExmentSns） | SNS のアカウントで、お客さまにメッセージを届ける（いまは LINE 公式アカウント、Meta・X・Google は準備中）：友だち・タグ・メッセージの型・1 人への送信・タグでしぼった一斉配信・ステップ配信・配信の停止・送信の記録・ダッシュボード | なし（自分でテーブルを作る） | 0.2（Exment 7.3.3 以降） | 無料 |
| [営業](/ja/plugin_crm)（ExmentCRM） | ホーム・パイプライン・案件の詳細・今日の訪問とフォロー・予実 | 営業パック | 0.1 | 無料 |
| [帳票](/ja/plugin_sales)（ExmentSales） | 見積・注文請書・納品書・請求書・領収書を、左で入力して右の A4 で見ながら作る | 営業パック | 0.1 | 無料 |
| [資産の管理](/ja/plugin_assets) | 資産の数・貸し出しと返却・棚卸し（QR）・保守の期限 | 資産パック | 公開の準備中 | 無料 |
| [申請と承認](/ja/plugin_requests)（ExmentRequests） | 自分の申請の状態・承認の受け箱（Exment のワークフロー）・経費のまとめ | 申請パック | 0.1（Exment 7.3.0 以降） | 無料 |
| [人事](/ja/plugin_hr)（ExmentHR） | 項目をしぼった名簿・社員のページ（個人の項目は本人・上長・人事だけ）・人事の数と手続き | 人事パック | 0.1（Exment 7.3.0 以降） | 無料 |
| [総務](/ja/plugin_ga)（ExmentGA） | 契約書・文書・点検・資産の保守の期限をまとめたホーム | 契約管理パック・総務パック・資産パック | 0.1（Exment 7.3.0 以降） | 無料 |

## パック（Exment 本体）
| パック | 入るもの | 使う業務アプリ | ページ |
| --- | --- | --- | --- |
| 営業パック | 顧客・案件・見積・受注・納品・請求・入金・活動 | 営業・帳票 | [営業（CRM・SFA）](/ja/feature_sales) |
| 資産パック | 資産・貸し出し・棚卸し・保守 | 資産の管理・総務 | [資産管理パック](/ja/pack_asset) |
| 契約管理パック | 契約・更新の期限 | 総務 | [契約管理パック](/ja/pack_contract) |
| 総務パック（Exment 7.4） | 施設・備品の予約・点検の予定・届け出と更新の期限 | 総務 | [総務パック](/ja/pack_general) |
| 人事パック | 社員名簿・入退社の手続き・やること | 人事 | [人事パック](/ja/pack_hr) |
| 申請パック | 稟議・経費精算・出張・支払い・休暇 | 申請と承認 | [申請・承認パック](/ja/pack_request) |

パックの入れ方・更新・元に戻し方は、[パック](/ja/pack)をご覧ください。

## 同期・連携
| プラグイン・機能 | 向き | できること | ページ |
| --- | --- | --- | --- |
| データ同期（Exment 7.3 本体） | 両方 | 外のサービスとテーブルを、コネクタでつなぐ共通のしくみ（5 分ごと・ためしに動かす・確かめの待ち） | [データ同期](/ja/sync) |
| kintone 連携（ExmentKintone） | kintone → Exment | kintone のアプリのレコードを、Exment のテーブルに取りこむ | [kintone 連携](/ja/plugin_kintone) |
| Misoca 取りこみ（ExmentMisoca） | 両方 | Misoca の取引先・品目・見積書・請求書・納品書を営業パックへ。Exment から Misoca へ送る | [Misoca 取りこみ](/ja/plugin_misoca) |
| freee（ExmentFreee） | 両方 | freee 会計と取引先・品目をやりとりし、請求書を売上の取引として送り、入金の状態を取りこむ | [freee](/ja/plugin_freee) |
| Backlog の取りこみ（プロジェクト管理の ExmentPMBacklog） | Backlog → Exment | 課題・コメント・添付・Wiki・共有ファイルを、プロジェクト管理へ | [Backlog の取りこみ](/ja/plugin_pm_backlog) |
| 監視のアラートと資産の同期（サポートデスク） | 監視 → Exment | Zabbix・Mackerel などのアラートをチケットに、ホストを IT 資産に | [サポートデスク](/ja/plugin_support_desk) |
| LINE連携（Exment 本体） | 両方 | Exment の通知を LINE に送る。LINE のカードのボタンから承認する | [LINE連携](/ja/line) |
| ユーザーと組織（Exment 本体） | 外 → Exment | LDAP・Active Directory・OAuth（Microsoft 365 / Entra ID・Google）・SAML で、ログインのときにユーザーを作る・更新する（組織と、決まった時間の同期はない） | [SSO認証設定](/ja/login_sso) |

## 見た目・道具
| プラグイン | できること | 版 | ページ |
| --- | --- | --- | --- |
| 企業テーマ（ExmentThemeCorporate） | 会社のサイト・社内ポータル向けの外観（濃い青・紺の左のメニュー・2 列のログインの画面） | 0.1 | [企業テーマ](/ja/plugin_theme_corporate) |
| 添付ファイルの一括ダウンロード（ExmentAttachmentExport） | データの一覧から、添付ファイルをデータごとのフォルダーにまとめて 1 つの zip に | 0.1 | [添付ファイルの一括ダウンロード](/ja/plugin_attachment_export) |

版は、このページを書いたとき（2026 年 12 月）の公開している版です。いま入っている版は「設定：システム」（以前のバージョンから使っているサイトでは「管理者設定」）→「[プラグイン](/ja/plugin)」で確かめられます。

## 入れ方
### Exment v7.2.1 以降
1. 「設定：システム」（以前のバージョンから使っているサイトでは「管理者設定」）→「機能の管理」を開きます。
2. 「無料の公式プラグイン（Exment に同梱）」の欄で、使いたいプラグインの［使う（インストールする）］を押します。
3. 確かめの画面で OK を押すと、インストールされます。プラグインによっては、続けて初期セットアップの画面で設定します（[プロジェクト管理](/ja/plugin_pm?id=_3-初期セットアップ)など、各プラグインのページ）。
4. 設定は、「[プラグイン](/ja/plugin)」の画面で行います（「使う」を押すと、プラグインの画面にも出るようになります）。

公式プラグインは、Exment と一緒に届いています。システム管理者が「設定：システム」→「機能の管理」の「[無料の公式プラグイン（Exment に同梱）](/ja/feature?id=無料の公式プラグイン（exment-に同梱）)」の欄で、「使う（インストールする）」を押すと入ります。押すまでは、インストールも読み込みもしません。

- Exment 7.2.1 に同梱しているのは、プロジェクト管理（ExmentPM）1.7.15・サポートデスク（ExmentITSupport）1.0.9・Groupware（ExmentGroupware）0.4.7 です（パッケージ exceedone/exment-plugins-release 7.2.14）。
- 同梱のプラグインは、エクシード・ワンの署名を確かめてから入れます。
- 新しいバージョンがあるときは、お知らせだけします。「このバージョンに更新する」で更新し、「前のバージョン（○○）に戻す」で戻せます。
- セキュリティの修正が入った新しいバージョンがあるときは、システム管理者に知らせます。詳細は[機能の管理](/ja/feature?id=セキュリティの修正のお知らせ)をご覧ください。
- Groupware は、入れたときに左のメニューに「メール」を作ります。
- Exment の更新を待たずに新しい版にしたいときは、公開している場所から zip と、同じ名前の .json（バージョンの情報）をダウンロードし、同じ欄の「ダウンロードした版を入れる」で［確かめて入れる］を押します。署名を確かめてから入れ、前のバージョンも残します。「プラグイン」の画面からアップロードすると、署名は確かめず、前のバージョンも残しません。
- Exment をアップデートすると、新しい同梱の版が届きますが、使っているプラグインは自動では切りかわりません（[アップデートと同梱の公式プラグイン](/ja/update?id=アップデートと同梱の公式プラグイン)）。

### それより前の Exment
GitHub の [Releases](https://github.com/exceedone/exment-plugins/releases) から zip をダウンロードし、「設定：システム」→「[プラグイン](/ja/plugin)」でアップロードします。展開はしません（緑色の「Code → Download ZIP」は使わないでください）。

### Exment SaaS
Exment SaaS（`*.exments.com`）でも、テナントのシステム管理者が「機能の管理」で「使う」を押すと、インストールと初期セットアップまで自動で行われます。新しい版にするのは運営側で、データ構造の更新などもそのときに一緒に行います。

## よくある問題
| こまったこと | 見るところ |
| --- | --- |
| 「無料の公式プラグイン」の欄がない | Exment が v7.2.1 以降か。それより前は zip をアップロードします |
| 「信用できない鍵で署名されています」「署名が正しくありません」と出る | 公開している場所から、zip と .json を両方、同じ版でダウンロードし直す |
| 「入っているバージョンより新しくありません」と出る | 前の版に戻すときは「前のバージョン（○○）に戻す」を使う |
| 入れたのに、メニューに出ない・開けない | 使う人を役割グループに入れたか（各プラグインのページの「はじめの設定」） |
| 「このサイトの Exment または PHP のバージョンでは使えません」と出る | Exment を[アップデート](/ja/update)してから入れる |

## 関連項目
- [プラグイン](/ja/plugin)
- [機能の管理](/ja/feature)

## 次のページ
[プロジェクト管理](/ja/plugin_pm)
