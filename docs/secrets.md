# Protecting secrets (passwords, keys, APP_KEY)
How Exment protects "secrets" such as the database password and the keys used for encryption, and what the people who manage the server do.  
This page is for the people who manage the Exment server.

Note: This feature is available in Exment v7.3.2 or later.  
Note: Nothing here is switched in "[Feature Management](/feature)". What a backup holds changes when you update to v7.3.2. Reading secrets from a service and changing APP_KEY work only when you set them up or run the commands.

| What you want to do | Where to look |
|---|---|
| Know what a backup holds | Backups and secrets |
| Restore to another server | Restoring to another server |
| Keep the database password and the like in a service of secrets, not in .env | Reading the server's secrets from a service |
| Change APP_KEY to a new one | Changing APP_KEY |
| You make plugins | [Plugin secrets and APP_KEY](/plugin_app_key) |

## Backups and secrets
### Secrets not put in a backup
"Config files" of a [backup](/backup) holds the settings of `.env` that start with `EXMENT_`, and `APP_KEY`, `APP_LOCALE` and `APP_TIMEZONE`.  
From v7.3.2, the secrets among the `EXMENT_` settings are not put in a backup. These are the names that end with:

| End of the name | Example |
|---|---|
| `_KEYS`, `_API_KEY`, `_SECRET_KEY`, `_ACCESS_KEY`, `_PRIVATE_KEY`, `_SIGNING_KEY` | `EXMENT_LOG_INTEGRITY_KEYS` |
| `_SECRET`, `_SECRETS` | |
| `_PASSWORD`, `_PASS` | |
| `_TOKEN` | |
| `_CREDENTIAL`, `_CREDENTIALS` | |

- A name that ends with `_KEY` alone (for example `EXMENT_DATA_KEY_VAULT_KEY`) is often the *name* of a key, so it stays in the backup.
- Plain settings such as `EXMENT_API_KEY_MAX_DAYS` stay in the backup too.
- The keys of the encrypted columns (`DATA_ENCRYPTION_KEYS`) were already left out of backups before this version.
- Only the *names* of the secrets left out are written to a file `.env.left-out` in the backup. Their values are not.

### APP_KEY stays in a backup
With "Config files" chosen, `APP_KEY` is still put in a backup. Values such as the 2-step verification keys, the SSO and LDAP secrets, the password columns and the shared links are encrypted with `APP_KEY`; without it, another server cannot read them.

- Anyone who has both the backup zip and the database can read the values encrypted with `APP_KEY`. Keep backups as carefully as the database.
- A backup also holds a fingerprint of `APP_KEY` (the first 12 characters of its SHA-256), never the key itself. A restore uses it to check whether `APP_KEY` is the same.

### How the database password is passed
When a backup or a restore runs `mysqldump` or `mysql`, the password is not put among the arguments of the command. It is written to a temporary file that only the user running PHP can read, and passed with `--defaults-extra-file`. The file is deleted when the command ends (also when it fails).  
With no password, no file is made.

## Restoring to another server
Secrets are not in the backup, so set them yourself in the `.env` of the server you restore to.

1. Set the secrets (`EXMENT_` keys, passwords, tokens and the like) in the `.env` of the server you restore to.
2. [Restore](/backup?id=restore).
3. Look at the warnings of the restore. If one of these is shown, fix `.env`.

| Warning | What to do |
|---|---|
| Secrets the backup did not carry are not in the .env of this server: (names). ... | Set the named secrets in `.env`. Without them, the features that use them may not work |
| The APP_KEY is not the one of the site the backup was taken on. ... | Set the `APP_KEY` of the site the backup was taken on in `.env` |

