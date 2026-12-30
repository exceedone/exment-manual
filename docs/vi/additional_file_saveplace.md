# (Dành cho người dùng nâng cao) Thay đổi nơi lưu tệp
Đây là thiết lập để lưu các tệp như tệp đính kèm và bản sao lưu ở nơi khác ngoài web server (FTP, Amazon S3, v.v.).  
Với thiết lập chuẩn, tệp đính kèm được lưu trên web server. Bạn thay đổi nơi lưu trong các trường hợp như sau.

- Lưu tệp sao lưu vào FTP
- Lưu tệp vào AWS S3 để dự phòng (redundancy)

Việc thiết lập được thực hiện theo thứ tự sau.

1. Quyết định "loại tệp" muốn đổi nơi lưu và "nơi tải lên (driver)" muốn dùng.
2. Ở "Thiết lập chung", chỉ định driver cho từng loại tệp.
3. Ở "Thiết lập theo từng driver", thiết lập thông tin của nơi kết nối.

## Các loại tệp
Hiện nay Exment có các loại tệp sau. Nơi lưu được quyết định theo từng loại.  
※Tên khóa được dùng trong các thiết lập phía sau.

| Loại tệp | Nội dung | Tên khóa |
| ---- | ---- | ---- |
| **Tệp đính kèm** | Tệp đính kèm của dữ liệu, được lưu từ màn hình | exment |
| **Sao lưu** | Tệp sao lưu dữ liệu Exment, được chạy từ màn hình sao lưu | backup |
| **Plugin** | Tệp plugin đã tải lên làm chức năng mở rộng của Exment | plugin |
| **Mẫu** | Tệp thiết lập của bảng tùy chỉnh, cột tùy chỉnh, v.v. của Exment | template |


## Các loại nơi tải lên (driver)
Hiện nay Exment hỗ trợ các nơi tải lên (driver) sau.  
※Tên khóa được dùng trong các thiết lập phía sau.

| Nơi tải lên (driver) | Nơi lưu | Tên khóa |
| ---- | ---- | ---- |
| **Local (mặc định)** | Web server | local |
| **FTP** | FTP | ftp |
| **SFTP** | SFTP | sftp |
| **Amazon S3** | Amazon S3 | s3 |
| **Azure Blob** | Azure Blob | azure |

> Từ v3.6.2, Exment hỗ trợ driver riêng. Chi tiết vui lòng xem "Thêm driver riêng" ở cuối trang này.

## Cách thiết lập

### Thiết lập chung
<span class="red bold">Với trang web đã có tệp, việc đổi nơi lưu không tự động chuyển các tệp cũ.</span> Nếu chỉ đổi thiết lập, sẽ không mở được các tệp đính kèm trước đây. Trước tiên hãy tạo [bản sao lưu](/vi/backup), rồi sao chép các tệp sang nơi lưu mới, giữ nguyên cấu trúc thư mục. Sau khi đổi, hãy kiểm tra các tệp đính kèm cũ có mở được không, và không xóa tệp gốc cho đến khi kiểm tra xong.

- Mở ".env" và chỉ định driver cho từng loại tệp muốn thay đổi.  
Trong .env, hãy ghi trước các thiết lập kết nối ở phần thiết lập từng driver bên dưới, rồi chỉ định driver cho từng loại tệp sau cùng (vì ở trang không dùng bộ nhớ đệm cấu hình, nơi lưu sẽ đổi ngay khi lưu tệp).

~~~
EXMENT_DRIVER_EXMENT=(tên khóa của driver muốn dùng cho tệp đính kèm)
EXMENT_DRIVER_BACKUP=(tên khóa của driver muốn dùng cho sao lưu)
EXMENT_DRIVER_TEMPLATE=(tên khóa của driver muốn dùng cho mẫu)
EXMENT_DRIVER_PLUGIN=(tên khóa của driver muốn dùng cho plugin)

# Ví dụ 1: chỉ muốn đổi nơi sao lưu sang FTP
EXMENT_DRIVER_BACKUP=ftp

