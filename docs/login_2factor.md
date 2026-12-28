# Login (two-step verification)
How to log in to Exment with two-factor authentication. This page is for every user of Exment.  
The settings that make two-factor authentication usable are made by the administrator ([Two-factor authentication system settings](/login_2factor_setting)).

<figure class="dg" data-dg="login_2factor" role="group" aria-label="The flow of a two-factor login">
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-n corner">1</i><i class="dg-i i-key"></i><div class="dg-t"><b>ID, password</b><small>login page</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal"><i class="dg-n corner">2</i><i class="dg-i i-mail"></i><div class="dg-t"><b>Get the code</b><small>email or app</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-n corner">3</i><i class="dg-i i-phone"></i><div class="dg-t"><b>Enter the code</b><small>two-factor page</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green main"><i class="dg-n corner">4</i><i class="dg-i i-home"></i><div class="dg-t"><b>You are in</b><small>dashboard</small></div></div>
</div>
<figcaption>Log in with the ID and password, look at the code in the email or the phone app, enter it, and you can use Exment</figcaption>
</figure>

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

> If you enter a wrong authentication code 5 times in a row, that user cannot log in for a while (60 minutes by default). To unlock the user at once, run `php artisan exment:login-unlock (user code or email address)` on the server.

## Common problems
| Problem | What to do |
| --- | --- |
| The code email does not arrive | Look in the spam folder. If it is not there, ask the administrator to check your email address and the mail settings |
| "Certification failed" appears | The code is wrong or has expired. An email code works for 10 minutes; log in again and use the new code |
| You changed your smartphone or removed the app | On the authentication code page, click "Resend Google 2-Step Verification System Registration Email.". Open the link in the email and scan the QR code with the new smartphone. The old smartphone keeps showing the same codes, so delete the entry that remains on it |
| Your smartphone was lost or stolen | Contact your administrator at once. For administrators: [how to redo the registration](/login_2factor_setting?id=reset-phone) |
| Too many wrong tries, and you cannot log in | Wait for a while and try again |

## Next
- [Language and time zone of each user](/user_locale) (other items of the Login User Setting)
- For administrators: [Two-factor authentication system settings](/login_2factor_setting)
