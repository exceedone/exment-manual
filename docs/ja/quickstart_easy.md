# インストール手順(かんたんインストール)
zip ファイルをサーバーに配置し、画面の案内に従って Exment をインストールする手順です。  
Web サーバーとデータベースを準備したインフラ担当者向けのページです。

手順は次の 3 つです。

1. サーバーを準備する
2. zip ファイルをダウンロードして、サーバーに展開する
3. ブラウザーで Exment を開き、画面の案内に従ってインストールする

> ※手動でインストールする場合や、バージョンを指定してインストールする場合は、[手動インストール](/ja/quickstart_manual)をご覧ください。  
> ※レンタルサーバーで、SSH を使わずにファイルを 1 つアップロードするだけでインストールしたい場合は、[かんたんインストール（レンタルサーバー）](/ja/install_rental_easy)をご覧ください。

## 注意点
- インストール時にエラーが発生した場合は、[トラブルシューティング](/ja/troubleshooting)をご覧ください。
- <span class="red bold">※インストール手順やサーバー構築についての個別のお問い合わせは、承っておりません。個別対応をご希望の場合は、有償サポートをご利用ください。</span>

## サーバー構築
Web サーバーやデータベースサーバーをまだ準備していない場合は、先に準備してください。  
手順は、[サーバー設定](/ja/server)をご覧ください。  
データベースは、Exment 用の**空の**データベースを作成しておきます（[データベース作成](/ja/server?id=データベース作成)）。

## Exmentアプリ設定
サーバーの準備ができたら、Exment のアプリケーションを配置します。

### zipダウンロード・展開
<script>
        //画面を開いた際に実行
        window.addEventListener('load', (event) => {
        var link = document.getElementById('link');
        //a要素のhref属性の値を取得する
        var oldHref = link.getAttribute('href');
        //現在時刻を設定（yyyyMMddHHmmss）
        function formatDate (date, format) {
        format = format.replace(/yyyy/g, date.getFullYear());
        format = format.replace(/MM/g, ('0' + (date.getMonth() + 1)).slice(-2));
        format = format.replace(/dd/g, ('0' + date.getDate()).slice(-2));
        format = format.replace(/HH/g, ('0' + date.getHours()).slice(-2));
        format = format.replace(/mm/g, ('0' + date.getMinutes()).slice(-2));
        format = format.replace(/ss/g, ('0' + date.getSeconds()).slice(-2));
        return format;
        };
        var date = new Date
        //replaceでoldHrefを新しい値に置き換える
        var newHref = oldHref.replace(oldHref, 'https://exment.net/downloads/ja/exment.zip?ver='+ formatDate(date,'yyyyMMddHHmmss'));
        //置き換えた値をa要素のhref属性に設定する
        link.setAttribute('href', newHref);
      });
</script>