# Ví dụ 2: muốn đổi tất cả nơi tải lên sang Amazon S3
EXMENT_DRIVER_EXMENT=s3
EXMENT_DRIVER_BACKUP=s3
EXMENT_DRIVER_TEMPLATE=s3
EXMENT_DRIVER_PLUGIN=s3
~~~

### Khi phiên bản cài đặt lần đầu thấp hơn v3.0.8
Nếu phiên bản Exment bạn cài đặt lần đầu thấp hơn v3.0.8, cần sửa như sau.  
(Nếu không biết phiên bản cài đặt lần đầu, hãy kiểm tra cho chắc)

- Mở "config/exment.php" trong thư mục gốc của dự án.

- Tìm đoạn như sau.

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

- Sửa đoạn này thành như sau.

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
        'exment' => env('EXMENT_DRIVER_EXMENT', 'local'), //sửa
        'backup' => env('EXMENT_DRIVER_BACKUP', 'local'), //thêm
        'plugin' => env('EXMENT_DRIVER_PLUGIN', 'local'), //thêm
        'template' => env('EXMENT_DRIVER_TEMPLATE', 'local'), //thêm
    ],
~~~

### (1 Khuyến nghị) Thiết lập theo từng driver - thiết lập config và .env
Đây là cách viết tối thiểu vào config, còn giá trị thiết lập thì viết vào .env.  
Giá trị thiết lập dùng lại được giữa các loại tệp, nên thiết lập tương đối đơn giản.

#### FTP

- Chạy lệnh sau.

~~~
composer require league/flysystem-ftp ~3.0
~~~

- Mở "config/filesystems.php" và kiểm tra giá trị thiết lập của "disks.ftp".  
Nếu chưa có, hãy thêm thiết lập sau.

~~~php
    'disks' => [
        // Thêm từ đây
        'ftp' => [
            'driver'   => 'ftp',
            'host'     => env('FTP_HOST'),
            'username' => env('FTP_USERNAME'),
            'password' => env('FTP_PASSWORD'),
    
            // Tùy chọn của thiết lập FTP
            'port'     => (int) env('FTP_PORT', 21),
            'ssl'      => (bool) env('FTP_SSL', false),
            'timeout'  => (int) env('FTP_TIMEOUT', 30),
        ],
    ],
~~~

※Nếu bạn đã thiết lập theo ví dụ trước đây của trang này và màn hình nhập không mở được (hiện "must be of type int, string given"), hãy sửa 'port' và 'timeout' trong "config/filesystems.php" thành (int) env(...) như ví dụ ở trên.

- Mở ".env" và thêm nội dung sau.  

~~~
FTP_HOST=(tên máy chủ FTP)
FTP_USERNAME=(tên người dùng FTP)
FTP_PASSWORD=(mật khẩu FTP)
~~~

- Thêm các thiết lập sau cho từng loại tệp muốn dùng FTP.

~~~
FTP_ROOT_EXMENT=(đường dẫn gốc của FTP dùng cho tệp đính kèm)
FTP_ROOT_BACKUP=(đường dẫn gốc của FTP dùng cho sao lưu)
FTP_ROOT_TEMPLATE=(đường dẫn gốc của FTP dùng cho mẫu)
FTP_ROOT_PLUGIN=(đường dẫn gốc của FTP dùng cho plugin)

# Ví dụ 1: chỉ định đường dẫn gốc của FTP cho sao lưu
FTP_ROOT_BACKUP=/var/foo/exment/ftp/backup

# Ví dụ 2: chỉ định tất cả đường dẫn gốc của FTP
FTP_ROOT_EXMENT=/var/foo/exment/ftp/admin
FTP_ROOT_BACKUP=/var/foo/exment/ftp/backup
FTP_ROOT_TEMPLATE=/var/foo/exment/ftp/template
FTP_ROOT_PLUGIN=/var/foo/exment/ftp/plugin
~~~

- Khi thiết lập xong, chạy `php artisan config:cache` ([Áp dụng thay đổi](/vi/config?id=Áp-dụng-thay-đổi)).



#### SFTP

- Chạy lệnh sau.

~~~
composer require league/flysystem-sftp-v3 ~3.0
~~~