- A restore with either warning ends as "Warning", not "Succeeded". Restored from the screen, the end screen says plainly that some values may not be read. The names of the missing secrets and the rest are in the history of the backups and the log, after signing in.
- A name counts as set when `.env` has it (also in the form `export NAME=...`) or when it is in the environment of the server. An empty value or a commented-out line counts as not set.
- The `APP_KEY` warning is also shown for a backup taken without "Config files".
- A backup taken before v7.3.2 has neither the list of names nor the fingerprint of `APP_KEY`, so there is no warning.
- `SECRETS_VAULT_TOKEN` (see "Reading the server's secrets from a service" below) does not start with `EXMENT_`. It is not in a backup and not in the warning's list either: set it yourself on the server you restore to.

![The end of a restore and its row in the history, with the warning (Japanese screen)](ja/img/secrets/s01c_restore_done_screen.png)
![The end of a restore and its row in the history, with the warning (Japanese screen)](ja/img/secrets/s01a_restore_history_row.png)

## Reading the server's secrets from a service
The server's secrets, such as the database password, are usually written in `.env`. From v7.3.2, you can keep them in a "service of secrets", and Exment reads them from it when it starts. The services are AWS Secrets Manager and HashiCorp Vault.

- At first they are read from `.env` (`EXMENT_SECRETS_PROVIDER=env`). Unless you set it up, nothing changes.
- The settings go in the `.env` of the server (or its environment). They are not set on a screen.

### The secrets read from a service
Put values in the secret of the service under these names. Only the names found are used instead of the values of `.env`.

| Name | Used for |
|---|---|
| `DB_PASSWORD` | The password of the database |
| `MAIL_PASSWORD` | The password of the mail (SMTP) |
| `REDIS_PASSWORD` | The password of Redis |
| `DATA_ENCRYPTION_KEYS` | The keys of the encrypted columns |
| `EXMENT_LOG_INTEGRITY_KEYS` | The keys used to find changes to the logs |
| `AWS_SECRET_ACCESS_KEY` | The secret access key for storage on S3 |

- Only upper-case names (letters, digits and `_`) with a string or number value are read.
- A name not in the service keeps the value of `.env`.
- An empty value in the service also keeps the value of `.env`.
- `APP_KEY` is not read from the service.
- To add more names, write them in `.env` as `EXMENT_SECRETS_MAP="NAME:setting.key,NAME2:setting.key2"`. To use one name for two settings, write the name twice. There is no need to change `config/exment.php`.

    ```
    EXMENT_SECRETS_MAP="SMS_TOKEN:services.sms.token"
    ```

    - Names are upper-case letters, digits and `_`.
    - A setting key has at least one `.`.
    - The settings of the secrets themselves (`exment.secrets.*`) cannot be set here.
    - On a SaaS (a service whose servers the host manages), this is the host's setting.

### Using AWS Secrets Manager
1. Make one secret in Secrets Manager. Its value (SecretString) is JSON.

```json
{"DB_PASSWORD": "(the database password)", "MAIL_PASSWORD": "(the mail password)"}
```

2. Install the AWS SDK on the server.

```
composer require aws/aws-sdk-php
```

3. Let the role of the server (IAM role) read that secret (`secretsmanager:GetSecretValue`). No access key is needed in `.env`.
4. Write in `.env`:

```
EXMENT_SECRETS_PROVIDER=aws_secrets_manager
EXMENT_SECRETS_ID=(the name or ARN of the secret)
EXMENT_SECRETS_AWS_REGION=ap-northeast-1
```

- When `EXMENT_SECRETS_AWS_REGION` is empty, `AWS_DEFAULT_REGION` is used.

### Using HashiCorp Vault
1. Make a secret in the KV (version 2) of Vault. Its keys are the names in the table above.
2. Write in `.env`:

```
EXMENT_SECRETS_PROVIDER=vault
EXMENT_SECRETS_VAULT_ADDR=https://(the address of Vault):8200
EXMENT_SECRETS_VAULT_MOUNT=secret
EXMENT_SECRETS_VAULT_PATH=(the path of the secret, for example exment/prod)
EXMENT_SECRETS_VAULT_NAMESPACE=
SECRETS_VAULT_TOKEN=(the token of Vault)
```

