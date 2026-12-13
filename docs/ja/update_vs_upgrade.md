# Exment の更新（update）
Exment を新しい版にするときに覚えるコマンドは、**1 つだけ**です。

~~~
php artisan exment:update
~~~

いつもの `composer update`（zip で入れたサイトは、新しい版の zip でファイルを差しかえ）のあとに、サーバーの Exment のフォルダー（`artisan` のある所）で実行します。先にバックアップを取ってください。アップデートの全体の流れは[アップデート](/ja/update)をご覧ください。

## 版ごとに、何を実行するか（早見表）
<!-- 早見表はここ 1 か所だけです。おすすめを変えるときは、この表だけを直します。 -->

| いまの版 | 実行するもの |
|---|---|
| **7.3.12・7.2.16・8.0 以降** | いつもの `composer update` のあと `php artisan exment:update`。古い部品が残っていれば、このコマンドが自分で直します |
| **7.3.11・7.2.15 だけ** | いつもの `composer update` のあと `php artisan exment:update --force`。ダッシュボードに**赤いお知らせ**が出たときだけ、`php artisan exment:upgrade --force` を一度 |
| **7.3.10・7.2.14 以前** | 最初の 1 回だけ、下の「[1 行の手順](/ja/update_vs_upgrade?id=1-行の手順)」。そのあとは、上がった版の行のとおり |

- 終わったら、版を確かめます：システム管理者でログイン → 左のメニューの「システム設定」→「システムのバージョン情報」の「現在のバージョン」。

### 1 行の手順
7.3.10・7.2.14 以前のサイトで、最初の 1 回だけ使います。サイトの「注文書」（composer.json：どの部品を、どの版の範囲で使うかを書いたファイル）の古い所を直してから、アップデートします。一度流せば注文書が新しくなるので、次からはいつもの手順で上がります。

7.3 用：

~~~
composer config audit.ignore PKSA-2q83-1815-s24b && composer remove --no-update aacotroneo/laravel-saml2 && composer remove --dev --no-update laravel/pint && composer require --no-update "exceedone/exment:^7.3.10" "onelogin/php-saml:^4.6" "robrichards/xmlseclibs:^4.0.2" && composer update && php artisan exment:update --force
~~~

7.2 用（7.2 のままです）：

~~~
composer config audit.ignore PKSA-2q83-1815-s24b && composer remove --no-update aacotroneo/laravel-saml2 && composer remove --dev --no-update laravel/pint && composer require --no-update "exceedone/exment:~7.2.15" "onelogin/php-saml:^4.6" "robrichards/xmlseclibs:^4.0.2" && composer update && php artisan exment:update --force
~~~

## --force とは
「進めますか？」と聞かずに進めます。**7.3.12・7.2.16・8.0 以降は、`exment:update` は聞かないので要りません**（付けてもかまいません）。

- 7.3.11・7.2.15 以前は、本番のサイト（`.env` が `APP_ENV=production`。画面からインストールしたサイトはこれです）で「更新しますか？」と聞き、答えられない場所（スクリプト、cron、自動アップデート、端末を開かない SSH など）では何も変えずに止まります。そのため、これらの版では `--force` を付けてください。

## 自動で更新している方へ
exment.net のアップデート用のファイル（ExmentUpdateLinux.sh・ExmentUpdateLinuxSakura.sh・ExmentUpdateLinuxXserver.sh・ExmentUpdateWindows.bat。バックアップ → `composer update` → `php artisan exment:update` を 1 回で行うファイル）を、cron（決まった時刻に自動でコマンドを動かすしくみ）やタスク スケジューラで自動で動かしている方へ。

- 2026 年 12 月 14 日より前にダウンロードしたファイルは `--force` を付けていないため、本番のサイトでは、最後のデータベースの更新の手前で止まっていることがあります（プログラムは新しい版、データベースは前の版のまま）。
- 新しいファイル（2 行目が `v1.4.0` 以上）に上書きして、一度だけ自分で動かしてください（または `php artisan exment:update --force` を一度だけ実行）。
- 確かめ方と手順は、[自動で更新している方へ](/ja/update_auto_force)をご覧ください。

## サーバーごとの注意
- **Xserver**：`composer update` を `composer update --ignore-platform-reqs` にします（`exment:upgrade` のときは `php artisan exment:upgrade --force --ignore-platform-reqs`）。SSH の `php` の版がサーバーの管理画面で選んだ PHP とちがうときは、`/usr/bin/php8.3 artisan exment:update` のように PHP をフルパスで指定します。
- **Windows の PowerShell 5.1**：「&&」が使えません。「1 行の手順」は、「&&」で区切られたコマンドを 1 つずつ順に実行してください。

## よくある質問
**Q. exment:update と exment:upgrade、なぜ名前が 2 つあるのですか？**  
A. `exment:upgrade` は、7.3.11・7.2.15 で、古い部品を直すために足したコマンドです（注文書を直し、`composer update` と `exment:update` までをまとめて行います）。7.3.12・7.2.16・8.0 からは、`exment:update` が同じことを自分で行うので、覚えるのは `exment:update` だけで大丈夫です。`exment:upgrade` も、同じ働きの別名として残っています。両方を実行する必要はありません。

**Q. 「Command "exment:upgrade" is not defined.」と出ます**  
A. 7.3.10・7.2.14 以前には、`exment:upgrade` はありません。上の「1 行の手順」を使ってください。

**Q. Exment SaaS では？**  
A. 何もしなくてかまいません。アップデートは運営者が行います（`exment:upgrade` は使えません）。

**Q. Docker では？**  
A. PHP のコンテナの中で、`www-data` で実行します。`docker compose` に `-f` でファイルを指定して起動している場合は、同じ `-f` を付けてください（[Docker でのインストール](/ja/install_docker)）。

~~~
docker compose exec -u www-data php composer update
docker compose exec -u www-data php php artisan exment:update
~~~

**Q. 7.3 から 8.0 にも、これで上がりますか？**  
A. いいえ。8.0 は PHP 8.3 以上・Laravel 13 になる大きな版なので、[v8.0 へのアップデート](/ja/update/v8_0_0)の手順で上げてください。上の表は、同じ系の中（7.3 は 7.3 の中、7.2 は 7.2 の中）で上げるときのものです。

**Q. うまくいかないときは？**  
A. 表示されたメッセージを添えて[お問い合わせ](https://exceedone.co.jp/contact-us/)ください。データを元に戻すときは、先に取ったバックアップを[リストア](/ja/backup)します。

## 関連するページ
- [アップデート](/ja/update)
- [自動で更新している方へ](/ja/update_auto_force)
- [リリースノート](/ja/release_note)
- [バックアップ](/ja/backup)
- [コマンド一覧](/ja/command)
