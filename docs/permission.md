# Overview of roles and authorities
This page explains how Exment decides "who may do what, and how far".  
It is for system administrators and for those who set the rights of users. Read it first, before you set role groups, organizations and data sharing.

- With the initial settings, a newly added user can use almost nothing, even after logging in.
- The system administrator gives each user the roles and rights that fit.

## The whole picture
Put users and organizations into **role groups**, and give each role group rights for the **system, tables and plugins**.  
Apart from that, you can also share **a single record** with users or organizations.

<svg class="flow has-tall" viewBox="0 0 760 360" role="img" aria-label="How users, organizations, role groups and rights fit together">
<title>Users belong to organizations. Users and organizations are put into role groups. A role group has system, table and plugin rights. Data sharing is given to users or organizations directly, record by record</title>
<defs><marker id="pm1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="40" width="160" height="70" rx="8"/><text x="90" y="66">Users</text><text class="sub" x="90" y="88">Ms Yamada, Mr Sato</text>
<rect class="box" x="10" y="170" width="160" height="70" rx="8"/><text x="90" y="196">Organizations</text><text class="sub" x="90" y="218">Sales, Accounting</text>
<path class="line" marker-end="url(#pm1)" d="M90 110V168"/><text class="sub" x="135" y="140">belong to</text>
<rect class="box main" x="250" y="90" width="190" height="90" rx="8"/><text x="345" y="122">Role group</text><text class="sub" x="345" y="146">e.g. Sales group</text>
<path class="line" marker-end="url(#pm1)" d="M170 75C210 75 210 120 248 120"/>
<path class="line" marker-end="url(#pm1)" d="M170 205C210 205 210 150 248 150"/>
<rect class="box" x="520" y="20" width="230" height="56" rx="8"/><text x="635" y="40">System rights</text><text class="sub" x="635" y="60">Manage login user, Workflow Settings…</text>
<rect class="box" x="520" y="96" width="230" height="56" rx="8"/><text x="635" y="116">Table and master rights</text><text class="sub" x="635" y="136">Edit All Data, View Personnel Data…</text>
<rect class="box" x="520" y="172" width="230" height="56" rx="8"/><text x="635" y="192">Plugin rights</text><text class="sub" x="635" y="212">Manage Setting, Access</text>
<path class="line" marker-end="url(#pm1)" d="M440 115C480 115 480 48 518 48"/>
<path class="line" marker-end="url(#pm1)" d="M440 130H518"/>
<path class="line" marker-end="url(#pm1)" d="M440 155C480 155 480 200 518 200"/>
<rect class="box group" x="250" y="270" width="500" height="80" rx="10"/><text x="500" y="296">Data sharing (one record at a time)</text><text class="sub" x="500" y="320">"Share only this quote with Accounting, as Viewer"</text>
<path class="line" marker-end="url(#pm1)" d="M90 240V310H248"/>
</svg><svg class="flow-tall" viewBox="0 0 360 450" role="img" aria-label="The three levels of permissions"><rect width="360" height="450" rx="12" fill="#ffffff"/><rect x="14" y="14" width="161" height="59" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><text x="26" y="39" font-size="16" fill="#0f2150" font-weight="700">User</text><text x="26" y="61" font-size="14" fill="#0f172a">An employee</text><rect x="185" y="14" width="161" height="59" rx="10" fill="#eef4ff" stroke="#127f8e" stroke-width="1.5"/><text x="197" y="39" font-size="16" fill="#0f2150" font-weight="700">Organization</text><text x="197" y="61" font-size="14" fill="#0f172a">Sales department</text><path d="M180 76V88" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 86h14l-7 9z" fill="#0f2150"/><text x="194" y="90.0" font-size="14" fill="#0f2150" font-weight="700">Add</text><rect x="14" y="97" width="332" height="80" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><text x="26" y="122" font-size="16" fill="#0f2150" font-weight="700">Role group</text><text x="26" y="144" font-size="14" fill="#0f172a">Example: Sales group</text><text x="26" y="165" font-size="14" fill="#0f172a">Gives permissions together</text><path d="M180 180V192" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 190h14l-7 9z" fill="#0f2150"/><text x="194" y="194.0" font-size="14" fill="#0f2150" font-weight="700">Give permissions</text><rect x="14" y="201" width="332" height="59" rx="10" fill="#eef4ff" stroke="#127f8e" stroke-width="1.5"/><text x="26" y="226" font-size="16" fill="#0f2150" font-weight="700">(1) The whole system</text><text x="26" y="248" font-size="14" fill="#0f172a">Manage login users and so on</text><rect x="14" y="268" width="332" height="59" rx="10" fill="#eef4ff" stroke="#127f8e" stroke-width="1.5"/><text x="26" y="293" font-size="16" fill="#0f2150" font-weight="700">(2) A table</text><text x="26" y="315" font-size="14" fill="#0f172a">Edit all data of "Customer" and so on</text><rect x="14" y="349" width="332" height="80" rx="10" fill="#ffffff" stroke="#0f2150" stroke-width="1.5" stroke-dasharray="5 4"/><text x="26" y="374" font-size="16" fill="#0f2150" font-weight="700">(3) A record</text><text x="26" y="396" font-size="14" fill="#0f172a">With "Share" on the data screen,</text><text x="26" y="417" font-size="14" fill="#0f172a">show only this record and so on</text></svg>