- Mở "config/filesystems.php" và kiểm tra giá trị thiết lập của "disks.sftp".  
Nếu chưa có, hãy thêm thiết lập sau.

~~~php
    'disks' => [

        // Thêm từ đây
        'sftp' => [
            'driver'   => 'sftp',
            'host'     => env('SFTP_HOST'),
            'username' => env('SFTP_USERNAME'),
            'password' => env('SFTP_PASSWORD'),

            // Thiết lập xác thực dựa trên SSH key (chỉ ghi khi cần)
            // 'privateKey' => env('SFTP_PRIVATE_KEY'),
            // 'password' => env('SFTP_PASSWORD'),

            // Tùy chọn của thiết lập FTP
            'port' => (int) env('SFTP_PORT', 22),
            'timeout' => (int) env('SFTP_TIMEOUT', 30),
        ],
    ],
~~~

※Nếu bạn đã thiết lập theo ví dụ trước đây của trang này và màn hình nhập không mở được (hiện "must be of type int, string given"), hãy sửa 'port' và 'timeout' trong "config/filesystems.php" thành (int) env(...) như ví dụ ở trên.

- Mở ".env" và thêm nội dung sau.  

~~~
SFTP_HOST=(tên máy chủ SFTP)
SFTP_USERNAME=(tên người dùng SFTP)
SFTP_PASSWORD=(mật khẩu SFTP)
~~~

- Thêm các thiết lập sau cho từng loại tệp muốn dùng SFTP.

~~~
SFTP_ROOT_EXMENT=(đường dẫn gốc của SFTP dùng cho tệp đính kèm)
SFTP_ROOT_BACKUP=(đường dẫn gốc của SFTP dùng cho sao lưu)
SFTP_ROOT_TEMPLATE=(đường dẫn gốc của SFTP dùng cho mẫu)
SFTP_ROOT_PLUGIN=(đường dẫn gốc của SFTP dùng cho plugin)

# Ví dụ 1: chỉ định đường dẫn gốc của SFTP cho sao lưu
SFTP_ROOT_BACKUP=/var/foo/exment/sftp/backup

# Ví dụ 2: chỉ định tất cả đường dẫn gốc của SFTP
SFTP_ROOT_EXMENT=/var/foo/exment/sftp/admin
SFTP_ROOT_BACKUP=/var/foo/exment/sftp/backup
SFTP_ROOT_TEMPLATE=/var/foo/exment/sftp/template
SFTP_ROOT_PLUGIN=/var/foo/exment/sftp/plugin
~~~

- Khi thiết lập xong, chạy `php artisan config:cache` ([Áp dụng thay đổi](/vi/config?id=Áp-dụng-thay-đổi)).


#### Amazon S3
- Trước tiên, hãy [tạo bucket AWS S3 và tạo IAM](?id=tạo-iam-cho-s3).  
※Khi dùng cho nhiều loại tệp, hãy tạo bucket riêng cho từng loại tệp

- Chạy lệnh sau.

~~~
composer require league/flysystem-aws-s3-v3 ~3.0
~~~

- Mở "config/filesystems.php" và kiểm tra giá trị thiết lập của "disks.s3".  
Nếu chưa có, hãy thêm thiết lập sau.

~~~php
    'disks' => [

        // Thêm từ đây
        's3' => [
            'driver' => 's3',
            'key' => env('AWS_ACCESS_KEY_ID'),
            'secret' => env('AWS_SECRET_ACCESS_KEY'),
            'region' => env('AWS_DEFAULT_REGION'),

            // Phần dưới chỉ ghi khi đổi endpoint, ví dụ do dùng PrivateLink
            'endpoint' => env('AWS_ENDPOINT'),
        ],
    ],
~~~

- Thêm nội dung sau vào ".env".  

~~~
AWS_ACCESS_KEY_ID=(access key của AWS S3)
AWS_SECRET_ACCESS_KEY=(secret access key của AWS S3)
AWS_DEFAULT_REGION=(region của AWS S3)
#Phần dưới chỉ ghi khi đổi endpoint, ví dụ do dùng PrivateLink
AWS_ENDPOINT=(endpoint của AWS S3)
~~~

