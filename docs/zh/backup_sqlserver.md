# 备份/还原（SQL Server）
这是数据库使用 SQL Server 时，手动备份／还原（恢复原状）Exment 数据的步骤。  

## 概要
使用 SQL Server 时，不能从 Exment 的页面进行备份／还原。请手动进行下面 2 项。

| 对象 | 方法 |
| ---- | ---- |
| 数据库 | 用 Microsoft SQL Server Management Studio (SSMS) 进行备份和还原 |
| 文件（下面 4 种） | 用资源管理器等，把整个文件夹保存到别的位置。需要时再放回原处 |

- 插件文件
- 附件
- 日志文件
- 设置文件

<figure class="dg" data-dg="bsql_what" role="group" aria-label="使用 SQL Server 时要备份的内容">
<div class="dg-row">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-data"></i>1. 数据库</div>
<div class="dg-node c-blue"><i class="dg-i i-window"></i><div class="dg-t"><b>用 SSMS 备份</b><small>不能从 Exment 的页面执行</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-file"></i><div class="dg-t"><b>.bak 文件</b><small>确认已经生成</small></div></div>
</div>
<div class="dg-group c-violet"><div class="dg-title"><i class="dg-i i-folder"></i>2. 文件</div>
<div class="dg-node c-violet"><i class="dg-i i-folder"></i><div class="dg-t"><b>连同文件夹一起复制</b><small>附件、插件</small><small>日志、设置、.env</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-green"><i class="dg-i i-download"></i><div class="dg-t"><b>其他文件夹或外部介质</b><small>用资源管理器等</small></div></div>
</div>
</div>
<div class="dg-foot box" style="word-break:keep-all;overflow-wrap:anywhere">附件和插件与数据库的数据相对应。<wbr>请在同一时间备份这两者。</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">数据库和文件两者都需要</figcaption>
</figure>

## 数据库的备份
这是备份 SQL Server 的步骤。  
请在自己喜欢的时候执行。  

- 启动 Microsoft SQL Server Management Studio (SSMS)。  
**※请务必用拥有 sysadmin 服务器角色、db_owner 数据库角色、db_backupoperator 数据库角色中任意一个的成员登录。**
![备份页面](../img/backup/sqlserver1.png)  

- 右键点击要备份的数据库，选择 任务→备份。  
![备份页面](../img/backup/sqlserver2.png)  

- 在备份数据库页面中选择“备份类型：完整”，点击备份目标的添加。  
![备份页面](../img/backup/sqlserver3.png)  

- 会出现选择备份目标的对话框，请决定自己喜欢的文件夹和文件名，点击“确定”按钮。  
![备份页面](../img/backup/sqlserver4.png)  

- 回到备份数据库页面，点击“确定”按钮。备份开始。结束后会显示消息。   
![备份页面](../img/backup/sqlserver5.png)  

- 请确认在指定的备份目标中已生成备份文件（.bak）。

## 各种文件的备份
下面的文件在服务器的固定文件夹中。请用资源管理器等，把整个文件夹保存到别的文件夹或外部介质中。
  
~~~
插件文件　：(项目的根目录)/storage/app/plugins
附件　　　：(项目的根目录)/storage/app/admin
归档文件　：(项目的根目录)/storage/app/data_archive（使用［数据归档］时）
日志文件　：(项目的根目录)/storage/logs
设置文件　：(项目的根目录)/config
.env文件　：(项目的根目录)/.env
~~~
    
**※.env 文件是保存 Laravel 重要设置的文件。建议事先备份。但是，还原时请不要直接替换**。

## 数据库的还原

<figure class="dg" data-dg="bsql_restore" role="group" aria-label="还原的顺序">
<div class="dg-row">
<div class="dg-node c-red h main"><i class="dg-n corner">1</i><i class="dg-i i-data"></i><div class="dg-t"><b>备份现在的状态</b><small>数据库和文件，用另外的名称</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber h"><i class="dg-n corner">2</i><i class="dg-i i-check"></i><div class="dg-t"><b>确认文件的名称和日期</b><small>也要确认没有人在使用</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue h"><i class="dg-n corner">3</i><i class="dg-i i-restore"></i><div class="dg-t"><b>还原数据库</b><small>用 SSMS</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet h"><i class="dg-n corner">4</i><i class="dg-i i-folder"></i><div class="dg-t"><b>把文件放回原处</b><small>同一时间备份的文件</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green h"><i class="dg-n corner">5</i><i class="dg-i i-update"></i><div class="dg-t"><b>版本不同时进行更新</b><small>php artisan exment:update</small></div></div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>日志文件用另外的名称保存</b><span class="dg-chips"><span>正确</span></span><small>现在的日志会保留</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>直接覆盖 .env</b><span class="dg-chips"><span>避免</span></span><small>因为其中有重要的设置</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">还原后，备份之后输入的数据会丢失。请务必从 1 开始</figcaption>
</figure>

