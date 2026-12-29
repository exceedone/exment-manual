# Plugin reference (CRUD page)
This page is for people who develop plugins (CRUD pages).  
It lists the functions and properties you can use in the class of a CRUD page.

**What the marks on the functions mean**

| Mark | Meaning |
| ---- | ---- |
| ★ | Almost always needs to be defined |
| ☆ | Needs to be defined depending on the case |

- This page is only for CRUD pages. For the other plugin types, see the [Plugin reference](/plugin_reference).
- For the functions of custom tables, custom columns and custom data, see the [function reference](/func_reference).
- This page mainly lists the items that plugin developers define. Items that are used by the system and that developers should not change are omitted.
- The classes of the admin library are written with the namespace of Exment v7.0.0 or later ("ExmentAdminCore\Admin"). If you are using v6.x or lower, read them as "Encore\Admin". See [Update procedure v7.0.0](/update/v7_0_0) for details.

The examples on this page use the following classes. Write the ones you use below the namespace in `Plugin.php`. `getSiteUrl()`, `getSiteDefinitions()` and `getOauthAccessToken()` in the examples are functions you write yourself in the plugin.

``` php
use ExmentAdminCore\Admin\Widgets\Box;
use ExmentAdminCore\Admin\Widgets\Form;
use ExmentAdminCore\Admin\Widgets\Form as WidgetForm;
use Exceedone\Exment\Validator\ExmentCustomValidator;
use GuzzleHttp\Client;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;
use Illuminate\Support\MessageBag;
```

## PluginCrudBase
An abstract class for plugins (CRUD pages). When developing a CRUD page plugin, inherit this class.  

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Services\Plugin\PluginPageTrait

##### Property

| Name | Type | Description |
| ---- | ---- | ---- |
| title | string | Title displayed on each page |
| description | string | Description displayed on each page |
| icon | string | Icon displayed on each page. When `icon` is written in config.json, that one is used |
| gridClass, showClass, createClass, editClass, deleteClass | string | The names of the classes that make the list, details, create, edit and delete pages. To change a page a lot, set a class that inherits `PluginCrud\CrudGrid` or another of them |


### Function list

#### ★getFieldDefinitions
A function that returns the column definitions as an associative array.  
- Be sure to add exactly one key with "primary" => true. (Composite keys are not currently supported.)  
- "key" is the item name, used when retrieving data and as the name of each HTML element. Enter alphanumeric characters.  
- "label" is used as the item name on the list screen and other screens.  
- Set "grid" for items displayed on the list screen. Enter an integer for the display order.
- Set "show" for items displayed on the details screen. Enter an integer for the display order.
- Set "create" for items displayed on the create screen. Enter an integer for the display order.
- Set "edit" for items displayed on the edit screen. Enter an integer for the display order.


##### argument
None


##### Return value
| Type | Description |
| ---- | ---- |
| array | Array of column definitions |


##### Example
``` php
/**
     * (2) Get field definitions
     * Get fields definitions
     *
     * @return array|Collection
     */
    public function getFieldDefinitions()
    {
        return [
            ['key' => 'id', 'label' => 'ID', 'primary' => true, 'grid' => 1, 'show' => 1],
            ['key' => 'title', 'label' => 'Title', 'grid' => 2, 'show' => 2, 'create' => 1, 'edit' => 1],
            ['key' => 'date', 'label' => 'Created at', 'grid' => 3, 'show' => 3, 'create' => 2, 'edit' => 2],
            ['key' => 'content', 'label' => 'Content', 'show' => 4, 'create' => 3, 'edit' => 3],
        ];
    }
```

---




#### getAuthType
Returns the authentication type string for the CRUD page.  
Note: Separately from the Exment login, you can set up authentication for accessing this CRUD page. Set the authentication type according to the type of service you want to access.