> **Khi kết nối bằng IAM role mà không dùng access key**
> Chỉ khi đã thiết lập cả "AWS_ACCESS_KEY_ID" và "AWS_SECRET_ACCESS_KEY" thì Exment mới kết nối bằng access key đó.
> Nếu một trong hai chưa được thiết lập, thông tin xác thực được lấy theo cách mặc định của AWS SDK (biến môi trường, tệp thông tin xác thực dùng chung, IAM role của ECS task hoặc EC2 instance, v.v.).
> Khi đã gán IAM role cho EC2 hoặc ECS, bạn có thể kết nối đến S3 mà không lưu access key bằng cách không ghi 2 giá trị này. Vẫn cần "AWS_DEFAULT_REGION" và thiết lập bucket.

- Thêm các thiết lập sau cho từng loại tệp muốn dùng Amazon S3.

~~~
AWS_BUCKET_EXMENT=(bucket AWS S3 dùng cho tệp đính kèm)
AWS_BUCKET_BACKUP=(bucket AWS S3 dùng cho sao lưu)
AWS_BUCKET_TEMPLATE=(bucket AWS S3 dùng cho mẫu)
AWS_BUCKET_PLUGIN=(bucket AWS S3 dùng cho plugin)

# Ví dụ 1: chỉ định bucket AWS S3 cho sao lưu
AWS_BUCKET_BACKUP=exment-backup

# Ví dụ 2: chỉ định tất cả bucket AWS S3
AWS_BUCKET_EXMENT=exment-default
AWS_BUCKET_BACKUP=exment-backup
AWS_BUCKET_TEMPLATE=exment-template
AWS_BUCKET_PLUGIN=exment-plugin
~~~

- Khi thiết lập xong, chạy `php artisan config:cache` ([Áp dụng thay đổi](/vi/config?id=Áp-dụng-thay-đổi)).

- Khi nơi lưu tệp đính kèm là Amazon S3, lúc tải tệp đính kèm, người dùng được chuyển hướng đến URL tạm thời (URL có chữ ký) của Amazon S3. Trình duyệt tải tệp trực tiếp từ Amazon S3 mà không qua Exment.  
Vì vậy, trình duyệt của người dùng cần kết nối được đến Amazon S3 (endpoint của Amazon S3).  
※Thời hạn hiệu lực (phút) của URL tạm thời thay đổi được bằng "EXMENT_FILE_DOWNLOAD_TEMPORARY_URL_MINUTES" trong ".env" (giá trị mặc định là 15). Chi tiết vui lòng xem [tại đây](/vi/config?id=thời-hạn-của-url-tạm-thời-khi-tải-tệp).


#### Azure Blob
- Tạo Blob của Azure.  
※Khi dùng cho nhiều loại tệp, hãy tạo container riêng cho từng loại tệp

- Chạy lệnh sau.

~~~
composer require league/flysystem-azure-blob-storage ~3.0
~~~

- Mở "config/filesystems.php" và kiểm tra giá trị thiết lập của "disks.azure".  
Nếu chưa có, hãy thêm thiết lập sau.

~~~php
    'disks' => [
        // Thêm từ đây
        'azure' => [
            'driver' => 'azure',
            'account' => env('AZURE_STORAGE_ACCOUNT'),
            'key' => env('AZURE_STORAGE_KEY'),
        ],
    ],
~~~

- Thêm nội dung sau vào ".env".  

~~~
AZURE_STORAGE_ACCOUNT=(tài khoản Azure Blob)
AZURE_STORAGE_KEY=(access key của Azure Blob)
~~~

- Thêm các thiết lập sau cho từng loại tệp muốn dùng Azure Blob.

~~~
AZURE_STORAGE_CONTAINER_EXMENT=(container Azure Blob dùng cho tệp đính kèm)
AZURE_STORAGE_CONTAINER_BACKUP=(container Azure Blob dùng cho sao lưu)
AZURE_STORAGE_CONTAINER_TEMPLATE=(container Azure Blob dùng cho mẫu)
AZURE_STORAGE_CONTAINER_PLUGIN=(container Azure Blob dùng cho plugin)