这是把 SQL Server 的备份恢复原状的步骤。  
请务必先确认没有用户正在使用 Exment，然后再进行。  

<span class="red bold">还原后，当前的数据会被替换为备份时的数据。备份之后输入或更改的数据会丢失。</span>

还原之前，请进行以下操作。

1. **备份当前的状态。** 将上面的[数据库的备份](?id=数据库的备份)和[各种文件的备份](?id=各种文件的备份)都用另外的名称保存。不顺利时，还原该备份即可回到当前的状态。
2. **确认要还原的文件的名称和日期，以及还原目标数据库的名称。**

- 启动 Microsoft SQL Server Management Studio (SSMS)。  
**※请务必用拥有 sysadmin 或 dbcreator 服务器角色的成员，或者数据库的所有者 (dbo) 登录。**
![备份页面](../img/backup/sqlserver1.png)  

- 右键点击要还原的数据库，选择 任务→还原→数据库。  
![备份页面](../img/backup/sqlserver6.png)  

- 在还原数据库页面中选择“源：设备”，点击“...”，打开选择备份设备的对话框。  
![备份页面](../img/backup/sqlserver7.png)  

- 点击添加按钮后，会出现定位备份文件的对话框。选择想恢复的备份文件，点击“确定”。  
![备份页面](../img/backup/sqlserver8.png)  

- 确认选择的文件已添加到选择备份设备的对话框中，再点击一次“确定”。  
![备份页面](../img/backup/sqlserver9.png)  

- 回到还原数据库页面。选择“选择页：选项”，打开选项选项卡。勾选“还原选项：覆盖现有数据库”和“服务器连接：关闭到目标数据库的现有连接”，点击“确定”。  
![备份页面](../img/backup/sqlserver10.png)  

- 还原结束后会显示消息。  
![备份页面](../img/backup/sqlserver11.png)  


### 还原时的注意事项
- 备份时的 Exment 版本与现在安装的 Exment 版本不同时，还原后需要把数据库更新到最新。  
例： 备份时的版本：v1.1.6 现在的版本：v1.2.0  →需要把数据库更新到最新  
这时，请在还原后执行下面的命令。  

~~~
php artisan exment:update
~~~
    
**※用新版本的 Exment 备份的数据库，不能还原到旧版本的 Exment**。


## 各种文件的还原
用资源管理器等，把保存的文件按整个文件夹放回原处。  

- 插件文件和附件与数据库的数据相关联。请把同一时间备份的文件与数据库一起还原。
- 日志文件建议不要直接覆盖，而是另起一个名称，保存在同一个文件夹中。
- 还原到另一台服务器时，请把该服务器 `.env` 中的 `APP_KEY` 设为与以前的 `.env` 相同的值。使用列加密时，`DATA_ENCRYPTION_KEYS` 也设为相同的值。值不同时，无法读取已加密的数据。
  
~~~
插件文件　：(项目的根目录)/storage/app/plugins
附件　　　：(项目的根目录)/storage/app/admin
归档文件　：(项目的根目录)/storage/app/data_archive（使用［数据归档］时）
日志文件　：(项目的根目录)/storage/logs
设置文件　：(项目的根目录)/config
~~~

## 请不要使用数据归档（SQL Server）
在目前的版本中，数据库为 SQL Server 时，无法还原用［数据归档］保存的数据。**在修正版发布之前，请不要使用归档。** 数据仍保留在归档文件中。即使显示“归档文件不存在。”，文件也仍然存在。我们计划在以后的版本中修正。更新到修正版之后，可以用现有的归档文件还原数据。

- 请将所有对象的“自动归档（早于天数）”的天数清空，然后点击［保存］。表的数据请打开列表中的［更改设置］，在其中清空天数并点击［保存］。只要还有天数，每晚都会归档。
- 已有的归档请保留，不要删除，也不要［放入回收站］。已在回收站中的，请在“彻底删除日”之前点击［从回收站还原］。
- 备份时，也请复制归档文件所在的文件夹（`storage/app/data_archive`）。
