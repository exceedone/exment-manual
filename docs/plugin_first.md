# Your first plugin in 10 minutes
Build a small page plugin, upload it, run it and change it, from start to end.  
Have a local Exment ready first ([Recommended development environment](/develop_environment)). You need to log in as a system administrator.

## The flow
<figure class="dg" data-dg="plugin_first" role="group" aria-label="The flow of your first plugin">
<div class="dg-row">
<div class="dg-node c-violet"><i class="dg-n corner">1</i><i class="dg-i i-code"></i><div class="dg-t"><b>Make</b><small>three files</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue"><i class="dg-n corner">2</i><i class="dg-i i-zip"></i><div class="dg-t"><b>Zip</b><small>HelloExment.zip</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue"><i class="dg-n corner">3</i><i class="dg-i i-upload"></i><div class="dg-t"><b>Upload</b><small>plugin screen</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green main"><i class="dg-n corner">4</i><i class="dg-i i-play"></i><div class="dg-t"><b>Run</b><small>/plugins/hello_exment</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet"><i class="dg-n corner">5</i><i class="dg-i i-pencil"></i><div class="dg-t"><b>Change</b><small>raise the version</small></div></div>
</div>
<div class="dg-foot box"><i class="dg-i sm i-update"></i> after a change, zip and upload again</div>
<figcaption>Make, zip, upload, run, change. After a change, start again from the zip</figcaption>
</figure>

You will build this page:

- It shows the name of the logged-in user and how many "Information" records that user may see.
- When you send a name, it greets you back (an example of a form, CSRF and escaping).

## 1. Make the files
Make a folder `HelloExment` with these three files.

~~~
HelloExment/
├─ config.json
├─ Plugin.php
└─ resources/
   └─ views/
      └─ index.blade.php
~~~

### config.json
~~~json
{
    "plugin_name": "HelloExment",
    "plugin_view_name": "Hello Exment",
    "description": "An example of a first plugin.",
    "uuid": "e4aadce0-b85b-49f1-a0e5-23a3678acb7f",
    "author": "(your name)",
    "version": "1.0.0",
    "plugin_type": "page",
    "route": [
        {
            "uri": "",
            "method": ["get"],
            "function": "index"
        },
        {
            "uri": "greet",
            "method": ["post"],
            "function": "greet"
        }
    ]
}
~~~

- **Required**: `plugin_name`, `plugin_view_name` and `uuid`. Without them the upload stops with an error.
- `plugin_name`: letters, digits and `_`. `-` and spaces cannot be used. It becomes the PHP namespace.
- `uuid`: the ID that tells plugins apart. Make a new one for your own plugin.  
  For example: `uuidgen` on macOS and Linux, `[guid]::NewGuid()` in Windows PowerShell.
- `plugin_type`: `page` is a page plugin.
- `route`: pairs of a URL and the function to call. The GET with an empty `uri` is called when the page is opened (if you leave it out, `index` is called).