# Ví dụ 1: chỉ định container Azure Blob cho sao lưu
AZURE_STORAGE_CONTAINER_BACKUP=exment-backup

# Ví dụ 2: chỉ định tất cả container Azure Blob
AZURE_STORAGE_CONTAINER_EXMENT=exment-default
AZURE_STORAGE_CONTAINER_BACKUP=exment-backup
AZURE_STORAGE_CONTAINER_TEMPLATE=exment-template
AZURE_STORAGE_CONTAINER_PLUGIN=exment-plugin
~~~

- Khi thiết lập xong, chạy `php artisan config:cache` ([Áp dụng thay đổi](/vi/config?id=Áp-dụng-thay-đổi)).


### (2 Không khuyến nghị) Thiết lập theo từng driver - chỉ định riêng trong config
Đây là cách thiết lập chi tiết thông tin của từng driver trong config cho từng loại tệp.

#### Ví dụ: FTP
- Mở "config/filesystems.php" và thêm các giá trị sau.  

~~~php
    'disks' => [
        // Khi loại tệp là sao lưu, thêm từ đây
        'backup' => [ // Nhập tên khóa của loại tệp
            'driver'   => 'ftp',
            'host'     => env('FTP_HOST'),
            'username' => env('FTP_USERNAME'),
            'password' => env('FTP_PASSWORD'),
            'root' => env('FTP_ROOT'),
    
            // Tùy chọn của thiết lập FTP
            'port'     => (int) env('FTP_PORT', 21),
            'ssl'      => (bool) env('FTP_SSL', false),
            'timeout'  => (int) env('FTP_TIMEOUT', 30),
        ],

        // Khi đổi driver của loại tệp khác, ghi thiết lập tương tự ở đây
    ],
~~~

- Mở ".env" và thêm các giá trị thiết lập được ghi trong hàm "env" ở trên.

- Khi đổi driver của loại tệp khác, hãy thêm thiết lập vào tệp ".env".

- Khi thiết lập xong, chạy `php artisan config:cache` ([Áp dụng thay đổi](/vi/config?id=Áp-dụng-thay-đổi)).


### Lưu ý
- Tùy máy chủ mà có thể không lưu được tệp.  
Đặc biệt với máy chủ thuê, **FTP, v.v. có thể bị giới hạn bởi thiết lập của nhà cung cấp**. Mong bạn thông cảm.




## (Dành cho người dùng nâng cao và nhà phát triển) Thêm driver riêng
Exment mặc định hỗ trợ các driver như FTP và Amazon S3.  
Phần này giải thích cách dùng driver riêng, không được hỗ trợ mặc định.  

### Tiền đề
- ※Với Exment, cần tách thư mục gốc cho từng "loại tệp (tệp đính kèm, sao lưu, plugin, mẫu)" đã nêu ở trên.  

- Nếu hệ thống tệp bạn dùng không có chức năng tách thư mục gốc, cần xử lý như đổi nơi tải lên, hoặc tạo ứng dụng riêng cho từng loại tệp.

