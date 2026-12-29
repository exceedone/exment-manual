# 用 XAMPP 搭建环境（Windows）
这是用 XAMPP 在 Windows 电脑上搭建 Exment 运行环境的步骤。  
XAMPP 是可以一次装好 PHP、Apache、MySQL 的软件。从头搭建开发用的环境时，推荐使用。

## 注意事项
- **用 XAMPP 安装的环境请只用于开发、验证。建议不要用作正式环境。** 

## 安装步骤
按下面的顺序进行。

1. 安装 XAMPP，启动 Apache 和 MySQL
2. 让 mysql 命令可以使用（环境变量）
3. 创建数据库
4. 创建 Exment 用的 URL（子域名设置）
5. 安装 Exment

<figure class="dg" data-dg="xw_flow" role="group" aria-label="用 XAMPP 搭建环境的顺序">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-download"></i><div class="dg-t"><b>安装 XAMPP</b><small>启动 Apache 和 MySQL</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>设置 mysql 命令</b><small>添加到环境变量 Path</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-data"></i><div class="dg-t"><b>创建数据库</b><small>在 phpMyAdmin 页面上</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h main"><i class="dg-n corner">4</i><i class="dg-i i-link"></i><div class="dg-t"><b>设置 Exment 用的 URL</b><small>子域名设置</small><small>用 http://exment.localapp 打开</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">5</i><i class="dg-i i-box"></i><div class="dg-t"><b>安装 Exment</b><small>数据库类型为 MariaDB</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">XAMPP 是在 Windows 电脑上试用的环境。<wbr>请不要用于正式环境</figcaption>
</figure>

