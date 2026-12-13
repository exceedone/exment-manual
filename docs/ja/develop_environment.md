# おすすめの開発環境
プラグインを開発するために、手元のパソコンで Exment を動かす方法です。  
本番環境の Exment で試す前に、まずローカル環境で動作を確認してください。

## 全体の形
Docker の利用をおすすめします。Exment の実行に必要なもの（Web サーバー・PHP・データベース）をコンテナで動かし、ブラウザーで `http://localhost` を開きます。

<svg class="flow" viewBox="0 0 760 330" role="img" aria-label="開発環境の構成図">
<title>パソコンのエディターや AI ツールでフォルダー内のファイルを編集し、Docker の web・php・mysql コンテナで Exment を動かして、ブラウザーで localhost を開く</title>
<defs><marker id="de1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="10" y="10" width="740" height="310" rx="10"/><text class="left" x="26" y="30">お使いのパソコン</text>
<rect class="box" x="30" y="60" width="200" height="60" rx="8"/><text x="130" y="82">エディター</text><text class="sub" x="130" y="102">VS Code など</text>
<rect class="box" x="30" y="140" width="200" height="60" rx="8"/><text x="130" y="162">AI のコーディングツール</text><text class="sub" x="130" y="182">必要に応じて</text>
<rect class="box" x="30" y="230" width="200" height="60" rx="8"/><text x="130" y="252">ブラウザー</text><text class="sub" x="130" y="272">http://localhost</text>
<rect class="box group" x="270" y="40" width="465" height="265" rx="10"/><text class="left" x="284" y="58">Docker（docker-exment）</text>
<rect class="box" x="290" y="75" width="190" height="56" rx="8"/><text x="385" y="95">web</text><text class="sub" x="385" y="115">nginx</text>
<rect class="box" x="290" y="155" width="190" height="56" rx="8"/><text x="385" y="175">php</text><text class="sub" x="385" y="195">PHP-FPM・Exment</text>
<rect class="box" x="290" y="235" width="190" height="56" rx="8"/><text x="385" y="255">mysql</text><text class="sub" x="385" y="275">データベース</text>
<rect class="box main" x="520" y="75" width="200" height="216" rx="8"/><text x="620" y="100">exment-boilerplate/</text><text class="sub" x="620" y="124">パソコンのフォルダーを</text><text class="sub" x="620" y="142">コンテナと共有</text><text x="620" y="185">storage/app/plugins/</text><text class="sub" x="620" y="209">アップロードした</text><text class="sub" x="620" y="227">プラグインの保存先</text>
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
| メモリー | 8 GB で動作します。16 GB あれば余裕があります |
| OS | Windows（WSL2）・Mac・Linux |
| その他に必要なもの | Docker（`docker compose` が使えるもの）・`git`・`make` |

