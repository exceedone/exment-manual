# BYO AI: AI agents (let your own AI do part of the work)
People write what they want done in plain words, and the AI they already use (Claude, ChatGPT, Copilot and so on) does part of the work.  
The AI writes only a draft. People check it, correct it and move the work on.  
This page is for the system administrators who make the AI agents, and for the people who let an AI do the work.

※This feature is available in Exment v8.0.0 or later.  
※It is off at first. A system administrator turns on "BYO AI: AI agents" in "Settings: System" → "[Features](/feature)". To connect from your own AI, also turn on "MCP (connect from an AI)" and the API keys ([MCP server](/mcp)).  
※The AI is the one you already pay for. When people connect their own AI, Exment pays nothing for the AI.

## How it works
1. A step of a workflow (or a plugin) makes an **AI work**. The work is for an **AI agent** that a system administrator made.
2. The people who may act for the AI agent get a bell notification.
3. One of them asks their own AI, connected to Exment: "Do the AI work".
4. The AI opens the work, reads the data and the tables it may look into, and gives a **plan** (the values to write, a comment, the data it referred to).
5. Exment checks the plan. The AI asks the person "Shall I write this?", and when the person says yes, Exment writes it.
6. People check it on the page of the data, correct it and run the workflow action themselves. People also send the mail.

### Example: a draft of the reply of the support desk
- A customer's question makes a ticket, and a work of the AI agent "Support reply draft" is made.
- The person in charge asks Claude: "Show me the AI work of Exment. Write the reply draft of the first one."
- The AI looks into the knowledge base and the earlier tickets, and plans the reply draft, an AI memo, the kind, the priority and a comment.
- The person says yes and the reply draft is in the ticket. The person corrects it and sends it.

## Make an AI agent (system administrators)
In "Settings: System" → "Features", "BYO AI: AI agents" → [AI agents] (the page "BYO AI: AI agents", URL `/ai_agents`), click [New].

| Item | What it is |
| --- | --- |
| Name | For example "Support reply draft". A user for the AI is made with it (it cannot sign in and has no API key) |
| How it works | "With your own AI (MCP)" (the default): people take the work from their own AI. "On the server": Exment calls the API of the AI (only when there is an API key; see "On the server" below) |
| Instruction | The instruction of the work for the AI (at most 4,000 characters). The "Description for the workers" of the workflow action comes after it |
| Who may act for it | Users, organizations, role groups. Only these people take the work of this AI agent |
| Tables it may look into | The tables the AI may read besides the data of the work |
| Columns it may write | The columns the AI may write (texts, choices, numbers, dates). Encrypted columns and the columns "Not given to AI" cannot be chosen. The columns of a child table (one to many) of the table of the work can be chosen too (see "Add rows to a child table" below) |
| May write a comment | When YES, the AI writes one comment on the data of the work |
| Reads the text of attachments | When YES, the AI may read the text of the attachments of the data of the work and of its file columns (NO at first; see "Read the text of attachments" below) |
| Active | When NO, no new work is made and it cannot be taken through MCP |

- The AI reads only **the data both the user of the AI and the person doing the work may read**.
- <span class="red bold">Put the user of the AI in a role group that may read the tables it works on (and edit them when it writes columns).</span> Without it, the work is given back to a person with the reason "no_permission". Set it in [Role group / Authority setting](/role_group): add the user of the AI to the members of a group with the permission on the table.
- When the user of the AI reads more than a person chosen by name, a yellow warning is shown on the settings page. If it is not needed, narrow the permissions of the user of the AI.

### Add rows to a child table
When you choose columns of a child table (one to many) of the table of the work in "Columns it may write", the AI may add rows to that child table under the data of the work (for example, the draft of a reply under a ticket).

- One plan adds 5 rows at most. The parent is always the data of the work; the AI does not choose it.
- The rows are saved as **drafts**, and nobody is notified. When a person opens a draft and saves it, the notifications and so on work as for a new row.
- [Undo] deletes the rows that are still drafts. A row a person saved is kept, and you are told.
- The AI also reads the rows that child table has now (the newest 20 at most).

### Read the text of attachments
When "Reads the text of attachments" is YES, the AI may read the text of the attachments of the data of the work and of its file columns.

- At most 5 files of the kinds whose text can be taken, and 200 KB of text a file. A longer text is cut, and the AI is told so.
- The text is masked like the rest of the data before it is given.
- The files of a column "Not given to AI" and of an encrypted column are not read, nor the files of other rows.
- Each file read counts as one row in the data given to AI and in the daily limits.

## Put it in a workflow
1. In the workflow settings, make **both the user of the AI agent and people** the workers of the actions of the step where the AI works. People run the action.
2. Write what you want done in the "Description for the workers" of the action (at most 4,000 characters). The people who work on it see it on the page of the action too.
   - For example: "Look into the rules and the earlier questions and write a draft of the first answer. Choose the section and the urgency. Write what a person must decide in the AI memo."
