# File sharing
Share folders and files in a workspace per team, with permissions per folder, versions, previews and a trash. It works like a document library of Box or SharePoint.  
The files are kept where Exment keeps its files (local, S3, Azure, FTP and so on, as set now).

This page is for system administrators who start using file sharing, and for people who use workspaces.

Note: This feature is available in Exment v7.2.1 or later.

<svg class="flow" viewBox="0 0 760 230" role="img" aria-label="Workspaces, folders, files and permissions">
<title>A workspace has members and permissions; folders and files take the permissions of their parent; stopping inheritance gives a folder its own permissions; share links give files to people outside</title>
<defs><marker id="fs1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box main" x="10" y="20" width="220" height="90" rx="8"/><text x="120" y="46">Workspace</text><text class="sub" x="120" y="70">members (users, organizations)</text><text class="sub" x="120" y="90">view, upload, edit, manage</text>
<rect class="box" x="290" y="20" width="200" height="80" rx="8"/><text x="390" y="46">Folder</text><text class="sub" x="390" y="72">takes the parent's permissions</text>
<rect class="box" x="550" y="20" width="200" height="80" rx="8"/><text x="650" y="46">File</text><text class="sub" x="650" y="72">versions, check-out, preview</text>
<rect class="box" x="290" y="140" width="200" height="70" rx="8"/><text x="390" y="164">Stop inheriting</text><text class="sub" x="390" y="188">own permissions for it</text>
<rect class="box group" x="550" y="140" width="200" height="70" rx="8"/><text x="650" y="164">External share link</text><text class="sub" x="650" y="188">expiry and password</text>
<path class="line" marker-end="url(#fs1)" d="M230 60H288"/>
<path class="line" marker-end="url(#fs1)" d="M490 60H548"/>
<path class="line" marker-end="url(#fs1)" d="M390 100V138"/>
<path class="line" marker-end="url(#fs1)" d="M650 100V138"/>
</svg>

## Getting started
File sharing is off at first. When a system administrator turns "File sharing" on in "Settings: System" ("Admin Setting" on sites used since older versions) → "[Feature Management](/feature)", "File sharing" appears in the side menu. Who may use it (role groups) is also chosen in Feature Management.

![A workspace (Japanese screen)](ja/img/file_server/file_server_workspace.png)

## Workspaces
A workspace is where a team keeps its files (a site in SharePoint).

- Make one with "New workspace". The user who makes it becomes its manager. Who may make workspaces is set with `EXMENT_FILE_SERVER_WORKSPACE_CREATE` in `.env` (`admin`: system administrators only, `all`: everyone).
- In "Workspace settings", decide:

| Item | Content |
| --- | --- |
| Name, description | The name and description of the workspace. |
| Members | Users and organizations with their permission (View, Upload, Edit, Manage). At least one manager is needed. |
| Space limit (GB) | Empty for no limit. Older versions and the trash count too. |
| Days in the trash | Files are deleted for good after these days. 0 keeps them until they are deleted by hand. |
| Versions kept | How many older versions of a file are kept. |
| Columns (metadata) | Columns for the files of this workspace. See "Columns (metadata)" below. |

The top shows the workspaces you can open, "Favorites", "Files changed lately" and "Shared with me".

## Folders and files
- Use "New folder", "Upload files", "Upload a folder", or drag and drop. Large files are sent in parts, so an upload that breaks off goes on from where it stopped.
- A file or folder can be renamed, moved, copied, downloaded (several as a ZIP), deleted and added to favorites.
- Deleted items go to the "Trash", where they can be restored ("Restore") or deleted for good ("Delete for good").

![Inside a folder (Japanese screen)](ja/img/file_server/file_server_folder.png)

## Permissions
There are four permissions. A higher one can do all that the lower ones can.

| Permission | What it allows |
| --- | --- |
| View | See and download |
| Upload | Add files |
| Edit | Rename, move, delete, upload new versions, make share links |
| Manage | Change permissions, discard a check out, approve |

- Folders and files take the permissions of their parent folder (or the workspace).
- "Stop inheriting permissions" gives a folder or file permissions of its own; "Inherit permissions" puts it back.
- System administrators can manage all workspaces.

## Versions and checkout
- Uploading a file with the same name, or "Upload a new version", makes a new version. In "Version history", download an older version, or "Restore this version" to save its content as a new version.
- "Check out" stops others from changing or deleting the file until you "Check in". Users with Manage can "Discard check out".

## Previews
Images, video, audio, PDF and text are shown on the page. Office files (docx, xlsx, pptx) can be seen in the following ways.

### Open in Groupware's Office (recommended)
With the official plugin "Groupware", "Open in Office" opens the file read-only in the browser's Office (ibisOffice). Neither LibreOffice nor Docker is needed, and it works on rental servers. For the setup and the web server settings, see [Groupware](/plugin_groupware?id=web-server-settings).

With neither Groupware nor the LibreOffice below, only the text in the file is shown. Download it to see the layout.

