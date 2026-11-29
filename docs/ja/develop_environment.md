# おすすめの開発環境
プラグインを作るときに、手元のパソコンで Exment を動かす方法です。  
本番の Exment で試す前に、まず手元で動かしてください。

## 全体の形
おすすめは Docker です。Exment を動かすもの（Web サーバー・PHP・データベース）をコンテナで動かし、ブラウザーで `http://localhost` を開きます。

<svg class="flow" viewBox="0 0 760 330" role="img" aria-label="開発環境の図">
<title>パソコンのエディターと AI のツールでフォルダーのファイルを直し、Docker の web・php・mysql のコンテナで Exment を動かし、ブラウザーで localhost を開く</title>
<defs><marker id="de1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="10" y="10" width="740" height="310" rx="10"/><text class="left" x="26" y="30">あなたのパソコン</text>
<rect class="box" x="30" y="60" width="200" height="60" rx="8"/><text x="130" y="82">エディター</text><text class="sub" x="130" y="102">VS Code など</text>
<rect class="box" x="30" y="140" width="200" height="60" rx="8"/><text x="130" y="162">AI のコーディングツール</text><text class="sub" x="130" y="182">使うときだけ</text>
<rect class="box" x="30" y="230" width="200" height="60" rx="8"/><text x="130" y="252">ブラウザー</text><text class="sub" x="130" y="272">http://localhost</text>
<rect class="box group" x="270" y="40" width="465" height="265" rx="10"/><text class="left" x="284" y="58">Docker（docker-exment）</text>
<rect class="box" x="290" y="75" width="190" height="56" rx="8"/><text x="385" y="95">web</text><text class="sub" x="385" y="115">nginx</text>
<rect class="box" x="290" y="155" width="190" height="56" rx="8"/><text x="385" y="175">php</text><text class="sub" x="385" y="195">PHP-FPM・Exment</text>
<rect class="box" x="290" y="235" width="190" height="56" rx="8"/><text x="385" y="255">mysql</text><text class="sub" x="385" y="275">データベース</text>
<rect class="box main" x="520" y="75" width="200" height="216" rx="8"/><text x="620" y="100">exment-boilerplate/</text><text class="sub" x="620" y="124">パソコンのフォルダーを</text><text class="sub" x="620" y="142">コンテナと共有</text><text x="620" y="185">storage/app/plugins/</text><text class="sub" x="620" y="209">アップロードした</text><text class="sub" x="620" y="227">プラグインが入る</text>
<path class="line" marker-end="url(#de1)" d="M230 260C260 260 260 103 288 103"/>
<path class="line" marker-end="url(#de1)" d="M385 131V153"/>
<path class="line" marker-end="url(#de1)" d="M385 211V233"/>
<path class="line" marker-end="url(#de1)" d="M480 183H518"/>
<path class="line" marker-end="url(#de1)" d="M230 82C252 82 252 24 400 24C580 24 610 40 610 73"/>
<path class="line" marker-end="url(#de1)" d="M130 140V122"/>
</svg>

## パソコンの目安
| | 目安 |
| --- | --- |
| メモリー | 8 GB で動きます。16 GB あると余裕があります |
| OS | Windows（WSL2）・Mac・Linux |
| ほかに入れるもの | Docker（`docker compose` が使えるもの）・`git`・`make` |

