# When a secret may have leaked
This page lists, in order, what to do when a password, a key or another "secret" may have leaked.  
It is for the people who manage the Exment server, and for the system administrators.

Note: Some commands (`exment:app-key`) need Exment v7.3.2 or later. Log Management and the encrypted columns need v7.3.0 or later. On an older version, think about [updating](/update) first.  
Note: From v8.0.0, the API keys of BYO AI and the item "Change of the secrets" of the security check are added (the items marked "v8.0.0" on this page).  
Note: The URLs of the pages are written without a prefix (add `/app` or `/admin` on a site that has one; [Changing or removing "admin" in the URL](/additional_prefix)).  
Note: When you are not sure that it leaked, we recommend going on as if it did. Changing a secret seldom does any harm.

<svg class="flow" viewBox="0 0 760 150" role="img" aria-label="The flow when a secret may have leaked">
<title>Stop, change the secrets, check the logs, clear the caches and the backups, tell the users and keep a record</title>
<defs><marker id="sl1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="30" width="130" height="80" rx="8"/><text x="75" y="56">1. Stop</text><text class="sub" x="75" y="82">Maintenance mode</text>
<rect class="box main" x="164" y="30" width="130" height="80" rx="8"/><text x="229" y="56">2. Change</text><text class="sub" x="229" y="82">Keys, passwords</text>
<rect class="box" x="318" y="30" width="130" height="80" rx="8"/><text x="383" y="56">3. Check</text><text class="sub" x="383" y="82">The logs</text>
<rect class="box" x="472" y="30" width="130" height="80" rx="8"/><text x="537" y="56">4. Clean up</text><text class="sub" x="537" y="82">Caches, backups</text>
<rect class="box" x="626" y="30" width="124" height="80" rx="8"/><text x="688" y="56">5. Tell</text><text class="sub" x="688" y="82">Users, a record</text>
<path class="line" marker-end="url(#sl1)" d="M140 70H162"/>
<path class="line" marker-end="url(#sl1)" d="M294 70H316"/>
<path class="line" marker-end="url(#sl1)" d="M448 70H470"/>
<path class="line" marker-end="url(#sl1)" d="M602 70H624"/>
</svg>

| What you want | Where to look |
|---|---|
| Know what the secrets are | The secrets of Exment |
| Stop their use at once | 1. Stop first |
| Change keys and passwords | 2. Change the secrets |
| Find out whether they were used | 3. Check the logs |
| Make the new values work | 4. Caches and running processes |
| Decide what to do with the backups | 5. Backups |
| Tell the users | 6. Tell and keep a record |

## The secrets of Exment
Change these when they may have leaked.

| Secret | Where it is | With it, someone can | How to change it |
|---|---|---|---|
| `APP_KEY` | `.env` | read the values encrypted with `APP_KEY` (the keys of two-factor authentication, the secrets of SSO and LDAP, the password system settings, the share links, and more) and make cookies | "APP_KEY" below |
| `DATA_ENCRYPTION_KEYS` (the keys of the encrypted columns) | `.env`, or a key service | read the values of the [encrypted columns](/column_encrypted) | "The keys of the encrypted columns" below |
| The database password (`DB_PASSWORD`) | `.env`, or a secrets service | use the whole database | "The database password" below |
| The mail password (`MAIL_PASSWORD`, the email sending settings) | `.env`, or the screen | send mails from the site's address | "Mail" below |
| The client secret of mail OAuth | The "Mail OAuth authentication" page | the same | "Mail" below |
| The secrets of SSO (OAuth, SAML, LDAP) | The login settings pages | with some IdPs, get into other applications too | "SSO" below |
| The OAuth client secrets and the API keys of the API | The "API Setting" page | use Exment from a program | "API" below |
| The API keys of the users (`exk_...`) | Made by each user | use the API and MCP with the rights of that user | "API" below |
| The API keys of BYO AI (Anthropic, OpenAI compatible, Gemini; v8.0.0) | `.env` (`EXMENT_AI_ANTHROPIC_API_KEY`, `EXMENT_AI_OPENAI_API_KEY`, `EXMENT_AI_GEMINI_API_KEY`), a secrets service, or the "BYO AI: guard" page | use AI on the contract of the site (it costs money) | "The API keys of BYO AI" below |
| The secrets of notifications, data sync and plugins (Webhook secrets, the Chatwork token, the private key of LINE WORKS, the keys of the services connected, and more) | Their settings pages | use the services connected | "Notifications, data sync and plugins" below |
| Other secrets of the server (`REDIS_PASSWORD`, `AWS_SECRET_ACCESS_KEY` of S3, `EXMENT_LOG_INTEGRITY_KEYS`, the token of a secrets service, and more) | `.env`, or a secrets service | each of them | "Other secrets of the server" below |
| A backup zip | `storage/app/backup/list`, and the copies downloaded | the contents of the database, and `APP_KEY` | "5. Backups" below |
| The passwords of the users | The database (hashed) | log in as that user | "The passwords of the users" below |