- Without `EXMENT_SECRETS_VAULT_MOUNT`, it is `secret`.
- Write `EXMENT_SECRETS_VAULT_NAMESPACE` only when you use a namespace.
- `EXMENT_SECRETS_VAULT_ADDR` must be `https`. `http` is allowed only for the same machine (`127.0.0.1`, `::1`, `localhost`).
- A redirect from Vault is not followed.
- The token's name `SECRETS_VAULT_TOKEN` does not start with `EXMENT_`, so it is never put in a backup.

### When they cannot be read, and speed
- When the service is not reached, Exment runs with the values of `.env`. If `.env` has none, the database or the mail cannot be used. The service is not asked again for 60 seconds.
- The values read are kept in memory only. When APCu is available, they are also kept in APCu for 300 seconds (change it with `EXMENT_SECRETS_CACHE_SECONDS`; 0 keeps nothing). In APCu they are encrypted with `APP_KEY`.
- "Where the secrets of the server are" in the [Security check](/security_check) tells whether they can be read now.

| Result | Meaning |
|---|---|
| OK | Read, and it has names Exment uses. Also OK when they are read from `.env` (the default) |
| Warning | Read, but it has none of the names Exment uses (`DB_PASSWORD` and the like) |
| NG | Not read. The reason is shown |

!["Where the secrets of the server are" in the security check (Japanese screen)](ja/img/secrets/s02_security_check_row.png)

### The config cache (config:cache)
The config cache made by `php artisan config:cache` never holds the secrets read from the service.

- While `config:cache`, `optimize` or `config:show` runs, the secrets of the service are not applied.
- With a config cache, the secrets of the service are applied in memory each time Exment starts.

## APP_KEY at install (v8.0.0 or later)
- The install (the setup page and `php artisan exment:install`) makes a new `APP_KEY` when the key in `.env` is empty or is a key shipped in an older download zip. A site already installed is not changed.
- On a site whose `APP_KEY` is still a shipped one, system administrators see a warning on the dashboard and in the [Security check](/security_check), with the steps: take a backup (`php artisan exment:backup`), then run `php artisan exment:app-key rotate` and `php artisan exment:app-key migrate`. When `php artisan exment:app-key status` shows nothing left, run `php artisan exment:app-key forget-previous`. Everyone signs in again. See "Changing APP_KEY" below.

## Changing APP_KEY
When the people who know `APP_KEY` change, or when your rules say to change it regularly, change it with `php artisan exment:app-key`.  
If you change only `APP_KEY` with `php artisan key:generate`, the values encrypted with the old `APP_KEY` can no longer be read. `exment:app-key` keeps the old `APP_KEY` readable while it moves the values to the new key.

### The commands
Run them in the Exment folder.

| Command | What it does |
|---|---|
| `php artisan exment:app-key status` | For each kind, the number of values in the current form, to move, not read, and failed. Changes nothing. `exment:app-key` alone does the same |
| `php artisan exment:app-key migrate --dry-run` | Only counts the values to move. Changes nothing |
| `php artisan exment:app-key migrate` | Moves the values to the current key. Needs a backup of the last 7 days |
| `php artisan exment:app-key migrate --seconds=600` | Stops after 600 seconds. The next run goes on from where it stopped (`0`, the default, means no limit) |
| `php artisan exment:app-key rotate` | Makes a new `APP_KEY`. The old `APP_KEY` goes first in `APP_PREVIOUS_KEYS`. Needs a backup of the last 7 days |
| `php artisan exment:app-key forget-previous` | Removes `APP_PREVIOUS_KEYS`. Works only when the old keys are no longer needed. Also removes the copies of `.env` in `storage/app/exment/app_key/` |
| `php artisan exment:app-key rollback` | Sets `APP_KEY` back to the first key of `APP_PREVIOUS_KEYS` |