The other fields are in the [Plugin reference](/plugin_reference#config-json-fields).

### Plugin.php
~~~php
<?php

namespace App\Plugins\HelloExment;

use Exceedone\Exment\Model\CustomTable;
use Exceedone\Exment\Services\Plugin\PluginPageBase;
use ExmentAdminCore\Admin\Widgets\Box;

class Plugin extends PluginPageBase
{
    /**
     * GET (uri ""): the page is opened
     */
    public function index()
    {
        return $this->page(null);
    }

    /**
     * POST (uri "greet"): the form is sent
     */
    public function greet()
    {
        // the name that was entered, cut when it is too long
        $name = mb_substr(trim((string) request()->input('name', '')), 0, 50);

        return $this->page($name === '' ? null : $name);
    }

    protected function page(?string $name)
    {
        // count only the "information" records the logged-in user may see
        $table = CustomTable::getEloquent('information');
        $count = (isset($table) && $table->hasPermission())
            ? $table->getValueQuery()->count()
            : null;

        return new Box($this->plugin->plugin_view_name, $this->pluginView('index', [
            'user_name' => \Exment::user()->user_name,
            'count' => $count,
            'name' => $name,
            'action' => admin_url($this->plugin->getRouteUri('greet')),
        ]));
    }
}
~~~

- The **namespace** is `App\Plugins\(plugin_name in Pascal case)`. If it does not match, the upload stops with an error. A PHP file in a subfolder adds the folder name too (e.g. `App\Plugins\HelloExment\Services`).
- The class is named `Plugin` and extends `PluginPageBase` (the class for each type: [Plugin reference](/plugin_reference)).
- `$this->pluginView('index', ...)` uses `resources/views/index.blade.php`.
- `getValueQuery()` leaves out the data the user may not see.

### resources/views/index.blade.php
~~~blade
<p>Hello, {{ $user_name }}.</p>

@if (!is_null($count))
    <p>You can see {{ $count }} information records.</p>
@endif

<form method="POST" action="{{ $action }}">
    @csrf
    <p>
        <label for="hello-name">Name</label>
        <input type="text" id="hello-name" name="name" maxlength="50" class="form-control">
    </p>
    <button type="submit" class="btn btn-primary">Greet me</button>
</form>

@if (!is_null($name))
    <p>Nice to meet you, {{ $name }}!</p>
@endif
~~~

- Without `@csrf`, the CSRF check stops the form when it is sent.
- Values are output with double curly braces. HTML is escaped, so a `<script>` in the name does not run.

## 2. Zip it
Zip the **contents** of the `HelloExment` folder (zipping the folder itself also works).

~~~bash
cd HelloExment
# macOS, Linux
zip -r ../HelloExment.zip config.json Plugin.php resources
# Windows 10 or later (Command Prompt or PowerShell)
tar -a -c -f ..\HelloExment.zip config.json Plugin.php resources
~~~

> `Compress-Archive` of Windows PowerShell 5.1 can write `\` as the folder separator. On a Linux server the folders then do not come out right. Use `tar`, or "Send to > Compressed (zipped) folder" in Explorer.

## 3. Upload it
1. Open "Plugin" in the left menu (the URL is `http(s)://(Exment URL)/plugin`).
2. Choose `HelloExment.zip` with [Choose File] and click [Upload].
3. When "Hello Exment" appears in the list below, it is done.

If you get an error, check these.

| Error on the screen | Look at |
| --- | --- |
| A required field is missing | `plugin_name`, `plugin_view_name` and `uuid` in config.json |
| The namespace is wrong | `namespace App\Plugins\HelloExment;` in Plugin.php |
| config.json cannot be read | The JSON syntax (a trailing `,`, for example) |

## 4. Run it
Open `http(s)://(Exment URL)/plugins/hello_exment` in your browser.

- `hello_exment` is `plugin_name` in snake case. You can change it with "URL" on the edit screen of the plugin.
- On a site with "/admin" in the URL, it is `/admin/plugins/hello_exment`.
- To show it in the menu, add an item of the type "Plugin" in [Menu](/menu).
- For users who are not system administrators, give "Access" in [role groups](/plugin#role-permission-management), or set "All user can use" of the plugin to YES.

## 5. Change it
1. Change a file (for example, a sentence in index.blade.php).
2. Set `version` in config.json to `1.0.1`.
3. Zip it again and upload it on the same screen.

When `plugin_name` and `uuid` are the same, the upload **replaces** the plugin instead of adding a new one. The active setting and the plugin's own settings are kept. The fields written in config.json (such as the target tables) take the values of config.json.  
When `plugin_name` is the same and `uuid` is different, you get an error.

For small, repeated changes on a local environment, you can also edit the folder of the uploaded plugin (`storage/app/plugins/HelloExment/`) directly. See [Where the plugin is while you develop it](/develop_environment#where-the-plugin-is-while-you-develop-it).

## Next
- [Develop with AI coding tools](/develop_ai)
- How to build each type: [Plugin creation method](/plugin_quickstart)
