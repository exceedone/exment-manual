# API keys
Users make their own API keys and call the Exment API from programs or AI with their own permissions. A key is sent as `Authorization: Bearer exk_...` in place of an OAuth access token.  
This page is for users who want to use Exment from their own scripts or AI tools, and for the system administrators who allow it.

※This feature is available in Exment v7.2.1 or later.  
※It is off at first. A system administrator sets "API keys of the users" to be used in "Settings: System" > "[Feature Management](/feature)" and chooses the role groups that may use it.  
※OAuth access tokens ([API setting](/api)) work as before. To choose between them, see [Which way to call the API](/api#which-way-to-call-the-api).

<figure class="dg" data-dg="api_key" role="group" aria-label="The steps of an API key">
<div class="dg-row">
<div class="dg-node c-blue"><i class="dg-n corner">1</i><i class="dg-i i-gear"></i><div class="dg-t"><b>Turn it on</b><small>administrator, Feature Mgmt</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-amber"><i class="dg-n corner">2</i><i class="dg-i i-key"></i><div class="dg-t"><b>Make a key</b><small>user, shown only once</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-violet main"><i class="dg-n corner">3</i><i class="dg-i i-code"></i><div class="dg-t"><b>Call the API</b><small>Bearer exk_...</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-gray"><i class="dg-n corner">4</i><i class="dg-i i-lock"></i><div class="dg-t"><b>Stop it</b><small>when not needed</small></div></div>
</div>
<figcaption>An administrator turns the feature on, a user makes a key and keeps it, a program or AI calls the API with the key, and the key is stopped when it is not needed</figcaption>
</figure>

<!-- mv:api_keys -->
**Watch the video (86 seconds)**  
See how to make an API key and let an AI read your data in Exment.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/api_keys_en.webp" width="1280" height="720" aria-label="API keys" style="max-width:100%;height:auto"><source src="/media/howto/api_keys_en.mp4?v=b1" type="video/mp4"><track kind="captions" srclang="en" label="English" src="/docs/media/howto/api_keys_en.vtt?v=b1"></video>

<small>Voice: Kokoro (synthetic voice). Data and names on the screens are fictional.</small>
<!-- /mv:api_keys -->

## Making your own key
1. Open "Settings" from the user menu at the top right, and click [API keys & MCP] (the URL is `/auth/api_keys`). System administrators can also open it with [API keys and MCP of the users] on the "API Setting" page.
2. Fill in the items below under "Make a key".
3. Click [Make].
4. Copy the new key shown at the top of the page right away, and keep it.

![API keys (Japanese screen)](ja/img/api_key/api_key_mine.png)

| Item | What it is |
|---|---|
| Name | A name that tells what the key is for |
| What is it for? | Choose "Read only (for yourself)" (me, table_read, view_read, value_read, workflow_read, notify_read), "Connect from AI (MCP)" (what the tools of the [MCP server](/mcp) read), "Connect another system by the API" (also adds and updates data) or "WebDAV (file server)" (a password to [open file sharing in WebDAV](/file_server_webdav)). You can also pick the scopes with "Choose" |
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
1. Make a key with "Read only (for yourself)", "Only the chosen tables" with `customer`, and an end date of 30 days.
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
| 403 comes back | The call is outside what was chosen in "What is it for?" or "Tables" of the key, or you have no rights on that table |
| Behind a load balancer the IP does not match | Has the administrator set `ADMIN_TRUST_PROXY_IPS`? |

## Related
- [MCP server (use from AI)](/mcp)
- [API setting](/api)
- [Feature Management](/feature)

## Next
[MCP server (use from AI)](/mcp)