- When `.env` leaked, change every secret in `.env`.
- When someone may have got into the server itself, change every secret on the server. The keys in a key service (AWS KMS and others) could be used from that server, so change them too ([Where the encryption keys are](/data_key_provider)).
- For where the secrets are kept and how they are protected, see [Protecting secrets](/secrets).

## 1. Stop first
Stop it from spreading. When you do not know what leaked, or someone may have got into the site, turn on [maintenance mode](/maintenance).

```
php artisan exment:maintenance on --api=stop --message="Not available for a check for a while."
```

- Only the system administrators, the person who started the maintenance and the "IP addresses let in" get in. The other users logged in are logged out.
- `--api=stop` stops the API too (OAuth and API keys). With the default `admin`, the API of the system administrators still works.
- The public forms, the share links and the like stop too (with `--keep-public` they do not).
- When "Maintenance mode" is not used in the feature management, the command stops. Turn it on on the screen, or the person who manages the server runs it with `--operator`.
- To stop the API only, you can also set "API Available" in the system settings to NO.
- When you use [BYO AI](/byo_ai), [Stop all of BYO AI] on the "BYO AI: AI agents" page stops the work of AI at once too (v8.0.0).

Before you stop it, keep copies to look into later.

- Logs: download them from "Log Management" (system administrators), `storage/logs`, the access logs of the web server
- Server: on a cloud, a snapshot of the disk
- The copies hold secrets and personal data. Keep them where only the people concerned can see them.

## 2. Change the secrets
Change the secrets that may have leaked to new values. Take a backup before you change them (`php artisan exment:backup`). Changing `APP_KEY` stops when there is no backup of the last 7 days.

### APP_KEY
Do not change `APP_KEY` alone with `php artisan key:generate`. The values encrypted with the `APP_KEY` before could no longer be read. Change it with `exment:app-key`. For the details, see [Protecting secrets](/secrets?id=changing-app_key).

```
php artisan exment:backup
php artisan exment:app-key rotate
php artisan queue:restart
php artisan exment:app-key migrate --dry-run
php artisan exment:app-key migrate
php artisan exment:app-key status
php artisan exment:app-key forget-previous
```

- After `rotate`, the `APP_KEY` before stays in `APP_PREVIOUS_KEYS`. While it is there, the values made with the key before (cookies and others) are still accepted. When it leaked, finish `migrate` and `forget-previous` soon.
- Run `forget-previous` once "to move" and "failed" of `status` are 0.
- With more than one web server, make `.env` the same on every server.
- When both `APP_KEY` and the database may have leaked, take the values encrypted with `APP_KEY` as leaked too. After the change, make them again (register two-factor authentication again; make the secrets of SSO, LDAP, notifications and others again as below).

### The keys of the encrypted columns
Change the keys of the [encrypted columns](/column_encrypted) (`DATA_ENCRYPTION_KEYS`).

1. Make a new key (`.env` is not changed).

    ```
    php artisan exment:data-key generate
    ```

2. Add the key shown at the **top** of `DATA_ENCRYPTION_KEYS`. Leave the key before after it. Example: `DATA_ENCRYPTION_KEYS="k2:(new key),k1:(key before)"`
3. Encrypt the values again with the new key.

    ```
    php artisan exment:data-key rotate
    ```

    Run the `rotate` command in [maintenance mode](/maintenance) too, while nobody saves records: what is saved while it runs may be replaced by the former value.

4. Make sure no value uses the key before any more, then remove the key before from `.env`.

    ```
    php artisan exment:data-key status
    ```

- When the keys are in AWS KMS, AWS Secrets Manager or Vault, see "Rotating the keys" in [Where the encryption keys are](/data_key_provider). When someone got into the server, also review the rights of that server to the key service (the IAM role, the Vault token and others).
- When both the keys and the database may have leaked, take the values of the encrypted columns as leaked too. Changing the keys does not bring back what was already read.

