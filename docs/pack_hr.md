# HR pack
A pack to manage the staff list, joining and leaving procedures, and the tasks of the procedures (Exment 7.3 and later). Set "HR" to "Use" in "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management" to add it. For how to add, update and undo it, see [Packs](/pack).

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
<svg class="flow" viewBox="0 0 760 200" role="img" aria-label="Flow of the work">
<title>Register in thestaff list → Make a procedurefor joining, leaving → Add tasks(person, deadline) → A notice7 days before → Mark thetasks done → Mark theprocedure done</title>
<defs><marker id="wf9" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">HR</text>
<rect class="box main" x="160" y="22" width="150" height="50" rx="8"/>
<text x="235" y="38" style="font-size:13px">Register in the</text>
<text x="235" y="56" style="font-size:13px">staff list</text>
<rect class="box" x="340" y="22" width="150" height="50" rx="8"/>
<text x="415" y="38" style="font-size:13px">Make a procedure</text>
<text x="415" y="56" style="font-size:13px">for joining, leaving</text>
<path class="line" marker-end="url(#wf9)" d="M310 47H338"/>
<rect class="box" x="520" y="22" width="150" height="50" rx="8"/>
<text x="595" y="38" style="font-size:13px">Add tasks</text>
<text x="595" y="56" style="font-size:13px">(person, deadline)</text>
<path class="line" marker-end="url(#wf9)" d="M490 47H518"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="116">Person in</text>
<text class="left" x="18" y="134">charge</text>
<rect class="box" x="160" y="100" width="150" height="50" rx="8"/>
<text x="235" y="116" style="font-size:13px">A notice</text>
<text x="235" y="134" style="font-size:13px">7 days before</text>
<rect class="box" x="340" y="100" width="150" height="50" rx="8"/>
<text x="415" y="116" style="font-size:13px">Mark the</text>
<text x="415" y="134" style="font-size:13px">tasks done</text>
<path class="line" marker-end="url(#wf9)" d="M310 125H338"/>
<rect class="box" x="520" y="100" width="150" height="50" rx="8"/>
<text x="595" y="116" style="font-size:13px">Mark the</text>
<text x="595" y="134" style="font-size:13px">procedure done</text>
<path class="line" marker-end="url(#wf9)" d="M490 125H518"/>
<path class="line" marker-end="url(#wf9)" d="M595 72V86H235V98"/>
<text class="sub" x="380" y="186">Employees find names, departments and extensions in the directory of the HR app</text>
</svg>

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
