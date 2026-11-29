# インストール手順(かんたんインストール)
zip ファイルを置いて、画面の案内にそって Exment をインストールする手順です。  
Web サーバーとデータベースを用意したインフラ担当者のためのページです。

手順は、次の 3 つです。

1. サーバーを用意する
2. zip ファイルをダウンロードして、サーバーに展開する
3. ブラウザーで Exment を開き、画面の案内にそってインストールする

> ※手動インストールや、バージョンを指定してのインストールを行う場合、[手動インストール](/ja/quickstart_manual)をご覧ください。  
> ※レンタルサーバーで、SSH を使わずにファイルを 1 つ上げるだけで入れたいときは、[かんたんインストール（レンタルサーバー）](/ja/install_rental_easy)をご覧ください。

## 注意点
- インストールでエラーになったときは、[トラブルシューティング](/ja/troubleshooting)をご覧ください。
- <span class="red bold">※インストール手順やサーバー構築についての個別のお問い合わせは、お受けしていません。個別の対応が必要なときは、有償のサポートをご利用ください。</span>

## サーバー構築
Web サーバーやデータベースサーバーをまだ用意していないときは、先に用意してください。  
手順は、[サーバー設定](/ja/server)をご覧ください。  
データベースは、Exment 用の**空の**データベースを作っておきます（[データベース作成](/ja/server?id=データベース作成)）。

