# HR (Exment Plugin HR)
An official plugin that turns the tables of the HR pack (staff list, joining and leaving procedures, tasks) into one app: a directory, the page of an employee, your tasks, and HR numbers and procedures. The staff list is personal data, so the rules of the app decide who sees what.

- Source code and description: [exceedone/exment-plugins (hr)](https://github.com/exceedone/exment-plugins/tree/main/hr)
- Name: Exment Plugin HR (HR). The internal name is `ExmentHR`.

## What it can do
| Screen | What it can do |
| --- | --- |
| Home | Your card, your reports, the directory and your tasks. For HR people: the numbers of people working, on leave and retired, joining and leaving this month, and open procedures |
| Directory | Find employees by name, department, title, extension and work location (only when a search word or a department is chosen, at most 50 people) |
| Employee page | Shows personal fields, such as employee number, employment type, joining date and status, to the people who may see them (opening it is written to the operation log) |

## Good for
- Companies that want to show the directory (extension, department) to employees, but show personal fields such as the joining date and employment type only to HR and managers.
- Companies that want to move the tasks of joining and leaving procedures forward by each person in charge.

## Flow of the work
<svg class="flow" viewBox="0 0 760 252" role="img" aria-label="Flow of the work">
<title>Register in thestaff list → Put the managerin its column → Find people inthe directory → Mark their owntasks done → See reports&#x27;fields, procedures → Numbers, joinings,leavings, progress</title>
<defs><marker id="wf3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">HR</text>
<rect class="box main" x="160" y="22" width="150" height="50" rx="8"/>
<text x="235" y="38" style="font-size:13px">Register in the</text>
<text x="235" y="56" style="font-size:13px">staff list</text>
<rect class="box" x="340" y="22" width="150" height="50" rx="8"/>
<text x="415" y="38" style="font-size:13px">Put the manager</text>
<text x="415" y="56" style="font-size:13px">in its column</text>
<path class="line" marker-end="url(#wf3)" d="M310 47H338"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">Staff</text>
<rect class="box" x="160" y="100" width="150" height="50" rx="8"/>
<text x="235" y="116" style="font-size:13px">Find people in</text>
<text x="235" y="134" style="font-size:13px">the directory</text>
<rect class="box" x="340" y="100" width="150" height="50" rx="8"/>
<text x="415" y="116" style="font-size:13px">Mark their own</text>
<text x="415" y="134" style="font-size:13px">tasks done</text>
<path class="line" marker-end="url(#wf3)" d="M310 125H338"/>
<rect class="box group" x="6" y="170" width="748" height="66" rx="10"/>
<text class="left" x="18" y="203">Manager, HR</text>
<rect class="box" x="160" y="178" width="150" height="50" rx="8"/>
<text x="235" y="194" style="font-size:13px">See reports&#x27;</text>
<text x="235" y="212" style="font-size:13px">fields, procedures</text>
<rect class="box" x="340" y="178" width="150" height="50" rx="8"/>
<text x="415" y="194" style="font-size:13px">Numbers, joinings,</text>
<text x="415" y="212" style="font-size:13px">leavings, progress</text>
<path class="line" marker-end="url(#wf3)" d="M310 203H338"/>
<path class="line" marker-end="url(#wf3)" d="M415 72V86H235V98"/>
<path class="line" marker-end="url(#wf3)" d="M415 150V164H235V176"/>
</svg>

## Find by what you want to do
| What you want to do | Where to look |
| --- | --- |
| Put it in for the first time | [Install](/plugin_hr?id=Install) |
| Know who sees which fields | [Who sees what](/plugin_hr?id=Who-sees-what) |
| See numbers, joinings, leavings, procedures | [HR home](/plugin_hr?id=HR-home) |
| Set the managers | [The manager column](/plugin_hr?id=The-manager-column) |
| Update, or undo | [Update and undo](/plugin_hr?id=Update-and-undo) |
| Something does not work | [FAQ](/plugin_hr?id=FAQ) |

## Requirements
- Exment 7.3.0 or later (PHP 8.2 or later)
- [HR pack](/pack_hr) ("HR" in Feature Management)

## Install
Note: being prepared for release (0.1.0). Once released, it is installed like the other official plugins, from "Free official plugins" of Feature Management or from [GitHub Releases](https://github.com/exceedone/exment-plugins/releases) ([Official plugins and packs](/plugin_official)).

1. In "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management", set "HR" to "Use" to add the [HR pack](/pack_hr). Put HR people in the role group "HR & general affairs" and employees in "Staff".
2. Install the plugin and turn on "HR app" in "Settings: System" → "Feature Management" (off at first).
3. When an administrator opens the home of the app, the role groups of the pack that do not have the permission yet are shown, with a button "Give these role groups the permission" (administrators only). After you press it and confirm, the members of those role groups can use the app, and it is written to the operation log. To change it later, use the role group page. Only opening the home changes no permission.

![The permission button](img/plugin_apps/requests_r5-access-button.png)

## Who sees what
| Who | Sees |
| --- | --- |
| Staff | The directory: name, department, title, extension and work location only. Their own personal fields and those of their reports |
| A manager (the column "Manager" of the staff list) | The personal fields (employee number, employment type, joining date, status, notes) and procedures of their reports |
| HR ("HR & general affairs", system administrators) | The personal fields of everyone, the numbers of people working, on leave and retired, joining and leaving this month, open procedures |
| People without a role of the HR pack | Nothing |

- The directory shows people only when a search word or a department is chosen, at most 50. There is no list of everyone, no sorting, no pages and no export.
- Opening the page of an employee with personal fields is written to the operation log of Exment (who saw whom).
- The fields shown are fixed in the app. No setting or URL can widen them.

**Permissions of the HR pack**: up to Exment 7.3.3, the HR pack gives the role "Staff" "View All Data" on the staff list, so staff can see all the fields of other people on the data pages of Exment. Remove "View All Data" on the staff list in "Settings: Users & Permissions" ("Admin Setting" on sites used since older versions) → "Role group" → "Staff" (the first permissions of the pack are planned to be fixed in Exment 7.3.4). The directory of this app still shows name, department, title, extension and work location.

![Directory (staff)](img/plugin_apps/hr_h1-directory-staff.png)

The page of an employee opened by someone of another department (directory fields only):

![Employee page](img/plugin_apps/hr_h2-employee-directory-only.png)

## HR home
HR people see the numbers of people working, on leave and retired, joining and leaving this month, and the open procedures with the progress of their tasks.

![HR home](img/plugin_apps/hr_h4-home-hr.png)

## The manager column
To let managers see the personal fields of their reports, an administrator presses 'Add the column "Manager"' on the home, and HR fills in the manager of each employee. Staff cannot edit the staff list, so they cannot make themselves a manager.

## Update and undo
- Update to a new version from the notices in Feature Management ([Official plugins and packs](/plugin_official)).
- When you move to a version of Exment that adds tables or columns to the HR pack, add them with [Update the pack] in Feature Management ([Packs](/pack)).

## FAQ
| Problem | Where to look |
| --- | --- |
| Opening the app gives 403 | Is the person in a role group of the HR pack ("HR & general affairs" or "Staff")? Did you press [Give these role groups the permission] on the home? |
| Not everyone is in the directory | The directory shows people only when a search word or a department is chosen, at most 50. People who left are not shown |
| A manager cannot see the fields of their reports | Did you press 'Add the column "Manager"' on the home, and did HR fill in the manager of each employee? |
| Staff can see the fields of other people on the data pages | Did you remove "View All Data" on the staff list from the role group "Staff"? ([HR pack](/pack_hr)) |

## Related
- [HR pack](/pack_hr)
- [Packs](/pack)
