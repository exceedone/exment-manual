# Workflow setting example
Examples of workflow settings, for the system administrators who build workflows. Choose the example closest to the flow you want to make, and enter it as shown.  
For the meaning of each item, see [Workflow settings](/workflow_setting).

In every example, after you enter up to Step2 and save, do "[What to do after the settings](?id=what-to-do-after-the-settings)" to make the workflow usable.

| The flow you want to make | Example |
|---|---|
| A simple flow: apply, then approve or reject | [Apply → Approve / Reject](#example1) |
| Divide the approver (the action) by the amount of the applied data | [Apply → General manager approval or section manager approval / Reject](#example2) |
| Check in 2 stages. Both checkers are decided from the superior columns of the applicant | [Not applied → Check 1 → Check 2 → Completed (obtained from the first execution user information)](#example4) |
| Check in 2 stages. The second checker is the superior of the first checker | [Not applied → Check 1 → Check 2 → Completed (obtained from execution user information)](#example5) |
| Lock data (cannot be edited or deleted) | [Lock data](#example3) |




<a id="example1"></a>

## Apply → Approve / Reject

How to set a simple flow where data is applied for, and approved or rejected.

![Approved, the request is completed; rejected, it returns to Not done](img/workflow/fig-example1.webp)  
- A user applies to the administration group
- The administration group approves the application, or rejects it
- Approved data cannot be modified afterwards

<figure class="dg" data-dg="workflow_example" role="group" aria-label="The flow of Apply → Approve / Reject">
<div class="dg-row">
<div class="dg-node c-gray"><i class="dg-i i-pencil"></i><div class="dg-t"><b>Not done</b><small>start status</small></div></div>
<div class="dg-two"><div class="dg-arrow"><span>Apply <em>created user</em></span></div><div class="dg-arrow back c-amber"><span>Reject <em>Administration group, special action</em></span></div></div>
<div class="dg-node c-blue main"><i class="dg-i i-lock"></i><div class="dg-t"><b>Applying</b><small>cannot be edited</small></div></div>
<div class="dg-arrow c-green"><span>Approve <em>2 of the group</em></span></div>
<div class="dg-node c-green"><i class="dg-i i-lock"></i><div class="dg-t"><b>Completed</b><small>cannot be edited</small></div></div>
</div>
<figcaption>From Not done, "Apply" leads to Applying; from Applying, "Approve" leads to Completed and "Reject" returns to Not done</figcaption>
</figure>


### Step1. Status setting

![Step1. Status setting, filled in for this example](img/workflow/workflow_example_status1.png)  

- **Workflow View Name** : any name

- **Workflow Type** : "Generic"

- **Start Status Name** : "Not done"

- **Status, 1st row**  
Status Name: "Applying"  
Cannot Edit Data: "YES"  

- **Status, 2nd row**  
Status Name: "Completed"  
Cannot Edit Data: "YES"  


### Step2.Action setting

![Step2. Action setting, filled in for this example (Apply, Approve, Reject)](img/workflow/workflow_example_action0.png)  

- **Action setting, 1st row**  
Action Name: "Apply"  
Before Status: "Not done"  
Action Setting > After Status: "Applying"  
Executable user : "Created User"  
Option Setting > Condition to advance to next status : "1 or more people execute"  
Option Setting > Comment : "Nullable"  


- **Action setting, 2nd row**  
Action Name: "Approve"  
Before Status: "Applying"  
Action Setting > After Status: "Completed"  
Executable user : "Administration group" (create the organization "Administration group" beforehand)  
Option Setting > Condition to advance to next status : "2 or more people execute" (it is completed when two people of the group approve; if one is enough, choose "1 or more people execute")  
Option Setting > Comment : "Nullable"  
Option Setting > Special action : not checked  


- **Action setting, 3rd row**  
Action Name: "Reject"  
Before Status: "Applying"  
Action Setting > After Status: "Not done"  
Executable user : "Administration group" (create the organization "Administration group" beforehand)  
Option Setting > Condition to advance to next status : "1 or more people execute"  
Option Setting > Comment : "Required"  
Option Setting > Special action : checked  











<a id="example2"></a>

## Apply → General manager approval or section manager approval / Reject

How to set a flow where the action and the person in charge are divided by the amount of the applied data.

![100,000 yen or more goes to the general manager, less than that to the section manager. Rejected, it returns to Not applied](img/workflow/fig-example2.webp)
  
- A user applies for expenses
- When the "Amount" of the applied data is 100,000 yen or more, it goes to the general manager automatically; when it is less than 100,000 yen, to the section manager
- The general manager or the section manager approves the application, or rejects it
- Approved data cannot be modified afterwards


### Step1.Status setting

![Workflow screen](img/workflow/workflow_example2_1.png)  

- **Workflow View Name** : any name

- **Workflow Type** : "Table Only"

- **Table** : select the table in which the workflow is executed

- **Start Status Name** : "Not applied"

- **Status, 1st row**  
Status Name: "Applying to general manager"  
Cannot Edit Data: "YES"  

- **Status, 2nd row**  
Status Name: "Applying to section manager"  
Cannot Edit Data: "YES"  

- **Status, 3rd row**  
Status Name: "Completed"  
Cannot Edit Data: "YES"  


### Step2.Action setting

![Workflow screen](img/workflow/workflow_example2_2.png)  

- **Action setting, 1st row**  
Action Name: "Apply"  
Before Status: "Not applied"  
Action Setting > After Status: set the following two conditions.

- Condition 1: "Applying to general manager". "Amount", "Greater than or equal to the search value", "100000"
- Condition 2 (check it to use it): "Applying to section manager". "Amount", "Less than search value", "100000"

![Workflow screen](img/workflow/workflow_example2_3.png)  
>When the column type of a condition item is "Select (from the list of values in another table)", the text shown as the condition value can be changed in the [Headline display column setting](/table?id=heading-display-column-setting).

Executable user : "Created User"  
Option Setting > Condition to advance to next status : "1 or more people execute"  
Option Setting > Comment : "Nullable"  


- **Action setting, 2nd row**  
Action Name: "Approve"  
Before Status: "Applying to general manager"  
Action Setting > After Status: "Completed"  
Executable user : "General manager" (create the organization "General manager" beforehand)  
Option Setting > Condition to advance to next status : "1 or more people execute"  
Option Setting > Comment : "Nullable"  
Option Setting > Special action : not checked  


- **Action setting, 3rd row**  
Action Name: "Approve"  
Before Status: "Applying to section manager"  
Action Setting > After Status: "Completed"  
Executable user : "Section manager" (create the organization "Section manager" beforehand)  
Option Setting > Condition to advance to next status : "1 or more people execute"  
Option Setting > Comment : "Nullable"  
Option Setting > Special action : not checked  


- **Action setting, 4th row**  
Action Name: "Reject"  
Before Status: "Applying to general manager"  
Action Setting > After Status: "Not applied"  
Executable user : "General manager" (create the organization "General manager" beforehand)  
Option Setting > Condition to advance to next status : "1 or more people execute"  
Option Setting > Comment : "Required"  
Option Setting > Special action : checked  


- **Action setting, 5th row**  
Action Name: "Reject"  
Before Status: "Applying to section manager"  
Action Setting > After Status: "Not applied"  
Executable user : "Section manager" (create the organization "Section manager" beforehand)  
Option Setting > Condition to advance to next status : "1 or more people execute"  
Option Setting > Comment : "Required"  
Option Setting > Special action : checked  










<a id="example4"></a>

## Not applied → Check 1 → Check 2 → Completed (obtained from the first execution user information)

How to set the flow "Not applied → Check 1 → Check 2 → Completed". The executable users of the actions are "obtained from the information of the first execution user".

![The superior 1 of the applicant executes Check 1, and the superior 2 executes Check 2](img/workflow/fig-example4.webp)
  
- The action "Check 1" can be executed by the user set in the column "Superior 1" of the applicant (the first execution user of the flow)
- The action "Check 2" can be executed by the user set in the column "Superior 2" of the applicant (the first execution user of the flow)


### Step0. User column setting

First, add the following columns in the custom column setting of the "User" table.

![Workflow screen](ja/img/workflow/workflow_example4_2.png)  

- Column 1:
    - Column Name: "boss1"
    - Column View Name: "Superior 1"
    - Index Enabled: YES
    - Column Type: User

- Column 2:
    - Column Name: "boss2"
    - Column View Name: "Superior 2"
    - Index Enabled: YES
    - Column Type: User
  
Then edit the information of each user and register the items of the columns "Superior 1" and "Superior 2".

![Workflow screen](ja/img/workflow/workflow_example4_3.png)  

Note: when the data of the user "Execution user" is registered as above, the workflow is executed as follows.

![The section manager (superior 1) executes Check 1, and the general manager (superior 2) executes Check 2](img/workflow/fig-example4-run.webp)  

### Step1. Status setting

![Workflow screen](ja/img/workflow/workflow_example4_4.png)

- **Workflow View Name** : any name

- **Workflow Type** : "Generic"

- **Start Status Name** : "Not applied"

- **Status, 1st row**  
Status Name: "Check 1"  
Cannot Edit Data: "NO"  

- **Status, 2nd row**  
Status Name: "Check 2"  
Cannot Edit Data: "NO"  

- **Status, 3rd row**  
Status Name: "Completed"  
Cannot Edit Data: "YES"  


### Step2.Action setting

![Workflow screen](ja/img/workflow/workflow_example4_5.png)  

- **Common setting**  
Execution User - Base User : "First Execution User"  

- **Action setting, 1st row**  
Action Name: "Action 1"  
Before Status: "Not applied"  
After Status: Check 1  
Executable user : "Created User"  
Option Setting > Condition to advance to next status : "1 or more people execute"  
Option Setting > Comment : "Nullable"  


- **Action setting, 2nd row**  
Action Name: "Action 2"  
Before Status: "Check 1"  
After Status: "Check 2"  
Executable user : (Obtained from execution user information) Superior 1  
Option Setting > Condition to advance to next status : "1 or more people execute"  
Option Setting > Comment : "Nullable"  
Option Setting > Special action : not checked  

- **Action setting, 3rd row**  
Action Name: "Action 3"  
Before Status: "Check 2"  
After Status: "Completed"  
Executable user : (Obtained from execution user information) Superior 2  
Option Setting > Condition to advance to next status : "1 or more people execute"  
Option Setting > Comment : "Nullable"  
Option Setting > Special action : not checked  

#### Reference: the dialog shown when the [Change] button of the executable user is clicked

![Workflow screen](ja/img/workflow/workflow_example4_6.png)  






<a id="example5"></a>

## Not applied → Check 1 → Check 2 → Completed (obtained from execution user information)

How to set the flow "Not applied → Check 1 → Check 2 → Completed". The executable users of the actions are "Obtained from execution user information".

![The superior of the applicant executes Check 1; the superior of that person executes Check 2](img/workflow/fig-example5.webp)
  
- The action "Check 1" can be executed by the user set in the column "Superior" of the applicant (the first execution user of the flow)
- The action "Check 2" can be executed by the user set in the column "Superior" of the user who executed the action "Check 1"


### Step0. User column setting

First, add the following column in the custom column setting of the "User" table.

![Workflow screen](ja/img/workflow/workflow_example5_2.png)  

- Column:
    - Column Name: "boss"
    - Column View Name: "Superior"
    - Index Enabled: YES
    - Column Type: User

  
Then edit the information of each user and register the item of the column "Superior".  
First, make the data of the first user, "Execution user", as follows.

![Workflow screen](ja/img/workflow/workflow_example5_3.png)  

Also make the data of the user "Subsection chief" as follows.

![Workflow screen](ja/img/workflow/workflow_example5_3_2.png)  


Note: when the data is registered as above, the workflow is executed as follows.

![The subsection chief (superior of the execution user) executes Check 1; the president (superior of the chief) executes Check 2](img/workflow/fig-example5-run.webp)  

### Step1. Status setting

![Workflow screen](ja/img/workflow/workflow_example5_4.png)

- **Workflow View Name** : any name

- **Workflow Type** : "Generic"

- **Start Status Name** : "Not applied"

- **Status, 1st row**  
Status Name: "Check 1"  
Cannot Edit Data: "NO"  

- **Status, 2nd row**  
Status Name: "Check 2"  
Cannot Edit Data: "NO"  

- **Status, 3rd row**  
Status Name: "Completed"  
Cannot Edit Data: "YES"  


### Step2.Action setting

![Workflow screen](ja/img/workflow/workflow_example5_5.png)  

- **Common setting**  
Execution User - Base User : "Execution User"  

- **Action setting, 1st row**  
Action Name: "Action 1"  
Before Status: "Not applied"  
After Status: Check 1  
Executable user : "Created User"  
Option Setting > Condition to advance to next status : "1 or more people execute"  
Option Setting > Comment : "Nullable"  


- **Action setting, 2nd row**  
Action Name: "Action 2"  
Before Status: "Check 1"  
After Status: "Check 2"  
Executable user : (Obtained from execution user information) Superior  
Option Setting > Condition to advance to next status : "1 or more people execute"  
Option Setting > Comment : "Nullable"  
Option Setting > Special action : not checked  

- **Action setting, 3rd row**  
Action Name: "Action 3"  
Before Status: "Check 2"  
After Status: "Completed"  
Executable user : (Obtained from execution user information) Superior  
Option Setting > Condition to advance to next status : "1 or more people execute"  
Option Setting > Comment : "Nullable"  
Option Setting > Special action : not checked  


#### Reference: the dialog shown when the [Change] button of the executable user is clicked

![Workflow screen](ja/img/workflow/workflow_example5_6.png)  








<a id="example3"></a>

## Lock data

How to set a flow for locking specific data (so that it cannot be edited or deleted).

![The creator locks the data with Lock, and Unlock returns it to Not done](img/workflow/fig-lock.webp)  
- The creator locks and unlocks the data
- Locked data cannot be modified until it is unlocked


### Step1. Status setting

![Workflow screen](img/workflow/workflow_status3.png)  

- **Workflow View Name** : any name

- **Workflow Type** : "Generic"

- **Start Status Name** : "Not done"

- **Status, 1st row**  
Status Name: "Locked"  
Cannot Edit Data: "YES"  


### Step2.Action setting

![Workflow screen](img/workflow/workflow_action5.png)  

- **Action setting, 1st row**  
Action Name: "Lock"  
Before Status: "Not done"  
Action Setting > After Status: "Locked"  
Executable user : "Created User"  
Option Setting > Condition to advance to next status : "1 or more people execute"  
Option Setting > Comment : "Nullable"  


- **Action setting, 2nd row**  
Action Name: "Unlock"  
Before Status: "Locked"  
Action Setting > After Status: "Not done"  
Executable user : "Created User"  
Option Setting > Condition to advance to next status : "1 or more people execute"  
Option Setting > Comment : "Nullable"  
Option Setting > Special action : checked  


## What to do after the settings
In every example, do the following two things after Step2. Otherwise, the action buttons do not appear on the data screen.

1. Click [Setting Complete] at the top right of the workflow setting page ([Setup completed](/workflow_setting?id=setup-completed)). After that, you cannot add, delete or reorder the statuses, so check the statuses first.
2. In the usage settings, check "Available" for the table that uses the workflow, and save ([Step4.Usage settings](/workflow_setting?id=step4-usage-settings)).

## Common problems
| Problem | Where to look |
| --- | --- |
| You entered it as in the example, but the organization is not offered as a work user | Does that organization have rights to see the table ([role groups](/role_group))? |
| Columns such as "Superior 1" are not offered as work users | In the "User" table, is that column set to "Index Enabled" YES? |
| In the example that divides by amount, neither action is shown | Does the amount match one of the conditions? Check the border of "or more" and "less than" |
| The people who reject or send back get no notification | The work users of an action with "Ignore as Work User" are not counted as work users and get no notification |

## Next
- [Workflow settings](/workflow_setting) (the meaning of the items)
- [Workflow execution](/workflow_execution)
