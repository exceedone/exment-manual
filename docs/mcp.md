# MCP server (use from AI)
AI such as Claude can read Exment data with the user's own permissions. Exment has an MCP (Model Context Protocol) server.  
This page is for users who want an AI tool to search and read Exment data, and for the system administrators who allow it.

※This feature is available in Exment v7.2.1 or later.  
※It is off at first. A system administrator sets "MCP (connect from an AI)" to be used in "Settings: System" > "[Feature Management](/feature)" and chooses the role groups that may use it. "API Available" in the system setting must be YES too.  
※It **only reads**.

<svg class="flow" viewBox="0 0 760 170" role="img" aria-label="How the MCP server works">
<title>An AI tool calls the MCP server with an API key; the MCP server reads, as that user, only the tables and data the user can see</title>
<defs><marker id="mc1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="40" width="190" height="90" rx="8"/><text x="105" y="70">AI tool</text><text class="sub" x="105" y="96">Claude Code, Claude Desktop</text>
<rect class="box group" x="250" y="10" width="500" height="150" rx="10"/><text class="left" x="266" y="30">Exment</text>
<rect class="box main" x="270" y="50" width="200" height="90" rx="8"/><text x="370" y="78">MCP server</text><text class="sub" x="370" y="102">/api/mcp, read only</text><text class="sub" x="370" y="122">"MCP" in the operation log</text>
<rect class="box" x="520" y="50" width="210" height="90" rx="8"/><text x="625" y="78">Tables and data</text><text class="sub" x="625" y="102">only what the user</text><text class="sub" x="625" y="122">can see</text>
<path class="line" marker-end="url(#mc1)" d="M200 85H268"/>
<text class="sub" x="234" y="72">API key</text>
<path class="line" marker-end="url(#mc1)" d="M470 95H518"/>
</svg>

## Connecting
- Address: `https://(Exment URL)/api/mcp` (`/admin/api/mcp` on a site with "/admin")
- Sign-in: send an [API key](/api_key) (or an OAuth access token) as `Authorization: Bearer ...`

### Steps (Claude Code, Claude Desktop)
1. Open "Settings" from the user menu at the top right, and click [API keys & MCP].
2. Under "Make a key", choose "For MCP" in "What it can do", give a name and an end date, and click [Make].
3. The box "Use with an AI (MCP)" shows the settings with the key you just made (shown only now, like the key).
4. Paste the settings into the AI tool.
   - **Claude Code**: run the command shown, in a terminal.

     ~~~
     claude mcp add --transport http exment https://(Exment URL)/api/mcp --header "Authorization: Bearer exk_xxxxxxxx"
     ~~~

   - **Claude Desktop**: add the JSON shown to `claude_desktop_config.json`. It uses `npx`, so Node.js is needed.
5. Ask the AI tool something like "Show me the tables in Exment". If an answer comes back, it is connected.

## Tools
| Tool | What it does | Scope |
|---|---|---|
| `list_tables` | The tables you can see | table_read |
| `get_table` | The columns of a table and so on | table_read |
| `search_data` | Search data (without words, the newest first) | value_read |
| `get_data` | One record | value_read |
| `list_attachments` | The attachments of a record (names and so on only) | value_read |
| `get_workflow_status` | The workflow status | workflow_read |
| `list_organization_users`, `list_user_organizations` | The users of an organization, the organizations of a user * | user_org_read |
| `list_role_groups`, `get_role_group` | Role groups * | role_group_read |

*Only when "API for the members of organizations and role groups" is turned on in Feature Management. Only system administrators and people with the permission to manage role groups can use them.

## What it returns
- **Only what the user of the key or token can see**. The permissions on tables and data, the scopes of the key (`table_read`, `value_read`, `workflow_read`) and the tables chosen for the key apply, as with the API.
- The records returned at once are `EXMENT_MCP_MAX_ROWS` in `.env` (default 50, at most 100); the calls per user per minute are `EXMENT_MCP_CALLS_PER_MINUTE` (default 60).
- The tools used are kept in the operation log (method `MCP`); from v7.3.0 also in "The log of the calls" below. System administrators can see who used it in the last 30 days in the "MCP server" box of the "API Setting" page.
- The IP filter of the API also applies.

## Common problems
| Problem | Where to look |
| --- | --- |
| "The MCP server is not used on this site, or not by you" is shown | Is "MCP (connect from an AI)" on in Feature Management, with your role group chosen? |
| The AI tool gets nothing back | Is "API Available" YES in the system setting? |
| 401 comes back | Check the end date of the key, whether it was stopped, and the allowed IP addresses ([API keys](/api_key)) |
| A tool says a scope is missing | Make the key again with "For MCP", or add the scope of that tool with "Choose" |
| The data you want does not come up | Can that user see that data on the screen? Is the table among the tables chosen for the key? |
| Claude Desktop does not connect | Is Node.js installed? (It uses `npx`) |

## The log of the calls (MCP log)
* This feature is available in Exment v7.3.0 and later.

The calls from AI (MCP) alone can be read on a page of the log management. The operation log (method `MCP`) keeps them as before too.

### Turning it on
It is off at first. A system administrator turns on "MCP log" in [Feature Management](/feature).

### Reading it
In "Settings: System" > "Log management", press "Open" of "MCP log". **Only the system administrators and the users of role groups with the "Audit" permission** can read it.

Each call keeps the following.

| Item | Content |
|---|---|
| Time, user, IP address | Who called (the IP address as "How IP addresses are kept" of the log management says) |
| Tool | The tool used (`search_data`, ...). For a call that is not a tool, its method (`initialize`, `ping`, ...) |
| Result | OK, tool error (no such data, no permission, ...), error (a JSON-RPC error and its code), refused |
| Reason | Why it failed or was refused (`rate_limited`: too many calls, `parse_error`: not JSON, `unsupported_version`: another MCP version, ...) |
| Time taken, answer size | Milliseconds, bytes |
| Arguments | Kept as the operation log keeps them. Passwords, tokens, secret keys and such are masked. While "Keep the input in the logs" of the log management is off, only the names of the items |

- It can be filtered by time, user, tool and result.
- Calls that are not signed in are not kept.
- Calls refused by the limits (the MCP calls per minute and the limit of the API) are kept once a minute per user.
- It is kept 90 days at first. A system administrator can change it at the bottom of the page (0: never deleted).

### The IT audit report
While the MCP log is used, the IT audit report has "MCP calls": the calls in the period, one row per user.

| Item | Content |
|---|---|
| User code, user name | Who called |
| Calls, errors, refused | Counts |
| Tools | The tools used |
| First, last | The first and last call in the period |

Only the counts and the tools, never the arguments. It can be downloaded as CSV like the other sections.

## Related
- [API keys](/api_key)
- [BYO AI: AI agents](/byo_ai) (v8.0.0 or later: let your own AI do part of the work, masking)
- [Approval of the changes](/change_approval) (v8.0.x, after v8.0.0: what an AI makes with MCP is made after a person approves it)
- [Feature Management](/feature)
- [API setting](/api)
- [Developing with AI coding tools](/develop_ai)

## Next
[Plugin](/plugin)
