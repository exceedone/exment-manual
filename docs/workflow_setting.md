# Workflow settings
This page explains how to create a "workflow", such as application and approval, and make it usable in tables.  
It is for system administrators. For what users do with a finished workflow, see [Workflow execution](/workflow_execution).

If one of the [workflow setting examples](/workflow_example) is close to the flow you want, start from it: it is quicker.

The flow of the settings is as follows.

1. **Step1. Status setting**: decide the states, such as "Not applied", "Waiting for approval" and "Completed".
2. **Step2. Action setting**: decide the operations, such as "Apply" and "Approve", and who can execute them.
3. **Setting Complete**: complete the settings of the workflow. After this, statuses cannot be added, deleted or reordered.
4. **Step3. Notify setting**: decide the notifications sent when the workflow is executed.
5. **Step4. Usage settings**: decide in which tables it is used.

Note: statuses and actions can also be created and edited directly on the flow chart. See [Flow designer](/workflow_design) for details.

## What is a workflow?
A workflow is "the flow of a series of exchanges in a business task".  
Many tasks have a flow of "who starts it, who judges and processes it, and how it is completed".  
When you set a workflow in Exment, you can execute a flow such as the following.

![Workflow screen](img/workflow/workflow1.png)  
- A user applies to the administration department for expenses
- The administration department approves the expense application, or rejects it
- The data of approved expenses cannot be modified afterwards

Drawn with statuses (boxes) and actions (arrows), it looks like this.

<svg class="flow has-tall" viewBox="0 0 760 210" role="img" aria-label="An expense request workflow">
<title>From Not applied, "Apply" leads to Applying; from Applying, "Approve" leads to Completed and "Send back" returns to Not applied</title>
<defs><marker id="ws1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="20" y="50" width="160" height="70" rx="8"/><text x="100" y="74">Not applied</text><text class="sub" x="100" y="98">start status</text>
<rect class="box" x="300" y="50" width="160" height="70" rx="8"/><text x="380" y="74">Applying</text><text class="sub" x="380" y="98">Cannot Edit Data: YES</text>
<rect class="box main" x="580" y="50" width="160" height="70" rx="8"/><text x="660" y="74">Completed</text><text class="sub" x="660" y="98">last row of the table</text>
<path class="line" marker-end="url(#ws1)" d="M180 85H298"/><text x="240" y="70">Apply</text><text class="sub" x="240" y="102">created user</text>
<path class="line" marker-end="url(#ws1)" d="M460 85H578"/><text x="520" y="70">Approve</text><text class="sub" x="520" y="102">Accounting</text>
<path class="line" style="stroke-dasharray:6 4" marker-end="url(#ws1)" d="M380 120V165H100V122"/><text x="240" y="182">Send back</text><text class="sub" x="240" y="200">Accounting, special action</text>
</svg><svg class="flow-tall" viewBox="0 0 360 346" role="img" aria-label="An expense request workflow"><rect width="360" height="346" rx="12" fill="#ffffff"/><rect x="14" y="14" width="332" height="59" rx="10" fill="#eef4ff" stroke="#1d5fd6" stroke-width="1.5"/><text x="26" y="39" font-size="16" fill="#0f2150" font-weight="700">Not applied</text><text x="26" y="61" font-size="14" fill="#0f172a">The first status</text><path d="M180 76V98" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 96h14l-7 9z" fill="#0f2150"/><text x="194" y="95.0" font-size="14" fill="#0f2150" font-weight="700">Apply (the creator)</text><rect x="14" y="107" width="332" height="59" rx="10" fill="#eef4ff" stroke="#127f8e" stroke-width="1.5"/><text x="26" y="132" font-size="16" fill="#0f2150" font-weight="700">Applying</text><text x="26" y="154" font-size="14" fill="#0f172a">The data cannot be edited</text><path d="M180 169V191" stroke="#0f2150" stroke-width="2.5" fill="none"/><path d="M173 189h14l-7 9z" fill="#0f2150"/><text x="194" y="188.0" font-size="14" fill="#0f2150" font-weight="700">Approve (Accounting)</text><rect x="14" y="200" width="332" height="59" rx="10" fill="#eef4ff" stroke="#0f2150" stroke-width="1.5"/><text x="26" y="225" font-size="16" fill="#0f2150" font-weight="700">Completed</text><text x="26" y="247" font-size="14" fill="#0f172a">The last status</text><rect x="14" y="273" width="332" height="59" rx="10" fill="#ffffff" stroke="#0f2150" stroke-width="1.5" stroke-dasharray="5 4"/><text x="26" y="298" font-size="16" fill="#0f2150" font-weight="700">Send back (Accounting)</text><text x="26" y="320" font-size="14" fill="#0f172a">Applying → back to Not applied</text></svg>


