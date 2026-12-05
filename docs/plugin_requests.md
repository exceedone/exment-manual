# Requests and approvals (Exment Plugin Requests)
An official plugin that shows your requests, the approval inbox and the totals of the expense claims of the request pack (approvals, expense claims, trips, payments, leave) in one app. Approvals stay the workflow of Exment: the app has no approval flow of its own.

## Installing
Note: being prepared for release (0.1.0). Once released, it is installed like the other official plugins, from "Free official plugins" of Feature management or from [GitHub Releases](https://github.com/exceedone/exment-plugins/releases) ([Official plugins](/plugin_official)).

1. Install the template "Request pack" (Admin setting → "Templates"). Put applicants in the role group "Applicants" and approvers in "Approvers".
2. Install the plugin and turn on "Request app" in Admin setting → "Feature management" (off at first).
3. On the home of the app, administrators see the role groups of the pack that do not have the permission yet, with a button "Give these role groups the permission". After a confirmation, the members of those groups can use the app, and it is written to the operation log. Change it later on the page of the role group. Only opening the home changes nothing.

![The permission button](img/plugin_apps/requests_r5-access-button.png)

## Home
Buttons for new requests, the number waiting for your approval, your requests submitted / sent back / approved, and your expense claims this month and last. Those who may see more claims than their own (approvers, for example) also see the totals of all the claims they may see. Every number counts only the rows the person may see.

![Home](img/plugin_apps/requests_r1-home-approver.png)

## Approval inbox
The requests you can approve or send back now: the list of workflow tasks of Exment (the workflow icon of the header), kept to the tables of the request pack. A request you may not see is not listed.

![Approval inbox](img/plugin_apps/requests_r2-inbox.png)

"Open" goes to the page of the record in Exment; approve or send back with its workflow buttons.

![The workflow buttons](img/plugin_apps/requests_r3-core-workflow.png)
