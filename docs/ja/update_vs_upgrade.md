# Exment の更新（update）
Exment を新しいバージョンにするときに覚えるコマンドは、**1 つだけ**です。

~~~
php artisan exment:update
~~~

サーバーの Exment のフォルダー（`artisan` のある所）で、次の順に行います。

1. バックアップを取ります。
2. 新しいプログラムにします。
   - composer を使うサイト：いつもの `composer update`
   - zip で入れたサイト：今のバージョンと同じ系の zip で、ファイルを差しかえます。7.3 のサイトなら `exment_v7_3_<番号>.zip` で、[ダウンロードのページ](https://exment.net/download/)の 7.3 の行にあります。
3. 上のコマンドを実行します。

※ `exment.zip` は、いつも最新のバージョンの zip です。ほかの系のバージョンになることもあるので、7.3 のサイトの更新には使いません。

アップデートの全体の流れと、6.2・7.0・7.1 のサイト、7.2 から 7.3 へ上げるときの手順は、[アップデート](/ja/update?id=どの手順を使うか)をご覧ください。

## 版ごとに、何を実行するか（早見表）
<!-- 早見表はここ 1 か所だけです。おすすめを変えるときは、この表だけを直します。 -->

| いまのバージョン | 実行するもの |
|---|---|
| **7.3.12 以降・7.2.16 以降** | いつもの `composer update` のあと `php artisan exment:update`。古い部品が残っていれば、このコマンドが自分で直します |
| **7.3.10・7.2.14 以前** | 最初の 1 回だけ、下の「[composer.json の修正手順](/ja/update_vs_upgrade?id=composer-json-の修正手順)」を行ってください。そのあとは、いつもの `composer update` のあと `php artisan exment:update --force` |

- 7.3.11・7.2.15（取り下げたバージョン）を入れた方も、いつもの手順で 7.3.12・7.2.16 に上げてください。
- 終わったら、バージョンを確かめます：システム管理者でログイン → 左のメニューの「システム設定」→「システムのバージョン情報」の「現在のバージョン」。

### composer.json の修正手順
7.3.10・7.2.14 以前のサイトで、最初の 1 回だけ使います。composer.json（サイトが使う部品とバージョンを書いたファイル）の古い所を直してから更新します。一度流せば、次からはいつもの手順で上がります。

**SAML でログインしているサイトは、この手順を行わず、[お問い合わせ](https://exceedone.co.jp/contact-us/)ください。** この手順は SAML の部品を外すので、SAML でログインできなくなります。[ログイン設定](/ja/login_sso)に、種類が「SAML」の設定があるかを、先に見てください。

7.3 用：

~~~
(composer config audit.ignore PKSA-2q83-1815-s24b || composer --version) && composer remove --no-update aacotroneo/laravel-saml2 onelogin/php-saml robrichards/xmlseclibs && composer remove --dev --no-update laravel/pint && composer require --no-update "exceedone/exment:^7.3.10" && composer update && php artisan exment:update --force
~~~

7.2 用（7.2 のままです）：

~~~
(composer config audit.ignore PKSA-2q83-1815-s24b || composer --version) && composer remove --no-update aacotroneo/laravel-saml2 onelogin/php-saml robrichards/xmlseclibs && composer remove --dev --no-update laravel/pint && composer require --no-update "exceedone/exment:~7.2.14" && composer update && php artisan exment:update --force
~~~

- v7.3.22・v7.3.23・v7.2.19 へ上げるときは、`php artisan exment:upgrade` を使わないでください。このコマンドは、SAML を使わないサイトにも SAML の部品を足すので、Composer 2.9 以上では止まります。

<details>
<summary>この手順がしていること</summary>

- SAML ログインの部品（`aacotroneo/laravel-saml2`・`onelogin/php-saml`・`robrichards/xmlseclibs`）を外します。SAML を使わないサイトには不要です。古い部品が composer.json に書かれたままだと、`composer update` はエラーを出さずに前のバージョンを選びます。新しい部品も、2026/12/28 現在、Composer 2.9 以上ではセキュリティ情報のために入れられません。部品がないときに出る「is not required in your composer.json」は、そのままでかまいません。
- `composer config audit.ignore PKSA-2q83-1815-s24b`：Composer 2.9 以上で、PDF のライブラリー（tecnickcom/tcpdf 6）のセキュリティ情報のために `composer update` が止まらないようにします（Exment はその機能を使いません）。古い Composer では、はじめに「Setting audit.ignore does not exist」と出ますが、この設定は不要なので、そのまま続きます。
- 開発用の `laravel/pint` を外します。PHP 8.2 の環境（exment.net の zip から作ったサイトを含む）では、Composer 2.9 以上で `composer update` が止まるためです。

</details>

## --force とは
「進めますか？」と聞かずに進めます。**7.3.12 以降・7.2.16 以降は、`exment:update` は聞かないので不要です**（付けてもかまいません）。

- 7.3.10・7.2.14 以前は、本番のサイト（`.env` が `APP_ENV=production`。画面からインストールしたサイトはこれです）で「更新しますか？」と聞き、答えられない場所（スクリプト、cron、自動アップデート、端末を開かない SSH など）では何も変えずに止まります。そのため、これらのバージョンでは `--force` を付けてください。
- 6.2・7.0・7.1 では `--force` は使えません。`php artisan exment:update` のあとに `php artisan migrate --force` を実行してください。

## 自動で更新している方へ
exment.net のアップデート用のファイル（ExmentUpdateLinux.sh など）を、cron やタスク スケジューラで自動で動かしている方へ。2026 年 12 月 14 日より前にダウンロードしたファイルでは、データベースの更新の手前で止まっていることがあります。新しいファイル（2 行目が `v1.4.0` 以上）に置きかえて、一度だけ自分で動かしてください。確かめ方は[自動で更新している方へ](/ja/update_auto_force)をご覧ください。

## サーバーごとの注意
- **Xserver**：`composer update` を `composer update --ignore-platform-reqs` にします。SSH の `php` のバージョンがサーバーの管理画面で選んだ PHP とちがうときは、`/usr/bin/php8.3 artisan exment:update` のように PHP をフルパスで指定します。
- **Windows の PowerShell 5.1**：「&&」が使えません。「composer.json の修正手順」は、「&&」で区切られたコマンドを 1 つずつ順に実行してください。

## よくある質問
**Q. Exment SaaS では？**  
A. 何もしなくてかまいません。アップデートは運営者が行います。

**Q. Docker では？**  
A. PHP のコンテナの中で、`www-data` で実行します。`docker compose` に `-f` でファイルを指定して起動している場合は、同じ `-f` を付けてください（[Docker でのインストール](/ja/install_docker)）。

~~~
docker compose exec -u www-data php composer update
docker compose exec -u www-data php php artisan exment:update
~~~

**Q. 7.2 から 7.3 のように、新しい系にも、これで上がりますか？**  
A. いいえ。上の表は、同じ系の中（7.3 は 7.3 の中、7.2 は 7.2 の中）で上げるときのものです。7.2 から 7.3 へは、[v7.3 へのアップデート](/ja/update/v7_3_0)の手順で上げてください。

**Q. うまくいかないときは？**  
A. 表示されたメッセージを添えて[お問い合わせ](https://exceedone.co.jp/contact-us/)ください。データを元に戻すときは、先に取ったバックアップを[リストア](/ja/backup)します。

## 関連するページ
- [アップデート](/ja/update)
- [自動で更新している方へ](/ja/update_auto_force)
- [リリースノート](/ja/release_note)
- [バックアップ](/ja/backup)
- [コマンド一覧](/ja/command)
