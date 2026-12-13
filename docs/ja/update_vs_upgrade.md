# update と upgrade の違い（exment:update と exment:upgrade）
Exment には、アップデートのときに使うコマンドが 2 つあります。名前が似ていますが、することの量がちがいます。

- `php artisan exment:update` … 新しいプログラムが入った**あとの仕上げ**だけを行います。
- `php artisan exment:upgrade` … 新しいプログラムを入れるところから仕上げまで、**全部**を行います（v7.3.11・v7.2.15 から）。中で `exment:update` も行います。

このページは、サーバーで作業する方向け（インフラ担当者向け）です。アップデートの全体の流れは[アップデート](/ja/update)をご覧ください。

## まず、どれを実行するか（早見表）
<!-- 早見表はここ 1 か所だけです。おすすめを変えるときは、この表だけを直します。 -->

コマンドは、サーバーの Exment のフォルダー（`artisan` のある所）で実行します。先にバックアップを取ってください。

| こんなとき | 7.3 系 | 7.2 系 |
|---|---|---|
| **いつものアップデート** | `composer update` のあと `php artisan exment:update --force` | 同じ（7.2 のままです） |
| **版が上がらない**（`composer update` のあとも前の版のまま） | 7.3.11 以上：`php artisan exment:upgrade --force`<br>7.3.10 以下：下の「[1 行の手順](/ja/update_vs_upgrade?id=1-行の手順)」（7.3 用） | 7.2.15 以上：`php artisan exment:upgrade --force`<br>7.2.14 以下：下の「1 行の手順」（7.2 用） |
| **ダッシュボードに赤いお知らせ**が出た（SAML ログインが止まっている） | `php artisan exment:upgrade --force`（一度だけ） | 同じ |
| **zip で入れた**サイト | 新しい版の zip でファイルを差しかえてから `php artisan exment:update --force` | 7.2 の zip で同じ |
| **Composer 2.9 以上**で、まだ **7.3.9 以下**（7.2 系は 7.2.13 以下） | 下の「1 行の手順」（7.3 用） | 下の「1 行の手順」（7.2 用） |

- 迷ったら：7.3.11・7.2.15 以上なら、`php artisan exment:upgrade --force` を一度実行すれば、ほかのコマンドは要りません（中で `composer update` と `exment:update` を行います）。
- 終わったら、版を確かめます：システム管理者でログイン → 左のメニューの「システム設定」→「システムのバージョン情報」の「現在のバージョン」。
- Xserver・Windows・Docker のときは、下の「[貼って使える例](/ja/update_vs_upgrade?id=貼って使える例)」をご覧ください。

## 先に：composer.json は「注文書」です
Exment は、たくさんの「部品」（ライブラリ）を組み合わせて動いています。

- **composer.json** … 「どの部品を、どの版の範囲で使うか」を書いた、サイトの**注文書**です。
- **composer update** … 注文書を読み、**全部の条件を同時に満たす、いちばん新しい組み合わせ**を探して入れます。注文書そのものは書きかえません。

注文書が古いままだと、新しい版の Exment と条件が合わず、composer は**条件を満たせる古い版を選んで、エラーを出さずに終わる**ことがあります。何度 `composer update` をしても、注文書が同じなので結果も同じです。「版が上がらない」の多くは、これが原因です。

- `exment:update` は、注文書を**書きかえません**。
- `exment:upgrade` は、注文書の要るところだけを**書きかえてから**、`composer update` を行います。

## exment:update がすること
新しいプログラム（`vendor` の中）が入ったあとに、サイトをそれに合わせる「仕上げ」です。プログラムを取ってくることはしません。

1. 本番のサイト（`.env` が `APP_ENV=production`）では、先に「データベースを更新しますか？」と聞きます（`--force` を付けると聞きません）
2. 画面の部品（CSS・JavaScript・画面のテンプレート・言語のファイル）を、新しい版のものに置きかえます
3. キャッシュを消します（設定・ルート・画面）
4. **データベースを新しい版に合わせます**（足りない表や列を足す）
5. 新しい機能、サポートの終わる PHP、`composer update` では届かない新しい版があれば、お知らせを出します
6. はじめから設定のキャッシュがあったサイトは、キャッシュを作り直します

- **composer.json は変えません。** 新しいプログラムも取ってきません。そのため、`composer update`（または zip の差しかえ）のあとに実行します。
- 何度実行しても、こわれません。迷ったら、もう一度実行してかまいません。

## exment:upgrade がすること（v7.3.11・v7.2.15 から）
新しいプログラムを入れるところから仕上げまで、全部を順に行います。

