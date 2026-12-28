# Workflow execution
The steps for a user to execute the actions of a workflow (apply, approve and so on).  
It is for the people who apply and approve. The administrator must do the [workflow settings](/workflow_setting) beforehand.

## Where to run it
| When | Use |
| --- | --- |
| Apply for or approve one record | The detail page of the data (the steps below) |
| Find all the data where it is your turn | [Pending tasks](/workflow_task) |
| Run the same action on many records at once | [Run workflow](/data_grid_tools#run-workflow) in the data list |

## Workflow implementation
1. When you open data, the current status and the working users / organizations who take the next action are displayed.
![Workflow screen](img/workflow/workflow_data2.png)  


2. When the login user has permission to take the next action, action buttons (for example [Apply], [Approve]) are displayed at the top right of the page.  
![Workflow screen](img/workflow/workflow_data1.png)  


3. Click a button. The confirmation dialog for executing the action is displayed.  
![Workflow screen](img/workflow/workflow_data3.png)  

   | Item | What it is |
   | --- | --- |
   | Action Name | The name of the action you execute now |
   | Status | The status before and after this action (for example Not applied → Applying) |
   | Next Work User | The users or organizations who take the next action. When the action is set to "Selected by the user who executed the previous action", you choose them here |
   | Comment | The comment of the action. Depending on the setting it is required, optional or not shown |

4. When the contents are fine, click [Submit]. The action is executed.

5. When the action is executed, the "current status" and the "current working users" change.  
Note: depending on the workflow settings, a key mark is shown on the "current status". In that case, the data is locked and cannot be edited or deleted.

![Workflow screen](img/workflow/workflow_data4.png)  

Note: from v7.1.0, you can also execute the action of several data checked in the data list at once. For details, see [Data list tools](/data_grid_tools?id=run-workflow).

### Example: apply for an expense and get it approved

<svg class="flow" viewBox="0 0 760 222" role="img" aria-label="From apply to completed"><title>When the applicant applies, the status goes from Not applied to Applying and the data cannot be edited. When Accounting approves, it becomes Completed. Send back returns it to Not applied, and the applicant can edit it again</title><defs><marker id="we1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"></path></marker></defs><rect class="box" x="10" y="70" width="180" height="84" rx="8"></rect><text x="100" y="98">Not applied</text><text class="sub" x="100" y="126">The applicant can edit</text><rect class="box main" x="290" y="70" width="180" height="84" rx="8"></rect><text x="380" y="98">Applying</text><text class="sub" x="380" y="126">Cannot be edited</text><rect class="box" x="570" y="70" width="180" height="84" rx="8"></rect><text x="660" y="98">Completed</text><text class="sub" x="660" y="126">Approved</text><path d="M308 94v-4a4 4 0 0 1 8 0v4" style="fill:none;stroke:var(--vp-c-text-2);stroke-width:1.6"></path><rect x="306" y="94" width="12" height="9" rx="2" style="fill:var(--vp-c-text-2)"></rect><path class="line" marker-end="url(#we1)" d="M190 112H288"></path><path class="line" marker-end="url(#we1)" d="M470 112H568"></path><rect x="202" y="44" width="74" height="28" rx="14" style="fill:var(--vp-c-brand-1)"></rect><text class="sub" x="239" y="59" style="fill:var(--vp-c-bg);font-weight:600">Apply</text><rect x="482" y="44" width="74" height="28" rx="14" style="fill:var(--vp-c-green-1)"></rect><text class="sub" x="519" y="59" style="fill:var(--vp-c-bg);font-weight:600">Approve</text><text class="sub" x="239" y="24">Applicant</text><text class="sub" x="519" y="24">Accounting</text><path class="line" marker-end="url(#we1)" d="M380 154V200H100V156"></path><rect class="box" x="188" y="186" width="104" height="28" rx="14"></rect><text class="sub" x="240" y="201">Send back</text></svg>

This goes through the workflow of the example in [Workflow settings](/workflow_setting#example-an-expense-request-workflow).

1. The applicant adds a record to "Expense request" and saves it. The status is "Not applied".
2. On the detail page, press [Apply] at the top right, write a comment and press [Submit]. The status becomes "Applying" and the data can no longer be edited.
3. People in Accounting see a number on the pending task icon (and get a notification, if one is set).
4. Someone in Accounting opens the data, presses [Approve] and [Submit]. The status becomes "Completed".
5. To ask for changes, they press [Send back] instead of [Approve]. The status goes back to "Not applied" and the applicant can edit it again.

## Checking your pending tasks
The data on which you need to execute an action can be checked across all tables, from the pending task icon at the top right of the page or on the pending task list screen.  
See [Pending tasks](/workflow_task) for details.

## Resetting the workflow of data

The workflow of data in progress can be reset. Do this when the workflow can no longer proceed for some reason.  
A reset deletes the workflow record of that data (including the history of its actions) and puts it back to the start status. It cannot be undone.  
The reset is done by a command on the server. Run the following command in the root directory of the project. The table name is the "Table Name (alphanumeric)", and the ID is the ID of the data.

~~~
php artisan exment:workflow-clear (table name) (ID)

# Example: reset the workflow progress of the data with table name "estimate" and ID "6"
php artisan exment:workflow-clear estimate 6

# Example: reset the workflow progress of the data with table name "syusseki" and ID "600"
php artisan exment:workflow-clear syusseki 600
~~~

## Common problems
| Problem | Where to look |
| --- | --- |
| No action button is shown | Are you a work user of the current status ("Current work users" on the detail page)? For a Table Only workflow, does the data match the condition of the action? |
| "This action cannot be performed. Another user may have executed the workflow." | Someone did it first. Open the page again and check the current status |
| You approved, but the status did not change | The action needs two or more people ("Condition to advance to next status"). The status changes when enough people have done it |
| You cannot edit the data | The current status has "Cannot Edit Data" (key mark). Ask for it to be sent back, or ask the administrator |
| "The following working user does not exist" | Ask the administrator to check the work users of the action |

## Next
- [Pending tasks](/workflow_task)
- [Workflow settings](/workflow_setting)
