# 登录设置（SSO）
本页说明 Exment 登录设置中的单点登录（SSO）。面向系统管理员。  
SSO 是让用户可以用外部服务（Google、Microsoft 365、公司内部的认证服务器等）的账号登录 Exment 的机制。

- 可以使用的登录方式，请参阅下面的“登录方式”。
- 添加提供商的步骤，请参阅下面的“登录设置的管理方法”。

## 登录方式
Exment 除了标准的登录之外，还可以使用几种登录方式。

| 方式 | 登录的方法 | 主要用途 | 设置页面 |
|---|---|---|---|
| 标准 | 用登记在 Exment 中的用户和密码登录 | 不使用其他认证机制时 | [登录设置](/zh/login_setting) |
| OAuth | 在登记的提供商（Google 等）的画面中登录 | 使用 Google、Microsoft 365 等账号时 | [单点登录（OAuth）](/zh/login_oauth) |
| SAML | 在登记的提供商（Keycloak 等）的画面中登录 | 公司内部有认证服务器（IdP）时 | [单点登录（SAML）](/zh/login_saml) |
| LDAP | 在 Exment 的登录页面输入 LDAP（Active Directory 等）的 ID 和密码 | 使用公司内部 Active Directory 的 ID 和密码时 | [登录设置（LDAP）](/zh/login_ldap) |

在 OAuth 和 SAML 中，登录画面显示在提供商一侧。在 LDAP 中，Exment 会把在 Exment 登录画面中输入的 ID 和密码拿到 LDAP 服务器上核对。

<svg class="flow" viewBox="0 0 760 250" role="img" aria-label="SSO 登录流程图">
<title>OAuth 和 SAML 从 Exment 的登录按钮转到提供商的画面，登录后返回 Exment。LDAP 由 Exment 把 ID 和密码拿到 LDAP 服务器上核对。无论哪种方式，都会先查找或创建 Exment 的用户，然后再登录</title>
<defs><marker id="so1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="90" width="150" height="70" rx="8"/><text x="85" y="116">Exment 的</text><text x="85" y="138">登录画面</text>
<rect class="box" x="230" y="20" width="200" height="70" rx="8"/><text x="330" y="46">提供商的画面</text><text class="sub" x="330" y="68">OAuth・SAML</text>
<rect class="box" x="230" y="160" width="200" height="70" rx="8"/><text x="330" y="186">LDAP 服务器</text><text class="sub" x="330" y="208">由 Exment 核对</text>
<rect class="box main" x="500" y="90" width="250" height="70" rx="8"/><text x="625" y="116">查找 Exment 的用户</text><text class="sub" x="625" y="138">没有则创建（新建用户）</text>
<path class="line" marker-end="url(#so1)" d="M160 110C195 110 195 55 228 55"/>
<path class="line" marker-end="url(#so1)" d="M160 140C195 140 195 195 228 195"/>
<path class="line" marker-end="url(#so1)" d="M430 55C470 55 470 110 498 110"/>
<path class="line" marker-end="url(#so1)" d="M430 195C470 195 470 140 498 140"/>
<text class="sub" x="195" y="80">按钮</text>
<text class="sub" x="195" y="178">ID・密码</text>
</svg>

### 标准
在 Exment 的数据库中登记用户并设置密码，用这个用户和密码登录的方式。  


### OAuth
用 OAuth 形式的单点登录来登录的方式。  
点击登录按钮后，会转到事先登记的提供商的登录画面，在那里登录。  

- [单点登录（OAuth）](/zh/login_oauth)
  
※提供商示例：  

- Google
- Facebook
- Office365（Microsoft 365）


### SAML
用 SAML 形式的单点登录来登录的方式。  
点击登录按钮后，会转到事先登记的提供商的登录画面，在那里登录。  
  
- [单点登录（SAML）](/zh/login_saml)
  
※提供商示例：  

- OpenAM
- Keycloak
- ADFS


### LDAP
用 LDAP 形式登录的方式。  
在 Exment 的登录页面输入 ID 和密码并点击登录按钮后，会用 LDAP 进行认证，并导入用户信息。  
可以启用的 LDAP 登录设置只有 1 个。
  
- [登录设置（LDAP）](/zh/login_ldap)
  
※提供商示例：  

- Active Directory


## 用户与组织的同步
这里汇总说明用 OAuth（Microsoft 365、Entra ID、Google 等）、SAML、LDAP（Active Directory）登录时，Exment 的用户如何创建、如何更新。没有按固定时间与其他服务的用户和组织同步的机制。

