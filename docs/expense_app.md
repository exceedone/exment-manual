# Expense outlook
See the expense claims of the request pack on one page: the amount applied for this month, the claims waiting for approval, and this month's amounts by department and by account.

Note: This feature can be used in Exment v8.0.0 and later. It is off at first. In "[Feature management](/feature)", set "Expense outlook" to "Use".  
Note: It works on a site where the request pack (template) is installed.

## How to open
Press [Expense outlook] on the list page of the expense claims (the URL is `/expense_board`).

## The page
![The Expense outlook page](ja/img/expense_app/expense_app1.png)

| Panel | Contents |
|---|---|
| Counts | The amount and the number of the claims of this month, and the number and the amount of the claims waiting for approval |
| Expense claims waiting for approval | The oldest application date comes first. The applicant, the department, the days since the application and the amount are shown too |
| Amounts by department | The totals of this month's expense claims by department |
| Amounts by account | The totals of the lines of this month's expense claims by account |

- The amount of this month is the total of the expense claims whose application date is in this month.
- The claims waiting for approval are those "being applied for" in the workflow (the data is locked and not yet completed). Claims sent back and approved claims are not included.

## Permissions
This page counts and shows **only the data that the viewer may read**.

- An applicant (role group "Applicants") counts only their own claims.
- An approver (role group "Approvers") counts all the claims.
- A person without the permission to read the expense claims sees neither amounts nor titles.
- A person who may not read the table of the expense lines does not see the panel of the amounts by account.

## Sites that installed the request pack before
The column "Department" of the expense claims was added in the request pack of v8.0.0. A site that installed the request pack before does not have this column, so the panel of the amounts by department is not shown. To use it, add an organization column with the column name `department` to the table of the expense claims, and put it on the form too.