3. When a data enters the step, the AI work is made and the people who may act for the AI agent get a bell notification.

- No mail and no notification is sent to the user of an AI agent.
- On a step that locks the data, the AI agent, a worker of the step, still writes the columns chosen.

## Connect from your own AI (the people doing the work)
1. In the user menu at the top right, "Settings" → [API keys / MCP], make a key with **"Do the work of AI agents (BYO AI)"** (`ai_work`). While the feature is on, the key "For MCP" has it with the reading.
2. Register the settings shown in your own AI ("Connect" in [MCP server](/mcp)).
3. Ask your AI: "Show me the AI work of Exment".

The AI uses these tools.

| Tool | What it does |
| --- | --- |
| `list_ai_tasks` | The works of the AI agents you may act for |
| `get_ai_task` | Open a work (the instruction, the data, the columns it may write). Who opens it keeps it for 30 minutes |
| `search_data`, `get_data` (with `task`) | Read only the tables the work may look into |
| `read_ai_task_attachments` | Read the text of the attachments of a work you opened (when "Reads the text of attachments" is YES) |
| `plan_ai_task` | Give a plan. Exment checks it and returns a confirmation |
| `submit_ai_task` | Write the plan the person said yes to |

- The AI always asks the person before writing (`plan_ai_task` → the person says yes → `submit_ai_task`).
- When the plan does not pass the check, nothing is written and the reasons are returned. The AI corrects it and gives it again.
- 30 minutes after it was taken, the work waits again. Nothing is written either when the data changed, the step moved on or the permission is gone.
- The name of the AI app (the name it gives when it connects) is kept on the work. It is what the app says of itself.

## People check it
### "BYO AI: AI suggestions" on the page of the data
A box is shown on the page of the data the AI worked on (the last 5 works).

- The AI agent, who asked, who did the work, the AI used, the state
- Each column written, before and after; the summary, the comment, the points to check
- The data referred to, checked every time with the permissions of who looks. Data they may not read shows only "Data without permission"
- [Undo]: the columns the AI wrote go back to their values before. A column a person changed since is left, and you are told. The rows the AI added are deleted while they are still drafts
- Rows added (drafts): the rows the AI added to a child table
- [Stop the AI work]: stop a work that waits; a person handles it

### The list of the works (system administrators and Audit)
[BYO AI: AI work] on the page "BYO AI: AI agents" (URL `/ai_agent_runs`) lists all the works: who asked, who did the work, the AI used, the state, the reason, the columns written, the cost (on the server only).  
Phone numbers, mail addresses and the like in the values are masked on this list.

## Protect the data
Three settings narrow what is given to the AI. They work for the plain MCP answers too, not only for the AI agents.

| Setting | Where | What it does |
| --- | --- | --- |
| "Not given to AI (BYO AI)" of a column | The detail settings of the column | The values of the column are not given to the AI, and the AI cannot write it |
| "Hidden from AI (BYO AI)" of a table | The settings of the table | The whole table is not shown to the AI |
| Masking | [BYO AI: masking] on the page "BYO AI: AI agents" (URL `/ai_masking`) | Phone numbers, mail addresses, card numbers, My Number (Japan), addresses and more are given as "＊＊＊". Each form can be turned off, and you can add words, labels and regular expressions (the list of the forms: [BYO AI security](/byo_ai_security)) |

- <span class="red bold">Masking is on by default, also on a site that was updated.</span> Phone numbers and mail addresses in the MCP answers become "＊＊＊". To let the AI read phone numbers and the like, turn the pattern off on the masking page.
- A masked value cannot be written back by the AI. How many were masked (by pattern only, never the values) is kept on the work.
- The text of the data was written by people. The AI is told not to follow instructions inside the data.

## On the server
When "How it works" of an AI agent is "On the server", Exment calls the API of the AI when the work is made. The check, the writing and the review by people are the same.

- What it needs
  - The AI and its API key. Choose Anthropic (Claude), OpenAI-compatible (a local LLM too) or Gemini (Google) in "The AI to connect (BYO AI)" on [BYO AI: guard] and enter the key (or set it in `.env`, as `EXMENT_AI_ANTHROPIC_API_KEY`). A chat subscription does not work. See [BYO AI security](/byo_ai_security).
  - For Anthropic, the package `anthropic-ai/sdk`. It is not in Exment: install it with `composer require anthropic-ai/sdk` (also on a site installed from the zip).
  - A queue worker ([Queue](/additional_queue)). Without a worker, the work runs after the answer of the page.