##### Authentication type
| Return string | Type | Description |
| ---- | ---- | ---- |
| (null) | No authentication | No CRUD page-specific authentication is performed. This is the default. |
| key | Access key | Set the access key on the plugin settings page. If the access key has not been entered, an error is displayed. |
| id_password | ID and password | Set the ID and password on the plugin settings page. If the ID and password have not been entered, an error is displayed. |
| oauth | OAuth | Configure OAuth on the login settings screen. When a user accesses the CRUD page, OAuth login is performed. The CRUD page can be accessed only if the OAuth login succeeds. The access token can also be used. |



##### argument
None

##### Return value
| Type | Description |
| ---- | ---- |
| ?string | String representing the authentication type |


##### Example
``` php
    /**
     * Get auth type.
     * Please set null or "key" or "id_password" or "oauth".
     *
     * @return string|null
     */
    public function getAuthType() : ?string
    {
        return 'oauth';
    }
```

---




#### enablePaginate
Specifies whether to display the data list in paginated form.  
If the target service supports pagination (total number of records, retrieving data by specifying a page number, retrieving data page by page), return true. If it is not supported, return false.

##### argument
None


##### Return value
| Type | Description |
| ---- | ---- |
| boolean | Whether pagination is supported. Default: true |


##### Example
``` php
     /**
     * Whether use paginate
     * Default: true
     *
     * @return bool
     */
    public function enablePaginate() : bool
    {
        return true;
    }
```

---



#### ★getPaginate
A function that retrieves the data list in paginated form.  
Return the retrieved data as \Illuminate\Pagination\LengthAwarePaginator.  
Each element of the list should be an associative array, and the keys of that associative array should be the same as the keys set in getFieldDefinitions.  
Note: Implement this function when the function enablePaginate returns true.


##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| $options | array | Options used to display the list screen |
| $options['per_page'] | int | Number of items displayed per page. Not set when it is not chosen on the screen |
| $options['page'] | int | Page number. Default is 1 |
| $options['query'] | string | Search string when a search is performed |


##### Return value
| Type | Description |
| ---- | ---- |
| LengthAwarePaginator | Search result model |


##### Example
``` php
    /**
     * (3) Get data list (paginate)
     * Get data paginate
     *
     * @return LengthAwarePaginator
     */
    public function getPaginate(array $options = []) : ?LengthAwarePaginator
    {
        $client = new Client([
            'base_uri' => $this->getSiteUrl(),
        ]);

        $query = [
            'per_page' => $options['per_page'] ?? 20,
            'page' => $options['page'] ?? 1
        ];

        if(array_has($options, 'query')){
            $query['search'] = array_get($options, 'query');
        }

        $response = $client->get('wp-json/wp/v2/posts', ['query' => $query]);

        $json = json_decode((string)$response->getBody());

        $result = collect($json)->map(function($j){
            $j = json_decode(json_encode($j), true);
            return (object)[
                'id' => array_get($j, 'id'),
                'title' => array_get($j, 'title.rendered'),
                'content' => array_get($j, 'content.rendered'),
                'date' => array_get($j, 'date'),
            ];
        });
        
        return new LengthAwarePaginator(
            $result, 
            array_get($response->getHeaders(), 'X-WP-Total')[0], 
            $query['per_page'],
            $query['page'],
            [
                'path' => $this->getFullUrl(),
            ]
        );
    }
```



---

#### ☆getList
A function that retrieves the data list.  
Return the retrieved data as a Collection.  
Each element of the list should be an associative array, and the keys of that associative array should be the same as the keys set in getFieldDefinitions.  
Note: Implement this function when the function enablePaginate returns false.


##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| $options | array | Options used to display the list screen |
| $options['query'] | string | Search string when a search is performed |


##### Return value
| Type | Description |
| ---- | ---- |
| \Illuminate\Support\Collection | List of results |


