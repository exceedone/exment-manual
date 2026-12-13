# 官方插件与包一览
官方插件是由 Exceed One 开发、测试并提供支持的 Exment 免费插件。所有插件都公开了源代码（[exceedone/exment-plugins](https://github.com/exceedone/exment-plugins)，GPL-3.0）。  
包是 Exment 本体中自带的业务用表、视图和仪表盘的组合。在“功能管理”中设为使用后即会安装。许多官方插件是在包之上运行的业务应用。  
本页面向选择、安装和更新官方插件与包的系统管理员。

## 如何选择
根据要处理的业务来选择。对于业务应用插件，请先安装对应的包（写在插件页面的“首次设置”中）。

```
确定要处理的业务
  → 安装包（在“功能管理”中设为“使用”：表、视图、仪表盘）
  → 安装业务应用插件（在包之上的工作画面）
  → 如需与外部服务连接，安装同步与对接插件
```

## 业务应用
| 插件 | 可以做的事 | 使用的包 | 版本 | 费用 |
| --- | --- | --- | --- | --- |
| [项目管理](/zh/plugin_pm)（ExmentPM） | 项目和课题（工单）、看板、甘特图、Wiki、文件、从 Backlog 导入 | 无（自行创建表） | 1.12 | 免费 |
| [支持服务台](/zh/plugin_support_desk)（ExmentSupportDesk） | IT 支持与咨询窗口。邮件受理、无需登录即可共享进展、客户门户、SLA、知识库、接收监控告警 | 无（自行创建表） | 1.3 | 免费 |
| [Groupware](/zh/plugin_groupware)（ExmentGroupware） | Web 邮件、在浏览器中打开和编辑 Office 文件、聊天（通话）、日历对接（ICS、Google、Microsoft 365） | 无 | 0.6 | 免费 |
| [SNS 工具](/zh/plugin_sns)（ExmentSns） | 通过社交媒体账号向客户发送消息（目前为 LINE 官方账号，Meta、X 和 Google 正在准备中）：好友、标签、消息模板、发送给单个好友、按标签筛选的群发、分步消息、退订、记录、仪表板 | 无（自行创建表） | 0.2（Exment 7.3.3 及以上版本） | 免费 |
| [销售](/zh/plugin_crm)（ExmentCRM） | 首页、销售管道、商机详情、今天的拜访和跟进、预算与实绩 | 销售包 | 0.1 | 免费 |
| [单据](/zh/plugin_sales)（ExmentSales） | 在左侧输入、在右侧 A4 预览中查看，制作报价单、订单确认书、送货单、发票、收据 | 销售包 | 0.1 | 免费 |
| [资产管理](/zh/plugin_assets) | 资产数量、借出与归还、盘点（QR）、维护期限 | 资产包 | 正在准备公开 | 免费 |
| [申请与审批](/zh/plugin_requests)（ExmentRequests） | 自己的申请状态、审批收件箱（Exment 的工作流）、费用汇总 | 申请包 | 0.1（Exment 7.3.0 及以上） | 免费 |
| [人事](/zh/plugin_hr)（ExmentHR） | 精简项目的名册、员工页面（个人项目只有本人、上级和人事可见）、人事的数量和手续 | 人事包 | 0.1（Exment 7.3.0 及以上） | 免费 |
| [总务](/zh/plugin_ga)（ExmentGA） | 汇总合同、文书、检查、资产维护期限的首页 | 合同管理包、总务包、资产包 | 0.1（Exment 7.3.0 及以上） | 免费 |

## 包（Exment 本体）
| 包 | 包含的内容 | 使用它的业务应用 | 页面 |
| --- | --- | --- | --- |
| 销售包 | 客户、商机、报价、订单、交货、请款、收款、活动 | 销售、单据 | [销售（CRM・SFA）](/zh/feature_sales) |
| 资产包 | 资产、借出、盘点、维护 | 资产管理、总务 | [资产管理包](/zh/pack_asset) |
| 合同管理包 | 合同、续约期限 | 总务 | [合同管理包](/zh/pack_contract) |
| 总务包（Exment 7.4） | 设施和备品的预约、检查计划、申报与更新期限 | 总务 | [总务包](/zh/pack_general) |
| 人事包 | 员工名册、入职和离职手续、待办事项 | 人事 | [人事包](/zh/pack_hr) |
| 申请包 | 签呈、费用报销、出差、付款、休假 | 申请与审批 | [申请与审批包](/zh/pack_request) |

包的安装、更新和恢复方法，请参阅[包](/zh/pack)。

## 同步与对接
| 插件・功能 | 方向 | 可以做的事 | 页面 |
| --- | --- | --- | --- |
| 数据同步（Exment 7.3 本体） | 双向 | 通过连接器把外部服务和表连接起来的通用机制（每 5 分钟、试运行、等待确认） | [数据同步](/zh/sync) |
| kintone 对接（ExmentKintone） | kintone → Exment | 把 kintone 应用的记录导入 Exment 的表 | [kintone 对接](/zh/plugin_kintone) |
| Misoca 导入（ExmentMisoca） | 双向 | 把 Misoca 的客户、品目、报价单、发票、送货单导入销售包。从 Exment 发送到 Misoca | [Misoca 导入](/zh/plugin_misoca) |
| freee（ExmentFreee） | 双向 | 与 freee 会计交换客户和品目，把发票作为销售交易发送，并导入收款状态 | [freee](/zh/plugin_freee) |
| 从 Backlog 导入（项目管理的 ExmentPMBacklog） | Backlog → Exment | 把课题、评论、附件、Wiki、共享文件导入项目管理 | [从 Backlog 导入](/zh/plugin_pm_backlog) |
| 监控告警与资产同步（支持服务台） | 监控 → Exment | 把 Zabbix、Mackerel 等的告警变为工单，把主机变为 IT 资产 | [支持服务台](/zh/plugin_support_desk) |
| 用户与组织（Exment 本体） | 外部 → Exment | 通过 LDAP、Active Directory、OAuth（Microsoft 365 / Entra ID、Google）、SAML，在登录时创建和更新用户（没有组织同步，也没有定时同步） | [SSO 认证设置](/zh/login_sso) |

## 外观与工具
| 插件 | 可以做的事 | 版本 | 页面 |
| --- | --- | --- | --- |
| 企业主题（ExmentThemeCorporate） | 面向公司网站和内部门户的外观（深蓝色、藏青色左侧菜单、两栏的登录画面） | 0.1 | [企业主题](/zh/plugin_theme_corporate) |
| 附件批量下载（ExmentAttachmentExport） | 在数据列表中，把附件按数据分文件夹，汇总成一个 zip | 0.1 | [附件批量下载](/zh/plugin_attachment_export) |

版本是编写本页时（2026 年 12 月）公开的版本。当前安装的版本可以在“管理员设置”→“[插件](/zh/plugin)”中确认。

## 安装方法
### Exment v7.2.1 及以上版本
1. 打开“管理员设置”→“功能管理”。
2. 在“免费官方插件（随 Exment 附带）”一栏中，点击要使用的插件的［使用（安装）］。
3. 在确认画面中点击 OK 后即会安装。有些插件接下来还要在初始设置画面中进行设置（[项目管理](/zh/plugin_pm)等，请参阅各插件的页面）。
4. 设置在“[插件](/zh/plugin)”画面中进行（点击“使用”后，也会显示在插件画面中）。

官方插件随 Exment 一起提供。系统管理员在“管理员设置”→“功能管理”的“[免费官方插件（随 Exment 附带）](/zh/feature)”一栏中点击“使用（安装）”后即可安装。在点击之前，既不会安装，也不会加载。

- Exment 7.2.1 附带的是项目管理（ExmentPM）1.7.15、支持服务台（ExmentITSupport）1.0.9 和 Groupware（ExmentGroupware）0.4.7（软件包 exceedone/exment-plugins-release 7.2.14）。
- 附带的插件会在确认 Exceed One 的签名之后再安装。
- 有新版本时，只会给出提示。用“更新到此版本”更新，用“恢复到上一版本（○○）”恢复。
- 有包含安全修复的新版本时，会通知系统管理员。详情请参阅[功能管理](/zh/feature)。
- Groupware 在安装时会在左侧菜单中创建“邮件”。
- 如果不想等 Exment 更新就使用新版本，请从发布位置下载 zip 以及同名的 .json（版本信息），在同一栏的“安装已下载的版本”中点击［检查并安装］。系统会先检查签名再安装，并保留之前的版本。如果从“插件”画面上传，则不会检查签名，也不会保留之前的版本。
- 更新 Exment 会带来新的附带版本，但正在使用的插件不会自动切换（[更新与附带的官方插件](/zh/update)）。

### 更早版本的 Exment
从 GitHub 的 [Releases](https://github.com/exceedone/exment-plugins/releases) 下载 zip，在“管理员设置”→“[插件](/zh/plugin)”中上传。不要解压（请不要使用绿色的“Code → Download ZIP”）。

### Exment SaaS
在 Exment SaaS（`*.exments.com`）上也一样，租户的系统管理员在“功能管理”中点击“使用”后，会自动完成安装和初始设置。升级到新版本由运营方进行，数据结构的更新等也在那时一并完成。

## 常见问题
| 遇到的问题 | 要检查的地方 |
| --- | --- |
| 没有“免费官方插件”一栏 | Exment 是否为 v7.2.1 及以上。更早的版本请上传 zip |
| 显示“使用了不受信任的密钥签名”“签名不正确” | 从发布位置重新下载同一版本的 zip 和 .json |
| 显示“该版本并不比已安装的版本新” | 要恢复到之前的版本，请使用“恢复到上一版本（○○）” |
| 已经安装，但菜单中不显示、无法打开 | 是否已把使用者加入角色组（各插件页面的“首次设置”） |
| 显示“无法在本站点的 Exment 或 PHP 版本下使用” | 先[更新](/zh/update) Exment，再安装 |

## 相关项目
- [插件](/zh/plugin)
- [功能管理](/zh/feature)

## 下一页
[项目管理](/zh/plugin_pm)
