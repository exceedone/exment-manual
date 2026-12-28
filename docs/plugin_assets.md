# Assets (Exment Plugin Assets)
An official plugin that turns the tables of the asset pack into one app: the numbers of assets, lending and returning, stocktakes (QR) and maintenance dates. The data stays in ordinary Exment tables, so their columns, views, permissions and API work as usual.

## Flow of the work
<figure class="dg" data-dg="plugin_assets" role="group" aria-label="Flow of the work">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-gear"></i>Admin</div><div class="dg-row">
<div class="dg-node c-blue sm main"><i class="dg-i i-zip"></i><div class="dg-t"><b>Add the asset pack</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-puzzle"></i><div class="dg-t"><b>Install, turn on "Asset app"</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-shield"></i><div class="dg-t"><b>Give the role groups access</b></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-user"></i>Users</div><div class="dg-row">
<div class="dg-node c-teal sm"><i class="dg-i i-search"></i><div class="dg-t"><b>Find an asset and lend it</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-back"></i><div class="dg-t"><b>Return it</b><small>(one button)</small></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-list"></i>Stocktake</div><div class="dg-row">
<div class="dg-node c-green sm"><i class="dg-i i-play"></i><div class="dg-t"><b>Start a stocktake</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green sm"><i class="dg-i i-phone"></i><div class="dg-t"><b>Read the QR and record</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green sm"><i class="dg-i i-help"></i><div class="dg-t"><b>Set the rest to "Not found"</b></div></div>
</div></div>
<figcaption>Flow of the work</figcaption>
</figure>

## Installing
Note: being prepared for release (0.1.0). Once released, it is installed like the other official plugins, from "Free official plugins" of Feature management or from [GitHub Releases](https://github.com/exceedone/exment-plugins/releases) ([Official plugins](/plugin_official)).

1. Install the template "Asset pack" ("Settings: Data & Screens" → "Templates"). Put asset managers in the role group "Asset managers" and the users in "Asset users".
2. Install the plugin and turn on "Asset app" in "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature management" (off at first).
3. On the home of the app, administrators see the role groups of the pack that do not have the permission yet, with a button "Give these role groups the permission". After a confirmation, the members of those groups can use the app, and it is written to the operation log. Change it later on the page of the role group. Only opening the home changes nothing.

![The permission button](img/plugin_apps/requests_r5-access-button.png)

## Home
The number of assets (not disposed), by status, late lendings, lendings due within 7 days, maintenance due within 30 days, and what you borrow. Only the rows the person may see are counted.

![Home](img/plugin_apps/assets_1-home.png)

## Lending and returning
Find an asset that can be lent (in stock or in use) by its number or name and lend it with the borrower and the due date: the asset becomes "lent" and its user the borrower. Returning is one button: the asset goes back to "in stock". Only those who may edit both the assets and the lendings can lend and return.

![Lending and returning](img/plugin_apps/assets_2-lend-return.png)

## Stocktakes
Start a stocktake and record each asset as found, missing or damaged, by typing its number or reading a QR label or a barcode. On a phone, use "Read with the camera" (supported browsers) or read the QR label with the camera of the phone and record from the page of the asset. "Record the rest as missing" finishes it.

![Stocktake](img/plugin_apps/assets_5-stocktake.png)

## QR labels
Labels with a QR code that opens the page of the asset, its number and name, up to 200 at a time.

![QR labels](img/plugin_apps/assets_7-labels.png)

## Maintenance dates
The asset pack has no maintenance column. An administrator presses 'Add the column "Next maintenance"' on the home to add a date column to the assets (a column of that name that is there is used).