## Glossary
The terms used in the workflow of Exment.

![Workflow screen](img/workflow/workflow2.png)  

##### Workflow  
The whole flow of a task, such as application and approval.

##### Status  
The current state of the workflow.  
Example: Not applied, Waiting for approval, Completed

##### Action  
An operation executed by a user. When it is executed, the data moves from one status to another status.  
Example: Apply, Approve, Reject, Send back

##### Working user  
The user whose turn it is to execute the next action.


## List screen display
The system administrator clicks "Settings: Data & Screens" ("Admin Setting" on sites used since older versions) → "Workflow" in the menu.  
A list of the saved workflows is displayed.


## Create New

1. Click the [New] button at the top right of the list screen.
2. "Step1. Status setting" of the workflow creation screen is displayed. Enter the necessary items.

### Step1. Status setting
Set the statuses of the workflow.

![Workflow screen](img/workflow/workflow_status1.png)  

#### Workflow display name ※ required
- The name of the workflow shown on the screen. Japanese can also be used. Up to 30 characters. (Example: Approval flow)

#### Workflow type ※ required
- The type of the workflow to create. Select either "Generic" or "Table Only".  
Note: it cannot be changed after creation.

| When | Choose |
| --- | --- |
| You want the same flow (apply → approve and so on) in several tables | Generic |
| You want the value of a column, such as the amount, to decide where it goes | Table Only |
| You want the person in a column of the data, such as "Person in charge", to approve | Table Only |

##### Generic  
The workflow can be used in several tables.  
Select this when you want to use only standard statuses and actions, such as "Apply", "Approve" and "Reject".
##### Table Only  
The workflow can be used only in the table selected at creation. In return, you can change where an action leads by using the custom columns of that table.  
Example: in the "Expense settlement" table, when the custom column "Amount" is 100,000 yen or more, the "General manager approval" action is executed, and when it is less than 100,000 yen, the "Section manager approval" action is executed.

#### Start status name ※ required
- Set the status name for the state where the workflow has not been executed yet.


#### Status settings
- Define the settings of the workflow and the statuses to use.  
Note: make the status in the last row of the table the one that means the flow is completed.
##### Status Name  
The name of the status.
##### Cannot Edit Data  
Whether the target data cannot be edited while it is in this status. When you do not want it edited, set YES.  
Example: the data can be edited and deleted while "Not applied", but you do not want it edited or deleted while "Applying" or "Completed". In this case, set YES for "Applying" and "Completed".




### Step2.Action setting

![Workflow screen](img/workflow/workflow_action0.png)  
#### Workflow View Name  
The display name set in the status setting is shown.
#### Status Name  
The status names set in the status setting are shown.
#### Grant editing permission  
When the workflow is executed, the "next working user" is given rights to the data: the edit permission when YES, the view permission when NO.
#### Execution User - Base User ※ required  
Set the user used as the base when the executable user of an action is "Obtained from execution user information". You can select from "First Execution User", "Execution User" and "Created Data User".

#### Action settings
- Set the actions executed in the workflow.
##### Action Name  
The name of the action.
##### Before Status  
Set the status in which the action can be executed.  
Example: when the status before execution is "Not done", the action can be executed if the status of the data is "Not done".
##### Action Setting  
Set what the action does. Click the [Change] button to change the setting.  
The contents depend on the workflow type.

  Note: when the workflow type is "Generic":  
    Set the status after this action is executed. Select a status different from the "Before Status".
![Workflow screen](img/workflow/workflow_action1.png ':size=700')
  Note: when the workflow type is "Table Only":  
Set the conditions for executing the action and the status after execution. Up to three combinations of condition and status can be set.
![Workflow screen](img/workflow/workflow_action3.png)

> When the column type of a condition item is "Select (from the list of values in another table)", the text shown as the condition value can be changed in the [Heading display column setting](/table?id=heading-display-column-setting).

#### Work User (executable users)  

Select the users, organizations and so on that can execute this action. Click the [Change] button to change the setting.
![Workflow screen](img/workflow/workflow_action4.png)  

There are three ways to choose.