## Docker で作る（おすすめ）
[exceedone/docker-exment](https://github.com/exceedone/docker-exment) を使います。中で [exceedone/exment-boilerplate](https://github.com/exceedone/exment-boilerplate)（Exment を入れた Laravel のアプリ）が動きます。

### 1. Docker を入れる
- **Windows**：WSL2 を入れ、Ubuntu などを使えるようにします。Docker は、Docker Desktop（WSL2 のバックエンド）か、WSL の中に入れた Docker Engine を使います。  
  下の作業は、WSL の中（Ubuntu の端末）で行ってください。フォルダーは WSL の中（例：`~/work`）に置くと速く動きます。`/mnt/c` の下は遅くなります。  
  `make` と `git` がないときは、`sudo apt install make git` で入れます。
- **Mac**：Docker Desktop などを入れます。`make` と `git` は、`xcode-select --install` で入ります。
- **Linux**：Docker Engine と Compose のプラグインを入れます。

### 2. 取ってきて作る
~~~bash
git clone https://github.com/exceedone/docker-exment.git
cd docker-exment
git clone https://github.com/exceedone/exment-boilerplate.git exment-boilerplate
# はじめの 1 回だけ（コンテナを作り、composer install・.env の用意・キーの作成まで行います）
make mysql-init
~~~

- フォルダーの名前は、`exment-boilerplate` のままにしてください。コンテナは、この名前のフォルダーを読みます。
- MariaDB を使うときは `make mariadb-init`、SQL Server を使うときは `make sqlsrv-init` です。
- ほかの人のパソコンからも開ける場所で動かすときは、`docker-exment/.env` のパスワードを変えてください。

### 3. 開いて初期設定をする
ブラウザーで `http://localhost` を開き、画面にそって[初期設定](/ja/first_setting)をします。

- ポートの 80 番をほかのソフトが使っているときは、`docker-exment/.env` の `EXMENT_DOCKER_HTTP_PORTS`（例：`8080`）と、`exment-boilerplate/.env` の `APP_URL`（例：`http://localhost:8080`）を変えます。

### 2 回め から
~~~bash
make mysql-up     # 起動
make down         # 止める
make php          # php のコンテナに入る
make logs         # ログを見る
~~~

`make destroy` は、データベースのデータも消します。気をつけてください。

### 入る Exment の版
`make mysql-init` は、exment-boilerplate が決めている Exment（公開されている版）を入れます。  
まだ公開されていないブランチやタグを試すときは、`make mysql-init EXMENT_REF=(ブランチかタグ)` を使います。くわしくは docker-exment の [README](https://github.com/exceedone/docker-exment#readme) をご覧ください。

## Docker を使わずに作る
PHP などを直接パソコンに入れる方法です。

| もの | 版 |
| --- | --- |
| PHP | 8.2 以上（Exment の CI は 8.2〜8.4 で試しています） |
| Composer | 2 |
| データベース | MySQL 8.0 以上・MariaDB 10.11 以上（SQL Server も使えます） |

- プラグインを作るだけなら：ふつうのインストールと同じです。[手動インストール](/ja/quickstart_manual)の手順で入れ、`php artisan serve` などで開きます。
- Exment 本体を直すとき：本体のリポジトリーを手元に置き、Composer の `path` リポジトリーで読み込みます。手順は [docs/development.md](https://github.com/exceedone/exment/blob/master/docs/development.md) にあります。  
  Exment 7.3 は exment-admin-core の 2.x、7.2.x は 1.x を使います。

## エディター
- **VS Code** と、PHP の拡張機能 **PHP Intelephense** をおすすめします。
- `exment-boilerplate` のフォルダーを開くと、`vendor/exceedone/exment` の中のクラス（`PluginPageBase` など）も補完されます。

### Xdebug（止めて中を見る）
docker-exment の PHP のイメージには、Xdebug は入っていません（テストの計測に使う PCOV だけです）。使うときは、自分で足します。

1. `docker/php/Dockerfile` に足します。
   ~~~dockerfile
   RUN pecl install xdebug && docker-php-ext-enable xdebug
   ~~~
2. `docker/php/volumes/php.ini` に足します。
   ~~~ini
   xdebug.mode=debug
   xdebug.start_with_request=yes
   xdebug.client_host=host.docker.internal
   xdebug.client_port=9003
   ~~~
   Linux の Docker Engine では、`docker-compose.yml` の `php` に `extra_hosts: ["host.docker.internal:host-gateway"]` も足します。
3. `make down` のあと、`docker compose -f docker-compose.yml -f docker-compose.mysql.yml up -d --build` で作り直します。
4. VS Code に拡張機能 **PHP Debug** を入れ、`launch.json` を次のようにします。docker-exment の `.vscode/launch.json` はポートが 9000 です。Xdebug 3 は 9003 なので、直してください。
   ~~~json
   {
     "name": "Listen for Xdebug",
     "type": "php",
     "request": "launch",
     "port": 9003,
     "pathMappings": { "/var/www/exment": "${workspaceFolder}" }
   }
   ~~~
   `${workspaceFolder}` は、`exment-boilerplate` のフォルダーを開いたときの書き方です。

### コードのチェック
Exment の CI が使っているチェックです。プラグインにも使えます。

~~~bash
# 書き方の間違い（php のコンテナの中で）
php -l storage/app/plugins/HelloExment/Plugin.php

# PHPStan（exment-boilerplate には larastan が入っています）
./vendor/bin/phpstan analyse -c phpstan-plugin.neon --memory-limit=1G
~~~

`phpstan-plugin.neon` の例（`exment-boilerplate` に置きます）：
~~~yaml
includes:
    - ./vendor/larastan/larastan/extension.neon
parameters:
    level: 1
    paths:
        - storage/app/plugins/HelloExment
~~~

Exment 本体を直すときは、CI と同じく php-cs-fixer も使います（`php-cs-fixer fix --dry-run -v --diff ./src`）。くわしくは [docs/development.md](https://github.com/exceedone/exment/blob/master/docs/development.md) をご覧ください。

## AI のコーディングツールも使う
Claude Code・GitHub Copilot・Cursor などを、この環境の上で使えます。使い方と気をつけることは、[AI のコーディングツールで開発する](/ja/develop_ai)をご覧ください。

## 作っているプラグインの置き場所
| やり方 | 向いているとき |
| --- | --- |
| zip を作って、プラグインの画面からアップロードする | いつでも。config.json を変えたときは、この方法でアップロードし直してください |
| アップロードしたあとのフォルダーを直接直す | PHP や Blade を少しずつ直すとき |
| プラグインの編集画面の［プラグイン編集］で直す | ブラウザーだけで少し直すとき |

- アップロードしたプラグインは、`exment-boilerplate/storage/app/plugins/(プラグイン名)/` に入ります（ファイルの置き場所が標準の `local` のとき）。
- ここの PHP や Blade を直すと、ブラウザーを読み込み直すだけで変わります（docker-exment の PHP は OPcache を使っていません）。
- config.json の種類・対象のテーブル・トリガーなどは、アップロードのときに読みます。変えたら zip でアップロードし直してください。
- フォルダーの持ち主は `www-data` です。プラグインのソースは自分のフォルダー（Git で管理）に置き、コンテナにコピーすると楽です。
  ~~~bash
  # docker-exment のフォルダーで
  docker compose -f docker-compose.yml cp ../HelloExment/. php:/var/www/exment/storage/app/plugins/HelloExment/
  docker compose -f docker-compose.yml exec php chown -R www-data:www-data storage/app/plugins/HelloExment
  ~~~

## よくあるつまずき
| こまったこと | 直し方 |
| --- | --- |
| 画面が 500 エラーになる。ログに「Permission denied」 | root で artisan を動かすと、ファイルの持ち主が root になります。`docker compose -f docker-compose.yml exec php chown -R www-data:www-data .env storage bootstrap/cache` で戻します。artisan は `docker compose -f docker-compose.yml exec -u www-data php php artisan ...` のように www-data で動かしてください |
| 「No application encryption key」と出る | `.env` の `APP_KEY` が空です。`php artisan key:generate` を動かします（`make mysql-init` は自動で行います） |
| メールを本当に送りたくない | `exment-boilerplate/.env` に `MAIL_MAILER=log` を書き、システム設定のメールのホスト名を空にします。メールは `storage/logs/laravel.log` に書かれます |
| `.env` を変えても変わらない | `php artisan config:clear` を動かします |
| しばらくするとつながらない | Windows では、WSL が止まると Docker も止まります。`make mysql-up` で起動し直します |
| エラーの中身を見たい | `exment-boilerplate/storage/logs/laravel.log` を見ます |

## 次のページ
[はじめてのプラグイン（10 分）](/ja/plugin_first)
