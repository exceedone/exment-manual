# Plugin (page)
You can create a new screen in Exment.  
Use this when you want a page that is completely different from the standard functions.  
This page explains how to make a plugin (page), with a page that searches YouTube as the example.

## Introduction
Exment plugin pages are developed using the PHP framework [Laravel](https://laravel.com/docs/12.x) and the admin library [exment-admin-core](https://github.com/exceedone/exment-admin-core) (based on laravel-admin / open-admin; laravel-admin in v6.x or earlier).  
When developing a page, it is recommended that people with knowledge of Laravel develop it.

※The classes of the admin library are described with the namespace of Exment v7.0.0 or later ("ExmentAdminCore\Admin").  
If you are using v6.x or lower, please read them as "Encore\Admin". For details, please check [here](/update/v7_0_0).

## How to make

### sample
Here, the following page is created as a sample.  
- Display a search bar to search data on YouTube.
- Perform YouTube search with the entered search value. Display the top 20 items.
- Register the video ID and title, description, link, number of plays, number of high ratings, and number of low ratings of the video for which the "Register" button was clicked in the table "YouTube".

![script](img/plugin/plugin_page2.png)  

※ You need a YouTube access key to execute. Please refer to [here](https://qiita.com/shinkai_/items/10a400c25de270cb02e4) to get the key.  
  
※ Please import [this](https://exment.net/downloads/sample/template/YouTube.zip) template in advance.  

- Sample plug-in [here](https://github.com/exment-git/plugin-sample/tree/main/page/YouTubeSearch).


### Create config.json
- Create the following config.json file.  

~~~ json

{
    "plugin_name": "YouTubeSearch",
    "plugin_view_name" : "YouTube Search",
    "description": "Search YouTube and save data such as number of views.",
    "uuid":  "c6d8daa0-c255-11e9-bb97-0800200c9a66",
    "author":  "(Your Name)",
    "version": "1.0.0",
    "plugin_type": "page",
    "route": [
        {
            "uri": "",
            "method": [
                "get"
            ],
            "function": "index"
        },
        {
            "uri": "list",
            "method": [
                "get"
            ],
            "function": "list"
        },
        {
            "uri": "save",
            "method": [
                "post"
            ],
            "function": "save"
        }
    ]
}

~~~

- plugin_name should be written in alphanumeric characters.
- uuid is a character string of 32 characters + hyphen, totaling 36 characters. Used to make the plugin unique.  
Please create from the following URL etc.  
https://www.famkruithof.net/uuid/uuidgen
- For plugin_type, enter page.  
- route defines a list of URL endpoints to be executed, their HTTP methods, and methods in the controller.  
    - uri: uri for page display. The actual URL is "http(s)://(Exment URL)/plugins/(URL set on the plugin management screen)/(specified uri)".  
    - method: HTTP method. Please fill in with get, post, put, patch, delete.
    - function: Method in the Controller to execute
    - Example: If the URL set on the plugin management screen is "youtube_search", the uri specified in config.json is "list", and the specified method is "get", "http(s)://(Exment URL)/plugins/youtube_search/list (method: GET)".
- The GET route whose uri is empty ("") is called when the plugin page is opened from the menu. If you do not write it, Exment adds it and calls the function "index".

> Note: the URL is for the default without "/admin" (a site newly installed with v7.2.1 or later). If `ADMIN_ROUTE_PREFIX` in `.env` has a value (an older site has "admin"), add it after the URL of the site (e.g. `http(s)://(Exment URL)/admin/plugins/youtube_search/list`). For details, see [Change / delete "admin" included in URL](/additional_prefix).

### Plugin file creation

#### Create main logic
Create the following PHP file. File name should be "Plugin.php".

~~~ php
<?php

// (1)
namespace App\Plugins\YouTubeSearch;

use ExmentAdminCore\Admin\Widgets\Box;
use Exceedone\Exment\Model\CustomTable;
use Exceedone\Exment\Enums\Permission;
use Exceedone\Exment\Services\Plugin\PluginPageBase;
use GuzzleHttp\Client;

class Plugin extends PluginPageBase
{
    // (3)
    protected $useCustomOption = true;

    /**
     * (2) Index
     *
     * @return void
     */
    public function index()
    {
        return $this->getIndexBox();
    }

    /**
     * (2) Displaying a list of youTube results
     *
     * @return void
     */
    public function list()
    {
        $html = $this->getIndexBox()->render();

        // string search
        $client = new Client([
            'base_uri' => 'https://www.googleapis.com/youtube/v3/',
        ]);

        $method = 'GET';
        $uri = "search?part=id&type=video&maxResults=20&key=" . $this->plugin->getCustomOption('access_key') 
            . "&q=" . urlencode(request()->get('youtube_search_query')); //Search
        $options = [];
        $response = $client->request($method, $uri, $options);

        $list = json_decode($response->getBody()->getContents(), true);
        $ids = collect(array_get($list, 'items', []))->map(function($l){
            return array_get($l, 'id.videoId');
        })->toArray();


        // search for details by id
        $client = new Client([
            'base_uri' => 'https://www.googleapis.com/youtube/v3/',
        ]);

        $method = 'GET';
        $uri = "videos?part=id,snippet,statistics&key=" . $this->plugin->getCustomOption('access_key') 
            . "&id=" . implode(',', $ids); //Search
        $options = [];
        $response = $client->request($method, $uri, $options);

        $list = json_decode($response->getBody()->getContents(), true);
        
        $html .= new Box("Youtube search results", view('exment_you_tube_search::list', [
            'items' => array_get($list, 'items', []),
            // (5)
            'item_action' => $this->plugin->getRouteUri('save'),
        ])->render());

        return $html;
    }

    /**
     * (2) Data storage
     *
     * @return void
     */
    public function save(){
        // Before saving, check that the user may edit
        $custom_table = CustomTable::getEloquent('youtube');
        if (!isset($custom_table) || !$custom_table->hasPermission(Permission::AVAILABLE_EDIT_CUSTOM_VALUE)) {
            abort(403);
        }

        $request = request();
        $model = $custom_table->getValueModel();
        $model->setValue('youtubeId', $request->get('youtubeId'));
        $model->setValue('description', $request->get('description'));
        $model->setValue('viewCount', $request->get('viewCount'));
        $model->setValue('likeCount', $request->get('likeCount'));
        $model->setValue('dislikeCount', $request->get('dislikeCount'));
        $model->setValue('url', $request->get('url'));
        $model->setValue('title', $request->get('title'));
        $model->setValue('publishedAt', $request->get('publishedAt'));
        $model->save();

        admin_toastr(trans('admin.save_succeeded'));
        return redirect()->back()->withInput();
    }

    /**
     * Get search box
     *
     * @return void
     */
    protected function getIndexBox(){
        // (3) Check YouTube access key
        $hasKey = !is_null($this->plugin->getCustomOption('access_key'));

        // (4)
        return new Box("Youtube search", view('exment_you_tube_search::index', [
            'action' => $this->plugin->getRouteUri('list'),
            'youtube_search_query' => request()->get('youtube_search_query'),
            'hasKey' => $hasKey,
        ]));
    }
    
    /**
     * (3) Options set on the plugin edit screen. Lets the user enter the access key
     *
     * @param [type] $form
     * @return void
     */
    public function setCustomOptionForm(&$form)
    {
        $form->text('access_key', 'Access key')
            ->help('Please enter your YouTube access key.');
    }
}
~~~

- (1) The namespace should be **App\Plugins\\(Pascal case of plugin name)**. [Click here for details](/plugin_quickstart?id=plugin-name-namespace)  
Also, the class name should be "Plugin" and inherit PluginPageBase.

- (2) The public method name in the class is the name described in function of config.json.

- (3) The function "public function setCustomOptionForm(&$form)" defines the items displayed on the plugin settings screen.  
In this case, the access key required to execute the YouTube Data API can be set from the screen.  
![page](img/plugin/plugin_page1-b.png)  
※To use custom settings, add "protected $useCustomOption = true;".  
※To get the set value, use the function "$this->plugin->getCustomOption('parameter name')".  

- (4) When using a view, add "exment_(snake case of the plugin name)::" as the prefix of the view name.

- (5) If you want to get the plugin endpoint, use the function "$this->getRouteUri('endpoint name')".  
※ If you want to get the URL full path, use admin_url($this->getRouteUri('endpoint name')).


#### (Optional) About views
When separating views, save the blade file under the folder "resources/views".  
This example needs its blade file too. See the [sample plugin](https://github.com/exment-git/plugin-sample/tree/main/page/YouTubeSearch) for the contents.

#### (Optional) For css, js, and other static files
- Place the css file in the folder "public/css".
- Please place the js file in the folder "public/js".
- Other files (such as image files) should be placed in the folder "public/assets".


### Compress to zip
Compress the following files, as the minimum set, into a zip.  
The zip file name should be "(plugin_name).zip".  
- YouTubeSearch.zip
    - config.json
    - Plugin.php
    - resources/views/index.blade.php
    - resources/views/list.blade.php
    - (Other required PHP files, image files, etc.)


### Other
- If you want to display the data details of a specific ID value, add the following description to the route of config.json.  
You can specify uri like "{id}".  

~~~ json

{
    "route": [
        {
            "uri": "show_details/{id}",
            "method": [
                "get"
            ],
            "function": "show_details"
        }
    ]
}

~~~

### Sample plugin
※The sample plugins below support Exment v7.0.0 or later, and use the namespace "ExmentAdminCore\Admin".  
If you are using v6.x or lower, please replace "ExmentAdminCore\Admin" with "Encore\Admin" in "Plugin.php" before using them. For details, please check [here](/update/v7_0_0).

[YouTube search](https://github.com/exment-git/plugin-sample/tree/main/page/YouTubeSearch)  
※ Please import [this](https://exment.net/downloads/sample/template/YouTube.zip) template beforehand.
