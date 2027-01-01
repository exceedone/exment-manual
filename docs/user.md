# User / Login user
How to add the people who use Exment and let them log in.  
This page is for system administrators and for those who manage users.

Adding a "user" alone does not let the person log in. Give the login right and a password, and the user becomes a "login user".

| What you want to do | Where to look |
|---|---|
| Add, edit and delete users | "User management" |
| Let a user log in, decide the password | "Login user management" |
| Set the login for many users at once | "Bulk import of login user information" |
| Let users see and change their own information | "Viewing and editing personal information by the login user" |
| Set the language and time zone of a user | [Language and time zone of each user](/user_locale) |

## Name definition
### User
A person, such as an employee, who belongs to your company or organization.  
People who do not use this system can also be added as users.  
The user code and the e-mail address are required.  
A user can be registered linked to the data of other tables. However, just being a user does not let the person log in to the system.

### Login user
Among the users, a person who can log in to Exment.  
A password is attached to the user information, so the person can log in from the login screen of Exment and register and refer to data and so on.  

#### User and login user setting procedure
![User screen](img/user/user_loginuser_flow.webp)
The flow until a person can log in to Exment is as in the figure above.  
(1) On the user management screen, register the user code, user name and e-mail address of the user.  
(2) On the login user management screen, set the password of the user registered in (1).  
The registered user can now log in to Exment.  

> When the password is entered wrongly a set number of times at login, that user cannot log in for a while.  
> By default, after 5 wrong tries the user cannot log in for 60 minutes. The administrator of the server can change the count and the time with `EXMENT_MAX_ATTEMPTS` and `EXMENT_DECAY_MINUTES` in the setting file `.env` (`EXMENT_THROTTLE=false` turns the limit off).

![User screen](img/user/user_restriction.png)

## User management
How to manage the information of all users.  

### List screen display
Click "Master" → "User" in the left menu.  
Or open the following URL.  
The user list screen is shown.
http(s)://(Exment URL)/data/user  
The list of the users now registered in the system is shown.
![User screen](img/user/user_grid1-b.png)

> Note: the URL is for the default setting without "/admin" (a site newly installed with v7.2.1 or later). If `ADMIN_ROUTE_PREFIX` in `.env` has a value (a site installed with an earlier version has "admin"), add that value after the URL of the site (e.g. `http(s)://(Exment URL)/admin/data/user`). For details, see [Change / delete "admin" included in URL](/additional_prefix).

### Add new user
1. On the "User" list screen, click the [New] button at the top right.
2. Enter "User Code", "User Name" and "Email". These three are required.
3. If needed, fill in the affiliation, role group and login settings below, and click [Save].

> A person who is not a system administrator needs "Edit data" for "User" under "Master permission setting" of a role group to add or change users ([Role group / Authority setting](/role_group)).
![User screen](img/user/user_new1.png)


#### Affiliation organization setting
When there is an organization the user should belong to, select it from the "Candidate data list" and move it to the "Selected data list".  
Note: this item is not shown when no organization has been made.

#### Role group settings
When there is a role group to give the user, select it from the "Candidate data list" and move it to the "Selected data list".

