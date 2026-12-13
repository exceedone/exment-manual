# 从 Backlog 导入（ExmentPMBacklog・官方插件）
这是一个按固定间隔，把 Backlog 项目的课题、评论、附件、Wiki、共享文件和拉取请求导入[项目管理](/zh/plugin_pm)（ExmentPM）项目的插件。以 Backlog 为准，是从 Backlog 到 Exment 的单向同步。也可以用于从 Backlog 迁移到 Exment。免费。

- 名称：Exment Plugin PM Backlog 連携。内部名称是 `ExmentPMBacklog`（0.2.2）。
- 源代码：[exceedone/exment-plugins（project-management/ExmentPMBacklog）](https://github.com/exceedone/exment-plugins/tree/main/project-management/ExmentPMBacklog)

## 适合的公司
- 想从 Backlog 迁移到 Exment 项目管理的公司。想在一段时间内两者并用，逐步转到 Exment 的公司。

## 哪些内容按什么方向同步
| Backlog | 方向 | Exment（项目管理） | 条件 |
| --- | --- | --- | --- |
| 课题（标题、详细、状态、种类、优先级、类别、里程碑、负责人、开始日、截止日、预计与实际时间、完成原因、父课题） | → | 课题 | |
| 自定义属性 | → | 课题的自定义属性（同名项目） | ExmentPM 的架构 31 及以上 |
| 评论 | → | 评论 | |
| 附件（最大 20MB） | → | 课题的附件。正文中的 `![image][名前]` 会改写为指向该附件 | |
| Wiki | → | 项目的 Wiki（“父/子”形式的名称会变成父子页面） | 项目的“Wiki”为开 |
| 共享文件（最大 20MB） | → | 项目文件中的“Backlog”文件夹（有变化的文件作为新版本） | 项目的“文件”为开 |
| Git 的拉取请求 | → | Wiki 中“Git: 仓库名”下的页面（不保存差异） | 项目的“Wiki”为开 |

- 不会从 Exment 向 Backlog 写入任何内容。在 Exment 中修改的内容，会在下一次导入时被 Backlog 的内容覆盖。
- 创建时间、更新时间和创建者使用 Backlog 的值。Backlog 的创建者等信息也会保留在课题的“迁移来源”中。
- 导入时不发送通知（评论中的 @ 也不会通知）。
- 不导入 Git 仓库（代码）。在连接画面中，会显示迁移到其他 Git 服务的命令（`git clone --mirror`、`git push --mirror`），以及填写迁移目标的栏。

## 运行要求
- 项目管理（ExmentPM）1.7.7 及以上
- 要按固定时间运行，需要[任务计划](/zh/additional_task_schedule)（每分钟运行 `php artisan schedule:run`）。即使它没有运行，也可以使用［立即同步］和命令。
- 服务器可以通过 https 连接到 Backlog 的空间

## 设置
1. 安装插件（[官方插件与包一览](/zh/plugin_official)）。会创建插件的表 `pmbl_connections`、`pmbl_links`、`pmbl_runs`。
2. 打开“Backlog 連携”（`/plugins/exment_pm_backlog`），点击［添加连接］。输入 Backlog 空间的 URL、API 密钥、项目键、导入目标的 Exment 项目、间隔（初始为 30 分钟，最少 5 分钟）。
3. 在“映射”中，把 Backlog 的状态、种类、优先级、类别、里程碑、完成原因和用户与 Exment 的对应起来。也可以使用［重新读取，并创建缺少的状态、种类、类别、里程碑］。用户按邮件地址匹配，无法匹配的人在画面中选择。
4. 用［立即同步］（每次最多 100 条）试运行，没有问题的话，打开“按固定间隔自动导入”。

在 Exment 7.3.0 及以上版本中，可以在连接列表中用［迁移到数据同步］把连接迁移到 Exment 的[数据同步](/zh/sync)（仅一次）。迁移后的连接由数据同步按固定时间运行。

如果以前使用过同步工具（backlog_sync），可以在设置画面中继承 state.json 和 mapping.json。已导入的课题、评论和附件不会重复导入。

## 间隔与手动运行
- 只获取上次之后有变化的课题。每次最多 300 条（［立即同步］最多 100 条），其余的在下一次继续。
- 同一个连接同时只运行一个（锁在 60 分钟后解除）。连续失败时，会拉长间隔（最长 1 天）。
- 也可以用命令运行。

```
php artisan exment:batch --name=ExmentPMBacklog                                  # 已到时间的连接
php artisan exment:batch --name=ExmentPMBacklog --param1=<连接的 id> --param2=<条数>   # 立即运行该连接
```

## 冲突与删除时
- 以 Backlog 为准。在 Exment 中修改的课题、Wiki、文件，会在 Backlog 有变化时被 Backlog 的内容覆盖。
- 不在 Exment 中的负责人，或不是项目成员的负责人会留空，并把名字保留在“来源负责人”中。
- 在不能使用子课题的项目等无法关联父课题时，会不带父课题导入，并记录下来。
- 每天一次，与 Backlog 的全部课题编号进行比对。
  - 在 Backlog 中被删除的课题，不会从 Exment 中删除，而是加上标记并留下评论。
  - 被移到其他项目的课题，如果那个项目也有连接，下一次同步时 Exment 的课题也会移动。如果没有连接，则只加上标记和评论。
- 在 Backlog 中消失的共享文件和拉取请求，会保留在 Exment 中。

## 停止方法与日志
- 要停止时，关闭连接的“按固定间隔自动导入”。已导入的课题会保留。
- 运行记录保留 200 次，显示在设置画面中。单条失败只影响该课题，下一次会再次获取。
- 同步开始失败时和恢复时，会通过铃铛通知系统管理员（不会每次失败都通知）。

## 密钥与权限
- 只有系统管理员可以使用“Backlog 連携”画面。
- 需要 Backlog 的 API 密钥（该用户必须能查看项目）。密钥加密保存，不会显示在画面、记录、日志和通知中。

## 常见问题
| 遇到的问题 | 要检查的地方 |
| --- | --- |
| 没有自动导入 | “按固定间隔自动导入”是否为开。[任务计划](/zh/additional_task_schedule)是否在运行 |
| 负责人为空 | Exment 中是否有与 Backlog 用户邮件地址相同的用户。是否是项目成员。名字保留在“来源负责人”中 |
| Wiki、共享文件没有导入 | Exment 项目设置中的“Wiki”“文件”是否为开 |
| 在 Exment 中修改的内容又变回去了 | 因为以 Backlog 为准。请在迁移完成、停止导入之后再在 Exment 中修改 |

## 相关项目
- [项目管理](/zh/plugin_pm)
- [数据同步](/zh/sync)