##### Example
``` php
    /**
     * (3) Get data list
     * Get data list
     *
     * @return Collection
     */
    public function getList(array $options = []) : Collection
    {
        $client = new Client([
            'base_uri' => $this->getSiteUrl(),
        ]);

        $query = [];
        if(array_has($options, 'query')){
            $query['search'] = array_get($options, 'query');
        }

        $token = $this->getOauthAccessToken();
        $response = $client->get('v1.0/me/todo/lists', [
            'query' => $query, 
            'headers' => [
                'Authorization' => "Bearer $token",
                'Accept'        => 'application/json',
            ]
        ]);

        $json = json_decode((string)$response->getBody());

        $result = collect($json->value)->map(function($j){
            $j = json_decode(json_encode($j), true);
            return (object)[
                'id' => array_get($j, 'id'),
                'displayName' => array_get($j, 'displayName'),
            ];
        });

        return $result;
    }
```


---


#### getChunkCount
When all data is exported, returns the number of items retrieved by each call of getPaginate (it is passed as `$options['per_page']`).  

##### argument
None


##### Return value
| Type | Description |
| ---- | ---- |
| int | Number of items retrieved at a time. Default: 1000 |


##### Example
``` php
    /**
     * Get max chunk count.
     *
     * @return int
     */
    public function getChunkCount() : int
    {
        return 1000;
    }
```



---

#### ★getData
Retrieves and returns a single record with the specified ID.  
Each element of the data should be an associative array, and the keys of that associative array should be the same as the keys set in getFieldDefinitions.  

##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| $id | string | Key value of the data |
| $options | array | Currently unused. Reserved argument. |


##### Return value
| Type | Description |
| ---- | ---- |
| array or Collection | Retrieved data |


##### Example
``` php
    /**
     * (3) Get data details (single record)
     * read single data
     *
     * @return array|Collection
     */
    public function getData($id, array $options = [])
    {
        $client = new Client([
            'base_uri' => $this->getSiteUrl(),
        ]);
        $response = $client->request('GET', "wp-json/wp/v2/posts/{$id}");
        $json = json_decode((string)$response->getBody());
        
        $j = json_decode(json_encode($json), true);
        return (object)[
            'id' => array_get($j, 'id'),
            'title' => array_get($j, 'title.rendered'),
            'content' => array_get($j, 'content.rendered'),
            'date' => array_get($j, 'date'),
        ];
    }
```



---

#### ★postCreate
Creates new data.  
Return the key value of the created data as the return value. After saving, the details page of that data opens.  

##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| $posts | array | Data entered by the user. Associative array. Only the items with "create" in getFieldDefinitions are included (not the "primary" item). Define in getFieldDefinitions the items you add in setForm too. |
| $options | array | Currently unused. Reserved argument. |


##### Return value
| Type | Description |
| ---- | ---- |
| string | Return the key value of the created data |


##### Example
``` php
    /**
     * post create value
     *
     * @return mixed
     */
    public function postCreate(array $posts, array $options = [])
    {
        $client = new Client([
            'base_uri' => $this->getSiteUrl(),
        ]);

        // create Authorization header 
        $id_password = $this->getAuthIdPassword();
        $Authorization = "Basic " . base64_encode("{$id_password['id']}:{$id_password['password']}");

        $response = $client->request('POST', "wp-json/wp/v2/posts", [
            'headers' => [
                'Authorization' => $Authorization,
                //'Content-Type' => 'application/json',
            ],
            'form_params' => [
                'title' => array_get($posts, 'title'),
                'content' => array_get($posts, 'content'),
                'status' => 'publish',
            ],
        ]);
        $json = json_decode((string)$response->getBody());
        $j = json_decode(json_encode($json), true);
        return array_get($j, 'id');
    }

```



---

#### ★putEdit
Edits data.  
Return the key value of the edited data as the return value. After saving, the details page of that data opens.  

##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| $id | string | Key value of the data to edit |
| $posts | array | Data entered by the user. Associative array. Only the items with "edit" in getFieldDefinitions are included (not the "primary" item). |
| $options | array | Currently unused. Reserved argument. |