## Docker で作る（おすすめ）
[exceedone/docker-exment](https://github.com/exceedone/docker-exment) を使用します。この中で [exceedone/exment-boilerplate](https://github.com/exceedone/exment-boilerplate)（Exment を組み込んだ Laravel アプリケーション）が動作します。

### 1. Docker を入れる
- **Windows**：WSL2 をインストールし、Ubuntu などを使用できるようにします。Docker は、Docker Desktop（WSL2 バックエンド）か、WSL 内にインストールした Docker Engine を使用します。  
  以下の作業は、WSL 内（Ubuntu のターミナル）で行ってください。フォルダーを WSL 内（例：`~/work`）に置くと高速に動作します。`/mnt/c` 配下に置くと遅くなります。  
  `make` と `git` がない場合は、`sudo apt install make git` でインストールします。
- **Mac**：Docker Desktop などをインストールします。`make` と `git` は、`xcode-select --install` でインストールできます。
- **Linux**：Docker Engine と Compose プラグインをインストールします。

### 2. 取ってきて作る
~~~bash
git clone https://github.com/exceedone/docker-exment.git
cd docker-exment
git clone https://github.com/exceedone/exment-boilerplate.git exment-boilerplate
# はじめの 1 回だけ（コンテナを作り、composer install・.env の用意・キーの作成まで行います）
make mysql-init
~~~

- フォルダー名は `exment-boilerplate` から変更しないでください。コンテナは、この名前のフォルダーを読み込みます。
- MariaDB を使用する場合は `make mariadb-init`、SQL Server を使用する場合は `make sqlsrv-init` を実行します。
- 他のパソコンからもアクセスできる環境で動かす場合は、`docker-exment/.env` のパスワードを変更してください。

### 3. 開いて初期設定をする
ブラウザーで `http://localhost` を開き、画面の案内に従って[初期設定](/ja/first_setting)を行います。

- 80 番ポートを他のソフトウェアが使用している場合は、`docker-exment/.env` の `EXMENT_DOCKER_HTTP_PORTS`（例：`8080`）と、`exment-boilerplate/.env` の `APP_URL`（例：`http://localhost:8080`）を変更します。

### 2 回め から
~~~bash
make mysql-up     # 起動
make down         # 止める
make php          # php のコンテナに入る
make logs         # ログを見る
~~~

`make destroy` を実行すると、データベースのデータも削除されます。ご注意ください。

### 入る Exment の版
`make mysql-init` は、exment-boilerplate で指定されている Exment（公開済みのバージョン）をインストールします。  
まだ公開されていないブランチやタグを試す場合は、`make mysql-init EXMENT_REF=(ブランチかタグ)` を使用します。詳しくは docker-exment の [README](https://github.com/exceedone/docker-exment#readme) をご覧ください。

## Docker を使わずに作る
PHP などをパソコンに直接インストールする方法です。

| ソフトウェア | バージョン |
| --- | --- |
| PHP | 8.2 以上（Exment の CI では 8.2〜8.4 でテストしています） |
| Composer | 2 |
| データベース | MySQL 8.0 以上・MariaDB 10.11 以上（SQL Server も使用できます） |

- プラグインを開発するだけの場合：通常のインストールと同じです。[手動インストール](/ja/quickstart_manual)の手順でインストールし、`php artisan serve` などで起動します。
- Exment 本体を修正する場合：本体のリポジトリーをローカルに配置し、Composer の `path` リポジトリーとして読み込みます。手順は [docs/development.md](https://github.com/exceedone/exment/blob/master/docs/development.md) にあります。  
  Exment 7.3 は exment-admin-core 2.x を、7.2.x は 1.x を使用します。

## エディター
- **VS Code** と、PHP の拡張機能 **PHP Intelephense** をおすすめします。
- `exment-boilerplate` フォルダーを開くと、`vendor/exceedone/exment` 内のクラス（`PluginPageBase` など）も補完されます。

### Xdebug（止めて中を見る）
docker-exment の PHP イメージには、Xdebug は含まれていません（テストのカバレッジ計測に使う PCOV のみです）。使用する場合は、自分で追加します。

1. `docker/php/Dockerfile` に追加します。
   ~~~dockerfile
   RUN pecl install xdebug && docker-php-ext-enable xdebug
   ~~~
2. `docker/php/volumes/php.ini` に追加します。
   ~~~ini
   xdebug.mode=debug
   xdebug.start_with_request=yes
   xdebug.client_host=host.docker.internal
   xdebug.client_port=9003
   ~~~
   Linux の Docker Engine では、`docker-compose.yml` の `php` に `extra_hosts: ["host.docker.internal:host-gateway"]` も追加します。
3. `make down` の後、`docker compose -f docker-compose.yml -f docker-compose.mysql.yml up -d --build` でコンテナを再構築します。
4. VS Code に拡張機能 **PHP Debug** をインストールし、`launch.json` を次のように設定します。docker-exment の `.vscode/launch.json` ではポートが 9000 になっています。Xdebug 3 は 9003 を使用するため、修正してください。
   ~~~json
   {
     "name": "Listen for Xdebug",
     "type": "php",
     "request": "launch",
     "port": 9003,
     "pathMappings": { "/var/www/exment": "${workspaceFolder}" }
   }
   ~~~
   `${workspaceFolder}` は、`exment-boilerplate` フォルダーを開いた場合の指定です。

### コードのチェック
Exment の CI で使用しているチェックです。プラグインにも使用できます。

~~~bash
# 書き方の間違い（php のコンテナの中で）
php -l storage/app/plugins/HelloExment/Plugin.php

# PHPStan（exment-boilerplate には larastan が入っています）
./vendor/bin/phpstan analyse -c phpstan-plugin.neon --memory-limit=1G
~~~

`phpstan-plugin.neon` の例（`exment-boilerplate` に配置します）：
~~~yaml
includes:
    - ./vendor/larastan/larastan/extension.neon
parameters:
    level: 1
    paths:
        - storage/app/plugins/HelloExment
~~~

Exment 本体を修正する場合は、CI と同様に php-cs-fixer も使用します（`php-cs-fixer fix --dry-run -v --diff ./src`）。詳しくは [docs/development.md](https://github.com/exceedone/exment/blob/master/docs/development.md) をご覧ください。

## AI のコーディングツールも使う
Claude Code・GitHub Copilot・Cursor などを、この環境で使用できます。使い方と注意点は、[AI のコーディングツールで開発する](/ja/develop_ai)をご覧ください。

## 作っているプラグインの置き場所
| 方法 | 適した場面 |
| --- | --- |
| zip を作成し、プラグインの画面からアップロードする | 常に使用できます。config.json を変更した場合は、この方法でアップロードし直してください |
| アップロード後のフォルダー内のファイルを直接編集する | PHP や Blade を少しずつ修正する場合 |
| プラグインの編集画面の［プラグイン編集］で編集する | ブラウザーだけで少し修正する場合 |

- アップロードしたプラグインは、`exment-boilerplate/storage/app/plugins/(プラグイン名)/` に配置されます（ファイルの保存先が標準の `local` の場合）。
- ここの PHP や Blade を修正すると、ブラウザーを再読み込みするだけで反映されます（docker-exment の PHP は OPcache を使用していません）。
- config.json の種類・対象テーブル・トリガーなどは、アップロード時に読み込まれます。変更した場合は、zip でアップロードし直してください。
- フォルダーの所有者は `www-data` です。プラグインのソースは自分のフォルダー（Git で管理）に置き、コンテナにコピーすると便利です。
  ~~~bash
  # docker-exment のフォルダーで
  docker compose -f docker-compose.yml cp ../HelloExment/. php:/var/www/exment/storage/app/plugins/HelloExment/
  docker compose -f docker-compose.yml exec php chown -R www-data:www-data storage/app/plugins/HelloExment
  ~~~

## よくあるつまずき
| 症状 | 確認すること |
| --- | --- |
| 画面が 500 エラーになり、ログに「Permission denied」と出力される | root で artisan を実行すると、ファイルの所有者が root になります。`docker compose -f docker-compose.yml exec php chown -R www-data:www-data .env storage bootstrap/cache` で元に戻します。artisan は `docker compose -f docker-compose.yml exec -u www-data php php artisan ...` のように www-data で実行してください |
| 「No application encryption key」と表示される | `.env` の `APP_KEY` が空です。`php artisan key:generate` を実行します（`make mysql-init` では自動で実行されます） |
| メールを実際には送信したくない | `exment-boilerplate/.env` に `MAIL_MAILER=log` を記述し、システム設定のメールのホスト名を空にします。メールの内容は `storage/logs/laravel.log` に出力されます |
| `.env` を変更しても反映されない | `php artisan config:clear` を実行します |
| しばらくすると接続できなくなる | Windows では、WSL が停止すると Docker も停止します。`make mysql-up` で再起動します |
| エラーの内容を確認したい | `exment-boilerplate/storage/logs/laravel.log` を確認します |

## 次のページ
[はじめてのプラグイン（10 分）](/ja/plugin_first)
