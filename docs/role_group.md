# Role group / Authority setting

A "role group" decides who may do what (the permissions).  
This page is for system administrators and for those who set the rights of users. It shows how to make a role group, set its permissions, and put users and organizations in it.

> **New to Exment?** The [example below](?id=example-only-sales-can-edit-customer) uses the "Customer" table made on an earlier page. If you have not made it yet, see [Example: make a customer table](/table#example-make-a-customer-table) first.

- With role groups, only the users you decide can handle certain data and pages.
- A newly added user can log in, but can use almost nothing as it is. The system administrator puts the user into the role groups that fit.

> Before you set up role groups, read the [overview of roles and permissions](/permission). It shows the whole picture.

<!-- mv:roles -->
**Watch the video (51 seconds)**  
How to make a role group, and how to share just one record.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/roles_en.webp" width="1280" height="720" aria-label="Role group / Authority setting" style="max-width:100%;height:auto"><source src="/media/howto/roles_en.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="en" label="English" src="/docs/media/howto/roles_en.vtt?v=b1"></video>

<small>Voice: Kokoro (synthetic voice). Data and names on the screens are fictional.</small>
<!-- /mv:roles -->

## Image of role group
You can decide what users can do by their department and job title.  
For example, rights are given by department and job title, as in the figure below.
![Role / Authority](ja/img/role/workgroup1.png)

## List of initial role groups
The role groups that are there from the installation.
![Role group screen](img/role/role_group2.png)

### All data manager group
Can edit and view the data of all tables made by users.

### User / organization management group
Manages users, organizations and login users.  
It can also change the users and organizations in role groups.

### Announcement information management group
Can add, edit and delete data in the "Information" table that Exment has from the start.

### General group
For the users who fit none of the above.  
Note: at first it has no rights.


## Role group data structure
A role group has two parts: "(1) Authority setting" and "(2) Users and organizations".
![Role / Authority](img/role/role_group1.webp)

### (1) Authority setting
A permission decides whether an operation may be done.  
Some examples are below. Each role group has its own permission settings.

##### Management of login users
The right to let users log in and to reset passwords ("Manage login user" on the screen)
##### Edit all data
The right to add, edit and delete all data in a table ("Edit All Data" on the screen)
##### Viewing data you are in charge of
The right to view the data you made or that was shared with you ("View Personnel Data" on the screen)

### (2) Users and organizations
Decide the users and organizations in the role group.  
When a user here logs in, the user can do what the role group allows. When you add an organization, the users in that organization are covered (whether parent and child organizations count is set with "Organization Tree Setting(Role Group)", see [Organization](/organization)).

## Setting method

### Overall flow of settings
1. Make a role group (role group name and so on).
1. Decide what the role group may do (the permissions).
1. Put users and organizations into it.

<span class="red">Note: system administrators are not set with role groups. Set them under "System Administrator" in the [system setting](/system_setting).</span>

### List
Click "Settings: Users & Permissions" → "Role group" ("Admin Setting" → "Role group" on sites used since older versions) in the left menu.  
The list of role groups opens.

![Role group screen](img/role/role_group2.png)

### Create new role group
1. Click the [New] button at the top right of the list.
![Role group screen](img/role/role_group3.png)

2. On the new screen, enter "Role Group Name", "Role Group View Name" and so on, and click [Save].
![Role group screen](img/role/role_group4.png)

3. You are back on the list, and the new role group is shown.
![Role group screen](img/role/role_group5.png)


### How to change permission settings
1. In the list, click the row of the role group.  
Or click the [Permission Setting] icon (its name appears when you point at it).
![Role group screen](img/role/role_group6.png)

2. On the permission setting screen, check the rights and click [Save]. See "Type and list of permissions" below for the kinds.
![Role group screen](img/role/role_group7.png)


### Type and list of permissions
These kinds of permissions can be set.

| Kind | What it decides |
|---|---|
| System permissions | The operations of the whole of Exment |
| Role group | The operations of role groups |
| Plugin permission setting | Changing the settings of plugins, and using them |
| Master permission setting | The master tables (users, organizations, notification templates, basic information and so on) |
| Table permissions | Each table you made |

#### Which right to give (tables)
| You want the person to | Give |
| --- | --- |
| Only view all the data | View All Data |
| Add, edit and delete all the data | Edit All Data |
| Only view the data they made or that was shared with them | View Personnel Data |
| Only edit the data they made or that was shared with them | Edit Personnel Data |
| Not see it in lists, but choose it in a select column of another table | Access All Data |
| Also change the settings of the table, such as columns and forms | Custom Table |


#### System permissions
Rights for the whole of Exment.

##### Authority list
| On the screen | What it allows |
| --- | --- |
| Custom Table | Add custom tables, and change or delete all custom tables. Add, change and delete all the data in them. |
| All Data | Add, change and delete all the data in custom tables. |
| Manage login user | Give users a login password and reset passwords.<br>Note: to add or change users, give "Edit data" for "User" under "Master permission setting" below. |
| Audit | Read the logs and the IT audit report (nothing can be changed). (v7.3.0 or later) |
| Workflow Settings | Change the workflow settings. |
| Manage API Application | Add, change and delete all API applications. |
| API Application | Add, change and delete only the API applications you made. Note: you cannot see or change those made by others. |
| Manage Plugin | Add, change and delete all plugins, and use them. |
| Get All User and Org | Get all users and organizations, whatever "User Organization Filter" says. Note: shown only when a filter is used in the [settings for external portal sites](/multiuser). |


#### Role group
Rights for role groups.

##### Authority list
| On the screen | What it allows |
| --- | --- |
| Manage the entire role group | Add, change and delete groups, change their permissions, and change their users and organizations. |
| Authority setting change | Change the permissions of role groups. |
| User/organization management | Change the users and organizations in role groups. |



#### Plugin permission setting
Decides who can use each plugin.

##### Authority list
| On the screen | What it allows |
| --- | --- |
| Manage Setting | For a plugin with a settings screen, change its settings.<br>Note: it cannot delete or upload plugins. To delete, give "Manage Plugin". |
| Access | Use the plugin and open its pages. |

What "Access" controls depends on the kind of plugin.

- **Button, document output**: whether the button is shown.
- **Page, dashboard**: whether the page can be opened.
- **API**: whether the API can be run (if not, a 403 error is returned).
- **Import, export**: whether import or export can be run.
- **Others**: cannot be controlled by role groups. They run for all users.



#### Master permission setting
Rights for the masters (the tables Exment has from the start, such as users, organizations, notification templates and basic information).

##### Authority list
| On the screen | What it allows |
| --- | --- |
| Master management | Change the definition of the master, and add, edit and delete its data. |
| View | Add, change and delete the system views of the master. |
| Edit data | Add, edit and delete the master data. |
| View data | View the master data. Note: it cannot edit or delete. |
| Import | Import master data from a file. Note: the edit right is also needed. |
| Export | Export master data to a file. Note: the view right is also needed. |
| Show encrypted values | See the real value of an encrypted column with the "Show" button. Each time is recorded in the data access log. Note: the view right is also needed. (v7.3.0 or later) |



#### Table permissions
Rights for each table you made.  
For example:

- Users in Sales can edit and view all the data of the "Sales activities" table.
- Users in Engineering can edit and view all the data of the "Technical management" table.
- Users of a partner company can view only the records of the "Order requests" table they have rights for.

##### Authority list
| On the screen | What it allows |
| --- | --- |
| Custom Table | Change the table definition and forms, or delete the table. Also add, edit and delete all data, and show deleted data again. |
| Form | Add, edit and delete forms. |
| Public Form Management | Add, edit and delete public forms.<br>Note: shown only when "Use public form" is YES in the system setting. It cannot add, edit or delete the forms themselves. |
| View | Add, change and delete system views. |
| Edit All Data | Add, edit and delete all data. |
| View All Data | View all data. Note: it cannot edit or delete. |
| Access All Data | Refer to all data. Note: not shown in menus or lists; only shown when referred to from other tables (choices and so on). It cannot be set together with "Edit Personnel Data" or "View Personnel Data". |
| Edit Personnel Data | Add, edit and delete the data you made or that others shared with you. |
| View Personnel Data | View the data you made or that others shared with you. Note: it cannot edit or delete. |
| Data sharing | Share data with other users and organizations. Note: the edit right for the record is also needed. |
| Import | Import data from a csv or Excel file. Note: the edit right is also needed. |
| Export | Export data to a csv or Excel file. Note: the view right is also needed. |
| Show Trashed Data | Show data that was deleted ([Deleted data](/deleted_data)). Note: to restore it, the edit right for the record is needed. |
| Show encrypted values | See the real value of an encrypted column with the "Show" button. Each time is recorded in the data access log. Note: the view right is also needed. (v7.3.0 or later) |


### User / organization setting method
How to change the users and organizations in a role group.

1. In the list, click the [User/organization setting] icon (people).
![Role group screen](img/role/role_group8.png)  
Or click the [User/organization setting] button at the top right of the permission setting screen.
![Role group screen](img/role/role_group9.png)  

2. On the user/organization setting screen, choose the users and organizations for this role group, and click [Save].
![Role group screen](img/role/role_group10.png)

You can also put a user into role groups from "Role Setting" on the user's edit screen ([User / Login user](/user)).

### Delete
In the list of role groups, click the [Delete] icon (a trash can).
![Role group screen](img/role/role_group11.png)


### Others

#### When several role groups are added
When a user or an organization has several role groups, the rights of all of them are added together.  
There is no setting that "takes away" a right. If any group gives a stronger right, that right works.

| | Table 1 | Table 2 | Table 3 | Table 4 |
| --- | --- | --- | --- | --- |
| Role group X | Edit Personnel Data | View Personnel Data | View All Data | - |
| Role group Y | View All Data | - | - | Edit Personnel Data |
| **User A (in X and Y)** | **View All Data, Edit Personnel Data** | **View Personnel Data** | **View All Data** | **Edit Personnel Data** |

## Example: only Sales can edit "Customer"
1. With [New], make a role group with Role Group Name "sales" and Role Group View Name "Sales group".
2. Open [Permission Setting] of "Sales group", check "Edit All Data" and "Export" for "Customer" under "Table permissions", and click [Save]. If you cannot see "Export", scroll the table to the right.
3. With [User/organization setting], choose the organization "Sales" and click [Save].
4. In [Permission Setting] of "General group", give "View All Data" for "Customer", and put the other staff in it with [User/organization setting].
5. Log in as a user in Sales and check that "Customer" can be edited.

## Common problems
| Problem | Where to look |
| --- | --- |
| The user is in the role group, but the table is not shown | Did you give a right for that table in the permission setting? Is it in the [menu](/menu)? |
| You added an organization, but people in its child organizations cannot use it | "Organization Tree Setting(Role Group)" in the system setting ([Organization](/organization)) |
| The user cannot add users (even with "Manage login user") | Give "Edit data" for "User" under "Master permission setting" |
| "Access All Data" cannot be saved | It cannot be set together with "Edit Personnel Data" or "View Personnel Data" |
| "Access" cannot be set for a plugin | That kind of plugin cannot be controlled by role groups (it runs for all users) |
| You want to make someone a system administrator | Not a role group: "System Administrator" in the [system setting](/system_setting) |

## Next
- **New to Exment? Go on to**: [Additional settings](/quickstart_more) (before everyone starts using it)
- [Settings for external portal sites](/multiuser)
