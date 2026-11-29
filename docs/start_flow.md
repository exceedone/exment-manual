# Flow until starting business with Exment
This is the path from installing Exment to using it in your daily work.  
It is for people who install Exment for the first time, and for those who get it ready for their company. It shows who does what, and in which order.

## The whole flow
<svg class="flow" viewBox="0 0 760 210" role="img" aria-label="The flow until you start using Exment">
<title>Install, initial setting, make tables and columns, decide users and permissions, then put data in and use it</title>
<defs><marker id="sf1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="40" width="130" height="80" rx="8"/><text x="75" y="66">1. Install</text><text class="sub" x="75" y="92">Infrastructure staff</text>
<rect class="box" x="164" y="40" width="130" height="80" rx="8"/><text x="229" y="66">2. Initial setting</text><text class="sub" x="229" y="92">Administrator</text>
<rect class="box" x="318" y="40" width="130" height="80" rx="8"/><text x="383" y="66">3. Tables, columns</text><text class="sub" x="383" y="92">Admin (or a template)</text>
<rect class="box" x="472" y="40" width="130" height="80" rx="8"/><text x="537" y="66">4. Users, rights</text><text class="sub" x="537" y="92">Administrator</text>
<rect class="box main" x="626" y="40" width="124" height="80" rx="8"/><text x="688" y="66">5. Use it</text><text class="sub" x="688" y="92">Users</text>
<path class="line" marker-end="url(#sf1)" d="M140 80H162"/>
<path class="line" marker-end="url(#sf1)" d="M294 80H316"/>
<path class="line" marker-end="url(#sf1)" d="M448 80H470"/>
<path class="line" marker-end="url(#sf1)" d="M602 80H624"/>
<rect class="box group" x="318" y="150" width="284" height="50" rx="8"/><text x="460" y="168">Developer (only when needed)</text><text class="sub" x="460" y="188">adds features with plugins</text>
<path class="line" marker-end="url(#sf1)" d="M460 150V122"/>
</svg>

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

3. If needed, adjust the entry screen ([custom form](/form)) and the lists ([custom view](/view)).
4. [Users and login users](/user): add the people who will use it and let them log in.
5. [Roles and permissions](/permission): decide who can see or change which table.
6. [Menu](/menu): put the tables you made in the menu on the left.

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
[Installation (start here)](/quickstart)