## Exmentアプリ設定
サーバーの用意ができたら、Exment のアプリを置きます。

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
最新版の番号と公開日、版ごとの zip・SHA-256・対応する PHP は、[ダウンロードのページ](https://exment.net/download/)にあります（ダウンロードしたファイルが壊れていないかも、そこで確かめられます）。
2. zip ファイルを、PHP が動く場所に展開します。  
例1(XAMPP Windows)： C:\xampp\local\exment  
例2(XAMPP Mac)： /Applications/XAMPP/local/exment  
例3(XServer) : $HOME/domain.com.foobar/exment/
3. Web サーバーの公開フォルダー（ドキュメントルート）が、展開したフォルダーの中の `public` になるように設定します。

- <span class="red bold">サーバーの公開フォルダ(例linuxの場合 : /var/www/html)のすぐ下に、zipファイルをそのまま入れないでください。データベースの設定や、メールのパスワードなどが書かれた設定ファイルが外から見えてしまい、重大な情報流出につながります。</span>
- どうしても PHP7.4 を使うときは、次のリンクからダウンロードしてください。この版は、サポート・お問い合わせ・Github issue などの対象外です。また、予告なく削除することがあります。  
<a href="https://exment.net/downloads/ja/exment_v4_4_2.zip" target="_blank">[Exment zipファイル（PHP 7.4 で動く最後の版：v4.4.2）]</a>

## 初期データのインストール
画面の案内にそって、Exment をインストールします。画面は次の 4 つで、上に「設定(1/4)」のように、今どこにいるかが出ます。

<svg class="flow" viewBox="0 0 760 130" role="img" aria-label="インストールの画面の流れ">
<title>言語とタイムゾーン、データベース設定、システム要件の確認、その他設定・初期データインストールと進み、最後に初期設定の画面が出る</title>
<defs><marker id="qe1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="24" width="130" height="72" rx="8"/><text x="75" y="48">1. 言語と</text><text x="75" y="72">タイムゾーン</text>
<rect class="box" x="164" y="24" width="130" height="72" rx="8"/><text x="229" y="48">2. データベース</text><text class="sub" x="229" y="72">接続の設定</text>
<rect class="box" x="318" y="24" width="130" height="72" rx="8"/><text x="383" y="48">3. 要件の確認</text><text class="sub" x="383" y="72">✗ があると進めない</text>
<rect class="box main" x="472" y="24" width="130" height="72" rx="8"/><text x="537" y="48">4. インストール</text><text class="sub" x="537" y="72">［インストール実行］</text>
<rect class="box" x="626" y="24" width="124" height="72" rx="8"/><text x="688" y="48">初期設定</text><text class="sub" x="688" y="72">次のページ</text>
<path class="line" marker-end="url(#qe1)" d="M140 60H162"/>
<path class="line" marker-end="url(#qe1)" d="M294 60H316"/>
<path class="line" marker-end="url(#qe1)" d="M448 60H470"/>
<path class="line" marker-end="url(#qe1)" d="M602 60H624"/>
<text class="sub" x="380" y="118">各画面の［リセット］で、1 の言語とタイムゾーンからやり直せます</text>
</svg>

### インストール画面にアクセス
ブラウザーで Exment のページを開きます。  
例 ： http(s)://(あなたのサイトURL)

### 言語とタイムゾーン設定
言語とタイムゾーンを決めます。必要なときは、初期値から変えて、［次へ］を押します。

![インストール画面_設定](img/quickstart/setting_windows1.png)

### データベース設定
「データベース設定」の画面で、お使いの環境に合わせて、次の内容を入力します。  
※値がわからないときは、[サーバー設定](/ja/server)の各環境の手順に書いてありますので、もう一度ご確認ください。

| 項目 | 入れるもの |
| --- | --- |
| データベース種類 | MySQL・MariaDB・SQL Server から選びます。MariaDB のサーバー（Xserver など）では「MariaDB」を選んでください |
| ホスト名 | データベースのサーバーの名前（同じサーバーなら `127.0.0.1` か `localhost`） |
| ポート | MySQL・MariaDB は、ふつう `3306`。SQL Server は `1433` |
| データベース | Exment 用に作ったデータベースの名前 |
| ユーザー名・パスワード | そのデータベースを使えるユーザー |

![インストール画面_設定](img/quickstart/setting_windows2.png)

### システム要件の確認
Exment を動かすために必要な、サーバーの設定を確かめる画面です。  
Web サーバーなどの設定値を調べて、おすすめしない設定や、問題のある設定があると、警告かエラーを出します。

- エラー（✗）があると、次の画面に進めません。直したら、もう一度確かめてください。
- 警告（⚠）は、そのままでも進めます。
- 同じ画面に、[セキュリティチェック](/ja/security_check)の結果も出ます（見るだけです。インストールは止めません）。
- この画面のくわしい説明は、[システム要件確認](/ja/server?id=システム要件確認)をご覧ください。

![インストール画面_設定](img/quickstart/setting_windows4.png)

### インストール実行
「その他設定・初期データインストール」の画面です。

1. 必要なら、次の 2 つを決めます。
    - **URL の頭に付ける値**：空のときは、サイトの URL がそのまま Exment の URL になります。「admin」と入れると「(サイトのURL)/admin」です（前の版の標準）。英数字・「-」・「_」だけです。あとから `.env` の `ADMIN_ROUTE_PREFIX` で変えられます（[URLに含む「admin」の変更・削除](/ja/additional_prefix)）。
    - **デバッグモードでインストールする**：エラーの詳細を画面に出します。本番のサイトではオフのままにしてください。
2. ［インストール実行］を押します。初期データを入れるので、時間がかかります。

![インストール画面_設定](img/quickstart/setting_windows3.png)

> **任意：パスワードのハッシュ化コスト**  
> パスワードはbcryptでハッシュ化され、計算コスト(ラウンド数)の既定値は12です。変更したい場合は、".env" に `BCRYPT_ROUNDS` を追記してください。設定例は[手動インストール](/ja/quickstart_manual)をご参照ください。

### 設定完了
インストールが終わると、初期設定の画面が出ます。続けて[初期設定](/ja/first_setting)を行ってください。

## その他の追加設定
ここまでの作業で、Exment を使い始められます。ただし、一部の機能を使うには、追加の設定が必要です。  
次のページをご確認ください。

- [追加設定](/ja/quickstart_more)

## よくある問題
| こまったこと | 見るところ |
| --- | --- |
| 「お使いのデータベースは MariaDB ですが、MySQL を選択しています」と出る | データベース種類に「MariaDB」を選び直します |
| 「データベースに接続できませんでした」と出る | ホスト名・ポート・ユーザー名・パスワードと、ユーザーにデータベースの権限があるか |
| 「設定ファイルの書き込みに失敗しました」と出る | `.env` などの書き込み権限（[ファイルパーミッション設定](/ja/server?id=ファイルパーミッション設定)） |
| ［インストール実行］のあと、504 などのエラーになった | サーバーではインストールが続いていることがあります。数分待ってから、サイトの URL を開き直してください。原因は `storage/logs/laravel.log` にも残ります |
| そのほかのエラー | [インストール時のエラー](/ja/install_error)・[トラブルシューティング](/ja/troubleshooting) |

## 次のページ
- [初期設定](/ja/first_setting)
- [←インストール-概要へ戻る](/ja/quickstart)