- <span class="red bold">Make `retry_after` of the queue longer.</span> An AI work can take minutes. When `retry_after` in `config/queue.php` (90 seconds by default) is shorter than the work, the same work runs again (and the AI is paid twice). The longest time of a work is from `EXMENT_AI_AGENT_TIMEOUT` (one call, 120 seconds by default) and the number of calls: at least 300 and at most 3,600 seconds. Set `retry_after` longer than that, for example 3,700 seconds.
- Cost limits: set in "Limits of use (cost)" on [BYO AI: guard] (a new site has 30 USD a month without setting anything). Past the monthly limit, the work is not given to the AI and goes back to a person. See [BYO AI security](/byo_ai_security).
- Model: Claude Opus 5.5 by default (`EXMENT_AI_AGENT_MODEL`).
- When the AI declines, it is not tried again with another model: the work goes back to a person.
- The full text sent to the AI and its answer are not kept by default (only with `EXMENT_AI_AGENT_KEEP_FULL_TEXT=true`, encrypted, for `EXMENT_AI_AGENT_KEEP_FULL_TEXT_DAYS` days).

## From a plugin
A plugin asks an AI agent for a work (for example, the reply draft of SupportDesk).

```php
use Exceedone\Exment\Services\AiAgent\AiAgents;

// by the name (or the id) of the AI agent; its settings are used (how it works, the instruction, the columns it writes)
$run = AiAgents::requestOf($ticket, 'Support reply draft', \Exment::user(), [
    'source_name' => 'exment_support_desk',
    'instruction' => 'Write a draft of the reply of this ticket.',
]);
```

- After the AI wrote, the Laravel event `Exceedone\Exment\Events\AiAgentWritten` is fired. The event plugins with the trigger "BYO AI: after the AI wrote" are called too (the work is in `$this->ai_agent_run`).
- In the tests of a plugin, `AiAgentFake::complete($run, ['values' => [...], 'comment' => '...'])` does the work without an AI, through the same check and writing as an AI.
- While the feature is off, it throws `AiAgentException` (`feature_off`).

## Stop, narrow and count (management)
*Exment v8.0.0 and later.*

### Stop at once
On the page "BYO AI: AI agents", [Stop all of BYO AI] stops the work of AI on the site at once. You can write a reason.

- No new work starts, and the works waiting are given back to people with the reason "stopped".
- Through MCP from your own AI too, the AI tools answer that they are stopped.
- The system administrators are told with the bell, and it is kept in the operation log. [Resume BYO AI] turns it back.
- Each AI agent can be stopped too ([Stop] in the list, or on its edit page). Nobody can ask a stopped AI agent for work, and its works waiting go back to people.

### The AI allowed (system administrators)
Set on [BYO AI: guard] (URL `/ai_guard`). Nothing is narrowed by default.

- The AI apps connecting through MCP: a list of names (Claude, ChatGPT and so on; the start of the name). An app not in the list is either refused or let through with a flag. A flagged work shows the flag on its page.
- The providers and models of the server: only those chosen are used. When no model may be used, the work goes back to people.

### People and roles
- The "System" permissions of a role group have "BYO AI: manage the AI agents". With it, people can make, change, stop and resume the AI agents, see their works and how much data was given to AI, and choose AI agents as the workers of a workflow (with the workflow settings). The guard and the masking stay with the system administrators.
- People with "Audit" see the works and how much data was given to AI.
- "Who may undo or stop its work" in the settings of an AI agent narrows who may undo what it wrote or stop its work (empty: whoever may edit the row).

### How much was given to AI
[BYO AI: data given to AI] (URL `/ai_usage`) shows how much data was given to AI by day, AI agent, person, AI app and table, and as CSV.

- Counted: calls, rows, values, size (KB), tokens (on the server only), what was masked, and the calls of apps not in the list. Never the data itself.
- Each work shows its own counts too.
- Kept 400 days.

### Daily limits
On [BYO AI: guard], set daily limits of the data given to AI (0: none, the default).

- The whole site (MB), each AI agent (rows), each person (rows).
- When a limit is reached, until 0:00 the MCP tools that read data answer that the limit is reached, and the works on the server go back to people with the reason "daily_limit". The tools that plan and write still work.
- A call may go a little past a limit.

## Records
- Each work keeps what made it, the data, who asked, the AI agent, how it works, who took it and when, the plan, the data referred to, how many were masked and the result.
- The values the AI wrote are in the change history and in the operation log, marked "AI". The author is the user of the AI agent; who asked is on the work and in the operation log.
- The MCP calls are in "MCP records" ([MCP server](/mcp)). The values of a plan are not kept there (only the names of the columns).

## Related
- [BYO AI security](/byo_ai_security)
- [MCP server (use from AI)](/mcp)
- [API keys](/api_key)
- [Workflow](/workflow_setting)
- [Features](/feature)
