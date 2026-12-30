# (For advanced users) Redundancy
A site can have two or more web servers, so that it can still be used when one of them stops (redundancy).  
This page gives the steps to run Exment in a redundant configuration. It is for infrastructure staff who can set up web servers and a load balancer themselves.

There are two things to do.

1. Prepare each web server and install the additional libraries
2. In the `.env` file, change where files, sessions and the cache are kept

## Introduction
On this page, the following configuration is built.

<figure class="dg" data-dg="redundant" role="group" aria-label="A redundant configuration">
<div class="dg-row">
<div class="dg-node c-teal h"><i class="dg-i i-globe"></i><div class="dg-t"><b>Browser</b><small>users</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-gray h"><i class="dg-i i-share"></i><div class="dg-t"><b>Load balancer</b><small>ALB and so on</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>Web server 1</b><small>Exment</small></div></div>
<div class="dg-node c-blue main"><i class="dg-i i-server"></i><div class="dg-t"><b>Web server 2</b><small>Exment (same version, .env)</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green"><i class="dg-i i-data"></i><div class="dg-t"><b>Database</b><small>MySQL, MariaDB and so on</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-file"></i><div class="dg-t"><b>Files (S3)</b><small>attachments, backups, plugins</small></div></div>
<div class="dg-node c-green"><i class="dg-i i-clock"></i><div class="dg-t"><b>Redis</b><small>sessions, cache</small></div></div>
</div>
<figcaption>Browsers go through a load balancer to two web servers; both web servers use the same database, the same S3 and the same Redis</figcaption>
</figure>

### Things to consider when making redundancy
Unlike with one web server (a single configuration), you need to think about the following.

| What | Why | On this page |
| --- | --- | --- |
| **Put the uploaded files in a place other than the web server** | If a file uploaded from the screen is put on a web server, the other web server cannot open that file. The same goes for plugins and backups | Put them on AWS S3 |
| **Change the session management method** | By the Laravel default, sessions (the login state and so on) are managed with files on the web server. With redundancy, the session does not exist when the other web server is accessed, so the login state is lost | Put them on Redis |
| Where the cache is kept | If each web server has its own cache, an old setting can stay on the other server after a change | Put it on Redis |
| Scheduled jobs | If the cron runs on both web servers, notifications and backups can run twice | Run the cron (`schedule:run`) on one server only |

## How to build
### Web server construction
Prepare each web server.  
You can install by the [normal installation method](/quickstart), but do the following in addition.

- Put the same version of Exment and the same `.env` (above all the same `APP_KEY`) on every web server. With a different `APP_KEY`, the other servers cannot read the login state and the encrypted values.
- Run the installation screen (which writes the initial data to the database) on the first server only. On the others, copy the `.env` of the first one, and `oauth-private.key` and `oauth-public.key` in its `storage` (the keys of the API, if they exist).

#### Installing additional libraries
With composer, install the following libraries on the web server.

~~~
# S3
composer require league/flysystem-aws-s3-v3

# Redis
composer require predis/predis
~~~

Note: with the redis extension of PHP (phpredis), `predis/predis` is not needed. With `predis/predis`, add `REDIS_CLIENT=predis` to the `.env` below.

#### Modify .env file
Open the .env file and add or change the following setting values.

~~~
###File upload management
EXMENT_DRIVER_EXMENT=s3 #Where Exment uploads files. Set to s3
EXMENT_DRIVER_BACKUP=s3 #Where backups are kept
EXMENT_DRIVER_PLUGIN=s3 #Where plugins are kept
EXMENT_DRIVER_TEMPLATE=s3 #Where templates are kept
AWS_ACCESS_KEY_ID=XXXXXX #AWS S3 access key
AWS_SECRET_ACCESS_KEY=XXXXXX #AWS S3 secret key
AWS_DEFAULT_REGION=ap-northeast-1 #AWS S3 region
AWS_BUCKET_EXMENT=XXXXXX #Bucket name for attachments
AWS_BUCKET_BACKUP=XXXXXX #Bucket name for backups
AWS_BUCKET_PLUGIN=XXXXXX #Bucket name for plugins
AWS_BUCKET_TEMPLATE=XXXXXX #Bucket name for templates

###Session management
SESSION_DRIVER=redis #Rewrite to redis
REDIS_HOST=127.0.0.1 #redis host name
REDIS_PASSWORD=XXXXXX #redis password
REDIS_PORT=6379 #redis port number
#REDIS_CLIENT=predis #when you use predis/predis

###Cache
CACHE_STORE=redis #where the cache is saved. Only the name that config/cache.php of the site reads is used, so write both
CACHE_DRIVER=redis
~~~

- For the details of where files are kept, see [Change File Save Location](/additional_file_saveplace).
- After changing `.env`, run `php artisan config:cache` on every web server ([Apply the change](/config#apply-the-change)).

## Common problems
| Problem | Where to look |
| --- | --- |
| Users are logged out now and then | Are sessions on Redis (`SESSION_DRIVER=redis`)? Is `APP_KEY` the same on all web servers? |
| Attachments open sometimes and sometimes not | Is `EXMENT_DRIVER_EXMENT=s3` on every web server? |
| A plugin installed later does not work on one of the servers | Did you set `EXMENT_DRIVER_PLUGIN=s3`? |
| Notification emails arrive twice | Run the cron (`schedule:run`) on one server only |

## Next
- [Build on AWS - redundant](/install_aws)
- [Change File Save Location](/additional_file_saveplace)
- [Tuning](/tuning)
