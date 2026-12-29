# Feature Management
Decide which features and plugins are used, who may use them, and whether their menus are shown.  
This page is for system administrators. Exment is used by many sites, so a new feature is off at first. Until a system administrator turns it on, it is not in the menu, and its pages cannot be opened even by their URL. Updating Exment does not change the pages or the menu of your site.

Note: this screen is available in Exment v7.2.1 or later.

<!-- mv:features -->
**Watch the video (37 seconds)**  
How to show only the features you need, and decide who may use them.

<video class="mv" muted playsinline controls preload="none" poster="/media/howto/features_en.webp" width="1280" height="720" aria-label="Feature Management" style="max-width:100%;height:auto"><source src="/media/howto/features_en.mp4" type="video/mp4"><track kind="captions" srclang="en" label="English" src="/docs/media/howto/features_en.vtt"></video>

<small>Voice: Kokoro (synthetic voice). Data and names on the screens are fictional.</small>
<!-- /mv:features -->

## The page
1. Log in as a system administrator and open "Settings: System" → "Feature Management" (on sites used since older versions, "Admin Setting" → "Feature Management"; the URL is `/feature`). Only system administrators can open this page.
2. Turn on "Use" of the feature you want, and decide "Who may use it" and "Menu".
3. Press [Save] at the bottom of the page.

![Feature Management (Japanese screen)](ja/img/feature/feature1.png)

The page has three parts: "Features of Exment" at the top, "Plugins" below it, and "Free official plugins (bundled with Exment)". The "Manual" link of each row opens the manual of that feature.

### Categories (tabs)
* Exment v7.3.3 or later.

There are many features, so "Features of Exment" is shown in four tabs. A tab with no feature is not shown.

| Tab | Features in it |
| --- | --- |
| Core | The features of Exment itself (file sharing, Studio, the trash, log management and more) |
| Integrations | The features that connect to other services (notifications to Teams, LINE WORKS, Chatwork and webhooks, data sync, the API). Data goes outside the site: check where it goes before you turn one on. |
| AI | The features that give data to an AI, or let an AI read and write data (the AI assistant, AI-OCR, MCP and more). Data is sent to the AI service. |
| Plugins | The plugins installed, and their features |

- The choices of every tab are saved together by [Save].
- A tab changed and not saved yet is marked.
- The search above looks in the features of every tab (all the tabs show their contents meanwhile).
- The tab you opened is remembered while the browser tab is open. `#core`, `#integration`, `#ai` and `#plugin` in the URL open that tab.
- Plugin developers can choose the tab of their feature with `category` of `Features::register()` ([For plugin developers](/feature?id=for-plugin-developers)).

### Example: let only the sales department use file sharing
1. In "Features of Exment", turn on "Use" of "File sharing".
2. In "Who may use it", choose "Users of the chosen role groups" and choose the role group of the sales department.
3. Turn on "Show" under "Menu" and press [Save].
4. "File sharing" appears in the menu of the people in sales. Then create a workspace on the file sharing page and add members (only system administrators can create one). Others do not see the menu; opening the URL shows "You do not have permission to use this feature."

## Features of Exment
New features of Exment itself:

