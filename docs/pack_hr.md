# HR pack
A pack to manage the staff list, joining and leaving procedures, and the tasks of the procedures (adding it from "Feature Management" is available from 8.0). Set "HR" to "Use" in "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management" to add it. For how to add, update and undo it, see [Packs](/pack).

> **With the current Exment 7.3, choose "HR pack" on the [template screen](/template) to add it.** Adding it from "Feature Management" and the page "HR outlook" are available from 8.0. The pack of 7.3 may have fewer columns than the table on this page.

## What it adds
| Table | Contents |
| --- | --- |
| Staff list (hr_employee) | Employee number, user, department, title, employment type, joining date, extension, work location, status, notes, contract end, qualifications, qualification end |
| Joining and leaving procedures (hr_procedure) | Subject, type, person, employee, planned date, status, person in charge, notes |
| Tasks (hr_procedure_task) | Contents, person in charge, deadline, done (child of a procedure) |

Role groups: "HR & general affairs", "Staff".  
Notice: the planned date of a procedure is told 7 days before.

> **Permissions of the staff list**: the staff list is personal data. Up to Exment 7.3.3, the HR pack gave the role group "Staff" "View All Data" on the staff list, so employees could see all the fields of other people on the data pages. On sites where it is already added, remove "View All Data" on the staff list in "Settings: Users & Permissions" ("Admin Setting" on sites used since older versions) → "Role group" → "Staff". Have the employees use the directory of the [HR app](/plugin_hr) (only name, department, title, extension and work location).

## Good for
- Companies that keep the staff list in Excel and want to keep the department, title and extension always up to date.
- Companies that want to carry out the procedures of each joining and leaving (preparing a PC, accounts, insurance, things to return and so on) without missing anything: who does what, by when.
- Companies that do not want to miss the contract end of contract employees or the end of qualifications.

## Flow of the work
<figure class="dg" data-dg="pack_hr" role="group" aria-label="Flow of the work">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-idcard"></i>HR</div><div class="dg-row">
<div class="dg-node c-blue sm main"><i class="dg-i i-list"></i><div class="dg-t"><b>Register in the staff list</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-flow"></i><div class="dg-t"><b>Make a procedure for joining, leaving</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-pencil"></i><div class="dg-t"><b>Add tasks</b><small>(person, deadline)</small></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-user"></i>Person in charge</div><div class="dg-row">
<div class="dg-node c-teal sm"><i class="dg-i i-bell"></i><div class="dg-t"><b>A notice 7 days before</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-list"></i><div class="dg-t"><b>Mark the tasks done</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-check"></i><div class="dg-t"><b>Mark the procedure done</b></div></div>
</div></div>
<div class="dg-foot box">Employees find names, departments and extensions in the directory of the HR app</div>
<figcaption>Flow of the work</figcaption>
</figure>

## First settings
1. Put the HR people in the role group "HR & general affairs" and the employees in "Staff".
2. Check the note "Permissions of the staff list" above.
3. Change the choices of employment type, status and procedure type to fit your company.
4. If you have a staff list now, [import](/data_import_export) it into the staff list.

## Outlook page and business apps
- **HR outlook** (Exment itself, "HR outlook" in Feature Management): on one page, the number of people by status, employment type and department, the coming joinings and leavings, and the contracts and qualifications ending soon. The permissions of the viewer decide which rows are counted and shown.
- **[HR](/plugin_hr)** (official plugin): the directory, the page of an employee, my tasks, and HR numbers and procedures. The rules of the app decide what is shown to whom.

## FAQ
| Problem | Where to look |
| --- | --- |
| Employees can see the personal fields of other people | Did you remove "View All Data" on the staff list from the role group "Staff"? |
| The notice of a procedure does not come | Is the [task schedule](/additional_task_schedule) running? Is the planned date entered? |

## Related
- [Packs](/pack)
- [HR (official plugin)](/plugin_hr)
