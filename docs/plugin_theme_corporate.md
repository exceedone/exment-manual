# Corporate theme (ExmentThemeCorporate, official plugin)
A look of the site (theme) for company sites and internal portals. It is free.

- Name: Exment Plugin Theme Corporate (Corporate). The internal name is `ExmentThemeCorporate`, and the type is theme.
- Source code: [exceedone/exment-plugins (theme-corporate)](https://github.com/exceedone/exment-plugins/tree/main/theme-corporate)
- It is under development (0.1.0).

## What it can do
- A dark blue color, a navy left menu, and a white header with a thin line in the accent color.
- A company footer: the site name, the year and links (`settings.footer_links` in `theme.json`).
- A login screen in 2 columns: a picture on the left, the input on the right. On a phone, the picture becomes a band at the top.
- The colors of the theme are kept in dark mode too.

## Flow of the work
<svg class="flow" viewBox="0 0 760 122" role="img" aria-label="Flow of the work">
<title>Install theplugin → Choose Corporatein &quot;Appearance&quot; → Change colors,links (if needed)</title>
<defs><marker id="nf2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="38">System</text>
<text class="left" x="18" y="56">admin</text>
<rect class="box main" x="160" y="22" width="150" height="50" rx="8"/>
<text x="235" y="38" style="font-size:13px">Install the</text>
<text x="235" y="56" style="font-size:13px">plugin</text>
<rect class="box" x="340" y="22" width="150" height="50" rx="8"/>
<text x="415" y="38" style="font-size:13px">Choose Corporate</text>
<text x="415" y="56" style="font-size:13px">in &quot;Appearance&quot;</text>
<path class="line" marker-end="url(#nf2)" d="M310 47H338"/>
<rect class="box" x="520" y="22" width="150" height="50" rx="8"/>
<text x="595" y="38" style="font-size:13px">Change colors,</text>
<text x="595" y="56" style="font-size:13px">links (if needed)</text>
<path class="line" marker-end="url(#nf2)" d="M490 47H518"/>
<text class="sub" x="380" y="108">To change colors or links, put in again a zip with theme.json and so on changed</text>
</svg>

## Requirements
- Exment 7.3.3 or later, with "Site design (stage 1)" turned on in Feature Management.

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