| Name | Content | Key |
| --- | --- | --- |
| File sharing | Workspaces, folders, versions and share links. Turning it off does not remove the files ([File sharing](/file_server)) | `file_server` |
| Studio | The list of screens, making screens, and the phone app (/app) ([Studio](/studio)) | `studio` |
| API keys of the users | The users of the chosen role groups make API keys of their own ([API keys](/api_key)) | `api_keys` |
| API for the members of organizations and role groups | Read and change the users of an organization and the users and organizations of a role group with the API | `api_members` |
| MCP (connect from an AI) | An AI such as Claude searches and reads the data the person may see ([MCP server](/mcp)) | `mcp` |
| BYO AI: AI agents | In a step of a workflow (or from a plugin), the AI people already use writes drafts; people check them and move on. Not released yet: planned for 8.0 ([BYO AI: AI agents](/byo_ai)) | `ai_agent` |
| Safety check | Asks whether the users are safe, as after an earthquake ([Safety check](/safety_check)) | `safety_check` |
| Data maintenance | Tidy the data of a table at once (for now: delete the attachments at once). (v7.2.6 and later) [Data maintenance](/data_maintenance) | `data_maintenance` |
| Teams notifications (personal chat) | Notifications to a person's Teams chat through a Teams workflow ([Teams personal chat](/notify_teams)) | `teams_notify` |
| Tuning | The check of the settings that make the site faster ([Tuning](/tuning)). **On from the start** | `tuning` |
| Maintenance mode | Only the system administrators get in, for example while you move data ([Maintenance mode](/maintenance)) | `maintenance_mode` |
| Scheduled jobs | The jobs the cron runs, their runs and "Run now" ([Scheduled jobs](/scheduled_jobs)) | `scheduled_jobs` |
| Temporary raise of the API rate limit | Lets a user or an API client make more API requests per minute until a time | `api_rate_raise` |
| Menu favorites | A ☆ on the items of the left menu to put them at the top, a search of the menu, and groups kept open (v7.3.3 or later) ([Menu](/menu)) | `menu_favorites` |
| Sales (CRM / SFA) | Turns on and adds the tables, views, dashboard, menu and role group for customers, deals, quotes, contracts and activities. Who may use them is set by the role group it adds. (v7.3.0 and later) [Sales (CRM / SFA)](/feature_sales) | `sales` |
| Trash | See the deleted data of all tables on one page, restore it or delete it for good. For those with the "Show Trashed Data" permission and so on. (v7.3.0 and later) [Trash](/trash) | `trash` |
| Phones and tablets | With the "Modern" screen design, screens narrower than 768px (phones, tablets held upright) are easier to use, with the lists as cards ([Phones and tablets](/mobile)). (v7.3.3 and later) | `mobile_layout` |
| Access by country | Lets in only the access from the countries chosen, by the country of the IP address ([Access by country](/country_filter)) | `country_filter` |
| Review of accounts not used | Tells the users who have not signed in for a long time, and stops the account if it is still not used. Also stopping and bringing back by hand, and leaving dates (v7.3.3 or later) ([Accounts not used](/account_inactivity)) | `account_inactivity` |
| Periodic review of permissions | The people chosen for each organization review the users' role groups, organizations and so on: keep, remove or change (v7.3.3 or later) ([Review of permissions](/access_review)) | `access_review` |
| Alerts of the logs | Every hour, reads the logs of the hour before and tells the system administrators by the bell and by mail of many exports or reads, sign-ins or exports at night, changes of the permissions of the system, and repeated failed sign-ins or locks. (v7.3.3 and later) [Watching the logs](/log_watch) | `log_alerts` |
| Tamper detection of the logs | Chains the logs of operations, sign-ins, role group changes and data reads and writes with a keyed hash, so that a change or a deletion is found. The key and where the copies go are set on the server. (v7.3.3 and later) [Watching the logs](/log_watch) | `log_integrity` |
| Split the menu into work and admin | Separates the admin screens from the site screens and splits the left menu in two. In "Appearance", set the theme of the site screens and the logos, the skin and the screen design. For system administrators. (v7.3.3 and later) [Site design (Appearance and themes)](/site_theme) | `site_theme` |

Note: File sharing is shown only in versions that have it.

For each feature, decide these three.

| Item | Content |
| --- | --- |
| Use | Whether the feature is used on this site. It is off at first (only Tuning is on). |
| Who may use it | "All users" or "Users of the chosen role groups". With none chosen, only the system administrators can use it. System administrators can always use it. Some features do not ask it here (see the note below). |
| Menu | Whether to "Show" it in the menu. It is shown only to those who may use it. When there is no menu row, "Not in the menu. Saving adds it at the end of "Settings: System"." is shown. |

The "Use / Don't use" column shows:

| Status | Meaning |
| --- | --- |
| New | No one has decided on the feature yet (it is off). |
| Active | It is on and can be used. |
| Not available in this environment | The server keeps it off ([Lock features on the server](/feature?id=lock-features-on-the-server)). It cannot be turned on from this page. |
| It cannot be used because a feature it needs is off. | A feature that works only with another feature ("Only while "..." is used." is shown), and that feature is off. |

Note: the list and the making of screens in Studio: only those chosen here who may set tables. The phone app: those chosen here.  
Note: some features do not ask who may use them. Data maintenance: the users who may set the table. The API for the members: system administrators and those who may manage role groups. Tuning, maintenance mode, scheduled jobs, the temporary raise of the API rate limit and the review of accounts not used: system administrators only. The periodic review of permissions: system administrators and the people who have users to review. Teams notifications do not ask it either.  
Note: whether the API, the public forms and others are used is in the [System setting](/system_setting) as before.