Rights are managed in the following three units. See "Authority management unit" below for details.

| Unit | What can be decided (examples) | Where to set |
|---|---|---|
| (1) Whole system | Change the site name, manage login users | "System Administrator" of the [system setting](/system_setting), "System permissions" of the [role group](/role_group) |
| (2) Table unit | Change the settings of the table, edit and view the data of the table | [Table setting](/table), "Table permissions" of the [role group](/role_group) |
| (3) Data unit | Edit and view only specific data | "Share" on the [data details screen](/data_details), and so on |

## Which one to use
| You want to | Use |
| --- | --- |
| Let this person handle every setting of Exment | "System Administrator" in the system setting |
| Give each department its own tables | "Table permissions" of a role group (put the organization in it) |
| Let everyone see the data of a table | "All Users Can View" in the table setting |
| Let people edit only the data they made | "Edit Personnel Data" in a role group |
| Show one record to someone else | "Share" on the data details screen |
| Show a record automatically to the user in a "person in charge" column | [Data automatic sharing settings](/table?id=data-automatic-sharing-settings) in the table setting |
| Hide the users of other companies from people of a different company | [Settings for external portal sites](/multiuser) |

## Example: Sales can edit customers, everyone else only views
An example where the people in Sales can edit the "Customer" table, and the other staff can only view it.

1. In [Organization](/organization), make "Sales" and put the sales staff in it.
2. Open "Role Group" in the left menu, click [New] and make "Sales group".
3. In the permission setting of "Sales group", give **Edit All Data** for "Customer" under "Table permissions".
4. With [User/organization setting], add the organization "Sales".
5. In another group, for example "General group", give **View All Data** for "Customer", and put the other staff (or the organization of the whole company) in it.

People in Sales get both groups together (Edit All Data). The other staff can only view.  
If everyone should get view only, you can set "All Users Can View" to YES in the table setting instead of step 5.

## Whether to use authority
When you do not use rights at all, switch "Use Role Management" to NO in the [system setting](/system_setting).  
Then everybody who logs in can do almost everything a system administrator can: change the system settings, install plugins, and see and edit the data of all tables (some screens, such as Backup, stay for the users set as "System Administrator": in every version of v7.3, and from v7.2.19, v7.1.7, v7.0.10 and v6.2.24).  
When several people use the site, set "Use Role Management" to YES.

![Roles and permissions](img/role/role_system2.png)


## Differences with and without authority (example)
Whether a user has a right or not changes what the user can do and what the screens show.

##### ■ Only authorized menus are displayed
The menu of the logged-in user shows only the items the user has rights for.  
![Roles and permissions](img/role/permission_wrong_menu.png)

##### ■ Access error occurs
Opening a page without the right gives an access error.  
![Roles and permissions](img/role/permission_wrong_page.png)

##### ■ Items are not displayed in the data form options
When the column is "Select (From Table)", the choices are not shown without a right for the referenced table.  
![Roles and permissions](img/role/permission_wrong_select.png)


## Authority management unit
Exment manages rights mainly in the following three units.

- Whole system
- Table unit
- Data unit


### Overall view
![Overall view](ja/img/role/authority.png)

### (1) Whole system

![Overview](ja/img/role/system.png)

The rights to operate the system settings of Exment.  
For example:

- Change the site name.
- Manage login users.
- Create, edit and view all tables.

#### How to set permissions

##### System administrator settings
Add and change system administrators under "System Administrator" in the [system setting](/system_setting). A system administrator can do everything in the system.

![Roles and permissions](img/role/role_system1.png)


##### Other system settings
A user who is not a system administrator can also be given system-wide work through a [role group](/role_group).  
Add or change the "System permissions" in the permission setting of the role group.

![Roles and permissions](img/role/role_group4.png)



### (2) Table unit

![Roles and permissions](ja/img/role/table.png)

The rights for the tables you make in Exment.  
Rights are set for each table, and they decide what each user can do.  
A user with no right at all for a table cannot open any page of that table.

For example:

- Change the settings of the table, such as adding columns.
- Edit all the data in the table.
- View all the data in the table, and edit only the data you are in charge of.
- View only the data in the table you are in charge of.


#### How to set permissions

