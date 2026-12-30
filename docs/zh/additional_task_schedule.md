# 任务计划
这是让 Exment 的处理在固定时刻自动运行的设置（任务计划）。  
需要在服务器一侧进行追加设置。Linux 和 Windows 的步骤不同。

任务计划用于下面这些事情。

- 每天在固定的时间备份数据库和文件。  
- 按照通知的设置，在固定的时刻给符合条件的数据的相关人员发送邮件。
- 每分钟确认地震的信息，有符合条件的地震时，自动发送[安否确认](/zh/safety_check)(“exment:safetywatch”命令)。
- 使用全文搜索引擎(Meilisearch)时，每天 1 次自动修复数据库和索引的差异(“exment:meili-reconcile”命令)。  
※只有“MEILISEARCH_REPAIR_ENABLED”为 true 时，才会在“MEILISEARCH_REPAIR_AT”的时刻执行。详细内容请看[全文搜索引擎(Meilisearch)的页面](/zh/additional_meilisearch)。

<figure class="dg" data-dg="cron_how" role="group" aria-label="任务计划的运行方式">
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-i i-clock"></i><div class="dg-t"><b>服务器的定时器</b><small>Linux：cron</small><small>Windows：任务计划程序</small></div></div>
<div class="dg-arrow"><span>每分钟<em>schedule:run</em></span></div>
<div class="dg-node c-violet main"><i class="dg-i i-box"></i><div class="dg-t"><b>Exment</b><small>确认现在有没有要执行的处理</small></div></div>
<div class="dg-arrow"><span>在固定的时刻</span></div>
<div class="dg-col wide">
<div class="dg-node c-green sm"><i class="dg-i i-data"></i><div class="dg-t"><b>自动备份</b><small>每天在固定的时刻</small></div></div>
<div class="dg-node c-green sm"><i class="dg-i i-bell"></i><div class="dg-t"><b>通知邮件</b><small>发给符合条件的数据的相关人员</small></div></div>
<div class="dg-node c-green sm"><i class="dg-i i-warn"></i><div class="dg-t"><b>安否确认</b><small>有符合条件的地震时</small></div></div>
</div>
</div>
<div class="dg-row">
<div class="dg-node c-green h"><i class="dg-i i-check"></i><div class="dg-t"><b>用与 Web 服务器相同的用户运行</b><span class="dg-chips"><span>正确</span></span><small>例：Ubuntu 是 www-data</small><small>租用服务器是您自己的用户</small></div></div>
<div class="dg-node c-red h"><i class="dg-i i-warn"></i><div class="dg-t"><b>用其他用户运行</b><span class="dg-chips"><span>避免</span></span><small>画面一侧有时会无法写入日志等文件</small></div></div>
</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">在服务器上只需设置“每分钟调用 Exment”。<wbr>什么时候执行什么，<wbr>由 Exment 决定</figcaption>
</figure>

### 设置步骤(Linux)
请用与 Web 服务器相同的用户运行。用其他用户运行时，画面一侧有时会无法写入日志等文件。例：Ubuntu 是 `www-data`（`sudo crontab -u www-data -e`），租用服务器是您自己的用户。

**(1) 执行下面的命令。**

~~~
crontab -e
~~~

**(2) 会出现 Cron 的设置页面，请写入下面的内容。**

这样，artisan schedule 命令会每分钟执行一次。之后，Exment 会在固定的时间执行任务。  
※下面只是一个例子。写法和设置可能因 OS 或服务而不同。

~~~
# 普通的 Linux
* * * * * cd /(Exment的根目录) && php artisan schedule:run >> /dev/null 2>&1

# Xserver(用完整路径写与管理页面中选择的 PHP 相同的版本。下面是 PHP 8.3 的例子)
* * * * * cd /(Exment的根目录) && nice -n 15 /usr/bin/php8.3 artisan schedule:run >> /dev/null 2>&1

# Sakura Internet
* * * * * cd /(Exment的根目录); php artisan schedule:run >> /dev/null 2>&1
~~~

> **在租用服务器（Xserver 等）上**：cron 的 `php` 有时不是管理页面中选择的 PHP，而是服务器默认的 PHP。请用完整路径写与管理页面相同版本的 PHP（[租用服务器](/zh/install_rental)）。

### 设置步骤(Windows)
- 执行下面的命令，复制 php.exe 文件所在的位置（路径）。  

~~~
where php
// C:\xampp\php\php.exe
~~~

- 在 Windows 菜单中输入“task”，启动任务计划程序。  
![Windows 任务计划程序设置](../img/quickstart/task_windows2.png)

- 在任务计划程序中，点击“创建任务”。
![Windows 任务计划程序设置](../img/quickstart/task_windows6.png)

- 在“常规”选项卡中，按下面这样设置。（“名称”可以用自己喜欢的名称）
![Windows 任务计划程序设置](../img/quickstart/task_windows1.png)

- 点击“触发器”选项卡。创建 2 个触发器。  
    (1)点击“新建”按钮。  
    然后，按下面这样输入。  
    - 开始任务：启动时
    - 重复任务间隔：1 分钟
    - 持续时间：无限期
    - 勾选“已启用”  
    完成后点击“确定”。  
![Windows 任务计划程序设置](../img/quickstart/task_windows3_1.png)

    (2)再点击一次“新建”按钮。  
    然后，按下面这样输入。  
    - 开始任务：创建/修改任务时
    - 重复任务间隔：1 分钟
    - 持续时间：无限期
    - 勾选“已启用”  
    完成后点击“确定”。  
![Windows 任务计划程序设置](../img/quickstart/task_windows3_2.png)

- 在“操作”选项卡中，点击“新建”按钮。  
然后，按下面这样输入。
    - 操作：启动程序
    - 程序或脚本：刚才复制的到 php 为止的路径
    - 添加参数： (Exment的根目录)/artisan schedule:run
