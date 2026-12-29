# Developer guide
This page is for developers who want to add features to Exment.  
It covers what you can build, which kind to choose, where the code runs, and the security basics.

If you are new, read the pages in this order.

1. This page (the map)
2. [Recommended development environment](/develop_environment)
3. [Your first plugin in 10 minutes](/plugin_first)
4. [Develop with AI coding tools](/develop_ai)
5. How to build each type ([Plugin creation method](/plugin_quickstart)) and the [Plugin reference](/plugin_reference)

## Where a plugin fits in Exment
A plugin is PHP code that runs inside Exment (a Laravel application).  
Exment itself handles login, permissions, the CSRF check and the operation log. Plugins run inside that.

<figure class="dg" data-dg="developer" role="group" aria-label="Where a plugin fits in Exment">
<div class="dg-row">
<div class="dg-col side">
<div class="dg-node c-teal v"><i class="dg-i i-window"></i><div class="dg-t"><b>Browser</b><small>users, administrators</small></div></div>
<div class="dg-node c-violet v"><i class="dg-i i-ai"></i><div class="dg-t"><b>API / MCP</b><small>other systems, AI</small></div></div>
</div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group c-blue wide2"><div class="dg-title"><i class="dg-i i-server"></i>Exment (Laravel)</div><div class="dg-node c-blue main sm h"><i class="dg-i i-shield"></i><div class="dg-t"><b>Login, permissions, CSRF, log</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-group c-violet"><div class="dg-title"><i class="dg-i i-puzzle"></i>Plugins</div><div class="dg-node c-violet sm"><i class="dg-i i-window"></i><div class="dg-t"><b>Add screens</b><small>page, dashboard, view, CRUD</small></div></div>
<div class="dg-node c-violet sm"><i class="dg-i i-flow"></i><div class="dg-t"><b>React to operations</b><small>event, button, validator</small></div></div>
<div class="dg-node c-violet sm"><i class="dg-i i-import"></i><div class="dg-t"><b>Bring data in and out</b><small>import, export, document</small></div></div>
<div class="dg-node c-violet sm"><i class="dg-i i-clock"></i><div class="dg-t"><b>Run in the background</b><small>batch, API</small></div></div>
<div class="dg-node c-violet sm"><i class="dg-i i-pencil"></i><div class="dg-t"><b>Change the look</b><small>script, style</small></div></div></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-col side">
<div class="dg-node c-gray v"><i class="dg-i i-data"></i><div class="dg-t"><b>Database</b><small>tables, data</small></div></div>
<div class="dg-node c-gray v"><i class="dg-i i-file"></i><div class="dg-t"><b>Files</b><small>attachments, plugins</small></div></div>
<div class="dg-node c-gray v"><i class="dg-i i-cloud"></i><div class="dg-t"><b>Outside services</b><small>APIs, mail</small></div></div>
</div>
</div>
<figcaption>Requests from the browser or the API enter Exment; plugins run inside Exment and use the database, files and outside services</figcaption>
</figure>

## What you can build (plugin types)
These are the values of `plugin_type` in config.json. They are the same as the list in Exment's `PluginType`.

| Type | `plugin_type` | What it does | How to build |
| --- | --- | --- | --- |
| Page | `page` | Adds a new screen to Exment | [Page](/plugin_quickstart_page) |
| Dashboard | `dashboard` | Adds your own item to the dashboard | [Dashboard](/plugin_quickstart_dashboard) |
| View | `view` | Adds your own way to show a data list | [View](/plugin_quickstart_view) |
| CRUD page | `crud` | Lists, creates, updates and deletes outside data without storing it in Exment | [CRUD](/plugin_quickstart_crud) |
| Button | `button` | Adds a button to the list, calendar, details, create or edit screen | [Button](/plugin_quickstart_button) |
| Event | `event` | Runs before or after saving, after deleting, on workflow actions, on notifications, or when a screen loads | [Event](/plugin_quickstart_event) |
| Validator | `validator` | Checks the input values in your own way before saving | [Validation](/plugin_quickstart_validate) |
| Batch | `batch` | Runs at a set time or from a command | [Batch](/plugin_quickstart_batch) |
| API | `api` | Adds your own API | [API](/plugin_quickstart_api) |
| Import | `import` | Imports files in your own format | [Import](/plugin_quickstart_import) |
| Export | `export` | Exports a data list in your own format | [Export](/plugin_quickstart_export) |
| Document | `document` | Makes documents such as quotes from an Excel template | [Document](/plugin_quickstart_document) |
| Script | `script` | Adds JavaScript to screens | [Script](/plugin_quickstart_script) |
| Style | `style` | Adds CSS to screens | [Style](/plugin_quickstart_style) |
| Trigger | `trigger` | The old type. For new plugins, use a button or an event | [Trigger](/plugin_quickstart_trigger) |

