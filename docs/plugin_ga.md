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
<svg class="flow" viewBox="0 0 760 122" role="img" aria-label="Flow of the work">
<title>Open the generalaffairs home → Deal with lateand near items → Update contracts,inspections, filings</title>
<defs><marker id="wf4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="38">General affairs</text>
<text class="left" x="18" y="56">(every morning)</text>
<rect class="box main" x="160" y="22" width="150" height="50" rx="8"/>
<text x="235" y="38" style="font-size:13px">Open the general</text>
<text x="235" y="56" style="font-size:13px">affairs home</text>
<rect class="box" x="340" y="22" width="150" height="50" rx="8"/>
<text x="415" y="38" style="font-size:13px">Deal with late</text>
<text x="415" y="56" style="font-size:13px">and near items</text>
<path class="line" marker-end="url(#wf4)" d="M310 47H338"/>
<rect class="box" x="520" y="22" width="150" height="50" rx="8"/>
<text x="595" y="38" style="font-size:13px">Update contracts,</text>
<text x="595" y="56" style="font-size:13px">inspections, filings</text>
<path class="line" marker-end="url(#wf4)" d="M490 47H518"/>
<text class="sub" x="380" y="108">Updates are made on the screens of the contract, general affairs and asset packs</text>
</svg>

## Find by what you want to do
| What you want to do | Where to look |
| --- | --- |
| Put it in for the first time | [Install and first settings](/plugin_ga?id=Install-and-first-settings) |
| Deal with items near or past their date | [How to use](/plugin_ga?id=How-to-use) |
| Manage contracts | [Contract management pack](/pack_contract) |
| Manage inspections, filings, bookings | [General affairs pack](/pack_general) |
| Update, or undo | [Update and undo](/plugin_ga?id=Update-and-undo) |
| Something does not work | [FAQ](/plugin_ga?id=FAQ) |

## Requirements
- Exment 7.3.0 or later (PHP 8.2 or later)
- Contracts and documents are tables of the [contract management pack](/pack_contract), inspection schedules of the [general affairs pack](/pack_general) (both Exment 7.4), and asset maintenance of the [asset management pack](/pack_asset). On Exment 7.3, only the tables that are there (such as asset maintenance) are shown.

## Install and first settings
Note: being prepared for release. Once released, it is installed like the other official plugins, from "Free official plugins" of Feature Management or from [GitHub Releases](https://github.com/exceedone/exment-plugins/releases) ([Official plugins and packs](/plugin_official)).

1. In Feature Management, set the packs you use (contract management, general affairs, asset management) to "Use" ([Packs](/pack)). Put the general affairs people in the role group "General affairs" and the employees in "Staff". General affairs sees everything; staff see only what they are in charge of.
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
