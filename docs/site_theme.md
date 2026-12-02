# Site design (stage 1)
Tells apart the screens of the settings (the admin screens) and the screens used every day (the site screens). Then "Appearance" changes the look of the site screens in one place, as "Appearance" does in WordPress.  
This page is for system administrators.

Note: this feature is available in Exment v7.3.3 or later.  
Note: turn on "Site design (stage 1)" in Feature Management. It is off at first.

## What it is
Exment's screens are seen as two kinds.

| Kind | Screens, for example |
|---|---|
| Admin screens (settings) | Tables, columns, forms, plugins, backup, logs, Feature Management, Studio, system settings, users, roles, menu, operation log and so on |
| Site screens (every day) | Dashboard, data, search, notifications, plugin pages, file sharing, trash, views, workflow tasks, your own settings, API keys and so on |

The login, the API and public forms are in neither.

A theme changes only the site screens. The admin screens always keep Exment's look.

## Turning it on
1. In [Feature Management](/feature), set "Site design (stage 1)" to on.
2. "Appearance" appears at the end of the "Admin Setting" menu.

Turning it on does not change the look. The only change is that the left menu is split in two (see "The left menu" below). The look of the site screens changes when you choose a theme other than "Standard".

## The left menu
With the feature on, the left menu is split in two. The menu settings themselves do not change.

- The admin screens show only the items of the settings.
- The site screens show only the items of every day.
- Each item goes by its link (URL). The data of a table, links to other sites and plugin pages are on the site screens.
- A folder shows while one of its items is shown.
- At the bottom of the left menu, a link goes between the two:
  - On the site screens: "To the admin screens" (only for a user who may see a setting)
  - On the admin screens: "Back to the site"

### A folder you made
When you put items of every day and items of the settings together in a folder you made, those settings stay with the folder on the site screens. The place you gave them is kept.

The folders Exment makes ("Master", "Admin Setting" and so on) already mix settings and tables. Their items go by their links. An item moved out of a folder goes by its link too.

## Appearance > Theme
In "Admin Setting" > "Appearance" (the URL is `/appearance`), choose the theme of the site screens.

- The themes you can choose are listed. "Standard" is first.
- Each shows its name, description, parent theme and where it comes from.
- Press [Use] to use that theme.
- "Standard" is the look of Exment as it is. It adds nothing.
- A theme with files it may not use shows those files and cannot be chosen.
- When the chosen theme is gone, "Standard" is used.

Appearance also shows the current "Screen design" and "Colors". You still change them in [System settings](/system_setting).

### Where themes come from
| Place | Content |
|---|---|
| Bundled | The themes in Exment (for now only "Standard") |
| A folder on the server | The folders written in the setting `exment.site_theme_paths` |
| Plugins | Active plugins of the type "Theme" |

### Set by the server
When `EXMENT_SITE_THEME` is in the server's `.env`, the theme of that name is used, and this wins. Appearance shows that theme but cannot change it.

~~~
EXMENT_SITE_THEME=my-theme
~~~

## Making a theme (for developers)
A theme is only files, with no PHP class. Put these in one folder:

~~~
my-theme/
  theme.json
  views/
  assets/
~~~

| File | Content |
|---|---|
| `theme.json` | The theme's information (the table below) |
| `views/` | The views of the frame of the pages. Only the views below can be replaced |
| `assets/` | Images, CSS and so on |

### theme.json
| Key | Content |
|---|---|
| `name` | The theme's name (letters and numbers). This is also the name for `EXMENT_SITE_THEME` |
| `label` | The name shown on the screen |
| `description` | A description |
| `parent` | The name of the parent theme (for a child theme) |
| `variables` | CSS variables and their values |

~~~json
{
    "name": "my-theme",
    "label": "My theme",
    "description": "Makes the accent color green",
    "parent": "standard",
    "variables": {
        "--exm-ui-accent": "#0f766e"
    }
}
~~~

### Views a theme may replace
Only the views of the frame of the pages:

- `admin/index`
- `admin/partials/header`
- `admin/partials/sidebar`
- `admin/partials/menu`
- `admin/partials/footer`
- `exment/auth/layout`

A theme with any other view is not used, and this is written to the log.

### Child themes
Write the parent's name in `parent` to make a child theme.

- The child's views come first. What the child does not have comes from the parent.
- For CSS variables, the child's values win over the parent's.
- Up to 3 parents are followed. A loop of parents stops there.

### CSS variables
The modern design keeps its colors, fonts, spacing and corners in CSS variables. A theme gives them new values.

- Only `--exm-ui-*` and `--exm-grid-*` can be written. Other names are not used.
- These values are not used:
  - values with `;` `{` `}` `<` `>` `\`
  - values with a comment (`/*`)
  - values with `url(` or `expression(`
  - values longer than 200 characters
- The dark mode keeps its own values.
- The classic design has no CSS variables and does not change.

### Where a theme is used
Only on the site screens. Never on the admin screens, the API or the login. With the feature off, nowhere.

## Notes
- Only system administrators can open Appearance.
- Whatever theme you choose, the admin screens always keep Exment's look. If something goes wrong, you can go back from the settings.

## Related
- [Feature Management](/feature)
- [System settings](/system_setting)
- [Menu](/menu)
- [Plugin](/plugin)
