# 企业主题（ExmentThemeCorporate・官方插件）
面向公司网站或内部门户的站点外观（主题）。免费。

※正在准备公开（0.1.0）。公开后，和其他官方插件一样，可以从“功能管理”的“免费官方插件”和 [GitHub 的 Releases](https://github.com/exceedone/exment-plugins/releases) 加入（[官方插件与包一览](/zh/plugin_official)）。

- 名称：Exment Plugin Theme Corporate（企业）。内部名称为 `ExmentThemeCorporate`，类型为主题。
- 源代码：[exceedone/exment-plugins（theme-corporate）](https://github.com/exceedone/exment-plugins/tree/main/theme-corporate)
- 正在开发中（0.1.0）。

## 可以做的事
- 深蓝色、藏青色的左侧菜单、带有强调色细线的白色页眉。
- 公司页脚：站点名称、年份、链接（`theme.json` 的 `settings.footer_links`）。
- 两栏的登录页面：左侧是插图，右侧是输入。在手机上，插图变为上方的横条。
- 在深色模式下也保持主题的颜色。

## 运行要求
- Exment 7.3.3 及以上版本。功能管理中“将菜单分为业务和管理”为开启。

## 安装方法
1. 加入插件（[官方插件与包一览](/zh/plugin_official)）。
2. 在“外观”中选择“企业 (Corporate)”。

## 可以修改的内容
| 文件 | 内容 |
| --- | --- |
| `theme.json` | 父主题（standard）、颜色（`variables`）、样式表（`css`）、页脚的链接（`settings`） |
| `views/admin/partials/footer.blade.php` | 公司页脚 |
| `assets/corporate.css` | 页眉、左侧菜单、页脚、登录页面 |
| `assets/login.svg` | 登录页面的插图 |

要按公司调整颜色或链接时，修改这些文件后重新加入 zip。

## 相关项目
- [官方插件与包一览](/zh/plugin_official)
