# AI のコーディングツールで開発する
Claude Code・GitHub Copilot・Cursor などの AI のコーディングツールで、Exment のプラグインを作る方法です。  
どのツールでも考え方は同じです。**正しい資料を読ませる・秘密を渡さない・できたものを自分で確かめる**、の 3 つです。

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