### XAMPP 安装步骤
1. 从下面的网站下载 XAMPP。  
[下载 XAMPP](https://www.apachefriends.org/jp/download.html)

2. 请选择“PHP8.3”或“PHP8.4”的版本下载。**请不要选择“PHP8.5”以上的版本，因为无法安装 Exment 7.3**（在 PHP 8.2～8.4 上运行）。  
![XAMPP 安装页面](../img/xampp/xampp_win.png)

3. 继续安装 XAMPP。  
![XAMPP 安装页面](../img/xampp/xampp1.png)

4. 中途会出现选择 XAMPP 组件的页面。选择 Apache、MySQL。  
“phpMyAdmin”也要勾选。  
※其他的请随意勾选  
然后点击“Next”。  
![XAMPP 安装页面](../img/xampp/xampp2.png)

5. 之后按页面的提示进行，完成安装。

6. 安装完成后，启动 XAMPP 控制面板。  
![XAMPP 安装页面](../img/xampp/xampp3.png)

7. 点击最上面“Apache”和“MySQL”行的“Start”。  
![XAMPP 安装页面](../img/xampp/xampp4.png)

8. 出现防火墙的设置时，点击“允许”。  
![XAMPP 安装页面](../img/xampp/xampp5.png)

9. 这样 Apache 就运行了。  
![XAMPP 安装页面](../img/xampp/xampp6.png)

#### 【注意事项】
- 重新启动操作系统后，需要再次启动 XAMPP 控制面板，重新启动 Apache。


### 添加环境变量
要从命令提示符执行 mysql，需要在“环境变量”中添加路径。

1. 在资源管理器中右键点击“此电脑”，点击“属性”。  
![MySQL 环境变量](../img/xampp/mysql_command1.png)

2. 点击“高级系统设置”。  
![MySQL 环境变量](../img/xampp/mysql_command2.png)

3. 点击“环境变量”。  
![MySQL 环境变量](../img/xampp/mysql_command3.png)

4. 点击“用户变量”中的“Path”，再点击“编辑”。  
![MySQL 环境变量](../img/xampp/mysql_command4.png)

5. 点击“新建”，添加下面这一行。

~~~
C:\xampp\mysql\bin  
~~~

![MySQL 环境变量](../img/xampp/mysql_command5.png)

6. 输入后，用“确定”关闭所有打开的对话框。

##### 执行 XAMPP 中的 Mysql 时
- 执行 XAMPP 中的 Mysql 时，请在[安装 Exment](/zh/install_xampp?id=安装-Exment)的步骤中，把可执行文件所在文件夹的路径添加到 Exment 根目录的 .env 中。

~~~
#例  
EXMENT_MYSQL_BIN_DIR="C:/xampp/mysql/bin"
~~~

#### 创建数据库
1. 启动 XAMPP 控制面板，点击“MySQL”行的“Admin”。  
![MySQL 环境变量](../img/xampp/phpmyadmin0.png)

2. 点击左侧菜单的“新建”。  
![MySQL 环境变量](../img/xampp/phpmyadmin1.png)

3. 在“新建数据库”一行中，用英文和数字输入任意的数据库名，点击“创建”。  
![MySQL 环境变量](../img/xampp/phpmyadmin2.png)

这样，数据库就建好了。


### 子域名设置
在通常的设置下，把 Exment 的项目文件放到"C:\xampp\htdocs"文件夹中，就可以使用 Exment。  
但是，这样会有很大的问题。例如打开 [http://localhost/exment/.env](http://localhost/exment/.env) 这个 URL，包含数据库信息的设置文件就会显示在页面上。  
所以，强烈建议进行避免这个问题的设置。请按下面的步骤设置。

<figure class="dg" data-dg="xw_folder" role="group" aria-label="Exment 文件夹的放置位置">
<div class="dg-row">
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-check"></i>正确</div>
<div class="dg-node c-green main"><i class="dg-i i-folder"></i><div class="dg-t"><b>C:\xampp\local\<wbr>exment</b><small>公开的只有其中的 public 文件夹</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-lock"></i><div class="dg-t"><b>浏览器中看不到设置文件</b><small>用 http://exment.localapp 打开</small></div></div>
</div>
<div class="dg-group c-red"><div class="dg-title"><i class="dg-i i-warn"></i>避免</div>
<div class="dg-node c-red"><i class="dg-i i-folder"></i><div class="dg-t"><b>C:\xampp\htdocs\<wbr>exment</b><small>文件夹中的内容会全部公开</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-red"><i class="dg-i i-warn"></i><div class="dg-t"><b>浏览器中能看到设置文件</b><small>其中有数据库的信息（.env）</small></div></div>
</div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">把 Exment 放在 htdocs 之外，<wbr>只公开 public 文件夹</figcaption>
</figure>

1. 在文件夹“C:\xampp”中创建文件夹“local”。  
![子域名设置](../img/xampp/subdomain1.png)

2. 打开"C:\xampp\apache\conf\extra\httpd-vhosts.conf"。

3. 在文件的最后添加下面的内容。**※DocumentRoot 的末尾需要“/public”**  

~~~
<VirtualHost *:80>
    DocumentRoot "C:/xampp/htdocs"
    ServerName localhost
</VirtualHost>

<VirtualHost *:80>
  DocumentRoot "C:/xampp/local/exment/public"
  ServerName exment.localapp
</VirtualHost>

<Directory "C:\xampp\local\exment\public">
  Allow from all
  AllowOverride All
  Require all granted
</Directory>
~~~

4. 打开"C:\WINDOWS\system32\drivers\etc\hosts"，按下面这样编辑。  
※这个文件不能直接编辑。请复制到桌面等位置编辑后，再覆盖到原来的位置。  

~~~
127.0.0.1       localhost
127.0.0.1       exment.localapp
~~~

5. 在 XAMPP 控制面板中重新启动 Apache。请点击“Apache”行的“Stop”按钮后，再点击一次“Start”。  
![XAMPP 安装页面](../img/xampp/xampp7.png)

6. 这样，就可以用下面的 URL 打开 Exment 了。  
`http://exment.localapp`

### 安装 Exment
按照 Exment 的[安装步骤](/zh/quickstart)安装 Exment。  
Exment 的安装通常在"C:\xampp\local"文件夹中进行。  
这里假设安装在"C:\xampp\local\exment"文件夹中。  

- 安装的中途有输入数据库设置的页面。请按下面这样输入。
    - 数据库类型：MariaDB
    - 主机名：127.0.0.1
    - 端口：3306
    - 数据库：（上面创建的数据库名）
    - 用户名：root
    - 密码：（留空）

### 创建配置缓存（推荐）
在 Windows 的 XAMPP 上，如果没有配置缓存，当许多访问同时到来时，偶尔可能会显示错误（500）。这是因为在以线程方式运行 PHP 的环境（Windows 上的 Apache）中，许多访问同时到来时，读取设置极少数情况下会发生混乱。有缓存时不会发生。建议在安装之后以及每次更新 Exment 之后，按以下步骤创建配置缓存。

1. 点击 XAMPP 控制面板的“Shell”按钮，打开命令窗口。
2. 执行以下命令。

~~~
cd C:\xampp\local\exment
php artisan config:cache
~~~

- 更改 `.env` 后，请再次执行 `php artisan config:cache`。在执行之前，更改不会生效。
- 要恢复原状（删除缓存）时，在同一文件夹中执行 `php artisan config:clear`。
- 如果自制插件直接使用 `env()`，创建缓存后可能无法运行。此时请用 `php artisan config:clear` 恢复（在插件中[请使用 `config()`](/zh/plugin_quickstart?id=plugin-env)）。
- <span class="red bold">缓存文件（`bootstrap/cache/config.php`）中包含 `.env` 的值（密码和密钥）。请不要放在公开的位置，也不要交给他人。</span>

## PHP 版本升级时的处理
更改 PHP 的版本时，请按下面的步骤进行。

- 版本升级的作业过程中，无法访问 Exment。
- 下面的例子是从 PHP 8.2 更新到 PHP 8.3 的步骤。这是不更新整个 XAMPP、只替换 PHP 的方法。
- 根据环境、导入的时期、版本和安装方法，步骤可能不同。

1. 作为作业的准备，停止 Apache 和 MySQL，退出 XAMPP 控制面板。

2. 备份现在使用的 XAMPP 中的 PHP 文件夹（默认是C:\xampp\php）和 Apache 文件夹（默认是C:\xampp\apache）。给文件夹改名、复制到别的位置等，用您喜欢的方法即可。

3. 以 ZIP 格式下载新的 XAMPP。  

   1. 访问[下载 XAMPP](https://www.apachefriends.org/jp/download.html)
   2. 根据操作系统和想使用的 PHP 版本下载文件。  
      > 这时请不要选择 installer.exe，而要选择 zip 文件。（有能解压的环境时，7z 文件也可以）
      ![XAMPP 下载页面](../img/xampp/xampp8.png)

   3. 解压 ZIP 文件，把解压出来的文件夹正下方的 PHP 文件夹和 Apache 文件夹复制到 XAMPP 下。  

4. 需要时，修改 php.ini 文件。  
※更改过原来的 ini 文件时，新的 ini 文件也需要做同样的更改。请比较备份的 php.ini 和新的 php.ini，添加设置值等。  

5. 启动 XAMPP 控制面板。

6. 按 Apache 的 config 按钮，从下拉列表中选择“Apache(httpd-xampp.conf)”。  
   ※只有从 PHP 7 换到 PHP 8 时，才需要步骤 6 和 7。像从 PHP 8.2 换到 PHP 8.3 这样，在 PHP 8 之间更换时，请直接进行步骤 8。  
   ![XAMPP 选择页面](../img/xampp/xampp9.png)

7. 编辑 httpd-xampp.conf。 
   1. 先把"php7_module"全部替换为"php_module"。
   2. 把剩下的"php7"全部替换为"php8"。
   ![httpd-xampp.conf 编辑页面](../img/xampp/xampp10.png)

8. 按 Shell 按钮打开命令窗口，确认 PHP 的版本已经变新。

~~~
php -v
~~~

9. 点击“Apache”和“MySQL”行的“Start”。  

   > “Apache”在“Start”时可能会发生错误。  
   这时请打开同一行右侧的“Logs”→“Apache(error.log)”。  
   日志的最新一行输出了“PHP Warning: 'vcruntime140.dll'...”时，需要安装“Visual C++ 可再发行程序包”。  
   访问 [Microsoft 的下载网站](https://visualstudio.microsoft.com/downloads/)，滚动到最下面，打开“Other Tools, Frameworks, and Redistributables”（其他工具、框架和可再发行组件）。	  
   点击“Microsoft Visual C++ Redistributable for Visual Studio 2022”的下载按钮取得安装程序，然后运行。  
