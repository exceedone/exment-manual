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
```
Every morning: open the general affairs home → deal with the late and near items from the top
  → update contracts on the screens of the contract management pack, inspections and filings on the general affairs pack, maintenance on the asset management pack
```

## Requirements
- Exment 7.3.0 or later (PHP 8.2 or later)
- Contracts and documents are tables of the [contract management pack](/pack_contract), inspection schedules of the [general affairs pack](/pack_general) (both Exment 7.4), and asset maintenance of the [asset management pack](/pack_asset). On Exment 7.3, only the tables that are there (such as asset maintenance) are shown.

## Install and first settings
Note: being prepared for release. Once released, it is installed like the other official plugins, from "Free official plugins" of Feature Management or from [GitHub Releases](https://github.com/exceedone/exment-plugins/releases) ([Official plugins and packs](/plugin_official)).

1. In Feature Management, set the packs you use (contract management, general affairs, asset management) to "Use" ([Packs](/pack)). Put the general affairs people in the role group "General affairs" and the employees in "Staff". General affairs sees everything; staff see only what they are in charge of.
2. Install the plugin and turn on "General affairs app" in "Admin Setting" → "Feature Management" (off at first).
3. When an administrator opens the home of the app, the role groups of the pack that do not have the permission yet are shown, with a button [Give these role groups the permission] (administrators only). After you press it and confirm, the members of those role groups can use the app, and it is written to the operation log. To change it later, use the role group page. Only opening the home changes no permission.

![The permission button](img/plugin_apps/requests_r5-access-button.png)

## How to use
1. Open "General affairs" in the left menu.
2. In the tiles at the top of the home, see the numbers of late and near items.
3. Click a row of a list to open the screen of that contract, inspection or asset. When it is done, update its status or next date there.

![Home](img/plugin_apps/ga_home-ga.png)

## Update and undo
- Update to a new version from the notices in Feature Management ([Official plugins and packs](/plugin_official)).
- When you move to a version of Exment that adds tables or columns to a pack, add them with [Update the pack] in Feature Management ([Packs](/pack)).

## FAQ
| Problem | Where to look |
| --- | --- |
| Contracts and inspections are not shown | Is it Exment 7.4, with the contract management pack and the general affairs pack added? On Exment 7.3, only asset maintenance is shown |
| Asset maintenance is not shown | Does the assets table have the column "Next maintenance"? |
| Staff cannot open the app | Did you press [Give these role groups the permission] on the home? |

## Related
- [Contract management pack](/pack_contract)
- [General affairs pack](/pack_general)
- [Asset management pack](/pack_asset)
