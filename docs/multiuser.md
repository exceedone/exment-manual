# Settings for external portal sites (when building a system where users from multiple organizations log in)  
This setting makes the places where users and organizations are selected or displayed **"show only the organizations the login user belongs to, and the users who belong to them"**.  
It is recommended when people from different companies log in to one Exment (for example, a portal site for outside users).

The setting itself is only one item of the System Setting. If you want to know the steps first, see "[Setting method](/multiuser?id=setting-method)" below.  
This page is for system administrators who let people outside the company use Exment.

<svg class="flow" viewBox="0 0 760 220" role="img" aria-label="How the user and organization filter works">
<title>When a person of company A chooses a user column, without the filter everyone of A, B and C is shown. With the filter, only the people of A are shown</title>
<defs><marker id="mu1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box main" x="10" y="80" width="170" height="70" rx="8"/><text x="95" y="106">Person of company A</text><text class="sub" x="95" y="128">chooses "Person in charge"</text>
<rect class="box" x="300" y="20" width="450" height="70" rx="8"/><text x="525" y="46">Not filter (default)</text><text class="sub" x="525" y="68">everyone of A, B and C is in the choices</text>
<rect class="box" x="300" y="130" width="450" height="70" rx="8"/><text x="525" y="156">Organization to which the logged-in user belongs…</text><text class="sub" x="525" y="178">only company A (and its users) is shown</text>
<path class="line" marker-end="url(#mu1)" d="M180 105C240 105 240 55 298 55"/>
<path class="line" marker-end="url(#mu1)" d="M180 125C240 125 240 165 298 165"/>
</svg>

## Background
Originally, Exment was mainly intended for the following uses.

- Sharing information inside a company or an organization
- Sharing information between group companies
- Publishing a REST API and keeping data as a web database

For these uses, it is not a big problem if people can see who is using the system and which organizations and companies are registered. Rather, it is natural that they can see it.

![Role / Authority](img/user/multi_user7.png)

However, for the following uses, **"being able to get the information of other users"** can be a problem.

- Exment accounts are issued to completely different companies that are not group companies, and the data is managed in one web database.
- Exment accounts are issued to individuals, and the system is built as a portal site.

For such uses, **being able to view and get the user information and the company / organization information outside each user's own company can sometimes be a problem.**
  
![Role / Authority](img/user/multi_user8.png)

As an example, suppose Exment is configured as follows.

- In one Exment environment, the persons in charge at vendor companies A, B and C can log in.
- The person in charge at each vendor has the "Edit Personnel Data" permission on the table "Product information", and enters the information of the products the company is in charge of.
- The table "Product information" has a custom column "Person in charge". The company's person in charge of the product is set in the "Person in charge" column.

With the usual settings, **the candidates of the custom column "Person in charge" of the table "Product information" show the persons in charge of all of vendor companies A, B and C.**  
This is because, with the usual settings, a "User" column of Exment shows all users with permission as its options.
  
![Multiple user screen](img/user/multi_user1.png)  
  
So there are cases where you want **"the login users of each organization to see only the organizations and users that the user belongs to"**.
  
This page explains the steps to do the following two things.
- Make the organizations other than those the login user belongs to impossible to display.
- Also make the users other than those who belong to these organizations impossible to display.


## Setting method
1. Go to the System Setting screen and click the [Detail Setting] button at the top right of the screen.
2. Change the "User Organization Filter" item in "Organization Setting" to a suitable setting.

![Multiple user screen](img/user/multi_user2.png)  

The settings you can choose depend on whether "Use Organization Management" is YES in the system setting (when YES the item is called "User Organization Filter", when NO "User Filter").

### Setting value (for setting using organization)
With any of the settings, the login user can get only "the organizations that can be got" and "the users who belong to those organizations" (except for "Not filter").

#### Do not narrow down
- This is the default ("Not filter" on the screen). Organizations and users are not narrowed down by the login user.

#### The organization to which the logged-in user belongs and the organization of the parent-child hierarchy. And their affiliated users
- The login user can get only the information of the organizations the user belongs to and of their parent and child organizations.
- The login user can get only the information of the users who belong to those organizations.

#### The organization to which the logged-in user belongs and the organization of the parent hierarchy. And their affiliated users
- The login user can get only the information of the organizations the user belongs to and of their parent organizations.
- The login user can get only the information of the users who belong to those organizations.

#### The organization to which the logged-in user belongs and the organization of the child hierarchy. And their affiliated users
- The login user can get only the information of the organizations the user belongs to and of their child organizations.
- The login user can get only the information of the users who belong to those organizations.

#### The organization to which the logged-in user belongs. And their affiliated users
- The login user can get only the information of the organizations the user belongs to.
- The login user can get only the information of the users who belong to those organizations.


### Setting value (when the setting does not use the organization)
#### Do not narrow down
- This is the default ("Not filter" on the screen). Users are not narrowed down by the login user.

#### Login users only
- The information of users other than the login user cannot be got ("Only login user" on the screen).


## Specifications when this setting is made
With this setting, the screens change as follows.

- **Data edit screen**: the options of a custom column "Organization" become only the organizations the login user can get.  
The options of a custom column "User" also become only the users the login user can get.

![Multiple user screen](img/user/multi_user3.png)  

- **Viewing data**: when a column holds a user or organization that the login user cannot get, "(No Permission)" is displayed instead of the link of the user or organization.  
<span class="red">Note: this is not a function that makes the data itself impossible to view. It only stops the user or organization from being displayed.  
When this text appears, the data may be shared with users or organizations that are not the intended target. Check the [permission settings of the data](/permission?id=_3-data-unit).</span>

![Multiple user screen](img/user/multi_user4.png)  

- **Data sharing screen**: the options become only the organizations and users the login user can get.

![Multiple user screen](img/user/multi_user5.png)  

- Only the following users can get all organizations and users, regardless of the organizations they belong to.
    - System administrators
    - Login users who have the "Get All User and Org" permission in the [role group setting](/role_group)

![Multiple user screen](img/user/multi_user6.png)  

## Example: three vendors enter product information
The setting for the example in "Background" above (vendor companies A, B and C enter "Product information").

1. In [Organization](/organization), make "Company A", "Company B" and "Company C", and put each company's staff in it.
2. In a role group, give the vendor staff "Edit Personnel Data" for "Product information" ([Role group / Authority setting](/role_group)).
3. Under "Organization Setting" in [Detail Setting] of the system setting, set "User Organization Filter" to "Organization to which the logged-in user belongs. And, the users to which they belong", and click [Submit].
4. Log in as a person of company A, open a new "Product information" record, and check that only people of company A are in the choices of "Person in charge".

For your own staff, give "Get All User and Org" under "System permissions" of a role group, and they can choose everyone as before.

## Common problems
| Problem | Where to look |
| --- | --- |
| "(No Permission)" is shown | A user or organization that cannot be got is in the column. Check whom the data is shared with too ([data unit rights](/permission?id=_3-data-unit)) |
| Even your own administrators can no longer choose others | Give "Get All User and Org" in a role group (system administrators can always get everyone) |
| The data of other companies itself can be seen | This setting only limits the display of users and organizations. Limit the data with role groups and sharing |

## Next
[Overview of roles and authorities](/permission)
