# Organization
This page explains how to register and manage "organizations", such as the departments and sections of a company, in Exment.  
When organizations are registered, you can set permissions, forms, workflows and data sharing for each organization.  
This page is for system administrators and for those who manage users and organizations.

> To use organizations, "Use Organization Management" must be YES in the [system setting](/system_setting).

> Before you set up organizations, we recommend reading [Overview of roles and permissions in Exment](/permission).

This page has the following contents.

| What you want to know | Where to look |
|---|---|
| Register, edit or delete an organization | Organization management |
| Where the registered organizations are used | Where the organization is used |
| How far parent and child organizations are included | About organization hierarchy |
| Share new data automatically with the organization of the person who made it | (For advanced users) Automatic sharing when saving data |

## Organization management
How to register, edit and delete organizations.

### List screen display
Click "Organization" in the left menu.  
Or open the following URL.  
The organization management screen is displayed.  
http(s)://(URL of Exment)/data/organization  
A list of the organizations currently registered in the system is displayed.
![Organization management screen](img/organization/organization2.png)  

> Note: the URL is for the default setting without "/admin" (a site newly installed with v7.2.1 or later). If `ADMIN_ROUTE_PREFIX` in `.env` has a value (a site installed with an older version has "admin"), add that value after the URL of the site (e.g. `http(s)://(URL of Exment)/admin/data/organization`). For details, see [Change / delete "admin" included in URL](/additional_prefix).
  
Note: when you set "EXMENT_SHOW_ORGANIZATION_TREE=true" in the [config](/config?id=perform-hierarchical-display-on-the-department-list-page), the hierarchy is displayed.

![Organization management screen](img/organization/organization3.png)

### Add new organization
1. On the "Organization" list screen, click the [New] button at the top right.
2. Enter the organization code, the organization name and so on.  
In "Parent organization", choose the organization one level above. Leave it empty for the top organization (the company and so on).
3. Click [Save].

Making them from the top down makes it easy to choose the parent. Users are put into organizations with "Affiliation settings" on the edit screen of each [user](/user).

![Organization screen](img/organization/organization4.png)

### Save
When you have finished entering, click [Save].

### Edit
To edit an organization, click the [Edit] link in its row.

### Delete
To delete an organization, click the [Delete] link in its row.

Deleting an organization does not delete its users. When the organization is deleted completely, it is removed from the role groups and from the organizations of the users. Check first where it is used, with "[Where the organization is used](?id=where-the-organization-is-used)" below.

## Where the organization is used
The registered organizations can be used in the following places.

| Place | What you can do |
|---|---|
| Role group | Decide whether the users who belong to the organization can access a page |
| Switching multiple forms | Have the users who belong to the organization use a given form |
| Workflow | The users who belong to the organization can execute workflow actions |
| Sharing custom data | The users who belong to the organization can edit and view the shared data |

#### Role group
You can set an organization in a role group.
![Organization hierarchy](img/organization/organization8.png)

- This setting controls whether the users who belong to the organization can access a page or not.  
In these images, the upper one is when the user can access, and the lower one is when the user cannot access.
![Organization hierarchy](img/organization/organization16.png)
![Organization hierarchy](img/organization/organization17.png)


#### Switching multiple forms
You can set an organization in the conditions for switching multiple forms.  
When the logged-in user belongs to that organization, the form is used.
![Organization hierarchy](img/organization/organization9.png)


#### Workflow
You can set an organization in the work user settings of a workflow.  
When the logged-in user belongs to that organization, the user can execute the workflow action.
![Organization hierarchy](img/organization/organization10.png)


#### Sharing custom data
You can set an organization as a share target of custom data.  
When the logged-in user belongs to that organization, the permission for the custom data is given, and the user can edit and view the data.
![Organization hierarchy](img/organization/organization6.png)


## About organization hierarchy
In Exment, organizations can have a parent and child hierarchy, as in the figure below.

![Organization hierarchy](img/organization/organization1.webp)


### (For advanced users) Type of hierarchy
When organizations have a hierarchy, you choose how far "the users who belong to the organization" reaches from the following four types.  
Here, as an example, we explain based on the "**Sales Department**".

| Type | Organizations included | Example (based on the Sales Department) |
|---|---|---|
| Organization to which the user belongs | Only the target organization | Sales Manager |
| Include parent hierarchy organization | The target organization and its parent organizations | Sales Manager, President of Company A |
| Include child hierarchy organizations | The target organization and its child organizations | Sales Manager, Sales Department 1 User A, Sales Department 2 User B |
| Includes parent-child organization | The target organization and its parent and child organizations | Sales Manager, President of Company A, Sales Department 1 User A, Sales Department 2 User B |

#### Organization to which the user belongs
![Organization hierarchy](img/organization/organization12.png)
Only the users who belong to the target organization itself.  
In the example, only the "Sales Manager" belongs to the Sales Department.


#### Include parent hierarchy organization
![Organization hierarchy](img/organization/organization13.png)
The target organization and its parent organizations.  
In the example, the "Sales Manager", who belongs to the Sales Department, and the "President of Company A", who belongs to the parent "Company A", are included.


