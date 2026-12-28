# Login settings (SSO)
Of the settings for logging in to Exment, this page is about single sign-on (SSO). It is for system administrators.  
SSO lets users log in to Exment with the account of another service (Google, Microsoft 365, your company's identity server and so on).

- The login methods you can use are in "Login method" below.
- The steps for adding a provider are in "Login setting management method" below.

## Login method
Besides the standard login, Exment has several login methods.

| Method | What kind of login | Use it when | Setting page |
|---|---|---|---|
| Standard | Log in with a user and password registered in Exment | You use no other sign-in system | [Login settings](/login_setting) |
| OAuth | Log in on the screen of a provider registered in advance (Google and so on) | Users have Google, Microsoft 365 or similar accounts | [Single sign-on (OAuth)](/login_oauth) |
| SAML | Log in on the screen of a provider registered in advance (Keycloak and so on) | Your company has an identity provider (IdP) | [Single sign-on (SAML)](/login_saml) |
| LDAP | Enter the ID and password of LDAP (Active Directory and so on) on the login page of Exment | Users should use their Active Directory ID and password | [Login settings (LDAP)](/login_ldap) |

With OAuth and SAML, the login screen is on the provider's side. With LDAP, Exment checks the ID and password entered on its own login page against the LDAP server.

<svg class="flow" viewBox="0 0 760 250" role="img" aria-label="How an SSO login goes">
<title>With OAuth and SAML, the login button of Exment moves to the provider's page, and after the login it comes back to Exment. With LDAP, Exment checks the ID and password with the LDAP server. In every case Exment then finds the user, or makes one</title>
<defs><marker id="so1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="90" width="150" height="70" rx="8"/><text x="85" y="116">Exment</text><text x="85" y="138">login page</text>
<rect class="box" x="230" y="20" width="200" height="70" rx="8"/><text x="330" y="46">Provider's page</text><text class="sub" x="330" y="68">OAuth, SAML</text>
<rect class="box" x="230" y="160" width="200" height="70" rx="8"/><text x="330" y="186">LDAP server</text><text class="sub" x="330" y="208">Exment asks it</text>
<rect class="box main" x="500" y="90" width="250" height="70" rx="8"/><text x="625" y="116">Find the Exment user</text><text class="sub" x="625" y="138">or make one (Create User)</text>
<path class="line" marker-end="url(#so1)" d="M160 110C195 110 195 55 228 55"/>
<path class="line" marker-end="url(#so1)" d="M160 140C195 140 195 195 228 195"/>
<path class="line" marker-end="url(#so1)" d="M430 55C470 55 470 110 498 110"/>
<path class="line" marker-end="url(#so1)" d="M430 195C470 195 470 140 498 140"/>
<text class="sub" x="195" y="80">button</text>
<text class="sub" x="195" y="178">ID, password</text>
</svg>

### Standard
You register a user in the database of Exment, set a password, and log in with that user and password.  


### OAuth
You log in by single sign-on of the OAuth type.  
When you press the login button, the login screen of the provider registered in advance opens, and you log in there.  

- [Single sign-on (OAuth)](/login_oauth)
  
Examples of providers:  

- Google
- Facebook
- Office365 (Microsoft 365)


### SAML
You log in by single sign-on of the SAML type.  
When you press the login button, the login screen of the provider registered in advance opens, and you log in there.  
  
- [Single sign-on (SAML)](/login_saml)
  
Examples of providers:  

- OpenAM
- Keycloak
- ADFS


### LDAP
You log in by LDAP.  
When you enter the user information in the ID and password fields on the login page of Exment and press the login button, the user is authenticated by LDAP and the user information is taken in.  
Only one LDAP login setting can be active at a time.
  
- [Login settings (LDAP)](/login_ldap)
  
Example of a provider:  

- Active Directory


## Sync of users and organizations
This section explains how Exment users are made and updated when people log in with OAuth (Microsoft 365, Entra ID, Google and others), SAML or LDAP (Active Directory). There is no way to sync with the users and organizations of other services at set times.

### What is synced in which direction
| Other service | Direction | Exment | When |
| --- | --- | --- | --- |
| Users (name, email address and other mapped fields) | → | Users | At login. When "Create User" is YES, users who are not there are made. When "Update User Info" is YES, the user is updated at every login from the second one |
| Avatar | → | Avatar of the login user | When the user is made, and when "Update User Info" is YES |
| (none) | → | Role groups | Only when a user is newly made, the user is put in the role groups of "Role Setting". They are not changed later |
| Organizations, groups, departments | — | Organizations | Not synced |

Nothing is written from Exment to the other service.

### Interval and running by hand
- It runs only when that person logs in. There is no way to run it at set times (directory sync, SCIM).
- The information of people who do not log in is not updated.

### When changes collide, and when things are deleted
- When "Update User Info" is YES, the values of the other service overwrite the values changed in Exment. When it is NO, the Exment values stay after the user is made.
- Even if a user is deleted or stopped in the other service, the Exment user stays as it is. That person can no longer log in by SSO, but login with a password and API keys may still remain. For people who left, also stop or delete the login user in Exment.
- Put organizations in from other systems with [Data import](/data_import_export) or [API for the members of organizations and role groups](/api_members).

### How to stop it, and the log
- When you "Deactivate" a login setting, login by that method and the making and updating of users stop. The users already made stay.
- When a user is made, and whether each login succeeded, are kept in the login records of the log management.

### Keys and permissions
- Each method needs a client ID and secret (OAuth), the certificate of the IdP (SAML), or the bind user and password (LDAP). Make the values on the admin screen of the other service, following the steps on the page of each method.
- System administrators can use the login setting screen.

## Login setting management method
1. As a system administrator, open "Settings: Users & Permissions" ("Admin Setting" on sites used since older versions) → "Login Setting" in the left menu (the URL is `http(s)://(Exment URL)/login_setting`).
2. Press "+ New" at the top right.
3. In "Login Type", choose "OAuth", "SAML" or "LDAP". It cannot be changed after you save.
4. In "Login Setting Display Name", enter a name to tell it apart in the list.
5. Enter the items of the method (provider, client ID, certificates, server and so on). See the page of each method:
    - [Single sign-on (OAuth)](/login_oauth)
    - [Single sign-on (SAML)](/login_saml)
    - [Login settings (LDAP)](/login_ldap)
6. Decide the "User Setting".

    | Item | What it does |
    | --- | --- |
    | Account Search Column | Which column of the user table is used to find the Exment user from the value the provider returns. You choose from the unique columns (email, user code and so on); the default is the email |
    | Create User | YES: when someone who is not in Exment logs in, the user is made. NO: make the users in Exment beforehand |
    | Role Setting | Shown when "Create User" is YES. The role groups that a new user gets from the start |
    | Update User Info | YES: at every login, the Exment user information is updated with the provider's values |

7. In "Login Button Setting", decide the name and colors of the button on the login page (OAuth, SAML).
8. Click "Save" to save. The login is not active yet.
9. On the edit screen, press "Login Test" at the top right and check that the login works.
10. Press "Activate". Now the login can be used on the login page.

> Note: the URLs are for the default without "/admin" (a site newly installed with v7.2.1 or later). If `ADMIN_ROUTE_PREFIX` in `.env` has a value (a site installed with an older version has "admin"), add it after the URL of the site (e.g. `http(s)://(Exment URL)/admin/login_setting`). For details, see [Change / delete "admin" included in URL](/additional_prefix).

- In v7.0 and earlier, add "Login Setting" to the menu.  
Open the "Settings: Data & Screens" → "Menu" page and select the menu type "System Menu". "Login Setting" appears as a target; select it and save.  
Note: in v7.0 and earlier, "Login Setting" is not shown in the menu by default.

![Login setting list](img/login/login_setting4.png)  
  

### SSO settings
The settings of SSO as a whole. They are in "Detail Setting" on the "Login Setting" screen.  
Note: shown only when there is at least one active SSO.

#### Show default login
When YES, the login form that uses the ID and password of Exment, and the login button, are shown.  
Note: if you want users to log in by SAML or OAuth only, set it to NO. The default login form for entering the user ID and password is no longer shown.

![SSO login screen](img/quickstart/sso1.png)


#### Redirect to SSO login
When YES, a user who opens the login screen moves directly to the login page of SSO, without the login page of Exment being shown.  
Note: this item appears only when "Show Default Login" is NO. It works when there is only one provider in total by SAML and OAuth.

#### Login allowed domain
Enter this when you want to decide the domains that are allowed to log in. If there are several, enter them separated by line breaks.  
When a user of a domain other than the ones entered logs in, an error appears.  

Example: to allow only the accounts of the company's `example.co.jp`, enter `example.co.jp`.


### Disable SSO login settings
If, for some reason, you want to turn the SSO login settings off by force, make the following setting.  
Use it when a wrong SSO setting stops everyone from logging in.

- Open the ".env" file in the folder of the project and add the following.  
Note: see [Setting value list](/config) for how to edit the setting file.

~~~
EXMENT_CUSTOM_LOGIN_DISABLED=true
~~~

With this setting, the ordinary login form with ID and password is shown on the login screen. When you have fixed the setting, remove the line.


### About validation at SSO login
At an SSO login, the user information received from the provider (the "provider user" below) is checked (validated) by the following rules.  

- When the information of a column that is "Required" in the user table is not in the provider user, it is an error.
- When "Create User" is YES in the SSO setting and the user logs in to Exment for the first time, it is checked with the settings of the user table of Exment (the available characters setting, the string length and so on).
- When "Update User Info" is YES in the SSO setting and a user already registered in Exment logs in, it is also checked with the settings of the user table of Exment (the available characters setting, the string length and so on).

When there is an error, its cause is shown on the screen. The cause is also written to the log file.


### Other
- After an update from a version lower than v3.3.0 to v3.3.0 or higher, logging in with a provider whose user code contains a "dot (.)" can end in an error.  
In that case, fix it as follows.
    - In "Column Detail Setting" of the "User" table, open the edit screen of the "User Code" column.
    - In the "Available Characters" option, check "Dot" and save.


- With the first settings, even if you close the browser while logged in, you stay logged in until a certain time (120 minutes) has passed.  
You can have users logged out automatically when the browser is closed. Open the ".env" file and add the following.  
Note: see [Setting value list](/config) for how to edit the setting file.

~~~
EXMENT_SESSION_EXPIRE_ON_CLOSE=true
~~~

## Common problems
| Problem | Where to look |
| --- | --- |
| No SSO button on the login page | Did you press "Activate"? Is "Active Flg" YES in the list? |
| "The library to execute ... is not set" appears | The `composer require` step on the page of the method ([SAML](/login_saml), [LDAP](/login_ldap), [OAuth](/login_oauth)) |
| The provider login works, but Exment shows an error | "Create User" is NO and the user is not in Exment, or the data does not pass [About validation at SSO login](#about-validation-at-sso-login) |
| Accounts of other companies can log in too | Enter the [Login allowed domain](#login-allowed-domain) |
| A wrong SSO setting stops all logins | [Disable SSO login settings](#disable-sso-login-settings) |
| A second LDAP cannot be activated | Only one LDAP can be active. Deactivate the other one first |

## Next
- [Single sign-on (OAuth)](/login_oauth)
- [Single sign-on (SAML)](/login_saml)
- [Login settings (LDAP)](/login_ldap)
- [Two-factor authentication system settings](/login_2factor_setting)
