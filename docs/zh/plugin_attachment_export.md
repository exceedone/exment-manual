# 附件批量下载（ExmentAttachmentExport・官方插件）
把数据列表中显示的数据的附件打包成 1 个 zip 下载的插件。免费。

※正在准备公开（0.1.0）。公开后，和其他官方插件一样，可以从“功能管理”的“免费官方插件”和 [GitHub 的 Releases](https://github.com/exceedone/exment-plugins/releases) 加入（[官方插件与包一览](/zh/plugin_official)）。

- 名称：Exment Plugin Attachment Export（添付ファイルの一括ダウンロード，即“附件批量下载”）。内部名称为 `ExmentAttachmentExport`，类型为导出。
- 源代码：[exceedone/exment-plugins（attachment-export）](https://github.com/exceedone/exment-plugins/tree/main/attachment-export)
- 正在开发中（0.1.0）。

## 可以做的事
- 把在列表中筛选出的数据（按视图的筛选和搜索）的数据附件，以及文件列、图像列的文件，打包成 1 个 zip。
- zip 中按数据分文件夹（`标题_ID/`）。同一文件夹中有同名文件时，会加上编号（`a (2).pdf`）。`_README.txt` 中写有文件的数量和大小。
- 只包含该用户可以查看的数据的文件。

## 适合的公司
- 希望把附在商机、合同、申请等数据上的文件一起取出或交给别人（审计、交接、向客户提交）。

## 运行要求
- Exment 7（PHP 8.2 及以上版本，PHP 的 zip 扩展）

## 安装方法与设置
1. 加入插件（[官方插件与包一览](/zh/plugin_official)）。在 Exment SaaS 中，从市场加入。
2. 在“管理员设置”→“插件”→ 本插件中，选择要使用的表（`target_tables`）。

| 设置 | 初始值 | 内容 |
| --- | --- | --- |
| 1 次 zip 的文件数上限（`max_files`） | 2000 | 超过时，zip 在此处停止，并写入 `_README.txt` |
| 1 次 zip 的大小上限（MB）（`max_megabytes`） | 1024 | 在服务器的临时位置，创建最大到此大小的 zip |

## 使用方法
1. 在表的列表中，筛选出需要的数据。
2. 点击“导入/导出”→［用 zip 下载附件］。
3. 打开 zip，在 `_README.txt` 中确认数量和大小。

## 常见问题
| 遇到的问题 | 检查的地方 |
| --- | --- |
| 不显示按钮 | 是否在插件的设置中选择了该表 |
| 只包含了一部分 | 因达到上限而停止（写在 `_README.txt` 中）。请筛选列表后分几次下载 |
| 云存储（S3）中的文件 | 只在创建 zip 期间复制到临时位置，完成后删除 |

## 相关项目
- [数据导入、导出](/zh/data_import_export)
- [官方插件与包一览](/zh/plugin_official)
