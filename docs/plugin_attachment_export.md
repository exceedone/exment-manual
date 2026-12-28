# Attachment export (ExmentAttachmentExport, official plugin)
A plugin that downloads, as one zip, the attachments of the data shown in a data list. It is free.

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
<svg class="flow" viewBox="0 0 760 174" role="img" aria-label="Flow of the work">
<title>Install theplugin → Choose thetables → Narrow downthe list → [Download theattachments as zip] → Check the countin _README.txt</title>
<defs><marker id="nf1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="38">System</text>
<text class="left" x="18" y="56">admin</text>
<rect class="box main" x="160" y="22" width="150" height="50" rx="8"/>
<text x="235" y="38" style="font-size:13px">Install the</text>
<text x="235" y="56" style="font-size:13px">plugin</text>
<rect class="box" x="340" y="22" width="150" height="50" rx="8"/>
<text x="415" y="38" style="font-size:13px">Choose the</text>
<text x="415" y="56" style="font-size:13px">tables</text>
<path class="line" marker-end="url(#nf1)" d="M310 47H338"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">Users</text>
<rect class="box" x="160" y="100" width="150" height="50" rx="8"/>
<text x="235" y="116" style="font-size:13px">Narrow down</text>
<text x="235" y="134" style="font-size:13px">the list</text>
<rect class="box" x="340" y="100" width="150" height="50" rx="8"/>
<text x="415" y="116" style="font-size:13px">[Download the</text>
<text x="415" y="134" style="font-size:13px">attachments as zip]</text>
<path class="line" marker-end="url(#nf1)" d="M310 125H338"/>
<rect class="box" x="520" y="100" width="150" height="50" rx="8"/>
<text x="595" y="116" style="font-size:13px">Check the count</text>
<text x="595" y="134" style="font-size:13px">in _README.txt</text>
<path class="line" marker-end="url(#nf1)" d="M490 125H518"/>
<path class="line" marker-end="url(#nf1)" d="M415 72V86H235V98"/>
</svg>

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
