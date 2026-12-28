# Assets (Exment Plugin Assets)
An official plugin that turns the tables of the asset pack into one app: the numbers of assets, lending and returning, stocktakes (QR) and maintenance dates. The data stays in ordinary Exment tables, so their columns, views, permissions and API work as usual.

## Flow of the work
<svg class="flow" viewBox="0 0 760 252" role="img" aria-label="Flow of the work">
<title>Add theasset pack → Install, turn on&quot;Asset app&quot; → Give the rolegroups access → Find an assetand lend it → Return it(one button) → Start astocktake → Read the QRand record → Set the restto &quot;Not found&quot;</title>
<defs><marker id="nf0" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">Admin</text>
<rect class="box main" x="160" y="22" width="150" height="50" rx="8"/>
<text x="235" y="38" style="font-size:13px">Add the</text>
<text x="235" y="56" style="font-size:13px">asset pack</text>
<rect class="box" x="340" y="22" width="150" height="50" rx="8"/>
<text x="415" y="38" style="font-size:13px">Install, turn on</text>
<text x="415" y="56" style="font-size:13px">&quot;Asset app&quot;</text>
<path class="line" marker-end="url(#nf0)" d="M310 47H338"/>
<rect class="box" x="520" y="22" width="150" height="50" rx="8"/>
<text x="595" y="38" style="font-size:13px">Give the role</text>
<text x="595" y="56" style="font-size:13px">groups access</text>
<path class="line" marker-end="url(#nf0)" d="M490 47H518"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">Users</text>
<rect class="box" x="160" y="100" width="150" height="50" rx="8"/>
<text x="235" y="116" style="font-size:13px">Find an asset</text>
<text x="235" y="134" style="font-size:13px">and lend it</text>
<rect class="box" x="340" y="100" width="150" height="50" rx="8"/>
<text x="415" y="116" style="font-size:13px">Return it</text>
<text x="415" y="134" style="font-size:13px">(one button)</text>
<path class="line" marker-end="url(#nf0)" d="M310 125H338"/>
<rect class="box group" x="6" y="170" width="748" height="66" rx="10"/>
<text class="left" x="18" y="203">Stocktake</text>
<rect class="box" x="160" y="178" width="150" height="50" rx="8"/>
<text x="235" y="194" style="font-size:13px">Start a</text>
<text x="235" y="212" style="font-size:13px">stocktake</text>
<rect class="box" x="340" y="178" width="150" height="50" rx="8"/>
<text x="415" y="194" style="font-size:13px">Read the QR</text>
<text x="415" y="212" style="font-size:13px">and record</text>
<path class="line" marker-end="url(#nf0)" d="M310 203H338"/>
<rect class="box" x="520" y="178" width="150" height="50" rx="8"/>
<text x="595" y="194" style="font-size:13px">Set the rest</text>
<text x="595" y="212" style="font-size:13px">to &quot;Not found&quot;</text>
<path class="line" marker-end="url(#nf0)" d="M490 203H518"/>
<path class="line" marker-end="url(#nf0)" d="M595 72V86H235V98"/>
<path class="line" marker-end="url(#nf0)" d="M415 150V164H235V176"/>
</svg>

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
