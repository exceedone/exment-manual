# API keys
Users make their own API keys and call the Exment API from programs or AI with their own permissions. A key is sent as `Authorization: Bearer exk_...` in place of an OAuth access token.  
This page is for users who want to use Exment from their own scripts or AI tools, and for the system administrators who allow it.

※This feature is available in Exment v7.2.1 or later.  
※It is off at first. A system administrator sets "API keys of the users" to be used in "Settings: System" > "[Feature Management](/feature)" and chooses the role groups that may use it.  
※OAuth access tokens ([API setting](/api)) work as before. To choose between them, see [Which way to call the API](/api#which-way-to-call-the-api).

<svg class="flow" viewBox="0 0 760 150" role="img" aria-label="The steps of an API key">
<title>An administrator turns the feature on, a user makes a key and keeps it, a program or AI calls the API with the key, and the key is stopped when it is not needed</title>
<defs><marker id="ak1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="30" width="170" height="80" rx="8"/><text x="95" y="56">1. Turn it on</text><text class="sub" x="95" y="82">administrator, Feature Mgmt</text>
<rect class="box" x="204" y="30" width="170" height="80" rx="8"/><text x="289" y="56">2. Make a key</text><text class="sub" x="289" y="82">user, shown only once</text>
<rect class="box main" x="398" y="30" width="170" height="80" rx="8"/><text x="483" y="56">3. Call the API</text><text class="sub" x="483" y="82">Bearer exk_...</text>
<rect class="box" x="592" y="30" width="158" height="80" rx="8"/><text x="671" y="56">4. Stop it</text><text class="sub" x="671" y="82">when not needed</text>
<path class="line" marker-end="url(#ak1)" d="M180 70H202"/>
<path class="line" marker-end="url(#ak1)" d="M374 70H396"/>
<path class="line" marker-end="url(#ak1)" d="M568 70H590"/>
</svg>

## Making your own key
1. Open "Settings" from the user menu at the top right, and click [API keys & MCP] (the URL is `/auth/api_keys`). System administrators can also open it with [API keys and MCP of the users] on the "API Setting" page.
2. Fill in the items below under "Make a key".
3. Click [Make].
4. Copy the new key shown at the top of the page right away, and keep it.

![API keys (Japanese screen)](ja/img/api_key/api_key_mine.png)

| Item | What it is |
|---|---|
| Name | A name that tells what the key is for |
| What it can do | "Read only" (me, table_read, view_read, value_read, workflow_read, notify_read), "For MCP" (what the tools of the [MCP server](/mcp) read), or "Choose" to pick the scopes |
| Tables | All the tables you can see, or only the chosen tables. With chosen tables, only the API of those tables and your own information (me) can be called |
| Allowed IP addresses | One per line (ranges allowed). IPv4 and IPv6 (from 7.3.0: `2001:db8::/32`, `2001:db8:1:2::/64`). Empty: from anywhere (the site-wide API IP filter still applies) |
| End date | 7, 30, 90 (default), 180 or 365 days. People who log in with SSO: at most 30 days |
| Client certificate | With the SHA-256 fingerprint of a certificate, the key works only with that certificate (the front web server checks it) |
| Current password | Enter your password when you make a key. People who log in with SSO sign in again shortly before |

- **A key is shown only once, when it is made**. Keep it, and do not give it to others. It cannot be shown again.
- A key can do **only what its user can do on the pages, within the scopes chosen for the key**.
- Each user can have up to 10 keys.
- The list shows when, from which IP and how many times each key was last used. Stop keys you no longer need with [Stop] in the list. A stopped key cannot be turned back on.

## Using a key
~~~
curl -H "Authorization: Bearer exk_xxxxxxxx" https://(Exment URL)/api/data/(table name)
~~~

※On a site with "/admin", it is `https://(Exment URL)/admin/api/...` ([Change / delete "admin" included in URL](/additional_prefix)).

A key stops working when it expires or is stopped, when its user or login is removed, when the user leaves the allowed role groups, when the allowed IP addresses or the certificate do not match, or when it calls outside its tables (no reason is returned).

### Example: read your "customer" data
1. Make a key with "Read only", "Only the chosen tables" with `customer`, and an end date of 30 days.
2. Call it like this:

~~~bash
curl -H "Authorization: Bearer exk_xxxxxxxx" "https://(Exment URL)/api/data/customer?count=20"
~~~

3. Only the customers you can see on the screen come back. Calling another table gives an error.

## System administrators: every key
On the admin page of "API keys" (the URL is `/api_keys`, or [API keys and MCP of the users] on the "API Setting" page), you can see the API keys the users of this site made, and stop one key, or all the keys of a user, at once.

![Admin page of API keys (Japanese screen)](ja/img/api_key/api_key_admin.png)

- For SSO users, a key keeps working after the IdP stops the user, until it expires or is stopped here. When someone leaves, use "Stop all the keys of this user".
- `ADMIN_API_KEY_REQUIRE_CLIENT_CERT=true` in `.env` requires a client certificate for every key. Behind a load balancer, set `ADMIN_TRUST_PROXY_IPS` so the real IP is compared.
- The most days of a key, the most days for SSO users, and the keys per user are set with `EXMENT_API_KEY_MAX_DAYS` (365), `EXMENT_API_KEY_MAX_DAYS_SSO` (30) and `EXMENT_API_KEY_MAX_PER_USER` (10) in `.env`.

## Common problems
| Problem | Where to look |
| --- | --- |
| There is no [API keys & MCP] button | Is "API keys of the users" on in Feature Management, with your role group chosen? Is "API Available" YES in the system setting? |
| You lost a key | It cannot be shown again. Stop it and make a new one |
| 401 comes back | Check the end date, whether it was stopped, the allowed IP addresses and the client certificate |
| 403 comes back | The call is outside "What it can do" or "Tables" of the key, or you have no rights on that table |
| Behind a load balancer the IP does not match | Has the administrator set `ADMIN_TRUST_PROXY_IPS`? |

## Related
- [MCP server (use from AI)](/mcp)
- [API setting](/api)
- [Feature Management](/feature)

## Next
[MCP server (use from AI)](/mcp)
