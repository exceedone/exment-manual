# かんたんインストール（レンタルサーバー）
> [!WARNING] 重要
> **2026 年 11 月 28 日から 2026 年 12 月 30 日までに「かんたんインストール」で Exment を入れた方へ**  
> サーバーの設定によって、Exment の本体が、Web から見える場所に置かれていることがあります。[本体の場所の確認と移し方](/ja/installer_place)をご覧ください。確認は数分でできます。今の exment-installer.php（1.0.1 以上）では、直っています。

レンタルサーバー（Xserver・さくらインターネット など）に、**ファイルを 1 つアップロードして、ブラウザーで開くだけ**で Exment を入れる方法です。SSH や composer は使いません。  
レンタルサーバーを借りて、自分で Exment を入れたい方のためのページです。

SSH を使って自分で入れるときは、[レンタルサーバーによる環境構築](/ja/install_rental)を見てください。

<!-- mv:server_rental_easy -->
**動画で見る（77秒）**  
ファイルを 1 つ置いてから、Exment のインストール画面へ進むまでの流れが分かります。

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/server_rental_easy_ja.webp" width="1280" height="720" aria-label="かんたんインストール（レンタルサーバー）" style="max-width:100%;height:auto"><source src="/media/howto/server_rental_easy_ja.mp4" type="video/mp4"><track kind="captions" srclang="ja" label="日本語" src="/docs/media/howto/server_rental_easy_ja.vtt"></video>

<small>声：VOICEVOX:四国めたん（合成音声）。画面のデータと名前は架空です。</small>
<!-- /mv:server_rental_easy -->

## 必要なもの
- PHP 8.2〜8.4（サーバーの管理画面で選べます）
    - v7.3.3 から、PHP の安全のためのサポートが 120 日以内に終わるとき、または終わっているときは、サーバーのチェックに ⚠ が出ます（インストールは続けられます）。PHP 8.2 のサポートは 2026-12-31 で終わりました。サーバーで選べるなら 8.3 以上にしてください。
- MySQL 8.0 以上、または MariaDB 10.11 以上の、**空の**データベース（作り方は、下の「[サーバーごとの注意](/ja/install_rental_easy?id=サーバーごとの注意)」）
- FTP、またはサーバーのファイルマネージャー（ファイルをアップロードする・開くため）
- 空き容量 400MB ほど

## 手順
<div><figure class="dg" data-dg="install_rental_easy" role="group" aria-label="レンタルサーバーのかんたんインストールの流れ。1 準備、2 ファイルをアップロード、3 ブラウザーで開いてキーを入れる、4 サーバーの確認、5 ダウンロード、6 データベースの確認、7 Exment のインストール画面へ。">
<div class="dg-row">
<div class="dg-node c-gray"><i class="dg-n corner">1</i><i class="dg-i i-server"></i><div class="dg-t"><b>準備する</b><small>PHP 8.2〜8.4</small><small>空のデータベース</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue"><i class="dg-n corner">2</i><i class="dg-i i-upload"></i><div class="dg-t"><b>ファイルをアップロードする</b><small>exment-installer.php を 1 つ公開フォルダーに置く</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber"><i class="dg-n corner">3</i><i class="dg-i i-key"></i><div class="dg-t"><b>ブラウザーで開き、キーを入れる</b><small>キーは、同じフォルダーにできる exment-installer-key.php の中</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-n corner">4</i><i class="dg-i i-list"></i><div class="dg-t"><b>サーバーの確認</b><small>✗ は直してから進む</small><small>⚠ は、そのままでも進める</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue"><i class="dg-n corner">5</i><i class="dg-i i-download"></i><div class="dg-t"><b>Exment をダウンロードする</b><small>数分かかる。止まったらページを開き直して「続ける」</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue"><i class="dg-n corner">6</i><i class="dg-i i-data"></i><div class="dg-t"><b>データベースを確認する</b><small>「接続を確かめる」を押す</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green main"><i class="dg-n corner">7</i><i class="dg-i i-window"></i><div class="dg-t"><b>Exment のインストール画面へ</b><small>言語の設定から始まる</small></div></div>
</div>
</figure></div>

