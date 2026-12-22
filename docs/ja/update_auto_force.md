# 自動で更新している方へ
<span class="red bold">アップデート用のファイルを、自動で（毎日決まった時刻などに）動かしている方へのお知らせです（2026 年 12 月 14 日）。</span>

自動のアップデートが、**最後の「データベースの更新」の手前で止まっている**ことがあります。このとき、プログラムは新しい版になっていますが、データベースは前の版のままです。  
下の「直し方」を一度だけ行ってください。

## 「アップデート用のファイル」とは
exment.net が配っている、アップデートを 1 回で行うためのファイルです（このマニュアルでは「アップデートバッチ」とも呼んでいます）。中では、次の 3 つを順に行います。

1. バックアップを取る
2. 新しいプログラムを取ってくる（`composer update`）
3. データベースを新しい版に合わせる（`php artisan exment:update`）

ファイルは 4 つあります。お使いのサーバーに合うものを 1 つ使います。

| ファイル | 使うサーバー | ダウンロード |
|---|---|---|
| ExmentUpdateLinux.sh | Linux（下の 2 つ以外）・Mac | [https://exment.net/downloads/cmd/ExmentUpdateLinux.sh](https://exment.net/downloads/cmd/ExmentUpdateLinux.sh) |
| ExmentUpdateLinuxSakura.sh | さくらインターネット | [https://exment.net/downloads/cmd/ExmentUpdateLinuxSakura.sh](https://exment.net/downloads/cmd/ExmentUpdateLinuxSakura.sh) |
| ExmentUpdateLinuxXserver.sh | Xserver | [https://exment.net/downloads/cmd/ExmentUpdateLinuxXserver.sh](https://exment.net/downloads/cmd/ExmentUpdateLinuxXserver.sh) |
| ExmentUpdateWindows.bat | Windows | [https://exment.net/downloads/cmd/ExmentUpdateWindows.bat](https://exment.net/downloads/cmd/ExmentUpdateWindows.bat) |

ふだんの使い方は、[アップデート](/ja/update)の「A. アップデートバッチ」にあります。

## 対象の方
次の 2 つの両方にあてはまる方です。

- 上のファイルを、**2026 年 12 月 14 日より前にダウンロードした**
- そのファイルを、**自動で動かしている**
    - Linux では **cron**（決まった時刻に、決まったコマンドを自動で動かすしくみ）で
    - Windows では **タスク スケジューラ**（同じことをする Windows のしくみ）で
    - [自動アップデート](/ja/update_auto)を設定した方も、ここにあてはまります（自動アップデートの ExmentAutoUpdate.bash・ExmentAutoUpdate.exe が、上のファイルを呼んでいます）

次の方は、対象ではありません。

- サーバーで、コマンドを自分で入力してアップデートしている方（確認のメッセージが出たときに、その場で答えられます）
- 上のファイルを、画面を見ながら自分で動かしている方（同じです）
- zip のファイルを差しかえてアップデートしている方
- `.env` の `APP_ENV` が `production` でないサイト（テスト用のサイトなど）

## なぜ止まったのか
Exment は 7.2 系の途中の版から（7.2.5 にはあります）、本番のサイト（`.env` に `APP_ENV=production` と書かれたサイト）で `php artisan exment:update` を動かすと、データベースを変える前に「データベースを更新してよいですか」と聞くようになりました。

自動で動かしているときは、答える人がいません。そのときは、次のメッセージを出して、**データベースを変えずに終わります**。

~~~
This site is in production (APP_ENV=production). To update its database without a terminal, run: php artisan exment:update --force
~~~

`--force` は「聞かずに進める」という意味です。  
2026 年 12 月 14 日より前のファイルには `--force` が付いていないため、自動で動かすと、ここで止まります。2026 年 12 月 14 日に公開した新しいファイル（2 行目が `v1.4.0`）には、`--force` が付いています。

Exment 6.2・7.0・7.1 の `exment:update` には、`--force` がありません（聞かずに進む版です）。2 行目が `v1.4.0` のファイルは、これらの版にも `--force` を付けるため、`The "--force" option does not exist.` と出て、データベースの更新の手前で止まります。これらの版では、2 行目が `v1.4.1` 以上のファイルをお使いください（`--force` は、使える版のときだけ付けます）。Windows 用（ExmentUpdateWindows.bat）は、まだ `v1.4.0` です。Windows 用は確かめ中です。6.2・7.0・7.1 のサイトは、コマンドで更新してください。また、これらの版の `exment:update` は、本番のサイト（`APP_ENV=production`）で自動で動かすと、中の `migrate` が断られても成功として終わります。`v1.4.1` は、そのあと `php artisan migrate --force` を実行し、最後に、残っている更新がないかを確かめます。

- 古いファイルは、止まったあとも最後に `Finish Update!` と出します。そのため、うまくいったように見えます。
- 自動アップデート（ExmentAutoUpdate.bash など）を使っている場合、次の日になっても直りません。プログラムはもう新しい版なので、「新しい版はない」と判断して、何もしないためです。

## 止まっているかの確かめ方
次のどちらかにあてはまれば、止まっています。

- 自動アップデートの記録（ログ）に、`exment:update --force` という文字がある
- 自動アップデートの記録に、`The "--force" option does not exist.` という文字がある（Exment 6.2・7.0・7.1）
- `php artisan migrate:status` の結果に `Pending` がある（データベースの更新が残っています。Exment 6.2・7.0・7.1 のサイトでは、バッチの記録に `Command cancelled` と出ていることがあります）
    - [自動アップデート](/ja/update_auto)のとおりに設定した Linux のサーバーでは、記録は `storage/logs/ExmentAutoUpdate.log` にあります
- 自動で動かしているファイルの 2 行目が、`v1.3.0` やそれより前の番号になっている（Linux は `###v1.3.0`、Windows は `rem v1.3.0` のように書かれています）

> 画面の「システム設定」→「システムのバージョン情報」の「現在のバージョン」は、プログラムの版を表示します。止まっていても新しい版が表示されるため、これだけでは見分けられません。

わからないときは、下の「直し方」を行ってください。止まっていないサイトで行っても、問題はありません。

## 直し方（一度だけ）
1. **新しいファイルをダウンロードして、サーバーの古いファイルに上書きする**

    Exment のフォルダー（`artisan` というファイルがある所）で、お使いのファイルを上書きします。

    ~~~
    # Linux の例（さくらインターネット・Xserver は、ファイル名を読みかえてください）
    cd /var/www/exment
    cp ExmentUpdateLinux.sh ExmentUpdateLinux.sh.old
    wget -O ExmentUpdateLinux.sh https://exment.net/downloads/cmd/ExmentUpdateLinux.sh
    chmod 775 ExmentUpdateLinux.sh
    ~~~

    Windows は、[ExmentUpdateWindows.bat](https://exment.net/downloads/cmd/ExmentUpdateWindows.bat) をダウンロードして、Exment のフォルダーにある古いファイルと入れかえます。

    - 古いファイルで `composer_path`（composer の場所）や `home_path`（Xserver のホームフォルダー）を書きかえていた場合は、新しいファイルにも同じように書いてください（上の例では、古いファイルを `ExmentUpdateLinux.sh.old` として残しています）。
    - 新しいファイルの 2 行目が `v1.4.0` 以上（Exment 6.2・7.0・7.1 のサイトは `v1.4.1` 以上。Windows 用は上を見てください）になっていることを確かめてください。

2. **一度だけ、自分で動かす**

    同じフォルダーで、次を実行します。

    ~~~
    # Linux（さくらインターネットは ExmentUpdateLinuxSakura.sh、Xserver は ExmentUpdateLinuxXserver.sh）
    sh ExmentUpdateLinux.sh

    # Windows（コマンド プロンプトで、Exment のフォルダーに移ってから）
    ExmentUpdateWindows.bat
    ~~~

    ファイルを動かす代わりに、次のコマンドを一度だけ実行してもかまいません（データベースの更新だけを行います）。

    ~~~
    php artisan exment:update --force
    ~~~

    Exment 6.2・7.0・7.1 では、`--force` を付けずに `php artisan exment:update` を実行します。本番のサイトでは「Are you sure you want to run this command?」と聞かれ、はじめは「● No」が選ばれています。`y` を押して「● Yes」になったのを見てから Enter を押してください（Enter だけを押すと、データベースは更新されません）。答える人がいないとき（cron など）は、`php artisan exment:update` のあとに `php artisan migrate --force` を実行します（この順です。7.0・7.1 の `exment:update` は、migrate の前に、もうある Laravel の表を記録します）。どちらのときも、最後に `php artisan migrate:status` に `Pending` がないことを確かめてください。
    アップデートバッチ（v1.4.1）は、念のため最後にもう一度 `exment:update` を実行します（migrate のあとの処理を新しい表で流すため）。手で行うときは、ふつうは要りません。

3. **終わったら確かめる**

    - 赤い文字のエラーが出ていないこと
    - ブラウザーで Exment を開き、いつもどおり使えること
    - 「システム設定」→「システムのバージョン情報」の「現在のバージョン」が、[リリースノート](/ja/release_note)の新しい版になっていること

これで、次からの自動のアップデートも、最後まで進みます。

## これからの版では
- 7.3.12・7.2.16（2026 年 12 月 14 日に公開）と 8.0 からは、自動で動かしたときも、`--force` なしでデータベースを更新します。
- ただし、今止まっているサイトは、その版を待たずに、上の直し方を一度行ってください。行うまでは、データベースが前の版のままです。
- うまくいかないときは、表示されたメッセージを添えて[お問い合わせ](https://exceedone.co.jp/contact-us/)ください。

## 関係するページ
- [アップデート](/ja/update)
- [Exment の更新](/ja/update_vs_upgrade)
- [自動アップデート](/ja/update_auto)
- [リリースノート](/ja/release_note)