### Điều kiện sử dụng
Exment dùng chức năng [hệ thống tệp của Laravel](https://readouble.com/laravel/12.x/ja/filesystem.html) để quản lý driver riêng.  
Vì vậy, chỉ những dịch vụ có sẵn hệ thống tệp của Laravel mới dùng được cho việc quản lý tệp của Exment. (Hoặc bạn cần tự chuẩn bị driver.)

### Cách phát triển
Ở đây, lấy ví dụ cách đặt nơi tải tệp lên là Dropbox (cách viết cho Exment v7.x và Flysystem 3).  
※Về thiết lập phía Dropbox, vui lòng xem [Tham khảo: app Dropbox và refresh token](?id=tham-khảo-app-dropbox-và-refresh-token).  

#### Lấy các package cần thiết
Thêm package cần để quản lý Dropbox bằng Laravel.

```
composer require spatie/flysystem-dropbox:^3.1
```

#### Tạo và thêm vào tệp
Thêm mới hoặc thêm nội dung vào các tệp sau.

- ##### Adapter
Tạo mới thư mục "app/Exment/Driver" và tạo tệp "ExmentAdapterDropbox.php".

``` php
<?php

namespace App\Exment\Driver;

use Spatie\Dropbox\Client;
use Spatie\FlysystemDropbox\DropboxAdapter;
use Exceedone\Exment\Model\File;
use Exceedone\Exment\Storage\Adapter\ExmentAdapterInterface2;
use Exceedone\Exment\Storage\Adapter\AdapterTrait;

// (1) Kế thừa DropboxAdapter (class triển khai League\Flysystem\FilesystemAdapter)
// (2) Triển khai ExmentAdapterInterface2
class ExmentAdapterDropbox extends DropboxAdapter implements ExmentAdapterInterface2
{
    // (3) use AdapterTrait
    use AdapterTrait;

    /**
     * (4) Lấy URL của tệp. Về cơ bản, hãy dùng nguyên xử lý dưới đây
     */
    public function getUrl(string $path): string
    {
        return File::getUrl($path);
    }

    /**
     * (5) Phương thức được gọi khi tạo instance của adapter
     */
    public static function getAdapter($app, $config, $driverKey)
    {
        $mergeConfig = static::getConfig($config);

        // Lấy access token ngắn hạn từ refresh token
        $tokenProvider = new DropboxTokenProvider(
            array_get($mergeConfig, 'app_key'),
            array_get($mergeConfig, 'app_secret'),
            array_get($mergeConfig, 'refresh_token')
        );
        $client = new Client($tokenProvider);

        // Tách thư mục con dưới thư mục của app cho từng loại tệp (ví dụ: exment/, backup/)
        return new self($client, array_get($mergeConfig, 'prefix', ''));
    }

    /**
     * (6) Khóa và giá trị cần merge vào giá trị thiết lập
     * @param string $mergeFrom một trong 'exment', 'backup', 'plugin', 'template'
     */
    public static function getMergeConfigKeys(string $mergeFrom, array $options = []): array
    {
        return [
            'prefix' => $mergeFrom,
        ];
    }

    /**
     * (7) Lấy giá trị thiết lập đã merge
     */
    public static function getConfig($config): array
    {
        $mergeFrom = array_get($config, 'mergeFrom');
        // Chỉ đổi phần "dropbox" thành tên adapter bạn đã tạo
        return static::mergeFileConfig('filesystems.disks.dropbox', "filesystems.disks.$mergeFrom", $mergeFrom);
    }
}
```

```
(1) Adapter hãy kế thừa một class triển khai League\Flysystem\FilesystemAdapter.
Với Dropbox, Spatie\FlysystemDropbox\DropboxAdapter đã triển khai interface này, nên hãy kế thừa class đó.

(2) Hãy triển khai \Exceedone\Exment\Storage\Adapter\ExmentAdapterInterface2.

(3) Hãy use AdapterTrait.

(4) Về cơ bản, hãy dùng nguyên xử lý đã ghi.

(5) Phương thức được gọi khi tạo instance của adapter. Hãy triển khai theo cách tạo instance của dịch vụ tệp mà bạn sử dụng.

(6) Trả về các cặp khóa và giá trị cần merge vào giá trị thiết lập, dưới dạng mảng kết hợp. Trong ví dụ này, tên loại tệp (exment, backup, plugin, template) được dùng làm tên thư mục con dưới thư mục của app (prefix).

(7) Trả về giá trị thiết lập đã merge. Về cơ bản, hãy chỉ đổi phần "dropbox" thành tên adapter bạn đã tạo rồi dùng nguyên.

※Với Exment, cần tách thư mục gốc cho từng "loại tệp (tệp đính kèm, sao lưu, plugin, mẫu)" đã nêu ở trên.
Trong ví dụ này, dùng một app Dropbox và tách thành thư mục cho từng loại tệp (exment/, backup/, plugin/, template/).
```

- ##### Lấy access token
Access token của Dropbox là ngắn hạn (hết hạn sau khoảng 4 giờ), nên sẽ lấy từ refresh token. Tạo tệp "DropboxTokenProvider.php" trong thư mục "app/Exment/Driver".

``` php
<?php

namespace App\Exment\Driver;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Spatie\Dropbox\TokenProvider;

/**
 * Lấy access token ngắn hạn của Dropbox (hết hạn sau khoảng 4 giờ) từ refresh token,
 * và lưu cache đến trước khi hết hạn một chút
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
        // Dùng đến 5 phút trước khi hết hạn
        Cache::put($cacheKey, $token, max(60, intval($response['expires_in'] ?? 14400) - 300));
        return $token;
    }
}
```

- ##### Hook
Thêm nội dung sau vào "bootstrap.php" trong thư mục "app/Exment".

``` php
<?php
// Chạy phương thức \Exceedone\Exment\Enums\Driver::extend
// Tham số thứ nhất: tên khóa của adapter
// Tham số thứ hai: tên class của Adapter đã triển khai
\Exceedone\Exment\Enums\Driver::extend('dropbox', \App\Exment\Driver\ExmentAdapterDropbox::class);

```

- ##### Giá trị thiết lập
Thêm nội dung sau vào "disks" trong "filesystems.php" của thư mục "config".

``` php
    'dropbox' => [
        'driver' => 'dropbox',
        'app_key' => env('DROPBOX_APP_KEY'),
        'app_secret' => env('DROPBOX_APP_SECRET'),
        'refresh_token' => env('DROPBOX_REFRESH_TOKEN'),
    ],
```

- ##### Tệp .env
Thêm nội dung sau vào ".env" ở thư mục gốc.  
※Cách lấy app key, app secret và refresh token, vui lòng xem "Tham khảo: app Dropbox và refresh token" bên dưới.

```
# Phần dưới, chỉ thêm những dòng cần thiết
EXMENT_DRIVER_EXMENT=dropbox
EXMENT_DRIVER_BACKUP=dropbox
EXMENT_DRIVER_TEMPLATE=dropbox
EXMENT_DRIVER_PLUGIN=dropbox

DROPBOX_APP_KEY=XXXXXX
DROPBOX_APP_SECRET=YYYYYY
DROPBOX_REFRESH_TOKEN=ZZZZZZ
```

- Khi thiết lập xong, chạy `php artisan config:cache` ([Áp dụng thay đổi](/vi/config?id=Áp-dụng-thay-đổi)).

Như vậy là đã triển khai xong.


## Tham khảo: cách tạo AWS S3
Phần này giải thích ngắn gọn cách tạo Amazon Simple Storage Service (Amazon S3).  
※Cần tạo tài khoản AWS và đăng nhập trước.

#### Tạo IAM cho S3
- Ở góc trên bên phải của màn hình console, bấm vào tài khoản của bạn để mở menu con. Hãy chọn "セキュリティ認証情報" (Security credentials).
![Hướng dẫn tạo S3](../ja/img/quickstart/saveplace_s3_1.png)  

- Chọn "ユーザー" (Users) ở menu bên trái.
![Hướng dẫn tạo S3](../ja/img/quickstart/saveplace_s3_2.png)  

- Bấm nút "ユーザーを追加" (Add users).
![Hướng dẫn tạo S3](../ja/img/quickstart/saveplace_s3_3.png)  

- Nhập tên tùy ý vào "ユーザー名" (User name).
Ở "AWS認証情報タイプを選択" (Select AWS credential type), đánh dấu "アクセスキー-プログラムによるアクセス" (Access key - Programmatic access) rồi bấm nút "次のステップ：アクセス権限" (Next: Permissions).
![Hướng dẫn tạo S3](../ja/img/quickstart/saveplace_s3_4.png)  

- Ở "アクセス許可の設定" (Set permissions), bấm "既存のポリシーを直接アタッチ" (Attach existing policies directly).
![Hướng dẫn tạo S3](../ja/img/quickstart/saveplace_s3_5.png)  

- Nhập "S3" vào "ポリシーのフィルタ" (Filter policies) rồi tìm kiếm. Trong danh sách hiển thị, đánh dấu "AmazonS3FullAccess" rồi bấm nút "次のステップ：タグ" (Next: Tags).
![Hướng dẫn tạo S3](../ja/img/quickstart/saveplace_s3_6.png)  

- Bấm nút "次のステップ：確認" (Next: Review).
![Hướng dẫn tạo S3](../ja/img/quickstart/saveplace_s3_7.png)  

- Màn hình xác nhận được hiển thị. Kiểm tra nội dung đã chọn rồi bấm nút "ユーザーの作成" (Create user).
![Hướng dẫn tạo S3](../ja/img/quickstart/saveplace_s3_8.png)  

- Khi tạo người dùng thành công, "アクセスキーID" (Access key ID) và "シークレットアクセスキー" (Secret access key) được hiển thị.
Hai giá trị này sẽ dùng về sau, nên nhất định hãy ghi lại.
![Hướng dẫn tạo S3](../ja/img/quickstart/saveplace_s3_9-b.png)  

#### Tạo bucket

- Sau khi tạo người dùng, hãy tạo bucket.  
Bấm vào dịch vụ ở góc trên bên trái của màn hình console, rồi chọn "ストレージ" (Storage) → "S3".
![Hướng dẫn tạo S3](../ja/img/quickstart/saveplace_s3_10.png)  

- Bấm nút "バケットを作成" (Create bucket).
![Hướng dẫn tạo S3](../ja/img/quickstart/saveplace_s3_11.png)  

- Nhập tên tùy ý vào "バケット名" (Bucket name). Ở "AWSリージョン" (AWS Region), chọn "アジアパシフィック（東京）" (Asia Pacific (Tokyo)).  
※Các tùy chọn khác hãy thiết lập khi cần.
![Hướng dẫn tạo S3](../ja/img/quickstart/saveplace_s3_12.png)  

- Bấm nút "バケットを作成" (Create bucket).
![Hướng dẫn tạo S3](../ja/img/quickstart/saveplace_s3_13.png)  

- Kiểm tra xem bucket đã tạo đã được thêm vào danh sách chưa.
![Hướng dẫn tạo S3](../ja/img/quickstart/saveplace_s3_14.png)  



## Tham khảo: app Dropbox và refresh token
- Truy cập [App Console](https://www.dropbox.com/developers/apps) của Dropbox.

- Bấm "Create App".
![Hướng dẫn tạo Dropbox](../ja/img/quickstart/saveplace_dropbox_1.png)  

- Đặt "2. Choose the type of access you need" là "App folder", nhập tên tùy ý vào "3. Name your app", rồi bấm "Create app".
![Hướng dẫn tạo Dropbox](../ja/img/quickstart/saveplace_dropbox_2.png)  

- App được tạo mới. Sau đó, thay đổi quyền Permissions. Bấm vào tab Permissions.
![Hướng dẫn tạo Dropbox](../ja/img/quickstart/saveplace_dropbox_5.png)  

- Đánh dấu thêm các mục sau. Khi thiết lập xong, hãy bấm Submit.
    - files.metadata.write
    - files.content.write
    - files.content.read
![Hướng dẫn tạo Dropbox](../ja/img/quickstart/saveplace_dropbox_6.png)  

- Ghi lại "App key" và "App secret" trong tab Settings. Đặt lần lượt vào `DROPBOX_APP_KEY` và `DROPBOX_APP_SECRET`.  
※Access token tạo bằng "Generated access token" trong tab Settings sẽ hết hạn sau thời gian ngắn, nên không dùng.

- Mở URL sau bằng trình duyệt (`APP_KEY` là app key đã ghi lại), rồi bấm "Allow" (Cho phép). Ghi lại mã truy cập (access code) được hiển thị.

```
https://www.dropbox.com/oauth2/authorize?client_id=APP_KEY&response_type=code&token_access_type=offline
```

- Lấy refresh token từ mã truy cập đã ghi lại. Đặt giá trị `refresh_token` trong kết quả vào `DROPBOX_REFRESH_TOKEN` (mã truy cập chỉ dùng được một lần).

```
curl https://api.dropboxapi.com/oauth2/token \
  -d code=ACCESS_CODE \
  -d grant_type=authorization_code \
  -u APP_KEY:APP_SECRET
```


[←Quay lại danh sách thiết lập bổ sung](/vi/quickstart_more)