| When | Choose |
| --- | --- |
| The applicant picks the approver each time | Selected by the user who executed the previous action |
| The approving users or organizations are always the same | Set in advance |
| It goes to someone set for each user, such as the applicant's "Manager" | Obtained from execution user information |

Note: the first action (the one that leaves the start status, such as "Apply") can only use "Set in advance". Before the first action there is no "previous action" whose user could choose.

##### Executable user: Selected by the user who executed the previous action
The user who executes the action chooses, each time, which user or organization it goes to.
  
![Workflow screen](ja/img/workflow/workflow_action8.png)

##### Executable user: Set in advance
The administrator decides beforehand which user or organization it goes to. The flow proceeds as set.
  
![Workflow screen](ja/img/workflow/workflow_action9.png)

**■ Setting items**

- <span class="heading_smaller_than_h5">User</span>  
The specified users can execute the action.

- <span class="heading_smaller_than_h5">Organization</span>  
The users who belong to the specified organizations can execute the action.

- <span class="heading_smaller_than_h5">Custom column</span>  
The user or organization set in the custom column of the target data can execute the action. This is only for "Table Only".

- <span class="heading_smaller_than_h5">System > Created User</span>  
The user who created the custom data can execute the action.


##### Executable user: Obtained from execution user information
The destination is decided from the information of the user who executes the workflow. The value of a user / organization item set for that user (such as the superior) is taken, and the action goes to that user or organization.

- Example 1: when the superior of User A is "General manager X", the action goes to General manager X
- Example 2: when the superiors of User B are "General manager Y" and "General manager Z", the action goes to General managers Y and Z
  
![Workflow screen](ja/img/workflow/workflow_action10.png)

Note: for this function, the system administrator must add columns of the custom column type "User" or "Organization" to the "User" table beforehand. Also, "Index Enabled" must be YES for these columns.

![Workflow screen](ja/img/workflow/workflow_action11.png)

**■ Base user**

The user used as the base when the executable users are got. It is [set for each workflow](/workflow_setting?id=Execution-User-Base-User-※-required).

- "First Execution User": based on the user who executed the first action of the flow.
- "Execution User": based on the user who executed the action concerned.
- "Created Data User": based on the user who created the data.

> For how the behavior differs by base user, see [Workflow examples](/workflow_example).

**■ Custom column**

The "User" and "Organization" columns of the user table are shown as candidates. When the action is executed, the user or organization set in that column of the base user can execute the next action.


#### Option Setting > Condition to advance to next status  
Set how many people must execute this action before the data goes to the next status.  
Note: usually, the flow proceeds when one person executes it. Change this value when you want something like "go to the next status only when 3 or more people have approved" or "go to the next status only when all users of the administration organization have approved".

#### Option Setting > Comment  
Whether a comment can be entered when the action is executed.  
You can select from "Required", "Nullable" and "Not Use".  
Note: an action set to "Required" has no button on the notification card of [LINE](/line?id=executing-workflow-actions-from-line), and cannot be executed from LINE.

#### Option Setting > Special action  
The label on the screen is "Ignore as Work User". When it is checked, the "executable users" of this action are not included in the current working users.  
(The current working users are the users who can execute some workflow action in the current status.)  
Check it for actions such as one where the administrator approves as a special case.  
Note: when a working user is assigned only to "special actions", that user is not notified, and is not shown in "Current Work Users" either.

<span class="small">Note: the main use is an action to bring a workflow in progress back to the beginning with administrator permission, or to bring a flow to completion as a special case.</span>

#### Differences from a normal action
| Outline | Normal | Special action |
| ---- | ---- | ---- |
| Executable user setting | No limit | "Selected by the user who executed the previous action" cannot be used |
| Notification to the target users | Sent | Not sent |
| Display in "Current Work Users" | Shown | Not shown |
| Display in [Pending tasks](/workflow_task) | Shown | Not shown |


### Setup completed
When both the status setting and the action setting are done, the "Setting Complete" button is shown at the top right of the page.

![Workflow screen](img/workflow/workflow_beginning1.png)  

Click it to complete the settings of the workflow.  
Note: after the setting is completed, the following can no longer be done.
- Adding, deleting and reordering statuses

Status names, "Cannot Edit Data" and the actions can still be changed after the setting is completed.

If you set "Add Notify" to YES in the confirmation, a notification setting is made that sends an in-system notification to the "next work user" each time the workflow is executed. This item is shown only when you complete the setting; to change it later, use the [Notify](/notify) page.




