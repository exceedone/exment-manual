# Login settings
This page sets the rules for logging in to Exment. It is for system administrators.  
On the "Login Setting" screen you set the password rules (password policy), the look of the login page, two-factor authentication and SSO (logging in with the account of another service).  
How to reset a password by a command is also on this page.

> For SSO (OAuth, SAML, LDAP), see [Login settings (SSO)](/login_sso).

## Choose how users log in
| When | Use | Setting page |
| --- | --- | --- |
| Users log in with a user and password registered in Exment | The standard login (works from the start) | [Password policy settings](#password-policy-settings) on this page |
| Users log in with a Google or Microsoft account | OAuth | [Single sign-on (OAuth)](/login_oauth) |
| Users log in through your company's identity server (Keycloak, ADFS and so on) | SAML | [Single sign-on (SAML)](/login_saml) |
| Users log in with their Active Directory ID and password | LDAP | [Login settings (LDAP)](/login_ldap) |
| Users enter one more code after the password | Two-factor authentication (with standard and LDAP) | [Two-factor authentication system settings](/login_2factor_setting) |

A login goes like this.

<svg class="flow" viewBox="0 0 760 290" role="img" aria-label="How a login goes">
<title>From the login page, standard and LDAP use an ID and password, then two-factor authentication only when it is used. OAuth and SAML log in on the provider's page and come back, without two-factor authentication. Both end in Exment</title>
<defs><marker id="ls1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="110" width="140" height="70" rx="8"/><text x="80" y="136">Login page</text><text class="sub" x="80" y="158">/auth/login</text>
<rect class="box" x="200" y="30" width="180" height="64" rx="8"/><text x="290" y="54">ID and password</text><text class="sub" x="290" y="76">standard, LDAP</text>
<rect class="box" x="430" y="30" width="150" height="64" rx="8"/><text x="505" y="54">Two-factor</text><text class="sub" x="505" y="76">only when used</text>
<rect class="box" x="200" y="196" width="180" height="64" rx="8"/><text x="290" y="220">Provider's page</text><text class="sub" x="290" y="242">OAuth, SAML</text>
<rect class="box main" x="620" y="110" width="130" height="70" rx="8"/><text x="685" y="136">Use Exment</text><text class="sub" x="685" y="158">dashboard</text>
<path class="line" marker-end="url(#ls1)" d="M150 132C176 132 176 62 198 62"/>
<path class="line" marker-end="url(#ls1)" d="M150 158C176 158 176 228 198 228"/>
<path class="line" marker-end="url(#ls1)" d="M380 62H428"/>
<path class="line" marker-end="url(#ls1)" d="M580 62C604 62 604 132 618 132"/>
<path class="line" marker-end="url(#ls1)" d="M380 228C560 228 600 228 610 190L618 166"/>
<text class="sub" x="500" y="246">no two-factor step</text>
</svg>

## Two-step certification
Exment supports two-factor authentication.  
After you enter your user information and log in, you enter the code that arrived by email or the code shown in Google Authenticator, and then you can use Exment.  
Note: two-factor authentication can be used when the login method is "Standard" or "LDAP". When users log in with OAuth or SAML, the two-factor screen does not appear.

- [Two-factor authentication system settings](/login_2factor_setting)
- [Login (two-factor authentication)](/login_2factor)


## Login setting management method
1. Log in as a system administrator.
2. Open "Settings: Users & Permissions" ("Admin Setting" on sites used since older versions) → "Login Setting" in the left menu.  
   The URL is `http(s)://(Exment URL)/login_setting`.

> Note: the URLs are for the default without "/admin" (a site newly installed with v7.2.1 or later). If `ADMIN_ROUTE_PREFIX` in `.env` has a value (a site installed with an older version has "admin"), add it after the URL of the site (e.g. `http(s)://(Exment URL)/admin/login_setting`). For details, see [Change / delete "admin" included in URL](/additional_prefix).

- In v7.0 and earlier, "Login Setting" is not in the menu at first. To add it to the menu, open the "Admin Setting" > "Menu" page and select the menu type "System Menu". "Login Setting" appears as a target; select it and save.

![Login setting list](img/login/login_setting4.png)  

The "Login Setting" screen has these parts.

| Part of the screen | What you do there |
| --- | --- |
| The list at the top | The SSO providers (OAuth, SAML, LDAP). Add one with "+ New" at the top right ([Login settings (SSO)](/login_sso)) |
| "Detail Setting" | Password policy, login page setting and SSO setting (explained below) |
| "Two-Step Authentication" | Shown only when two-factor authentication is turned on in `.env` ([Two-factor authentication system settings](/login_2factor_setting)) |

After you change "Detail Setting", press "Save" in that box to save.


### Password policy settings
Decide the rules for login passwords.   

![Password policy setting screen](img/system_setting/system_setting_password.png)  

#### Complex password
- If YES, a password must be 12 characters or longer and contain at least three kinds of characters (upper-case letters, lower-case letters, digits, symbols).
- The default is "NO".

#### Effective days
- After the set number of days, the password change screen appears at the next login. Change the password and log in again.
- If you set "0", passwords never expire.
- The default is "0".

#### Have the password changed when logging in for the first time
- If YES, the screen for changing the password appears when a user logs in for the first time.
- It applies to users added, and users whose password was reset, after you set YES.
- Users added before you set YES are not affected.
- The default is "NO".

#### Number of password history records
- Stops users from using recent passwords again. If the new password is the same as one of the last passwords (as many as this number), it is an error.
- If you set "0", old passwords are not compared. Even with 0, a user cannot change to the password they use now.
- The default is "0".

#### Password length (v7.3.0 and later)
- A password has 8 to 64 characters. The maximum length is 64 from v7.3.0 (it was 32). Long pass phrases can be used.
- The length and the usable characters can be changed in `.env`. See "Password" in the [list of settings](/config).

#### Initial values for a new site (v7.3.0 and later)
- When `.env` has `EXMENT_PASSWORD_POLICY_NEW_SITE=true`, a newly created site starts with these settings.
    - Complex password: YES
    - Have the password changed when logging in for the first time: YES
    - Number of password history records: 5
- The effective days stay "0".
- A site that already exists is not changed. You can change them later on this screen.

#### Note

- <span class="small">"Complex Password" and "Number of Password History" are used when users decide their password themselves, on the user setting screen, the password reset screen and so on. They do not apply when a system administrator decides the password.</span>

### Login page setting
Change the look of the login page.

| Item | What it is |
| --- | --- |
| Background Color | The background colour of the login page |
| Background Image | An image shown behind the login page |
| Background Image Type | "Repeat" or "Display image size fix to page" |

### SSO setting
Shown only when there is at least one SSO provider. It holds "Show Default Login", "Redirect SSO Login" and "Accept Domain".  
See [Login settings (SSO)](/login_sso#sso-settings).


### Logins from a new place (v7.3.0 and later)
Tells the user when a login comes from an IP address that is not usual.

- **Tell the user of a login from a new IP address**
    - When YES, the user gets a notification if the IP address was not used for a login of the same user in the last 90 days.
    - The first login of a user is not told.
    - The initial value is "NO".
- **Also send a mail**
    - Shown when "Tell the user of a login from a new IP address" is YES. When YES, the notice is also sent to the mail address of the user.
    - The initial value is "NO".

> When you use Exment behind a load balancer or a reverse proxy, set `ADMIN_TRUST_PROXY_IPS` in `.env`. If not, the recorded IP address is the proxy's. See [Settings when using a reverse proxy](/additional_reverse_proxy).


### My login history (v7.3.0 and later)
Users can check their own logins. "My login history" is shown under the Login User Setting (the user menu at the top right → "Login User Setting").

- The latest 20 logins of your own account are shown.
- You can see the date and time, the result, the IP address and the browser.
- If there is a login you do not know, change your password and tell the system administrator.


### Other
- After an update from a version lower than v3.3.0 to v3.3.0 or higher, logging in with a provider whose user code contains a "dot (.)" can end in an error.  
In that case, fix it as follows.
    - In "Column Detail Setting" of the "User" table, open the edit screen of the "User Code" column.
    - In the "Available Characters" option, check "Dot" and save.


- With the first settings, even if you close the browser while logged in, you stay logged in until a certain time (120 minutes) has passed.  
From v3.6.0, you can have users logged out automatically when the browser is closed. Open the ".env" file and add the following.  
Note: see [Setting value list](/config) for how to edit the setting file.

~~~
EXMENT_SESSION_EXPIRE_ON_CLOSE=true
~~~

- After 5 wrong passwords in a row, that user name cannot log in from that place for 60 minutes. Change the number and the time with `EXMENT_MAX_ATTEMPTS` and `EXMENT_DECAY_MINUTES` in `.env`; `EXMENT_THROTTLE=false` turns this off (see [Setting value list](/config)).


## Password reset command
You can reset the password of a user by a command. It also brings back a system administrator who can no longer log in on the screen.

- Log in to the server and run the following command in the Exment folder.

~~~
php artisan exment:resetpassword --email=foobar@test.com --password=P@ssw0rd!
~~~

- This command sets the password "P@ssw0rd!" for the user whose email address is "foobar@test.com".


### Command arguments

```
exment:resetpassword {--id=} {--email=} {--user_code=} {--password=} {--random=0} {--send=0} {--reset_first_login=0}
```

#### Arguments: User specified
One of the following is required. When several are given, the user is looked up in the order id > email > user_code.

| Argument | What it is |
| --- | --- |
| `--id` | The ID of the target user (the ID of the data in the user table) |
| `--email` | The email address of the target user |
| `--user_code` | The user code of the target user |

#### Arguments: Password
Give either "password" or "random=1". When both are given, "password" takes priority.

| Argument | What it is |
| --- | --- |
| `--password` | The new password |
| `--random` | 1 makes a random password. 0 if not given |

#### Arguments: Optional

| Argument | What it is |
| --- | --- |
| `--send` | 1 sends the new password to the user by email. 0 if not given |
| `--reset_first_login` | 1 shows the password change screen the next time the user logs in. 0 if not given |

Even without `--reset_first_login`, if "Change Password at First Login" is YES in the login settings, the password change screen appears at the user's first login.

### Notices
- When "random=1" is given and "send=1" is not, the new password is shown on the console after the reset.


### Command execution example

~~~
# Example: reset for the user with id 1, giving the password
php artisan exment:resetpassword --id=1 --password=P@ssw0rd!

# Example: set a random password for the user with user code "user1" and send an email
php artisan exment:resetpassword --user_code=user1 --random=1 --send=1

# Example: set a random password for the user with email address "foobar@test.com"
php artisan exment:resetpassword --email=foobar@test.com --random=1
Executed password reset. A new password is : XXXXXXXXXX #The new password is shown on the console
~~~

## Common problems
| Problem | Where to look |
| --- | --- |
| The password is lost and nobody can log in | Set the system administrator's password again with the [password reset command](#password-reset-command) |
| After several wrong tries, even the right password does not work | Wait and try again (60 minutes by default). See `EXMENT_MAX_ATTEMPTS` and `EXMENT_DECAY_MINUTES` in [Other](#other) |
| A new password is refused | Check "Complex Password" and "Number of Password History" |
| The "Two-Step Authentication" box is missing | Is `EXMENT_LOGIN_USE_2FACTOR=true` in `.env`? ([Two-factor authentication system settings](/login_2factor_setting)) |
| A wrong SSO setting stops all logins | [Disable SSO login settings](/login_sso#disable-sso-login-settings) |

## Next
- [Login settings (SSO)](/login_sso)
- [Two-factor authentication system settings](/login_2factor_setting)
