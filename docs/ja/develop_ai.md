# AI のコーディングツールで開発する
Claude Code・GitHub Copilot・Cursor などの AI コーディングツールを使って、Exment のプラグインを開発する方法を説明します。  
どのツールでも、基本の考え方は同じです。**正しい資料を読み込ませる・機密情報を渡さない・生成されたものを自分で確認する**の 3 点です。  
Exment の公式プラグインを実際にどのように開発しているかは、[実際の作り方](#real-case)をご覧ください（9 つの手順・人はレビューに集中・役割を分けた AI・コツ・依頼文のひな形）。

## 全体の流れ
<svg class="flow" viewBox="0 0 760 300" role="img" aria-label="AI ツールでの開発の流れ">
<title>あなたが AI ツールに依頼し、AI は Exment のソースとマニュアルを読んでプラグインのコードを書く。チェックと手元の Exment での動作確認を通ったらアップロードする。うまく動かないときは修正を依頼する</title>
<defs><marker id="ai1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="110" width="130" height="72" rx="8"/><text x="75" y="134">あなた</text><text class="sub" x="75" y="158">依頼・レビュー</text>
<rect class="box" x="190" y="10" width="180" height="62" rx="8"/><text x="280" y="32">読み込ませる資料</text><text class="sub" x="280" y="54">Exment のソース・マニュアル</text>
<rect class="box main" x="190" y="110" width="180" height="72" rx="8"/><text x="280" y="134">AI のコーディング</text><text x="280" y="158">ツール</text>
<rect class="box" x="410" y="110" width="150" height="72" rx="8"/><text x="485" y="134">プラグインの</text><text x="485" y="158">コード</text>
<rect class="box" x="600" y="10" width="150" height="72" rx="8"/><text x="675" y="34">チェック</text><text class="sub" x="675" y="58">php -l・PHPStan</text>
<rect class="box" x="600" y="110" width="150" height="72" rx="8"/><text x="675" y="134">手元で動作確認</text><text class="sub" x="675" y="158">Docker の Exment</text>
<rect class="box" x="600" y="210" width="150" height="62" rx="8"/><text x="675" y="232">アップロード</text><text class="sub" x="675" y="254">本番は最後に</text>
<path class="line" marker-end="url(#ai1)" d="M140 136H188"/>
<path class="line" marker-end="url(#ai1)" d="M188 158H142"/>
<path class="line" marker-end="url(#ai1)" d="M280 72V108"/>
<path class="line" marker-end="url(#ai1)" d="M370 146H408"/>
<path class="line" marker-end="url(#ai1)" d="M560 130C580 130 580 46 598 46"/>
<path class="line" marker-end="url(#ai1)" d="M675 82V108"/>
<path class="line" marker-end="url(#ai1)" d="M675 182V208"/>
<path class="line" marker-end="url(#ai1)" d="M600 166H585V288H75V184"/>
<text class="sub" x="330" y="272">うまく動かないときは、エラーを伝えて修正を依頼する</text>
</svg>

## 1. AI に正しい資料を読ませる
AI は、Exment について十分な知識を持っていません。古い書き方をしたり、存在しない関数を使ったりすることがあります。  
自分のサイトと**同じバージョンの Exment のソース**を手元に用意し、AI に読み込ませてください。

~~~bash
mkdir exment-dev && cd exment-dev
# 読むための Exment（自分のサイトと同じ版のタグ。例：v7.2.9）
git clone --depth 1 -b v7.2.9 https://github.com/exceedone/exment.git exment
# 見本のプラグイン
git clone --depth 1 https://github.com/exment-git/plugin-sample.git plugin-sample
# 作るプラグイン（自分のリポジトリー）
mkdir HelloExment
~~~

AI に読み込ませるとよい資料：

| 資料 | 場所 |
| --- | --- |
| プラグインの種類 | `exment/src/Enums/PluginType.php` |
| 種類ごとに継承するクラス | `exment/src/Services/Plugin/Plugin*Base.php` |
| config.json のチェック | `exment/src/Services/Plugin/PluginInstaller.php`・`exment/src/Validator/PluginNamespaceRule.php` |
| 本体の開発方法 | `exment/docs/development.md` |
| このマニュアル | [はじめてのプラグイン](/ja/plugin_first)・[プラグイン作成方法](/ja/plugin_quickstart)・[プラグインリファレンス](/ja/plugin_reference)。元の Markdown は [exceedone/exment-manual](https://github.com/exceedone/exment-manual) の `docs/ja/` にあります |
| 見本 | `plugin-sample/`・公式プラグインの [exceedone/exment-plugins](https://github.com/exceedone/exment-plugins) |

## 2. 頼み方のひな形
そのままコピーし、`（ ）` の部分を書き換えて使ってください。

~~~text
Exment のプラグインを作ってください。

- 種類：（page / dashboard / view / button / event / validator / batch / api / import / export / document / script / style / crud）
- やりたいこと：（例：「お知らせ」テーブルの今月のデータを一覧にするページ）
- 使うテーブルと列：（例：information の title・priority）
- Exment の版：（例：7.2.9）。読むソースは ../exment です。

守ってほしいこと：
- 作りは Exment のマニュアルの「はじめてのプラグイン」（https://exment.net/docs/ja/plugin_first.html）と同じにする（config.json・Plugin.php・resources/views）。
- config.json には plugin_name・plugin_view_name・uuid・plugin_type を書く。uuid は新しく作る。
- namespace は App\Plugins\（plugin_name のパスカルケース）。
- 継承するクラスと関数は ../exment/src/Services/Plugin/ にあるものだけを使う。ないものは作らず、そう言う。
- データは CustomTable::getEloquent(...)->getValueQuery() で読み、hasPermission() で権限を確かめる。SQL を直接書かない。
- フォームには @csrf を入れ、値は Blade でエスケープして出す。
- API のキーなどはコードに書かず、setCustomOptionForm の設定から読む。
- 最後に、作ったファイルの一覧と、試し方を書く。
~~~

## 3. プラグインのリポジトリーに置く指示のファイル
AI ツールの多くは、リポジトリーに置いた指示ファイルを毎回読み込みます。読み込むファイル名はツールによって異なります（例：Claude Code は `CLAUDE.md`、GitHub Copilot は `.github/copilot-instructions.md`。`AGENTS.md` を読み込むツールもあります）。それぞれのファイルに同じ内容を記載してください。

~~~markdown
# このリポジトリー
Exment のプラグイン「HelloExment」（種類：page）。

## 決まり
- 作り：config.json・Plugin.php・resources/views/*.blade.php。zip にしてアップロードする。
- namespace は App\Plugins\HelloExment。サブフォルダーの PHP は App\Plugins\HelloExment\（フォルダー名）。
- Exment の版は 7.2.9。クラスと関数は ../exment/src（同じ版）で確かめてから使う。
- データは getValueQuery() で読み、hasPermission() で権限を確かめる。生の SQL は使わない。
- フォームは @csrf、出す値は Blade でエスケープ。{!! !!} は使わない。
- 秘密（API のキー・パスワード）はコードにも Git にも入れない。setCustomOptionForm で設定させる。
- config.json の version は、出すときに上げる。

## 確かめ方
- php -l で全部の PHP を確かめる。
- 手元の Exment（docker-exment）にアップロードして、画面で試す。
~~~

## 4. AI が書いたものを確かめる
AI が書いたコードも、人が書いたコードと同じようにレビューしてください。

1. **実行前のチェック**：`php -l` と PHPStan（[おすすめの開発環境](/ja/develop_environment?id=コードのチェック)）。
2. **手元で試す**：手元の Exment（Docker）にアップロードし、一般ユーザーでも動作を確認します。閲覧できないはずのデータが表示されないことも確認します。
3. **目視で確認する箇所**
   - config.json の必須項目と namespace。
   - 権限：`getValueQuery()`・`hasPermission()` を使っているか。DB を直接読んでいないか。
   - CSRF：フォームに `@csrf` があるか。
   - エスケープ：エスケープしない Blade の書き方（`{!! !!}`）がないか。
   - 機密情報：キーやパスワードがコードに書かれていないか。
   - 存在しない関数を使っていないか（エラーにならなくても、ソースで確認する）。
4. **本番は最後に**：手元で動作を確認してから、本番環境にアップロードします。

## 5. AI に渡してはいけないもの
- API のキー・パスワード・`.env` の中身・本番のデータベースの中身。
- お客様や社員の氏名・メールアドレスなどの実データ。試すときは、テスト用に作成したデータを使ってください。
- AI ツールの設定で、ファイルを送信してよい範囲やコマンドを実行してよい範囲を決めておいてください。

<a id="real-case"></a>

## 実際の作り方：Exment の公式プラグインも Claude で作っています
Exment の公式プラグインは、エクシード・ワンの代表が **Claude Code** で開発しています。コードは公開リポジトリー [exceedone/exment-plugins](https://github.com/exceedone/exment-plugins) にあり、だれでもコードと開発の経過を閲覧できます。

数字で見ると、次のとおりです（2026-11-29 時点、GitHub で集計）。

| | 数 |
| --- | --- |
| 公式プラグイン | **7 つ**（ExmentPM・ExmentPMBacklog・ExmentSupportDesk・ExmentGroupware・ExmentCRM・ExmentAttachmentExport・ExmentKintone） |
| この 30 日にマージした PR | **263** |
| この 30 日のリリース | **59**（そのうち ExmentPM が 34。タグは `ExmentPM-v1.11.0` のような形） |
| CI で実行するテストスクリプト | **78** |

AI が書く場合でも、ルールは人が書く場合と同じです。

- **変更はすべて PR を経由します。** main ブランチに直接は反映しません。
- **PR ごとに CI が自動で実行されます**（[.github/workflows](https://github.com/exceedone/exment-plugins/tree/main/.github/workflows)）。
  - `check`：PHP 8.2 と 8.3 ですべての PHP ファイルに `php -l` を実行し、各プラグインの config.json を検証する
  - `php-cs-fixer`：コードスタイルを Exment 本体とそろえる
  - `phpstan`：Exment 7 をインストールして静的解析する
  - `exmentpm-script`：画面の JavaScript を `node --check` で構文チェックし、プラグインごとのテスト（PHP と Node.js）を実行する。日本語と英語の文言がそろっているかも確認する
  - `No internal references`：公開リポジトリーに、社内の課題番号や個人名が含まれていないかを確認する
- **リリースには署名が付きます。** バージョンのタグを付けると、CI が zip を作成して GitHub の Releases に公開します。Exment に同梱する公式プラグインでは、そのリリースの情報（zip の sha256 など）に Ed25519 で署名します。Exment は、信頼する鍵で署名されたリリースだけを表示・インストールします。**署名の鍵は人が管理し、AI には見せません。**

<a id="ai-workflow"></a>

### 9 つの手順
公式プラグインの開発で使っている流れです。どのプラグインにも同じように適用できます。

<svg class="flow" viewBox="0 0 760 350" role="img" aria-label="AI で作るときの 9 つの手順">
<title>1 依頼する、2 AI が資料を読んで計画を出す、3 あなたが決める、4 AI がコードとテストを書く、5 CI で確認する、6 画面で試す、7 マージ、8 リリース、9 アップロードしてインストールする。5 と 6 で問題があれば 4 に戻る。仕様・コード・テストの結果は、それぞれ複数人でレビューする。1・3・8・9 は人が行う</title>
<defs><marker id="ai3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box main" x="10" y="40" width="124" height="72" rx="8"/><text x="72" y="64">① 依頼する</text><text class="sub" x="72" y="88">やりたいことを書く</text>
<rect class="box" x="162" y="40" width="124" height="72" rx="8"/><text x="224" y="64">② 計画</text><text class="sub" x="224" y="88">AI が読んで考える</text>
<rect class="box main" x="314" y="40" width="124" height="72" rx="8"/><text x="376" y="64">③ 決める</text><text class="sub" x="376" y="88">あなたが選ぶ</text>
<rect class="box" x="466" y="40" width="124" height="72" rx="8"/><text x="528" y="64">④ 書く</text><text class="sub" x="528" y="88">AI がコードとテスト</text>
<rect class="box" x="618" y="40" width="124" height="72" rx="8"/><text x="680" y="64">⑤ CI</text><text class="sub" x="680" y="88">テスト・チェック</text>
<rect class="box" x="618" y="170" width="124" height="72" rx="8"/><text x="680" y="194">⑥ 画面で試す</text><text class="sub" x="680" y="218">人か、試す係の AI</text>
<rect class="box" x="466" y="170" width="124" height="72" rx="8"/><text x="528" y="194">⑦ マージ</text><text class="sub" x="528" y="218">CI が通ったら</text>
<rect class="box main" x="314" y="170" width="124" height="72" rx="8"/><text x="376" y="194">⑧ リリース</text><text class="sub" x="376" y="218">バージョン更新・zip</text>
<rect class="box main" x="162" y="170" width="124" height="72" rx="8"/><text x="224" y="194">⑨ インストール</text><text class="sub" x="224" y="218">zip をアップロード</text>
<path class="line" marker-end="url(#ai3)" d="M134 76H160"/>
<path class="line" marker-end="url(#ai3)" d="M286 76H312"/>
<path class="line" marker-end="url(#ai3)" d="M438 76H464"/>
<path class="line" marker-end="url(#ai3)" d="M590 76H616"/>
<path class="line" marker-end="url(#ai3)" d="M680 112V168"/>
<path class="line" marker-end="url(#ai3)" d="M618 206H592"/>
<path class="line" marker-end="url(#ai3)" d="M466 206H440"/>
<path class="line" marker-end="url(#ai3)" d="M314 206H288"/>
<path class="line" marker-end="url(#ai3)" d="M680 40V22H528V38"/>
<text class="sub" x="604" y="10">失敗したら修正</text>
<rect class="box main" x="20" y="170" width="24" height="16" rx="3"/><text class="sub left" x="52" y="178">人が行う</text>
<rect class="box" x="20" y="196" width="24" height="16" rx="3"/><text class="sub left" x="52" y="204">AI・CI</text>
<rect class="box group" x="20" y="222" width="24" height="16" rx="8"/><text class="sub left" x="52" y="230">レビュー</text>
<rect class="box group" x="306" y="116" width="140" height="38" rx="12"/><text class="sub" x="376" y="128">仕様のレビュー</text><text class="sub" x="376" y="143">複数人で確認</text>
<rect class="box group" x="458" y="250" width="140" height="38" rx="12"/><text class="sub" x="528" y="262">コードのレビュー</text><text class="sub" x="528" y="277">複数人で確認</text>
<rect class="box group" x="610" y="250" width="140" height="38" rx="12"/><text class="sub" x="680" y="262">テスト結果のレビュー</text><text class="sub" x="680" y="277">複数人で確認</text>
<text class="sub" x="380" y="312">⑤・⑥ で問題があれば、④ に戻って AI が修正します</text>
<text class="sub" x="380" y="334">本番環境にインストールする前に、バックアップを取ります</text>
</svg>

1. **依頼する**：実現したいことを、普段の言葉で書きます（GitHub の Issue など）。「だれが・どの画面で・何に困っているか」を書くと、よい案が出やすくなります。
2. **計画**：AI が Exment 本体のソースとマニュアル、プラグインのリポジトリーを読み、実装方針の案を出します。選択肢があるところは、複数の案を並べてもらいます。
3. **決める（仕様のレビュー）**：AI の案を**複数人でレビュー**します。画面の構成・データの持ち方・初期状態で無効にしておくかなど、**設計は人が決めます**。
4. **書く**：AI がブランチを作成し、コードとテストを書いて PR を作成します。
5. **CI**：PR を作成すると、テストと静的チェックが自動で実行されます。失敗した場合は、AI がログを読んで修正します。
6. **画面で試す**：テスト用の Exment にインストールし、ブラウザーで動作を確認します。人が確認するか、**テストだけを担当する別の AI セッション**に依頼します。一般ユーザーでも確認します。テストの結果（CI のログと画面）は、**複数人でレビュー**します。
7. **マージ（コードのレビュー）**：PR の差分を**複数人でレビュー**し、CI が通って画面での確認も済んだらマージします。
8. **リリース**：バージョンを上げてタグを付けます。CI が zip を作成します（公式プラグインには署名も付けます）。**リリースしてよいかどうかは人が判断します。**
9. **インストール**：[バックアップ](/ja/backup)を取ってから、[プラグインの画面で zip をアップロード](/ja/plugin?id=どうやって入れるか)します。

<a id="focus-on-review"></a>

### 人は、レビューに力を集中する
**AI が書き、人が確認します。** 仕様・コード・テストの結果は、それぞれ**複数人でレビュー**します。人の力をこのレビューに集中させて、品質を高めます。

- **書く作業は速くなりました。** AI はコードもテストも短時間で書きます。時間がかかるのは、それが正しいかを確認する工程です。品質を左右するのも、この工程です。
- **レビューする人が違えば、見つかる問題も違います。** 利用者の視点・設計の視点・セキュリティの視点では、気づくことが異なります。1 人では見落とす問題も、複数人で見れば見つかります。
- **AI の報告は、レビューの材料です。** 合格の証明ではありません。

| レビュー | いつ | 見ること |
| --- | --- | --- |
| 仕様のレビュー | ② の案が出たら | 作るものが要件に合っているか。画面・データ・権限・初期状態で無効にしておくか |
| コードのレビュー | PR が出たら | 差分が小さいか。権限・エスケープ・機密情報の扱い。無関係な箇所を変更していないか |
| テスト結果のレビュー | ⑤ CI・⑥ 画面のあと | CI のログと画面の結果。失敗したテストや、確認していない箇所がないか |

<a id="ai-roles"></a>

### 役割を分けた、いくつもの AI のセッション
大きな作業では、AI のセッションを複数開いて役割を分けると、進めやすくなります。重要な判断は、人が承認します。

<svg class="flow" viewBox="0 0 760 344" role="img" aria-label="役割を分けた AI のセッション">
<title>あなたはまとめ役の AI に依頼し、報告を受ける。まとめ役は、書く AI と試す AI に作業を依頼する。書く AI は PR を作成し、GitHub の CI が判定する。試す AI はそのブランチをテスト用の Exment で試す。リリースと本番環境への反映は、あなたが承認したときだけ。鍵とパスワードは人だけが持つ</title>
<defs><marker id="ai4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="20" width="200" height="72" rx="8"/><text x="110" y="44">鍵・パスワード</text><text class="sub" x="110" y="68">人だけが持つ・AI に渡さない</text>
<rect class="box main" x="280" y="20" width="200" height="72" rx="8"/><text x="380" y="44">あなた</text><text class="sub" x="380" y="68">設計・リリース・本番に OK</text>
<rect class="box" x="550" y="20" width="200" height="72" rx="8"/><text x="650" y="44">リリース・本番</text><text class="sub" x="650" y="68">人が OK したときだけ</text>
<rect class="box" x="280" y="140" width="200" height="72" rx="8"/><text x="380" y="164">まとめ役の AI</text><text class="sub" x="380" y="188">計画・作業の割り振り・報告</text>
<rect class="box" x="10" y="260" width="200" height="72" rx="8"/><text x="110" y="284">書く AI</text><text class="sub" x="110" y="308">ブランチでコードとテスト</text>
<rect class="box" x="280" y="260" width="200" height="72" rx="8"/><text x="380" y="284">GitHub</text><text class="sub" x="380" y="308">PR・CI（テストが判定）</text>
<rect class="box" x="550" y="260" width="200" height="72" rx="8"/><text x="650" y="284">試す AI</text><text class="sub" x="650" y="308">テスト用の Exment で画面</text>
<path class="line" marker-start="url(#ai4)" marker-end="url(#ai4)" d="M380 94V138"/>
<text class="sub left" x="390" y="116">依頼・報告</text>
<path class="line" marker-end="url(#ai4)" d="M480 56H548"/>
<text class="sub" x="514" y="46">OK</text>
<path class="line" marker-start="url(#ai4)" marker-end="url(#ai4)" d="M278 176H110V258"/>
<path class="line" marker-start="url(#ai4)" marker-end="url(#ai4)" d="M482 176H650V258"/>
<path class="line" marker-end="url(#ai4)" d="M210 296H278"/>
<text class="sub" x="244" y="286">PR</text>
<path class="line" marker-end="url(#ai4)" d="M480 296H548"/>
<text class="sub" x="514" y="286">ブランチ</text>
</svg>

- **まとめ役**：作業を分割してほかのセッションに依頼し、結果をまとめてあなたに報告します。
- **書く係**：ブランチでコードとテストを書き、PR を作成します。
- **試す係**：テスト用の Exment で、ブラウザーから画面の動作を確認することだけを担当します。書いた係とは別の視点で確認するため、見落としが減ります。
- 同時に動かすセッションの数は、パソコンのメモリーに合わせて少なめにします。同じ手元の環境を共有する場合は、ファイルを丸ごと置き換えず、差分だけを適用します。

<a id="human-role"></a>

### 人がすること
AI に多くを任せる場合でも、次のことは人が行います。

- **何を作るか、どう作るか（設計）を決める。**
- **仕様・コード・テストの結果を、複数人でレビューする。**
- **リリースと本番環境の変更を承認する。** 本番のサーバーや設定は、人が確認してから変更します。
- **パスワード・API キー・署名の鍵を AI に渡さない。** `.env` の内容も見せません。
- **セキュリティにかかわる箇所を自分で確認する**：権限・ログイン・ファイルのアップロード・外部との接続・機密情報の扱い。
- **バックアップを取る。** インストールの前に、データとファイルのバックアップを取ります。

<a id="ai-tips"></a>

### 使ってわかったコツ
- **1 つの PR には 1 つの話題だけ。** 小さい PR はレビューしやすく、CI も早く終わります。
- **小さい差分で依頼する。** 「関係ないところは変えない」「ファイルを丸ごと書き直さない」と指示に書きます。
- **ルールはリポジトリーの `CLAUDE.md`・`AGENTS.md` に書く。** AI は毎回それを読み込みます。
- **判定は CI に任せる。** 「動きました」という報告より、CI が通ったかどうかを確認します。
- **AI の報告は「AI の主張」にすぎません。必ず確認してください。** テストのログ・画面・差分を、自分の目で確認します。テストが途中で止まっただけなのに「通った」ように見えることもあります。
- **メールは実際には送信しない。** 試すときは `MAIL_MAILER=log`（ログに書き出すだけ）にし、メールアドレスには `user@example.invalid` のような届かないドメインを使います。
- **公開リポジトリーでは、一般的な表現で書く。** 社内の課題番号・個人名・お客様の名前を、コード・コメント・PR に書きません。

`CLAUDE.md` の例です（公式プラグインのリポジトリーのルールを簡略化したものです）。

~~~markdown
# このリポジトリー
Exment のプラグイン。プラグインごとにフォルダーがある。

## 確かめ方（PR の前に全部通す）
- php -l：find . -name '*.php' -print0 | xargs -0 -n1 php -l
- 書き方：php php-cs-fixer.phar fix --dry-run --diff
- PHPStan：cd .github/ci && vendor/bin/phpstan analyse -c phpstan.neon
- JS を変えたら、全部のファイルに node --check（1 文字の間違いで画面が真っ白になる）
- テスト：php <フォルダー>/tools/test-*.php・node <フォルダー>/tools/test-*.js

## 決まり
- 1 つの PR に 1 つの話題。差分は小さく。
- config.json の version は PR で変えない（リリースのときに上げる）。uuid は変えない。
- 新しい言葉は ja と en の両方に足す。
- 秘密（パスワード・API のキー・.env）はコードにも Git にも入れない。設定画面から読む。
- 公開のリポジトリー：社内の課題の番号・人の名前・お客様の名前を書かない。ふつうの言葉で書く。
- コミットや PR に「Generated with ...」や自動の共同作者の行を入れない。
- 試すときのメールは MAIL_MAILER=log。アドレスは *.invalid。
- 新しい機能は、初めは止めておく。
~~~

<a id="ai-prompts"></a>

### そのまま使える頼み方
新しいプラグインの開発を始めるとき（Claude Code の例。`（ ）` の部分を書き換えます）：

~~~text
Exment の新しいプラグインを作りたいです。まだコードは書かないでください。

やりたいこと：（例：問い合わせのテーブルから、今週の未対応を担当者ごとに出すダッシュボード）
使う人：（例：チームのリーダー）
Exment の版：（例：7.2.9）。ソースは ../exment、見本は ../plugin-sample にあります。

1. ../exment/src/Services/Plugin/ と、マニュアルの「はじめてのプラグイン」「プラグインリファレンス」を読んでください。
2. プラグインの種類・ファイルの一覧・使うテーブルと列・権限の確かめ方を、案として出してください。選べるところは、案を 2 つ並べて、よいところと悪いところを書いてください。
3. 私が決めたら、ブランチ feature/（名前）でコードとテストを書き、CLAUDE.md の確かめ方を全部通してから PR を出してください。
4. 最後に、変えたファイル・動かしたテストとその結果・画面での試し方を書いてください。通っていないものは、通っていないと書いてください。
~~~

バグを修正し、テストを追加するとき：

~~~text
バグを直してください。

起きていること：（例：一覧で「完了」を選んでも、件数が変わらない）
起きる手順：（1. … 2. … 3. …）
期待すること：（例：完了を除いた件数になる）
版：（プラグイン 1.2.0・Exment 7.2.9）

1. まず原因をさがし、どのファイルのどこが原因かを説明してください。
2. 直す前に、このバグで落ちるテストを書いて、落ちることを見せてください。
3. いちばん小さい差分で直し、そのテストが通ることを見せてください。関係ないところは変えないでください。
4. CLAUDE.md の確かめ方を全部通してから、1 つの話題の PR にしてください。config.json の version は変えないでください。
~~~

## 開発と、データの作業はちがう
AI から Exment を使う方法は 2 つあります。目的に応じて使い分けてください。

| | 開発（このページ） | データの作業 |
| --- | --- | --- |
| すること | プラグインのコードを書く | Exment のデータを検索・集計する |
| AI が読むもの | Exment のソース・マニュアル・自分のコード | Exment のデータ（そのユーザーの権限の範囲内だけ） |
| 接続方法 | 接続しない（手元のファイルだけ） | [MCP サーバー](/ja/mcp)・[API](/ja/api) |

### MCP サーバー
Exment には、AI から接続できる MCP サーバーが組み込まれています（v7.2.1 以降）。現在のバージョンでできるのは、**データの読み取りだけ**です。

<svg class="flow" viewBox="0 0 760 230" role="img" aria-label="MCP のしくみの図">
<title>MCP に対応した AI が API キーで Exment の MCP サーバーに接続し、そのユーザーの権限の範囲内のデータを読み取る。使用したツールは操作ログに記録される</title>
<defs><marker id="ai2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="40" width="180" height="80" rx="8"/><text x="100" y="68">MCP に対応した AI</text><text class="sub" x="100" y="94">AI のクライアント</text>
<rect class="box main" x="270" y="40" width="170" height="80" rx="8"/><text x="355" y="68">MCP サーバー</text><text class="sub" x="355" y="94">/api/mcp・読み取り専用</text>
<rect class="box" x="530" y="40" width="220" height="80" rx="8"/><text x="640" y="68">Exment のデータ</text><text class="sub" x="640" y="94">キーのユーザーの権限の範囲内</text>
<rect class="box" x="270" y="160" width="170" height="56" rx="8"/><text x="355" y="182">操作ログ</text><text class="sub" x="355" y="202">使用したツールを記録</text>
<path class="line" marker-end="url(#ai2)" d="M190 72H268"/>
<path class="line" marker-end="url(#ai2)" d="M268 96H192"/>
<text class="sub" x="230" y="58">API キー</text>
<path class="line" marker-end="url(#ai2)" d="M440 72H528"/>
<path class="line" marker-end="url(#ai2)" d="M528 96H442"/>
<path class="line" marker-end="url(#ai2)" d="M355 120V158"/>
</svg>

- 接続には [API キー](/ja/api_key)を使います。キーのスコープ（例：`value_read`）とテーブルは、必要なものだけに絞ってください。
- 開発中は、本番環境ではなく手元の Exment に接続すると安全です。
- くわしくは [MCP サーバー（AI から使う）](/ja/mcp)をご覧ください。

## 次のページ
- 種類ごとの作成方法：[プラグイン作成方法](/ja/plugin_quickstart)
- [プラグインリファレンス](/ja/plugin_reference)
