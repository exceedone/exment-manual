# Flow until starting business with Exment
This is the path from installing Exment to using it in your daily work.  
It is for people who install Exment for the first time, and for those who get it ready for their company. It shows who does what, and in which order.

## The whole flow
![The flow until you start using Exment: 1 Install, 2 Initial setting, 3 Tables and columns, 4 Users and permissions, 5 Use it](img/start_flow/fig-start-flow.webp)

Install Exment, do the initial setting, make tables and columns, decide users and permissions, then put data in and use it. You can also add tables and columns together with a template. A developer adds features with plugins only when they are needed.

## Role
Four roles take part in Exment.  
In some companies one person has several roles; for example, the infrastructure staff are also the administrator.

| Role | What they do | Rights in Exment |
| --- | --- | --- |
| Infrastructure staff | Install and update Exment on the server, check the backups | People who can log in to the server |
| Administrator | Initial setting, adding tables and columns, users and permissions | System administrator |
| User (general user) | Add, edit and delete data in the tables the administrator prepared | The rights set in role groups |
| Developer | Build plugins when the standard features are not enough | System administrator (to upload plugins) |

## Steps
### Infrastructure staff
1. [Install](/quickstart): put Exment on the server. If you do not want to run a server, you can also choose Exment SaaS.
2. [Update](/update): when a new version comes out, update it on the server.
3. [Backup and restore](/backup): check that the daily backup is made.

### Administrator
1. [Initial setting](/first_setting): right after the installation, decide the site name and the login ID and password of the first administrator.
2. Make the tables. Choose one way:

   | When | Use |
   | --- | --- |
   | You want to start from common work, such as customers or requests | [Templates](/template) (they add tables, columns, forms and menus together) |
   | You want to build it from scratch for your own work | [Custom tables](/table) and [custom columns](/column) |

3. Enter one record and try it. If you are new to Exment, follow [Example: make a customer table](/table#example-make-a-customer-table): it takes you from making the table to the first record.
4. If needed, adjust the entry screen ([custom form](/form)) and the lists ([custom view](/view)), and check with [search](/search) that the data can be found.
5. [Import](/data_import_export): if you have data in Excel or CSV, put it in at once.
6. [Overview of roles and authorities](/permission): decide who can see and edit which table.
7. [User / Login user](/user): add the people who will use it and let them log in.
8. [Role group](/role_group): set the permissions you decided, and put the users in.
9. [Menu](/menu): use this when you want to divide the left menu into groups. If you set "Add Menu" to YES when making the table, you do not need to add the table again.

### User (general user)
- [Data](/data): add, update, view and delete data in the tables.
- [Search](/search): find the data you saved.

### Developer
- [Developer guide](/developer): when Exment needs more features, build a plugin and upload it.

## Common problems
| Problem | Where to look |
| --- | --- |
| You do not know what to build first | Install a [template](/template) first and look at what it contains |
| A user cannot open a table | Did you give rights to that table in a role group? ([Role groups and permissions](/role_group)) |
| A table you made is not in the menu | Did you add it to the [menu](/menu)? |
| A page does not open, or shows an error | [Troubleshooting](/troubleshooting) |

## Next
- Not installed yet: [Installation (start here)](/quickstart)
- Installation finished: [Initial setting](/first_setting)
