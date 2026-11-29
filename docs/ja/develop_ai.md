# AI のコーディングツールで開発する
Claude Code・GitHub Copilot・Cursor などの AI のコーディングツールで、Exment のプラグインを作る方法です。  
どのツールでも考え方は同じです。**正しい資料を読ませる・秘密を渡さない・できたものを自分で確かめる**、の 3 つです。  
Exment の公式プラグインを実際にどう作っているかは、[実際の作り方](#real-case)をご覧ください（9 つの手順・人はレビューに集中・役割を分けた AI・コツ・頼み方のひな形）。

## 全体の流れ
<svg class="flow" viewBox="0 0 760 300" role="img" aria-label="AI のツールでの開発の流れ">
<title>あなたが AI のツールに頼み、AI は Exment のソースとマニュアルを読んでプラグインのコードを書く。チェックと手元の Exment での試しを通ったらアップロードする。うまく動かないときは直してもらう</title>
<defs><marker id="ai1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="110" width="130" height="72" rx="8"/><text x="75" y="134">あなた</text><text class="sub" x="75" y="158">頼む・見直す</text>
<rect class="box" x="190" y="10" width="180" height="62" rx="8"/><text x="280" y="32">読ませるもの</text><text class="sub" x="280" y="54">Exment のソース・マニュアル</text>
<rect class="box main" x="190" y="110" width="180" height="72" rx="8"/><text x="280" y="134">AI のコーディング</text><text x="280" y="158">ツール</text>
<rect class="box" x="410" y="110" width="150" height="72" rx="8"/><text x="485" y="134">プラグインの</text><text x="485" y="158">コード</text>
<rect class="box" x="600" y="10" width="150" height="72" rx="8"/><text x="675" y="34">チェック</text><text class="sub" x="675" y="58">php -l・PHPStan</text>
<rect class="box" x="600" y="110" width="150" height="72" rx="8"/><text x="675" y="134">手元で試す</text><text class="sub" x="675" y="158">Docker の Exment</text>
<rect class="box" x="600" y="210" width="150" height="62" rx="8"/><text x="675" y="232">アップロード</text><text class="sub" x="675" y="254">本番は最後に</text>
<path class="line" marker-end="url(#ai1)" d="M140 136H188"/>
<path class="line" marker-end="url(#ai1)" d="M188 158H142"/>
<path class="line" marker-end="url(#ai1)" d="M280 72V108"/>
<path class="line" marker-end="url(#ai1)" d="M370 146H408"/>
<path class="line" marker-end="url(#ai1)" d="M560 130C580 130 580 46 598 46"/>
<path class="line" marker-end="url(#ai1)" d="M675 82V108"/>
<path class="line" marker-end="url(#ai1)" d="M675 182V208"/>
<path class="line" marker-end="url(#ai1)" d="M600 166H585V288H75V184"/>
<text class="sub" x="330" y="272">うまく動かないときは、エラーを見せて直してもらう</text>
</svg>

## 1. AI に正しい資料を読ませる
AI は、Exment のことをよく知りません。古い書き方や、ない関数を書くことがあります。  
自分のサイトと**同じ版の Exment のソース**を手元に置き、読ませてください。

~~~bash
mkdir exment-dev && cd exment-dev
# 読むための Exment（自分のサイトと同じ版のタグ。例：v7.2.9）
git clone --depth 1 -b v7.2.9 https://github.com/exceedone/exment.git exment
# 見本のプラグイン
git clone --depth 1 https://github.com/exment-git/plugin-sample.git plugin-sample
# 作るプラグイン（自分のリポジトリー）
mkdir HelloExment
~~~

AI に読ませるとよいもの：

| もの | 場所 |
| --- | --- |
| プラグインの種類 | `exment/src/Enums/PluginType.php` |
| 種類ごとに継承するクラス | `exment/src/Services/Plugin/Plugin*Base.php` |
| config.json のチェック | `exment/src/Services/Plugin/PluginInstaller.php`・`exment/src/Validator/PluginNamespaceRule.php` |
| 本体の開発のしかた | `exment/docs/development.md` |
| このマニュアル | [はじめてのプラグイン](/ja/plugin_first)・[プラグイン作成方法](/ja/plugin_quickstart)・[プラグインリファレンス](/ja/plugin_reference)。もとの Markdown は [exceedone/exment-manual](https://github.com/exceedone/exment-manual) の `docs/ja/` にあります |
| 見本 | `plugin-sample/`・公式プラグインの [exceedone/exment-plugins](https://github.com/exceedone/exment-plugins) |

## 2. 頼み方のひな形
そのままコピーして、`（ ）` を書きかえて使えます。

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
AI のツールの多くは、リポジトリーに置いた指示のファイルを毎回読みます。読むファイルの名前は、ツールによってちがいます（例：Claude Code は `CLAUDE.md`、GitHub Copilot は `.github/copilot-instructions.md`、`AGENTS.md` を読むツールもあります）。同じ中身を置いてください。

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
AI が書いたコードは、人が書いたコードと同じように見直してください。

1. **動く前のチェック**：`php -l` と PHPStan（[おすすめの開発環境](/ja/develop_environment#コードのチェック)）。
2. **手元で試す**：手元の Exment（Docker）にアップロードし、ふつうのユーザーでも試します。見られないはずのデータが見えないかも確かめます。
3. **目で見るところ**
   - config.json の必須の項目と、namespace。
   - 権限：`getValueQuery()`・`hasPermission()` を使っているか。DB を直接読んでいないか。
   - CSRF：フォームに `@csrf` があるか。
   - エスケープ：エスケープしない Blade の書き方（`{!! !!}`）がないか。
   - 秘密：キーやパスワードがコードに書かれていないか。
   - ない関数を使っていないか（エラーにならなくても、ソースで確かめる）。
4. **本番は最後に**：手元で動いてから、本番にアップロードします。

## 5. AI に渡してはいけないもの
- API のキー・パスワード・`.env` の中身・本番のデータベースの中身。
- お客様や社員の名前・メールアドレスなどの、本当のデータ。試すときは、作ったデータを使ってください。
- AI のツールの設定で、ファイルを送ってよい範囲や、コマンドを動かしてよい範囲を決めておいてください。

## 実際の作り方：Exment の公式プラグインも Claude で作っています {#real-case}
Exment の公式プラグインは、エクシード・ワンの代表が **Claude Code** で作っています。コードは公開のリポジトリー [exceedone/exment-plugins](https://github.com/exceedone/exment-plugins) にあり、だれでも中身と進み方を見られます。

数字で見ると、次のとおりです（2026-11-29 に GitHub で数えました）。

| | 数 |
| --- | --- |
| 公式プラグイン | **7 つ**（ExmentPM・ExmentPMBacklog・ExmentSupportDesk・ExmentGroupware・ExmentCRM・ExmentAttachmentExport・ExmentKintone） |
| この 30 日にマージした PR | **263** |
| この 30 日のリリース | **59**（そのうち ExmentPM が 34。タグは `ExmentPM-v1.11.0` のような形） |
| CI で動くテストのスクリプト | **78** |

AI が書いても、決まりは人が書くときと同じです。

- **変更はすべて PR を通ります。** main に直接は入れません。
- **PR ごとに CI が自動で動きます**（[.github/workflows](https://github.com/exceedone/exment-plugins/tree/main/.github/workflows)）。
  - `check`：PHP 8.2 と 8.3 で全部の PHP を `php -l`、各プラグインの config.json を確かめる
  - `php-cs-fixer`：書き方を Exment 本体とそろえる
  - `phpstan`：Exment 7 を入れて、静的に確かめる
  - `exmentpm-script`：画面の JavaScript を `node --check` で読み、プラグインごとのテスト（PHP と Node.js）を動かす。日本語と英語の言葉がそろっているかも確かめる
  - `No internal references`：公開のリポジトリーに、社内の課題の番号や人の名前が入っていないか
- **リリースは署名つきです。** 版のタグを付けると、CI が zip を作って GitHub の Releases に置きます。Exment に同梱する公式プラグインは、そのリリースの情報（zip の sha256 など）に Ed25519 で署名します。Exment は、信頼する鍵で署名されたリリースだけを表示・インストールします。**署名の鍵は人が管理し、AI には見せません。**

### 9 つの手順 {#ai-workflow}
公式プラグインで使っている流れです。どのプラグインでも、同じようにできます。

<svg class="flow" viewBox="0 0 760 350" role="img" aria-label="AI で作るときの 9 つの手順">
<title>1 頼む、2 AI が読んで計画を出す、3 あなたが決める、4 AI がコードとテストを書く、5 CI が確かめる、6 画面で試す、7 マージ、8 リリース、9 アップロードして入れる。5 と 6 で問題があれば 4 にもどる。仕様・コード・テストの結果は、それぞれ複数人でレビューする。1・3・8・9 は人がする</title>
<defs><marker id="ai3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box main" x="10" y="40" width="124" height="72" rx="8"/><text x="72" y="64">① 頼む</text><text class="sub" x="72" y="88">やりたいことを書く</text>
<rect class="box" x="162" y="40" width="124" height="72" rx="8"/><text x="224" y="64">② 計画</text><text class="sub" x="224" y="88">AI が読んで考える</text>
<rect class="box main" x="314" y="40" width="124" height="72" rx="8"/><text x="376" y="64">③ 決める</text><text class="sub" x="376" y="88">あなたが選ぶ</text>
<rect class="box" x="466" y="40" width="124" height="72" rx="8"/><text x="528" y="64">④ 書く</text><text class="sub" x="528" y="88">AI がコードとテスト</text>
<rect class="box" x="618" y="40" width="124" height="72" rx="8"/><text x="680" y="64">⑤ CI</text><text class="sub" x="680" y="88">テスト・チェック</text>
<rect class="box" x="618" y="170" width="124" height="72" rx="8"/><text x="680" y="194">⑥ 画面で試す</text><text class="sub" x="680" y="218">人か、試す係の AI</text>
<rect class="box" x="466" y="170" width="124" height="72" rx="8"/><text x="528" y="194">⑦ マージ</text><text class="sub" x="528" y="218">CI が通ったら</text>
<rect class="box main" x="314" y="170" width="124" height="72" rx="8"/><text x="376" y="194">⑧ リリース</text><text class="sub" x="376" y="218">版を上げて zip に</text>
<rect class="box main" x="162" y="170" width="124" height="72" rx="8"/><text x="224" y="194">⑨ 入れる</text><text class="sub" x="224" y="218">zip をアップロード</text>
<path class="line" marker-end="url(#ai3)" d="M134 76H160"/>
<path class="line" marker-end="url(#ai3)" d="M286 76H312"/>
<path class="line" marker-end="url(#ai3)" d="M438 76H464"/>
<path class="line" marker-end="url(#ai3)" d="M590 76H616"/>
<path class="line" marker-end="url(#ai3)" d="M680 112V168"/>
<path class="line" marker-end="url(#ai3)" d="M618 206H592"/>
<path class="line" marker-end="url(#ai3)" d="M466 206H440"/>
<path class="line" marker-end="url(#ai3)" d="M314 206H288"/>
<path class="line" marker-end="url(#ai3)" d="M680 40V22H528V38"/>
<text class="sub" x="604" y="10">通らなければ直す</text>
<rect class="box main" x="20" y="170" width="24" height="16" rx="3"/><text class="sub left" x="52" y="178">人がする</text>
<rect class="box" x="20" y="196" width="24" height="16" rx="3"/><text class="sub left" x="52" y="204">AI・CI</text>
<rect class="box group" x="20" y="222" width="24" height="16" rx="8"/><text class="sub left" x="52" y="230">レビュー</text>
<rect class="box group" x="306" y="116" width="140" height="38" rx="12"/><text class="sub" x="376" y="128">仕様のレビュー</text><text class="sub" x="376" y="143">複数人で確認</text>
<rect class="box group" x="458" y="250" width="140" height="38" rx="12"/><text class="sub" x="528" y="262">コードのレビュー</text><text class="sub" x="528" y="277">複数人で確認</text>
<rect class="box group" x="610" y="250" width="140" height="38" rx="12"/><text class="sub" x="680" y="262">テスト結果のレビュー</text><text class="sub" x="680" y="277">複数人で確認</text>
<text class="sub" x="380" y="312">⑤・⑥ で問題があれば、④ にもどって AI が直します</text>
<text class="sub" x="380" y="334">本番に入れる前に、バックアップを取ります</text>
</svg>

1. **頼む**：やりたいことを、ふつうの言葉で書きます（GitHub の Issue など）。「だれが・どの画面で・何に困っているか」を書くと、よい案が出ます。
2. **計画**：AI が、Exment 本体のソースとマニュアル、プラグインのリポジトリーを読み、作り方の案を出します。選べるところがあれば、案を並べてもらいます。
3. **決める（仕様のレビュー）**：AI の案を**複数人でレビュー**し、画面の形・データの持ち方・初めは止めておくかなど、**設計は人が決めます**。
4. **書く**：AI がブランチを作り、コードとテストを書いて、PR を出します。
5. **CI**：PR を出すと、テストと静的なチェックが自動で動きます。落ちたら、AI がログを読んで直します。
6. **画面で試す**：テスト用の Exment に入れて、ブラウザーで試します。人が試すか、**試すことだけをする別の AI のセッション**に頼みます。ふつうのユーザーでも試します。テストの結果（CI のログと画面）は、**複数人でレビュー**します。
7. **マージ（コードのレビュー）**：PR の差分を**複数人でレビュー**し、CI が通り、画面で確かめたらマージします。
8. **リリース**：版を上げて、タグを付けます。CI が zip を作ります（公式プラグインは署名もします）。**リリースしてよいかは人が決めます。**
9. **入れる**：[バックアップ](/ja/backup)を取ってから、[プラグインの画面で zip をアップロード](/ja/plugin#どうやって入れるか)します。

### 人は、レビューに力を集中する {#focus-on-review}
**AI が書き、人が確かめます。** 仕様・コード・テストの結果は、それぞれ**複数の人がレビュー**します。人の力は、このレビューに集めて、品質を上げます。

- **書くのは速くなりました。** AI はコードもテストも短い時間で書きます。時間がかかるのは、それが正しいかを確かめるところです。品質を決めるのも、そこです。
- **見る人がちがうと、見つかる問題もちがいます。** 使う人の目・作りの目・安全の目では、気づくことがちがいます。1 人では見落とすものも、何人かで見ると見つかります。
- **AI の報告は、レビューの材料です。** 合格の印ではありません。

| レビュー | いつ | 見ること |
| --- | --- | --- |
| 仕様のレビュー | ② の案が出たら | 作るものが合っているか。画面・データ・権限・初めは止めておくか |
| コードのレビュー | PR が出たら | 差分が小さいか。権限・エスケープ・秘密の扱い。関係ないところを変えていないか |
| テスト結果のレビュー | ⑤ CI・⑥ 画面のあと | CI のログと画面の結果。落ちたテストや、試していないところがないか |

### 役割を分けた、いくつもの AI のセッション {#ai-roles}
大きな作業は、AI のセッションをいくつか開いて、役割を分けると進めやすくなります。人は、大事なところで OK を出します。

<svg class="flow" viewBox="0 0 760 344" role="img" aria-label="役割を分けた AI のセッション">
<title>あなたは、まとめ役の AI に頼み、報告を受ける。まとめ役は、書く AI と試す AI に頼む。書く AI は PR を出し、GitHub の CI が判定する。試す AI はそのブランチをテスト用の Exment で試す。リリースと本番は、あなたが OK したときだけ。鍵とパスワードは人だけが持つ</title>
<defs><marker id="ai4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="20" width="200" height="72" rx="8"/><text x="110" y="44">鍵・パスワード</text><text class="sub" x="110" y="68">人だけが持つ・AI に渡さない</text>
<rect class="box main" x="280" y="20" width="200" height="72" rx="8"/><text x="380" y="44">あなた</text><text class="sub" x="380" y="68">設計・リリース・本番に OK</text>
<rect class="box" x="550" y="20" width="200" height="72" rx="8"/><text x="650" y="44">リリース・本番</text><text class="sub" x="650" y="68">人が OK したときだけ</text>
<rect class="box" x="280" y="140" width="200" height="72" rx="8"/><text x="380" y="164">まとめ役の AI</text><text class="sub" x="380" y="188">計画・頼み分け・報告</text>
<rect class="box" x="10" y="260" width="200" height="72" rx="8"/><text x="110" y="284">書く AI</text><text class="sub" x="110" y="308">ブランチでコードとテスト</text>
<rect class="box" x="280" y="260" width="200" height="72" rx="8"/><text x="380" y="284">GitHub</text><text class="sub" x="380" y="308">PR・CI（テストが判定）</text>
<rect class="box" x="550" y="260" width="200" height="72" rx="8"/><text x="650" y="284">試す AI</text><text class="sub" x="650" y="308">テスト用の Exment で画面</text>
<path class="line" marker-start="url(#ai4)" marker-end="url(#ai4)" d="M380 94V138"/>
<text class="sub left" x="390" y="116">頼む・報告</text>
<path class="line" marker-end="url(#ai4)" d="M480 56H548"/>
<text class="sub" x="514" y="46">OK</text>
<path class="line" marker-start="url(#ai4)" marker-end="url(#ai4)" d="M278 176H110V258"/>
<path class="line" marker-start="url(#ai4)" marker-end="url(#ai4)" d="M482 176H650V258"/>
<path class="line" marker-end="url(#ai4)" d="M210 296H278"/>
<text class="sub" x="244" y="286">PR</text>
<path class="line" marker-end="url(#ai4)" d="M480 296H548"/>
<text class="sub" x="514" y="286">ブランチ</text>
</svg>

- **まとめ役**：やることを分けて、ほかのセッションに頼み、結果をまとめてあなたに報告します。
- **書く係**：ブランチで、コードとテストを書いて PR を出します。
- **試す係**：テスト用の Exment で、ブラウザーから画面を試すことだけをします。書いた係とは別の目で見るので、見落としが減ります。
- 同時に動かすセッションは、パソコンのメモリーに合わせて少なめにします。同じ手元の環境を使うときは、ファイルを丸ごと置きかえず、差分だけを当てます。

### 人がすること {#human-role}
AI にたくさん任せても、次のことは人がします。

- **何を作るか、どう作るか（設計）を決める。**
- **仕様・コード・テストの結果を、複数人でレビューする。**
- **リリースと、本番の変更に OK を出す。** 本番のサーバーや設定は、人が確かめてから変えます。
- **パスワード・API のキー・署名の鍵を AI に渡さない。** `.env` も見せません。
- **安全にかかわるところを自分で見る**：権限・ログイン・ファイルのアップロード・外へのつなぎ・秘密の扱い。
- **バックアップを取る。** 入れる前に、データとファイルのバックアップを取ります。

### 使ってわかったコツ {#ai-tips}
- **1 つの PR に 1 つの話題。** 小さい PR は見直しやすく、CI も早く終わります。
- **小さい差分で頼む。** 「関係ないところは変えない」「ファイルを丸ごと書き直さない」と書きます。
- **決まりはリポジトリーの `CLAUDE.md`・`AGENTS.md` に書く。** AI は毎回それを読みます。
- **判定は CI に任せる。** 「動きました」より、CI が通ったかを見ます。
- **AI の報告は「言っていること」です。確かめてください。** テストのログ・画面・差分を、自分の目で見ます。テストが途中で止まっただけなのに「通った」に見えることもあります。
- **メールは本当に送らない。** 試すときは `MAIL_MAILER=log`（ログに書くだけ）にし、メールアドレスは `user@example.invalid` のような、届かないドメインを使います。
- **公開のリポジトリーでは、ふつうの言葉で書く。** 社内の課題の番号・人やお客様の名前を、コード・コメント・PR に書きません。

`CLAUDE.md` の例です（公式プラグインのリポジトリーの決まりを、短くしたものです）。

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

### そのまま使える頼み方 {#ai-prompts}
新しいプラグインを作り始めるとき（Claude Code の例。`（ ）` を書きかえます）：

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

バグを直して、テストを足すとき：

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
AI から Exment を使う方法は、2 つあります。目的で分けてください。

| | 開発（このページ） | データの作業 |
| --- | --- | --- |
| すること | プラグインのコードを書く | Exment のデータを探す・まとめる |
| AI が読むもの | Exment のソース・マニュアル・自分のコード | Exment のデータ（その人の権限の中だけ） |
| つなぎ方 | つながない（手元のファイルだけ） | [MCP サーバー](/ja/mcp)・[API](/ja/api) |

### MCP サーバー
Exment には、AI からつなげる MCP サーバーが入っています（v7.2.1 以降）。いまの版でできるのは、**読むことだけ**です。

<svg class="flow" viewBox="0 0 760 230" role="img" aria-label="MCP のしくみの図">
<title>MCP に対応した AI が API キーで Exment の MCP サーバーにつなぎ、その人の権限の中のデータを読む。使ったツールは操作ログに残る</title>
<defs><marker id="ai2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="40" width="180" height="80" rx="8"/><text x="100" y="68">MCP に対応した AI</text><text class="sub" x="100" y="94">AI のクライアント</text>
<rect class="box main" x="270" y="40" width="170" height="80" rx="8"/><text x="355" y="68">MCP サーバー</text><text class="sub" x="355" y="94">/api/mcp・読むだけ</text>
<rect class="box" x="530" y="40" width="220" height="80" rx="8"/><text x="640" y="68">Exment のデータ</text><text class="sub" x="640" y="94">キーのユーザーの権限の中だけ</text>
<rect class="box" x="270" y="160" width="170" height="56" rx="8"/><text x="355" y="182">操作ログ</text><text class="sub" x="355" y="202">使ったツールが残る</text>
<path class="line" marker-end="url(#ai2)" d="M190 72H268"/>
<path class="line" marker-end="url(#ai2)" d="M268 96H192"/>
<text class="sub" x="230" y="58">API キー</text>
<path class="line" marker-end="url(#ai2)" d="M440 72H528"/>
<path class="line" marker-end="url(#ai2)" d="M528 96H442"/>
<path class="line" marker-end="url(#ai2)" d="M355 120V158"/>
</svg>

- つなぐには [API キー](/ja/api_key)を使います。キーは、必要な範囲（例：`value_read`）とテーブルだけにしぼってください。
- 開発のあいだは、本番ではなく手元の Exment につなぐと安心です。
- くわしくは [MCP サーバー（AI から使う）](/ja/mcp)をご覧ください。

## 次のページ
- 種類ごとの作り方：[プラグイン作成方法](/ja/plugin_quickstart)
- [プラグインリファレンス](/ja/plugin_reference)