- One plugin can have more than one type (e.g. `"plugin_type": "page,dashboard"`). See [Support multiple plug-in types with one plugin](/plugin_quickstart#support-multiple-plug-in-types-with-one-plugin).
- For PDF forms, you can also use [Docurain](/plugin_quickstart_docurain).

## Which one to choose
| You want to | Choose |
| --- | --- |
| Make a screen of your own | Page |
| Show something small on the top screen | Dashboard |
| Show a data list like a kanban or a map | View |
| Change other columns or tables automatically on save | Event (`saving`, `saved`) |
| Run something only when a person clicks | Button |
| Check how fields relate to each other | Validator |
| Process data every night | Batch |
| Give other systems an entry point | API (when the standard [API](/api) is not enough) |
| Edit data of an outside database on Exment's screens | CRUD page |
| Change only the look a little | Style, script |

> Before you build a plugin, check whether a standard feature can do it. [Data update settings](/operation), [notifications](/notify), [workflows](/workflow_setting) and [calculated columns](/column) are often enough.

## Where plugins run
- Plugins run **on the server**. Their PHP runs with the same rights as Exment and connects to the same database.
- An uploaded zip is stored in `storage/app/plugins/(plugin name)/` on the server (also in the cloud storage, when the file storage is set to one).
- Pages and APIs are called after Exment has checked the login and the permissions.
- The PHP and Laravel versions are the same as Exment's (Exment 7.x: PHP 8.2 or later, Laravel 12).

## Security basics
A plugin is code that can do anything on the server. Follow these rules.

- **Check permissions**: read data with `CustomTable::getEloquent('table_name')->getValueQuery()`. It returns only what the logged-in user may see. Check the table permission with `hasPermission()`. A batch has no logged-in user, so there `getValueQuery()` returns all the data. Raw SQL skips the permission check.
- **Decide who can use the plugin**: for pages, APIs and others, choose the users with [role groups](/plugin#role-permission-management). Set "All user can use" to YES only when it is needed.
- **CSRF**: POST, PUT and DELETE requests to a page are checked for CSRF. Put `@csrf` in your forms. This check cannot be turned off.
- **Escaping**: output values with Blade's double curly braces, as on the first line below (they are escaped). The second form does not escape; use it only for HTML you built yourself and know is safe.
  ```blade
  <p>{{ $name }}</p>
  <div>{!! $safe_html !!}</div>
  ```
- **No secrets in code**: let administrators enter API keys and passwords in the plugin settings (`setCustomOptionForm`) and read them with `$this->plugin->getCustomOption('key')`. Do not put them in the zip or in Git.
- **Who can upload**: uploading a plugin and [editing its code](/plugin#plugin-management) are the same as running PHP on the server. When several companies share one Exment, set `EXMENT_PLUGIN_UPLOAD_ENABLED=false` in `.env` to turn off uploading and editing from the screen.
- **Try it locally first**: run a new plugin on a local Exment before production ([Recommended development environment](/develop_environment)).

## To change Exment itself
To change Exment itself rather than write a plugin, see [exceedone/exment](https://github.com/exceedone/exment) on GitHub.

- Setting up a development environment: [docs/development.md](https://github.com/exceedone/exment/blob/master/docs/development.md)
- Sending a pull request: [CONTRIBUTING.md](https://github.com/exceedone/exment/blob/master/CONTRIBUTING.md)

## Next
[Recommended development environment](/develop_environment)