##### All user batch settings
Gives a right to all users, whatever their role or organization. All the data in the table is covered.  
Set it with "All Users Can Edit", "All Users Can View" or "All Users Can Access" in the [table setting](/table).

![Roles and permissions](img/role/role_table2.png)


##### Other table settings
To give different rights to different users, use a [role group](/role_group).  
Add or change the "Table permissions" in the permission setting of the role group.

![Roles and permissions](img/role/role_group13.png)



### (3) Data unit

![Roles and permissions](ja/img/role/data.png)

The rights for each single record.  
They allow fine use, such as "show only this record, not all the data".  
For example:

- Edit specific data.
- View specific data.

> Sharing works for the tables in which the person has a right such as "Edit Personnel Data" or "View Personnel Data" in a role group. A person with no right at all for that table cannot open a record, even when it is shared.


#### How to set permissions

##### Basic operation when new data is created
When a user saves data, that user automatically gets the edit right for it. (The user does not need to do anything.)


##### When new data is created, add authority to the organization to which the data creator belongs
New data can be shared automatically not only with the user who made it, but also with the organization the user belongs to.

- Example: data made by a user in Sales is automatically shared with everyone in Sales

See [Organization](/organization) for how to set it ("Data Share Setting" in the system setting).

![Roles and permissions](img/role/role_data2.png)


##### Manually add permissions later (sharing)
You can share data that already exists with other users or organizations, as "Editor" or "Viewer".  
Click [Share] on the [data details screen](/data_details). To share, you need the "Data sharing" right for the table and the edit right for the record.

![Roles and permissions](img/data/data_share1.png)

![Data screen](img/data/data_share2.png)  


##### When creating / updating data, add authority to the user / organization set in the column
You can add "User" and "Organization" columns as custom columns.  
When data is created or updated on the screen or by the API, it can be shared automatically with the users and organizations in those columns.

- Example: the user entered in the "Person in charge" column of the "Task management" table automatically gets the edit right for the record when it is saved

See [Data automatic sharing settings](/table?id=data-automatic-sharing-settings) for how to set it.

![Roles and permissions](img/table/table_extended_share1.png)



#### Display speed of tables with a lot of data
For a user who sees data through sharing, Exment checks "which records may be seen" every time the list opens. So when **a very large amount of data is seen through sharing** (for example, tens of thousands of records), the list takes time, especially **a list without a filter**.  
(A measurement on v7.1.0: in a table of 90,000 records, for a user who can see all 90,000 through sharing, the list without a filter takes about 1.3 seconds. For a user with the right to view all data, about 0.4 seconds.)

For users who should see **all** the data of a table, give "View All Data" (or "Edit All Data") in the "Table permissions" of a [role group](/role_group) instead of sharing. The records then do not need to be checked one by one, and the list is faster.

Note: with "View All Data", the user can see **all the data of that table, including data added from now on**. To show only part of the data, keep using sharing.

## Organization / user settings
An outline of the organization and user settings of Exment.

#### Use of organization
When you do not use organizations, switch "Use Organization Management" to NO in the [system setting](/system_setting).

![Roles and permissions](img/role/role_system3.png)

#### Organizational hierarchy settings
Exment can manage organizations in a hierarchy.

![Roles and permissions](img/organization/organization1.png)

When you give a [role group](/role_group) or data sharing to an organization, you can choose whether to include the "parent and child", the "parent" or the "child" organizations.  
See [Organization](/organization) for how to set it.



#### About the acquisition range of user / organization information of another organization
When Exment is used like an in-house portal, it is not a big problem if users can see "who uses it" and "which organizations and companies are registered".

![Roles and permissions](img/user/multi_user7.png)

But when people outside the company also use Exment, seeing the users of other companies can be a problem.

![Roles and permissions](img/user/multi_user8.png)

With the [settings for external portal sites](/multiuser), you can limit getting and viewing the users of other companies.

## Common problems
| Problem | Where to look |
| --- | --- |
| A new user logs in and sees nothing | Is the user in a role group? Does the group have table rights? ([Role groups and permissions](/role_group)) |
| A table is not in the menu | Does the user have a right for that table? Is it in the [menu](/menu)? |
| A "Select (From Table)" column has no choices | Does the user have a view right for the referenced table? |
| A record was shared, but the other person cannot open it | Does that person have a right for the table (such as View Personnel Data)? When shared with an organization, check the hierarchy setting ([Organization](/organization)) |
| You removed a right, but the user can still edit | Does another role group give a stronger right? (Rights are added together.) Is "All Users Can Edit" set to YES in the table setting? |
| The list is slow | "Display speed of tables with a lot of data" above |

## Related page
- [System setting](/system_setting)
- [Role group setting](/role_group)
- [Data details screen](/data_details)
- [Organization settings](/organization)
- [Settings for external portal sites](/multiuser)

## Next
[User / Login user](/user)
