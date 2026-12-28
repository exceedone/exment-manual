# Single sign-on (LDAP)
How to set up single sign-on (SSO) with LDAP.  
In Exment, you can add single sign-on in the [Login Setting](/login_setting). Once it is added, users can log in with the ID and password of the provider (here, the LDAP server), and you do not have to manage a login password only for Exment.

Do the settings in these two steps, in order.

1. **Prepare the server** (install the PHP extension and the library) … "Server and provider settings"
2. **Settings on the screen** (add the provider on the login setting screen) … "On-screen settings"

#### Important point
- **This manual is for those who are familiar with LDAP. For how to set up each provider, please refer to their documents.**


## Server and provider settings
Before you add a provider on the login setting screen, you need to run commands on the server to install the extension.

### For Windows

1. Open the php.ini file.  
※The place of the php.ini file depends on how the server was installed.

2. Add the following.

```
extension=ldap
```

3. Restart PHP.

4. Run the following command.

```
composer require directorytree/ldaprecord
```
※This is the library used in Exment v7.0.0 or later. If you use Exment v6.x or lower, run "composer require adldap2/adldap2-laravel" instead.  


### For Linux

> A package has to be added, so this may not be possible on a rental server and the like.

1. Run the following command to install the LDAP extension of PHP. Use the package name for your OS and PHP version.

```
# Amazon Linux 2023 (PHP 8.3)
sudo dnf install php8.3-ldap
# Ubuntu (PHP 8.3)
sudo apt install php8.3-ldap
```

2. A package also adds the file that loads the LDAP extension (`/etc/php.d/20-ldap.ini` on Amazon Linux 2023, `ldap.ini` on Ubuntu), so php.ini does not need to be changed. Check that `php -m` shows "ldap".

3. Run the following commands (restart the web server in the way of your environment; the example is php-fpm and Apache).

```
composer require directorytree/ldaprecord
sudo systemctl restart php-fpm httpd
```
※This is the library used in Exment v7.0.0 or later. If you use Exment v6.x or lower, run "composer require adldap2/adldap2-laravel" instead.  


## On-screen settings
When the server settings are done, add the provider on the [login setting screen](/login_setting).

1. With an administrator account, open "Settings: Users & Permissions" ("Admin Setting" on sites used since older versions) → "Login Setting" in the left menu.  
![Login setting screen](ja/img/login/login_setting1.png)  

2. Press the New button to create a login setting. The items to enter are as below.

- **LDAP Name** : Enter it in alphanumeric characters, so that it is not the same as any other.

### LDAP Setting
Enter the settings of LDAP.  
(For Active Directory)
![Login setting](ja/img/login/login_ldap5.png)  

(For openLDAP)
![Login setting](ja/img/login/login_ldap6.png)  

#### Certificates when you connect with SSL or TLS
When you connect with "Use SSL" (LDAPS, usually port 636) or "Use TLS" (STARTTLS, usually port 389), check these two points.

- **Enter the same name as on the certificate of the LDAP server in "Host Name".** An IP address, or any other name that is not on the certificate, does not connect.
- **The web server trusts the certificate of the LDAP server.** If you use a certificate from an in-house certificate authority, on Linux set the certificate file of the authority in `TLS_CACERT` in the ldap.conf of the web server (`/etc/ldap/ldap.conf` on Ubuntu, `/etc/openldap/ldap.conf` on Amazon Linux 2023). Restart PHP after the change.

If either does not match, the login shows "Failed to acquire login information from provider.", and the log (storage/logs) has "Can't contact LDAP server". The connection never falls back to one without encryption.

### Mapping Setting
The field names returned from the provider have to be matched to the field names of the "User" table of Exment.  

![Login setting](ja/img/login/login_mapping.png)  

Enter the field names returned from the provider.

![Login setting](ja/img/login/login_mapping1.png)  

There are three ways to write them.

| Way to write | When to use | Example |
|---|---|---|
| Write the field name as it is | Use one field as it is | |
| Write several, separated by commas | There are several candidates; the first one that has a value is used | seimei,username |
| Write several in the form ${field name} | Combine several fields | ${last_name} ${first_name} |

#### Write the field name as it is
Write the field name returned from the provider as it is.
![Login setting](ja/img/login/login_mapping3.png)  

#### Write several field names separated by commas
When there are several candidates for the field you want to use, write the field names returned from the provider, separated by commas.  
The values are looked for in order from the first one, and the first value found is used.  
(Example: you would like to use the full name field "seimei", but it is not a required item on the provider side. So use the value of "seimei" as the user name if it has one, and "username" if not → write seimei,username)
![Login setting](ja/img/login/login_mapping4.png)  

#### Write several field names in the form ${field name}
This is how to write when you want to combine several pieces of the user information returned from the provider and use them as the user information of Exment. Write several fields in the form ${field name}.  
(Example: the provider has no "full name" field, but it has the "last name (last_name)" and "first name (first_name)" fields. So combine them as "last name first name" → write ${last_name} ${first_name})
![Login setting](ja/img/login/login_mapping5.png)  


### User Setting
Set how the logged-in user is handled.

![User setting](ja/img/login/login_setting5.png)  

#### Account Search Column
Set which column of the account obtained by SSO is used to find the Exment account.

#### Create User
- If YES: when the logged-in user does not exist in Exment, a new Exment user is created from the login information.
- If NO: you need to create the user in Exment beforehand. When the logged-in user does not exist in Exment, an error is shown.

#### Role group settings
If YES, the new Exment user can be linked to role groups when it is created.  

#### Update User Info
If YES, user information such as the user name is updated when the user logs in again.


- When the login is turned on with the "Activate" button, a button for SSO authentication is shown on the login screen (see "Activation and login test").  

(For Active Directory)

![Login setting](ja/img/login/login_ldap5.png)  

(For openLDAP)

![Login setting](ja/img/login/login_ldap6.png)  


### Login Button Setting
Set the login button shown on the login screen.  

![User setting](ja/img/login/login_setting6.png)  


### Activation and login test
- After you save the data once or more, the "Activate" button and the "Login Test" button are shown.

![User setting](ja/img/login/login_setting7.png)  

#### Activation
- When you run the activation, a button for SSO authentication is shown on the login screen.  
※If you do not want to show the usual "Login" button, set "Show Default Login" to "NO" in the [Login Setting](/login_setting).  
![Login setting](ja/img/login/login_ldap2.png)  


#### Login Test
- Click the "Login Test" button to test a login with the login information you set. You can test even if the login setting is not activated.  

![Login setting](ja/img/login/login_ldap3.png)  


- Click the "Login" button to test whether the settings are correct.  
The result is shown in the "Execute Result" item.

![Login setting](ja/img/login/login_ldap4.png)  

  
  
[← Return to login settings](/login_setting)
