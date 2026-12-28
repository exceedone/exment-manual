# アップデート
Exment を新しいバージョンにアップデートする手順を説明します。このページは、サーバーで作業するインフラ担当者向けです。  
各バージョンの変更内容は、[リリースノート](/ja/release_note)をご覧ください。  
覚えるコマンドは `php artisan exment:update` だけです。版ごとの使い方は、[Exment の更新](/ja/update_vs_upgrade)をご覧ください。

## アップデートの流れ
1. **現在のバージョンを確認する**
2. **バックアップを取る**
3. **アップデートする**（現在のバージョンによって手順が異なります）
4. **アップデート後に確認する**（同梱の公式プラグインの新しいバージョンも確認します）

<svg class="flow has-tall" viewBox="0 0 760 244" role="img" aria-label="アップデートの流れ"><title>現在のバージョンを確認し、バックアップを取り、アップデートし、アップデート後に確認する。アップデートの手順は現在のバージョンによって異なるので、「どの手順を使うか」の表で確認する</title><defs><marker id="up1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"></path></marker></defs><rect class="box" x="10" y="34" width="170" height="96" rx="8"></rect><circle cx="95" cy="34" r="15" style="fill:var(--vp-c-brand-1)"></circle><text x="95" y="35" style="fill:var(--vp-c-bg);font-weight:700">1</text><text x="95" y="72" style="font-size:14px">バージョンを確認</text><text class="sub" x="95" y="97">システム設定</text><path class="line" marker-end="url(#up1)" d="M180 82H198"></path><rect class="box" x="200" y="34" width="170" height="96" rx="8"></rect><circle cx="285" cy="34" r="15" style="fill:var(--vp-c-brand-1)"></circle><text x="285" y="35" style="fill:var(--vp-c-bg);font-weight:700">2</text><text x="285" y="72" style="font-size:14px">バックアップを取る</text><text class="sub" x="285" y="97">zip をダウンロード</text><path class="line" marker-end="url(#up1)" d="M370 82H388"></path><rect class="box main" x="390" y="34" width="170" height="96" rx="8"></rect><circle cx="475" cy="34" r="15" style="fill:var(--vp-c-brand-1)"></circle><text x="475" y="35" style="fill:var(--vp-c-bg);font-weight:700">3</text><text x="475" y="72" style="font-size:14px">アップデートする</text><text class="sub" x="475" y="97">手順を選ぶ</text><path class="line" marker-end="url(#up1)" d="M560 82H578"></path><rect class="box" x="580" y="34" width="170" height="96" rx="8"></rect><circle cx="665" cy="34" r="15" style="fill:var(--vp-c-brand-1)"></circle><text x="665" y="35" style="fill:var(--vp-c-bg);font-weight:700">4</text><text x="665" y="72" style="font-size:14px">確認する</text><text class="sub" x="665" y="97">アップデートの後</text><path class="line" marker-end="url(#up1)" d="M475 130V166"></path><rect class="box group" x="260" y="168" width="430" height="62" rx="8"></rect><text x="475" y="189" style="font-size:14px">現在のバージョンによって、手順が異なります</text><text class="sub" x="475" y="212">「どの手順を使うか」の表で確認する</text></svg><svg class="flow-tall" viewBox="0 0 360 420" role="img" aria-label="アップデートの流れ。1 いまのバージョンを確認、2 バックアップを取る、3 アップデートする、4 終わったあとに確認する。"><rect width="360" height="420" rx="12" fill="#ffffff"/><rect x="14" y="14" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="34" r="13" fill="#1d5fd6"/><text x="36" y="39" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">1</text><text x="58" y="39" font-size="16" fill="#0f2150" font-weight="700">いまのバージョンを確認する</text><text x="58" y="61" font-size="14" fill="#0f172a">「システム設定」の</text><text x="58" y="82" font-size="14" fill="#0f172a">「システムのバージョン情報」</text><path d="M180 97V109" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 107h14l-7 9z" fill="#0f2150"/><rect x="14" y="118" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="138" r="13" fill="#1d5fd6"/><text x="36" y="143" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">2</text><text x="58" y="143" font-size="16" fill="#0f2150" font-weight="700">バックアップを取る</text><text x="58" y="165" font-size="14" fill="#0f172a">zip をダウンロードし、中の .sql が</text><text x="58" y="186" font-size="14" fill="#0f172a">0 バイトでないことを見る</text><path d="M180 201V213" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 211h14l-7 9z" fill="#0f2150"/><rect x="14" y="222" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><circle cx="36" cy="242" r="13" fill="#1d5fd6"/><text x="36" y="247" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">3</text><text x="58" y="247" font-size="16" fill="#0f2150" font-weight="700">アップデートする</text><text x="58" y="269" font-size="14" fill="#0f172a">いまのバージョンで手順が違う</text><text x="58" y="290" font-size="14" fill="#0f172a">（ページの表で選ぶ）</text><path d="M180 305V317" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 315h14l-7 9z" fill="#0f2150"/><rect x="14" y="326" width="332" height="80" rx="10" fill="#eef4ff" stroke="#127f8e" stroke-width="1.5"/><circle cx="36" cy="346" r="13" fill="#127f8e"/><text x="36" y="351" font-size="15" fill="#ffffff" font-weight="700" text-anchor="middle">4</text><text x="58" y="351" font-size="16" fill="#0f2150" font-weight="700">終わったあとに確認する</text><text x="58" y="373" font-size="14" fill="#0f172a">「現在のバージョン」が新しいか</text><text x="58" y="394" font-size="14" fill="#0f172a">画面が開くか</text></svg>