1. 次のリンクから、zip ファイルをダウンロードします。  
<a id="link" href="https://exment.net/downloads/ja/exment.zip" target="_blank">[Exment zipファイル（最新版）]</a>  
最新版のバージョン番号と公開日、バージョンごとの zip・SHA-256・対応する PHP のバージョンは、[ダウンロードのページ](https://exment.net/download/)に掲載しています（ダウンロードしたファイルが破損していないかも、このページで確認できます）。
2. zip ファイルを、PHP が動作する場所に展開します。  
例1(XAMPP Windows)： C:\xampp\local\exment  
例2(XAMPP Mac)： /Applications/XAMPP/local/exment  
例3(XServer) : $HOME/domain.com.foobar/exment/
3. Web サーバーの公開フォルダー（ドキュメントルート）が、展開したフォルダーの中の `public` になるように設定します。

- <span class="red bold">サーバーの公開フォルダー（例：Linux の場合は /var/www/html）の直下に、zip ファイルをそのまま展開しないでください。データベースの設定やメールのパスワードなどが書かれた設定ファイルが外部から閲覧できてしまい、重大な情報漏えいにつながります。</span>
- PHP 7.4 を使用する必要がある場合は、次のリンクからダウンロードしてください。このバージョンは、サポート・お問い合わせ・GitHub の issue などの対象外です。また、予告なく削除する場合があります。  
<a href="https://exment.net/downloads/ja/exment_v4_4_2.zip" target="_blank">[Exment zipファイル（PHP 7.4 で動作する最後のバージョン：v4.4.2）]</a>
- **7.1・7.0・6.2 を新しくインストールする場合**は、インストール画面を開く前に、展開したフォルダーで次のコマンドを 1 回実行し、このサイトだけの鍵（APP_KEY）を作成します。

    ~~~
    php artisan key:generate --force
    ~~~

    - これらのバージョンでは、`.env` の `APP_ENV` が `production` の場合と、画面を使わずに `php artisan exment:install` でインストールする場合に、鍵が自動では作成されません。7.2 以降は自動で作成されます。
    - 画面でインストールするあいだは、`APP_ENV` を `local`（zip の初期値）のままにしてください。`production` にしてあると、エラーが出ないまま最後の画面に戻り、インストールが終わりません。`production` には、インストールのあとで変更してください。コマンドを使用できないサーバーでも、`local` のまま画面でインストールすると、鍵が作成されます。
    - **すでにデータがあるサイトでは実行しないでください**。画面にはエラーが出ませんが、保存したメールのパスワードなど、暗号化して保存した値が読めなくなります。鍵を変える前に、必ず `.env` のコピーを取ってください（[秘密の守り方](/ja/secrets)）。

## 初期データのインストール
画面の案内に従って、Exment をインストールします。入力する画面は次の 4 つです。画面の上部に「設定(1/4)」のように、現在の位置が表示されます。［インストール実行］をクリックしたあとは、進み具合を表示する「インストール中です」の画面に切り替わります（v7.3.0 以降）。

<figure class="dg" data-dg="quickstart_easy" role="group" aria-label="インストールの画面の流れ">
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-n corner">1</i><i class="dg-i i-globe"></i><div class="dg-t"><b>言語とタイムゾーン</b><small>選んで［次へ］</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue"><i class="dg-n corner">2</i><i class="dg-i i-data"></i><div class="dg-t"><b>データベース設定</b><small>種類・ホスト名・ポート・データベース・ユーザー名・パスワード</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber"><i class="dg-n corner">3</i><i class="dg-i i-list"></i><div class="dg-t"><b>システム要件の確認</b><small>✗ があると、次に進めない</small><small>⚠ は、そのまま進める</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue main"><i class="dg-n corner">4</i><i class="dg-i i-rocket"></i><div class="dg-t"><b>その他設定・初期データ</b><small>［インストール実行］を押す</small><small>時間がかかるので待つ</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-gear"></i><div class="dg-t"><b>初期設定</b><small>サイト名と、最初の管理者を決める（次のページ）</small></div></div>
</div>
<div class="dg-foot box">各画面の［リセット］で、1 の言語とタイムゾーンからやり直せます</div>
<figcaption>言語とタイムゾーン、データベース設定、システム要件の確認、その他設定・初期データインストールと進み、最後に初期設定の画面が表示される</figcaption>
</figure>

### インストール画面にアクセス
ブラウザーで、サイトの URL の末尾に `/admin` を付けて開きます。インストール画面が表示されます。  
例：`https://example.com/admin`

> ※`/admin` で開かないときは、付けずに開いてください（例：`https://example.com/`）。インストールのあとの URL は、下の「URL の頭に付ける値」で決まります。

### 言語とタイムゾーン設定
言語とタイムゾーンを設定します。必要に応じて初期値を変更し、［次へ］をクリックします。

![インストール画面：言語とタイムゾーンの選択](img/quickstart/setting_windows1.png)

### データベース設定
「データベース設定」の画面で、お使いの環境に合わせて、次の内容を入力します。  
※設定値が不明な場合は、[サーバー設定](/ja/server)の各環境の手順をご確認ください。

| 項目 | 入力する内容 |
| --- | --- |
| データベース種類 | MySQL・MariaDB・SQL Server から選択します。MariaDB のサーバー（Xserver など）では「MariaDB」を選択してください |
| ホスト名 | データベースサーバーのホスト名（同じサーバーの場合は `127.0.0.1` または `localhost`） |
| ポート | MySQL・MariaDB は通常 `3306`、SQL Server は `1433` |
| データベース | Exment 用に作成したデータベースの名前 |
| ユーザー名・パスワード | そのデータベースにアクセスできるユーザーのユーザー名・パスワード |

![インストール画面：データベース設定](img/quickstart/setting_windows2.png)

### システム要件の確認
Exment の動作に必要なサーバーの設定を確認する画面です。  
Web サーバーなどの設定値を調べ、推奨されない設定や問題のある設定がある場合は、警告またはエラーを表示します。

- エラー（✗）がある場合は、次の画面に進めません。修正してから、もう一度確認してください。
- 警告（⚠）の場合は、そのまま次に進めます。
- 同じ画面に、[セキュリティチェック](/ja/security_check)の結果も表示されます（表示のみで、インストールは止まりません）。
- この画面の詳しい説明は、[システム要件確認](/ja/server?id=システム要件確認)をご覧ください。

![インストール画面：システム要件の確認](img/quickstart/setting_windows4.png)

### インストール実行
「その他設定・初期データインストール」の画面です。

1. 必要に応じて、次の 2 つを設定します。
    - **URL の頭に付ける値**：空の場合は、サイトの URL がそのまま Exment の URL になります。「admin」と入力すると「(サイトのURL)/admin」になります（以前のバージョンの標準）。使用できる文字は、英数字・「-」・「_」のみです。インストール後に `.env` の `ADMIN_ROUTE_PREFIX` で変更することもできます（[URLに含む「admin」の変更・削除](/ja/additional_prefix)）。
    - **デバッグモードでインストールする**：エラーの詳細を画面に表示します。本番環境ではオフのままにしてください。
2. ［インストール実行］をクリックします。初期データをインストールするため、時間がかかります。

![インストール画面：その他設定・初期データインストール](img/quickstart/setting_windows3.png)

> **任意：パスワードのハッシュ化コスト**  
> パスワードはbcryptでハッシュ化され、計算コスト(ラウンド数)の既定値は12です。変更したい場合は、".env" に `BCRYPT_ROUNDS` を追記してください。設定例は[手動インストール](/ja/quickstart_manual)をご参照ください。

### インストール中の画面
［インストール実行］をクリックすると、「インストール中です」の画面が表示されます。インストールは何回かに分けて進み、「ファイルの準備」→「テーブルの作成」→「初期データの登録」→「仕上げ」の順に進み具合を表示します。終わると、自動で次の画面に切り替わります。

- 途中で画面を閉じた場合や、応答がなくなった場合は、サイトの URL に `/admin`（「URL の頭に付ける値」にほかの値を入力した場合は、その値）を付けた URL を**同じブラウザー**で開き直すと、通常は続きから進みます。別のブラウザーで開くと、「別のブラウザーで始めたインストールが進んでいます。」と表示されます。
- 「インストールが止まりました。」と表示された場合は、原因を直してから［もう一度実行］をクリックします。詳しい内容は、サーバーの `storage/logs/laravel.log` に出力されます。テーブルの作成の途中で止まった場合は、途中まで作成されたテーブルを手動で削除する必要があることがあります。

### 設定完了
インストールが完了すると、初期設定の画面が表示されます。続けて[初期設定](/ja/first_setting)を行ってください。

## その他の追加設定
ここまでの作業で、Exment を使い始められます。ただし、一部の機能を使用するには、追加の設定が必要です。  
次のページをご確認ください。

- [追加設定](/ja/quickstart_more)

## よくある問題
| 症状 | 確認すること |
| --- | --- |
| 「お使いのデータベースは MariaDB ですが、MySQL を選択しています」と表示される | 「データベース種類」で「MariaDB」を選択し直します |
| 「データベースに接続できませんでした」と表示される | ホスト名・ポート・ユーザー名・パスワードが正しいか、ユーザーにデータベースの権限があるか |
| 「設定ファイルの書き込みに失敗しました」と表示される | `.env` などの書き込み権限（[ファイルパーミッション設定](/ja/server?id=ファイルパーミッション設定)） |
| ［インストール実行］のあと、504 などのエラーが表示された | サーバー側ではインストールが続いている場合があります。数分待ってから、サイトの URL に `/admin`（「URL の頭に付ける値」にほかの値を入力した場合は、その値）を付けた URL を開き直してください。原因は `storage/logs/laravel.log` にも記録されます |
| そのほかのエラー | [インストール時のエラー](/ja/install_error)・[トラブルシューティング](/ja/troubleshooting) |

## 次のページ
- [初期設定](/ja/first_setting)
- [←インストール-概要へ戻る](/ja/quickstart)