### The database password
1. Change the password of the Exment user in the database.
2. Put the new one in `DB_PASSWORD` of `.env` (or in the secrets service, when it is there).
3. Do "4. Caches and running processes" below.

- Also check that the Exment user has no rights it does not need (GRANT, SUPER and others), and where it may connect from (the application server only).

### Mail
- SMTP password: change the password at the mail service, and correct it on the [email sending settings](/mailsend_setting) page or in `MAIL_PASSWORD` of `.env`. Check that mails are sent.

    ```
    php artisan exment:notifytest --to=(address)
    ```

- OAuth 2.0 (Microsoft 365, Google): make a new client secret in Microsoft Entra ID or Google Cloud and delete the old one. Put the new value on the "Mail OAuth authentication" page, save, and get the token again.

### SSO
Make the secrets of [OAuth](/login_oauth), [SAML](/login_saml) and [LDAP](/login_ldap) (the client secret, the certificate and the private key, the LDAP password) again at the IdP or the LDAP server, and put them again on the login settings pages of Exment. Delete the old ones at the IdP.

### API
- API keys of the users: a system administrator stops them on the admin page of "API keys" (the URL is `/api_keys`). "Stop all the keys of this user" can also be used. Ask the users to make new keys ([API keys](/api_key)).
- API applications (OAuth clients, the API key type): the client secret cannot be made again. On "API Setting", delete the application and make a new one. Put the new client ID and secret (API key) in the programs that used it, and get the tokens again.

### The API keys of BYO AI (v8.0.0)
1. On the admin page of the AI service (Anthropic, OpenAI, Google and others), disable the key that may have leaked and make a new one. Check the usage and the costs there too.
2. Put in the new key.
    - When it is on the server: correct `EXMENT_AI_ANTHROPIC_API_KEY` and the others in `.env` (or in the secrets service), and do "4. Caches and running processes" below. The key on the server is used before the key on the screen.
    - When it is saved on the screen: on "BYO AI: guard" (the URL is `/ai_guard`), in "The AI to connect (BYO AI)", put it in "New API key" and save. Remove a key no longer used with "Remove the saved key".

- A key saved on the screen is kept encrypted, and never shown again.
- Also review the limits of the cost of AI ("Limits of use (cost)" on "BYO AI: guard").

### Notifications, data sync and plugins
- Notifications ([Webhook](/notify_webhook), [Chatwork](/notify_chatwork), [LINE WORKS](/notify_lineworks), [Teams](/notify_teams)): make the secret or the URL again at the other service, and put it again in the notification settings of Exment.
- [Data sync](/sync): make the keys again at the service connected, and put them again in the settings of the connection.
- Plugins: make the keys and tokens in the plugin settings again at their services, and put them again in the plugin settings.

### Other secrets of the server
- `REDIS_PASSWORD`, `AWS_SECRET_ACCESS_KEY` of S3 and others: change them at each service and correct `.env`. On AWS, we recommend a role of the server (an IAM role) in place of access keys.
- `EXMENT_LOG_INTEGRITY_KEYS` (the key of the tamper detection of the logs): add a new key at the top. Keep the key before until the rows chained with it are deleted ([Watching the logs](/log_watch?id=replace-the-key)).
- The token and the rights of a secrets service (AWS Secrets Manager, Vault): make them again at that service ([Protecting secrets](/secrets?id=reading-the-server-s-secrets-from-a-service)).

### The passwords of the users
When the password of a user may be known, ask the user to change it. From the server, you can also set a random password and send it by mail ([Login settings](/login_setting?id=password-reset-command)).

```
php artisan exment:resetpassword --user_code=(user code) --random=1 --send=1
```

## 3. Check the logs
Find out whether the secrets were used, from the time they may have leaked until now.