## 1. 現在のバージョンを確認する
- 画面で確認する場合：「システム設定」の［基本設定］にある「システムのバージョン情報」→「現在のバージョン」
- ファイルで確認する場合：`composer.lock` の `exceedone/exment` の `version`

## 2. バックアップを取る
アップデートの前に、データのバックアップを取ってください。詳しくは[バックアップ](/ja/backup)をご覧ください。

- 管理者で Exment にログインし、左メニューの「設定：システム」→「バックアップ」を開きます（以前のバージョンから使用しているサイトでは「管理者設定」→「バックアップ」）。
- 右上の［バックアップ］ボタンをクリックします。データと添付ファイルのバックアップが作成されます。
- 作成されたバックアップファイルをクリックして、ダウンロードしておきます。
- ダウンロードした zip を開き、名前が `.sql` で終わるファイルのサイズを見ます。0 バイトのものがあれば、バックアップは完全ではありません。取り直してから、アップデートしてください。くわしくは[バックアップの確かめ方](/ja/backup?id=check_backup_db)をご覧ください。
- 更新のあとにくらべるために、おもなテーブルのデータの件数を控えておきます。
- `composer.json` と `composer.lock` も、Exment のフォルダーの外に写しておきます。[更新の前の版に戻す](/ja/update?id=go-back)ときに要ります。

※ 後述の「アップデートバッチ」を使用する場合は、バッチが自動でバックアップを取ります。

※ MySQL のサーバーで、自分で `mysqldump` を使ってダンプを取るサイトは、先に[自分で mysqldump を使うとき](/ja/backup?id=mysqldump-mysql)をお読みください。

## 3. アップデートする
### どの手順を使うか
現在のバージョンと、アップデート先のバージョンによって決まります。

まず表で、現在のバージョンの行を見てください。

| 現在のバージョン | 上げる先 | すること |
|---|---|---|
| **7.3.11 以上** | 7.3 の中 | [ふつうのアップデート](/ja/update?id=ふつうのアップデート) |
| **7.3.10 以前の 7.3** | 7.3 の中 | 最初の 1 回だけ[composer.json の修正手順](/ja/update_vs_upgrade?id=composer-json-の修正手順)。次からは[ふつうのアップデート](/ja/update?id=ふつうのアップデート) |
| **7.2.15 以上** | 7.2 の中 | [ふつうのアップデート](/ja/update?id=ふつうのアップデート) |
| **7.2.14 以前の 7.2** | 7.2 の中 | 最初の 1 回だけ[composer.json の修正手順](/ja/update_vs_upgrade?id=composer-json-の修正手順)。次からは[ふつうのアップデート](/ja/update?id=ふつうのアップデート) |
| **7.2.x** | 7.3 | <span class="red bold">[v7.3 へのアップデート](/ja/update/v7_3_0)</span> |
| **7.0.x・7.1.x** | 7.0.10・7.1.7 | 下記の「B. コマンドで行う」の 4 行か、[リリースノート](/ja/release_note)の v7.0.10・v7.1.7 のコマンドか、下記の「D. zip で差しかえる」 |
| **7.0.x・7.1.x** | 7.2 | [ふつうのアップデート](/ja/update?id=ふつうのアップデート)。7.3 へは、7.2 にしたあとで、上の「7.2.x」の行のとおりに上げます |
| **6.2.x** | 6.2.24 | [リリースノート](/ja/release_note)の v6.2.24 のコマンドか、下記の「D. zip で差しかえる」 |
| **6.x 以下** | 7 | 先に[古い版から上げるとき](/ja/update?id=古い版から上げるとき)の手順 |

**気をつけること**

- **SAML でログインしているサイト**は、「composer.json の修正手順」を行わないでください。先に、[そのページの注意](/ja/update_vs_upgrade?id=composer-json-の修正手順)をお読みください。
- **7.3.10・7.2.14 以前のサイト**は、いつもの手順では、エラーが出ずに前の版のままになったり、Composer 2.9 以上で `composer update` が止まったりすることがあります。
- **7.2.x から 7.3 へ**は、composer.json の書き方によっては、`composer update` だけでは 7.2 のままです。
- **7.0・7.1 の中で上げるとき**は、ふつうの `composer update` ではありません。
- v7.0.x から v7.1.0 以上にアップデートすると、<span class="red bold">画面のデザインが「モダン」に変わります。</span>以前の表示に戻す場合は、「システム設定」の[画面のデザイン](/ja/system_setting?id=画面のデザイン)で「クラシック」を選択してください。

