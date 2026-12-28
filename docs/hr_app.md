# HR outlook
See the staff list and the joining and leaving procedures of the HR pack on one page: the headcount, who will join and leave, the people whose contract or qualification is due soon, and the headcount by department and by employment type.

Note: This feature can be used in Exment v8.0.0 and later. It is off at first. In "[Feature management](/feature)", set "HR outlook" to "Use".  
Note: It works on a site where the HR pack (template) is installed.

## How to open
Press [HR outlook] on the list page of the staff list or the joining and leaving procedures (the URL is `/hr_board`).

## The page
![The HR outlook page](ja/img/hr_app/hr_app1.png)

| Panel | Contents |
|---|---|
| Counts | The people employed (with those on leave), joining and leaving within 30 days, contracts and qualifications due within 60 days |
| Joining and leaving | Among the procedures not completed, the ones scheduled within 30 days and the ones past (in red) |
| Contracts and qualifications | The people whose "Contract ends" or "Qualification expires" is within 60 days, and those past it. For a qualification, its name is shown too |
| Headcount by department / Headcount by employment type | The number of the people employed and on leave |

- People who have retired are not counted.

## Personal data and permissions
This page counts and shows **only the data that the viewer may read**.

- A person without the permission to read the table of the staff list sees neither the headcount nor the names.
- A person whose permission on the table is "View" (not "View All Data") counts only the data shared with them.
- A person who may not read the table of the joining and leaving procedures does not see the panel of the joining and leaving.

The permissions are set in "[Role group](/role_group)". In the HR pack, the role group "HR & general affairs" may read the staff list and the procedures.

## Sites that installed the HR pack before
The columns "Contract ends", "Qualification" and "Qualification expires" of the staff list were added in the HR pack of v8.0.0. A site that installed the HR pack before does not have these columns, so the panel of the contracts and qualifications is not shown. To use it, add columns with the same column names (`contract_end`, `qualification` and `qualification_expiry`) to the table of the staff list (the due dates are dates, the qualification is a one-line text).