### Optional: show it as a PDF made on the server (LibreOffice)
To show Office files as a PDF on the server, set one of the following (if both are set, the converter is used). With Groupware too, tabs switch between them.

- **A converter in your network (Gotenberg with LibreOffice)**: set its URL in `EXMENT_FILE_SERVER_SOFFICE_URL` (e.g. `http://office:3000`; `docker-compose.office.yml` of docker-exment). Office files may load URLs from outside, so put it on a network that cannot go out.
- **LibreOffice on the same server**: set where soffice is in `EXMENT_FILE_SERVER_SOFFICE_PATH`.

Note: html, svg and similar files are not shown on the page for safety; they can only be downloaded.

Note: Files that came in through a request link get no preview and no text extraction when they are opened. They are made only when a user with Manage presses "Make the preview".

![A file (Japanese screen)](ja/img/file_server/file_server_file.png)

## Share links for people outside
Give files and folders to people outside who do not log in, or receive files from them. Make links in "Share links for people outside" on the page of a file.

| Kind | Content | Who can make it |
| --- | --- | --- |
| Share link (people outside see and download) | A folder shows what is in it. Without "Allow the download", it is preview only. | Users with Edit |
| Request link (people outside upload) | People outside put files in a folder. They cannot see others' files. A file with the same name is not overwritten: it becomes "name (2)". | Users with Edit (from 7.2.1; links made before by users with Upload only stop opening) |

- A link can have an expiry date, a password and a number of times it can be opened. A password has 8 characters or more (`EXMENT_FILE_SERVER_SHARE_PASSWORD_MIN`). "Take back" stops it at any time.
- An invalid link (expired, revoked, opened too many times and so on) always shows "The link cannot be opened".
- A new share link ends in 30 days by default, and in 90 days at most (`EXMENT_FILE_SERVER_SHARE_DEFAULT_DAYS`, `EXMENT_FILE_SERVER_SHARE_MAX_DAYS`; 0 = no default, no limit). Older links without an end are marked "No end" in the link list.
- The address of a share link is shown only to the user who made it and to the users with Manage on the file or folder.
- For people inside, use "Copy the internal link": only those who may see the file can open it.
- To turn share links off, set `EXMENT_FILE_SERVER_EXTERNAL_SHARE=false` in `.env`. The longest period can be changed with `EXMENT_FILE_SERVER_SHARE_MAX_DAYS`.
- Share links (`/share/...`) are for people outside, so the web IP filter of the system settings is not applied to them by default. To let them open only from inside, set `EXMENT_FILE_SERVER_SHARE_WEB_IP_FILTER=true` in `.env`. It is read when the routes are made: a site that uses `php artisan route:cache` runs it again after the change.

## Columns (metadata)
In the workspace settings, make columns for the files (as "Customer" or "Kind").

- Types: text, multi-line, number, date, choice, multiple choice, yes/no. Each can be required, have a default and be shown in the list.
- The list can be filtered by a column (also "empty"), sorted and grouped.

## Links to data
In "Related data" on the page of a file, link it to records of Exment tables (as a customer). The page of the record shows a "File sharing files" box. Both show only what the user may see.

## Search
"Search" finds files by name, column values and the text in the files. Only files the user may see are shown.

- Text is taken from text, HTML, Office (docx, xlsx, pptx) and OpenDocument files. PDF needs pdftotext (`EXMENT_FILE_SERVER_PDFTOTEXT_PATH`); images and scanned PDFs need tesseract (`EXMENT_FILE_SERVER_OCR_PATH`).
- The database is searched by default. With `EXMENT_FILE_SERVER_MEILI=true`, [Meilisearch](/additional_meilisearch) is used (with its own index `exment_files`, apart from the index of the data).

## Approvals, legal hold and retention
| Feature | Content |
| --- | --- |
| Approval | With "approval needed" in the "Rules" of a folder, files put there are "Waiting for approval". Until then only the uploader and the managers see them. A user with Manage chooses "Approve" or "Send back". |
| Legal hold | On a workspace, folder or file, nothing can be deleted, and older versions stay. Only system administrators can set or clear it (users with Manage see it only). |
| Retention | With days set in the workspace settings, a file cannot be deleted for those days after it was made. If "After the retention period" is set to "Move it to the trash", the files past the days go to the trash by themselves in the daily cleanup (not those on legal hold). Only system administrators can set or clear it (users with Manage see it only). |
| Who may download | Users below the chosen permission can only view (see "View only" below). |
| Watermark | The name of the viewer and the time are shown over the preview. |
| Audit log | Views, downloads, uploads, deletions, permission changes, share links and more are logged, and can be exported to CSV. |
| Follow, comments | When a followed workspace, folder or file changes, a bell notice and mail are sent. `@user code` in a comment notifies that user. |

### View only
For users below "Who may download" of the workspace, and for share links without "Allow download", files are shown like this.

| File | How it is shown |
| --- | --- |
| Images | As a smaller copy. |
| Office, PDF | Through the converted PDF, when there is one. |
| Text, video, audio | Not shown. |

