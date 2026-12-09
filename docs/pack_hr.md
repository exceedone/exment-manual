# HR pack
A pack to manage the staff list, joining and leaving procedures, and the tasks of the procedures (Exment 7.3 and later). Set "HR" to "Use" in "Admin Setting" → "Feature Management" to add it. For how to add, update and undo it, see [Packs](/pack).

## What it adds
| Table | Contents |
| --- | --- |
| Staff list (hr_employee) | Employee number, user, department, title, employment type, joining date, extension, work location, status, notes, contract end, qualifications, qualification end |
| Joining and leaving procedures (hr_procedure) | Subject, type, person, employee, planned date, status, person in charge, notes |
| Tasks (hr_procedure_task) | Contents, person in charge, deadline, done (child of a procedure) |

Role groups: "HR & general affairs", "Staff".  
Notice: the planned date of a procedure is told 7 days before.

> **Permissions of the staff list**: the staff list is personal data. Up to Exment 7.3.3, the HR pack gave the role group "Staff" "View All Data" on the staff list, so employees could see all the fields of other people on the data pages. On sites where it is already added, remove "View All Data" on the staff list in "Admin Setting" → "Role group" → "Staff". Have the employees use the directory of the [HR app](/plugin_hr) (only name, department, title, extension and work location).

## Good for
- Companies that keep the staff list in Excel and want to keep the department, title and extension always up to date.
- Companies that want to carry out the procedures of each joining and leaving (preparing a PC, accounts, insurance, things to return and so on) without missing anything: who does what, by when.
- Companies that do not want to miss the contract end of contract employees or the end of qualifications.

## Flow of the work
```
HR: register in the staff list (joining date, department, employment type, contract and qualification ends)
When a joining or leaving is decided: make a procedure (type, planned date, person in charge) → add tasks (contents, person in charge, deadline)
  → a notice 7 days before → the person in charge marks the tasks done → mark the procedure done
Employees: find names, departments and extensions in the directory of the HR app
```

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
