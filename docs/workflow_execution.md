# Workflow execution
The steps for a user to execute the actions of a workflow (apply, approve and so on).  
It is for the people who apply and approve. The administrator must do the [workflow settings](/workflow_setting) beforehand.

<!-- mv:workflow -->
**Watch the video (59 seconds)**  
An expense request as the example: what the applicant and the approver do.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/workflow_en.webp" width="1280" height="720" aria-label="Workflow execution" style="max-width:100%;height:auto"><source src="/media/howto/workflow_en.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="en" label="English" src="/docs/media/howto/workflow_en.vtt?v=b1"></video>

<small>Voice: Kokoro (synthetic voice). Data and names on the screens are fictional.</small>
<!-- /mv:workflow -->

## Where to run it
| When | Use |
| --- | --- |
| Apply for or approve one record | The detail page of the data (the steps below) |
| Find all the data where it is your turn | [Pending tasks](/workflow_task) |
| Run the same action on many records at once | [Run workflow](/data_grid_tools#run-workflow) in the data list |

## Workflow implementation
1. When you open data, the current status and the working users / organizations who take the next action are displayed.
!["Current Status" and "Current Work Users" on the data detail page](img/workflow/workflow_data2.png)  


2. When the login user has permission to take the next action, action buttons (for example [Apply], [Approve]) are displayed at the top right of the page.  
![The [Apply] button at the top right of the data detail page](img/workflow/workflow_data1.png)  


3. Click a button. The confirmation dialog for executing the action is displayed.  
![The dialog that confirms the action](img/workflow/workflow_data3.png)  

   | Item | What it is |
   | --- | --- |
   | Action Name | The name of the action you execute now |
   | Status | The status before and after this action (for example Not applied → Applying) |
   | Next Work User | The users or organizations who take the next action. When the action is set to "Selected by the user who executed the previous action", you choose them here |
   | Comment | The comment of the action. Depending on the setting it is required, optional or not shown |

4. When the contents are fine, click [Submit]. The action is executed.

5. When the action is executed, the "Current Status" and the "Current Work Users" change.  
Note: depending on the workflow settings, a key mark is shown on the "Current Status". In that case, the data is locked and cannot be edited or deleted.

![The detail page after applying: the status is "Applying" with a lock mark](img/workflow/workflow_data4.png)  

Note: from v7.1.0, you can also execute the action of several data checked in the data list at once. For details, see [Data list tools](/data_grid_tools?id=run-workflow).

### Example: apply for an expense and get it approved

<figure class="dg" data-dg="workflow_execution" role="group" aria-label="From apply to completed">
<div class="dg-row">
<div class="dg-node c-gray"><i class="dg-i i-pencil"></i><div class="dg-t"><b>Not applied</b><small>The applicant can edit</small></div></div>
<div class="dg-two"><div class="dg-arrow"><span>Apply <em>Applicant</em></span></div><div class="dg-arrow back c-amber"><span>Send back</span></div></div>
<div class="dg-node c-blue main"><i class="dg-i i-lock"></i><div class="dg-t"><b>Applying</b><small>Cannot be edited</small></div></div>
<div class="dg-arrow c-green"><span>Approve <em>Accounting</em></span></div>
<div class="dg-node c-green"><i class="dg-i i-check"></i><div class="dg-t"><b>Completed</b><small>Approved</small></div></div>
</div>
<figcaption>When the applicant applies, the status goes from Not applied to Applying and the data cannot be edited. When Accounting approves, it becomes Completed. Send back returns it to Not applied, and the applicant can edit it again</figcaption>
</figure>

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