- `APP_PREVIOUS_KEYS` lists earlier values of `APP_KEY`, separated by commas. Values are read with these keys too.
- Before `rotate`, `forget-previous` and `rollback` change `.env`, they keep a copy of it in `storage/app/exment/app_key/` (only the PHP user can read it, from the moment it is made).
- The copies hold the old keys. So when `forget-previous` ends, it removes every copy in this folder.
- When `.env` is changed, the config cache (`bootstrap/cache/config.php`) is removed. On a site that uses the cache, run `php artisan config:cache` again afterwards.

### A backup of the last 7 days
Without a backup of the last 7 days, `migrate` and `rotate` stop and change nothing ("No backup made in the last 7 days: make one first ..."). A mistake could leave values that no key reads. There is no way around this.  
Either of these counts as a backup:

- A backup of Exment (screen, command or automatic) that succeeded. One that ended with warnings does not count.
- A backup the server took itself (such as a snapshot of the database). The server administrator writes the time the backup was confirmed in `EXMENT_APPKEY_EXTERNAL_BACKUP_CONFIRMED_AT` in `.env` (for example `2026-12-01 10:00`). A time older than 7 days, a time in the future, or a value that is not a time does not count.

```
php artisan exment:backup
```

### Recommended steps
1. Take a backup (`php artisan exment:backup`).
2. Change `APP_KEY`.

```
php artisan exment:app-key rotate
```

3. Restart the queue workers. If you use the config cache, restart PHP-FPM too.

```
php artisan queue:restart
```

4. Look at the number of values to move, then move them. The [maintenance mode](/maintenance) is recommended while it runs.

```
php artisan exment:maintenance on
php artisan exment:app-key migrate --dry-run
php artisan exment:app-key migrate
php artisan exment:maintenance off
```

5. Check what is left. Repeat step 4 until every "to move" is 0. If "failed" is not 0, read the log and fix the cause.

```
php artisan exment:app-key status
```

6. Forget the old keys.

```
php artisan exment:app-key forget-previous
```

- With more than one web server, or a queue worker on another server, make `.env` the same on every server (the same `APP_KEY` and `APP_PREVIOUS_KEYS`; [Redundancy](/redundant)). `rotate`, `forget-previous` and `rollback` remind you of this when they end.
- If you use [Meilisearch](/additional_meilisearch), it keeps working. The owner mark of the index is made from `APP_KEY`; a mark made with a key before (`APP_PREVIOUS_KEYS`) is taken as this Exment's and made again with the key of now (`migrate` does it too).
- If the logs keep IP addresses as a hash, the same IP address gives a different value before and after the key change (records from before cannot be matched with later ones by IP).

### Reading status

```
php artisan exment:app-key status
```

| Column | Meaning |
|---|---|
| kind | The kind of value |
| the way of now | Values in the current form (nothing to do) |
| to move | Values to move: values in an old form, or values read only with an old `APP_KEY` |
| not read | Values no key reads. `migrate` leaves them as they are |
| failed | Values that could not be moved: read with an old key, but the value written again did not read back the same, or a plugin's hook failed. They still need the old key. The log tells which plugin |

| Kind | Values |
|---|---|
| `system` | Password system settings |
| `auth2fa` | The keys of 2-step verification |
| `login_settings` | The certificates and private key of the login settings (SAML) |
| `notify` | Webhook secrets and Chatwork tokens of notifications |
| `sync` | The secrets of the connections of data sync |
| `share_links` | The links of file sharing |
| `failed_mails` | Mails that could not be sent |
| `plugins` | Encrypted values in the settings of plugins |
| `log_archives` | Encrypted lines of the log archives |
| `plugin_tables` | Secrets that plugins keep in their own tables (as the plugins tell them) |

- On a site with the keys of the encrypted columns (`DATA_ENCRYPTION_KEYS`), the current form of a secret is encrypted with the columns' keys. On a site without them, it is the current `APP_KEY`.
- `plugins` and `log_archives` keep their form and are encrypted again with the current `APP_KEY`, because a plugin may `decrypt()` its values itself.
- A plugin that does not tell its own secrets is named under "Plugins not checked". While it is there, `forget-previous` cannot be used. If you make plugins, see [Plugin secrets and APP_KEY](/plugin_app_key).