1. このサーバーで使えるかを確かめます（更新をサーバーの運用者が行うサーバーでは使えません）
2. サーバーを確かめます：PHP 8.2 以上か、composer があるか、composer.json を読めるか、ファイルを書けるか。足りないものがあれば、**何も変えずに止まり**、直し方を出します
3. composer.json の、変えるところを見せます
4. 「進めますか？」と聞きます（`--force` を付けると聞きません）
5. **composer.json と composer.lock の写し**を取ります（`storage/app/exment-upgrade/<日時>/`）
6. **composer.json の要るところだけを書きかえます**（注文書を直す）
    - 古い SAML の部品（`aacotroneo/laravel-saml2`）と、開発用の部品（`laravel/pint`）を外す
    - Exment を、この系の新しい版まで上がれる範囲にする（7.3 系は `^7.3.10`、7.2 系は `~7.2.15`。**7.2 のサイトは 7.2 のまま**で、7.3 にはなりません）
    - 新しい SAML の部品（`onelogin/php-saml` `^4.6`、`robrichards/xmlseclibs` `^4.0.2`）
    - Composer 2.9 以上で止まらないための設定（`audit.ignore`）
7. サイトを**メンテナンス中**にします（もともとメンテナンス中なら、そのまま）
8. **Exment のバックアップ**を取ります（「バックアップ」の画面に出るものと同じです）
9. `composer update` で、新しいプログラムを入れます
10. **`php artisan exment:update --force` を行います**（上の「exment:update がすること」の全部）
11. メンテナンス中を終えます

### upgrade の中に update があります

~~~
php artisan exment:upgrade --force
 ├─ 1〜4. 確かめる
 ├─ 5. composer.json・composer.lock の写しを取る
 ├─ 6. composer.json を直す（注文書を直す）
 ├─ 7. メンテナンス中にする
 ├─ 8. Exment のバックアップを取る
 ├─ 9. composer update（新しいプログラムを入れる）
 ├─ 10. php artisan exment:update --force   ← exment:update はここ
 └─ 11. メンテナンス中を終える
~~~

| すること | exment:update | exment:upgrade |
|---|---|---|
| サーバーを確かめる | － | ○ |
| composer.json・composer.lock の写し | － | ○ |
| composer.json（注文書）を直す | － | ○ |
| メンテナンス中にする | － | ○ |
| Exment のバックアップ | － | ○（`--no-backup` で取らない） |
| 新しいプログラムを入れる（composer update） | －（先に自分で行う） | ○ |
| 画面の部品・キャッシュ・データベースの更新 | ○ | ○（中で exment:update を行う） |

## 貼って使える例
どれも、サーバーの Exment のフォルダー（`artisan` のある所）で実行します（例：`cd /var/www/exment`）。

**いつものアップデート**

~~~
composer update
php artisan exment:update --force
~~~

**全部まとめて（v7.3.11・v7.2.15 以上）**

~~~
php artisan exment:upgrade --force
~~~

**することを見るだけ（何も変えません）**

~~~
php artisan exment:upgrade --dry-run
~~~

**Xserver**（PHP の拡張が足りないサーバー）

~~~
php artisan exment:upgrade --force --ignore-platform-reqs
~~~

いつもの手順なら `composer update --ignore-platform-reqs` のあと `php artisan exment:update --force` です。SSH の `php` の版が、サーバーの管理画面で選んだ PHP とちがうときは、`/usr/bin/php8.3 artisan exment:upgrade --force --ignore-platform-reqs` のように、PHP をフルパスで指定します。

**Windows の PowerShell 5.1**

`exment:upgrade` は 1 つのコマンドなので、そのまま使えます。下の「1 行の手順」は「&&」でつないでいますが、PowerShell 5.1 では「&&」が使えません。「&&」で区切られたコマンドを、1 つずつ順に実行してください。

### 1 行の手順
`exment:upgrade` がない版のための手順です。v7.3.10 以下（7.2 系は v7.2.14 以下）には `exment:upgrade` がありません。版が上がらないときは、次の 1 行を貼って Enter を押します。`exment:upgrade` が行う「注文書を直す → composer update → exment:update」と同じことを、composer のコマンドで行います。

7.3 用：

~~~
composer config audit.ignore PKSA-2q83-1815-s24b && composer remove --no-update aacotroneo/laravel-saml2 && composer remove --dev --no-update laravel/pint && composer require --no-update "exceedone/exment:^7.3.10" "onelogin/php-saml:^4.6" "robrichards/xmlseclibs:^4.0.2" && composer update && php artisan exment:update --force
~~~

7.2 用（7.2 のままです）：

~~~
composer config audit.ignore PKSA-2q83-1815-s24b && composer remove --no-update aacotroneo/laravel-saml2 && composer remove --dev --no-update laravel/pint && composer require --no-update "exceedone/exment:~7.2.15" "onelogin/php-saml:^4.6" "robrichards/xmlseclibs:^4.0.2" && composer update && php artisan exment:update --force
~~~

