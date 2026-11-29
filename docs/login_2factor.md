# Login (two-step verification)
How to log in to Exment with two-factor authentication. This page is for every user of Exment.  
The settings that make two-factor authentication usable are made by the administrator ([Two-factor authentication system settings](/login_2factor_setting)).

<svg class="flow" viewBox="0 0 760 150" role="img" aria-label="The flow of a two-factor login">
<title>Log in with the ID and password, look at the code in the email or the phone app, enter it, and you can use Exment</title>
<defs><marker id="l2f1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="30" width="170" height="80" rx="8"/><text x="95" y="58">1. ID, password</text><text class="sub" x="95" y="84">login page</text>
<rect class="box" x="210" y="30" width="170" height="80" rx="8"/><text x="295" y="58">2. Get the code</text><text class="sub" x="295" y="84">email or app</text>
<rect class="box" x="410" y="30" width="170" height="80" rx="8"/><text x="495" y="58">3. Enter the code</text><text class="sub" x="495" y="84">two-factor page</text>
<rect class="box main" x="610" y="30" width="140" height="80" rx="8"/><text x="680" y="58">4. You are in</text><text class="sub" x="680" y="84">dashboard</text>
<path class="line" marker-end="url(#l2f1)" d="M180 70H208"/>
<path class="line" marker-end="url(#l2f1)" d="M380 70H408"/>
<path class="line" marker-end="url(#l2f1)" d="M580 70H608"/>
</svg>

## Two-factor authentication method
The two-factor authentication methods that can be used now are the following two.  
At first you use the method the administrator chose (the default). To change it, open the user menu at the top right → "Login User Setting", choose "Two-Step Authentication Type" and save.

##### Email
After you log in with the ID and password, an email with an authentication code arrives at the registered email address.  
Enter that authentication code on the screen, and the login is finished. The code can be used for 10 minutes.

##### Google Authenticator
After you log in with the ID and password, two-factor authentication is done with Google Authenticator.  
Install an authenticator app (Google Authenticator and so on) on your smartphone.

### Two-step verification procedure (email)

1. On the login screen, enter the ID and password and press the [Login] button.
![System setting screen](img/login/login_2factor11.png)  

2. The screen changes to the two-factor authentication screen, and the input field of the authentication code appears.
![System setting screen](img/login/login_2factor12.png)  

3. An authentication code arrives at the email address of the user who logged in. Check it.
![System setting screen](img/login/login_2factor13.png)  

4. Enter the code in the field and send it. The login is finished.

### Two-step authentication procedure (Google authentication system)

1. On the login screen, enter the ID and password and press the [Login] button.
![System setting screen](img/login/login_2factor11.png)  

2. The screen changes to the two-factor authentication screen, and the input field of the authentication code appears.
![System setting screen](img/login/login_2factor15.png)  

3. When you log in for the first time, you need to set up Google Authenticator first.  
Press the [Submit] button, and an email for registering Google Authenticator is sent to the registered email address.
![System setting screen](img/login/login_2factor5.png)  

4. The URL for registering Google Authenticator arrives at the email address of the user who logged in. Press it.  
![System setting screen](img/login/login_2factor6.png)  

5. The page for setting up the authenticator opens. Do steps 1 to 3 (install Google Authenticator on your smartphone, read the QR code on the page with the app, enter the 6-digit code shown in the app).  
When you enter the authentication code correctly and send it, the login with two-factor authentication is finished.

![System setting screen](img/login/login_2factor7.png)  

6. From the next time, you only enter the code shown in the app after the ID and password.

> If you enter a wrong authentication code 5 times in a row, that user cannot log in for a while (60 minutes by default). Please be careful.

## Common problems
| Problem | What to do |
| --- | --- |
| The code email does not arrive | Look in the spam folder. If it is not there, ask the administrator to check your email address and the mail settings |
| "Certification failed" appears | The code is wrong or has expired. An email code works for 10 minutes; log in again and use the new code |
| You changed your smartphone or removed the app | Ask your administrator |
| Too many wrong tries, and you cannot log in | Wait for a while and try again |

## Next
- [Language and time zone of each user](/user_locale) (other items of the Login User Setting)
- For administrators: [Two-factor authentication system settings](/login_2factor_setting)