| What | Where | What to look for |
|---|---|---|
| Login records | "Settings: System" → "[Log Management](/log_management)" | Logins at unusual times or from unusual places, failures in a row |
| Operation log | "Settings: System" → "[Log](/logs)" | Users, role groups, API applications, login settings or plugins added or changed |
| Reads and writes of the data | "Log Management" → "Reads and writes of the data" ([Watching the logs](/log_watch)) | Many rows read, exported or deleted |
| API keys | The admin page of "API keys" (`/api_keys`) | Keys you do not know, the date, time and IP of the last use |
| MCP log | "Log Management" → "MCP log" ([MCP server](/mcp); only when it is used) | Calls from AI |
| The work of BYO AI and the data given to AI (v8.0.0) | "BYO AI: AI work" (`/ai_agent_runs`), "BYO AI: data given to AI" (`/ai_usage`) ([BYO AI](/byo_ai)) | Unusual amounts, AI applications you do not know |
| Application log | `storage/logs` (also from "Log Management") | Errors, unusual requests |
| Logs of the web server, the database and the cloud | Each service | Access that did not go through Exment |

- When you use the [tamper detection of the logs](/log_watch), check that the logs were not changed.

    ```
    php artisan exment:log-verify
    ```

- When you do not use the [log alerts](/log_watch), we recommend using them from now on.
- The system administrators and the people with "Audit" in a role group can see them.

## 4. Caches and running processes
After changing `.env`, make the new values work. Run these on every server.

```
php artisan config:clear
php artisan cache:clear
php artisan exment:cache-clear
php artisan queue:restart
```

- On a site with the config cache (`config:cache`), run `php artisan config:cache` after `config:clear`.
- Restart PHP-FPM (or the web server). Running processes may still hold the values before.
- With `queue:restart`, the queue workers stop after their job of now. What watches the workers (Supervisor and others) starts them again with the new values.
- To leave no session before, maintenance mode logs out the people logged in ("1. Stop first" above).

At the end, open the [security check](/security_check) and look for warnings. From v8.0.0, its item "Change of the secrets" also shows the secrets not changed for a year or more (`APP_KEY`, the passwords of the database, mail and Redis) and the API keys of the old type still left. End maintenance mode.

```
php artisan exment:maintenance off
```

## 5. Backups
- When the changes are done, take a new backup at once.
- A backup before holds the `APP_KEY` before and the database of that time. When a backup zip before leaked, take `APP_KEY` and the contents of the database as leaked ("APP_KEY" above). `DATA_ENCRYPTION_KEYS` is not in a backup, so the encrypted columns cannot be read unless the keys leaked too.
- Delete the backup zips before and the copies downloaded when they are not needed. When you keep them, keep them where only the people concerned can see them.
- Restoring a backup before needs the `APP_KEY` before. After the restore, change `APP_KEY` again.
- When the backups are kept in another place (S3 and others), also review the people and the keys that can get into it.

## 6. Tell and keep a record
- Tell the users: what happened, and what they should do (change their password, make their API keys again, register two-factor authentication again, and so on).
- When personal data may have leaked, a report to those the laws or the contracts name may be needed. Follow the rules of your company.
- Keep a record: when it was found, what may have leaked, what was changed and when, and what the logs showed.
- Removing a secret from the source code or the Git history is not enough. Copies may be left, so change the value itself.

## What to do beforehand
- Make `.env` readable only by the user of PHP (600 or the like), and keep it out of the public folder. Do not put it in Git.
- Keep copies of `APP_KEY` and `DATA_ENCRYPTION_KEYS` in a safe place apart from the server and the backups.
- In production, set `APP_DEBUG=false`. Turn off the detailed logs for investigation when the investigation is over.
- The secrets can also be kept in a secrets service ([Protecting secrets](/secrets)).
- Open the [security check](/security_check) from time to time.
- Decide the steps of this page beforehand, with who does what.

## Checklist
- [ ] Turned on maintenance mode (when needed)
- [ ] Kept copies of the logs and the server
- [ ] Took a backup
- [ ] Changed the secrets that may have leaked (`APP_KEY`, `DATA_ENCRYPTION_KEYS`, database, mail, SSO, API, BYO AI, notifications, data sync, plugins, others)
- [ ] Finished up to `forget-previous` (when `APP_KEY` was changed)
- [ ] Cleared the caches, and restarted the workers and PHP (on every server)
- [ ] Checked in the logs whether the secrets were used
- [ ] Looked at the security check
- [ ] Ended maintenance mode
- [ ] Took a new backup, and cleaned up the copies before
- [ ] Told the users, and kept a record

## Related
- [Protecting secrets](/secrets)
- [Where the encryption keys are](/data_key_provider)
- [Security check](/security_check)
- [Log Management](/log_management)
- [Watching the logs](/log_watch)
- [Maintenance mode](/maintenance)
- [Backup and Restore](/backup)