- 1 行の手順は、写しを取らず、メンテナンス中にもしません。先にバックアップを取ってください。
- Xserver では、`composer update` を `composer update --ignore-platform-reqs` にしてください。

## --force と --dry-run
**`--force`** … 「進めますか？」と聞かずに進めます。

- 画面からインストールしたサイトは、`.env` が `APP_ENV=production`（本番）です。本番のサイトでは、`exment:update` がデータベースを変える前に「更新しますか？」と聞きます。
- 聞かれたときに答えられない場所（スクリプト、cron、自動アップデート、端末を開かない SSH など）では、`exment:update` は**何も変えずに止まり**、「`--force` を付けて実行してください」と出します（終了コード 1）。
- `exment:upgrade --force` は、端末がない場所でも、聞かずに最後まで進みます。
- そのため、このマニュアルの例には `--force` を付けています。端末で 1 つずつ確かめたいときは、付けずに実行して「yes」と答えてもかまいません。

**`--dry-run`**（`exment:upgrade` だけ） … することを見せるだけで、何も変えません。composer.json の変わるところ（前と後）と、実行する手順が出ます。足りないものがあれば、それも出ます。

## よくある質問
**Q. 両方とも実行する必要がありますか？**  
A. いいえ。`exment:upgrade` は、中で `exment:update` を行います。どちらか 1 つです。

**Q. exment:upgrade のあとに、exment:update を実行しますか？**  
A. いいえ、要りません。ただし、`exment:upgrade` が「データベースの更新に失敗しました」で終わったときだけ、表示された原因を直してから `php artisan exment:update --force` を実行します。

**Q. 「Command "exment:upgrade" is not defined.」と出ます**  
A. `exment:upgrade` は v7.3.11・v7.2.15 からのコマンドです。v7.3.10 以下（7.2 系は v7.2.14 以下）では、上の「[1 行の手順](/ja/update_vs_upgrade?id=1-行の手順)」を使ってください。新しい版に上がったあとは、`exment:upgrade` が使えます。

**Q. Composer 2.9 以上で、7.3.9 のまま上がりません**  
A. 7.3.9 以下（7.2 系は 7.2.13 以下）のサイトは、注文書が古いままだと、`composer update` をしても前の版のまま止まります（Composer 2.11 で確かめました。エラーは出ません）。このときは `exment:upgrade` もまだないので、「1 行の手順」を使ってください。

**Q. Exment SaaS では？**  
A. 使えません（使う必要もありません）。アップデートは運営者が行います。更新をサーバーの運用者が行うサーバーでは、`exment:upgrade` は「このサーバーでは exment:upgrade は使えません」と出て、何もしません（`.env` の `EXMENT_UPGRADE_COMMAND` で切りかえられます）。

**Q. Docker では？**  
A. PHP のコンテナの中で、同じコマンドを実行します。ファイルの持ち主を変えないよう、`www-data` で実行してください。

~~~
docker compose exec -u www-data php php artisan exment:upgrade --force
~~~

`docker compose` に `-f` でファイルを指定して起動している場合は、同じ `-f` を付けてください（[Docker でのインストール](/ja/install_docker)）。

**Q. アップデートバッチや自動アップデートは、どちらを使っていますか？**  
A. `composer update` と `exment:update` です（[アップデート](/ja/update)の A・C）。版が上がらないときは、この表の「版が上がらない」をご覧ください。

**Q. exment:upgrade が途中で失敗しました**  
A. 表示されたメッセージで、どこで止まったかがわかります。

- **確かめで止まった**：何も変えていません。表示された直し方のとおりに直して、もう一度実行します。
- **composer update で失敗した**：composer.json と composer.lock は、自動で元に戻しています。`vendor` が途中まで変わっていることがあるので、表示された「元に戻すには」の手順を実行します。手で戻すときは、次のとおりです（`<日時>` は表示されたフォルダー）。

    ~~~
    cp storage/app/exment-upgrade/<日時>/composer.json composer.json
    cp storage/app/exment-upgrade/<日時>/composer.lock composer.lock
    composer install -n
    php artisan up
    ~~~

    Windows では `cp` の代わりに `copy /Y` を使います。

- **データベースの更新（exment:update）で失敗した**：新しいプログラムは入っています。表示された原因を直してから `php artisan exment:update --force` を実行します。
- どの場合も、メンテナンス中は自動で終えています。データを元に戻すときは、手順 8 で取ったバックアップを[リストア](/ja/backup)します。
- うまくいかないときは、表示されたメッセージを添えて[お問い合わせ](https://exceedone.co.jp/contact-us/)ください。

## 関連するページ
- [アップデート](/ja/update)
- [リリースノート](/ja/release_note)
- [バックアップ](/ja/backup)
- [コマンド一覧](/ja/command)
