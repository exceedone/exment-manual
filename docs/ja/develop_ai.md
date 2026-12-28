# AI のコーディングツールで開発する
Claude Code・GitHub Copilot・Cursor などの AI コーディングツールを使って、Exment のプラグインを開発する方法を説明します。  
どのツールでも、基本の考え方は同じです。**正しい資料を読み込ませる・機密情報を渡さない・生成されたものを自分で確認する**の 3 点です。  
Exment の公式プラグインを実際にどのように開発しているかは、[実際の作り方](#real-case)をご覧ください（9 つの手順・人はレビューに集中・役割を分けた AI・コツ・依頼文のひな形）。

## 全体の流れ
<figure class="dg" data-dg="ai_flow" role="group" aria-label="AI ツールでの開発の流れ">
<div class="dg-row">
<div class="dg-group c-gray wide"><div class="dg-node c-teal"><i class="dg-i i-user"></i><div class="dg-t"><b>あなた</b><small>依頼・レビュー</small></div></div>
<div class="dg-node c-gray"><i class="dg-i i-book"></i><div class="dg-t"><b>読み込ませる資料</b><small>Exment のソース・マニュアル</small></div></div></div>
<div class="dg-arrow both" aria-hidden="true"></div>
<div class="dg-node c-violet main v"><i class="dg-i i-ai"></i><div class="dg-t"><b>AI のコーディングツール</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue v"><i class="dg-i i-code"></i><div class="dg-t"><b>プラグインのコード</b></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber"><i class="dg-i i-search"></i><div class="dg-t"><b>チェック</b><small>php -l・PHPStan</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue"><i class="dg-i i-play"></i><div class="dg-t"><b>手元で動作確認</b><small>Docker の Exment</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-upload"></i><div class="dg-t"><b>アップロード</b><small>本番は最後に</small></div></div>
</div>
<div class="dg-foot box"><i class="dg-i sm i-back"></i> うまく動かないときは、エラーを伝えて修正を依頼する</div>
<figcaption>あなたが AI ツールに依頼し、AI は Exment のソースとマニュアルを読んでプラグインのコードを書く。チェックと手元の Exment での動作確認を通ったらアップロードする。うまく動かないときは修正を依頼する</figcaption>
</figure>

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

<figure class="dg" data-dg="ai_steps" role="group" aria-label="AI で作るときの 9 つの手順">
<div class="dg-row">
<div class="dg-node c-blue main"><i class="dg-n corner">1</i><i class="dg-i i-pencil"></i><div class="dg-t"><b>依頼する</b><small>やりたいことを書く</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet"><i class="dg-n corner">2</i><i class="dg-i i-book"></i><div class="dg-t"><b>計画</b><small>AI が読んで考える</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue main"><i class="dg-n corner">3</i><i class="dg-i i-check"></i><div class="dg-t"><b>決める</b><small class="dg-when">仕様のレビュー：複数人で確認</small><small>あなたが選ぶ</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet"><i class="dg-n corner">4</i><i class="dg-i i-code"></i><div class="dg-t"><b>書く</b><small>AI がコードとテスト</small></div></div>
<div class="dg-two"><div class="dg-arrow" aria-hidden="true"></div><div class="dg-arrow back c-amber"><span>失敗したら修正</span></div></div>
<div class="dg-node c-violet"><i class="dg-n corner">5</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>CI</b><small>テスト・チェック</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet"><i class="dg-n corner">6</i><i class="dg-i i-window"></i><div class="dg-t"><b>画面で試す</b><small class="dg-when">テスト結果のレビュー：複数人で確認</small><small>人か、試す係の AI</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet"><i class="dg-n corner">7</i><i class="dg-i i-flow"></i><div class="dg-t"><b>マージ</b><small class="dg-when">コードのレビュー：複数人で確認</small><small>CI が通ったら</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue main"><i class="dg-n corner">8</i><i class="dg-i i-zip"></i><div class="dg-t"><b>リリース</b><small>バージョン更新・zip</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue main"><i class="dg-n corner">9</i><i class="dg-i i-upload"></i><div class="dg-t"><b>インストール</b><small>zip をアップロード</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-blue sm main h"><i class="dg-i i-user"></i><div class="dg-t"><b>人が行う</b></div></div>
<div class="dg-node c-violet sm h"><i class="dg-i i-ai"></i><div class="dg-t"><b>AI・CI</b></div></div>
<div class="dg-node c-amber sm h"><i class="dg-i i-eye"></i><div class="dg-t"><b>レビュー</b></div></div>
</div>
<div class="dg-foot">5・6 で問題があれば、4 に戻って AI が修正します</div>
<div class="dg-foot box">本番環境にインストールする前に、バックアップを取ります</div>
<figcaption>1 依頼する、2 AI が資料を読んで計画を出す、3 あなたが決める、4 AI がコードとテストを書く、5 CI で確認する、6 画面で試す、7 マージ、8 リリース、9 アップロードしてインストールする。5 と 6 で問題があれば 4 に戻る。仕様・コード・テストの結果は、それぞれ複数人でレビューする。1・3・8・9 は人が行う</figcaption>
</figure>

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

<figure class="dg" data-dg="ai_roles" role="group" aria-label="役割を分けた AI のセッション">
<div class="dg-row">
<div class="dg-node c-green"><i class="dg-i i-rocket"></i><div class="dg-t"><b>リリース・本番</b><small>人が OK したときだけ</small></div></div>
</div>
<div class="dg-arrow down back"><span>OK</span></div>
<div class="dg-row">
<div class="dg-node c-teal main"><i class="dg-i i-user"></i><div class="dg-t"><b>あなた</b><small>設計・リリース・本番に OK</small></div></div>
</div>
<div class="dg-arrow down both"><span>依頼・報告</span></div>
<div class="dg-row">
<div class="dg-node c-violet main"><i class="dg-i i-ai"></i><div class="dg-t"><b>まとめ役の AI</b><small>計画・作業の割り振り・報告</small></div></div>
</div>
<div class="dg-arrow down both" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet"><i class="dg-i i-code"></i><div class="dg-t"><b>書く AI</b><small>ブランチでコードとテスト</small></div></div>
<div class="dg-arrow"><span>PR</span></div>
<div class="dg-node c-gray"><i class="dg-i i-flow"></i><div class="dg-t"><b>GitHub</b><small>PR・CI（テストが判定）</small></div></div>
<div class="dg-arrow"><span>ブランチ</span></div>
<div class="dg-node c-violet"><i class="dg-i i-window"></i><div class="dg-t"><b>試す AI</b><small>テスト用の Exment で画面</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber ghost h"><i class="dg-i i-key"></i><div class="dg-t"><b>鍵・パスワード</b><small>人だけが持つ・AI に渡さない</small></div></div>
</div>
<figcaption>あなたはまとめ役の AI に依頼し、報告を受ける。まとめ役は、書く AI と試す AI に作業を依頼する。書く AI は PR を作成し、GitHub の CI が判定する。試す AI はそのブランチをテスト用の Exment で試す。リリースと本番環境への反映は、あなたが承認したときだけ。鍵とパスワードは人だけが持つ</figcaption>
</figure>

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

<figure class="dg" data-dg="ai_mcp" role="group" aria-label="MCP のしくみの図">
<div class="dg-row">
<div class="dg-node c-violet"><i class="dg-i i-ai"></i><div class="dg-t"><b>MCP に対応した AI</b><small>AI のクライアント</small></div></div>
<div class="dg-arrow both"><span>API キー</span></div>
<div class="dg-group c-blue wide"><div class="dg-node c-blue main"><i class="dg-i i-plug"></i><div class="dg-t"><b>MCP サーバー</b><small>/api/mcp・読み取り専用</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-gray"><i class="dg-i i-list"></i><div class="dg-t"><b>操作ログ</b><small>使用したツールを記録</small></div></div></div>
<div class="dg-arrow both" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>Exment のデータ</b><small>キーのユーザーの権限の範囲内</small></div></div>
</div>
<figcaption>MCP に対応した AI が API キーで Exment の MCP サーバーに接続し、そのユーザーの権限の範囲内のデータを読み取る。使用したツールは操作ログに記録される</figcaption>
</figure>

- 接続には [API キー](/ja/api_key)を使います。キーのスコープ（例：`value_read`）とテーブルは、必要なものだけに絞ってください。
- 開発中は、本番環境ではなく手元の Exment に接続すると安全です。
- くわしくは [MCP サーバー（AI から使う）](/ja/mcp)をご覧ください。

## 次のページ
- 種類ごとの作成方法：[プラグイン作成方法](/ja/plugin_quickstart)
- [プラグインリファレンス](/ja/plugin_reference)