##### Return value
| Type | Description |
| ---- | ---- |
| string | Return the key value of the updated data |


##### Example
``` php
    /**
     * edit posted value
     *
     * @return mixed
     */
    public function putEdit($id, array $posts, array $options = [])
    {
        $client = new Client([
            'base_uri' => $this->getSiteUrl(),
        ]);

        // create Authorization header 
        $id_password = $this->getAuthIdPassword();
        $Authorization = "Basic " . base64_encode("{$id_password['id']}:{$id_password['password']}");

        $response = $client->request('POST', "wp-json/wp/v2/posts/{$id}", [
            'headers' => [
                'Authorization' => $Authorization,
                //'Content-Type' => 'application/json',
            ],
            'form_params' => [
                'title' => array_get($posts, 'title'),
                'content' => array_get($posts, 'content'),
                'status' => 'publish',
            ],
        ]);
        $json = json_decode((string)$response->getBody());
        $j = json_decode(json_encode($json), true);
        return array_get($j, 'id');
    }

```



---

#### ★delete
Deletes data.  
This function is called for each item from the function deletes (also when data is deleted together on the list page). The return value is not used.  

##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| $id | string | Key value of the data to delete |
| $options | array | Currently unused. Reserved argument. |


##### Return value
None


##### Example
``` php
    /**
     * delete value
     *
     * @param $id string
     * @return mixed
     */
    public function delete($id, array $options = [])
    {
        $client = new Client([
            'base_uri' => $this->getSiteUrl(),
        ]);

        // create Authorization header 
        $id_password = $this->getAuthIdPassword();
        $Authorization = "Basic " . base64_encode("{$id_password['id']}:{$id_password['password']}");

        $response = $client->request('DELETE', "wp-json/wp/v2/posts/{$id}", [
            'headers' => [
                'Authorization' => $Authorization,
                //'Content-Type' => 'application/json',
            ],
        ]);
    }
```



---

#### enableCreate
Determines whether new data can be created, and returns a boolean.  
Return false if the linked service does not support creation, or if you do not want users to create data.  
Note: This only hides the buttons and links. Opening the URL directly is not stopped, so check in postCreate, putEdit and delete too when needed.  

##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| $options | array | Currently unused. Reserved argument. |


##### Return value
| Type | Description |
| ---- | ---- |
| boolean | Return true if creation is possible. Default: true |

---


#### enableEditAll
Determines whether data can be edited, and returns a boolean.  
Return false if the linked service does not support editing, or if you do not want users to edit data.  
Note: This only hides the buttons and links. Opening the URL directly is not stopped, so check in postCreate, putEdit and delete too when needed.  

##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| $options | array | Currently unused. Reserved argument. |


##### Return value
| Type | Description |
| ---- | ---- |
| boolean | Return true if editing is possible. Default: true |

---


#### enableEdit
Determines whether the specified data can be edited, and returns a boolean.  
Return false if the linked service does not support editing, or if you do not want users to edit data.  
Note: This only hides the buttons and links. Opening the URL directly is not stopped, so check in postCreate, putEdit and delete too when needed.  

##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| $value | mixed | On the list page, the data of the row. On the details page and the edit page, the key value. |
| $options | array | Currently unused. Reserved argument. |


##### Return value
| Type | Description |
| ---- | ---- |
| boolean | Return true if editing is possible. Default: true |

---



#### enableDeleteAll
Determines whether data can be deleted, and returns a boolean.  
Return false if the linked service does not support deletion, or if you do not want users to delete data.  
Note: This only hides the buttons and links. Opening the URL directly is not stopped, so check in postCreate, putEdit and delete too when needed.  

##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| $options | array | Currently unused. Reserved argument. |


##### Return value
| Type | Description |
| ---- | ---- |
| boolean | Return true if deletion is possible. Default: true |

---