<!-- Screenshot: one row of a feature of Exment (Use, Who may use it, Menu) (img/feature/feature_core.png). After #1861 is merged -->

## Plugins
The installed plugins are on the same page.  
The page does not keep a second copy of their settings: it shows the settings they already have.

| Item | Content |
| --- | --- |
| Use | The same as the active flag of the plugin. When it is inactive, "Inactive" is shown. To change it, use "Change it in the plugin settings" and change it on the [Plugin](/plugin) page. |
| Who may use it | The same as the "Access" permission of the plugin in the role groups. Changing it here changes the permission of the role groups too ([Role group](/role_group)). |
| Menu | Whether it is shown in the menu. |

Note: a plugin of a type everyone can use, or a plugin set to "all users can use it", says so.  
Note: when a plugin has registered features of its own (as a web mail), each of them has a row under the plugin. A feature in a plugin is off at first too. Of those who may use the plugin, the users chosen here can use it.

<!-- Screenshot: a plugin row and the rows of the features in it (img/feature/feature_plugin.png). After #1861 is merged -->

## Free official plugins (bundled with Exment)
Exment comes with free official plugins (Project Management, Support Desk and Groupware). Install them from "Free official plugins (bundled with Exment)" on Feature Management. See [Official plugins](/plugin_official).

- Nothing is installed or loaded (no tables are made) until you press "Use (install)".
- Pressing it checks the plugin, installs it and makes it active. The main features of the plugin are turned on too. After that, it is also listed under "Plugins" above, where you choose who may use it and its menu.
- When a newer version is there, "Version ... is available." is shown. It is never installed by itself: "Update to this version" updates it (settings, menus and permissions stay).
- The version before the update is kept: "Back to the previous version (...)" puts it back.
- Updating Exment does not switch the plugins in use by itself. See [Updates and the bundled official plugins](/update?id=updates-and-the-bundled-official-plugins).
- A plugin installed manually before stays as it is (it is not installed again). Only when the bundled one is newer, it is shown. Once it is replaced by the bundled version, you cannot go back to the manual one.
- A bundled plugin is installed only after its signature by Exceed One is checked. A plugin whose signature does not match is not listed.
- **To get the newest version right away**: download the zip of the plugin and the .json of the same name (the version information) from where they are published, upload them in "Install a downloaded version" and press [Check and install]. The signature is checked first. Uploading on the Plugins page does not check the signature and does not keep the previous version.
- On a site where the provider changes the versions (as a SaaS), "The versions are changed by the provider of this site." is shown without the buttons (`EXMENT_BUNDLED_PLUGINS_UPDATES=false` in `.env`).

#### Notices of security fixes
When a newer version of an installed official plugin includes a security fix, the system administrators are told.

- "Update available for an official plugin (...)" on the home of the system administrators. The row in Feature Management shows a "Security fix" badge and "This version includes a security fix. Press "Update to this version"."
- A bell notification, and mail on a site that can send mail, with the same subject and text, once.
- Other users see nothing. The plugin is updated only when a system administrator presses "Update to this version".
- Going back to a version without the security fix asks once more.

#### Notices of new features
After Exment is updated, when there are new features no one has decided on, the system administrators get a notice on the home and a bell notification, once ("There are new features (...). They are off at first. ..."). No mail is sent. A new installation shows none.

<!-- Screenshot: the free official plugins section (img/feature/feature_bundled.png). After #1867 is merged -->

## When a feature is off
- It is no longer in the menu (the menu row is hidden, not removed).
- Its pages and its API cannot be used, even when the URL is opened directly.
- Its data (workspaces, files, screens and so on) stays. Turning it on again brings everything back.
- When you save a change that stops some users from using a feature (turning it off, or choosing fewer role groups), the page asks "Some users will no longer be able to use the following. Save?".

## Messages when a feature cannot be used
Opening the URL of a feature that cannot be used shows one of these messages.

| Message | When |
| --- | --- |
| This feature is not used on this site. | The feature is off (or the server keeps it off). System administrators also get an "Open Feature Management" link; others see "If you need it, please contact your administrator." |
| You do not have permission to use this feature. Please contact your administrator. | The feature is on, but the user is not one of those who may use it. |

Both have a "Back to home" link. From the API, the same message comes back as JSON (404 when the feature is not used, 403 without permission).