#### Login settings
When "Login Authorization Granted" is YES, the user can be made as a login user.  
For how to set it, see [Login user management](#login-user-management) below.

### Save
After entering the settings, click [Save].

### Edit
To edit a user, click the [Edit] icon (a pencil) of that row.  
![User screen](img/user/user_edit-b.png)

### Delete
**Before you delete a user that is in use:** when a record that has the user in it is opened and saved later, the field may become empty. Until the corrected version is released, do not delete the user of a person who has left; only stop the sign-in. For people who sign in with a password of Exment, edit the user in "Login user" and set "Login Authorization Granted" to NO. For people who sign in with SSO, stop it on the SSO side.

To delete a user, click the [Delete] icon (a trash can) of that row.  
![User screen](img/user/user_delete-b.png)


## Login user management
Manage the login users, for the users made on the screen above.  
You can add a password, reissue a password, remove the login permission, and so on.  
A person who is not a system administrator needs the "Manage login user" right of a role group to use this screen.

### Screen display
Click "Settings: Users & Permissions" → "Login user" ("Admin Setting" → "Login user" on sites used since older versions) in the left menu.  
Or open the following URL.  
The login user setting screen is shown.
http(s)://(Exment URL)/loginuser  
The users now registered in the system and their login information are shown.  
![Login user screen](img/user/loginuser_grid1-b.png)

### Add login information
Click the [Edit] icon (a pencil) of the row of the user to add login information to.  
![Login user screen](img/user/loginuser_grid2-b.png)

- The screen for editing the login information is shown.  
![Login user screen](img/user/loginuser_edit1-b.png)  
To add the login permission, set "Login Authorization Granted" to YES.  
When it is YES, the item "Auto-Create Password" is shown.

#### Automatically generate password
When YES, the password is made automatically when the login permission is added.  
After it is made, an e-mail with the password is sent automatically to the e-mail address of that user.  
**Note: the [mail setting](/system_setting?id=system-mail-settings) is needed to use this function.**  
![Login user screen](img/user/loginuser_password.png)  
When NO, a text box for entering the password and the item "Send User Info" are shown.

#### Password input
Shown when "Auto-Create Password" is NO.  
Enter the password of the login user.  
![Login user screen](img/user/loginuser_password2.png)

#### Email user information
Shown when "Auto-Create Password" is NO.  
When this item is YES, an e-mail with the password is sent to the e-mail address of that user.  
**Note: the [mail setting](/system_setting?id=system-mail-settings) is needed to use this function.**

#### Reset Password
Shown on the edit screen of a user who is already a login user.  
When YES, you decide a new password, in the same way as "Auto-Create Password" and "Password input" below.

#### Change Password at First Login
When YES, a screen for changing the password is shown when the user logs in for the first time.  
It applies to newly registered users and to users whose password was reset.


### Delete login authority
Removes the login permission.  
On the list screen, click the [Edit] icon (a pencil) of a user whose "Login User Setting" column is "YES".  
![Login user screen](img/user/loginuser_grid3-b.png)  

Change "Login Authorization Granted" to NO.  
![Login user screen](img/user/loginuser_remove.png)  
Then click [Save].  


### Bulk import of login user information
Login user information can be imported at once.  
The login can be set for many users together, without setting it one by one from the user screen.

The flow is as follows.

1. Register the users ("Registering user information")  
2. Export the login user information ("Exporting login user information")  
3. Edit the exported file ("Making the import file")  
4. Import ("Import")

#### Registering user information
First, add the users you want to give login information to on the [User management](#user-management) screen.

#### Exporting login user information
- Click "Settings: Users & Permissions" → "Login user" in the left menu.  
Or open the following URL.  
The login user setting screen is shown.
http(s)://(Exment URL)/loginuser  
The users now registered in the system and their login information are shown.  
![Login user screen](img/user/loginuser_grid1-b.png)

- Click the "Import/Export" button at the top right of the screen.  
Then click "Export".

![Login user screen](img/user/loginuser_import_export2.png)  

- The registered user information and the login user information of those users are output.

![Login user screen](img/user/loginuser_import_export1.webp)  

#### Contents of each column
- id  
The id of the user. Do not change this value for the later import.  

- User name, user code, e-mail address  
The user information.  
Note: even if these values are changed for the later import, they are not reflected in the user information. Change the user information on the "User" screen.

- Login Authorization Granted  
Whether that user has the standard login information of Exment. When 1, the user has login information.

- Auto-Create Password, Password, Send User Info  
On export, the values are empty. They are used on import.



#### Making the import file
Edit the file exported above to make the import file.  
Enter each column as follows.

- Login Authorization Granted  
    - To give that user the standard login permission of Exment, set 1.  
    - When the user already has the login permission and should keep it, leave 1.  
    - To remove the login permission from a user who already has it, set 0.

- Auto-Create Password  
To make the password of that user automatically, enter 1.  
Setting it for a user who already has the login permission resets the password.

- Password  
To decide the password of the user yourself, enter the password string.  
Setting it for a user who already has the login permission resets the password.

- Send User Info  
To send the password by e-mail when login information is newly given or the password is changed, enter 1.


#### Import
- On the login user setting screen, click the "Import/Export" button at the top right of the screen.  
Then click "Import".

![Login user screen](img/user/loginuser_import_export3.png)  

- Upload the import file you made.

- The login information is given.


## Viewing and editing personal information by the login user
Information such as "user code", "user name", "e-mail address", "avatar" and "password" is registered for a user.

- "Avatar" and "password" can be shown and changed by the login user from the start.  
- "User code", "user name", "e-mail address" and "other newly made columns" can be viewed and edited by the login user when the following setting is made.  

#### Custom column setting: Viewing / Editing personal information

In the custom column setting of the user table, "Viewing / Editing personal information" can be set.  
There are three choices: "None", "View Only" and "Editable".  
What the login user can do with each is as follows.

##### None
The login user cannot show the registered information.  

##### View Only
The login user can show the registered information but cannot edit it.  

##### Editable
The login user can both show and edit the registered information.
> When an option such as "Input Only Once" is set, that option has priority.

![Viewing and editing personal information](ja/img/user/personal_information1.png)

#### Viewing and editing on the login user screen

Click the login user name at the top right of the Exment screen, and click [Setting].  
![Viewing and editing personal information](ja/img/user/personal_information2.png)

The information the login user can show is displayed.  
The columns that can be entered can be edited and saved by the user.    


![Viewing and editing personal information](ja/img/user/personal_information3.png)
Note: in the example of the image, "user code" is View Only, and "user name" and "e-mail address" are Editable.

## Example: let a new employee log in
1. Click [New] under "Master" → "User" in the left menu.
2. Enter `u0123` as "User Code", "Hanako Yamada" as "User Name", and the email address.
3. Choose "Sales" in "Affiliation settings" and "Sales group" in "Role Setting". If you have not made them yet, go on without choosing; you can add the person later on the [Organization](/organization) and [Role group](/role_group) screens.
4. Set "Login Authorization Granted" to YES and "Auto-Create Password" to YES, and click [Save].
5. Ms Yamada gets an email with the password. She logs in with her email address (or user code) and the password.

If the mail setting is not done yet, set "Auto-Create Password" to NO, enter a password and tell it to her yourself. Setting "Change Password at First Login" to YES is safer.

## Common problems
| Problem | Where to look |
| --- | --- |
| The user was added, but cannot log in | Is "Login Authorization Granted" YES under "Login user"? |
| The user can log in, but sees nothing | Is the user in a role group? ([Role group / Authority setting](/role_group)) |
| The password email does not arrive | The mail setting in the [system setting](/system_setting?id=system-mail-settings). If it still does not arrive, enter a password and tell it directly |
| "Cannot log in for a while" is shown | The password was wrong too many times. Wait, or let an administrator reset the password |
| "Affiliation settings" is not shown | No organization has been made, or "Use Organization Management" is NO in the system setting |
| Users cannot change their own email address | Set "Viewing / Editing personal information" of the column in the user table to "Editable" |
| You want users to log in with SSO (Microsoft, Google and so on) | [Login setting](/login_setting) |

## Next
- **New to Exment? Go on to**: [Role group / Authority setting](/role_group)
- [Organization](/organization)
