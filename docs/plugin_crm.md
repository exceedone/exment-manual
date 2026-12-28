# Sales (ExmentCRM, official plugin)
"Sales" is a sales app that works on the sales pack of Exment. On its home, pipeline and deal pages, you move your work forward while you see the progress of the deals and the numbers. The data stays in normal Exment tables, so the fields, views, permissions and API work as they are. It is free.  
This page is for system administrators who install and set up the sales app, and for sales staff who use it every day.

- Source code and description: [exceedone/exment-plugins (crm)](https://github.com/exceedone/exment-plugins/tree/main/crm)
- Name: Exment Plugin CRM (Sales). The internal name is `ExmentCRM`, and the URL is `/plugins/exment_crm`.
- It is under development. What it has now is the home, the pipeline and the deal page. The pages of today's visits and follow-ups and of target and actual come in the next version.

## What it can do
| Screen | What it can do |
| --- | --- |
| Home | Shows number tiles: won, forecast (also the amount weighted by probability), target and actual, open deals, activities today, follow-ups past their date, quotes ending within 14 days and contracts ending within 60 days. Switch between "Mine / Team / All" and "This month / This quarter / This year". It also shows a chart of won and forecast by month, and "To do today" |
| Pipeline | Puts the deal cards in a column for each stage (lead, proposal, quote, won, lost). Drag a card to another column to change its stage |
| Deal page | The key points of the deal, and a timeline of activities, comments, changes of stage, quotes and contracts, newest first. Add an activity, make a quote or a contract |
| Dashboard box | You can put a box with your numbers of this month on an Exment dashboard |

## Good for
- Companies where the sales staff and managers want to see the progress of the deals and the numbers of this month and quarter on the same screen.
- Companies that want to put customers, deals, quotes and contracts in one place, instead of Excel or business card tools.
- Companies that want to run sales on their own Exment, without paying as much as for a dedicated service such as Salesforce.

## Flow of the work
<svg class="flow" viewBox="0 0 760 174" role="img" aria-label="Flow of the work">
<title>Make a dealfrom an inquiry → Proposal, quote(from the deal) → Won / lost(choose a reason) → Contract, thenfollow-ups → Target, actual andforecast on the home → Follow-upspast their date</title>
<defs><marker id="wf0" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">Sales</text>
<rect class="box main" x="160" y="22" width="125" height="50" rx="8"/>
<text x="222" y="38" style="font-size:13px">Make a deal</text>
<text x="222" y="56" style="font-size:13px">from an inquiry</text>
<rect class="box" x="315" y="22" width="125" height="50" rx="8"/>
<text x="378" y="38" style="font-size:13px">Proposal, quote</text>
<text x="378" y="56" style="font-size:13px">(from the deal)</text>
<path class="line" marker-end="url(#wf0)" d="M285 47H313"/>
<rect class="box" x="470" y="22" width="125" height="50" rx="8"/>
<text x="532" y="38" style="font-size:13px">Won / lost</text>
<text x="532" y="56" style="font-size:13px">(choose a reason)</text>
<path class="line" marker-end="url(#wf0)" d="M440 47H468"/>
<rect class="box" x="625" y="22" width="125" height="50" rx="8"/>
<text x="688" y="38" style="font-size:13px">Contract, then</text>
<text x="688" y="56" style="font-size:13px">follow-ups</text>
<path class="line" marker-end="url(#wf0)" d="M595 47H623"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">Manager</text>
<rect class="box" x="160" y="100" width="150" height="50" rx="8"/>
<text x="235" y="116" style="font-size:13px">Target, actual and</text>
<text x="235" y="134" style="font-size:13px">forecast on the home</text>
<rect class="box" x="340" y="100" width="150" height="50" rx="8"/>
<text x="415" y="116" style="font-size:13px">Follow-ups</text>
<text x="415" y="134" style="font-size:13px">past their date</text>
<path class="line" marker-end="url(#wf0)" d="M310 125H338"/>
<path class="line" marker-end="url(#wf0)" d="M688 72V86H235V98"/>
</svg>

## Find by what you want to do
| What you want to do | Where to look |
| --- | --- |
| Put it in for the first time | [Install](/plugin_crm?id=Install), [First settings](/plugin_crm?id=First-settings) |
| See target, actual and forecast | [See the numbers on the home](/plugin_crm?id=See-the-numbers-on-the-home) |
| Move a deal to the next stage | [Change the stage on the pipeline](/plugin_crm?id=Change-the-stage-on-the-pipeline) |
| Record activities, make quotes | [Add activities and quotes on the deal page](/plugin_crm?id=Add-activities-and-quotes-on-the-deal-page) |
| Update, or undo | [Update and undo](/plugin_crm?id=Update-and-undo) |
| Something does not work | [FAQ](/plugin_crm?id=FAQ) |

## Requirements
- Exment 7.3.0 or later (PHP 8.2 or later)
- [Sales pack](/feature_sales) ("Sales (CRM / SFA)" in Feature Management)

## Install
1. In "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management", set "Sales (CRM / SFA)" to "Use" (the tables of the sales pack are made).
2. On the same screen, set "Sales app" to "Use" (it is off at first).
3. Open "Sales & customers" → "Sales app" in the left menu, and a system administrator presses [Setup].

The steps are the same on Exment SaaS. For more about installing plugins, see [Official plugins and packs](/plugin_official).

### What the setup does
- Makes the table "Sales targets" (`crm_target`: month, owner, organization, target amount).
- Adds the following columns to the tables of the sales pack **only when they are not there**. When a column of the same name is there, that column is not changed. Pressing it any number of times gives the same result.

| Table | Column | Type |
| --- | --- | --- |
| Deals (sales_deal) | Won date (`won_date`), Next action date (`next_action_date`) | Date |
| Deals (sales_deal) | Lost reason (`lost_reason`), Source (`source`) | Select |
| Customers (sales_customer) | Source (`source`) | Select |
| Activities (sales_activity) | Status (Planned / Done) (`status`), Contact (`contact`) | Select, Select table |
| Quote lines (sales_quote_detail) | Tax rate (10 / 8 / 0) (`tax_rate`) | Select |

- An added column goes at the end of the form of its table.
- Gives the role group "Sales" the permission to use this app and the targets table (view only).
- Makes the copy settings "Deal → Quote" and "Deal → Contract" once (so that the form to make one opens with the deal, the customer and the subject filled in).

## First settings
1. Put the users in the role group "Sales". Who may use it is decided by the permissions of the sales tables.
2. To enter targets, enter the target amount for each month in the table "Sales targets". With only an owner, it is a personal target; with only an organization, an organization target; with both empty, the company target.
3. To be told of changes of stage, add a notice on comments to the deals table (no notice at first).

## How to use
### See the numbers on the home

![Home of the sales app](ja/img/plugin_crm/crm_home.png)
1. Open "Sales app", and the home is shown.
2. At the top, choose "Mine / Team / All" and "This month / This quarter / This year". The team is the people in the same organization as you.
3. Look at the numbers on the tiles. The numbers count only the rows the person can see (the permissions of Exment as they are).

Rules of the numbers:
- **Won (actual)**: the total amount of the deals in the stage "Won" whose won date is in the period. Deals without a won date are not counted.
- **Forecast**: the open deals whose expected close date is in the period. The probability weights are A 80%, B 50%, C 20%.
- **Target**: never counted twice. Mine is my target; Team is the organization target (if none, the total of the members' targets); All is the company target (if none, the total of the organization targets; if none either, the total of the owners' targets).
- For "Mine" and "Team", quotes and contracts count for the owner of their deal (without a deal, the owner of their customer). Quotes and contracts linked to neither count only in "All".

### Change the stage on the pipeline

![Pipeline](ja/img/plugin_crm/crm_pipeline.png)
1. Open "Pipeline". All open deals are shown. The won and lost columns show only those of the chosen period.
2. You can filter by "Mine / Team / All", period and probability.
3. Drag a card to another column to change its stage. On a phone or with the keyboard, use "Move to" on the card.
   - To mark it won, a small window opens to check the won date (today at first) and the amount.
   - To mark it lost, a window opens to choose the lost reason.

- Only people with the permission to change the deal can change it. A deal stopped by a workflow cannot be moved.
- Whatever screen saves it (also the Exment screens, import and API), when the stage changes, a comment such as "Stage: Proposal → Won" is left on the deal. When a deal becomes won without a won date, today is put in the won date.

### Add activities and quotes on the deal page

![Deal page](ja/img/plugin_crm/crm_deal.png)
1. Click a deal on the pipeline or the home.
2. The key points (stage, amount, probability, expected close date or won date, next action date, customer, owner) are shown at the top. You can also change the stage here.
3. In "Add an activity", enter the type, date and time, status, subject and note. If you do not choose a status, it is "Planned" when the date and time are in the future, and "Done" when they are past. The customer and the owner (you) are filled in by themselves.
4. Press "New quote" or "New contract" on the right, and the form to make one opens with the deal, the customer and the subject (for a contract, also the amount) filled in. Nothing is made until you save.

## Update and undo
- Update to a new version from the notices in Feature Management ([Official plugins and packs](/plugin_official)).
- When you move to a version of Exment that adds tables or columns to the sales pack, add them with [Update the pack] in Feature Management. If it causes trouble, you can go back with [Undo the last update] ([Packs](/pack)).

## FAQ
| Problem | Where to look |
| --- | --- |
| "Sales app" is not in the menu | Are both "Sales (CRM / SFA)" and "Sales app" set to "Use" in Feature Management? Are the users in the role group "Sales"? |
| The won number is smaller than expected | Won deals without a won date are not counted. Enter the won date |
| A card cannot be moved | Do you have the permission to change the deal? Is it stopped by a workflow? |
| No notice comes after changing the stage | The comments on changes of stage are not told at first. Add a notice on comments to the deals table |
| "New quote" opens an empty form | Did someone delete the copy setting "Deal → Quote"? Pressing Setup again makes it |

## Related
- [Sales (CRM / SFA)](/feature_sales)
- [Documents (ExmentSales)](/plugin_sales)
- [Packs](/pack)