![Windows 任务计划程序设置](../img/quickstart/task_windows4.png)

- 在“设置”选项卡中，勾选“如果过了计划开始时间，立即启动任务”。
![Windows 任务计划程序设置](../img/quickstart/task_windows5.png)

- 是笔记本电脑时，在“条件”选项卡中，取消勾选“只有在计算机使用交流电源时才启动此任务”。 
![Windows 任务计划程序设置](../img/quickstart/task_windows9.png)

- 到这里的设置完成后，点击“确定”。  
会出现输入用户凭据的页面，请输入密码。  
![Windows 任务计划程序设置](../img/quickstart/task_windows7.png)

- 最后，在“任务计划程序库”中选择创建的任务，点击“运行”。 
![Windows 任务计划程序设置](../img/quickstart/task_windows8.png)

这样设置就完成了。


## 不能正常运行时的检查(v4.0.6 以后)
不能正常运行时，请用下面 2 种方法确认原因在哪里。

| 方法 | 可以知道的事 |
| ---- | ---- |
| 输出日志 | cron 或任务计划程序有没有调用计划 |
| 直接执行命令 | 通知或备份的设置本身是否正确 |

<figure class="dg" data-dg="cron_check" role="group" aria-label="不能正常运行时的检查方法">
<div class="dg-row">
<div class="dg-node c-blue h main"><i class="dg-n corner">1</i><i class="dg-i i-file"></i><div class="dg-t"><b>输出日志</b><small>在 .env 中添加下面这一行</small><small>EXMENT_DEBUG_MODE_<wbr>SCHEDULE=true</small><small>查看 storage/logs/laravel.log</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-group c-red"><div class="dg-title"><i class="dg-i i-clock"></i>没有每分钟的日志</div>
<div class="dg-node c-red"><i class="dg-i i-gear"></i><div class="dg-t"><b>重新检查 cron 或任务计划程序的设置</b><small>Exment 没有被调用</small></div></div>
</div>
<div class="dg-group wide c-green"><div class="dg-title"><i class="dg-i i-check"></i>有每分钟的日志</div>
<div class="dg-node c-blue"><i class="dg-n corner">2</i><i class="dg-i i-terminal"></i><div class="dg-t"><b>直接执行命令</b><small>php artisan exment:schedule</small></div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-node c-amber"><i class="dg-i i-pencil"></i><div class="dg-t"><b>没有按预想运行</b><small>重新检查通知或备份的设置</small></div></div>
</div>
</div>
<div class="dg-foot box" style="word-break:keep-all;overflow-wrap:anywhere">直接执行命令后，<wbr>符合条件的通知会真的发送，<wbr>备份也会真的开始。<wbr>请在影响较小的时间执行。</div>
<figcaption style="word-break:keep-all;overflow-wrap:anywhere">首先确认 Exment 是否每分钟都被调用。<wbr>如果是，<wbr>再检查通知或备份的设置</figcaption>
</figure>

### 输出日志
建议一边输出日志一边确认。  
v4.0.6 中添加了用于计划执行的调试日志。请按下面的步骤确认。

#### 设置步骤 
- 在 .env 文件中添加下面的内容，然后保存。

~~~
EXMENT_DEBUG_MODE_SCHEDULE=true
LOG_LEVEL=debug
~~~

如果已有 `LOG_LEVEL` 这一行，请修改该行。`LOG_LEVEL` 为 `error` 等值时，不会输出此日志（简易安装用的 zip 中，默认值为 `error`）。

- 执行以下命令，重新读取设置。

~~~
php artisan config:clear
~~~

- 这样，定义计划时和执行计划时，/storage/logs/laravel.log 中会输出日志。  
任务计划的设置正确时，每隔 1 分钟输出一次日志。


#### 输出的日志内容

请从下表的上方开始依次确认。

| 日志 | 输出的时间 | 要确认的内容 |
| --- | --- | --- |
| `Exment schedule debug defined.` | 计划的定义完成时 | 没有输出时，计划可能没有被正确调用。请重新检查 cron 或任务计划程序的设置 |
| `Exment schedule debug everyMinute called.` | 每分钟 | 同上 |
| `Exment schedule debug hourly called.` | 每小时 0 分（与 Exment 本来的计划命令是相同的定义） | 请先确认这条日志。如果每小时都有输出，说明计划在正常运行 |
| `Exment schedule command called.` | Exment 的计划命令开始执行时 | 输出了这条日志，但通知或备份没有按预想执行时，请重新检查通知或备份的设置值 |


#### 注意事项
这个日志不能区分“是从计划执行的，还是普通的命令执行的”。执行普通的命令时，也会输出日志。  
确认结束后，请删除设置值 EXMENT_DEBUG_MODE_SCHEDULE，将 `LOG_LEVEL` 恢复为原来的值，然后再次执行 `php artisan config:clear`（使用设置缓存时，执行 `php artisan config:cache`）。


### 直接执行命令
通知或备份不能正常运行时，也可以自己执行 Exment 的计划命令来确认。  
**执行后，符合条件的通知会真的发送给对方，备份也会真的开始。** 请在对用户影响较小的时间执行。

请执行下面的命令。

```
php artisan exment:schedule
```

这个命令做下面的事情。两者本来都只在 00 分才运行，但直接执行命令时会马上执行。

- 执行通知（时间经过）中“通知时间”相符的通知。
- 执行自动备份中“自动备份开始时间（时）”相符的备份。

用这个命令能按预想运行时，可能是由于某种原因，计划（cron 或任务计划程序）一侧没有正确运行。  
请在查找原因时作为参考。



[←返回追加设置一览](/zh/quickstart_more)
