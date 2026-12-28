# Flow until starting business with Exment
This is the path from installing Exment to using it in your daily work.  
It is for people who install Exment for the first time, and for those who get it ready for their company. It shows who does what, and in which order.

## The whole flow
<figure class="dg" data-dg="start_flow" role="group" aria-label="The flow until you start using Exment">
<div class="dg-row">
<div class="dg-node c-gray"><i class="dg-n corner">1</i><i class="dg-i i-server"></i><div class="dg-t"><b>Install</b><small>Infrastructure staff</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue"><i class="dg-n corner">2</i><i class="dg-i i-gear"></i><div class="dg-t"><b>Initial setting</b><small>Administrator</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-col wide3">
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-n corner">3</i><i class="dg-i i-table"></i><div class="dg-t"><b>Tables, columns</b><small>Admin (or a template)</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue"><i class="dg-n corner">4</i><i class="dg-i i-users"></i><div class="dg-t"><b>Users, rights</b><small>Administrator</small></div></div>
</div>
<div class="dg-arrow back" aria-hidden="true"></div>
<div class="dg-node c-violet ghost"><i class="dg-i i-code"></i><div class="dg-t"><b>Developer (only when needed)</b><small>adds features with plugins</small></div></div>
</div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green main"><i class="dg-n corner">5</i><i class="dg-i i-check"></i><div class="dg-t"><b>Use it</b><small>Users</small></div></div>
</div>
<figcaption>Install, initial setting, make tables and columns, decide users and permissions, then put data in and use it</figcaption>
</figure>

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
