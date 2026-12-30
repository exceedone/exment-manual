# Encrypted columns
The values of a custom column can be kept encrypted in the database. The screens, CSV export, the API and MCP show them masked (like `****8765`). Only a person with the permission sees the real value, by pressing the "Show" button.  
Use it for values that only some people should see, such as phone numbers, bank account numbers or ID numbers.

Note: this feature is available in Exment v7.3.0 and later.

## What it does and does not do
| | Encrypted column |
| --- | --- |
| Column types | One-line text, multi-line text, email, URL |
| Value on the screens (list, details) | Masked (`****8765`). A person with the permission gets the "Show" button |
| CSV / Excel export | Masked |
| API / MCP | Masked |
| Search, sort, totals | Not available (partial search, sort, totals, charts, calculations, full-text search) |
| Options it cannot be used with | Search index, unique, multiple selection |
| Editing in the list | Not available (edit it on the data form) |

## First: make a key
The key is not `APP_KEY`. It is kept in `DATA_ENCRYPTION_KEYS` in .env, never in the database.

1. Run this on the server. It prints a new key (it does not write .env).
```
php artisan exment:data-key generate
```
2. Put it in `DATA_ENCRYPTION_KEYS` in .env.
```
DATA_ENCRYPTION_KEYS="k1:(the key printed)"
```
3. Run `php artisan config:cache` in the Exment folder. Until then, the change does not apply. See [Apply the change](/config#apply-the-change) for details.
4. **Keep a copy of the key in a safe place away from the server.** If the key is lost, the encrypted values can never be read again.

The keys can also be kept in AWS KMS, AWS Secrets Manager or Vault (`EXMENT_DATA_KEY_PROVIDER`). See the comments in `config/exment.php`.

## Turn the feature on
1. As a system administrator, open [Feature Management](/feature).
2. Turn on "Use" for "Encrypted columns" (key `encrypted_columns`), and press [Save].

## Encrypt a column
1. In the [custom column](/column) settings, open the column (or make a new one).
2. Set "Store encrypted" to YES.
3. Choose "Characters shown when masked" (0 to 4, 4 at first). With 4, the last 4 characters are shown, like `****8765`. With 0, only `****`. A short value (not longer than twice that number) is masked whole.
4. Press [Save].

## The permission "Show encrypted values"
To see the real value, a person needs the permission "Show encrypted values" (`custom_value_reveal`) of a [role group](/role_group). It is in the table permissions and the master permissions (shown while "Encrypted columns" is on in Feature Management).

- A person with the permission gets the "Show" button (the eye icon) next to the masked value. Pressing it shows the real value for a while (30 seconds at first, `EXMENT_ENCRYPTED_REVEAL_SECONDS`), then it is masked again.
- The person also needs permission to read the data.
- Each press is recorded in the data access log as "Encrypted value shown" ([Logs](/logs)).
- System administrators can always see it.
- With the API, `GET (Exment URL)/api/data/(table name)/(id)/reveal/(column name)` gives the real value (the same permission and the API scope `value_read` or `value_write` are needed). This is recorded too.

## Entering data and importing CSV
- On the data form, the box of an encrypted column is empty (the masked value is shown in light text). **Saving with the box empty keeps the value.** Enter the whole new value only when you change it.
- Entering the masked value (such as `****8765`) does not change the value. Importing an exported CSV as it is does not remove the values of encrypted columns.
- A masked value that is not the current one (for example `****1111`) is refused as an error.

## Search, sort and lists
The database has only the encrypted text, so an encrypted column cannot be used for:

- Search (partial search, view filters, full-text search). The values of encrypted columns are not sent to the full-text search server (Meilisearch).
- Sort, totals, charts, calculations

Lists show the masked value, and the column cannot be edited in the list.  
A plugin or a script that reads the data gets the real value.

## Turning encryption on or off later
- When "Store encrypted" is set to YES on a column that has values, the values are encrypted in the background (the queue). Setting it to NO converts them back. The values in the change history are converted in the same way.
- The values are read normally while they are converted.
- When the queue is not used (`QUEUE_CONNECTION=sync`), they are converted when the column is saved. For a large table, this command on the server is better:
```
php artisan exment:encrypt-column (table name) (column name)
```
- Switch it (YES or NO), and run this command, in [maintenance mode](/maintenance), while nobody saves records: what is saved during the conversion may be replaced by the former value.
    1. Start the maintenance mode. If it is not in the menu, turn on "Maintenance mode" in [Feature Management](/feature) first.
    2. Change "Store encrypted" of the column and save.
    3. Run the command above.
    4. When the command has finished, end the maintenance.
- People who can still get in (system administrators, for example) must not save records either until it is done.
- After switching to YES, do not save records of the table with that column (also a child table entered from its parent record) on the edit page until the conversion has ended. Even when only other fields are changed, the value of the encrypted column can become empty (7.3.0 to 7.3.21; will be corrected in v7.3.22).
- On a site whose queue is a database or the like and where no worker (`queue:work`) is running, the conversion does not end by itself. Always run the command above.
- To see whether the conversion has ended, run the same command once more. When it shows `Encrypted: 0` (`Decrypted: 0` after switching to NO), it has ended.
- A value that became empty can be brought back from the revisions of the record, by going back to the version before (the other columns then get the values of that version too). It cannot be brought back in a table that keeps no revisions.
- If you cannot use the server, it is safest to ask its administrator to run the command of step 3. If that is not possible, clear "Stop the queue" in step 1 (the conversion does not go on while the queue is stopped). When a worker does the conversion, the screen does not show when it is done: allow plenty of time for a table with many records.
- Turning "Encrypted columns" off in Feature Management does not change columns already encrypted (they are read, and encrypted when saved). To convert one back, set its "Store encrypted" to NO.

## Keys, backup and restore
- A [backup](/backup) keeps `APP_KEY` and the `EXMENT_` settings of .env, but not `DATA_ENCRYPTION_KEYS`. A backup alone cannot read the encrypted columns.
- **When you restore (also to another server), put the same `DATA_ENCRYPTION_KEYS` in .env.** Without it, encrypted columns show "(cannot be read: no key)".
- Changing `APP_KEY` does not affect the encrypted columns (other encrypted settings need to be set again).
- To change the key:
  1. Make a new key with `php artisan exment:data-key generate` and put it **first** in `DATA_ENCRYPTION_KEYS` (keep the old one after it). Example: `DATA_ENCRYPTION_KEYS="k2:(new key),k1:(old key)"`
  2. Run `php artisan config:cache`. If the site uses queue workers, run `php artisan queue:restart` right after it. Then run `php artisan exment:data-key rotate` to encrypt the values of the old key again with the new one. Run the `rotate` command in [maintenance mode](/maintenance) too, while nobody saves records: what is saved while it runs may be replaced by the former value.
  3. The secrets of two-step authentication, login settings, notifications, share links and others are encrypted with the same keys. `data-key status` does not count them, so the old key may still be needed even at 0. Make a [backup](/backup), and run `php artisan exment:app-key migrate`.
  4. Check that "to move", "not read" and "failed" of `php artisan exment:app-key status` are all 0 and that `php artisan exment:data-key status` shows 0 values for the old key. Even then, do not remove it yet: run `php artisan exment:data-key rotate` again and check that no warning containing "left as they are" appears. Then remove the old key and run `php artisan config:cache` again. If the site uses queue workers, run `php artisan queue:restart` again too. While you keep older backups, keep a copy of the old key in a safe place outside the server. If the old key does not show 0 values, or if this warning appears, keep the old key: without it, some values could no longer be read. If you are not sure what to do, please [contact us](https://exment.net/en/inquiry/).

## Parameters of notifications and documents
- `${file:column name}` works only for the attachments of "File" and "Image" columns. Any other column (encrypted ones too) gives an empty value ([Parameters](/params)).

## Common problems
- "Store encrypted" is not shown: check that "Encrypted columns" is on in Feature Management, and that the column type is one-line text, multi-line text, email or URL.
- Saving fails with "There is no encryption key": do "First: make a key" above.
- A value shows "(cannot be read now: the key service is not reached)": the keys are kept in a service such as AWS KMS, and it cannot be reached. Values of encrypted columns cannot be saved until it can.

## Next page
[Custom form](/form)
