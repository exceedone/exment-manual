# Exmentマニュアル
<p align="center">
<img src="https://exment.net/docs/img/common/exment_logo_side.png" alt="Exment" style="border:none;">
</p>

**Exment（エクスメント）は、画面の設定だけで業務アプリを作れる、無料の Web データベースです。** プラグインで、いくらでも機能を足せます。このページから、使いたい機能の説明を開けます。

<div class="row entrances">
<div class="col-sm-4"><div class="entrance">

### はじめての方

- [Exmentのコンセプト](/ja/concept)
- [デモを触ってみる](https://exment.net/demo-env/)
- [業務開始までの流れ](/ja/start_flow)
- [インストールの流れ](/ja/quickstart)
- [最初のテーブルを作る](/ja/table?id=例：顧客のテーブルを作る)
- 入力するだけの方：[データの基本操作](/ja/data)

</div></div>
<div class="col-sm-4"><div class="entrance">

### 管理する方

- [初期設定](/ja/first_setting)
- [ユーザー](/ja/user)・[権限](/ja/permission)
- [メール送信設定](/ja/mailsend_setting)
- [バックアップ](/ja/backup)・[アップデート](/ja/update)
- [セキュリティチェック](/ja/security_check)
- [トラブルシューティング](/ja/troubleshooting)

</div></div>
<div class="col-sm-4"><div class="entrance">

### 開発する方

- [開発者ガイド](/ja/developer)
- [おすすめの開発環境](/ja/develop_environment)
- [はじめてのプラグイン](/ja/plugin_first)
- [API](/ja/api)・[MCP](/ja/mcp)
- [プラグインリファレンス](/ja/plugin_reference)
- [設定値一覧](/ja/config)

</div></div>
</div>

## よく見るページ

<div class="row">
<div class="col-sm-6">

- [インストールの流れ](/ja/quickstart)
- [アップデート](/ja/update)
- [カスタム列](/ja/column)
- [カスタムビュー](/ja/view)
- [データインポート・エクスポート](/ja/data_import_export)

</div>
<div class="col-sm-6">

- [役割グループ・権限設定](/ja/role_group)
- [ワークフロー設定](/ja/workflow_setting)
- [通知の設定](/ja/notify)
- [バックアップ・リストア](/ja/backup)
- [トラブルシューティング](/ja/troubleshooting)

</div>
</div>

## やりたいことから探す

| やりたいこと | 見るページ |
|---|---|
| インストールして使い始める | [インストールの流れ](/ja/quickstart) |
| 使い始める前に設定すること | [初期設定](/ja/first_setting) |
| テンプレートから始める | [テンプレート](/ja/template) |
| 表（テーブル）と項目（列）を作る | [テーブル](/ja/table)・[列](/ja/column) |
| 入力の画面を整える | [フォーム](/ja/form) |
| Excel や CSV のデータを入れる | [データのインポート](/ja/data_import_export?id=データインポート) |
| 一覧・カンバン・ガント・カレンダーで見る | [ビュー](/ja/view) |
| グラフや集計をホームに並べる | [ダッシュボード](/ja/dashboard) |
| データを探す | [検索](/ja/search) |
| 申請と承認を回す | [ワークフロー](/ja/workflow_setting)・[申請パック](/ja/template?id=同梱テンプレート「申請パック」) |
| メールを送れるようにする | [メール送信設定](/ja/mailsend_setting) |
| 変わったら知らせる | [通知](/ja/notify)・[LINE 連携](/ja/line) |
| 社外の人に入力してもらう | [公開フォーム](/ja/publicform) |
| ユーザーと組織を登録する | [ユーザー](/ja/user)・[組織](/ja/organization) |
| だれが何を見られるか決める | [権限の概要](/ja/permission)・[役割グループ](/ja/role_group) |
| ログインのしかたを決める（SSO・2 段階認証） | [ログイン設定](/ja/login_setting)・[2 段階認証の設定](/ja/login_2factor_setting)・[2 段階認証でログインする](/ja/login_2factor) |
| スマホ・タブレットで使う | [スマホ・タブレットの画面](/ja/mobile) |
| ファイルをチームで共有する | [ファイル共有](/ja/file_server) |
| 使う機能を選ぶ | [機能の管理](/ja/feature) |
| ほかのシステムとつなぐ | [API](/ja/api)・[API キー](/ja/api_key) |
| AI（Claude など）からデータを読む | [MCP](/ja/mcp) |
| 機能を自分で足す | [開発者ガイド](/ja/developer)・[プラグイン](/ja/plugin)・[作り方](/ja/plugin_quickstart) |
| 消したデータを元に戻す | [削除済データ](/ja/deleted_data) |
| バックアップする | [バックアップ・リストア](/ja/backup) |
| 画面がおそいとき | [チューニング](/ja/tuning) |
| 新しいバージョンにする（アップデート・バージョンアップ） | [アップデート](/ja/update) |
| パスワードを忘れて、だれもログインできない | [パスワードリセットコマンド](/ja/login_setting?id=パスワードリセットコマンド) |
| 通知やメールが届かない | [メール送信設定](/ja/mailsend_setting?id=よくある問題)・[通知](/ja/notify?id=よくある問題) |
| うまく動かないとき | [トラブルシューティング](/ja/troubleshooting) |

## 主な機能
名前を押すと、その機能の説明を開きます。右の印は、使える版です（「標準」は前の版からある機能です）。

<svg class="flow" viewBox="0 0 760 300" role="img" aria-label="Exment でできること"><title>フォーム・取り込み・公開フォームでデータをテーブルに入れ、一覧・カンバン・カレンダー・ダッシュボードで見る。ワークフローで申請と承認を回し、変わったら通知する</title><defs><marker id="tp1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"></path></marker></defs><rect class="box group" x="10" y="30" width="190" height="230" rx="10"></rect><text x="105" y="52">入れる</text><rect x="30" y="72" width="64" height="82" rx="5" style="fill:var(--vp-c-bg);stroke:var(--vp-c-divider);stroke-width:1.2"></rect><rect x="38" y="81" width="19.2" height="4" rx="2" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="38" y="88" width="48" height="9" rx="2" style="fill:var(--vp-c-brand-soft);stroke:none"></rect><rect x="38" y="101" width="19.2" height="4" rx="2" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="38" y="108" width="48" height="9" rx="2" style="fill:var(--vp-c-brand-soft);stroke:none"></rect><rect x="38" y="121" width="19.2" height="4" rx="2" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="38" y="128" width="48" height="9" rx="2" style="fill:var(--vp-c-brand-soft);stroke:none"></rect><rect x="60" y="140" width="26" height="9" rx="3" style="fill:var(--vp-c-brand-1)"></rect><text class="sub" x="62" y="168">フォーム</text><rect x="116" y="72" width="64" height="82" rx="5" style="fill:var(--vp-c-bg);stroke:var(--vp-c-divider);stroke-width:1.2"></rect><rect x="116" y="72" width="64" height="16.4" rx="5" style="fill:var(--vp-c-brand-soft);stroke:none"></rect><rect x="119.84" y="94.10000000000001" width="16.64" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="141.6" y="94.10000000000001" width="12.8" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="160.8" y="94.10000000000001" width="12.8" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="119.84" y="110.5" width="16.64" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="141.6" y="110.5" width="12.8" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="160.8" y="110.5" width="12.8" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="119.84" y="126.89999999999998" width="16.64" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="141.6" y="126.89999999999998" width="12.8" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="160.8" y="126.89999999999998" width="12.8" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="119.84" y="143.29999999999998" width="16.64" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="141.6" y="143.29999999999998" width="12.8" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="160.8" y="143.29999999999998" width="12.8" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><text class="sub" x="148" y="168">取り込み</text><rect class="box" x="30" y="190" width="150" height="50" rx="8"></rect><text class="sub" x="105" y="215">公開フォーム（社外の人）</text><rect class="box main" x="270" y="80" width="190" height="130" rx="8"></rect><text x="365" y="104">テーブルと列</text><rect x="295" y="122" width="140" height="72" rx="5" style="fill:var(--vp-c-bg);stroke:var(--vp-c-divider);stroke-width:1.2"></rect><rect x="295" y="122" width="140" height="18.0" rx="5" style="fill:var(--vp-c-brand-soft);stroke:none"></rect><rect x="303.4" y="146.5" width="36.4" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="351.0" y="146.5" width="28.0" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="393.0" y="146.5" width="28.0" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="303.4" y="164.5" width="36.4" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="351.0" y="164.5" width="28.0" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="393.0" y="164.5" width="28.0" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="303.4" y="182.5" width="36.4" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="351.0" y="182.5" width="28.0" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="393.0" y="182.5" width="28.0" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><path class="line" marker-end="url(#tp1)" d="M200 145H268"></path><path class="line" marker-end="url(#tp1)" d="M460 145H528"></path><rect class="box group" x="530" y="30" width="220" height="230" rx="10"></rect><text x="640" y="52">見る</text><rect x="550" y="72" width="84" height="60" rx="5" style="fill:var(--vp-c-bg);stroke:var(--vp-c-divider);stroke-width:1.2"></rect><rect x="550" y="72" width="84" height="15.0" rx="5" style="fill:var(--vp-c-brand-soft);stroke:none"></rect><rect x="555.04" y="92.0" width="21.84" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="583.6" y="92.0" width="16.8" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="608.8" y="92.0" width="16.8" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="555.04" y="107.0" width="21.84" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="583.6" y="107.0" width="16.8" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="608.8" y="107.0" width="16.8" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="555.04" y="122.0" width="21.84" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="583.6" y="122.0" width="16.8" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="608.8" y="122.0" width="16.8" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><text class="sub" x="592" y="144">一覧</text><rect x="646" y="72" width="24.6667" height="82" rx="5" style="fill:var(--vp-c-bg);stroke:var(--vp-c-divider);stroke-width:1.2"></rect><rect x="652.0" y="79" width="12.333333333333334" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="650" y="90" width="16.6667" height="16" rx="3" style="fill:var(--vp-c-brand-soft);stroke:none"></rect><rect x="654.0" y="96" width="12.333333333333334" height="4" rx="2" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="650" y="110" width="16.6667" height="16" rx="3" style="fill:var(--vp-c-brand-soft);stroke:none"></rect><rect x="654.0" y="116" width="12.333333333333334" height="4" rx="2" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="650" y="130" width="16.6667" height="16" rx="3" style="fill:var(--vp-c-brand-soft);stroke:none"></rect><rect x="654.0" y="136" width="12.333333333333334" height="4" rx="2" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="675.667" y="72" width="24.6667" height="82" rx="5" style="fill:var(--vp-c-bg);stroke:var(--vp-c-divider);stroke-width:1.2"></rect><rect x="681.6666666666666" y="79" width="12.333333333333334" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="679.667" y="90" width="16.6667" height="16" rx="3" style="fill:var(--vp-c-yellow-soft);stroke:none"></rect><rect x="683.6666666666666" y="96" width="12.333333333333334" height="4" rx="2" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="679.667" y="110" width="16.6667" height="16" rx="3" style="fill:var(--vp-c-yellow-soft);stroke:none"></rect><rect x="683.6666666666666" y="116" width="12.333333333333334" height="4" rx="2" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="705.333" y="72" width="24.6667" height="82" rx="5" style="fill:var(--vp-c-bg);stroke:var(--vp-c-divider);stroke-width:1.2"></rect><rect x="711.3333333333334" y="79" width="12.333333333333334" height="5" rx="2.5" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><rect x="709.333" y="90" width="16.6667" height="16" rx="3" style="fill:var(--vp-c-green-soft);stroke:none"></rect><rect x="713.3333333333334" y="96" width="12.333333333333334" height="4" rx="2" style="fill:var(--vp-c-text-3);opacity:0.55"></rect><text class="sub" x="688" y="166">カンバン</text><rect x="550" y="160" width="84" height="60" rx="5" style="fill:var(--vp-c-bg);stroke:var(--vp-c-divider);stroke-width:1.2"></rect><rect x="550" y="160" width="84" height="10.799999999999999" rx="5" style="fill:var(--vp-c-brand-soft);stroke:none"></rect><circle cx="556" cy="176.95" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="556" cy="189.25" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="556" cy="201.55" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="556" cy="213.85" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="568" cy="176.95" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="568" cy="189.25" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="568" cy="201.55" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="568" cy="213.85" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="580" cy="176.95" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="580" cy="189.25" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="580" cy="201.55" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="580" cy="213.85" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="592" cy="176.95" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="592" cy="189.25" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="592" cy="201.55" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="592" cy="213.85" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="604" cy="176.95" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="604" cy="189.25" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="604" cy="201.55" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="604" cy="213.85" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="616" cy="176.95" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="616" cy="189.25" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="616" cy="201.55" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="616" cy="213.85" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="628" cy="176.95" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="628" cy="189.25" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="628" cy="201.55" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><circle cx="628" cy="213.85" r="2" style="fill:var(--vp-c-text-3);opacity:.6"></circle><rect x="563.2" y="184.94500000000002" width="32.400000000000006" height="8.61" rx="3" style="fill:var(--vp-c-brand-1);opacity:.75"></rect><rect x="599.2" y="197.245" width="21.6" height="8.61" rx="3" style="fill:var(--vp-c-green-1);opacity:.75"></rect><text class="sub" x="592" y="232">カレンダー</text><rect x="646" y="180" width="84" height="46" rx="5" style="fill:var(--vp-c-bg);stroke:var(--vp-c-divider);stroke-width:1.2"></rect><rect x="656.08" y="204.955" width="10.92" height="15.525" rx="2" style="fill:var(--vp-c-brand-1);opacity:.75"></rect><rect x="673.72" y="194.605" width="10.92" height="25.875" rx="2" style="fill:var(--vp-c-brand-1);opacity:.75"></rect><rect x="691.36" y="208.405" width="10.92" height="12.075" rx="2" style="fill:var(--vp-c-brand-1);opacity:.75"></rect><rect x="709" y="199.78" width="10.92" height="20.7" rx="2" style="fill:var(--vp-c-brand-1);opacity:.75"></rect><text class="sub" x="688" y="238">ダッシュボード</text><rect class="box" x="270" y="238" width="190" height="50" rx="8"></rect><text class="sub" x="365" y="263">ワークフロー・通知</text><path class="line" marker-end="url(#tp1)" d="M365 210V236"></path></svg>

### データベースの基本

**🗂️ [テーブルと列](/ja/table)**　`標準`  
データを入れる表（テーブル）と、その項目（列）を画面で作ります。文字・数字・日付・選択肢・ファイルなど、多くの種類があります。

**🔗 [リレーション（テーブルのつながり）](/ja/relation)**　`標準`  
「会社」と「担当者」のように、テーブルどうしをつなぎます。1 対多も多対多もできます。

**📝 [フォーム（入力の画面）](/ja/form)**　`標準`  
入力の画面の並びや見出しを決めます。人や場面によって、画面を切り替えられます。

**📋 [ビュー（一覧・集計・カレンダー・カンバン・ガント）](/ja/view)**　`7.0`  
同じデータを、いろいろな形で見ます。カンバンとガントチャートは 7.0 から使えます。

**🧰 [データ一覧の操作ツール](/ja/data_grid_tools)**　`7.1`  
列の表示・固定・グループ化、その場での編集、Excel のようなキーボード操作、まとめての操作ができます。

**🎨 [表示プリセット](/ja/cell_style_preset)**　`7.0`  
セルの色・形・アイコンに名前を付けて保存し、いくつもの一覧で使い回します。

**📊 [ダッシュボード](/ja/dashboard)**　`標準`  
グラフ・一覧・カレンダーをホームに並べます。グラフを押して絞り込むこともできます。

**🔍 [検索](/ja/search)・[全文検索（Meilisearch）](/ja/additional_meilisearch)**　`7.0`　`かんたん導入 7.2.2`  
すべてのテーブルを、ことばで探します。データが多いときは、Meilisearch を使うと速くなります。

**📥 [データの取り込み・書き出し](/ja/data_import_export)**　`標準`  
Excel や CSV から、データをまとめて入れます。一覧をファイルに書き出すこともできます。

### 仕事を回す

**✅ [ワークフロー（申請と承認）](/ja/workflow_setting)**　`7.0`  
申請 → 承認 → 差し戻しの流れを作ります。7.0 から、[図で流れを作れます](/ja/workflow_design)。

**🔔 [通知（メール・Slack・Teams・LINE）](/ja/notify)**　`標準`  
データが変わったとき・期限が近いとき・承認したときに知らせます。[LINE 連携](/ja/line) は 7.1 から。

**🌐 [公開フォーム](/ja/publicform)**　`標準`  
ログインしない社外の人にも、入力してもらえるフォームを作ります。

**👥 [権限・組織](/ja/permission)**　`標準`  
だれが、どのテーブルやデータを見られるか・直せるかを、[役割グループ](/ja/role_group) と [組織](/ja/organization) で決めます。

### 機能を広げる（プラグインなど）

**🔌 [プラグイン](/ja/plugin)**　`標準`  
ボタン・画面・一覧・バッチ・API などを、自分で足せます。Exment をいちばん自由に広げる方法です。[作り方](/ja/plugin_quickstart) もあります。

**📦 [公式プラグイン（プロジェクト管理・サポートデスク・グループウェア）](/ja/plugin_official)**　`NEW（7.2.1）`  
[プロジェクト管理](/ja/plugin_pm)・[サポートデスク](/ja/plugin_support_desk)・[グループウェア](/ja/plugin_groupware) が、7.2.1 から Exment と一緒に届きます。「機能の管理」でオンにするだけで使えます。

**🧩 [スタジオ（画面とスマホのアプリを作る）](/ja/studio)**　`NEW（7.2.1）`  
部品を並べるだけで、テーブルと入力の画面・一覧を作れます。作った画面は、スマホのアプリでも使えます。

**📁 [ファイル共有](/ja/file_server)**　`NEW（7.2.1）`  
チームごとの場所に、フォルダーとファイルを置いて共有します。前の版に戻すことや、共有リンクもできます。

**🤖 [API キー](/ja/api_key)・[MCP（AI からつなぐ）](/ja/mcp)**　`NEW（7.2.1）`  
ユーザーが自分で API キーを作れます。Claude などの AI から、その人の権限のまま Exment のデータを読めます。

### 管理する

**⚙️ [機能の管理](/ja/feature)**　`NEW（7.2.1）`  
新しい機能とプラグインを、使うかどうか・だれが使えるかを、1 つの画面で決めます。

**🚀 [チューニング](/ja/tuning)**　`NEW（7.2.1）`  
設定すると速くなる項目と、今の状態を一覧で見ます。いくつかは、この画面のボタンで変えられます。

**🛡️ [セキュリティ（2 段階認証・IP の制限・セキュリティチェック）](/ja/security_check)**　`NEW（7.2.1）`  
[2 段階認証](/ja/login_2factor)・[IP フィルター](/ja/additional_ip_filter) に加えて、7.2.1 からは、あぶない設定がないかを画面で確かめられます。

**💾 [バックアップ・リストア](/ja/backup)**　`標準`  
データとファイルを保存して、あとで元に戻せます。決まった時間に自動でも保存できます。

**🌏 [ユーザーごとの言語とタイムゾーン](/ja/user_locale)**　`NEW（7.2.4）`  
ユーザーが、画面の言語とタイムゾーンを自分で選べます。

## Exmentとは
### Excel とバラバラのファイルから、卒業しよう。
Exment（エクスメント）は、**ノーコードで自社の業務アプリを作れる、無料のオープンソース Web データベース**です。顧客・案件・申請・タスクを 1 か所に集めて、チームで回せます。

- **ノーコードで、すぐ形に**：テーブル・フォーム・一覧・カンバン・ガントチャート・集計を、画面の設定だけで作れます。
- **申請から承認まで、チームで回る**：ワークフロー・通知・公開フォーム・API がそろっています。
- **無料。人数が増えても料金は同じ**：オープンソース（GPL）なので、ユーザー数で料金が増えません。
- **自社サーバーでも、クラウドでも**：自社のサーバー・レンタルサーバー・AWS・Azure などで動き、データを自社で持てます。

## まずは触ってみる
- **デモを触ってみる**：プロジェクト管理・商談・ワークフロー・公開フォームを、ログインしてすぐに試せます。ログインの情報は <a href="https://exment.net/demo-env/" target="_blank">デモサイト一覧</a> にあります。
- **無料で始める**：インストールの手順は [インストールの流れ](/ja/quickstart) から。
- **できることを見る**：<a href="https://exment.net/functions/" target="_blank">機能・スクリーンショット</a>／<a href="https://exment.net/whats-new/" target="_blank">What's new</a>（版ごとの新しい機能）／[リリースノート](/ja/release_note)
- **相談する**：<a href="https://exment.net/assets/exment-flyer.pdf" target="_blank">資料（PDF）</a>／<a href="https://exment.net/inquiry/" target="_blank">お問い合わせ</a>（導入・乗り換えのご相談）

<a href="https://exment.net" target="_blank">Exment公式サイト</a>

## 本マニュアルについて
このマニュアルは、最新バージョンの Exment に合わせて書いています。  
画面やボタンが説明と違うときは、お使いのバージョンが古いことがあります。「システム設定」の「[システムのバージョン情報](/ja/system_setting?id=システムのバージョン情報)」で確認してください。

## マニュアルメニュー
ほかのページは、左の目次から開けます（スマートフォンでは、左上の「メニュー」を押すと出ます）。  
言葉で探すときは、上の検索を使ってください。
