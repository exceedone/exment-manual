# Attachment export (ExmentAttachmentExport, official plugin)
A plugin that downloads, as one zip, the attachments of the data shown in a data list. It is free.

Note: being prepared for release (0.1.0). Once released, it is installed like the other official plugins, from "Free official plugins" of Feature Management or from [GitHub Releases](https://github.com/exceedone/exment-plugins/releases) ([Official plugins and packs](/plugin_official)).

- Name: Exment Plugin Attachment Export (download the attachments at once). The internal name is `ExmentAttachmentExport`, and the type is export.
- Source code: [exceedone/exment-plugins (attachment-export)](https://github.com/exceedone/exment-plugins/tree/main/attachment-export)
- It is under development (0.1.0).

## What it can do
- Puts into one zip the attachments of the data, and the files of the file and image columns, of the data filtered in the list (as filtered by the view and the search).
- Inside the zip, there is a folder for each data (`label_ID/`). When the same folder has files of the same name, a number is added (`a (2).pdf`). `_README.txt` has the number and size of the files.
- Only the files of the data the person can see are put in.

## Good for
- Companies that want to take out or hand over, at once, the documents attached to data such as deals, contracts and requests (for audits, handovers or giving them to customers).

## Flow of the work
<figure class="dg" data-dg="plugin_attachment_export" role="group" aria-label="Flow of the work">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-gear"></i>System admin</div><div class="dg-row">
<div class="dg-node c-blue sm main"><i class="dg-i i-puzzle"></i><div class="dg-t"><b>Install the plugin</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-table"></i><div class="dg-t"><b>Choose the tables</b></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-user"></i>Users</div><div class="dg-row">
<div class="dg-node c-teal sm"><i class="dg-i i-search"></i><div class="dg-t"><b>Narrow down the list</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-zip"></i><div class="dg-t"><b>[Download the attachments as zip]</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-check"></i><div class="dg-t"><b>Check the count in _README.txt</b></div></div>
</div></div>
<figcaption>Flow of the work</figcaption>
</figure>

## Requirements
- Exment 7 (PHP 8.2 or later, the zip extension of PHP)

## Install and settings
1. Install the plugin ([Official plugins and packs](/plugin_official)). On Exment SaaS, install it from the market.
2. In "Settings: System" ("Admin Setting" on sites used since older versions) → "Plugin" → this plugin, choose the tables to use it with (`target_tables`).

| Setting | Default | Contents |
| --- | --- | --- |
| Most files in one zip (`max_files`) | 2000 | Over this, the zip stops there, and it is written in `_README.txt` |
| Largest size of one zip (MB) (`max_megabytes`) | 1024 | The zip is made up to this size in a temporary place on the server |

## How to use
1. In the list of the table, filter to the data you want.
2. Press "Import/Export" → [Download the attachments as a zip].
3. Open the zip, and check the number and size in `_README.txt`.

## FAQ
| Problem | Where to look |
| --- | --- |
| The button is not shown | Did you choose the table in the settings of the plugin? |
| Only part of the files are in it | It stopped at a limit (written in `_README.txt`). Filter the list and download in parts |
| Files in cloud storage (S3) | They are copied to a temporary place only while the zip is made, and deleted when it is done |

## Related
- [Data import and export](/data_import_export)
- [Official plugins and packs](/plugin_official)
