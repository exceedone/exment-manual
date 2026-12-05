# HR (Exment Plugin HR)
An official plugin that turns the tables of the HR pack (staff list, joining and leaving procedures, tasks) into one app: a directory, the page of an employee, your tasks, and the numbers and procedures for HR. The staff list is personal data: who sees what is a rule of the app.

## Installing
Note: being prepared for release (0.1.0). Once released, it is installed like the other official plugins, from "Free official plugins" of Feature management or from [GitHub Releases](https://github.com/exceedone/exment-plugins/releases) ([Official plugins](/plugin_official)).

1. Install the template "HR pack" (Admin setting → "Templates"). Put HR people in the role group "HR & general affairs" and staff in "Staff".
2. Install the plugin and turn on "HR app" in Admin setting → "Feature management" (off at first).
3. On the home of the app, administrators see the role groups of the pack that do not have the permission yet, with a button "Give these role groups the permission". After a confirmation, the members of those groups can use the app, and it is written to the operation log. Change it later on the page of the role group. Only opening the home changes nothing.

![The permission button](img/plugin_apps/requests_r5-access-button.png)

## Who sees what
| Who | Sees |
| --- | --- |
| Staff | The directory: name, department, position, extension and place of work only. Their own personal fields and those of their reports |
| A manager (the column "Manager" of the staff list) | The personal fields (employee number, employment type, join date, status, note) and procedures of their reports |
| HR ("HR & general affairs", system administrators) | The personal fields of everyone, the numbers by status, joining and leaving this month, open procedures |
| Without a role of the HR pack | Nothing |

- The directory lists people only for a search (a word or a department), at most 50. There is no list of everyone, no sorting, no pages and no export.
- Opening the page of an employee with personal fields is written to the operation log of Exment (who saw whom).
- The fields shown are fixed in the app; no setting or URL widens them.

**The permissions of the HR pack**: up to Exment 7.3.3, the HR pack gives its role "Staff" "view all data" on the staff list, so staff can see every column of everyone on the data pages of Exment. Remove it in Admin setting → Role groups → "Staff" (the permissions of the pack are planned to be fixed in Exment 7.3.4). The directory of this app still shows name, department, position, extension and place of work.

![Directory (staff)](img/plugin_apps/hr_h1-directory-staff.png)

The page of an employee opened by someone of another department (directory fields only):

![Employee page](img/plugin_apps/hr_h2-employee-directory-only.png)

## HR home
HR sees the numbers by status, joining and leaving this month, and the open procedures with the progress of their tasks.

![HR home](img/plugin_apps/hr_h4-home-hr.png)

## The manager column
To let managers see the personal fields of their reports, an administrator presses "Add the column 'Manager'" on the home and HR fills in the manager of each employee. Staff cannot edit the staff list, so nobody makes themselves a manager.
