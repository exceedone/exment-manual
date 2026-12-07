# Assets (Exment Plugin Assets)
An official plugin that turns the tables of the asset pack into one app: the numbers of assets, lending and returning, stocktakes (QR) and maintenance dates. The data stays in ordinary Exment tables, so their columns, views, permissions and API work as usual.

## Installing
Note: being prepared for release (0.1.0). Once released, it is installed like the other official plugins, from "Free official plugins" of Feature management or from [GitHub Releases](https://github.com/exceedone/exment-plugins/releases) ([Official plugins](/plugin_official)).

1. Install the template "Asset pack" (Admin setting → "Templates"). Put asset managers in the role group "Asset managers" and the users in "Asset users".
2. Install the plugin and turn on "Asset app" in Admin setting → "Feature management" (off at first).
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