### 哪些内容按什么方向同步
| 其他服务 | 方向 | Exment | 时机 |
| --- | --- | --- | --- |
| 用户（名字、邮件地址等映射了的项目） | → | 用户 | 登录时。“新建用户”为 YES 时，会创建不存在的人。“更新用户信息”为 YES 时，从第二次登录起每次登录都会更新 |
| 头像 | → | 登录用户的头像 | 创建时，以及“更新用户信息”为 YES 时 |
| （无） | → | 角色组 | 只在新建用户时，加入“角色组设置”中的角色组。之后不会更改 |
| 组织、组、所属 | — | 组织 | 不同步 |

不会从 Exment 向其他服务写入任何内容。

### 间隔与手动运行
- 只在该用户登录时运行。没有按固定时间运行的机制（目录同步、SCIM）。
- 不登录的人的信息不会更新。

### 冲突与删除时
- “更新用户信息”为 YES 时，会用其他服务的值覆盖在 Exment 中修改的值。为 NO 时，创建之后保持 Exment 的值。
- 即使在其他服务中删除或停用了用户，Exment 的用户也会保留。该用户将无法通过 SSO 登录，但用密码登录和 API 密钥有时仍然有效。对于离职的人，请也在 Exment 中停用或删除其登录用户。
- 组织请通过[数据导入](/zh/data_import_export)或[用 API 更改组织和角色组的成员](/api_members)从其他系统导入。

### 停止方法与日志
- 把登录设置“禁用”后，该方式的登录以及用户的创建和更新都会停止。已创建的用户会保留。
- 创建用户的情况以及登录的成功与否，会记录在日志管理的登录记录中。

### 密钥与权限
- 每种方式都需要相应的值：客户端 ID 和密钥（OAuth）、IdP 的证书（SAML）、绑定用户和密码（LDAP）。这些值请按各方式页面的步骤，在其他服务的管理画面中创建。
- 可以使用登录设置画面的是系统管理员。

## 登录设置的管理方法
1. 以系统管理员身份，打开左侧菜单的“管理员设置”→“登录设置”（URL 是 `http(s)://(ExmentのURL)/login_setting`）。
2. 点击右上角的［＋新建］。
3. 在“登录类型”中选择“OAuth 认证”“SAML 认证”“LDAP 认证”中的一个。保存后无法更改。
4. 在“登录设置显示名称”中，输入用于在列表中识别的名称。
5. 输入各方式的项目（提供商、客户端 ID、证书、服务器等）。输入内容请参阅各方式的页面。
    - [单点登录（OAuth）](/zh/login_oauth)
    - [单点登录（SAML）](/zh/login_saml)
    - [登录设置（LDAP）](/zh/login_ldap)
6. 设置“用户设置”。

    | 项目 | 内容 |
    | --- | --- |
    | 账户搜索列 | 与从提供商收到的值进行核对的 Exment 用户列。从用户表的唯一列（邮件地址、用户代码等）中选择。初始值为邮件地址 |
    | 新建用户 | YES：不存在于 Exment 中的用户登录时，创建该用户。NO：需要事先在 Exment 中创建用户 |
    | 角色组设置 | “新建用户”为 YES 时显示。为新建的用户初始设置的角色组 |
    | 更新用户信息 | YES：每次登录时，用提供商的值更新 Exment 的用户信息 |

7. 在“登录按钮设置”中，设置登录画面中显示的按钮的名称和颜色（OAuth、SAML）。
8. 点击［提交］保存。此时还没有启用。
9. 点击编辑画面右上角的［登录测试］，确认可以登录。
10. 点击［启用］后，即可在登录画面中使用。

> ※URL 按不带前缀的形式书写。用 v8.0 的设置画面新安装的站点，请加上 `/app`（例：`http(s)://(ExmentのURL)/app/login_setting`）。v7.2.1 之前安装的站点，请加上 `/admin`（例：`http(s)://(ExmentのURL)/admin/login_setting`）。用 v7.2.1〜v7.3 安装的站点，按原样使用。升级不会改变 URL。详情请参阅[更改或删除 URL 中包含的“admin”](/zh/additional_prefix)。

- v7.0 以前，要把“登录设置”加到菜单中。  
打开“管理员设置” > “菜单”页面，选择菜单类型“系统菜单”。对象中会出现“登录设置”，请选择并保存。  
※v7.0 以前，“登录设置”在默认设置下不显示在菜单中。

