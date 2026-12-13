# (For advanced users) Redundancy
A site can have two or more web servers, so that it can still be used when one of them stops (redundancy).  
This page gives the steps to run Exment in a redundant configuration. It is for infrastructure staff who can set up web servers and a load balancer themselves.

There are two things to do.

1. Prepare each web server and install the additional libraries
2. In the `.env` file, change where files, sessions and the cache are kept

## Introduction
On this page, the following configuration is built.

<svg class="flow" viewBox="0 0 760 300" role="img" aria-label="A redundant configuration">
<title>Browsers go through a load balancer to two web servers; both web servers use the same database, the same S3 and the same Redis</title>
<defs><marker id="rd1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="115" width="120" height="60" rx="8"/><text x="70" y="137">Browser</text><text class="sub" x="70" y="157">users</text>
<rect class="box" x="170" y="115" width="140" height="60" rx="8"/><text x="240" y="137">Load balancer</text><text class="sub" x="240" y="157">ALB and so on</text>
<rect class="box main" x="350" y="40" width="150" height="70" rx="8"/><text x="425" y="66">Web server 1</text><text class="sub" x="425" y="88">Exment</text>
<rect class="box main" x="350" y="180" width="150" height="70" rx="8"/><text x="425" y="206">Web server 2</text><text class="sub" x="425" y="228">Exment (same version, .env)</text>
<rect class="box" x="570" y="20" width="180" height="60" rx="8"/><text x="660" y="42">Database</text><text class="sub" x="660" y="62">MySQL, MariaDB and so on</text>
<rect class="box" x="570" y="115" width="180" height="60" rx="8"/><text x="660" y="137">Files (S3)</text><text class="sub" x="660" y="157">attachments, backups, plugins</text>
<rect class="box" x="570" y="210" width="180" height="60" rx="8"/><text x="660" y="232">Redis</text><text class="sub" x="660" y="252">sessions, cache</text>
<path class="line" marker-end="url(#rd1)" d="M130 145H168"/>
<path class="line" marker-end="url(#rd1)" d="M310 140C330 140 330 75 348 75"/>
<path class="line" marker-end="url(#rd1)" d="M310 150C330 150 330 215 348 215"/>
<path class="line" marker-end="url(#rd1)" d="M500 70C535 70 535 50 568 50"/>
<path class="line" marker-end="url(#rd1)" d="M500 80C535 80 535 140 568 140"/>
<path class="line" marker-end="url(#rd1)" d="M500 90C540 90 540 235 568 235"/>
<path class="line" marker-end="url(#rd1)" d="M500 205C535 205 535 55 568 55"/>
<path class="line" marker-end="url(#rd1)" d="M500 215C535 215 535 150 568 150"/>
<path class="line" marker-end="url(#rd1)" d="M500 225C535 225 535 240 568 240"/>
</svg>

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
- Run the installation screen (which writes the initial data to the database) on the first server only. On the others, copy the `.env` of the first one.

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
AWS_BUCKET=XXXXXX #AWS S3 bucket name

###Session management
SESSION_DRIVER=redis #Rewrite to redis
REDIS_HOST=127.0.0.1 #redis host name
REDIS_PASSWORD=XXXXXX #redis password
REDIS_PORT=6379 #redis port number
#REDIS_CLIENT=predis #when you use predis/predis

###Cache
CACHE_DRIVER=redis #Exment's config/cache.php reads CACHE_DRIVER (CACHE_STORE=redis only if you changed config/cache.php to the Laravel 11 and later style yourself)
~~~

- For the details of where files are kept, see [Change File Save Location](/additional_file_saveplace).
- After changing `.env`, if you use the config cache, make it again with `php artisan config:cache`.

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
