# Approval of the changes (a person checks what an AI makes before it is made)
With this feature, the tables, columns, views and so on that an AI makes with MCP are not made at once: they become a draft waiting for an approval (a **change set**).  
A system administrator sees on the pages of Exment what the change would make, and approves or rejects it. It is made only when it is approved.  
This page is for the system administrators of a site that lets an AI make settings.

※This feature is available in Exment v8.0.x (a version after v8.0.0) or later. It is not in v8.0.0.  
※It is off at first. A system administrator turns on "Approval of the changes (MCP)" in "Settings: System" → "[Features](/feature)". Turn on "Make tables (MCP)" first ([MCP server](/mcp)).  
※While it is off, nothing changes: what an AI makes with MCP is made at once, and the list of the MCP tools and their answers are as before.

## What it is for
With "Make tables (MCP)", an AI can make tables and columns. The AI shows a plan and confirms it before it makes anything, but that confirmation is done by the AI client: it is not the approval of a person.  
While this feature is on, what the AI asked for is kept as a draft, and no setting changes until a person has looked at it on the page and approved it.

- A person approves. An AI cannot approve.
- What would be made (tables, columns, views and so on) is shown on the page before it is made.
- Who asked and who decided are kept on the change set and in the operation log.

## How it works
1. The AI calls one of the MCP tools that make settings (the table below).
2. Exment checks the plan, makes nothing, and keeps it as a change set (a draft). The AI gets the answer "pending" with the number of the change set and its URL.
3. The system administrators get a bell notification.
4. A system administrator looks at it on the page and chooses [Approve] or [Reject].
5. On an approval, Exment makes the change then. On a rejection, nothing is made.
6. The one who asked gets the result by the bell. The AI reads the result with `get_change_set`.

### The tools it covers
These seven tools make a draft (the tools are described in [MCP server](/mcp)).

| Tool | What it makes |
|---|---|
| `create_table` | A table and its columns |
| `add_columns` | Columns of an existing table |
| `create_view` | A view |
| `add_menu` | A menu |
| `add_relation` | A relation |
| `add_workflow` | A workflow |
| `add_notify` | A notification |

- The tools that only make a plan (`plan_table` and the others) and the tools that only read work as before.
- While a new table waits for its approval, a tool that the AI calls on that table (to add columns, for example) answers that the table waits for an approval. The AI can go on after the approval.

## Opening the page
The page "Approval of the changes" (URL: `/change_sets`) is opened from these places. **It is not in the system menu.**

- The [Approval of the changes] button of "Approval of the changes (MCP)" in "Settings: System" → "Features"
- The link of a bell notification (it opens that change set)

Only system administrators can open it. While the feature is off, the page cannot be opened (404).

## The list
The list of the change sets. Those waiting for an approval come first.

| Item | Description |
| --- | --- |
| No. | The number of the change set (`#12`, for example). Click it to open the detail |
| Change | What the change does (for example: Make the table "…" (5 columns)). A change asked by an AI has the mark "Made by AI" |
| Asked by, Asked at | The person who used the AI (the user of the API key), and when |
| Status | See the table "Status" below |
| Decided by | Who approved, rejected or withdrew it |

- The buttons above the list filter it by status.
- The list shows up to 200 change sets.
- When another waiting change set changes the same table, the list says "Another change of the same table waits".
- Check waiting change sets and click [Approve the checked ones] to approve them one by one, the oldest first. One that cannot be made is left as it is.

### Status

| Status | Meaning |
| --- | --- |
| Waiting | Nothing is made yet. It can be approved, rejected or withdrawn |
| Approved | Approved and being made. It usually becomes "Made" or "Failed" at once |
| Made | Approved and made |
| Rejected | Rejected. Nothing was made |
| Withdrawn | The one who asked withdrew it |
| Expired | The time ran out without an approval |
| Changed in between | Not made, because the settings it changes were changed after it was asked |
| Failed | Approved, but it could not be made |
| Undone | What it made was removed later |

## The detail: what would be made
Click the number to open the detail of a change set.

- Who asked, from where (the MCP client), when, the status, until when it waits (while it is "Waiting" or "Changed in between"), who decided, and the reason
- What would be made, by table
    - Columns: in a table (label, name, type, required, choices, search index, table selected)
    - Views, menus, relations, workflows and notifications: in words (the columns, filters and order of a view; when, to whom, by what and the subject of a notification; and so on)
    - "Details (JSON)" shows the raw data
- Everything an AI wrote is shown as plain text (never as a link).

Stage 1 shows only **what is newly made**. Changes to and deletions of existing settings are not covered.

## Approve, reject, withdraw

| Action | Who | What happens |
| --- | --- | --- |
| Approve | A system administrator (other than the one who asked) | The change is made then. A note can be added (optional) |
| Reject | A system administrator | Nothing is made. A reason is required; it is told to the one who asked and to the AI |
| Withdraw | The one who asked | Takes back a change set that is still waiting |

