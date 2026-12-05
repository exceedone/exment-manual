# General affairs (Exment Plugin GA)
An official plugin that shows the deadlines of contracts and documents, inspection schedules and asset maintenance on one home, with ways to the assets, support desk and groupware apps when they are installed.

## Installing
Note: being prepared for release (0.1.0). Once released, it is installed like the other official plugins, from "Free official plugins" of Feature management or from [GitHub Releases](https://github.com/exceedone/exment-plugins/releases) ([Official plugins](/plugin_official)).

1. Install (from Exment 7.4) the template "General affairs pack" (Admin setting → "Templates"). Put general affairs in the role group "General affairs" and staff in "Staff": general affairs sees everything, staff only what they are in charge of. On Exment 7.3 there is no such pack, and the home shows the tables that are there (such as asset maintenance).
2. Install the plugin and turn on "General affairs app" in Admin setting → "Feature management" (off at first).
3. On the home of the app, administrators see the role groups of the pack that do not have the permission yet, with a button "Give these role groups the permission". After a confirmation, the members of those groups can use the app, and it is written to the operation log. Change it later on the page of the role group. Only opening the home changes nothing.

![The permission button](img/plugin_apps/requests_r5-access-button.png)

## Home
Contracts and documents ending within 90 days (not ended ones), inspections within 30 days, and asset maintenance within 30 days (when the column "Next maintenance" of [Assets](/plugin_assets) is there), the late ones first. Each table shows only the rows the person may see.

![Home](img/plugin_apps/ga_home-ga.png)
