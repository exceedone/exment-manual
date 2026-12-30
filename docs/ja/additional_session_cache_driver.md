# (上級者向け)セッション・キャッシュのドライバ変更
セッション（ログイン状態など）とキャッシュ（一時的に保存しておくデータ）の保存先を変更する設定です。  
初期状態では、Web サーバー上のファイルに保存します。次のような場合に保存先を変更します。

- Redis や memcached を使用して高速化したい
- 冗長化（サーバーの複数台構成）のために、Web サーバー以外の場所に保存したい

## 設定方法

### Redis
セッションの管理を Redis で行う場合の手順です。  
Redis サーバー側の手順と、Web サーバー側の手順があります。  
※AWS Redis など外部のサービスを使用する場合は、Redis サーバー側の手順は不要です。Web サーバー側のみ設定してください。

#### Redisサーバー側
> AlmaLinux 9・Rocky Linux 9・RHEL 9 で設定する場合の手順です。  
> Amazon Linux 2023・Ubuntu の場合は、パッケージ名・設定ファイル・サービス名を次の表のように読み替えてください。

| OS | インストールのコマンド | 設定ファイル | サービス名 |
| ---- | ---- | ---- | ---- |
| AlmaLinux 9・Rocky Linux 9・RHEL 9 | `dnf install -y redis` | /etc/redis/redis.conf | redis |
| Amazon Linux 2023 | `dnf install -y redis6` | /etc/redis6/redis6.conf | redis6 |
| Ubuntu 24.04 | `apt install -y redis-server` | /etc/redis/redis.conf | redis-server |

**(1) 次のコマンドを実行します。**

~~~
dnf install -y redis
systemctl enable redis
~~~

**(2) 次のコマンドを実行し、Redis の設定を変更します。**

~~~
vi /etc/redis/redis.conf

####bindの記載を以下のように変更
#bind 127.0.0.1 -::1
bind 0.0.0.0

####パスワードを設定（長い、推測されにくい値にする）
requirepass (長いパスワード)
~~~

**(3) ファイアウォールで、接続元の IP アドレスからの Redis へのアクセスのみを許可します。**

~~~
firewall-cmd --permanent --new-zone=from_webserver
firewall-cmd --reload
firewall-cmd --permanent --zone=from_webserver --add-source="192.168.137.0/24"
firewall-cmd --permanent --zone=from_webserver --add-port=6379/tcp
firewall-cmd --zone=from_webserver --add-service=redis
firewall-cmd --reload
~~~

※Ubuntu の場合は、ufw で次のように設定します。Amazon Linux 2023 を EC2 で使う場合は、セキュリティグループで設定します。

~~~
ufw allow from 192.168.137.0/24 to any port 6379 proto tcp
~~~

**(4) サービスを再起動します。**

~~~
systemctl restart redis
~~~

#### Webサーバー側
**(1) プロジェクトのルートフォルダーで、次のコマンドを実行します。**

~~~
composer require predis/predis
~~~

**(2) .env ファイルを開き、次の設定値を追加・変更します。**

~~~
CACHE_STORE=redis #キャッシュの保存先を変更する場合。redisに書き換え(Exment v7.0.0以降で新規インストールした場合)
CACHE_DRIVER=redis #キャッシュの保存先を変更する場合。redisに書き換え(Exment v6.x以前からアップデートした場合)
SESSION_DRIVER=redis #セッションの保存先を変更する場合。redisに書き換え
REDIS_CLIENT=predis #上記でインストールした「predis」を使用してRedisに接続する
REDIS_HOST=127.0.0.1 #redisのホスト名
REDIS_PASSWORD="XXXXXX" #redisのパスワード。requirepassと同じ値
REDIS_PORT=6379 #redisのポート番号、6379でない場合のみ記述
~~~

- キャッシュの保存先の設定名には、「config/cache.php」の「default」に記述されている名前を使用します。

| サイト | 設定名 |
| ---- | ---- |
| Exment v7.0.0以降で新規インストールした場合 | 「CACHE_STORE」 |
| v6.x以前からアップデートした場合(「config/cache.php」がv6.xのまま) | 「CACHE_DRIVER」 |

- 「REDIS_CLIENT=predis」を記述しないと、PHP の拡張機能「phpredis」で接続しようとするため、「Class "Redis" not found」のエラーになります。

**(3) 書きかえを反映します。**

- Exment のフォルダーで `php artisan config:cache` を実行します。実行するまで、書きかえは反映されません。くわしくは[書きかえを反映する](/ja/config?id=書きかえを反映する)をご覧ください。


[←追加設定一覧へ戻る](/ja/quickstart_more)