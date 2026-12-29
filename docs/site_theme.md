# Site design (Appearance and themes)
This feature separates the screens for settings (the admin screens) from the screens used in daily work (the site screens), and lets you set the look of the site screens in one place, "Appearance".  
This page is for system administrators and for developers who make themes.

※This feature is available in Exment v7.3.3 and later.  
※Set "Split the menu into work and admin" to "Use" in [Feature management](/feature). It is off at first.

| What you want to do | Where to look |
|---|---|
| Turn the feature on | [Getting started](#getting-started) |
| Understand how the left menu is split | [Left menu](#left-menu) |
| Change the theme of the site screens | [Appearance: Theme](#appearance-theme) |
| Change the logos, the skin or the screen design | [Appearance: Screen design and colors](#appearance-screen-design-and-colors) |
| Use the official theme "Corporate" | [Official theme Corporate](#official-theme-corporate) |
| Make a theme for your company | [Making a theme (for developers)](#making-a-theme-for-developers) |

## Overview
Exment's screens are handled in two groups.

| Group | Main screens |
|---|---|
| Admin screens (settings) | Tables, columns, forms, plugins, backup, logs, Feature management, Studio, system settings, users, role groups, menu, operation log and so on |
| Site screens (daily work) | Dashboard, data, search, notifications, plugin pages, file sharing, trash, views, workflow tasks, each user's own settings, API keys and so on |

The login page, the API and public forms belong to neither group.

A theme is applied to the site screens only (the login page also gets the theme's colors and stylesheets). The admin screens keep Exment's standard look whatever theme is chosen, so you can always go back from the admin screens if a theme causes a problem.

## Getting started
1. In [Feature management](/feature), set "Split the menu into work and admin" to "Use".
2. "Appearance" is added at the end of "Settings: System" ("Admin Setting" on sites used since older versions) in the left menu (URL `/appearance`).

![Feature management: "Split the menu into work and admin"](img/site_theme/feature_site_design.png)

Turning the feature on does not change the look. The only change is that the left menu is split in two (see "Left menu" below). The look of the site screens changes when you choose a theme other than "Standard".

> ※On a site whose menu was arranged in the standard order, "Admin Setting" may be named "Settings: System".

## Left menu
With the feature on, the left menu is split in two. The menu settings themselves are not changed.

![The left menu of the site](img/site_theme/menu_site.png)

![The left menu of the admin screens](img/site_theme/menu_admin.png)

- The admin screens show only the items of the settings.
- The site screens show only the items used in daily work.
- Items are sorted by the URL they link to. Table data, links to other sites and plugin pages are shown on the site screens.
- A folder is shown when at least one of its items is shown.
- At the bottom of the left menu, a link between the two is shown.
  - Site screens: "To the admin screens" (only for users who can view at least one setting screen)
  - Admin screens: "Back to the site"

### Folders you made
If you put items of daily work and items of the settings together in a folder you made, those setting items are shown on the site screens together with the folder. Where you put them is kept.

The folders Exment makes from the start ("Manage Master", "Admin Setting" and so on) already mix settings and tables. Items in these folders, and items moved out of a folder, are sorted by the URL they link to.

## Appearance: Theme
Choose the theme of the site screens in "Settings: System" ("Admin Setting" on sites used since older versions) → "Appearance" → "Theme".

![Appearance: Theme](img/site_theme/appearance_theme.png)

- The themes you can choose are listed. The first row is "Standard".
- For each theme, its name, description, parent theme and source ("Bundled", "Folder of the server" or "Plugin") are shown.
- Click [Use] to apply the theme. The theme applied now is marked "In use".
- "Standard" is the current look of Exment. It adds no view and no style.
- A theme with views that may not be replaced shows "Cannot be used: it puts in place views it may not" with the views, and cannot be chosen.
- If the theme in use is removed, "Standard" is used.
- Click [Make a child theme] to download a child theme of that theme as a zip file (see [Child themes](#child-themes)).

### Sources of themes
Themes are read from the following places.

| Source | Contents |
|---|---|
| Bundled | Themes bundled with Exment (only "Standard" for now) |
| Folder of the server | Folders set in `site_theme_paths` of the configuration file `config/exment.php` |
| Plugin | Enabled plugins of the type "Theme" |

### Fixing the theme on the server
If you set `EXMENT_SITE_THEME` in `.env`, the theme of that name is used. It takes priority over the screen. Appearance shows that theme, but it cannot be changed on the screen.

~~~
EXMENT_SITE_THEME=ExmentThemeCorporate
~~~

### Warning after an update of Exment
If an update of Exment changed a view of Exment that a theme's replaced view was made from, "An update of Exment changed the views this theme was made from (check whether the theme needs the change)" is shown under the theme's description, with the views.  
The theme can still be used. The theme's developer should check the changed views of Exment and apply the change to the theme if needed (see `based_on` of `theme.json`).

## Appearance: Screen design and colors
With the feature on, the following settings of the look of the site are changed in "Screen design and colors" of "Appearance", not in the [system settings](/system_setting).

![Appearance: Screen design and colors](img/site_theme/appearance_design.png)

- Site logo
- Site logo (small)
- Site favicon (ico)
- Site skin
- Site menu layout
- Screen design

The values are the same settings as in the system settings. They are kept when you turn the feature on or off.  
While the feature is on, the system settings screen shows "The logos, the favicon, the colors, the layout and the screen design are changed on Appearance.", and saving the system settings does not change these values.

The background color and image of the login page are still changed in the [login settings](/login_setting). "Login page" in Appearance has a link to the login settings.

## Official theme Corporate
A theme plugin provided by Kajitori (plugin name `ExmentThemeCorporate`). It gives the site the look of a company site or an internal portal.

![The dashboard with Corporate](img/site_theme/corporate_dashboard.png)

![The login page with Corporate](img/site_theme/corporate_login.png)

![The dashboard with Corporate (smartphone)](img/site_theme/corporate_dashboard_phone.png)

- Deep blue colors
- A navy left menu and a white header
- A footer with the site name, the year and links
- A login page in two columns (a picture on the left, the form on the right; on a phone, the picture is a band at the top)
- In dark mode, the colors of the dark mode are used

### How to use it
1. Turn on "Split the menu into work and admin".
2. Upload the theme plugin (zip file) on the [plugin](/plugin) screen.
3. In "Theme" of "Appearance", click [Use] for "企業 (Corporate)".

The links of the footer are set in `settings.footer_links` of the theme's `theme.json`.

## Making a theme (for developers)
A theme is a plugin made of files only, with no PHP class. Put the following in one folder.

~~~
my-theme/
  config.json      (when uploaded as a plugin; plugin_type is theme)
  theme.json
  views/
  assets/
~~~

| File | Contents |
|---|---|
| `config.json` | The plugin information. Set `"plugin_type": "theme"` |
| `theme.json` | The theme information (table below) |
| `views/` | The views of the frame of the screen. Only the listed views can be replaced |
| `assets/` | Stylesheets, images and fonts |

### theme.json
| Item | Contents |
|---|---|
| `name` | The name of the theme (letters, digits, `_` and `-`, up to 64 characters). Use this name in `EXMENT_SITE_THEME` too |
| `label` | The name shown on the screen |
| `description` | Description |
| `parent` | The name of the parent theme (for a child theme) |
| `variables` | CSS variables and their values |
| `css` | The stylesheets to load: `.css` files, as paths under `assets/` |
| `based_on` | The sha256 of the views of Exment that the replaced views were made from. Filled in automatically in a downloaded child theme |
| `settings` | Settings of the theme itself (e.g. `footer_links` of "Corporate") |

~~~json
{
    "name": "my-theme",
    "label": "Our theme",
    "description": "Makes the accent color green",
    "parent": "standard",
    "variables": {
        "--exm-ui-accent": "#0f766e"
    },
    "css": ["style.css"]
}
~~~

### Views that can be replaced
Only the views of the frame of the screen can be replaced.

- `admin/index`
- `admin/partials/header`
- `admin/partials/sidebar`
- `admin/partials/menu`
- `admin/partials/footer`
- `exment/auth/layout`

A theme with any other view is not applied, and this is written to the log.

### assets (stylesheets, images, fonts)
- The files in `assets/` are served at `(Exment URL)/theme-assets/(theme name)/(path)`. Because the login page uses them, users who are not logged in can get them too.
- Only `.css`, images (`.png` `.jpg` `.jpeg` `.gif` `.webp` `.svg`) and fonts (`.woff2` `.woff`) are served. JavaScript and HTML are not.
- Only the files of the theme in use (and its parents) are served.
- The stylesheets in `css` of `theme.json` are loaded after the styles of the modern design and the CSS variables of the theme. The stylesheets of the parent theme are loaded first.

### Child themes
A theme with the name of a parent theme in `parent` is a child theme.

- The views of the child theme come first. Views the child theme does not have come from the parent theme.
- For the CSS variables, the child's values override the parent's.
- Parents are followed up to 3 levels. If the parents loop, it stops there.

[Make a child theme] in "Appearance" downloads the template of a child theme as a zip file (nothing is written on the server). The zip file has `config.json`, `theme.json` (with `based_on`), `assets/style.css` and `README.md`. Change it, then upload it on the [plugin](/plugin) screen.

### Checks on upload
A theme plugin is checked before it is installed. If there is a problem, it is not installed and the problems are shown.

- `theme.json` exists and can be read as JSON
- `name` and `parent` are names
- It has no view that may not be replaced
- `css` is a list of `.css` files in `assets/`
- `variables` has no variable or value that cannot be used

![What is shown when a theme with a problem is uploaded](img/site_theme/upload_check.png)

### CSS variables
The modern design keeps its colors, fonts, spacing and corner radius in CSS variables. A theme changes their values.

- Only `--exm-ui-*` and `--exm-grid-*` can be set. Other names are not used.
- The following values are not used:
  - values with `;` `{` `}` `<` `>` `\`
  - values with a comment (`/*`)
  - values with `url(` or `expression(`
  - values longer than 200 characters
- In dark mode, the values of the dark mode are used (also when the dark mode follows the OS setting).
- The classic design has no CSS variables, so the variables change nothing there.

### based_on (following updates of Exment)
In `based_on`, set for each replaced view the sha256 of the view of Exment it was made from (one or several).  
When an update of Exment changes such a view, a warning is shown in "Appearance". After applying the change to the theme, set the new sha256 in `based_on`. Views without `based_on` are not compared.

### Where a theme is applied
A theme is applied to the site screens and the login page only. It is not applied to the admin screens, the API and so on. With "Split the menu into work and admin" set to "Do not use", it is applied nowhere.

## Notes
- Only system administrators can use "Appearance".
- The admin screens keep Exment's standard look whatever theme is chosen.

## Related items
- [Feature management](/feature)
- [System setting](/system_setting)
- [Menu](/menu)
- [Plugin](/plugin)
- [Configuration values](/config)
