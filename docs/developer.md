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

<svg class="flow" viewBox="0 0 760 400" role="img" aria-label="Where a plugin fits in Exment">
<title>Requests from the browser or the API enter Exment; plugins run inside Exment and use the database, files and outside services</title>
<defs><marker id="dg1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="150" width="150" height="70" rx="8"/><text x="85" y="176">Browser</text><text class="sub" x="85" y="198">users, administrators</text>
<rect class="box" x="10" y="250" width="150" height="70" rx="8"/><text x="85" y="276">API / MCP</text><text class="sub" x="85" y="298">other systems, AI</text>
<rect class="box group" x="200" y="10" width="340" height="380" rx="10"/><text x="370" y="32">Exment (Laravel)</text>
<rect class="box main" x="220" y="50" width="300" height="44" rx="8"/><text x="370" y="72">Login, permissions, CSRF, log</text>
<path class="line" marker-end="url(#dg1)" d="M370 94V106"/>
<rect class="box" x="220" y="108" width="300" height="46" rx="8"/><text x="370" y="124">Add screens</text><text class="sub" x="370" y="143">page, dashboard, view, CRUD</text>
<rect class="box" x="220" y="164" width="300" height="46" rx="8"/><text x="370" y="180">React to operations</text><text class="sub" x="370" y="199">event, button, validator</text>
<rect class="box" x="220" y="220" width="300" height="46" rx="8"/><text x="370" y="236">Bring data in and out</text><text class="sub" x="370" y="255">import, export, document</text>
<rect class="box" x="220" y="276" width="300" height="46" rx="8"/><text x="370" y="292">Run in the background</text><text class="sub" x="370" y="311">batch, API</text>
<rect class="box" x="220" y="332" width="300" height="46" rx="8"/><text x="370" y="348">Change the look</text><text class="sub" x="370" y="367">script, style</text>
<rect class="box" x="590" y="120" width="160" height="70" rx="8"/><text x="670" y="146">Database</text><text class="sub" x="670" y="168">tables, data</text>
<rect class="box" x="590" y="210" width="160" height="70" rx="8"/><text x="670" y="236">Files</text><text class="sub" x="670" y="258">attachments, plugins</text>
<rect class="box" x="590" y="300" width="160" height="70" rx="8"/><text x="670" y="326">Outside services</text><text class="sub" x="670" y="348">APIs, mail</text>
<path class="line" marker-end="url(#dg1)" d="M160 185H218"/>
<path class="line" marker-end="url(#dg1)" d="M160 285H218"/>
<path class="line" marker-end="url(#dg1)" d="M540 155H588"/>
<path class="line" marker-end="url(#dg1)" d="M540 245H588"/>
<path class="line" marker-end="url(#dg1)" d="M540 335H588"/>
</svg>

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
- Pages, APIs and batches are called after Exment has checked the login and the permissions.
- The PHP and Laravel versions are the same as Exment's (Exment 7.x: PHP 8.2 or later, Laravel 12).

## Security basics
A plugin is code that can do anything on the server. Follow these rules.

- **Check permissions**: read data with `CustomTable::getEloquent('table_name')->getValueQuery()`. It returns only what the logged-in user may see. Check the table permission with `hasPermission()`. Raw SQL skips the permission check.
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