1. [exment-installer.zip](https://exment.net/downloads/installer/exment-installer.zip) をダウンロードして展開し、中の `exment-installer.php` を取り出します。
    zip の SHA-256 は [exment-installer.zip.sha256](https://exment.net/downloads/installer/exment-installer.zip.sha256) に書いてあります。
2. Exment を置きたいフォルダーに、`exment-installer.php` をアップロードします。
    - ドメインのトップで使う：`public_html`（さくらは `www`）
    - 一部のフォルダーで使う：`public_html/exment` など。**空のフォルダー**にしてください。
3. ブラウザーで開きます（例：`https://example.com/exment-installer.php`）。
4. **キーを入れます。** インストーラーは、同じフォルダーに `exment-installer-key.php` を作ります。FTP かファイルマネージャーでこのファイルを開き、`KEY:` のあとの文字を入れます。  
   <span class="red bold">このファイルは、ブラウザーで開いても何も表示されません。</span>ファイルを見られる人（サーバーの持ち主）だけが進められるようにするためです。
5. **サーバーの確認**を見ます。✗ があるときは、表示される対処方法のとおりに変えて、「もう一度確かめる」を押します（PHP のバージョン・memory_limit など）。⚠ は、そのままでも入れられます。
6. 「ダウンロードする」を押します。exment.net から Exment をダウンロードし、内容（sha256）を確かめて、展開・配置します。数分かかります。途中で止まったときは、ページを開き直して「続ける」を押すと、続きから進みます。
7. **データベース**：画面の案内のとおりにデータベースを作り、「接続を確かめる」を押します。ここで入れた値は保存しません。
8. 「Exment のインストール画面へ進む」を押します。インストーラーは自分（キー・作業用のファイルも）を消して、Exment のインストール画面を開きます。あとは[インストール手順](/ja/quickstart_easy)のとおりに進めます。  
    <span class="red bold">Xserver では、データベースの種類に「MariaDB」を選びます。</span>

## 置かれる場所
- Exment 本体は、**Web に公開されないフォルダー**に置きます（例：`public_html` のとなりの `exment`、`public_html/t721` なら `exment_t721`）。
- 公開するフォルダーには、Exment の `public` の中身だけを置きます。
- 公開フォルダーの外に書き込めないサーバーでは、本体を安全な場所に置けないので、インストールを止めて理由を表示します。
- `.env` には、そのサイトだけのキー（APP_KEY）を作り、`APP_ENV=production`・`APP_DEBUG=false` にします。

## サーバーごとの注意
### Xserver
- PHP のバージョン：サーバーパネル →「PHP Ver.切替」
- データベース：サーバーパネル →「MySQL設定」で、データベースとユーザーを作り、ユーザーにデータベースのアクセス権を付けます。ホスト名は「MySQL設定」に出ている名前です。
- <span class="red bold">Exment のインストール画面では、データベースの種類に「MariaDB」を選んでください。</span>Xserver のデータベースは MariaDB です。「MySQL」を選ぶと「お使いのデータベースはMariaDBですが…」と出て止まります。

### さくらインターネット
- PHP のバージョン：コントロールパネル →「スクリプト設定」
- データベース：コントロールパネル →「データベース」→「新規追加」（文字コード utf8mb4）。ユーザー名はアカウント名、ホスト名は一覧に出ている `mysqlNNN.db.sakura.ne.jp` です。

## インストーラーがしないこと
- すでにある Exment や、ほかのサイトの上に書き込みません（フォルダーにファイルがあるとき・Exment がすでにあるときは止まります）。アップデートは[アップデート](/ja/update)を見てください。
- テーブルが入っているデータベースは使いません（接続の確認で断ります）。
- exment.net 以外からファイルを取りません。内容（sha256）が違うファイルは使わずに消します。
- データベースのパスワードを保存・表示しません。
- 終わったあとに残りません（消せなかったときは、画面のとおりに FTP で消してください）。

## うまくいかないとき
- **「このリリースには PHP 8.x 以上が要ります」**：サーバーの管理画面で PHP のバージョンを上げて、ページを開き直し「続ける」を押します。
- **サーバーの確認に ⚠ が出る**：そのままでも入れられますが、次のように対処しておくと安心です。

    | ⚠ の出る行 | そのままにすると | 対処方法 |
    |---|---|---|
    | PHP の安全のためのサポート | PHP のセキュリティ修正が提供されなくなります | サーバーの管理画面で、新しいバージョンの PHP を選ぶ |
    | あるとよい拡張 | 一部の機能（多言語・計算・暗号化など）が使えません | サーバーの管理画面で有効にする |
    | メモリー（memory_limit） | 大きなデータを扱うときに、処理が途中で止まることがあります | 256M 以上にする（おすすめは 512M） |

- **キーを何度もまちがえた**：10 分ほど待ってから入れ直します。
- **はじめからやり直したい**：画面の下の「はじめからやり直す」を押します（置いた Exment のファイルも消します）。
- そのほかは[インストール時のエラー](/ja/install_error)を見てください。

## 次のページ
- [インストール手順（かんたんインストール）](/ja/quickstart_easy)：インストーラーのあとに進む画面
- [初期設定](/ja/first_setting)
