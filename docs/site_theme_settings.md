# Theme settings (company name, footer links and more)
Some themes let you change values such as the company name or the links of the footer from the screen.  
Note: available in Exment v8.0.0 and later. To use themes ("Appearance"), turn on "Site design" in Feature management.

## Setting them
1. Log in as a system administrator and open "Admin: Appearance" → "Appearance" (on a site updated from v7.3, "Settings: System" → "Appearance" until you arrange the menu into the groups of 8.0).
2. When the theme in use has values you can set, a "Theme settings" box appears.
3. Enter the values and press [Save].

The settings are saved for each theme. When you switch themes, that theme's settings are used.

### What you can enter
| Kind | How |
| --- | --- |
| One line of text | A company name, for example. Up to 200 characters |
| Several lines of text | Up to 2,000 characters |
| URL | Starting with `https://`, `http://` or `/` |
| Links | One per line, as "name \| URL". Up to 10 |

For safety, URLs starting with `javascript:` and the like, or with `//` (another site), are not saved.

## Example: the Corporate theme
The official theme "Corporate" lets you set:
- **Company name**: shown in the footer. When empty, the site name.
- **Footer links**: for example "Privacy policy \| https://example.com/privacy"

## For theme makers
Write the values that can be set in `settings` of the theme's `theme.json`.

~~~json
"settings": {
    "company_name": {"type": "text", "label": "Company name", "label_ja": "会社名", "default": ""},
    "footer_links": {"type": "links", "label": "Footer links", "label_ja": "フッターのリンク"}
}
~~~

- `type` is one of `text`, `textarea`, `url`, `links`. Names per language such as `label_ja` can be added, and `help` shows a description.
- A child theme takes the settings of its parent; one of the same name in the child is used.
- In a view, `\Exceedone\Exment\Services\Site\Theme::values()` gives the site name, the logos, the year and the theme settings. Always write the values with `{{ }}` (escaped).
