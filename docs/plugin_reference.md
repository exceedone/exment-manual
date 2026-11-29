# Plug-in reference
This page is for people who develop plugins.  
For each type of plugin, it lists the class to inherit and the functions and properties you can use in that class.  
If you are new, read the [Developer guide](/developer) and [Your first plugin](/plugin_first) first.

- For the functions of custom tables, custom columns and custom data, see the [function reference](/func_reference).
- For a detailed description of the plugin (CRUD page), see the [Plugin reference (CRUD page)](/plugin_reference_crud).
- The classes of the admin library are written with the namespace of Exment v7.0.0 or later ("ExmentAdminCore\Admin"). If you are using v6.x or lower, read them as "Encore\Admin". See [Update procedure v7.0.0](/update/v7_0_0) for details.



## config.json fields
The fields of the `config.json` in the plugin zip. Exment reads them when the plugin is uploaded.

| Field | Required | Types | Description |
| ---- | ---- | ---- | ---- |
| plugin_name | Yes | all | The name of the plugin. Letters, digits and `_` (no `-` or spaces). The namespace is `App\Plugins\(this name in Pascal case)` |
| plugin_view_name | Yes | all | The name shown on screens |
| uuid | Yes | all | The ID of the plugin (36 characters). When `plugin_name` and `uuid` are the same, an upload replaces the plugin |
| plugin_type | | all | The type: one of `page`, `dashboard`, `view`, `crud`, `button`, `event`, `validator`, `batch`, `api`, `import`, `export`, `document`, `script`, `style`, `trigger`. Several can be written, separated by commas |
| description, author, version | | all | Description, author and version, shown in the list |
| route | | page, dashboard, api, view | The list of URLs and functions. Write `uri`, `method` (`get`, `post`, `put`, `patch`, `delete`) and `function`. When there is no GET with an empty `uri`, it is added (calling `index` for page and api, `body` for dashboard, `grid` for view) |
| uri | | page, api, crud | The plugin's part of the URL. When it is left out, `plugin_name` in snake case. It can be changed on the screen later |
| target_tables | | button, event, validator, import, export, document, view, trigger | The names of the target tables (comma-separated) |
| event_triggers | | button, event, trigger | When it runs. Button: `grid_menubutton`, `calendar_menubutton`, `form_menubutton_show`, `form_menubutton_create`, `form_menubutton_edit`. Event: `loading`, `loaded`, `saving`, `saved`, `deleted`, `workflow_action_executing`, `workflow_action_executed`, `notify_executing`, `notify_executed` |
| label, icon, button_class | | button, document, export, etc. | The text, icon and class of the button |
| export_description | | export | The description on the export screen |
| batch_hour, batch_cron | | batch | The hour to run every day (0 to 23), or a cron expression |
| command_only | | batch | When `true`, it does not run on a schedule, only from the command |
| cdns | | script, style | URLs of files loaded from a CDN (an array) |
| all_user_enabled | | page, api, button, etc. | When `true`, all users can use it |
| requirement | | all | A check of required libraries. [Details](/plugin_quickstart#check-the-required-libraries-at-installation) |
| templates | | all | When `true`, the templates in the `templates` folder are installed too. [Details](/plugin_quickstart#install-a-template-at-installation) |

- target_tables, event_triggers, label, icon, batch_hour and others are the first values after the upload. They can be changed on the screen.
- When an upload replaces a plugin, the active setting and the plugin's own settings (`setCustomOptionForm`) are kept. The fields written in config.json go back to the values of config.json.
- Every PHP file has the namespace `App\Plugins\(name)` (in a subfolder, the folder name follows). The folders `resources`, `database` and `templates`, and Blade files, are not checked.
- The Blade files in `resources/views` are read with `exment_(plugin_name in snake case)::`, and the language files in `resources/lang` with the same name.
- Laravel migrations in `database/migrations` run when the plugin is uploaded. Usually [custom tables](/table) (in a template) are enough.

## PluginBase / Plugin common class

##### Property
| Name | Type | Description |
| ---- | ---- | ---- |
| plugin | Plugin | Eloquent instance of the plugin |
| pluginOptions | PluginOptionBase | Class instance that stores various properties of plugin (inherits PluginOptionBase) |
| useCustomOption | bool | Whether to use plugin-specific settings. Initial value is false |

Note: In the past, properties were defined directly in the abstract class of each plugin type. With that method, a name can conflict with a property that the user defined.  
Therefore, the properties added in v4.2.2 or later are defined in pluginOptions. You can access them with "$this->pluginOptions->{property name}". The existing properties can still be used as before, to keep compatibility.

### Function list

#### setCustomOptionForm
Defines plugin-specific settings. See [here](/plugin_quickstart?id=make-your-own-settings-on-the-plugin-settings-screen) for details.  

##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| &$form | \ExmentAdminCore\Admin\Form | form instance of the admin library (exment-admin-core; laravel-admin in v6.x or earlier) |

##### Return value
None

##### Example of use
See [here](/plugin_quickstart?id=make-your-own-settings-on-the-plugin-settings-screen).  

---



## PluginApiBase
An abstract class for plugins (APIs). If you are developing an API plugin, please inherit this class.  
See [here](/plugin_quickstart_api) for details.

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Controllers\ApiTrait

##### Property
None

### Function list

#### getRouteUri
Get the endpoint of your own API.

##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| $endpoint | string | The endpoint URL to add. Initial value is null |


##### Return value
| Type | Description |
| ---- | ---- |
| string | Endpoint of your own API |


---




## PluginBatchBase
This is an abstract class of plug-in (batch). When developing a batch plug-in, inherit this class.  
See [here](/plugin_quickstart_batch) for details.

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase

##### Property

##### PluginOptionBatch(Inheriting PluginOptionBase)
| Name | Type | Description |
| ---- | ---- | ---- |
| command_options | array | Command line arguments passed to the batch |


### Function list

#### execute
Runs the batch. Describe the processing you want to execute in this function.

##### argument
None

##### Return value
None

---



## PluginButtonBase
An abstract class of plugins (buttons). If you develop a button plugin, please inherit this class.  
See [here](/plugin_quickstart_button) for details.

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Services\Plugin\PluginButtonTrait
- trait Exceedone\Exment\Services\Plugin\PluginPageTrait


##### Property
| Name | Type | Description |
| ---- | ---- | ---- |
| custom_table | CustomTable | Instance of custom table |
| custom_value | CustomValue | Eloquent instance of custom data for the page when the button is pressed on the details screen |
| selected_custom_values | array | An array of Eloquent instances of the selected custom data when the button is pressed on the list screen |

### Function list

#### execute
Executes the process when the button is pressed. Please describe the process you want to execute in this function.

##### argument
None

##### Return value
None

---

#### render
Draw your own button.  
If you want to make it look special or embed a unique script, please describe it in this function.

##### argument
None

##### Return value
| Type | Description |
| ---- | ---- |
| string,Renderable | The button you drew yourself |


---



## PluginDashboardBase
This is an abstract class of plugin (dashboard). When developing a dashboard plugin, please inherit this class.    
See [here](/plugin_quickstart_dashboard) for details.

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Services\Plugin\PluginPageTrait

##### Property
| Name | Type | Description |
| ---- | ---- | ---- |
| dashboard_box | DashboardBox | Placed dashboard Box instance |


### Function list

#### header
Returns the HTML of the header part of the dashboard BOX.  
If you want to output HTML in the header part, please add the process to return HTML in this function in the inherited plugin file.

##### argument
None

##### Return value
| Type | Description |
| ---- | ---- |
| string | HTML of header part |

---


#### body
Returns the HTML of the body part of the dashboard BOX.  
If you want to output HTML to the body, please add the process to return HTML in this function in the inherited plugin file.

##### argument
None

##### Return value
| Type | Description |
| ---- | ---- |
| string | HTML of the body part |

---


#### footer
Returns the HTML of the footer part of dashboard BOX.  
If you want to output HTML in the footer part, please add the process of returning HTML in this function in the inherited plug-in file.

##### argument
None

##### Return value
| Type | Description |
| ---- | ---- |
| string | HTML of footer part |

---

#### getDashboardUri
Get the endpoint of each dashboard BOX.  
When performing GET, POST, PUT, etc. in the dashboard BOX, use this function to get the URI part.

##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| $endpoint | string | Endpoint URL to add. Initial value is null |

##### Return value
| Type | Description |
| ---- | ---- |
| string | Endpoint to dashboard BOX |


---



## PluginDocumentBase
An abstract class for plugins (documents). When developing a document plugin, inherit this class.  
See [here](/plugin_quickstart_document) for details.

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase

##### Property
| Name | Type | Description |
| ---- | ---- | ---- |
| custom_table | CustomTable | Custom table instance |
| custom_value | CustomValue | Instance of custom data |
| document_value | CustomValue | Instance of output document data (can be referenced only in executed function) |


### Function list

#### (protected)executing
Function called before document output.  
Use this function when you need to process individually, such as when you want to save values to custom data before execution.

##### argument
None

##### Return value
None

---

#### (protected)executed
Function called after document output.  
Use this function if you need to perform individual processing.

##### argument
None

##### Return value
None

---



## PluginEventBase
An abstract class for plugins (events). If you develop an event plugin, please inherit this class.  
See [here](/plugin_quickstart_event) for details.

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Services\Plugin\PluginEventTrait

##### Property
| Name | Type | Description |
| ---- | ---- | ---- |
| custom_table | CustomTable | Custom table instance |
| custom_value | CustomValue | Eloquent instance of custom data (null for events not related to custom data) |
| isCreate | bool | Whether it is newly created data |
| isDelete | bool | Whether it is deleted data |


##### PluginOptionEvent(Inheriting PluginOptionBase)
| Name | Type | Description |
| ---- | ---- | ---- |
| is_modal | bool | Whether the page where the event occurred is a modal form |
| event_type | PluginEventType | Event type<br>(loading: on load, saving: before saving, saved: after saving, workflow_action_executing: just before the workflow runs, workflow_action_executed: just after the workflow runs, notify_executing: just before the notification runs, notify_executed: after the notification runs) |
| page_type | PluginPageType | The type of page where the event occurred<br>(list: list screen, create: create screen, edit: edit screen, show: details screen) |


### Function list

#### execute
Describe the process you want to execute when an event occurs in this function.  

##### argument
None

##### Return value
None

---


## PluginExportBase
An abstract class for plugins (exports). If you develop an export plugin, please inherit this class.  
See [here](/plugin_quickstart_export) for details.

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase

##### Property
| Name | Type | Description |
| ---- | ---- | ---- |
| custom_table | CustomTable | Custom table instance |


### Function list

#### defaultProvider
A function that sets the default export provider.  

##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| default_provider | ProviderBase | Instance of export provider |

##### Return value
| Type | Description |
| ---- | ---- |
| PluginExportBase | Instance of this class |


---


#### viewProvider
A function that sets the view provider.  

##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| view_provider | ProviderBase | Instance of view provider for export |

##### Return value
| Type | Description |
| ---- | ---- |
| PluginExportBase | Instance of this class |


---

#### execute
This function is called as an export process.  
Please implement the export process in this function.

##### argument
None

##### Return value
None

---


#### getFileName
A function that sets the name of the file downloaded as the result of the export process.

##### argument
None

##### Return value
| Type | Description |
| ---- | ---- |
| string | Name of the download file of the export result |


---


## PluginImportBase
It is an abstract class of plug-in (import). When developing an import plugin, inherit this class.  
See [here](/plugin_quickstart_import) for details.

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase

##### Property
| Name | Type | Description |
| ---- | ---- | ---- |
| custom_table | CustomTable | Custom table instance |
| file | File | File imported from screen |


### Function list

#### execute
Function called as import processing.  
Add import processing to this function.

##### argument
None

##### Return value
None

---




## PluginPageBase
An abstract class for plugins (pages). When developing a page plugin, inherit this class.  
See [here](/plugin_quickstart_page) for details.

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Services\Plugin\PluginPageTrait

##### Property
| Name | Type | Description |
| ---- | ---- | ---- |
| showHeader | bool | Whether to display the icon and title in the header part at the top of the page. true: Display / false: Hide. Initial value is true. |

### Function list

#### getRouteUri
Get your own page endpoint.  
When performing GET, POST, PUT, etc. on your own page, use this function to get the URI part.

##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| $endpoint | string | Endpoint URL to add. Initial value is null |

##### Return value
| Type | Description |
| ---- | ---- |
| string | Endpoint of your own page |

---



## PluginPublicBase
An abstract class of plugins (scripts, styles). If you develop script plugins or style plugins, please inherit this class.   
See [Plugin (script)](/plugin_quickstart_script) or [Plugin (style)](/plugin_quickstart_style) for details.

- namespace Exceedone\Exment\Services\Plugin

##### Property
| Name | Type | Description |
| ---- | ---- | ---- |
| plugin | Plugin | Eloquent instance of the plugin |

### Function list

#### css
A function to get the path of CSS files.

##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| skipPath | bool | Set to true if css files are stored directly under the public folder. (Initial value is false) |

##### Return value
| Type | Description |
| ---- | ---- |
| array | Array of CSS file paths |

---


#### js
A function to get the path of js files.

##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| skipPath | bool | Set to true if js files are stored directly under the public folder. (Initial value is false) |

##### Return value
| Type | Description |
| ---- | ---- |
| array | Array of js file paths |

---



## PluginValidatorBase
It is an abstract class of plugin (validation). When developing a validation plugin, inherit this class.  
See [here](/plugin_quickstart_validate) for details.

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase

##### Property
| Name | Type | Description |
| ---- | ---- | ---- |
| custom_table | CustomTable | Custom table instance |
| original_value | CustomValue | Instance of the custom data before the change |
| input_value | array | Associative array storing screen input values (key: column name, value: input value) |
| called_type | ValidateCalledType | Caller type <br> (form: form, import: import, api: API) |
| messages | array | Stores error messages<br>(key: column name, value: error message * array if there are multiple) |


### Function list

#### validate
Perform validation. Describe the processing you want to execute in this function.

##### argument
None

##### Return value
| Type | Description |
| ---- | ---- |
| boolean | Validation result (true: normal, false: error) |

#### validateDestroy
Performs validation before custom data is deleted. Describe the processing you want to execute in this function.

##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| $custom_value | CustomValue | Instance of custom data  |

##### Return value
| Type | Description |
| ---- | ---- |
| array | Validation result and message (true: normal, false: error) |

~~~ php
        [
            'status'  => false,
            'message' =>  'Data with high importance cannot be deleted.',
        ]
~~~

---  



## PluginViewBase
An abstract class for plugins (views). If you develop a view plugin, please inherit this class.  
See [here](/plugin_quickstart_view) for details.

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Services\Plugin\PluginPageTrait

##### Property
| Name | Type | Description |
| ---- | ---- | ---- |
| custom_table | CustomTable | Custom table instance |
| custom_view | CustomView | Custom view instance |
| useBox | bool | Whether to display a button in the list |
| useBoxButtons | array | Which buttons to display<br>(newButton: New, menuButton: Menu, viewButton: View) |


### Function list

#### grid
This function is called as a list display process.

##### argument
None

##### Return value
| Type | Description |
| ---- | ---- |
| string,Renderable | What to display on the grid |


---

#### setViewOptionForm
Defines view-specific settings. See [here](/plugin_quickstart?id=make-your-own-settings-on-the-plugin-settings-screen) for details.  

##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| &$form | \ExmentAdminCore\Admin\Form | form instance of the admin library (exment-admin-core; laravel-admin in v6.x or earlier) |

##### Return value
None

---






## PluginCrudBase
An abstract class for plugins (CRUD pages). When developing a CRUD page plugin, inherit this class.  
See [here](/plugin_quickstart_crud) for details.

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Services\Plugin\PluginPageTrait

##### Property
| Name | Type | Description |
| ---- | ---- | ---- |
| title | string | Title displayed on each page of the plugin |
| description  | string | Description displayed on each page of the plugin |
| icon | string | Icon displayed on each page of the plugin |


### Function list (must be implemented by the developer)

#### getFieldDefinitions
A function that returns the column definitions as an associative array. Describe the definitions of the items displayed on each page.

##### argument
None

##### Return value
| Type | Description |
| ---- | ---- |
| array | Returns the definitions of the items on each page as an associative array |

##### Return value - definition of the associative array
| Type | Description |
| ---- | ---- |
| key | Item name, used when retrieving data and as the name of each HTML element. Enter alphanumeric characters |
| label | Text used as the item name on the list screen and other screens |
| grid | Set for items displayed on the list screen. Enter an integer for the display order |
| show | Set for items displayed on the details screen. Enter an integer for the display order |
| create | Set for items displayed on the create screen. Enter an integer for the display order |
| edit | Set for items displayed on the edit screen. Enter an integer for the display order |


##### Example

``` php
/**
     * Get fields definitions
     *
     * @return array|Collection
     */
    public function getFieldDefinitions()
    {
        return [
            ['key' => 'ID', 'label' => 'ID', 'primary' => true, 'grid' => 1, 'show' => 1, 'edit' => 1],
            ['key' => 'Name', 'label' => 'City name', 'grid' => 2,'show' => 2, 'create' => 1, 'edit' => 2],
            ['key' => 'CountryCode', 'label' => 'Country code', 'grid' => 3, 'show' => 3, 'create' => 2,'edit' => 3],
            ['key' => 'Population', 'label' => 'Population', 'show' => 5, 'create' => 4,'edit' => 5],
        ];
    }
```

#### getPaginate
A function that retrieves the data list in paginated form.  
Return the retrieved data as a LengthAwarePaginator.  
Each element of the list should be an associative array, and the keys of that associative array should be the same as the keys set in getFieldDefinitions.  
Note: When a search is performed on the screen, values are set in the argument $options.

##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| $options | array | Option values passed when the list screen is called |

##### Return value
| Type | Description |
| ---- | ---- |
| LengthAwarePaginator | List of the retrieved data |

##### Example
See the [Plugin reference (CRUD page)](/plugin_reference_crud).
