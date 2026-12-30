# Two-factor authentication system settings
Exment supports two-factor authentication (logging in by entering one more code after the password).  
This page gives the steps with which a system administrator turns two-factor authentication on. It needs someone who can edit `.env` on the server, and a system administrator of Exment.

The steps are as follows.

1. (Only when you use Google Authenticator) Install the library
2. Add a setting to the ".env" file
3. Make Exment able to send email, in the system settings
4. In "Two-Step Authentication" on the login setting screen, set "Use Two-Step Authentication" to YES and choose the method
5. Receive the authentication code, enter it and save

## Two-factor authentication method
The two-factor authentication methods that can be used now are the following two.

| Method | Name on the screen | What the user needs | Good when |
| --- | --- | --- | --- |
| Email | E-Mail Authentication | The email address registered in Exment | You want to start easily |
| Google Authenticator | Google 2-Step Verification | An authenticator app on a smartphone (Google Authenticator and so on) | Email can be late, or you want more safety |

##### Email
After you log in with the ID and password, an email with an authentication code arrives at the registered email address.  
Enter that authentication code on the screen, and the login is finished. The code can be used for 10 minutes.

##### Google Authenticator
After you log in with the ID and password, two-factor authentication is done with Google Authenticator.

## Assumptions
- Whether two-factor authentication is used is decided for the whole system, not for each user.  
  The system administrator chooses the "Default Authentication". Each user can change their own method in "Two-Step Authentication Type" of their Login User Setting (the user menu at the top right → "Login User Setting").

- To use two-factor authentication, the system must be able to send emails. This is the same when "Google 2-Step Verification" is chosen as the method.

- Two-factor authentication is used when the login method is "Standard" or "LDAP". When users log in with OAuth or SAML, the two-factor screen does not appear.

- When the method is "Google 2-Step Verification", an email for registering Google Authenticator is sent to the registered email address when a user clicks [Submit] on the screen shown at the first login.  
![System setting screen](img/login/login_2factor5.png)  
By pressing the link in the email, users can set up two-factor authentication themselves.  
Once it is set up, from the second time on they only enter the authentication code shown in Google Authenticator.  

## Setting method
The steps to set up two-factor authentication.

1. When the method you use is "Google 2-Step Verification", run the following command in the root folder of the project.

    ~~~
    composer require pragmarx/google2fa
    ~~~

    > Since v7.0.0, simplesoftwareio/simple-qrcode is installed automatically as a dependency of Exment, so you do not need to add it.

2. Open the ".env" file in the root folder of the project and add the following.  
   Note: see [Setting value list](/config) for how to edit the setting file.

    ~~~
    EXMENT_LOGIN_USE_2FACTOR=true
    ~~~

3. Make Exment able to send email. Enter the values for sending email in "System mail settings" of "Settings: System" ("Admin Setting" on sites used since older versions) → "System Setting", and save. See [System mail settings](/system_setting#system-mail-settings) and [Email sending settings](/mailsend_setting).

4. With an administrator account, open "Settings: Users & Permissions" → "Login Setting". After step 2, the "Two-Step Authentication" box appears in the lower part of the screen.  
![System setting screen](img/login/login_2factor1.png)  

5. Set "Use Two-Step Authentication" to "YES".  
When it is YES, the remaining setting items appear.  
![System setting screen](img/login/login_2factor2.png)  

6. In "Default Authentication", choose the method used for two-factor authentication ("E-Mail Authentication" or "Google 2-Step Verification").  

7. Press the [Authentication code transmission] button, and an authentication code is sent to the email address of the account you are logged in with now. This checks that email arrives.  
Enter the authentication code written in the email in the "Authentication Code" item.
![System setting screen](img/login/login_2factor3.png)  
![System setting screen](img/login/login_2factor4.png)  

8. Finally, press [Save] in that box to save the settings.

Note: when you press the [Authentication code transmission] button, an error like the image below can appear.  
This error appears after an update from a version lower than v1.4.0.  
In that case, import the notification template by following [these steps](/update/v1_4).  
![System setting screen](img/login/login_2factor_error.png)  

Note: an email sending error can also appear.  
It appears when the email sending settings are not correct.
In that case, see [System mail settings](/system_setting#system-mail-settings) and correct the settings.
![System setting screen](img/login/login_2factor_error2.png)  


## Disable setting
If, for some reason, you want to turn two-factor authentication off by force, make the following setting.  
Use it, for example, when email can no longer be sent and nobody can log in.

- Open the ".env" file in the folder of the project and add the following (change a `true` line to `false`).  
Note: see [Setting value list](/config) for how to edit the setting file.

~~~
EXMENT_LOGIN_USE_2FACTOR=false
~~~

With this setting, two-factor authentication is off even when "Use Two-Step Authentication" is set on the screen.  
Run `php artisan config:cache` in the Exment folder. Until then, the change does not apply. See [Apply the change](/config#apply-the-change) for details.

<a id="reset-phone"></a>

## Redo the registration of a user who lost the smartphone

When a user of Google 2-Step Verification has lost the smartphone, or it was stolen, the system administrator redoes the registration with these steps.

1. In "[Login User](/user)", open the edit screen of that user. Set "Login Authorization Granted" to NO and save.
2. Open the edit screen again, set "Login Authorization Granted" to YES, decide a new password and save.
3. The user logs in with the new password and registers Google 2-Step Verification again.

After these steps, the old password, the API keys that the user made and the OAuth access tokens no longer work, and browsers that are logged in are logged out. Make the API keys again. Permissions, organizations and personal settings do not change.

## Common problems
| Problem | Where to look |
| --- | --- |
| No "Two-Step Authentication" box on the login setting screen | Is `EXMENT_LOGIN_USE_2FACTOR=true` in `.env`? Did you run `php artisan config:cache` after the change? |
| [Authentication code transmission] gives an error | [System mail settings](/system_setting#system-mail-settings). Check with [Send test email](/mailsend_setting#send-test-email) that email arrives |
| The code email does not arrive | The spam folder. Does the user have an email address in Exment? |
| "Google 2-Step Verification" gives an error | Did you run `composer require pragmarx/google2fa`? |
| Email cannot be sent and nobody can log in | [Disable setting](#disable-setting) |

## Next
- [Login (two-factor authentication)](/login_2factor) (when users log in)
- [←Back to Login settings](/login_setting)
