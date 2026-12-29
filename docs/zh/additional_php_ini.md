# 更改 PHP 设置值

这是更改 PHP 设置值的步骤。可以更改下面 5 项。

| 设置 | 更改后会怎样 |
| ---- | ---- |
| 更改文件上传大小上限 | 可以从页面上传的文件大小会改变 |
| 更改内存量 | Exment(PHP) 使用的内存量会改变 |
| 更改超时时间 | 耗时较长的处理不容易在中途停止 |
| 一次可以 POST 的上限数 | 项目很多的页面也可以保存 |
| 一次保存的文件数 | 文件很多的表单也能保存全部文件 |

更改方法请看下面的“[设置方法](/zh/additional_php_ini?id=设置方法)”。


<figure class="dg" data-dg="phpini_which" role="group" aria-label="根据遇到的问题选择要更改的设置">
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-upload"></i><div class="dg-t"><b>无法上传大文件</b><span class="dg-chips"><span>upload_max_filesize 和 post_max_size</span></span><small>单个文件的上限和整次发送的上限</small></div></div>
<div class="dg-node c-amber h"><i class="dg-i i-clock"></i><div class="dg-t"><b>导入或备份在中途停止</b><span class="dg-chips"><span>max_execution_time</span></span><small>处理被中断之前的时间</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-form"></i><div class="dg-t"><b>项目很多的页面不能正确保存</b><span class="dg-chips"><span>max_input_vars</span></span><small>一次可以发送的项目数</small></div></div>
<div class="dg-node c-amber h"><i class="dg-i i-file"></i><div class="dg-t"><b>添加很多文件时，<wbr>部分文件没有保存</b><span class="dg-chips"><span>max_file_uploads</span></span><small>一次保存的文件数。默认值是 20</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-amber h"><i class="dg-i i-server"></i><div class="dg-t"><b>想增加 PHP 使用的内存</b><span class="dg-chips"><span>memory_limit</span></span><small>设得过大时，可能影响服务器的运行</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">只更改与问题对应的设置。更改之后，重新启动服务器</figcaption>
</figure>

#### 更改文件上传大小上限
Exment 有从页面上传文件的功能。  
可以上传的文件大小，每台服务器都有上限。  
（最初的上限因安装的服务器而不同）  

#### 更改内存量
更改 Exment(PHP) 使用的内存量。  
内存量越大，处理越快，一次可以执行的内容也会改变。但是，太大时可能影响服务器的运行。

#### 更改超时时间
更改 PHP 的超时时间（到中止处理为止的时间）。  
把时间加长后，导入、导出、备份等耗时较长的功能可以更可靠地执行。  
※对耗时较长的功能，Exment 的代码里本来就加入了延长超时时间的处理。但是，在有些环境下这个处理不起作用。经常发生超时时，请进行这项设置。

#### 一次可以 POST 的上限数
决定一次可以 POST（可以从页面发送）的项目数的上限。  
在输入数据的页面中，项目数超过上限时，可能无法正常运行。  
※主要在下面的页面中，可能因上限不够而出错。  

- 在工作流使用设置中，表的数量、工作流的数量很多时
- 在自定义表单设置页面中，要登记的列的项目非常多时
- 在自定义数据输入页面中，项目非常多时

#### 一次保存的文件数
决定一次保存可以发送的文件数（`max_file_uploads`）。
PHP 的默认值是 20。一次保存发送的文件超过 20 个时，PHP 不接收第 21 个及以后的文件，这些文件不会被保存。
在有很多文件字段的表单，或有很多带文件的明细行（子表）的表单中一次添加很多文件时，请把这个值设得大一些（例如 100）。
※一次保存发送的文件，合计大小必须在“更改文件上传大小上限”的 `post_max_size` 以内。




## 设置方法
请用设置方法 1、2 中的任意一种进行设置。


<figure class="dg" data-dg="phpini_way" role="group" aria-label="设置方法的选择">
<div class="dg-row">
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-file"></i>设置方法 1：php.ini</div>
<div class="dg-node c-green main"><i class="dg-i i-server"></i><div class="dg-t"><b>修改 PHP 的设置文件</b><small>使用 PHP-FPM 等的服务器请用这种方法</small></div></div>
</div>
<div class="dg-group c-gray"><div class="dg-title"><i class="dg-i i-file"></i>设置方法 2：public/.htaccess</div>
<div class="dg-node c-gray"><i class="dg-i i-server"></i><div class="dg-t"><b>仅限 Apache 以模块方式运行 PHP 时</b><small>mod_php 的情况</small></div></div>
<div class="dg-node c-red"><i class="dg-i i-warn"></i><div class="dg-t"><b>在 PHP-FPM 等环境中使用时，<wbr>可能出现 500 错误</b><span class="dg-chips"><span>避免</span></span><small>删除添加的行即可恢复</small></div></div>
</div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue h main"><i class="dg-i i-update"></i><div class="dg-t"><b>重新启动服务器</b><small>两种方法都在最后进行</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">用其中一种方法设置</figcaption>
</figure>

### 设置方法1 修改 php.ini

1. 打开安装 PHP 的文件夹中的“php.ini”文件。※php.ini 文件的位置因环境而不同。

2. 修改 php.ini 文件中下面的值。※大多已经写有数值，请改写数值。

~~~
; 更改文件上传大小上限
;POST 数据允许的最大大小
post_max_size=20M
;1 个上传文件允许的最大大小
upload_max_filesize=20M


; 更改内存量
; 改为 512M 时
memory_limit=512M


; 更改超时时间
;改为 240 秒时
max_execution_time=240


; 更改一次保存的文件数
;改为 100 个时
max_file_uploads=100


; 更改一次可以 POST 的上限数
;改为 10000 件时
max_input_vars=10000
~~~

`memory_limit=-1`、`max_execution_time=0` 表示无限制，但一个处理就可能导致整个服务器停止，因此不建议使用。

3. 重新启动服务器。


### 设置方法2 修改 .htaccess 文件
此方法仅适用于 Apache 以模块（mod_php）方式运行 PHP 的情况。在使用 PHP-FPM 等运行的服务器上可能会出现 500 错误，请使用设置方法1。出现 500 错误时，删除添加的行即可恢复。

1. 打开安装 Exment 的文件夹中的“public/.htaccess”文件。

2. 添加下面的值。

~~~
### 更改文件上传大小上限
#POST 数据允许的最大大小
php_value post_max_size 20M
#1 个上传文件允许的最大大小
php_value upload_max_filesize 20M


### 更改内存量
# 改为 512M 时
php_value memory_limit 512M


### 更改超时时间
#改为 240 秒时
php_value max_execution_time 240


### 更改一次保存的文件数
#改为 100 个时
php_value max_file_uploads 100


### 更改一次可以 POST 的上限数
#改为 10000 件时
php_value max_input_vars 10000
~~~

3. 重新启动服务器。

## 生产环境推荐的设置

在生产服务器的 php.ini 中，请设置以下值（PHP 自带的生产用 php.ini，即 php.ini-production，默认就是这个值）。

~~~
zend.exception_ignore_args = On
~~~

这样，错误日志（堆栈跟踪）中不会写入传给函数的值（例如密码）。

[←返回追加设置一览](/zh/quickstart_more)
