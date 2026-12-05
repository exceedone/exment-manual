# Design document

Writes what the site is made of (tables, columns, forms, views, workflows, notices, permissions and more) as a **design document**, for a handover, an audit, a delivery to a customer or before a rebuild. It holds the settings only: **no data (records)**.

Note: available **from Exment v7.4.0**.
Note: for the **system administrators** only.

## Getting started
1. In [Feature management](/feature), turn "**Design document**" (`design_document`) on. It is off at first.
2. A "**Design document**" box appears at the bottom of "Settings: System" → "System settings". Press [Make the design document] to open its page (`/admin/design_document`).

## Making one
| Item | Description |
| --- | --- |
| Scope | All tables, or only the chosen tables |
| Format | **Markdown** (one file) or **Excel** (a sheet per part and per table) |
| Parts | Tables and columns (always), forms, views, workflows, notices, role groups and permissions, menu, plugins, Feature management |

Press [Download] to get it.

### What it holds
- **Cover**: site name, Exment version, when, by whom, scope
- **Tables and columns**: column name, display name, type, required, unique, search index; choices, formula, the table referred to, default value, encrypted
- **Relations**: parent/child and many-to-many, as a figure (Mermaid in Markdown)
- **Forms**: the items in order
- **Views**: columns, filters, sort, summaries (with the names of the screens)
- **Workflows**: statuses and actions as a figure
- **Notices**: when, on what, how they are sent
- **Role groups and permissions**: how many members, what they may do on each table
- **Menu, plugins** (version, types, active) and **Feature management** (used or not)

## Secrets are never written
The following are written as **`***`**, in the document and in the files kept (see "Comparing" below):

- the values of settings whose names contain password, secret, token, key, webhook, credential or private (the mail server of a notice, the settings of a webhook...)
- webhook addresses (Slack, Teams, Power Automate...) and Exment API keys (`exk_…`)
- the default value of an **encrypted column**
- the settings of plugins are never written (they can hold secrets): only the name, version, types and whether it is active

In Excel every cell is written as text: a name or a value that begins with "=" never becomes a formula.

## Comparing with an earlier design document
Each time a design document is made, its contents are **kept** (secrets masked): the **newest 20, up to 365 days**, whichever is fewer.

1. On the page, under "**Compare with an earlier design document**", choose Before (a kept one) and After ("The design now" or another kept one).
2. Choose the format (Markdown or Excel) and press [Compare].
3. For each part, what was **added, removed and changed** (field by field, before → after).

Things are matched by their names, not their ids: tables by table name, columns by column name, forms and views by their suuid. So the documents of a test site and of the site in use can be compared too.

### Keeping one every night
In [Feature management](/feature), turn "**Keep the design document every night**" (`design_document_nightly`) on to keep the contents every night at 4:45. It is off at first, and works only while "Design document" is on. The [task schedule](/additional_task_schedule) is needed.

## From the command line
On the server (whatever Feature management says):

~~~
php artisan exment:design-doc [--tables=table,table] [--sections=tables,views,...] [--format=md|xlsx] [--output=file]
~~~

- Without `--output`, the Markdown is written to the screen. Excel (`--format=xlsx`) needs `--output`.
- `--keep`: only keep (used by the night; keeps only while "Keep the design document every night" is on).

## Records
Making and comparing are written to the [operation log](/logs) (path `design_document`, with the tables, parts and format chosen).

## Related
- [Feature management](/feature)
- [System settings](/system_setting)
- [Template](/template) (to move settings to another site)