### Step3.Notify setting
Step 3 and step 4 are displayed after [Setting Complete] has been executed.  
Set the notifications sent when the workflow is executed. For the setting items, see [Notification / Email sending settings](/notify).

### Step4.Usage settings
Set which workflow is executed in which table.  
![Workflow screen](img/workflow/workflow_beginning2.png)  

- For each table, the workflows shown are the "Generic" ones and the ones created only for that table, whose setting is completed.

- To use a workflow, check the "Available" checkbox.

- To switch workflows by date, enter dates in "Use Start Date" and "Use End Date". Save them so that the periods do not overlap.

- If you change the workflow a table uses, data already in progress goes on with the old workflow.


This completes the workflow settings.  
To actually execute a workflow, see [Workflow execution](/workflow_execution).

### Example: an expense request workflow
This builds the "Not applied → Applying → Completed" flow of the picture above, from start to end.  
First make an "Expense request" table and an organization "Accounting".

1. Open "Settings: Data & Screens" ("Admin Setting" on sites used since older versions) → "Workflow" and press [New].
2. In **Step1. Status setting**, enter the following and save.
   - Workflow display name: "Expense request flow"
   - Workflow Type: "Generic"
   - Start Status Name: "Not applied"
   - Status row 1: Status Name "Applying", Cannot Edit Data "YES"
   - Status row 2: Status Name "Completed", Cannot Edit Data "YES" (the last row is the completed status)
3. In **Step2. Action setting**, enter these three rows and save.

   | Action Name | Before Status | After Status | Work User | Ignore as Work User (special action) |
   | --- | --- | --- | --- | --- |
   | Apply | Not applied | Applying | Set in advance > System > Created user | Off |
   | Approve | Applying | Completed | Set in advance > organization "Accounting" | Off |
   | Send back | Applying | Not applied | Set in advance > organization "Accounting" | On |

   Make the comment of "Send back" "Required", so that a reason is written.
4. Press [Setting Complete] at the top right. With "Add Notify" set to YES, the next work users get a notification.
5. In **Step4. Usage settings**, check the box for the "Expense request" table and save.
6. Add one record to "Expense request", and check that an [Apply] button is shown at the top right of its detail page.

Other flows (by amount, to the manager, locking data) are in the [workflow setting examples](/workflow_example).



### Deleting a workflow
A registered workflow setting can be deleted.  
When you delete a workflow setting that is already in use, note the following.

- The workflow setting cannot be restored.
- Workflows in progress become invalid.
- **Even when "Cannot Edit Data" is YES in the status setting, the data that could not be edited becomes editable again.**

![Workflow screen](ja/img/workflow/workflow4.png)  



### Other detailed specifications

- With "Executable user: Obtained from execution user information" and "Execution User - Base User: Execution User", when "Option Setting > Condition to advance to next status" is 2 people or more, the next working users are got based on the user who executed last.  
Example: when "Condition to advance to next status" is 3 people, the base user for getting "the users who execute the next action" is only the third user who executed the action. The information of the first and second users is not got.

- For actions with the same "Before Status", "Executable user: Set in advance" and "Executable user: Selected by the user who executed the previous action" cannot be set at the same time. (Except when "Executable user: Set in advance" is made a "special action".)

- For actions with the same "Before Status", "Executable user: Obtained from execution user information" and "Executable user: Selected by the user who executed the previous action" cannot be set at the same time. (Except when "Executable user: Obtained from execution user information" is made a "special action".)


## Common problems
| Problem | Where to look |
| --- | --- |
| The user or organization you want is not offered as a work user | Does it have rights to see the table ([role groups](/role_group))? Without them it is not offered |
| With "Obtained from execution user information", no column can be chosen | In the "User" table, are the "User" / "Organization" columns set to "Index Enabled" YES? |
| The [Setting Complete] button is not shown | Did you save both the status setting and the action setting? |
| You want to add a status but cannot | After the setting is completed, statuses cannot be added, deleted or reordered. Make a new workflow |
| No action button is shown on the data | Is "use" checked in Step4. Usage settings? Is today inside the start and end dates? Is the logged-in user a work user of the action? |
| "The following working user does not exist" is shown | Does the organization of the work users have members? Does the column used by "Obtained from execution user information" have a value? |
| A workflow is stuck and cannot go on | [Resetting the workflow of data](/workflow_execution#resetting-the-workflow-of-data) puts that data back to the start |

## Next
- [Flow designer](/workflow_design) (build and change it as a picture)
- [Workflow setting examples](/workflow_example)
- [Workflow execution](/workflow_execution)
