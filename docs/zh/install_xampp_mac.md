# 用 XAMPP 搭建环境（Mac）
这是用 XAMPP 在 Mac 上搭建 Exment 运行环境的步骤。  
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

<figure class="dg" data-dg="xm_flow" role="group" aria-label="用 XAMPP 搭建环境的顺序">
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">1</i><i class="dg-i i-download"></i><div class="dg-t"><b>安装 XAMPP</b><small>启动 Apache 和 MySQL</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>设置 mysql 命令</b><small>添加到 ~/.zprofile</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-data"></i><div class="dg-t"><b>创建数据库</b><small>在 phpMyAdmin 页面上</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-amber h main"><i class="dg-n corner">4</i><i class="dg-i i-link"></i><div class="dg-t"><b>设置 Exment 用的 URL</b><small>子域名设置</small><small>用 http://exment.localapp 打开</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">5</i><i class="dg-i i-box"></i><div class="dg-t"><b>安装 Exment</b><small>数据库类型为 MariaDB</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">XAMPP 是在 Mac 上试用的环境。<wbr>请不要用于正式环境</figcaption>
</figure>

### XAMPP 安装步骤
1. 从下面的网站下载 XAMPP。  
[下载 XAMPP](https://www.apachefriends.org/jp/download.html)  

2. 请从“OS X 版 XAMPP”中选择“PHP8.3”或“PHP8.4”的版本下载。**请不要选择“PHP8.5”以上的版本，因为无法安装 Exment 7.3**（在 PHP 8.2～8.4 上运行）。  

![XAMPP 安装页面](../img/xampp_mac/xampp_mac1.png)

3. 继续安装 XAMPP。  
![XAMPP 安装页面](../img/xampp_mac/xampp_mac2.png)

4. 在选择 XAMPP 组件的页面中，两项都勾选，然后按 Next。  
![XAMPP 安装页面](../img/xampp_mac/xampp_mac3.png)

5. 之后按页面的提示按 Next，完成安装。

6. 安装完成后，LaunchPad 的 XAMPP（其他）中有一个叫 manager-osx 的应用。可以从那里启动 XAMPP。  
![XAMPP 安装页面](../img/xampp_mac/xampp_mac4.png)

7. 启动 XAMPP 后，点击 Manage Servers。  
![XAMPP 安装页面](../img/xampp_mac/xampp_mac5.png)

8. 点击 MySQL 和 Apache 的 Start 按钮，让 Status 变成 Running。  
![XAMPP 安装页面](../img/xampp_mac/xampp_mac6.png)


#### 【注意事项】
- 重新启动操作系统后，需要再次启动 XAMPP 控制面板，重新启动 Apache。  
![XAMPP 安装页面](../img/xampp_mac/xampp_mac8.png)

### 添加环境变量
要从终端执行 mysql，需要在终端的设置文件中补写 Path。  
从 macOS Catalina（10.15）开始，默认的 shell 是 zsh，因此设置文件是 ~/.zprofile。如果使用 bash，请在 ~/.bash_profile 中添加相同的一行。

1. 用下面的命令打开 ~/.zprofile。

~~~
vi ~/.zprofile
~~~

2. 在打开的页面中按键盘的 i，进入输入模式（左下角会显示 INSERT）。然后按下面这样输入 Path。

~~~
export PATH="/Applications/XAMPP/xamppfiles/bin:$PATH"
~~~
![XAMPP 安装页面](../img/xampp_mac/mysql_mac1.png)

3. 要保存并关闭，请按键盘的 Esc，然后输入 :wq。  
![XAMPP 安装页面](../img/xampp_mac/mysql_mac2.png)

4. 最后，用下面的命令读取 ~/.zprofile，让 Path 生效。

~~~
source ~/.zprofile
~~~

#### 创建数据库
1. 启动 XAMPP 控制面板后，用 Web 浏览器打开下面的 URL，访问 phpMyadmin。

http://localhost/phpmyadmin/index.php  


2. 点击左侧菜单的“新建”。  
![MySQL 环境变量](../img/xampp_mac/phpmyadmin1.png)

3. 在“新建数据库”一行中，用英文和数字输入任意的数据库名，点击“创建”。  
![MySQL 环境变量](../img/xampp_mac/phpmyadmin2.png)

这样，数据库就建好了。

### 子域名设置
在通常的设置下，把 Exment 的项目文件放到"/Applications/XAMPP/htdocs"文件夹中，就可以使用 Exment。  
但是，这样会有很大的问题。例如打开 [http://localhost/exment/.env](http://localhost/exment/.env) 这个 URL，包含数据库信息的设置文件就会显示在页面上。  
所以，强烈建议进行避免这个问题的设置。请按下面的步骤设置。

<figure class="dg" data-dg="xm_folder" role="group" aria-label="Exment 文件夹的放置位置">
<div class="dg-row">
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-check"></i>正确</div>
<div class="dg-node c-green main"><i class="dg-i i-folder"></i><div class="dg-t"><b>/Applications/XAMPP/<wbr>local/exment</b><small>公开的只有其中的 public 文件夹</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-lock"></i><div class="dg-t"><b>浏览器中看不到设置文件</b><small>用 http://exment.localapp 打开</small></div></div>
</div>
<div class="dg-group c-red"><div class="dg-title"><i class="dg-i i-warn"></i>避免</div>
<div class="dg-node c-red"><i class="dg-i i-folder"></i><div class="dg-t"><b>/Applications/XAMPP/<wbr>htdocs/exment</b><small>文件夹中的内容会全部公开</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-red"><i class="dg-i i-warn"></i><div class="dg-t"><b>浏览器中能看到设置文件</b><small>其中有数据库的信息（.env）</small></div></div>
</div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">把 Exment 放在 htdocs 之外，<wbr>只公开 public 文件夹</figcaption>
</figure>

1. 在文件夹“/Applications/XAMPP”中创建文件夹“local”。  
![XAMPP 安装页面](../img/xampp_mac/xampp_mac9.png)

2. 打开"/Applications/XAMPP/xamppfiles/etc/extra/httpd-xampp.conf"。

3. 在文件的最后添加下面的内容。**※DocumentRoot 的末尾需要“/public”**  

~~~
<VirtualHost *:80>
    DocumentRoot "/Applications/XAMPP/xamppfiles/htdocs"
    ServerName localhost
</VirtualHost>

<VirtualHost *:80>
  DocumentRoot "/Applications/XAMPP/local/exment/public"
  ServerName exment.localapp
</VirtualHost>

<Directory "/Applications/XAMPP/local/exment/public">
  Allow from all
  AllowOverride All
  Require all granted
</Directory>  
~~~

4. 打开"/Applications/XAMPP/xamppfiles/etc/httpd.conf"，用字符串搜索找到下面的内容。

~~~
User daemon
Group daemon
</IfModule>
~~~

把这段内容改成下面这样。

~~~
User (Mac的登录用户名)
Group daemon
</IfModule>
~~~


5. 编辑"/etc/hosts"。  
在终端中输入下面的命令。  
※会要求输入密码，请输入登录用户的密码

~~~
sudo vi /etc/hosts
~~~

请在 hosts 文件中添加下面的项目。

~~~
127.0.0.1       localhost
127.0.0.1       exment.localapp
~~~

6. 在 XAMPP 控制面板中重新启动 Apache。  
![XAMPP 安装页面](../img/xampp_mac/xampp_mac8.png)

### 安装 Exment
按照 Exment 的[安装步骤](/zh/quickstart)安装 Exment。  
Exment 的安装通常在"/Applications/XAMPP/local"文件夹中进行。  
这里假设安装在"/Applications/XAMPP/local/exment"文件夹中。  

- 安装的中途有输入数据库设置的页面。请按下面这样输入。
    - 数据库类型：MariaDB
    - 主机名：127.0.0.1
    - 端口：3306
    - 数据库：（上面创建的数据库名）
    - 用户名：root
    - 密码：（留空）