#### enableDelete
Determines whether the specified data can be deleted, and returns a boolean.  
Return false if the linked service does not support deletion, or if you do not want users to delete data.  
Note: This only hides the buttons and links. Opening the URL directly is not stopped, so check in postCreate, putEdit and delete too when needed.  

##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| $value | mixed | On the list page, the data of the row. On the details page and the edit page, the key value. |
| $options | array | Currently unused. Reserved argument. |


##### Return value
| Type | Description |
| ---- | ---- |
| boolean | Return true if deletion is possible. Default: true |

---



#### enableExport
Determines whether data export can be performed, and returns a boolean.  
Depending on the case, data export retrieves all data from the service. Therefore, be careful when a large amount of data may be retrieved.

##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| $options | array | Currently unused. Reserved argument. |


##### Return value
| Type | Description |
| ---- | ---- |
| boolean | Return true if data export is possible. Default: false |

---



#### enableFreewordSearch
Determines whether data search can be performed, and returns a boolean.  

##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| $options | array | Currently unused. Reserved argument. |


##### Return value
| Type | Description |
| ---- | ---- |
| boolean | Return true if data search is possible. Default: false |

---



#### callbackGridTool
Define this function when you want to display your own buttons at the top right of the GRID (data list) page, for example.

##### argument

| Name | Type | Description |
| ---- | ---- | ---- |
| $tools | \ExmentAdminCore\Admin\Widgets\Grid\Tools | Tools |


##### Return value
None


##### Example
``` php
    /**
     * Callback tools. If add event, definition.
     * In this example: displays a WordPress list button and switches the WordPress site from which data is retrieved
     *
     * @param $tools
     * @return void
     */
    public function callbackGridTool($tools)
    {
        $menulist = [];

        foreach ($this->getSiteDefinitions() as $site) {
            $menulist[] = [
                'href' => admin_urls('plugins', $this->plugin->getOption('uri'), array_get($site, 'endpoint')),
                'label' => array_get($site, 'label'),
                'icon' => 'fa-wordpress',
            ];
        }
        $tools->prepend(view('exment::tools.menu-button', [
            'button_label' => 'Change site',
            'menulist' => $menulist,
        ])->render(), 'right');
    }

```

![callbackGridTool](img/plugin/plugin_crud2.png)  

---


#### callbackShowTool
Define this function when you want to display your own buttons at the top right of the SHOW (data details) page, for example.

##### argument

| Name | Type | Description |
| ---- | ---- | ---- |
| $id | string | Key value |
| $box | \ExmentAdminCore\Admin\Widgets\Box | Box |


##### Return value
None


##### Example
``` php
    /**
     * Callback show page tools. If add event, definition.
     *
     * @param Box $box
     * @return void
     */
    public function callbackShowTool($id, Box $box)
    {
        $box->tools(view('exment::tools.button', [
            'href' => $this->getSiteUrl() . "?p={$id}",
            'label' => 'Show this post',
            'icon' => 'fa-wordpress',
            'btn_class' => 'btn-primary',
            'target' => '_blank',
        ])->render());
    }
```

![callbackShowTool](img/plugin/plugin_crud3.png)  

---


#### callbackFormTool
Define this function when you want to display your own buttons at the top right of the CREATE (data creation) page or the EDIT (data edit) page, for example.

##### argument

| Name | Type | Description |
| ---- | ---- | ---- |
| $id | string | Key value |
| $box | \ExmentAdminCore\Admin\Widgets\Box | Box |


##### Return value
None


##### Example
``` php
    /**
     * Callback create or edit page tools. If add event, definition.
     *
     * @param Box $box
     * @return void
     */
    public function callbackFormTool($id, Box $box)
    {
        $box->tools(view('exment::tools.button', [
            'href' => $this->getSiteUrl() . "?p={$id}",
            'label' => 'Show this post',
            'icon' => 'fa-wordpress',
            'btn_class' => 'btn-primary',
            'target' => '_blank',
        ])->render());
    }
```

![callbackFormTool](img/plugin/plugin_crud3.png)  

---




