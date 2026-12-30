# Corporate theme (ExmentThemeCorporate, official plugin)
A look of the site (theme) for company sites and internal portals. It is free.

Note: being prepared for release (0.1.0). Once released, it is installed like the other official plugins, from "Free official plugins" of Feature Management or from [GitHub Releases](https://github.com/exceedone/exment-plugins/releases) ([Official plugins and packs](/plugin_official)).

- Name: Exment Plugin Theme Corporate (Corporate). The internal name is `ExmentThemeCorporate`, and the type is theme.
- Source code: [exceedone/exment-plugins (theme-corporate)](https://github.com/exceedone/exment-plugins/tree/main/theme-corporate)
- It is under development (0.1.0).

## What it can do
- A dark blue color, a navy left menu, and a white header with a thin line in the accent color.
- A company footer: the site name, the year and links (`settings.footer_links` in `theme.json`).
- A login screen in 2 columns: a picture on the left, the input on the right. On a phone, the picture becomes a band at the top.
- The colors of the theme are kept in dark mode too.

## Flow of the work
<figure class="dg" data-dg="plugin_theme_corporate" role="group" aria-label="Flow of the work">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-gear"></i>System admin</div><div class="dg-row">
<div class="dg-node c-blue sm main"><i class="dg-i i-puzzle"></i><div class="dg-t"><b>Install the plugin</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-window"></i><div class="dg-t"><b>Choose Corporate in "Appearance"</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-pencil"></i><div class="dg-t"><b>Change colors, links (if needed)</b></div></div>
</div></div>
<div class="dg-foot box">To change colors or links, put in again a zip with theme.json and so on changed</div>
<figcaption>Flow of the work</figcaption>
</figure>

## Requirements
- Exment 7.3.3 or later, with "Split the menu into work and admin" turned on in Feature Management.

## Install
1. Install the plugin ([Official plugins and packs](/plugin_official)).
2. In "Appearance", choose "Corporate".

## What you can change
| File | Contents |
| --- | --- |
| `theme.json` | The base theme (standard), colors (`variables`), style sheets (`css`), footer links (`settings`) |
| `views/admin/partials/footer.blade.php` | The company footer |
| `assets/corporate.css` | The header, left menu, footer and login screen |
| `assets/login.svg` | The picture of the login screen |

To fit the colors and links to your company, change these files and install the zip again.

## Related
- [Official plugins and packs](/plugin_official)