### How migrate works
- It reads each value, encrypts it in the current form, reads it again to compare, and only then saves it.
- It keeps how far it got. If it stops (`--seconds`, an error, the process killed), the next run goes on from there. When everything is done, the record is cleared.
- A value that cannot be read is left as it is and counted.
- A value that failed is not changed and is counted under "failed (need the key before; see the log)" in the table of `migrate`. Read the log, fix the cause, and run it again.
- Each value is read again just before it is saved; a value changed meanwhile is not overwritten. It moves on the next run.
- If values that need an old key are left at the end, it says "... value(s) still need a key APP_KEY had before: keep APP_PREVIOUS_KEYS ...".

### When forget-previous stops
`forget-previous` stops and changes nothing in these cases. There is no way around this.

| Message | What to do |
|---|---|
| `APP_PREVIOUS_KEYS is empty: nothing to forget.` | There is no key to forget |
| `... value(s) failed to move (read with a key before only, or a plugin failed; see the log): they would be lost.` | Forgetting the old keys would lose those values. Read the log, fix the cause, and bring "failed" of `status` to 0 |
| `... value(s) still need a key APP_KEY had before: run exment:app-key migrate first.` | Run `migrate` until "to move" of `status` is 0 |
| `Plugins not checked (their own secrets are not known): ...` | Update the named plugins, or ask the people who made them |

### Going back (rollback)

```
php artisan exment:app-key rollback
```

- `APP_KEY` goes back to the first key of `APP_PREVIOUS_KEYS`. The current `APP_KEY` goes first in `APP_PREVIOUS_KEYS`, so values written with the new key are still read.
- It cannot be used when `APP_PREVIOUS_KEYS` is empty. Then go back by hand, with the copies of `.env` kept in `storage/app/exment/app_key/`. After `forget-previous` the copies are gone too, so you cannot go back.
- After going back, restart the queue workers and so on, as in step 3.

### Sites where PHP cannot write .env
On sites where PHP cannot write `.env`, such as some cloud services, `rotate`, `forget-previous` and `rollback` stop and change nothing (".env cannot be written by PHP here ..."). The server administrator changes `.env`.

1. Make a new key (`.env` is not changed).

```
php artisan key:generate --show
```

2. Make `.env` like this:

```
APP_KEY=(the new key)
APP_PREVIOUS_KEYS=(the old APP_KEY)
```

3. Then go on from step 3 of "Recommended steps". `migrate` and `status` work even when PHP cannot write `.env`.
4. When the old keys are no longer needed ("to move" and "failed" of `status` are 0 and "Plugins not checked" is not shown), remove `APP_PREVIOUS_KEYS` from `.env`.

- When the server takes its own backups, tell it with `EXMENT_APPKEY_EXTERNAL_BACKUP_CONFIRMED_AT` (see "A backup of the last 7 days" above).

## Common problems
| Problem | Where to look |
|---|---|
| After a restore, 2-step verification or SSO does not work | `APP_KEY` differs. Set the `APP_KEY` of the site the backup was taken on in `.env` |
| After a restore, some features do not work | Set the secrets named in the restore's warning in `.env` |
| `migrate` or `rotate` stops with "No backup made in the last 7 days" | Take a backup, then run it again |
| `forget-previous` stops | "When forget-previous stops" above |
| A message says the 2-step verification key cannot be read | An administrator has that user set up 2-step verification again (the registration makes a new key) |
| "Where the secrets of the server are" is NG in the Security check | Read the reason, and check the `EXMENT_SECRETS_*` settings and whether the service can be reached |

## Next pages
- [Backup](/backup)
- [Security check](/security_check)
- [Plugin secrets and APP_KEY](/plugin_app_key)
- [When a secret may have leaked](/secret_leak)
