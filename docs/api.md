# API Setting
Other systems and programs can read and write Exment data through the API (the entrance through which programs talk to each other).
This page is for system administrators and developers who want to connect other systems to Exment. It explains the settings to make the API usable, and how to authenticate (to check as whom the API is executed).

## Which way to call the API
The API always runs as someone: a user of Exment. What that user cannot do on the screen, the API cannot do either.  
Choose the way to call it:

| When | Use | Token or key |
| --- | --- | --- |
| You want to try it first from your own script or an AI tool, with your own rights | [API keys](/api_key) (each user makes them; v7.2.1 or later) | send the `exk_...` key as it is |
| You want an AI such as Claude to read the data | [MCP server](/mcp) (it uses an API key or an OAuth token) | the same |
| Another web service, where each person logs in to Exment | [1. Screen login format](#_1-oauth-2-0-authorization-code-flow-screen-login-format) | access token (with a time limit) |
| An app that cannot show a screen, logging in with ID and password | [2. Password format](#_2-password-grant-token-password-format) | access token (with a time limit) |
| A night batch or the like, always as one user | [3. API key format](#_3-api-key-api-key-format), or an [API key](/api_key) of that user | access token (with a time limit) |

<svg class="flow" viewBox="0 0 760 200" role="img" aria-label="The flow of an API call">
<title>A program calls the API with a token or a key; Exment checks the rights and scopes of the user, then returns the data</title>
<defs><marker id="ap1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="60" width="160" height="80" rx="8"/><text x="90" y="88">Program or AI</text><text class="sub" x="90" y="112">another system</text>
<rect class="box" x="210" y="10" width="170" height="64" rx="8"/><text x="295" y="34">Get a token</text><text class="sub" x="295" y="56">/oauth/token (OAuth)</text>
<rect class="box" x="210" y="126" width="170" height="64" rx="8"/><text x="295" y="150">API key</text><text class="sub" x="295" y="172">exk_... (made by a user)</text>
<rect class="box main" x="420" y="50" width="190" height="100" rx="8"/><text x="515" y="76">Exment API</text><text class="sub" x="515" y="100">/api/...</text><text class="sub" x="515" y="122">user rights, scopes, IP</text>
<rect class="box" x="650" y="60" width="100" height="80" rx="8"/><text x="700" y="88">Data</text><text class="sub" x="700" y="112">only what it may see</text>
<path class="line" marker-end="url(#ap1)" d="M170 90C190 90 190 42 208 42"/>
<path class="line" marker-end="url(#ap1)" d="M170 112C190 112 190 158 208 158"/>
<path class="line" marker-end="url(#ap1)" d="M380 42C400 42 400 80 418 80"/>
<path class="line" marker-end="url(#ap1)" d="M380 158C400 158 400 122 418 122"/>
<path class="line" marker-end="url(#ap1)" d="M610 100H648"/>
</svg>

## The steps with OAuth
The steps until you use the API with OAuth (the three methods on this page) are as follows.

1. Set "API Available" to YES in the system setting ([Change system settings](/api?id=change-system-settings)).
2. Choose one of the three authentication methods and register an API application ([API authentication method](/api?id=api-authentication-method)).
3. Get an access token (a password with a time limit that you attach when you call the API).
4. Attach the access token and execute the API ([API execution method](/api?id=api-execution-method)).

The authentication is OAuth, a method that uses an Exment account.  
Exment uses [laravel/passport](https://github.com/laravel/passport) for authentication.  
Reference: [Laravel 12.x Laravel Passport](https://laravel.com/docs/12.x/passport)  
Therefore, authentication depends on laravel/passport. This manual introduces three authentication methods.

※For the "API keys" that users make and use by themselves (v7.2.1 or later), see [API keys](/api_key). It is a different function from "API Key(API Key Format)" on this page.

## Change system settings
To use the API in Exment, change "API Available" to YES from the menu "Admin Setting > System Setting".

> Note: the API URLs are those of a site newly installed on the setup screen of v8.0 (`http(s)://(Exment URL)/oauth/token`). On a site installed before v7.2.1, add `/admin`, as for the screens (e.g. `http(s)://(Exment URL)/admin/oauth/token`). A site installed with v7.2.1 to v7.3 uses them as they are. An update does not change the URLs. See [Change / delete "admin" included in URL](/additional_prefix).

> Note: the token URL is `<prefix>/oauth/token`, with the same prefix as the API URLs (`/oauth/token` on a site without a prefix, `/admin/oauth/token` on a site whose prefix is admin). On a site with a prefix, `/oauth/token` also gives a token. Both URLs apply the API's IP and country restrictions and maintenance mode, and have a rate limit (60 requests per minute per site and IP address).

## Who may use the API (7.3.0)
From Exment 7.3.0 you can choose who may use the API. In System settings → [Advanced] → "Users of the API", choose users, organizations (with the organizations below them) and role groups.

- If nothing is chosen (the default), every user may use the API, as before.
- The system administrators always may.
- It applies to the OAuth access tokens, the [API keys](/api_key), MCP and the API of the plugins. The web API used inside the pages (webapi) is part of the pages and is not affected.
- When a user who may not use the API calls it, the answer is HTTP status 403 with the error code 302.
- `/oauth/token` still gives an access token to a user who may not use the API. The API calls made with that token are refused.
- In the IT audit report, the "Users" section has an "API" column that shows "May use" or "May not use" for each user.

## API authentication method
There are three authentication methods. Choose the one that fits how you use the API.

| Authentication method | Good for |
| --- | --- |
| 1. Screen Login Format | Executing the API from the Web |
| 2. Password Format | Client applications where it is hard to call a Web screen |
| 3. API Key Format | Batch execution |

1. **OAuth 2.0, Authorization Code Flow(Screen Login Format)**  
The user logs in with the browser and approves the use of the application; then the API can be used. Recommended for executing the API from the Web.

1. **Password Grant Token(Password Format)**  
The login ID and password are included in the authentication request; then the API can be used. Recommended for client applications where it is hard to call a Web screen.

1. **API Key(API Key Format)**  
An API key is created when the API application is created. After that, the API key is included in the authentication request; then the API can be used. Recommended for batch execution.


### 1. OAuth 2.0, Authorization Code Flow(Screen Login Format)
From a newly built Web service (for example, an accounting system), the user logs in to Exment; then the API can be used. It goes in this order.

- At authentication, a screen to enter the Exment ID and password is displayed on the Web browser.

- When the user enters the ID and password, a message to approve the application is displayed.

![API authentication screen](img/api/authorize1.png)  

- When the user approves, the browser returns to the Web service (callback) and a code is returned.

※This manual describes an example in which a Web service separate from Exment is built with Laravel.  
It can also be built with other languages and frameworks.

#### Setting method

##### Exment page settings
- The system administrator enters the following URL.  
http(s)://(Exment URL)/api_setting  
※You can open it after doing "Change system settings" above.

- From v7.1.0, you can also open it from "Admin Setting" > "API Setting" in the left menu (when "API Available" is YES).
- In v7.0 and earlier, "API Setting" is not displayed in the menu by default. To add it to the menu, open the "Admin Setting" > "Menu" page and select the menu type "System Menu". "API Setting" appears in the target; select it and save.


![API authentication screen](img/api/api_setting1.png)  

- The API application setting screen is displayed. Click [New].

- Enter the required information.

    **Authentication Type**  
	Select "Client Login on Display".

	**Application Name**  
	Enter any name.

	**Redirect URL**  
	Enter the URL to redirect to when the user completes the authentication on the screen.

![API authentication screen](img/api/api_setting2.png)  


- After saving, the Client ID and Client Secret required for authentication are displayed. Copy them.  
※From v8.0, the Client Secret is shown only once: on this page right after saving (click the eye icon to display it). Once you leave the page, it cannot be shown again. Copy it now.

![API authentication screen](img/api/api_setting3.png)  

##### Web service side implementation developed independently
- On the Web service side, create an endpoint for calling the Exment authentication screen.

~~~
http(s)://(Exment URL)/oauth/authorize  GET  
response_type: code
client_id: (Client ID copied)
redirect_uri: (Callback URL entered)
scope: (Scope for accessing. The list is described below. Space delimiter if there are multiple)

Example: http://localhost/oauth/authorize?response_type=code&client_id=aaaaaaaa-aaaa-aaaa-aaaaaaaa&redirect_uri=http://localhost/callback&scope=me value_read
~~~

- Example:
~~~ php
// Web service side implementation
Route::get('/redirect', function () {
    $query = http_build_query([
        'client_id' => '(Client ID copied)',
        'redirect_uri' => '(Callback URL entered)',
        'response_type' => 'code',
        'scope' => 'me',
    ]);

    return redirect('(Exment URL)/oauth/authorize?'.$query);
}
~~~

- After the Exment authentication is completed, create an endpoint on the Web service side to get an access token.

~~~
http(s)://(Exment URL)/oauth/token  POST  
Content-Type: application/json

{
    "grant_type": "authorization_code",
    "client_id": "(Client ID copied)",
    "client_secret": "(Client Secret copied)",
    "redirect_uri": "(Callback URL entered)",
    "code": "(Code obtained from redirected URL)"
}
~~~

- Example:
~~~ php
// Implementation on Web service side. The endpoint is the callback URL entered
Route::get('/callback', function (Request $request) {
    $http = new GuzzleHttp\Client;

    $response = $http->post('(Exment URL)/oauth/token', [
        'form_params' => [
            'grant_type' => 'authorization_code',
            'client_id' => '(Client ID copied)',
            'client_secret' => '(Client Secret copied)',
            'redirect_uri' => '(Callback URL entered)',
            'code' => $request->code,
        ],
    ]);

    $json = json_decode((string) $response->getBody(), true);
});
~~~

- By this, json including the access_token, refresh_token and expires_in attributes is returned in the response.

~~~ json
{
"token_type": "Bearer",
"expires_in": 31622400,
"access_token": "eyJ0eXAiOiJKV1Q.....",
"refresh_token": "def50200e5f5eb458....."
}
~~~

Use this access token to execute the API.


### 2. Password Grant Token(Password Format)
The login ID and password are included in the authentication request; then the API can be used.

- The user does not need to enter the ID and password on a screen, so it can also be executed in batch processing and the like.

- The user's ID and password must be included in the authentication request.

- Of the SSO methods, LDAP is supported. OAuth and SAML authentication are not supported.

- A user who must sign in with two-factor authentication (everyone when the site-wide two-factor sign-in is on; guests whose guest rules ask for it) cannot get a token by the password format (v7.3.16 or later). The answer is `401` with a message that two-factor sign-in is required. Use the API key format or the screen login format (authorization code) for those users.

※This manual describes an example in which a Web service separate from Exment is built with Laravel.  
It can also be built with other languages and frameworks.

#### Setting method

##### Exment page settings
- The system administrator enters the following URL.  
http(s)://(Exment URL)/api_setting  
※You can open it after doing "Change system settings" above.

- From v7.1.0, you can also open it from "Admin Setting" > "API Setting" in the left menu (when "API Available" is YES).
- In v7.0 and earlier, "API Setting" is not displayed in the menu by default. To add it to the menu, open the "Admin Setting" > "Menu" page and select the menu type "System Menu". "API Setting" appears in the target; select it and save.

![API authentication screen](img/api/api_setting1.png)  

- The API application setting screen is displayed. Click [New].

- Enter the required information.

    **Authentication Type**  
	Select "Password Grant".

	**Application Name**  
	Enter any name.

![API authentication screen](img/api/api_setting4.png)  


- After saving, the Client ID and Client Secret required for authentication are displayed. Copy them.  
※From v8.0, the Client Secret is shown only once: on this page right after saving (click the eye icon to display it). Once you leave the page, it cannot be shown again. Copy it now.

![API authentication screen](img/api/api_setting5.png)  


##### Implementation of the program developed independently
- Create the request to get an access token at the caller.

~~~
http(s)://(Exment URL)/oauth/token  POST
Content-Type: application/json

{
    "grant_type": "password",
    "client_id": "(Client ID copied)",
    "client_secret": "(Client Secret copied)",
    "username": "(User ID or email address to log in)",
    "password": "(User password to log in)",
    "scope": "(The scope to access. The list is described below. Space delimiter if there are multiple)"
}
~~~

- By this, json including the access_token, refresh_token and expires_in attributes is returned in the response.

~~~ json
{
"token_type": "Bearer",
"expires_in": 31622400,
"access_token": "eyJ0eXAiOiJKV1Q.....",
"refresh_token": "def50200e5f5eb458....."
}
~~~

Use this access token to execute the API.


##### Implementation of the program developed independently (for LDAP authentication)
- For LDAP authentication, POST as follows.

~~~
http(s)://(Exment URL)/oauth/token  POST
Content-Type: application/json

{
    "grant_type": "password",
    "client_id": "(Client ID copied)",
    "client_secret": "(Client Secret copied)",
	"login_type": "ldap",
	"provider_name": "(\"LDAP name (alphanumeric)\" entered on the login setting screen)",
    "username": "(User ID or email address to log in)",
    "password": "(User password to log in)",
    "scope": "(The scope to access. The list is described below. Space delimiter if there are multiple)"
}
~~~

~~~ json
{
"token_type": "Bearer",
"expires_in": 31622400,
"access_token": "eyJ0eXAiOiJKV1Q.....",
"refresh_token": "def50200e5f5eb458....."
}
~~~

Use this access token to execute the API.



### 3. API Key(API Key Format)
An API key is created when the API application is created. After that, the API key is included in the authentication request; then the API can be used.

- The user does not need to enter the ID and password on a screen.  
The password does not need to be set at the caller either. Even when you develop batch processing and the like, you do not have to embed a password, which lowers the security risk.

- **When an API application is registered with this setting, the REST API is executed as the user who created the API application.**

※This manual describes an example in which a Web service separate from Exment is built with Laravel.  
It can also be built with other languages and frameworks.

#### (Supplement) Recommended user and role group settings for the API Key format

When an API application is registered with this setting, the REST API is executed as the user who created the API application.  
Therefore, we do not much recommend that a system administrator registers the API application.  
We recommend setting the user and the role group in these steps.

- Create a new [role group](/role_group).
    - Add the "API Application" permission.
	- Add permissions for the tables you want to use through the API.

- Add the user who executes the API.
    - For the role group, select the role group created above.

- Log in as the user created above, open the API application setting screen and register the API application.


#### Setting method

##### Exment page settings
- The system administrator enters the following URL.  
http(s)://(Exment URL)/api_setting  
※You can open it after doing "Change system settings" above.

- From v7.1.0, you can also open it from "Admin Setting" > "API Setting" in the left menu (when "API Available" is YES).
- In v7.0 and earlier, "API Setting" is not displayed in the menu by default. To add it to the menu, open the "Admin Setting" > "Menu" page and select the menu type "System Menu". "API Setting" appears in the target; select it and save.

![API authentication screen](img/api/api_setting1.png)  

- The API application setting screen is displayed. Click [New].

- Enter the required information.

    **Authentication Type**  
	Select "API Key".

	**Application Name**  
	Enter any name.

![API authentication screen](img/api/api_setting4.png)  


- After saving, the Client ID, Client Secret and API key required for authentication are displayed. Copy them.  
※The API key is displayed by clicking the eye icon. From v8.0, the Client Secret is shown only once: on this page right after saving (click the eye icon to display it). Once you leave the page, it cannot be shown again. Copy it now.

![API authentication screen](ja/img/api/api_setting6.png)  


##### Implementation of the program developed independently
- Create the request to get an access token at the caller.

~~~
http(s)://(Exment URL)/oauth/token  POST
Content-Type: application/json

{
    "grant_type": "api_key",
    "client_id": "(Client ID copied)",
    "client_secret": "(Client Secret copied)",
    "api_key": "(API key copied)",
    "scope": "(The scope to access. The list is described below. Space delimiter if there are multiple)"
}
~~~

- By this, json including the access_token, refresh_token and expires_in attributes is returned in the response.

~~~ json
{
"token_type": "Bearer",
"expires_in": 31622400,
"access_token": "eyJ0eXAiOiJKV1Q.....",
"refresh_token": "def50200e5f5eb458....."
}
~~~

Use this access token to execute the API.


## Keeping the Client Secret (from v8.0)
- `php artisan exment:update` of v8.0 stores the Client Secrets again as hashes. The API clients you use keep working.
- The screen shows a Client Secret only once: on the page right after the client is made and saved. Note it at that time. When you open the client later, it shows `********`. If you did not note it, make a new client in "API Setting" and set its new Client ID and Client Secret (and the API key, for the API Key format) in the programs that use the API.
- If you go back to v7.3 with the v8.0 database, the API clients cannot sign in (the Client Secrets are hashes). To go back, restore the database from the backup taken before the update. See [Update to v8.0.0](/update/v8_0_0).

## API execution method
To execute the API, add the following to the request header.

~~~
Content-Type: application/json  
Authorization: Bearer (Acquired access token)  
~~~

Example:
~~~  
http://localhost/api/data/user GET
Header value:
Content-Type: application/json
Authorization: Bearer eyJ0eXAiOiJKV1Qi......  
~~~

Result:
~~~
{
	"current_page": 1,
	"data": [
		{
			"id": 1,
			"suuid": "4853a244e9ca274ad8e1",
			"parent_type": null,
			"parent_id": null,
			"value": {
				"email": "admin@admin.admin",
				"user_code": "admin",
				"user_name": "admin"
			},
			"created_at": "2019-03-28 19:12:55",
			"updated_at": "2019-03-28 19:12:55",
			"deleted_at": null,
			"created_user_id": null,
			"updated_user_id": null,
			"deleted_user_id": null
		}
	],
	"first_page_url": "http://localhost/api/data/user?page=1",
	"from": 1,
	"last_page": 1,
	"last_page_url": "http://localhost/api/data/user?page=1",
	"next_page_url": null,
	"path": "http://localhost/api/data/user",
	"per_page": 20,
	"prev_page_url": null,
	"to": 1,
	"total": 1
}
~~~

> Note: the API URLs are those of a site newly installed on the setup screen of v8.0 (`http(s)://(Exment URL)/oauth/token`). On a site installed before v7.2.1, add `/admin`, as for the screens (e.g. `http(s)://(Exment URL)/admin/oauth/token`). A site installed with v7.2.1 to v7.3 uses them as they are. An update does not change the URLs. See [Change / delete "admin" included in URL](/additional_prefix).

## Example: read the "customer" table with curl
This example goes all the way, with a user for batches, until it reads the data of the table named `customer`.

1. In "Admin Setting" → "System Setting", set "API Available" to YES and save.
2. Make a [role group](/role_group) with the "API Application" permission and a permission on the `customer` table, such as "View All Data".
3. Make a user for the batch and put it in the role group of step 2.
4. Log in as that user, open "Admin Setting" → "API Setting" and click [New]. Choose "API Key" as the authentication format, give an app name such as "Customer import", and save.
5. Copy the Client ID, Client Secret and API key that are shown.
6. Get a token.

~~~bash
curl -X POST https://(Exment URL)/oauth/token \
  -H "Content-Type: application/json" \
  -d '{"grant_type":"api_key","client_id":"(Client ID)","client_secret":"(Client Secret)","api_key":"(API key)","scope":"value_read"}'
~~~

7. Read the data with the `access_token` you got. `count` is how many rows come back at once (at most 100), and `page` is the page.

~~~bash
curl "https://(Exment URL)/api/data/customer?count=50&page=1" \
  -H "Authorization: Bearer (access_token)"
~~~

If you only want to try it with your own rights, make an [API key](/api_key), skip step 6, and put the `exk_...` key where `(access_token)` is in step 7.

## Token refresh
The access token expires after a certain time and can no longer be used.  
In that case, you can get an access token again by using the refresh token (a value for getting the access token again).  
Execute an HTTP POST with the following contents.

~~~
http(s)://(Exment URL)/oauth/token  POST  
Content-Type: application/json

{
    "grant_type": "refresh_token",
    "client_id": "(Client ID copied)",
    "client_secret": "(Client Secret copied)",
    "refresh_token": "(Refresh token acquired)"
}
~~~

Result:
~~~ json
{
"token_type": "Bearer",
"expires_in": 31622400,
"access_token": "eyJ0eXAiOiJKV1Q.....",
"refresh_token": "def50200e5f5eb458....."
}
~~~


## (Reference) Perform authentication, token acquisition, and API execution on the screen
These are the steps to try everything from authentication to executing the API with a browser and a tool, before you write a program.  
Use them to get the flow up to getting an access token.

- In the API setting, create an application with "Client Login on Display".

- Access the following URL.  
http(s)://(Exment URL)/oauth/authorize?client_id=(Client ID copied)&redirect_uri=(Callback URL entered)&response_type=code&scope=me  
  
Example:  
http://localhost/oauth/authorize?client_id=1af52b10-BBBB-CCCC-XXXX-YYYYYYYY&redirect_uri=http%3a%2f%2flocalhost%2fauth%2fcallback&response_type=code&scope=me  


- A simple screen for approving the application is displayed.

![API authentication screen](img/api/authorize1.png)  

Click "Authorize".

- A query "code=xxxxx" has been added to the URL field.  
Copy this code.  
Example:  auth/callback?code=def5020012c32121912561705255XXXXXXXX  

- Using a tool that can send a POST, execute the following HTTP request.

~~~
http(s)://(Exment URL)/oauth/token  POST  
grant_type: authorization_code
client_id: (Client ID copied)
client_secret: (Client Secret copied)
redirect_uri: (Callback URL entered)
code: (The acquired code value)  
~~~

Example:
~~~
http://localhost/oauth/token POST
grant_type: authorization_code
client_id: 1af52b10-BBBB-CCCC-XXXX-YYYYYYYY
client_secret: PKh1u3xxxx
redirect_uri: http://localhost/auth/callback
code: def5020012c32121912561705255XXXXXXXX  
~~~

- When it completes normally, a response like the following is returned.  
![API authentication screen](img/api/authorize2.png)  
Get the access_token from the json value of this response.

- Add this access token to the header of the API and execute the API.

Example:
~~~
http://localhost/api/data/user GET
Header value:
Content-Type: application/json
Authorization: Bearer eyJ0eXAiOiJKV1Qi......  
~~~

Result:
~~~
{
	"current_page": 1,
	"data": [
		{
			"id": 1,
			"suuid": "4853a244e9ca274ad8e1",
			"parent_type": null,
			"parent_id": null,
			"value": {
				"email": "admin@admin.admin",
				"user_code": "admin",
				"user_name": "admin"
			},
			"created_at": "2019-03-28 19:12:55",
			"updated_at": "2019-03-28 19:12:55",
			"deleted_at": null,
			"created_user_id": null,
			"updated_user_id": null,
			"deleted_user_id": null
		}
	],
	"first_page_url": "http://localhost/api/data/user?page=1",
	"from": 1,
	"last_page": 1,
	"last_page_url": "http://localhost/api/data/user?page=1",
	"next_page_url": null,
	"path": "http://localhost/api/data/user",
	"per_page": 20,
	"prev_page_url": null,
	"to": 1,
	"total": 1
}
~~~

## Scope list
A scope is a value that decides "how much the application may do through the API".  
The API can be executed within the range of the scopes specified when the token was obtained.  
**※Regardless of the scope setting, the API can only access what the roles and permissions of the logged-in user allow.**  
For example, you cannot get the information of a table you have no permission for, and you cannot update custom data you have no permission for.


| Parameter name | Description |
| ---- | ---- |
| me | You can get the login user information. |
| system_read | You can get system information. (Currently unused. Listed as a reserved word) |
| system_write | You can get, add, update, and delete system information. (Currently unused. Listed as a reserved word) |
| table_read | You can get the setting information of the custom table. |
| table_write | You can get / add new / update / delete setting information of custom table. (Currently unused. Listed as a reserved word) |
| view_read | You can get the setting information of the custom view. |
| value_read | You can get information on custom data. |
| value_write | You can get / add new / update / delete information of custom data. |
| notify_read | You can get notification information. |
| notify_write | You can add new notifications. |
| workflow_read | You can get workflow information. |
| workflow_execute | You can execute the workflow. |
| log | You can get operation log. |
| plugin | You can use the APIs added as plugins. See [here](/plugin_quickstart_api) for details. |
| user_org_read | You can get the users of an organization (and the organizations of a user). *1 |
| user_org_write | You can get, add and remove the users of an organization. *1 |
| role_group_read | You can get the role groups. *1 |
| role_group_write | You can get, add and remove the users and organizations of a role group. *1 |

*1 Only when "API for the members of organizations and role groups" is turned on in [Feature management](/feature) (see [API for members](/api_members)). Only system administrators and people with the permission to manage role groups can use them. A role group that gives the system permission can be changed only by a system administrator.

※When specifying multiple scopes, set them in the parameter separated by spaces.



## Error code list
When an error occurs in executing the API, an error code is returned.  
This is the list of the error codes and the status codes of the HTTP response.

| Exment error code | HTTP status code | Description |
| ---- | ---- | ---- |
| 101 | 403 | You do not have permission to access the endpoint or custom table. Please review the permissions of the executing user. |
| 102 | 400 | There is a problem with the query string or the values sent. Please review the values. |
| 103 | 400 | Mainly when adding or updating data, the validation of the values sent has failed. Please review the values sent. |
| 104 | 403 | Occurs when an action such as creating, updating or deleting data cannot be performed due to the settings. |
| 105 | 403 | This data cannot be deleted. |
| 106 | 403 | The scope at API authentication is incorrect. Please review the scope value. |
| 107 | 400 | When getting specific data by specifying id, the data does not exist. Please specify the id. |
| 108 | 401 | The access token at API authentication is incorrect or has expired. Please review the access token. |
| 109 | 400 | Occurs when a request exceeds the number of data that can be created or deleted at the same time (default: 100). |
| 110 | 403 | Occurs when updating data, etc. for data that has already been deleted. |
| 111 | 500 | Occurs when the specified plugin does not exist when executing a plugin (API). Please review the plugin name. |
| 112 | 400 | Occurs when the table and the view are different in an API for a view. |
| 113 | 400 | Occurs when an unsupported view type is specified in an API for a view. |
| 201 | 403 | Occurs when updating or deleting data, etc. for data locked by the workflow status. |
| 202 | 400 | Occurs when the workflow has not been started when executing the "Get the current workflow value" API. |
| 203 | 400 | Occurs when the workflow has been completed when executing the "Get the list of working users for specific data" or "Get the list of next actions that can be executed for specific data" API. |
| 204 | 400 | Occurs when the specified action ID cannot be executed when executing the "Execute the workflow for specific data" API. |
| 205 | 400 | Occurs when the next working user does not exist when executing the "Execute the workflow for specific data" API. |
| 301 | 400 | The API cannot be executed due to IP restriction. |
| 302 | 403 | The user may not use the API (System settings, "Users of the API", 7.3.0). |
| 401 | 403 | Occurs when the target table is not included in the public form in the API for public forms. |
| 402 | 403 | Occurs when trying to create the second or later data for a table with "Save Only One Record" set. |

## Limits on calls and rows
| Limit | Default | To change it (`.env`) |
| --- | --- | --- |
| Calls per minute (per user; an API key per key and per IP) | 60 | `EXMENT_API_MAX_RATE_LIMIT` |
| Rows a list returns at once | 20 (up to 100 with `count`) | `EXMENT_API_DEFAULT_DATA_COUNT`, `EXMENT_API_MAX_DATA_COUNT` |
| Rows one call can create or delete | 100 | `EXMENT_API_MAX_CREATE_COUNT`, `EXMENT_API_MAX_DELETE_COUNT` |

To allow more calls for a while, for example for an import, turn on "Temporary raise of the API rate limit" in [Feature management](/feature). A system administrator can then raise the calls of a user or an API client until a time (by default at most 24 hours).

The IP addresses that may call the API are set in "Admin Setting" → "System Setting" → [Detail Setting], "IP Filter Setting" → "API".

## Common problems
| Problem | Where to look |
| --- | --- |
| "API Setting" is not in the menu or does not open | Is "API Available" YES in the system setting? |
| Error code 108 (401) | Has the access token expired? Get a new one with a [token refresh](#token-refresh) |
| Error code 106 (403) | Does the `scope` of the token include the scope of that API? ([Scope list](#scope-list)) |
| Error code 101 (403) | Does the user have rights on that table? |
| Error code 301 | Is the caller's IP in "IP Filter Setting" → "API"? |
| 429 comes back | Too many calls per minute. Wait a little, or see [Limits on calls and rows](#limits-on-calls-and-rows) |
| `/oauth/token` gives 404 | Does the site need "/admin" in the URL? ([Change / delete "admin" included in URL](/additional_prefix)) |

## WebAPI reference
For the API reference, see the [API Reference](https://exment.net/reference/ja/webapi.html).

## Next
- [API keys](/api_key)
- [MCP server (use from AI)](/mcp)
- To add your own API: [API plugin](/plugin_quickstart_api)
