# Design document
Export how the current site is made as a design document in Excel, PDF or Markdown. Use it for handovers, audits, delivery to customers, and checks before a rebuild.

Note: This feature can be used in Exment v8.0.0 and later. It is off at first. In "[Feature management](/feature)", set "Design document" to "Use".  
Note: Only system administrators can use it.

## How to open
Press [Export the design document] in the row of "Design document" in Feature management (the URL is `/site_spec`).

## What you can choose
| Item | Contents |
|---|---|
| Scope | The whole site, or only the tables chosen |
| Parts | Choose from tables and columns, relations, forms, views, workflows, notifications, permissions, menus, plugins, feature management and system settings |
| Format | Excel (a cover and a sheet for each part), PDF (to print; the same tables as Excel, no diagrams) or Markdown (tables and diagrams) |

## Contents
| Part | What it has |
|---|---|
| Cover | The name of the site, the version of Exment, the date and time of the export, the person who exported it, the number of tables |
| Tables and columns | Column name, display name, type, required, unique, search index, multiple, encrypted, options and reference targets, formulas, description |
| Relations | One to many and many to many, and the columns that refer to another table (a diagram in Markdown) |
| Forms | The blocks and the order of the items |
| Views | Kind, columns shown, filters, sort |
| Workflows | The moves from status to status (a diagram in Markdown) |
| Notifications | When, which table, whether active, the way and the recipients |
| Permissions | The number of members of each role group, the system-wide permissions, the permissions on each table |
| Menus, plugins, feature management, system settings | The order of the menu, the version of each plugin and whether active, whether each feature is used, the values of the settings |

System tables such as users and organizations are not included. The diagrams in Markdown are written in Mermaid and can be seen as diagrams on GitHub and in many editors. In the PDF, when a part has more than 2,000 rows, only the first 2,000 rows are exported (Excel has them all).

## Secrets are not exported
- Secret settings such as passwords, keys and tokens are not read; only "(set)" is shown. When they are empty, nothing is shown.
- For a webhook URL, only the host is shown.
- The export (who, what, in which format) is recorded in the [operation log](/log_management).
