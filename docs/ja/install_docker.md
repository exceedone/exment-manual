# Dockerによる環境構築
Docker（アプリケーションを「コンテナ」と呼ばれる単位で動かす仕組み）を使って、Exment を動かす手順です。  
※詳しい情報は、[GitHub](https://github.com/exceedone/docker-exment)をご覧ください。

おおまかな流れは、次のとおりです。

1. （Windows の場合のみ）WSL2 と Docker をインストールする
2. 定義ファイルを取得する
3. データベースに応じたコマンドで、環境の構築とセットアップを行う
4. ブラウザーで、Exment の初期設定を行う

<figure class="dg" data-dg="docker_shape" role="group" aria-label="Docker で動かしたときの、でき上がりの形">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>ブラウザー</b><small>使う人の PC・スマホ</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group wide2 c-blue"><div class="dg-title"><i class="dg-i i-box"></i>Docker の入ったパソコンかサーバー</div>
<div class="dg-node c-blue"><i class="dg-i i-globe"></i><div class="dg-t"><b>nginx</b><small>アクセスを受ける</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-violet main"><i class="dg-i i-code"></i><div class="dg-t"><b>PHP と Exment</b><small>画面を作り、処理をする</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>データベース</b><small>3 つの種類から 1 つを選ぶ</small></div></div>
</div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">1 台の中で、<wbr>役目ごとに<wbr>分かれた<wbr>「コンテナ」が<wbr>動く。<wbr>初期設定で<wbr>入れる<wbr>ホスト名は、<wbr>データベースの<wbr>コンテナの名前</figcaption>
</figure>

<!-- mv:server_docker -->
**動画で見る（85秒）**  
Docker の準備から、Exment にログインするまでの流れが分かります。

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/server_docker_ja.webp" width="1280" height="720" aria-label="Dockerによる環境構築" style="max-width:100%;height:auto"><source src="/media/howto/server_docker_ja.mp4" type="video/mp4"><track kind="captions" srclang="ja" label="日本語" src="/docs/media/howto/server_docker_ja.vtt"></video>

<small>声：VOICEVOX:四国めたん（合成音声）。画面のデータと名前は架空です。</small>
<!-- /mv:server_docker -->

## Special thanks!
Docker イメージは、[oreno4649氏によるdockerリポジトリ](https://github.com/oreno4649/docker-exment)をもとに作成しています。誠にありがとうございます！

## 環境
このページの手順は、次の環境で作成しています。  
- nginx 1.30
- PHP 8.3（初めの値。PHP 8.4 にするときは `.env` に `EXMENT_DOCKER_PHP_VERSION=8.4`）
- Debian 13（trixie）
- MySQL 8.4・MariaDB 10.11・SQL Server 2022

## 注意点

- お使いの環境やバージョンによっては、この手順どおりに設定できない場合があります。ご了承ください。

- このページでは、Exment を Docker で動かすための手順のみを説明します。  
SSH・データベースの作成・Docker のコマンドなど、一般的な IT の知識については説明を省略しています。ご了承ください。  

## Windows のパソコンで使う場合（WSL2）
Windows では、WSL2（Windows 上で Linux を動かす仕組み）の Ubuntu に Docker をインストールして動かします。開発・検証用の手順です。

### 1. WSL2 と Ubuntu を入れる
- PowerShell を「管理者として実行」で開き、以下を実行したあと、パソコンを再起動します。

```
wsl --install -d Ubuntu
```

- 再起動したら、スタートメニューから「Ubuntu」を開き、Linux のユーザー名とパスワードを設定します。
- PowerShell で `wsl -l -v` を実行し、Ubuntu の「VERSION」が「2」になっていることを確認します。

> 仮想化が無効というエラーが表示される場合は、BIOS（UEFI）の仮想化の設定（Intel VT-x・AMD-V）が有効になっているかをご確認ください。

### 2. Ubuntu の中に Docker を入れる
- Ubuntu の画面で、以下を実行します。

```bash
sudo apt-get update
sudo apt-get install -y docker.io docker-compose-v2 git make
sudo usermod -aG docker $USER
```

- PowerShell で `wsl --shutdown` を実行してから、Ubuntu を開き直します。
- `docker run --rm hello-world` を実行し、「Hello from Docker!」と表示されれば完了です。

> Docker が起動しない場合は、`/etc/wsl.conf` に以下を記述し、`wsl --shutdown` のあと Ubuntu を開き直してから、`sudo systemctl enable --now docker` を実行してください。
> ```
> [boot]
> systemd=true
> ```

> Docker Desktop for Windows でも動作します。ただし、Docker Desktop は一定規模以上の企業での利用が有料です（Docker 社の利用規約をご確認ください）。

### 3. Exment を動かす
- ファイルは Ubuntu 内（例: `~/exment`）に配置し、以下の「Dockerによるインストール手順」を Ubuntu の画面で実行します。C ドライブ（`/mnt/c/...`）に配置すると、動作が非常に遅くなります。
- Windows のブラウザーで http://localhost にアクセスします。

### 注意
- WSL2 は、しばらく使用しないと自動で停止し、Docker のコンテナも停止します。使用する際は、Ubuntu を開いて `make mysql-up`（お使いのデータベースに合わせて）を実行してください。
- Windows の 80 番ポートをほかのソフトウェアが使用している場合は、docker-exment の `.env` の `EXMENT_DOCKER_HTTP_PORTS` を `8080` などに変更してください。その場合は、http://localhost:8080 にアクセスします。

## Dockerによるインストール手順

> ※ここでは、最も基本的な「Webサーバー」「MySQL」構成の手順を説明します。  
ほかにも、「冗長化構成・ロードバランサーを追加する」「httpsを追加する」など、細かい指定も可能です。  
詳しくは、[docker-exment](https://github.com/exceedone/docker-exment)の Readme をご覧ください。


### 定義ファイル取得
- [docker-exment](https://github.com/exceedone/docker-exment) を取得し、その中に [exment-boilerplate](https://github.com/exceedone/exment-boilerplate) を取得します。フォルダー名は「exment-boilerplate」のまま変更しないでください。

```bash
git clone https://github.com/exceedone/docker-exment.git
cd docker-exment
git clone https://github.com/exceedone/exment-boilerplate.git
```

- git を使わない場合は、両方を zip でダウンロードして解凍します。exment-boilerplate のフォルダー名を「exment-boilerplate」に変更し（解凍すると「exment-boilerplate-master」になります）、docker-exment のフォルダーの中に配置します。
- 以下のコマンドは、docker-exment のフォルダーで実行します。お使いのデータベースに対応するコマンドを実行してください。

### コンテナの作成と起動
お使いのデータベースの行のコマンドを、「1. 作成」「2. 起動」の順に実行します。1 つ目のコマンドが終わってから、2 つ目を実行してください。

| データベース | 1. 作成 | 2. 起動 |
| ---- | ---- | ---- |
| MySQL | `make mysql-init` | `make mysql-up` |
| MariaDB | `make mariadb-init` | `make mariadb-up` |
| SQL Server | `make sqlsrv-init` | `make sqlsrv-up` |

MySQL の場合の例：

```bash
make mysql-init
make mysql-up
```

- 作成には、初めは 5〜10 分ほどかかります（回線の速さで変わります）。最後に「Encryption keys generated successfully.」と表示されれば完了です。
- 作成のすぐあとは、コンテナがもう起動しているので、起動のコマンドには「Running」と表示されます。
- 起動したことを確認します。`docker-exment` で始まるコンテナの「STATUS」が「Up …」になっていれば完了です。

```bash
docker ps
```

- <span class="red bold">パソコンやサーバーを再起動すると、Exment は自動では起動しません。</span>docker-exment のフォルダーで、「2. 起動」のコマンド（例：`make mysql-up`）を実行してください。データは残ります。

### Exmentのインストール
- 次の URL にアクセスして、Exment のインストールを行ってください。(※Web サーバーのポートを変更した場合は、そのポートでアクセスしてください)  
http://localhost


- データベースの情報は、次のとおりです。(※ポートには、コンテナ内のポート番号を使用します。.env でポートを変更している場合も、3306 のままです)

| 項目 | 設定値 |
| ---- | ---- |
| データベース種類 | MySQL |
| ホスト名 | mysql |
| ポート | 3306 |
| データベース名 | exment_database |
| ユーザー名 | exment_user |
| パスワード | secret |

ホスト名は `127.0.0.1` や `localhost` ではなく、`mysql`（データベースのコンテナの名前）です。

- `exment-boilerplate/.env` を編集するときは、`sudo` が必要です（例：`sudo vi exment-boilerplate/.env`）。作成のコマンドで、ファイルの所有者が変わるためです。
- メールは、初めの設定のままでは届きません。[メール送信設定](/ja/mailsend_setting)のページを参照して設定してください。
- この Docker の環境では、cron（決まった時刻に処理を動かす仕組み）は動いていません。通知と自動バックアップを使うときは、cron を別に用意してください（[タスクスケジュール](/ja/additional_task_schedule)）。


## サーバーに接続する手順
- 次のコマンドで、コンテナの一覧を表示します。

```
docker ps
# 結果例
123412341234        docker-exment-php   "docker-php-entrypoi…"   8 minutes ago       Up 8 minutes        9000/tcp                             docker-exment-php-1
```

- 結果のうち、イメージが「docker-exment-php」となっている行の、「CONTAINER ID」の値をコピーします。上の例では、「123412341234」です。  

- 次のコマンドを実行します。

```
docker exec -it (CONTAINER ID) /bin/bash
#例
docker exec -it 123412341234 /bin/bash
```

- これで、Exment が動作している Web サーバーに接続できます。


## うまくいかないとき

| 状態 | 確認すること |
| ---- | ---- |
| 「permission denied」と表示され、docker のコマンドが動かない | `sudo usermod -aG docker $USER` を実行したあと、いったん Ubuntu（Linux）からログアウトして、開き直したか |
| 「Cannot connect to the Docker daemon」と表示される | Docker が起動しているか。`sudo systemctl start docker` を実行します |
| 「failed to bind host port 0.0.0.0:80/tcp」と表示される | 80 番ポートを、ほかのソフトウェアが使用しています。docker-exment の `.env` に `EXMENT_DOCKER_HTTP_PORTS=8080` と記述して、もう一度起動し、http://localhost:8080 にアクセスします |
| 動作が非常に遅い（Windows） | ファイルを C ドライブ（`/mnt/c/...`）に配置していないか。Ubuntu 内（`~/`）に配置し直します |
| データベースに接続できない | ホスト名が `mysql` などのコンテナの名前になっているか。ポートがコンテナ内の番号になっているか |


## その他
この Docker イメージは、現在も検証と機能追加を続けています。  
詳しくは、GitHub の[docker-exment](https://github.com/exceedone/docker-exment)をご覧ください。