Each view is written to the audit log.

## Server
- **Daily job**: files kept in the trash past their days are deleted by `php artisan exment:file-server-purge` (daily at 3:30). Set up the [task schedule](/additional_task_schedule).
- **Queue**: thumbnails, previews and text extraction run on the queue.
- **Extract text again**: `php artisan exment:file-server-index` extracts the text of files not done yet and rebuilds the Meilisearch index.
- **Other software** (all optional): LibreOffice (to show Office files as a PDF; not needed when you use Groupware's Office), pdftotext (text of PDF), tesseract (OCR), Meilisearch (faster search).
- **LibreOffice without the network**: Office files may load URLs from outside. Put a command before LibreOffice in `EXMENT_FILE_SERVER_SOFFICE_PREFIX` to convert without the network (e.g. `unshare -rn`, `firejail --net=none --quiet`). Check first that the command works on the server.
- **Upload limits**: large files are sent in parts. A file is up to 2 GB (`EXMENT_FILE_SERVER_MAX_FILE_SIZE`), a user may have up to 20 uploads not finished (`EXMENT_FILE_SERVER_MAX_UPLOADS`), up to 10 GB together (`EXMENT_FILE_SERVER_MAX_UPLOAD_BYTES`). Uploads not finished count toward the space of the workspace. One with nothing sent for 60 minutes is not counted, and is removed when the user starts another.

## Main settings (.env)
| Setting | Default | Content |
| --- | --- | --- |
| `EXMENT_FILE_SERVER_WORKSPACE_CREATE` | `admin` | Who may make workspaces (`admin`, `all`) |
| `EXMENT_FILE_SERVER_MAX_FILE_SIZE` | `2147483648` (2 GB) | Max size of a file (bytes; 0 = no limit; 2 GB from 7.2.1) |
| `EXMENT_FILE_SERVER_MAX_UPLOADS` | `20` | Uploads a user may have not finished |
| `EXMENT_FILE_SERVER_MAX_UPLOAD_BYTES` | `10737418240` (10 GB) | Bytes of a user's uploads not finished, together (0 = no limit) |
| `EXMENT_FILE_SERVER_EXTERNAL_SHARE` | `true` | Whether share links are used |
| `EXMENT_FILE_SERVER_SHARE_DEFAULT_DAYS` | `30` | Default days of a new share link (0 = no default) |
| `EXMENT_FILE_SERVER_SHARE_MAX_DAYS` | `90` | Max days of a share link (0 = no limit, links without an end allowed) |
| `EXMENT_FILE_SERVER_SHARE_PATH` | `share` | The first part of the URL of a share link |
| `EXMENT_FILE_SERVER_SHARE_PASSWORD_MIN` | `8` | The shortest password of a share link |
| `EXMENT_FILE_SERVER_SHARE_WEB_IP_FILTER` | `false` | Whether share links take the web IP filter too |
| `EXMENT_FILE_SERVER_SOFFICE_URL` | none | URL of a converter in your network (Gotenberg with LibreOffice). Used before SOFFICE_PATH |
| `EXMENT_FILE_SERVER_SOFFICE_PATH` | none | Where LibreOffice (soffice) is |
| `EXMENT_FILE_SERVER_SOFFICE_PREFIX` | none | A command put before LibreOffice (to run it without the network) |
| `EXMENT_FILE_SERVER_PDFTOTEXT_PATH` | none | Where pdftotext is |
| `EXMENT_FILE_SERVER_OCR_PATH` | none | Where tesseract is |
| `EXMENT_FILE_SERVER_MEILI` | `false` | Whether Meilisearch is used |
| `EXMENT_FILE_SERVER_AUDIT` | `true` | Whether the audit log is kept |
| `EXMENT_FILE_SERVER_NOTIFY` | `true` | Whether follow notices are sent |

## Common problems
| Problem | Where to look |
| --- | --- |
| "File sharing" is not in the menu | Is "File sharing" on in [Feature Management](/feature), and are you in a role group that may use it? |
| You cannot make a workspace | `EXMENT_FILE_SERVER_WORKSPACE_CREATE` in `.env` (with `admin`, only system administrators can) |
| Someone cannot see a folder | Is that person a member of the workspace? Did the folder stop inheriting permissions? |
| Office files do not look as they should | See "[Previews](#previews)" above (Groupware (or LibreOffice) is needed) |
| A large file cannot be uploaded | The limits in "[Main settings (.env)](#main-settings-env)", and the limits of PHP and the web server |
| A share link says it cannot be opened | It has expired, been revoked, or reached its limit of opens. Make a new link |

## Related
- [Open file sharing in WebDAV](/file_server_webdav) (v7.3.3 or later)
- [Feature Management](/feature)
- [File save place](/additional_file_saveplace)
- [Task schedule](/additional_task_schedule)
- [Meilisearch](/additional_meilisearch)
- [Role group](/role_group)