#### setForm
Define this function when you want to create your own data input form on the CREATE (data creation) page or the EDIT (data edit) page.  
Note: The notation basically follows the way fields are added in [forms](https://github.com/exceedone/exment-admin-core/blob/master/docs/en/model-form-fields.md) of the admin library "exment-admin-core" (the same as the original [laravel-admin forms](https://github.com/z-song/laravel-admin/blob/master/docs/en/model-form-fields.md)). For the input methods, please refer to that page.  
Note: If this function is not defined (or returns null), the columns that have "create" (on the CREATE page) or "edit" (on the EDIT page) defined in the function getFieldDefinitions are displayed as single-line text fields.


##### argument
| Name | Type | Description |
| ---- | ---- | ---- |
| $form | \ExmentAdminCore\Admin\Widgets\Form | Input form |
| $isCreate | bool | true when creating new data |
| $options | array | Currently unused. Reserved argument. |


##### Return value
| Type | Description |
| ---- | ---- |
| ?\ExmentAdminCore\Admin\Widgets\Form | The created form. If null is returned, the input form is created from the definitions of the function getFieldDefinitions. |


##### Example
``` php
    /**
     * set form info
     *
     * @return Form|null
     */
    public function setForm(Form $form, bool $isCreate, array $options = []) : ?Form
    {
        if(!$isCreate){
            $form->display('ID');    
        }
        $form->text('Name');

        // Get country list
        $countries = \DB::connection('world')->table('country') ->pluck('Name', 'Code');
        $form->select('CountryCode')->options($countries);
        
        $form->number('Population');

        return $form;
    }
```

---



#### validate
A function for defining validation before data is saved on the CREATE (data creation) page or the EDIT (data edit) page.  
When it is not defined, the rules (`rules`) set on the form items in setForm are checked. When there are errors, the input page is shown again.

##### argument

| Name | Type | Description |
| ---- | ---- | ---- |
| $form | \ExmentAdminCore\Admin\Widgets\Form | Input form |
| $values | array | Values entered by the user |
| $isCreate | bool | true when creating new data |
| $id | string | Key value. null when creating |


##### Return value
| Type | Description |
| ---- | ---- |
| One of the following<br/>array<br/>\Illuminate\Support\MessageBag<br/>\Exceedone\Exment\Validator\ExmentCustomValidator | Validation result. It is an error when an array has one or more items, when any() of a MessageBag is true, or when fails() of an ExmentCustomValidator is true |


##### Example
``` php
    // Example 1. How to add validation to the form in the setForm function.
    // For convenience, this example is shown under the validate function, but in this case, do not define the validate function.
    /**
     * set form info
     *
     * @return Form|null
     */
    public function setForm(Form $form, bool $isCreate, array $options = []) : ?Form
    {
        if(!$isCreate){
            $form->display('ID');    
        }
        $form->text('Name')
            ->rules(['max:10']); // Added

        // Get country list
        $countries = \DB::connection('world')->table('country')->pluck('Name', 'Code');
        $form->select('CountryCode')->options($countries);
        
        $form->number('Population')
            ->rules([new \Exceedone\Exment\Validator\NumberMinRule(10)]);  // Added

        return $form;
    }


    // Example 2. How to use Laravel validation.
    /**
     * Validate form
     *
     * @param WidgetForm $form
     * @return array|MessageBag|ExmentCustomValidator
     */
    public function validate(WidgetForm $form, array $values, bool $isCreate, $id)
    {
        $validator = \Validator::make($values, 
        // Define the rules for each field
        [
            'Name' => 'max:10',
            'Population' => new \Exceedone\Exment\Validator\NumberMinRule(10),
        ], 
        // (Optional) To change the message for each rule
        [
            'max' => 'The length of :attribute must be 10 characters or less.',
            'min' => 'Please enter a value of 10 or more for :attribute.',
        ], 
        // (Optional) To change the name of each field
        [
            'Name' => 'Name',
            'Population' => 'Population (estimated)',
        ]);
        return $validator;
    }
    

    // Example 3. How to validate individually.
    // If there are errors, return an array whose keys are the field names and whose values are the error messages.
    /**
     * Validate form
     *
     * @param WidgetForm $form
     * @return array|MessageBag|ExmentCustomValidator
     */
    public function validate(WidgetForm $form, array $values, bool $isCreate, $id)
    {
        $errors = [];

        // Check whether the length is 10 characters or less
        $Name = array_get($values, 'Name');
        if(!is_nullorempty($Name) && mb_strlen($Name) > 10){
            $errors['Name'] = 'The length of Name must be 10 characters or less.';
        }
        
        // Check whether the value is 10 or more
        $Population = array_get($values, 'Population');
        if(!is_nullorempty($Population) && intval($Population) < 10){
            $errors['Population'] = 'Please enter a value of 10 or more for Population (estimated).';
        }
        
        return $errors;
    }
```

---

## Other functions
Functions to define when needed, and functions you can use in the plugin.

##### Functions to define to change the behavior

| Function | Description |
| ---- | ---- |
| enableShow($value): bool | Whether to show the link to the details page. Default: true. $value is the same as in enableEdit |
| enableAccessCrud(array $options = []): bool | Whether the whole CRUD page can be used. When false, every page shows an error (the text of getCannotAccessTitle and getCannotAccessMessage). Default: true |
| getCannotAccessTitle(array $options = []): ?string<br>getCannotAccessMessage(array $options = []): ?string | The title and text shown when enableAccessCrud is false |
| enableOAuthLogoutButton(array $options = []): bool | Whether to show the logout button when the authentication type is oauth. Default: true |
| getAllEndpoints(): ?Collection | When one plugin uses several endpoints (`plugins/(uri)/(endpoint)`), returns the list of them. Default: null (no endpoints) |
| deletes(array $ids, array $options = []) | Called when data is deleted together. By default, it calls delete for each item |
| callbackGrid(Grid $grid) | Called after the grid of the list is made |
| callbackGridAction($actions) | Called when the actions of each row of the list (show, edit, delete) are made |
| callbackShow($id, WidgetForm $form, Box $box) | Called after the details page is made |
| callbackCreate(WidgetForm $form, Box $box)<br>callbackEdit($id, WidgetForm $form, Box $box) | Called after the create page or the edit page is made |
| setGridColumnDifinition(Grid $grid, string $key, string $label) | Adds a column of the list. By default `$grid->column($key, $label)` |
| setShowColumnDifinition(WidgetForm $form, string $key, string $label) | Adds an item of the details page. By default `$form->display($key, $label)` |
| setCreateColumnDifinition(WidgetForm $form, string $key, string $label)<br>setEditColumnDifinition(WidgetForm $form, string $key, string $label) | When setForm is not defined, adds an item of the create page or the edit page. By default `$form->text($key, $label)` |
| setFormPrimaryDifinition(WidgetForm $form, string $key, string $label) | Adds the "primary" item of the create page or the edit page. By default `$form->display($key, $label)` |

##### Functions to use in the plugin

| Function | Description |
| ---- | ---- |
| getAuthKey(): ?string | When the authentication type is key, returns the access key entered on the plugin settings page |
| getAuthIdPassword(): array | When the authentication type is id_password, returns the ID and password entered on the plugin settings page as `['id' => ..., 'password' => ...]` |
| getOauthAccessToken(): ?string | When the authentication type is oauth, returns the access token of the logged-in user |
| getFullUrl(...$endpoint): string | Returns the URL of this CRUD page (with the current endpoint) joined with the arguments |
| getRootFullUrl(...$endpoint): string | Returns the URL of the plugin, without the endpoint, joined with the arguments |
| getEndpoint() | Returns the current endpoint |
| getPrimaryKey(): string | Returns the key of the item with "primary" in getFieldDefinitions |

---