![登录设置列表](../img/login/login_setting4.png)  
  

### SSO 设置
这是 SSO 整体的设置。位于“登录设置”画面的“详细设置”中。  
※只在有 1 个以上已启用的 SSO 时显示。

#### 显示默认登录
设为 YES 后，会显示使用 Exment 的 ID 和密码的登录表单和登录按钮。  
※只想让用户用 SAML、OAuth 登录时，请设为 NO。输入用户 ID 和密码的默认登录表单将不再显示。

![SSO 登录画面](../img/quickstart/sso1.png)


#### 重定向到 SSO 登录
设为 YES 后，用户打开登录画面时，不显示 Exment 的登录页面，而是直接转到 SSO 的登录页面。  
※只在“显示默认登录”设为 NO 时才显示此项目。只在 SAML、OAuth 的提供商合计只有 1 个时有效。

#### 允许登录的域名
要限制允许登录的域名时输入。有多个时，请用换行分隔输入。  
输入的域名以外的用户登录时，会出现错误。  

例：只允许公司内部 `example.co.jp` 的账号时，输入 `example.co.jp`。


### 停用 SSO 登录设置
因为某种原因想强制停用 SSO 登录的设置时，请进行下面的设置。  
在 SSO 设置有误、谁都无法登录等情况下使用。

- 打开项目文件夹的“.env”文件，按下面这样追加。  
※设置文件的修改方法请参阅[设置值一览](/zh/config)。

~~~
EXMENT_CUSTOM_LOGIN_DISABLED=true
~~~

进行这个设置后，登录画面会显示普通的 ID 和密码的登录表单。修改完成后，请删除这一行。


### 关于 SSO 登录时的验证
用 SSO 登录时，会按下面的规则检查（验证）从提供商收到的用户信息（以下称“提供商用户”）。  

- 用户表中设为“必填”的列的信息没有包含在提供商用户中时，会出错。
- SSO 设置中“新建用户”为 YES，并且第一次登录 Exment 时，按 Exment 的用户表的设置（可用字符设置、字符串的长度等）检查。
- SSO 设置中“更新用户信息”为 YES，并且用已经登记在 Exment 中的用户登录时，也按 Exment 的用户表的设置（可用字符设置、字符串的长度等）检查。

出错时，会把原因显示在画面上。日志文件中也会输出原因。


### 其他
- 从低于 v3.3.0 的版本更新到 v3.3.0 以上时，用用户代码中包含“点（.）”的提供商登录，可能会出错。  
这时请按下面的步骤修改。
    - 在“用户”表的“自定义列设置”中，打开“用户代码”列的编辑画面。
    - 在“可用字符”选项中勾选“点”并保存。


- 初始设置中，即使在登录状态下关闭浏览器，在经过一定时间（120 分钟）之前，登录状态仍然保持。  
可以设置为关闭浏览器时自动退出登录。请打开“.env”文件，按下面这样追加。  
※设置文件的修改方法请参阅[设置值一览](/zh/config)。

~~~
EXMENT_SESSION_EXPIRE_ON_CLOSE=true
~~~

## 常见问题
| 症状 | 要确认的事项 |
| --- | --- |
| 登录画面中不显示 SSO 的按钮 | 是否点击了［启用］。列表中的“启用”是否为 YES |
| 显示“尚未设置执行（方式）所需的库” | 各方式页面中 `composer require` 的步骤（[SAML](/zh/login_saml)、[LDAP](/zh/login_ldap)、[OAuth](/zh/login_oauth)） |
| 已在提供商处登录，但在 Exment 中出错 | “新建用户”为 NO，并且 Exment 中不存在该用户。或者不满足[关于 SSO 登录时的验证](#关于-sso-登录时的验证)的规则 |
| 其他公司的账号也能登录 | 设置[允许登录的域名](#允许登录的域名) |
| SSO 设置有误，谁都无法登录 | [停用 SSO 登录设置](#停用-sso-登录设置) |
| 无法启用第二个 LDAP | 可以启用的 LDAP 只有 1 个。请先禁用其他 LDAP |

## 下一页
- [单点登录（OAuth）](/zh/login_oauth)
- [单点登录（SAML）](/zh/login_saml)
- [登录设置（LDAP）](/zh/login_ldap)
- [两步验证 系统设置](/zh/login_2factor_setting)
