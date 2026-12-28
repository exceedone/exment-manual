# General affairs (Exment Plugin GA)
An official plugin that shows the deadlines of contracts and documents, inspection schedules and asset maintenance deadlines on one home. When Assets, Support Desk or Groupware is installed, it also shows ways to them. The data stays in normal Exment tables. It is free.

- Source code and description: [exceedone/exment-plugins (ga)](https://github.com/exceedone/exment-plugins/tree/main/ga)
- Name: Exment Plugin GA (General affairs). The internal name is `ExmentGA`.
- It is under development (0.1.0).

## What it can do
| Screen | What it can do |
| --- | --- |
| Home | Shows the contracts and documents ending within 90 days (not the ended ones), the inspections within 30 days, and the asset maintenance within 30 days, the late ones first, with how many days are left or how many days late |
| Number tiles | The numbers of items whose deadline is near or past |
| Ways in | Links to each table, and to Assets, Support Desk and Groupware |

Every table shows only the rows the person can see.

## Good for
- Companies where the general affairs people want to check, every morning on one screen, the deadlines of contracts, filings, inspections and asset maintenance.

## Flow of the work
<figure class="dg" data-dg="plugin_ga" role="group" aria-label="Flow of the work">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-user"></i>General affairs (every morning)</div><div class="dg-row">
<div class="dg-node c-blue sm main"><i class="dg-i i-home"></i><div class="dg-t"><b>Open the general affairs home</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-clock"></i><div class="dg-t"><b>Deal with late and near items</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-update"></i><div class="dg-t"><b>Update contracts, inspections, filings</b></div></div>
</div></div>
<div class="dg-foot box">Updates are made on the screens of the contract, general affairs and asset packs</div>
<figcaption>Flow of the work</figcaption>
</figure>

## Find by what you want to do
| What you want to do | Where to look |
| --- | --- |
| Put it in for the first time | [Install and first settings](/plugin_ga?id=Install-and-first-settings) |
| Deal with items near or past their date | [How to use](/plugin_ga?id=How-to-use) |
| Update, or undo | [Update and undo](/plugin_ga?id=Update-and-undo) |
| Something does not work | [FAQ](/plugin_ga?id=FAQ) |

## Requirements
- Exment 7.3.0 or later (PHP 8.2 or later)
- On the current Exment 7.3, it shows the asset maintenance of the [asset management pack](/pack_asset).

## Install and first settings
Note: being prepared for release. Once released, it is installed like the other official plugins, from "Free official plugins" of Feature Management or from [GitHub Releases](https://github.com/exceedone/exment-plugins/releases) ([Official plugins and packs](/plugin_official)).

1. In Feature Management, set the packs you use (contract management, general affairs, asset management) to "Use" ([Packs](/pack)). Put the general affairs people in the role group "General affairs" and the employees in "Staff". General affairs sees everything; staff see only what they are in charge of. The contract and general affairs packs are available from 8.0. With the current Exment 7.3, add the asset pack by choosing "Asset pack" on the [template screen](/template).
2. Install the plugin and turn on "General affairs app" in "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management" (off at first).
3. When an administrator opens the home of the app, the role groups of the pack that do not have the permission yet are shown, with a button [Give these role groups the permission] (administrators only). After you press it and confirm, the members of those role groups can use the app, and it is written to the operation log. To change it later, use the role group page. Only opening the home changes no permission.

![The permission button](img/plugin_apps/requests_r5-access-button.png)

## How to use
1. Open "General affairs" in the left menu.
2. In the tiles at the top of the home, see the numbers of late and near items.
3. Click a row of a list to open the screen of that contract, inspection or asset. When it is done, update its status or next date there.

![Home](img/plugin_apps/ga_home-ga.png)

## Update and undo
- Update to a new version from the notices in Feature Management ([Official plugins and packs](/plugin_official)).
- When you move to a version of Exment that adds tables or columns to a pack, add them with [Update the pack] in Feature Management ([Packs](/pack)). [Update the pack] is available from 8.0.

## FAQ
| Problem | Where to look |
| --- | --- |
| Contracts and inspections are not shown | On Exment 7.3, only asset maintenance is shown |
| Asset maintenance is not shown | Does the assets table have the column "Next maintenance"? |
| Staff cannot open the app | Did you press [Give these role groups the permission] on the home? |

## Related
- [Asset management pack](/pack_asset)