#### Include child hierarchy organizations
![Organization hierarchy](img/organization/organization14.png)
The target organization and its child organizations.  
In the example, the "Sales Manager", who belongs to the Sales Department, and "Sales Department 1 User A" and "Sales Department 2 User B", who belong to the children "Sales Department 1" and "Sales Department 2", are included.


#### Includes parent-child organization
![Organization hierarchy](img/organization/organization15.png)
The target organization and its parent and child organizations.  
In the example, the "Sales Manager", who belongs to the Sales Department, the "President of Company A", who belongs to the parent "Company A", and "Sales Department 1 User A" and "Sales Department 2 User B", who belong to the children "Sales Department 1" and "Sales Department 2", are included.


<h4 id="kaisou_syurui">(Advanced) Setting the hierarchy type</h4>

How far the hierarchy is included is set under "Organization Setting" in [Detail Setting] of the system setting: "Organization Tree Setting(Role Group)" for role groups, and "Organization Tree Setting(Data)" for data sharing.

- Parent and child organizations are followed up to 4 levels by default (change it with `EXMENT_ORGANIZATION_DEEPS` in `.env`).
- The hierarchy can be set only for "Role group" and "Sharing custom data".
- For "Form Display Condition Setting" and "Workflow", only the organization to which the user belongs is the target.

![Organization hierarchy](img/organization/organization18.png)


### Data sharing settings
With the [data sharing settings of custom data](/data_details?id=data-sharing), other organizations can also access the data.

![Organization hierarchy](img/organization/organization5.png)
![Organization hierarchy](img/organization/organization6.png)


#### Effective range when sharing custom data
- When data is shared with an organization, the users who belong to that organization can access it.
- Whether the users who belong to a parent or child organization can access it is decided by "Setting the hierarchy type > Organization Tree Setting(Data)" above.
- Organizations of another line cannot access it.


<h4 id="kyouyu_jidou">(For advanced users) Automatic sharing when saving data</h4>

When custom data is newly created, sharing settings are added to the created data automatically.

- By default, the sharing setting is added only for the "login user".
- When you change the setting, the sharing setting is also added for the organization to which the login user belongs.
- This is set with "Data Share Setting" under "Organization Setting" in [Detail Setting] of the system setting.

![Automatic sharing settings for custom data](img/organization/custom_table_organization1.png)

Each setting works as follows.

##### (1) Only login users
When custom data is newly created, it is shared only with the login user.  
- **Example**: when "Sales Department 1 User A" creates new data, only the user "Sales Department 1 User A" can access it.  
![Organization hierarchy](img/organization/organization19.png)


##### (2) Login user and organization to which they belong
When custom data is newly created, it is shared with the login user and **the organization to which the user belongs**.  
- **Example**: when "Sales Department 1 User A" creates new data, it is shared with the user "Sales Department 1 User A" and the organization "Sales Department 1".  
→ As a result, the user "Sales Department 1 User B", who belongs to the organization "Sales Department 1", can also access it.

![Organization hierarchy](img/organization/organization20.png)


##### (3) Login user and your organization (view only)
When custom data is newly created, the login user gets the edit right, and **the organization the user belongs to** gets the view right only.  
- **Example**: when "Sales Department 1 User A" creates new data, the others in "Sales Department 1" can see it but cannot change it.

## Example: make the organizations of a company
A company "Company A" with "Sales" under it, and "Sales Department 1" and "Sales Department 2" under Sales.

1. With [New], make "Company A" (leave the parent empty).
2. With [New], make "Sales" and choose "Company A" as the parent.
3. With [New], make "Sales Department 1" and "Sales Department 2" and choose "Sales" as the parent.
4. Put each user into an organization with "Affiliation settings" on the edit screen of the [user](/user).
5. To let the data made in Sales Department 1 be seen by everyone in Sales Department 1 and also by the people in Sales above it, choose under "Organization Setting" in [Detail Setting] of the system setting:
   - "Data Share Setting": "Login user and your organization" (new data is shared with "Sales Department 1" automatically)
   - "Organization Tree Setting(Data)": "Include parent hierarchy of your organization" (the people in "Sales" and "Company A", the parents of "Sales Department 1", can see it too)

## Common problems
| Problem | Where to look |
| --- | --- |
| "Organization" is not in the menu | Is "Use Organization Management" YES in the system setting? |
| The list does not show the hierarchy | `EXMENT_SHOW_ORGANIZATION_TREE=true` in `.env` ([configuration values](/config)) |
| Data was shared with an organization, but people in its child organizations cannot see it | "Organization Tree Setting(Data)" |
| An organization is in a role group, but people in its child organizations cannot use it | "Organization Tree Setting(Role Group)" |
| People of child organizations are not covered in forms or workflows | Form switching and workflows cover only the organization the user belongs to |
| Organizations and users of other companies can be seen | [Settings for external portal sites](/multiuser) |

## Next
[Role group / Authority setting](/role_group)