- An approved change is made as the person who approved it.
- After an approval, the AI learns from `get_change_set` that it was made, with the URL of what was made, and can go on (adding columns, for example).
- After a rejection, the AI reads the reason with `get_change_set`.

### Two decisions at the same time
When two system administrators approve the same change set at the same time (or the button is clicked twice), the change is made only once.  
The first decision is taken; the other one gets the message "This change is not waiting any more."

- The same holds for a rejection and a withdrawal. When an approval and a rejection meet, only one of them is taken.
- The same holds when a decision meets the expiry: the first one is taken.
- [Undo] is done only once too. The other one gets the message "This change cannot be undone."

### Who can approve
Only **a system administrator signed in on the pages** approves or rejects.

- An API key, an MCP token or an AI cannot approve or reject. There is no API and no MCP tool to approve.
- By default, the one who asked (the person who used the AI) cannot approve their own change. Another system administrator approves it.
- On a site with one system administrator, turn on "The one who asked may approve it too" in "Rules" below the list.

## Expiry (14 days)
A change set that is still waiting expires 14 days after it was asked. Nothing is made.  
The status is set to "Expired" when change sets are read, such as when the list or a detail is opened (there is no scheduled job). So a change set may still show "Waiting" after 14 days until someone opens the page.  
Even then, a change set past its time cannot be approved (the message is "This change is not waiting any more.").  
A change set left in "Changed in between" expires in the same way.  
The one who asked is told by the bell.

## Changed in between (conflicts)
On an approval, Exment makes the plan again and checks that it is the same as when it was asked.  
When the settings it changes were changed after it was asked (a table of the same name was made, the columns of the table changed, and so on), the status becomes "Changed in between" and **nothing is made**.

- Reject such a change set. Until it is rejected, withdrawn or expired, it comes first in the list, like the waiting ones.
- The AI can ask again, on the settings as they are now.

## Undo
[Undo] on the detail of a change set that was made removes what the change made (a change set that failed after making part of it can be undone the same way).

- Only **what holds no data** is removed. A table with data, a column with values and the like stay.
- The page then shows what was removed and what was kept (it holds data).
- The undo is kept in the list as a change set of its own (from: Undo). An undo needs no approval.
- Only system administrators can undo. An AI cannot.

## Rules
The rules of stage 1 are below the list.

| Item | Description |
| --- | --- |
| The changes of AI (MCP) need an approval | On at first. When it is off, the changes of AI are made at once, as before (neither a new table nor a change of an existing table waits) |
| The one who asked may approve it too | Off at first. For a site with one system administrator |
| Tables let through | The changes of AI on the tables checked (adding columns, for example) are made at once, without an approval. A new table always waits while "The changes of AI (MCP) need an approval" is on |

- The rules are looked up from the nearest: the rule of the table → the rule of the system (for an item that has no table) → the rule of all the tables. The first one that matches is used.
- This page changes only the rules for the changes of AI (the rule of all the tables, and the tables let through). No other rule is changed.

## Notifications and records
- **Bell**: a new draft is told to the people who can approve it (the system administrators; the one who asked only when they may approve it too). Made, rejected, changed in between, failed and expired are told to the one who asked.
- **The mark "Made by AI"**: a table or a column made by an approved change shows the mark on the table settings, the column list and the column settings pages, with the number of the change set and who approved it.
- **Operation log**: asked, approved, made, failed, changed in between, rejected, withdrawn, expired and undone are kept with the number of the change set.
- **MCP log**: a call of a tool shows the number of the change set.
- **What is kept**: to make the change again at the approval, what the AI asked for is kept on the change set, encrypted. It is deleted when the change set is closed (made, failed, rejected, withdrawn or expired). Only what the pages show (what would be made, the result) and the record for the undo stay. While it is "Changed in between" it is kept, because it still waits.

## Reading the status from an AI (MCP tools)
While the feature is on, these two tools are added to the list of the MCP tools. Both only read.

| Tool | What it does |
|---|---|
| `get_change_set` | Give it the number of a change set; it returns the status and the URL, with what was made when it was made, or the reason when it was rejected |
| `list_change_sets` | The change sets you asked for, the newest first (number, title, status). Can be filtered by status |

- An AI reads only **the change sets its own user asked for**.
- The API key needs the scope `table_read`.
- There is no tool to approve.

## Limits (stage 1)
Stage 1 covers **only the MCP tools that make settings (the seven above)**.

- Changes of the settings from the admin pages, the API and imports (templates and so on) are not covered. They are made at once, as before.
- Changes to and deletions of existing settings are not covered (the MCP tools that make settings never change what exists).
- Choosing the approvers by role group, approvals in several steps and applying at a set time are not available.
- The other tools, such as the one that adds sample data (`add_rows`), work as before.

## Related
- [MCP server (use from AI)](/mcp)
- [API keys](/api_key)
- [Feature Management](/feature)
- [BYO AI: AI agents](/byo_ai)