### ふつうのアップデート
方法は 4 つあります。どの方法でも、処理の内容は同じです（バックアップ → 新しいプログラムの取得 → データベースの更新）。

| 方法 | 適したケース |
|---|---|
| **A. アップデートバッチ（おすすめ）** | サーバーでファイルを 1 つ実行するだけで済ませたい |
| **B. コマンドで行う** | 1 つずつ自分で実行したい |
| **C. 自動アップデート** | 毎日、自動で最新のバージョンにしたい（[自動アップデート](/ja/update_auto)） |
| **D. zip で差しかえる** | composer のコマンドを使えない（zip で入れたサイト） |

#### A. アップデートバッチ（おすすめ）
> <span class="red bold">Exment 6.2・7.0・7.1 のサイトへ</span>：2 行目が `v1.4.1` 以上のアップデートバッチをお使いください。それより前のバッチで更新したサイトは、`php artisan exment:update` をもう 1 回実行し（確認の質問が出たら yes）、`php artisan migrate:status` に Pending が残っていないことを確かめてください。

**(1) バッチをダウンロードする（初回のみ）**

Exment をインストールしたフォルダー（プロジェクトのルートディレクトリ）に配置します。

| サーバー | 手順 |
|---|---|
| Windows | [ExmentUpdateWindows.bat](https://exment.net/downloads/cmd/ExmentUpdateWindows.bat) をダウンロードして、フォルダーに配置する |
| Linux | 下記のコマンド（`ExmentUpdateLinux.sh`） |
| Xserver | 下記のコマンド（`ExmentUpdateLinuxXserver.sh`） |
| さくらインターネット | 下記のコマンド（`ExmentUpdateLinuxSakura.sh`） |
| Mac | [ExmentUpdateLinux.sh](https://exment.net/downloads/cmd/ExmentUpdateLinux.sh) をダウンロードしてフォルダーに配置し、`chmod 775 ExmentUpdateLinux.sh` を実行する |

Linux・Xserver・さくらインターネットの場合は、フォルダー内で次のコマンドを実行します（お使いのサーバーの 2 行のみ）。

~~~
# Linux
wget https://exment.net/downloads/cmd/ExmentUpdateLinux.sh
chmod 775 ExmentUpdateLinux.sh

# Xserver
wget https://exment.net/downloads/cmd/ExmentUpdateLinuxXserver.sh
chmod 775 ExmentUpdateLinuxXserver.sh

# さくらインターネット
wget https://exment.net/downloads/cmd/ExmentUpdateLinuxSakura.sh
chmod 775 ExmentUpdateLinuxSakura.sh
~~~

※ 2021 年 4 月 13 日より前にダウンロードしたバッチをお使いの場合は、新しいものに差し替えてください。  
※ <span class="red bold">2026 年 12 月 14 日より前にダウンロードしたバッチを、cron やタスク スケジューラで自動で動かしている場合は、データベースの更新の手前で止まっていることがあります。</span>新しいもの（2 行目が `v1.4.0` 以上。Exment 6.2・7.0・7.1 のサイトは `v1.4.1` 以上）に差し替えて、一度だけ自分で実行してください（[自動で更新している方へ](/ja/update_auto_force)）。

**(2) バッチを実行する**

フォルダー内で実行します。

~~~
# Linux・Mac
sh ExmentUpdateLinux.sh

# Xserver
sh ExmentUpdateLinuxXserver.sh

# さくらインターネット
sh ExmentUpdateLinuxSakura.sh

# Windows
ExmentUpdateWindows.bat
~~~

バッチは、次の処理を順に実行します。

- データのバックアップ
- 新しいプログラムの取得と置き換え
- データベースの更新

**バックアップの確かめ（2 行目が `v1.4.2` 以上のバッチ）：** 更新の前に、いま作ったバックアップの中を見ます。データベースのファイルが空のとき、途中で切れているとき、要るテーブルがないときは、何も変えずに止まります。サイトは前のままです。全部のファイルを終わりまで見るわけではないので、おもな 5 つのテーブルのほかの `.sql` が途中で切れていることには、気づかないことがあります。下の項目も、`v1.4.2` 以上のバッチの動きです。

- Windows 用は、2 行目が `v1.4.2` 以上のファイルだけをお使いください。`v1.4.0` のファイルが残っているときは、新しいファイルに置きかえてください。
- 止まったときは、そのバックアップでリストアしないでください。画面（自動のときはログ）に出る理由を直して、もう一度実行します。
- 多いのは、データベースのユーザーに権限が足りないときです。[要る権限と、付けるコマンド](/ja/backup?id=backup-db-rights)をご覧ください。
- 権限を付けられないとき（レンタルサーバーなど）は、phpMyAdmin など、ほかの方法でデータベースのバックアップを取り、下の「B. コマンドで行う」で更新してください。
- バックアップを S3・FTP・SFTP などに置いているサイトでは、バッチは中を見られません。1 行のお知らせを出して、そのまま更新します。[バックアップの確かめ方](/ja/backup?id=check_backup_db)のとおりに、自分で確かめてください。
- 更新できるのは、Exment 6.2・7.0・7.1・7.2・7.3 です。それぞれの系列の中で更新します。ほかの版（開発版など）や、版が分からないときは、更新の前に止まります。
- 同じフォルダーで、2 つ同時には動きません（Linux・Mac・Xserver・さくら用）。動いているあいだは、Exment のフォルダーに `exment-update.lock` というフォルダーができ、終わると消えます。強制的に終わったとき（サーバーが止まったときなど）は残ります。12 時間より古いものは、1 行のお知らせを出して、そのまま更新を続けます。それより新しいあいだは「Another run of this script is going on …」と出て、何もしません。すぐに動かすときは、ほかに動いていないことを確かめてから、Exment のフォルダーで `rm -r exment-update.lock` を実行し、もう一度動かしてください。 Windows 用も、2 つ同時には動きません。強制的に終わっても、消すものは残りません。
- 更新が途中で切れて、Exment が起動しなくなったときは、もう一度動かすと、することが出ます（Linux・Xserver・さくら用は前の部品にもどす、Windows 用は新しい部品を入れ直す）。そのとおりに実行してから、もう一度動かしてください。`composer.lock` がなかったサイトでは、前の版にはもどらず、次に動かしたときに更新が終わります。
- 前の `composer update` が途中で切れて、`composer.lock` の版と、入っている Exment の版の系列がちがうときは、更新の前に止まり、続け方を出します。そのとおりに実行してから、もう一度動かしてください。
- SQL Server のサイトでは使えません。Exment のバックアップが動かないため、いつも更新の前に止まります。[SQL Server のバックアップ](/ja/backup_sqlserver)を取り、下の「B. コマンドで行う」で更新してください。
- v1.4.2 は、Xserver・さくらインターネットの実機では、まだ確かめていません。
- データベースの更新で止まり、直せないときは、[更新の前の版に戻す](/ja/update?id=go-back)をご覧ください。

Exment 6.2・7.0・7.1 のサイトは、2 行目が `v1.4.1` 以上のバッチをお使いください（ほかの版は `v1.4.0` 以上）。v1.4.1 は、これらの版でもデータベースを更新します。また、6.2 で新しい Composer（2.9 以上）が `composer update` を止めたときは、Exment だけを更新します（Laravel などは上がりません）。

#### B. コマンドで行う
先に、上記の「2. バックアップを取る」を行ってください。  
その後、フォルダー内で次のコマンドを実行します。

~~~
cd (プロジェクトのルートディレクトリ)
composer update
php artisan exment:update
~~~

**7.2・7.1・7.0 のまま更新するとき**は、上のコマンドの代わりに、次の 4 行を実行してください（7.1 は `~7.1.0`、7.0 は `~7.0.0` と書きます）。composer.json の書き方によっては、`composer update` だけで、7.3 などの新しい系列に上がります。

~~~
composer require --no-update "exceedone/exment:~7.2.0"
composer config audit.ignore PKSA-2q83-1815-s24b
composer update
php artisan exment:update
~~~

- 2 行目は、番号の並びを書き直します。config → audit → ignore に自分で入れた番号は消えます。あるときは、全部の番号を空白で区切って、1 つのコマンドに書いてください。
- composer.json に `aacotroneo/laravel-saml2` が残っているサイトは、[リリースノート](/ja/release_note)のコマンド（7.1・7.0）か、[Exment の更新](/ja/update_vs_upgrade)のコマンド（7.2）を使ってください。
- 7.1・7.0 の本番のサイト（APP_ENV=production）では、`php artisan exment:update` が「Are you sure you want to run this command?」と聞きます。はじめは No なので、y を押して「● Yes」になったのを見てから Enter を押してください。そのまま Enter を押すと「Command cancelled.」と出て、データベースは更新されません（そのときは、もう一度実行してください）。cron など、端末のない所では、聞かずに「Command cancelled.」と出て、データベースは更新されません（終わりのコードは 0 です）。そのときは、続けて `php artisan migrate --force` を実行してください。

**6.2 のサイト**は、次の 3 行です。`-W` は付けません。名前を書かない `composer update` も使いません。

~~~
composer require --no-update "exceedone/exment:~6.2.0"
composer update exceedone/exment exceedone/laravel-admin
php artisan exment:update
~~~

- composer.json に `aacotroneo/laravel-saml2` が残っているサイトは、[リリースノート](/ja/release_note)の v6.2.24 にある、そのサイト用の手順を使ってください。
- 6.2 の本番のサイト（APP_ENV=production）では、`php artisan exment:update` が「Are you sure you want to run this command?」と聞きます。はじめは No なので、y を押して「● Yes」になったのを見てから Enter を押してください。そのまま Enter を押すと「Command cancelled.」と出て、データベースは更新されません（そのときは、もう一度実行してください）。cron など、端末のない所では、聞かずに「Command cancelled.」と出て、データベースは更新されません（終わりのコードは 0 です）。そのときは、続けて `php artisan migrate --force` を実行してください。

どの場合も、最後に 2 つ確かめてください。`php artisan migrate:status` に Pending がないこと（版だけを見ても、データベースが更新されたかは分かりません）と、`composer show exceedone/exment` の版です。その系列のいちばん新しい版になっていないときは、その版の[リリースノート](/ja/release_note)をご覧ください。

- 新しいバージョンの公開直後は、まだ取得できない場合があります。その場合は、10〜20 分待ってから、もう一度実行してください。
- （7.0〜7.3 のサイト）`composer update` が「security advisories」と出て止まるときは、composer.json の config → audit → ignore を見てください。何もなければ、`composer config audit.ignore PKSA-2q83-1815-s24b` を実行してからやり直します。もう番号が書いてあるときは、消えないように、その並びに書き足してください（tcpdf の知らせです。公式の zip のサイトには、はじめから入っています）。止まっても、サイトは前の版のままです。7.3.12 以降のサイトは、そのまま `php artisan exment:update` を実行しても、これを直して更新します。
- （7.2・7.3 のサイト）`robrichards/xmlseclibs` の名前と「security advisories」が出て止まるときは、`composer update exceedone/exment -o` を実行してから、`php artisan exment:update --no-composer` に進んでください。Exment だけが新しくなり、ほかの部品は今の版のままです。止まっても、サイトは前の版のままです。この知らせは、無視する設定に入れないでください。`--no-composer` を付けると、直すものと、手で打つ命令（`composer require …`、`composer update -W`）が画面に出ますが、いまは打たないでください。
- スクリプトや cron から動かすときは、[Exment の更新](/ja/update_vs_upgrade)の早見表をご覧ください（版によっては付けるものがあります）。

**レンタルサーバー（Xserver など）のとき**

- Xserver では、`composer update` の代わりに `composer update --ignore-platform-reqs` を実行してください。Xserver には、PHP の Sodium 拡張が初期状態でインストールされていないためです（インストールが必要な場合は、Xserver のサポートにお問い合わせください）。
- SSH で使用する `php` のバージョンが、サーバーの管理画面で選択した PHP と異なる場合があります。`php --version` で、同じバージョンかを確認してください。異なる場合は、`~/bin/php` をそのバージョンにリンクするか、`/usr/bin/php8.3 artisan exment:update` のようにフルパスで実行します（[レンタルサーバー](/ja/install_rental)）。

#### C. 自動アップデート
毎日、新しいバージョンがあるかを確認し、ある場合はアップデートバッチを実行します。設定方法は、[自動アップデート](/ja/update_auto)をご覧ください。

- 自動アップデートでアップデートできるのは、「ふつうのアップデート」の範囲のみです。**v6 から v7 のような、メジャーバージョンをまたぐアップデートはできません**。詳しくは、下記の「[版の番号と、上がる範囲](/ja/update?id=版の番号と、上がる範囲)」をご覧ください。

#### D. zip で差しかえる（composer のコマンドを使えないとき）
zip で入れたサイトは、バックアップを取ってから次のとおりにします。使う zip は、今の版の系列のものです（6.2 のサイトは `exment_v6_2_23.zip` など。[ダウンロード](https://exment.net/download/)の表をご覧ください）。

<span class="red bold">今のフォルダーの上にも、となりにも展開しないでください（zip の中の `.env` で、データベースの設定と `APP_KEY` が置きかわります。zip の中のフォルダーの名前は `exment` なので、となりで展開しても上書きになります）。</span>

1. zip を `/tmp` など、別のフォルダーで展開します。
2. 今のサイトで、メンテナンスの表示にします。

    ```
    php artisan down --render="errors::503"
    ```

3. 新しいフォルダーの `storage` を消し、今の `storage`・`.env`・`app/Exment`・`app/Admin`（あるとき）と、自分で足した・変えた `public` と `config` のファイルをコピーします（持ち主と権限も同じにします）。 新しいフォルダーの `bootstrap/cache/*.php` を消します（フォルダーは残します）。
4. フォルダーの名前を入れかえます（例：今のフォルダーを `exment_old` に、新しいフォルダーを `exment` に。古いフォルダーは残します）。
5. 新しいフォルダーで、次を実行します。`migrate:status` で Pending がないことを確かめてから、`up` します。

    ```
    php artisan exment:update
    php artisan migrate:status
    php artisan up
    ```

- 古いフォルダーにもどしたときも、`php artisan up` をしてください。
- Exment 6.2・7.0・7.1 の本番のサイト（APP_ENV=production）では、`php artisan exment:update` が「Are you sure you want to run this command?」と聞きます。はじめは No なので、y を押して「● Yes」になったのを見てから Enter を押してください。7.2・7.3 の新しい版は聞きません。
- composer で部品を足したサイト（SAML・LDAP・S3 など）は、composer の手順で更新してください。

### 古い版から上げるとき
次のバージョンをまたぐ場合は、手作業の手順が必要です。アップデートバッチや自動アップデートではアップデートできません。  
現在のバージョンから最新のバージョンまでの間にある、すべての該当ページをご確認ください。

| バージョンの区切り | 手順のページ |
|---|---|
| v3.x 以下 → v4.0.x | [v4.0 へのアップデート](/ja/update/v4_0) |
| v4.3.x 以下 → v4.4.x 以上 | [v4.4 へのアップデート](/ja/update/v4_4) |
| v4.4.x 以下 → v5.0.0 以上 | [v5.0 へのアップデート](/ja/update/v5_0_php8) |
| v5.0.x 以下 → v6.0.0 以上 | [v6.0 へのアップデート](/ja/update/v6_0_php8) |
| <span class="red bold">v6.x 以下 → v7.0.0 以上</span> | <span class="red bold">[v7.0 へのアップデート](/ja/update/v7_0_0)</span>（Laravel のバージョンと、管理画面のライブラリの名前空間が変わります） |
| <span class="red bold">v7.2.x 以下 → v7.3.0 以上</span> | <span class="red bold">[v7.3 へのアップデート](/ja/update/v7_3_0)</span>（管理画面のライブラリが 2.x になります。composer.json の書き方によっては、`composer update` だけでは v7.2 のままです） |

- 各バージョンのサポート期間は、[サポートの期間](/ja/support_policy)をご覧ください。

## 4. アップデート後に確認する
- ブラウザーで **Ctrl+F5**（スーパーリロード）を押して、画面を再読み込みしてください。
- 「システム設定」→「システムのバージョン情報」で、新しいバージョンになっていることを確認します。
- おもなテーブルのデータの件数が、更新の前と同じかを見ます。
- いくつかのデータを開き、値と添付ファイルが出ることを確かめます。ふだん使う画面（一覧・作成・保存・帳票の印刷など）も、1 回ずつ試してください。
- サーバーで `php artisan migrate:status` を実行し、「Pending」がないことを確かめます。残っているときは、`php artisan exment:update` をもう一度実行してください。
- エラーが表示された場合は、[トラブルシューティング](/ja/troubleshooting)をご覧ください。
- アップデート後、「機能の管理」で、同梱の公式プラグインに新しいバージョンがあるかを確認します（下記の「[アップデートと同梱の公式プラグイン](/ja/update?id=アップデートと同梱の公式プラグイン)」）。
- [セキュリティチェック](/ja/security_check)の「Exment とプラグインの版」でも、新しいバージョンがあるかを確認できます。

### ダッシュボードの「新しいバージョン」のお知らせ
新しいバージョンがあると、ダッシュボードにお知らせが表示されます。  
現在のバージョンと最新のバージョンの情報は、画面を開くたびに取得しないよう、一定時間（1 時間ほど）キャッシュに保持します。そのため、**アップデート後も、しばらく「新しいバージョンがあります」が表示されたままになる**ことがあります。時間が経つと表示されなくなります。すぐに消す場合は、サーバーで `php artisan cache:clear` を実行してください。

<a id="go-back"></a>

### 更新の前の版に戻す
まず、画面やログに出た理由を直して、もう一度更新してください。直せないときだけ、次の手順で、更新の前の版に戻します（composer で入れたサイトの例です。Windows では、同じことをエクスプローラーなどで行います）。

<span class="red bold">バックアップのあとに入れた・直したデータは、なくなります。</span>要るものは、先に書き出してください。

**どの時刻のバックアップかを、もどす前に見てください。** アップデートバッチが 2 回つづけて止まったときは、画面に出る手順は、1 回目の更新の前のバックアップを使います。1 回目のあともサイトを使っていたときは、その間に入れたデータが、なくなります。2 回目のはじめに作られた新しいバックアップ（`storage/app/backup/list`）は、消さないでください。1 回目のあとにデータを入れていたときは、もどす前に、サイトの管理者か、導入を頼んだ会社に相談してください。

要るもの：更新の前の `composer.json` と `composer.lock`、更新の前のバックアップの zip（`storage/app/backup/list` にあります）。zip は、先に[中を確かめて](/ja/backup?id=check_backup_db)ください。`v1.4.2` 以上のアップデートバッチがデータベースの更新で止まったサイトでは、前の 2 つのファイルが、Exment のフォルダーに `composer.json.before-update`・`composer.lock.before-update` という名前で残っています。

1. cron・キューのワーカー・自動アップデートを止めます。
2. Exment のフォルダーで、次のコマンドを実行します。**プログラムを先に、データベースをあとに戻します**（逆にすると、データベースがまた新しい形に進みます）。zip ファイル名は、`.zip` を除いて書きます。

~~~
mv vendor vendor.failed
cp (写しを置いたフォルダー)/composer.json composer.json
cp (写しを置いたフォルダー)/composer.lock composer.lock
composer install --no-plugins
php artisan exment:restore (zipファイル名) --yes
php artisan exment:update
~~~

- Xserver では、`composer install` に `--ignore-platform-reqs` も付けます。
- **6.2 の版に戻すとき：** `composer install` のあと、リストアの前に、[6.2 でリストアする前に](/ja/backup?id=restore-emoji-62)の 1 行を実行してください。
- 最後の `php artisan exment:update` は、本番のサイト（APP_ENV=production）で聞かれたら yes と答えます。省かないでください。新しい版の画面のファイルが残って、ログインのあとの画面がエラー（500）になることがあります。
- もどしている途中（`composer install` から、最後の `exment:update` まで）は、画面がエラー（500）になることがあります。最後まで実行すると開きます。
- もどしたあとも、ログインの画面がエラー（500）のときは、新しい版で作られた画面のファイルが残っていることがあります。`php artisan view:clear` は、消せなかったときも「cleared successfully」と出ます。Linux で、コマンドを打つ利用者と、Web サーバーのユーザーがちがうときは、Exment のフォルダーで `sudo -u www-data find storage/framework/views -maxdepth 1 -type f -name '*.php' -delete` を実行してください（`www-data` は、そのサーバーの Web サーバーのユーザーの名前にします。`apache`・`nginx` などのこともあります）。消えるのは画面のファイルだけで、サイトを開くと、また作られます。
- アップデートバッチの画面に、もどす行として `php artisan view:clear` が出ているときは、その前の `composer install` の終わりにエラーが出ても、`php artisan view:clear` まで打ってください。そのあと、エラーの原因を直して、画面に出ている `composer install` の行をもう一度打ちます。
- 古い Composer（2.5 など）では、`composer install` が「TypeError」で止まることがあります。そのときは、同じ行をもう一度実行してから、続きの行へ進んでください。
- 戻した先が 7.2.16 以上（7.2 系）か 7.3.12 以上（7.3 系）のときは、最後の行を `php artisan exment:update --no-composer` にしてください。付けないと、composer がまた新しい版に上げます。この書き方は、7.2 系で、Linux と Windows で確かめました。
- MySQL 8 で、戻す先が 6.2・7.0・7.1・7.2.8 までの版のときは、リストアの前に、MySQL のサーバーで `local_infile` を ON にしてください（[バックアップ](/ja/backup)）。OFF のままだと、途中でテーブルが空になることがあります。
- キューのワーカーを使うサイトで、`.env` の `QUEUE_CONNECTION` が `database` のとき：`exment:restore` の前にワーカーを止めておき、リストアのあと、ワーカーを動かす前に、`php artisan queue:clear database --queue=default --force` を実行してください。バックアップを取ったときに待っていたメールや webhook が、もう一度送られるのを防ぎます。待っていたほかの処理や、まだ送っていなかったものも消えます。
- ログインできることと、`composer show exceedone/exment` の版を確かめてから、止めたものを動かします。`vendor.failed` のフォルダーは、そのあとで消せます。
- `composer.lock` の写しがないとき、版の番号を書いて `composer require` する方法は、セキュリティの情報のある古い版では止まることがあります。フォルダー全体のバックアップがあれば、それに戻します。
- 系列をまたいで上げたとき（7.2 → 7.3 など）は、その版のページの「元に戻すとき」をご覧ください。`php artisan migrate:rollback` は使わないでください。

## アップデートと同梱の公式プラグイン
Exment v7.2.1 から、無料の公式プラグイン（プロジェクト管理・サポートデスク・Groupware）が Exment に同梱されています（パッケージ exceedone/exment-plugins-release）。

`composer update` と `php artisan exment:update`（アップデートバッチ・自動アップデートも同様）を実行すると、新しい Exment と一緒に、同梱プラグインの新しいバージョンも取得されます。**ただし、サイトで使用中のプラグインは、自動では切り替わりません。** プラグインにはデータと設定があるため、切り替える時期はシステム管理者が判断します。

そのため、アップデート後のサイトには、次の 2 つが存在します。

| | 保存場所 | 更新されるタイミング |
| --- | --- | --- |
| 使用中のプラグイン | サイトのプラグインフォルダーと、データベース | システム管理者が「機能の管理」で切り替えたとき |
| 同梱のプラグイン | Exment のパッケージ内（exceedone/exment-plugins-release） | Exment をアップデートしたとき |

### 切りかえ方
1. 「設定：システム」の「[機能の管理](/ja/feature?id=無料の公式プラグイン（exment-に同梱）)」を開きます。「無料の公式プラグイン（Exment に同梱）」の欄に、同梱のプラグインが表示されます。
2. 新しいバージョンがある場合は、「新しいバージョン ○○ があります。」と表示されます。「このバージョンに更新する」をクリックすると切り替わります。設定・メニュー・権限は引き継がれます。
3. 切り替える前のバージョンは保持されています。正しく動作しない場合は、「前のバージョン（○○）に戻す」で元に戻せます。

- 表示されるのは、エクシード・ワンの署名を確認できた公式プラグインのみです。
- 新しいバージョンにセキュリティの修正が含まれる場合は、システム管理者のホームのお知らせとベルの通知（メールを送信できるサイトではメールも）で、1 回だけお知らせします（[セキュリティの修正のお知らせ](/ja/feature?id=セキュリティの修正のお知らせ)）。
- まだ「使う」をクリックしていないプラグインは、アップデートしてもインストールされません。
- 運営者がバージョンを切り替えるサイト（Exment SaaS など）では、ボタンは表示されません。運営者が切り替えます。

### 同梱のプラグインの新しい版が届くとき
- Exment 7.2.x は、パッケージ exceedone/exment-plugins-release を `~7.2.0` の範囲で使用します。そのため、`composer update` を実行すると、**Exment に新しいバージョンがない場合でも**、7.2.x の最新の同梱プラグインが取得されます（例：ExmentPM 1.7.24 は、パッケージの 7.2.22 で提供されます）。
- 取得されても、使用中のプラグインは変わりません。切り替わるのは、システム管理者が「機能の管理」で「このバージョンに更新する」をクリックしたときだけです。
- exment.net からダウンロードする zip には、その zip を作成した日の同梱プラグインが含まれています。zip を作り直すのは、Exment の新しいバージョンを公開したときだけです。zip でインストールしたサイトでも、次に `composer update` を実行したときに、新しい同梱プラグインが取得されます。
- Exment 7.3 でも、7.2 と同じ同梱プラグインが取得されます（公式プラグインは 7.2 と 7.3 の両方で動作します。Exment 7.3 は、このパッケージを `^7.2` の範囲で使用します）。

## 版の番号と、上がる範囲
Exment のバージョン番号は、「メジャー . マイナー . パッチ」（例：v7.1.0）の形式です。どの数字が上がるかによって、アップデートの方法が異なります。

| 種類 | 例 | 内容 | アップデートの方法 |
|---|---|---|---|
| パッチ | v7.0.2 → v7.0.3 | 不具合・脆弱性の修正のみ | ふつうのアップデートでアップデートできます |
| マイナー | v7.0.x → v7.1.0 | 新機能が追加されます。画面が多少変わることがあります | ふつうのアップデートでアップデートできます。事前に[リリースノート](/ja/release_note)をご確認ください |
| メジャー | v6.x → v7.0 | Laravel・PHP の要件や、プログラムの構成が大きく変わります | **ふつうのアップデートではアップデートできません**。「古い版から上げるとき」の手順でアップデートしてください |

### なぜ、メジャーの版は自動で上がらないか
- アップデートバッチと自動アップデートは、`composer update` を使用します。`composer update` は、`composer.json` に記載された範囲の中で、最新のバージョンをインストールします。
- たとえば、`"exceedone/exment": "^7.0"` と記載されていれば、v7.x の最新までです。v8 にはなりません。`"^6.2"` であれば、v7 が公開されていても、v6.x の最新までです。
- v6 のまま自動アップデートを動かしていると、自動アップデートは「より新しいバージョン（v7）がある」と判断して、毎日アップデートバッチを実行します（バージョンは v6.x の最新のままです）。v7 にアップデートするか、アップデートしない間は自動アップデートを停止するかをご検討ください。

## そのほか
- 開発中のバージョンのインストール、以前のバージョンへの切り戻し、プログラムの一時的な置き換え：[開発版・過去バージョンの導入](/ja/update_tmp)

## よくある問題
| 現象 | 対処 |
|---|---|
| `composer update` で新しいバージョンが見つからない | 公開直後は、10〜20 分待ってからもう一度実行します |
| Xserver で `composer update` が止まる | `composer update --ignore-platform-reqs` を使用します（上記の「レンタルサーバー（Xserver など）のとき」） |
| v6.2 のサイトで、`composer update` が止まる（新しい Composer のセキュリティの情報）、または版が上がらない（公式の zip など） | `composer require --no-update "exceedone/exment:~6.2.24"`、`composer update exceedone/exment exceedone/laravel-admin`、`php artisan exment:update` を実行します（`-W` は付けません）。`aacotroneo/laravel-saml2` が残っているサイト、Composer 2.9.0・2.9.1、zip で入れかえるときの注意は、[リリースノート](/ja/release_note)の v6.2.23 をご覧ください |
| アップデート後、画面のレイアウトが崩れる | ブラウザーで Ctrl+F5 を押します |
| アップデート後、エラーで画面が開かない | [トラブルシューティング](/ja/troubleshooting)をご覧ください。エラーの詳細は `storage/logs/laravel.log` に記録されます |
| バージョンが上がらない（v6 のまま など） | メジャーバージョンをまたぐ場合は、[古い版から上げるとき](/ja/update?id=古い版から上げるとき)の手順が必要です |

## 次のページ
- [リリースノート](/ja/release_note)
- [自動アップデート](/ja/update_auto)
- [サポートの期間](/ja/support_policy)
