# (上級者向け)ファイルの保存先変更
添付ファイルやバックアップなどのファイルを、Webサーバー以外の場所(FTPやAmazon S3など)に保存するための設定です。  
標準の設定では、添付ファイルはWebサーバー上に保存されます。たとえば、次のような場合に保存先を変更します。

- バックアップファイルを、FTPに保存する
- 冗長化のため、ファイルをAWS S3に保存する

設定は、次の順に行います。

1. 保存先を変更したい「ファイルの種類」と、使用する「アップロード先(ドライバ)」を決めます。
2. 「共通設定」で、ファイルの種類ごとに、ドライバを指定します。
3. 「ドライバごとの設定」で、接続先の情報を設定します。

## ファイルの種類
現在Exmentでは、次のファイルの種類があります。保存先は、種類ごとに設定できます。  
※キー名は、以降の設定で使用します。

| ファイルの種類 | 内容 | キー名 |
| ---- | ---- | ---- |
| **添付ファイル** | 画面から保存する、データの添付ファイル | exment |
| **バックアップ** | バックアップ画面から実行する、Exmentデータのバックアップファイル | backup |
| **プラグイン** | Exmentの拡張機能としてアップロードした、プラグインファイル | plugin |
| **テンプレート** | Exmentのカスタムテーブルやカスタム列などの設定ファイル | template |


## アップロード先(ドライバ)の種類
現在Exmentでは、次のアップロード先(ドライバ)に対応しています。  
※キー名は、以降の設定で使用します。

| アップロード先(ドライバ) | 保存する場所 | キー名 |
| ---- | ---- | ---- |
| **ローカル(既定)** | Webサーバー | local |
| **FTP** | FTP | ftp |
| **SFTP** | SFTP | sftp |
| **Amazon S3** | Amazon S3 | s3 |
| **Azure Blob** | Azure Blob | azure |

> v3.6.2より、独自のドライバに対応しました。詳細は、このページ下部の「独自のドライバ追加」をご確認ください。

## 設定方法

### 共通設定
<span class="red bold">すでにファイルがあるサイトでは、保存先を変えても、前のファイルは自動では移りません。</span>そのまま変えると、前の添付ファイルなどが開けなくなります。先に[バックアップ](/ja/backup)を取り、今の保存先のファイルを、フォルダーの形を変えずに新しい保存先へコピーしてください。変えたあとに前の添付ファイルが開けるか確かめ、確かめるまで元のファイルは消さないでください。

- ".env"を開き、変更したいファイルの種類ごとに、ドライバを指定します。  
.env には、先に下の「ドライバごとの設定」の接続の設定を書き、保存先の種類の指定は最後に書きます（設定のキャッシュを使っていないサイトでは、保存するとすぐに切りかわるため）。

~~~
EXMENT_DRIVER_EXMENT=(添付ファイルで使用したいドライバのキー名)
EXMENT_DRIVER_BACKUP=(バックアップで使用したいドライバのキー名)
EXMENT_DRIVER_TEMPLATE=(テンプレートで使用したいドライバのキー名)
EXMENT_DRIVER_PLUGIN=(プラグインで使用したいドライバのキー名)

# 例1：バックアップ先のみFTPにしたい場合
EXMENT_DRIVER_BACKUP=ftp

# 例2：すべてのアップロード先を、Amazon S3に変更したい場合
EXMENT_DRIVER_EXMENT=s3
EXMENT_DRIVER_BACKUP=s3
EXMENT_DRIVER_TEMPLATE=s3
EXMENT_DRIVER_PLUGIN=s3
~~~

### はじめてインストールしたバージョンがv3.0.8未満の場合
Exmentをはじめてインストールしたバージョンが、v3.0.8未満の場合は、次の修正が必要です。  
(はじめてインストールしたバージョンがわからない場合は、念のためご確認ください)

- プロジェクトのルートフォルダーの、「config/exment.php」を開きます。

- 以下のような記述を探します。

~~~ php
    /*
    |--------------------------------------------------------------------------
    | driver
    |--------------------------------------------------------------------------
    |
    | file upload driver
    |
    */
    'driver' => [
        'default' => env('EXMENT_DRIVER_DEFAULT', 'local'),
    ],
~~~

- この記述を、以下に変更します。