<!-- Screenshot: the "This feature is not used on this site." page (img/feature/feature_not_used.png). After #1861 is merged -->

## Sites that are updated
Updating Exment keeps what the site used.

- The features the site used before the update are on, and look as before.
  - File sharing: the site has at least one workspace
  - Studio: someone has opened the pages of Studio or the phone app (checked in the operation log)
  - Safety check: the site had the safety check before
- A feature that only had a menu and was not used is off.
- The active flag of the plugins and the permissions of the role groups do not change.
- The features a plugin already had stay on in the sites that had the plugin before.
- A new installation starts with everything off except Tuning.
- A "Feature Management" menu is added under "Settings: System" (or "Admin Setting").

## Lock features on the server
With `EXMENT_FEATURES_LOCKED` in the `.env` of the server, features stay off whatever the system administrators of the site choose.  
Use it for a service that does not offer them (as a SaaS). Write the keys from the "Key" column of the table in [Features of Exment](/feature?id=features-of-exment), separated by commas.

~~~
EXMENT_FEATURES_LOCKED=file_server,studio
~~~

A locked feature shows "Not available in this environment" on this page.

Note: after changing `.env` on a server that caches its configuration, run `php artisan config:clear` (or `php artisan config:cache`).

## The order of the rules
Whether a feature can be used is decided from the top. A lower rule never opens more than the one above it.

<figure class="dg" data-dg="feature" role="group" aria-label="The order in which Feature Management decides">
<div class="dg-row">
<div class="dg-node c-gray"><i class="dg-n corner">1</i><i class="dg-i i-server"></i><div class="dg-t"><b>Server</b><small>FEATURES_<wbr>LOCKED</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue"><i class="dg-n corner">2</i><i class="dg-i i-gear"></i><div class="dg-t"><b>Use</b><small>this page</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal"><i class="dg-n corner">3</i><i class="dg-i i-users"></i><div class="dg-t"><b>Who may use it</b><small>role groups</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-violet"><i class="dg-n corner">4</i><i class="dg-i i-shield"></i><div class="dg-t"><b>Inside</b><small>table rights etc.</small></div></div>
</div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-row">
<div class="dg-node c-green main"><i class="dg-i i-check"></i><div class="dg-t"><b>Allowed</b></div></div>
</div>
<figcaption>The server, Use on the site, who may use it, then the permissions inside the feature; only when all pass can it be used</figcaption>
</figure>

1. **The server**: the features in `EXMENT_FEATURES_LOCKED` cannot be used.
2. **Use on the site**: no one can use a feature that is off.
3. **Who may use it**: all users, or the users of the chosen role groups (system administrators always may).
4. **The settings of the feature itself**: the permissions of the tables for Studio, the permissions of a workspace for File sharing, and so on.

## For plugin developers
A plugin can register its own features and get a row on this page. A registered feature is off at first.

~~~php
use Exceedone\Exment\Services\Features;

// Register it, as in the constructor of the plugin class. The key starts with the uri of the plugin
Features::register('exment_groupware.mail', [
    'label' => 'Web mail',
    'endpoints' => ['plugins/exment_groupware/mail'],
]);

// Check it in the pages of the plugin
if (!Features::allowed('exment_groupware.mail')) {
    return Features::deny('exment_groupware.mail');
}
~~~

- The pages in `endpoints` show the messages above when the feature cannot be used.
- With `existing => true`, the feature stays on in the sites that had the plugin before (for a feature the plugin already had).
- With the key of another feature in `requires`, the feature cannot be used while that one is off.
- With a page of the manual (or an https:// URL) in `manual`, the row on this page and the help of its pages open it.

## Common problems
| Problem | Where to look |
| --- | --- |
| It is on, but it is not in the menu | Is "Show" under "Menu" on? Is the logged-in user among "Who may use it"? |
| It says "Not available in this environment" and cannot be changed | `EXMENT_FEATURES_LOCKED` in the `.env` of the server keeps it off. Ask the server administrator |
| Saving says "The form was cut on the way, so nothing was saved" | PHP's `max_input_vars` is too small ([Changing PHP settings](/additional_php_ini)) |
| A new version of an official plugin does not appear | It arrives when Exment is updated ([Updates and the bundled official plugins](/update?id=updates-and-the-bundled-official-plugins)) |

## Related
- [System setting](/system_setting)
- [Plugin](/plugin)
- [Role group](/role_group)
- [Menu](/menu)