~~~ php
    /*
    |--------------------------------------------------------------------------
    | driver
    |--------------------------------------------------------------------------
    |
    | file upload driver
    |
    */
    'driver' => [
        'exment' => env('EXMENT_DRIVER_EXMENT', 'local'), //修正
        'backup' => env('EXMENT_DRIVER_BACKUP', 'local'), //追加
        'plugin' => env('EXMENT_DRIVER_PLUGIN', 'local'), //追加
        'template' => env('EXMENT_DRIVER_TEMPLATE', 'local'), //追加
    ],
~~~

### (1 推奨)ドライバごとの設定 - configと.env設定
configへの記述は最小限にとどめ、設定値は.envに記述する方法です。  
設定値をファイルの種類間で共通化できるため、比較的簡単に設定できます。

#### FTP

- 以下のコマンドを実行します。

~~~
composer require league/flysystem-ftp ~3.0
~~~

- "config/filesystems.php"を開き、"disks.ftp"の設定値を確認します。  
存在していなかった場合、以下の設定を追加します。

~~~php
    'disks' => [
        // ここから追加
        'ftp' => [
            'driver'   => 'ftp',
            'host'     => env('FTP_HOST'),
            'username' => env('FTP_USERNAME'),
            'password' => env('FTP_PASSWORD'),
    
            // FTP設定のオプション
            'port'     => (int) env('FTP_PORT', 21),
            'ssl'      => (bool) env('FTP_SSL', false),
            'timeout'  => (int) env('FTP_TIMEOUT', 30),
        ],
    ],
~~~

※以前のこのページの例のとおりに設定していて、入力画面が開かない場合（「must be of type int, string given」と表示されます）は、"config/filesystems.php"の'port'と'timeout'を、上の例のように(int) env(...)に直してください。

- ".env"を開き、以下の内容を追加します。  

~~~
FTP_HOST=(FTPのホスト名)
FTP_USERNAME=(FTPのユーザー名)
FTP_PASSWORD=(FTPのパスワード)
~~~

- FTPを使用したいファイルの種類ごとに、以下の設定を追記します。

~~~
FTP_ROOT_EXMENT=(添付ファイルで使用するFTPのルートパス)
FTP_ROOT_BACKUP=(バックアップで使用するFTPのルートパス)
FTP_ROOT_TEMPLATE=(テンプレートで使用するFTPのルートパス)
FTP_ROOT_PLUGIN=(プラグインで使用するFTPのルートパス)

# 例1：バックアップのFTPのルートパスを指定
FTP_ROOT_BACKUP=/var/foo/exment/ftp/backup

# 例2：すべてのFTPのルートパスを指定
FTP_ROOT_EXMENT=/var/foo/exment/ftp/admin
FTP_ROOT_BACKUP=/var/foo/exment/ftp/backup
FTP_ROOT_TEMPLATE=/var/foo/exment/ftp/template
FTP_ROOT_PLUGIN=/var/foo/exment/ftp/plugin
~~~

- 設定が終わったら、`php artisan config:cache` を実行します（[書きかえを反映する](/ja/config?id=書きかえを反映する)）。



#### SFTP

- 以下のコマンドを実行します。

~~~
composer require league/flysystem-sftp-v3 ~3.0
~~~

- "config/filesystems.php"を開き、"disks.sftp"の設定値を確認します。  
存在していなかった場合、以下の設定を追加します。

~~~php
    'disks' => [

        // ここから追加
        'sftp' => [
            'driver'   => 'sftp',
            'host'     => env('SFTP_HOST'),
            'username' => env('SFTP_USERNAME'),
            'password' => env('SFTP_PASSWORD'),

            // SSH keyベースの認証の設定(必要な場合のみ記入)
            // 'privateKey' => env('SFTP_PRIVATE_KEY'),
            // 'password' => env('SFTP_PASSWORD'),

            // FTP設定のオプション
            'port' => (int) env('SFTP_PORT', 22),
            'timeout' => (int) env('SFTP_TIMEOUT', 30),
        ],
    ],
~~~

※以前のこのページの例のとおりに設定していて、入力画面が開かない場合（「must be of type int, string given」と表示されます）は、"config/filesystems.php"の'port'と'timeout'を、上の例のように(int) env(...)に直してください。

- ".env"を開き、以下の内容を追加します。  

~~~
SFTP_HOST=(SFTPのホスト名)
SFTP_USERNAME=(SFTPのユーザー名)
SFTP_PASSWORD=(SFTPのパスワード)
~~~

- SFTPを使用したいファイルの種類ごとに、以下の設定を追記します。

~~~
SFTP_ROOT_EXMENT=(添付ファイルで使用するSFTPのルートパス)
SFTP_ROOT_BACKUP=(バックアップで使用するSFTPのルートパス)
SFTP_ROOT_TEMPLATE=(テンプレートで使用するSFTPのルートパス)
SFTP_ROOT_PLUGIN=(プラグインで使用するSFTPのルートパス)

# 例1：バックアップのSFTPのルートパスを指定
SFTP_ROOT_BACKUP=/var/foo/exment/sftp/backup

# 例2：すべてのSFTPのルートパスを指定
SFTP_ROOT_EXMENT=/var/foo/exment/sftp/admin
SFTP_ROOT_BACKUP=/var/foo/exment/sftp/backup
SFTP_ROOT_TEMPLATE=/var/foo/exment/sftp/template
SFTP_ROOT_PLUGIN=/var/foo/exment/sftp/plugin
~~~

- 設定が終わったら、`php artisan config:cache` を実行します（[書きかえを反映する](/ja/config?id=書きかえを反映する)）。


#### Amazon S3
- 事前に[AWS S3のバケット作成、IAM作成](#s3用のiamを作成)を行います。  
※複数のファイルの種類に対応させる場合は、ファイルの種類ごとにバケットを分けて作成してください

- 以下のコマンドを実行します。

~~~
composer require league/flysystem-aws-s3-v3 ~3.0
~~~

- "config/filesystems.php"を開き、"disks.s3"の設定値を確認します。  
存在していなかった場合、以下の設定を追加します。

~~~php
    'disks' => [

        // ここから追加
        's3' => [
            'driver' => 's3',
            'key' => env('AWS_ACCESS_KEY_ID'),
            'secret' => env('AWS_SECRET_ACCESS_KEY'),
            'region' => env('AWS_DEFAULT_REGION'),

            // 以下、PrivateLink使用などによりエンドポイントを変更する場合のみ記入
            'endpoint' => env('AWS_ENDPOINT'),
        ],
    ],
~~~

- 以下の内容を、".env"に追加します。  

~~~
AWS_ACCESS_KEY_ID=(AWS S3のアクセスキー)
AWS_SECRET_ACCESS_KEY=(AWS S3のシークレットアクセスキー)
AWS_DEFAULT_REGION=(AWS S3のリージョン)
#以下、PrivateLink使用などによりエンドポイントを変更する場合のみ記入
AWS_ENDPOINT=(AWS S3のエンドポイント)
~~~

> **アクセスキーを使用せず、IAMロールで接続する場合**
> 「AWS_ACCESS_KEY_ID」と「AWS_SECRET_ACCESS_KEY」の両方を設定した場合のみ、そのアクセスキーで接続します。
> どちらかが未設定の場合は、AWS SDKの既定の方法で認証情報を取得します(環境変数、共有認証情報ファイル、ECSタスクやEC2インスタンスのIAMロールなど)。
> EC2やECSでIAMロールを割り当てている場合は、この2つを記入しないことで、アクセスキーを保存せずにS3へ接続できます。「AWS_DEFAULT_REGION」と、バケットの設定は必要です。

- Amazon S3を使用したいファイルの種類ごとに、以下の設定を追記します。

~~~
AWS_BUCKET_EXMENT=(添付ファイルで使用するAWS S3のバケット)
AWS_BUCKET_BACKUP=(バックアップで使用するAWS S3のバケット)
AWS_BUCKET_TEMPLATE=(テンプレートで使用するAWS S3のバケット)
AWS_BUCKET_PLUGIN=(プラグインで使用するAWS S3のバケット)

# 例1：バックアップのAWS S3のバケットを指定
AWS_BUCKET_BACKUP=exment-backup

# 例2：すべてのAWS S3のバケットを指定
AWS_BUCKET_EXMENT=exment-default
AWS_BUCKET_BACKUP=exment-backup
AWS_BUCKET_TEMPLATE=exment-template
AWS_BUCKET_PLUGIN=exment-plugin
~~~

- 設定が終わったら、`php artisan config:cache` を実行します（[書きかえを反映する](/ja/config?id=書きかえを反映する)）。

- 添付ファイルの保存先をAmazon S3にした場合、添付ファイルのダウンロード時は、Amazon S3の一時URL(署名付きURL)へリダイレクトされます。ブラウザが、Exmentを経由せずに、Amazon S3から直接ファイルをダウンロードします。  
そのため、ユーザーのブラウザから、Amazon S3(のエンドポイント)へ接続できる必要があります。  
※一時URLの有効期限(分)は、".env"の「EXMENT_FILE_DOWNLOAD_TEMPORARY_URL_MINUTES」で変更できます(既定値は15)。詳細は[こちら](/ja/config?id=ファイルダウンロード時の一時urlの有効期限)をご確認ください。


#### Azure Blob
- AzureのBlobを作成します。  
※複数のファイルの種類に対応させる場合は、ファイルの種類ごとにコンテナを分けて作成してください

- 以下のコマンドを実行します。

~~~
composer require league/flysystem-azure-blob-storage ~3.0
~~~

- "config/filesystems.php"を開き、"disks.azure"の設定値を確認します。  
存在していなかった場合、以下の設定を追加します。

~~~php
    'disks' => [
        // ここから追加
        'azure' => [
            'driver' => 'azure',
            'account' => env('AZURE_STORAGE_ACCOUNT'),
            'key' => env('AZURE_STORAGE_KEY'),
        ],
    ],
~~~

- 以下の内容を、".env"に追加します。  

~~~
AZURE_STORAGE_ACCOUNT=(Azure Blobのアカウント)
AZURE_STORAGE_KEY=(Azure Blobのアクセスキー)
~~~

- Azure Blobを使用したいファイルの種類ごとに、以下の設定を追記します。

~~~
AZURE_STORAGE_CONTAINER_EXMENT=(添付ファイルで使用するAzure Blobのコンテナ)
AZURE_STORAGE_CONTAINER_BACKUP=(バックアップで使用するAzure Blobのコンテナ)
AZURE_STORAGE_CONTAINER_TEMPLATE=(テンプレートで使用するAzure Blobのコンテナ)
AZURE_STORAGE_CONTAINER_PLUGIN=(プラグインで使用するAzure Blobのコンテナ)

# 例1：バックアップのAzure Blobのコンテナを指定
AZURE_STORAGE_CONTAINER_BACKUP=exment-backup

# 例2：すべてのAzure Blobのコンテナを指定
AZURE_STORAGE_CONTAINER_EXMENT=exment-default
AZURE_STORAGE_CONTAINER_BACKUP=exment-backup
AZURE_STORAGE_CONTAINER_TEMPLATE=exment-template
AZURE_STORAGE_CONTAINER_PLUGIN=exment-plugin
~~~

- 設定が終わったら、`php artisan config:cache` を実行します（[書きかえを反映する](/ja/config?id=書きかえを反映する)）。


### (2 非推奨)ドライバごとの設定 - configに個別に指定
ファイルの種類ごとに、各ドライバ情報をconfigに細かく設定する方法です。

#### 例：FTP
- "config/filesystems.php"を開き、以下の値を追加します。  

~~~php
    'disks' => [
        // ファイルの種類がバックアップの場合、ここから追加
        'backup' => [ // ファイルの種類のキー名を入力
            'driver'   => 'ftp',
            'host'     => env('FTP_HOST'),
            'username' => env('FTP_USERNAME'),
            'password' => env('FTP_PASSWORD'),
            'root' => env('FTP_ROOT'),
    
            // FTP設定のオプション
            'port'     => (int) env('FTP_PORT', 21),
            'ssl'      => (bool) env('FTP_SSL', false),
            'timeout'  => (int) env('FTP_TIMEOUT', 30),
        ],

        // 他のファイル種類のドライバを変更する場合は、こちらに同様の設定を記載
    ],
~~~

- ".env"を開き、上記の「env」関数内に記載の設定値を追加します。

- 他のファイル種類のドライバを変更する場合は、".env"ファイルに設定を追加してください。

- 設定が終わったら、`php artisan config:cache` を実行します（[書きかえを反映する](/ja/config?id=書きかえを反映する)）。


### 注意事項
- サーバーによっては、ファイルを保存できないことがあります。  
特にレンタルサーバーでは、**提供会社の設定で、FTPなどが制限されていることがあります**。あらかじめご了承ください。




## (上級者・開発者向け)独自のドライバ追加
Exmentは、標準でFTPやAmazon S3などのドライバに対応しています。  
ここでは、標準では対応していない独自のドライバを使用する方法を説明します。  

### 前提
- ※Exmentでは、前述の「ファイルの種類(添付ファイル、バックアップ、プラグイン、テンプレート)」ごとに、ルートフォルダーを分ける必要があります。  

- 使用するファイルシステムにルートフォルダーを分ける機能がない場合は、アップロード先を変更する、またはファイルの種類ごとにアプリケーションを作成する、といった対応が必要になります。

### 利用条件
Exmentでは、[Laravelのファイルシステム](https://readouble.com/laravel/12.x/ja/filesystem.html)の機能を使用して、独自のドライバを管理します。  
そのため、Laravelのファイルシステムが用意されているサービスのみ、Exmentのファイル管理に対応します。(もしくは、ご自身でドライバを準備する必要があります。)

### 開発方法
ここでは例として、ファイルのアップロード先をDropboxにする方法を説明します（Exment v7.x・Flysystem 3 の書き方です）。  
※Dropbox側の設定については[参考：Dropboxのアプリとリフレッシュトークンの取得方法](?id=参考：dropboxのアプリとリフレッシュトークンの取得方法)をご覧ください。  

#### 必要なパッケージの取得
LaravelでDropboxを管理するために必要なパッケージを追加します。

```
composer require spatie/flysystem-dropbox:^3.1
```

#### ファイルの作成・追記
以下のファイルを追加・追記します。

- ##### アダプタ
"app/Exment/Driver"フォルダーを新規作成し、ファイル"ExmentAdapterDropbox.php"を作成します。

``` php
<?php

namespace App\Exment\Driver;

use Spatie\Dropbox\Client;
use Spatie\FlysystemDropbox\DropboxAdapter;
use Exceedone\Exment\Model\File;
use Exceedone\Exment\Storage\Adapter\ExmentAdapterInterface2;
use Exceedone\Exment\Storage\Adapter\AdapterTrait;

// (1) DropboxAdapter（League\Flysystem\FilesystemAdapter を実装したクラス）を継承
// (2) ExmentAdapterInterface2 を実装
class ExmentAdapterDropbox extends DropboxAdapter implements ExmentAdapterInterface2
{
    // (3) AdapterTrait を use する
    use AdapterTrait;

    /**
     * (4) ファイルの URL を取得。基本的には、下記の処理をそのまま使用してください
     */
    public function getUrl(string $path): string
    {
        return File::getUrl($path);
    }

    /**
     * (5) アダプタのインスタンス化の際に呼び出されるメソッド
     */
    public static function getAdapter($app, $config, $driverKey)
    {
        $mergeConfig = static::getConfig($config);

        // 短期のアクセストークンを、リフレッシュトークンから取得する
        $tokenProvider = new DropboxTokenProvider(
            array_get($mergeConfig, 'app_key'),
            array_get($mergeConfig, 'app_secret'),
            array_get($mergeConfig, 'refresh_token')
        );
        $client = new Client($tokenProvider);

        // ファイルの種類ごとに、アプリのフォルダの下のフォルダを分ける（例：exment/、backup/）
        return new self($client, array_get($mergeConfig, 'prefix', ''));
    }

    /**
     * (6) 設定値にマージするキーと値
     * @param string $mergeFrom 'exment', 'backup', 'plugin', 'template' のいずれか
     */
    public static function getMergeConfigKeys(string $mergeFrom, array $options = []): array
    {
        return [
            'prefix' => $mergeFrom,
        ];
    }

    /**
     * (7) マージ済みの設定値を取得
     */
    public static function getConfig($config): array
    {
        $mergeFrom = array_get($config, 'mergeFrom');
        // "dropbox" の部分のみ、作成したアダプタの名前に変更してください
        return static::mergeFileConfig('filesystems.disks.dropbox', "filesystems.disks.$mergeFrom", $mergeFrom);
    }
}
```

```
(1) アダプタは、League\Flysystem\FilesystemAdapter を実装したクラスを継承してください。
Dropboxでは、Spatie\FlysystemDropbox\DropboxAdapter がこのインターフェースを実装しているので、そちらを継承します。

(2) \Exceedone\Exment\Storage\Adapter\ExmentAdapterInterface2 を実装してください。

(3) AdapterTrait を use してください。

(4) 基本的には、記載の処理をそのまま使用してください。

(5) アダプタのインスタンス化の際に呼び出されるメソッドです。使用するファイルサービスのインスタンス化の方法に従って実装してください。

(6) 設定値にマージするキーと値のペアを、連想配列で返します。この例では、ファイルの種類（exment・backup・plugin・template）の名前を、アプリのフォルダの下のフォルダ名（prefix）にしています。

(7) マージ済みの設定値を返します。基本的に、"dropbox" の部分のみ作成したアダプタの名前に変更し、そのまま使用してください。

※Exmentでは、前述の「ファイルの種類(添付ファイル、バックアップ、プラグイン、テンプレート)」ごとに、ルートフォルダを分ける必要があります。
この例では、1 つの Dropbox アプリの中で、ファイルの種類ごとのフォルダ（exment/・backup/・plugin/・template/）に分けています。
```

- ##### アクセストークンの取得
Dropboxのアクセストークンは短期（約 4 時間）で切れるため、リフレッシュトークンから取得します。"app/Exment/Driver"フォルダーに、ファイル"DropboxTokenProvider.php"を作成します。

``` php
<?php

namespace App\Exment\Driver;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Spatie\Dropbox\TokenProvider;

/**
 * Dropbox の短期のアクセストークン（約 4 時間で切れる）を、リフレッシュトークンから取得し、
 * 切れる少し前までキャッシュする
 */
class DropboxTokenProvider implements TokenProvider
{
    public function __construct(
        protected string $appKey,
        protected string $appSecret,
        protected string $refreshToken
    ) {
    }

    public function getToken(): string
    {
        $cacheKey = 'exment_dropbox_token_' . sha1($this->appKey . $this->refreshToken);
        $token = Cache::get($cacheKey);
        if (is_string($token) && $token !== '') {
            return $token;
        }

        $response = Http::asForm()
            ->withBasicAuth($this->appKey, $this->appSecret)
            ->post('https://api.dropboxapi.com/oauth2/token', [
                'grant_type' => 'refresh_token',
                'refresh_token' => $this->refreshToken,
            ])
            ->throw()
            ->json();

        $token = (string) $response['access_token'];
        // 切れる 5 分前まで使う
        Cache::put($cacheKey, $token, max(60, intval($response['expires_in'] ?? 14400) - 300));
        return $token;
    }
}
```

- ##### フック
"app/Exment"フォルダーの"bootstrap.php"に、以下を追記します。 ファイルの 1 行目の `<?php` は、そのまま残します（新しく作るときは、1 行目に書きます）。

``` php
// \Exceedone\Exment\Enums\Driver::extendメソッド実行
// 第一引数：アダプタのキー名
// 第二引数：実装したAdapterのクラス名
\Exceedone\Exment\Enums\Driver::extend('dropbox', \App\Exment\Driver\ExmentAdapterDropbox::class);

```

- ##### 設定値
"config"フォルダーの"filesystems.php"の"disks"に、以下を追記します。

``` php
    'dropbox' => [
        'driver' => 'dropbox',
        'app_key' => env('DROPBOX_APP_KEY'),
        'app_secret' => env('DROPBOX_APP_SECRET'),
        'refresh_token' => env('DROPBOX_REFRESH_TOKEN'),
    ],
```

- ##### .envファイル
ルートフォルダーの".env"に、以下を追記します。  
※アプリキー・アプリシークレット・リフレッシュトークンの取得方法は、下記の「参考：Dropboxのアプリとリフレッシュトークンの取得方法」をご確認ください。

```
# 以下、必要なもののみ追記
EXMENT_DRIVER_EXMENT=dropbox
EXMENT_DRIVER_BACKUP=dropbox
EXMENT_DRIVER_TEMPLATE=dropbox
EXMENT_DRIVER_PLUGIN=dropbox

DROPBOX_APP_KEY=XXXXXX
DROPBOX_APP_SECRET=YYYYYY
DROPBOX_REFRESH_TOKEN=ZZZZZZ
```

- 設定が終わったら、`php artisan config:cache` を実行します（[書きかえを反映する](/ja/config?id=書きかえを反映する)）。

以上で実装は完了です。


## 参考：AWS S3の作成方法
Amazon Simple Storage Service (Amazon S3) の作成方法について、簡単に解説します。  
※事前にAWSアカウントを作成してログインを行う必要があります。

#### S3用のIAMを作成
- コンソール画面の右上から、自分のアカウントをクリックしてサブメニューを開きます。「セキュリティ認証情報」を選択してください。
![S3作成ガイド](img/quickstart/saveplace_s3_1.png)  

- 左側のサイドメニューから「ユーザー」を選択します。
![S3作成ガイド](img/quickstart/saveplace_s3_2.png)  

- 「ユーザーを追加」ボタンをクリックします。
![S3作成ガイド](img/quickstart/saveplace_s3_3.png)  

- 「ユーザー名」に任意の名前を入力します。
「AWS認証情報タイプを選択」で「アクセスキー-プログラムによるアクセス」をチェックして「次のステップ：アクセス権限」ボタンをクリックしてください。
![S3作成ガイド](img/quickstart/saveplace_s3_4.png)  

- 「アクセス許可の設定」で「既存のポリシーを直接アタッチ」をクリックします。
![S3作成ガイド](img/quickstart/saveplace_s3_5.png)  

- 「ポリシーのフィルタ」に"S3"と入力して、検索を行います。表示された一覧の中から「AmazonS3FullAccess」にチェックを入れて、「次のステップ：タグ」ボタンをクリックしてください。
![S3作成ガイド](img/quickstart/saveplace_s3_6.png)  

- 「次のステップ：確認」ボタンをクリックします。
![S3作成ガイド](img/quickstart/saveplace_s3_7.png)  

- 確認画面が表示されるので、選択内容を確認してから「ユーザーの作成」ボタンをクリックします。
![S3作成ガイド](img/quickstart/saveplace_s3_8.png)  

- ユーザーの作成に成功すると、「アクセスキーID」と「シークレットアクセスキー」が表示されます。
あとで使用するので、必ずメモしておいてください。
![S3作成ガイド](img/quickstart/saveplace_s3_9-b.png)  

#### バケットの作成

- ユーザーの作成後、バケットを作成します。  
コンソール画面左上のサービスをクリックして、「ストレージ」→「S3」を選択してください。
![S3作成ガイド](img/quickstart/saveplace_s3_10.png)  

- 「バケットを作成」ボタンをクリックします。
![S3作成ガイド](img/quickstart/saveplace_s3_11.png)  

- 「バケット名」に任意の名前を入力します。「AWSリージョン」は「アジアパシフィック（東京）」を選択します。  
※その他のオプションは必要に応じて設定してください。
![S3作成ガイド](img/quickstart/saveplace_s3_12.png)  

- 「バケットを作成」ボタンをクリックします。
![S3作成ガイド](img/quickstart/saveplace_s3_13.png)  

- 作成したバケットが一覧に追加されていることを確認します。
![S3作成ガイド](img/quickstart/saveplace_s3_14.png)  



## 参考：Dropboxのアプリとリフレッシュトークンの取得方法
- Dropboxの[App Console](https://www.dropbox.com/developers/apps)にアクセスします。

- 「Create App」をクリックします。
![Dropbox作成ガイド](img/quickstart/saveplace_dropbox_1.png)  

- 「2. Choose the type of access you need」を「App folder」にして、「3. Name your app」に任意の名称を入力して、「Create app」をクリックします。
![Dropbox作成ガイド](img/quickstart/saveplace_dropbox_2.png)  

- アプリが新規作成されます。続いて権限を変更するため、Permissionsタブをクリックします。
![Dropbox作成ガイド](img/quickstart/saveplace_dropbox_5.png)  

- 以下の項目にチェックを入れます。設定が完了したら、Submitをクリックしてください。
    - files.metadata.write
    - files.content.write
    - files.content.read
![Dropbox作成ガイド](img/quickstart/saveplace_dropbox_6.png)  

- Settingsタブの「App key」と「App secret」を控えます。それぞれ `DROPBOX_APP_KEY`・`DROPBOX_APP_SECRET` に設定します。  
※Settingsタブの「Generated access token」で作成できるアクセストークンは、短期間で切れるため使用しません。

- ブラウザーで次の URL を開き（`APP_KEY` は控えたアプリキー）、「許可」をクリックします。表示されたアクセスコードを控えます。

```
https://www.dropbox.com/oauth2/authorize?client_id=APP_KEY&response_type=code&token_access_type=offline
```

- 控えたアクセスコードから、リフレッシュトークンを取得します。結果の `refresh_token` の値を、`DROPBOX_REFRESH_TOKEN` に設定します（アクセスコードは 1 回だけ使えます）。

```
curl https://api.dropboxapi.com/oauth2/token \
  -d code=アクセスコード \
  -d grant_type=authorization_code \
  -u APP_KEY:APP_SECRET
```


[←追加設定一覧へ戻る](/ja/quickstart_more)