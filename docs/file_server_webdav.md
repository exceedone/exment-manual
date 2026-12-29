# Open file sharing in WebDAV
Open the workspaces of [file sharing](/file_server) from the Windows Explorer or the macOS Finder, like a network drive. You can open, add, rename, move and remove files. Word and Excel files open on the drive and are saved there.  
This page is for system administrators who turn WebDAV on, and for people who open file sharing from their computer.

Note: This feature is available in Exment v7.3.3 or later.  
Note: It is off at first. A system administrator turns on "File sharing", "File server in WebDAV" and "API keys of the users" in "Settings: System" ("Admin Setting" on sites used since older versions) → "[Feature Management](/feature)". For "API keys of the users", also choose the role groups that may use it, because the WebDAV password is made with that feature.

## What you can do
It works with the same permissions as the screens. A workspace or folder you cannot see on the screens is not shown in WebDAV either.

| Action | In WebDAV |
|---|---|
| Open, download | As on the screens. Opening is written in the audit log, with "WebDAV" and the name of the app password |
| Add a new file | The "upload" level or higher. In a folder that needs an approval, it waits for an approval, as on the screens |
| Overwrite a file | The "edit" level or higher. It becomes a new version |
| Make a folder | The "upload" level or higher |
| Rename, move, copy | Within the same workspace only. Not between workspaces |
| Remove | Into the trash (not removed at once). It can be restored from the trash |
| Rename or remove a workspace | Not possible (use the screens) |
| "View only" files | Not shown (their bytes are not given) |

- The size limit of a file and the space of a workspace are the same as on the screens.
- The files a computer makes for itself (`._*` and `.DS_Store` on a Mac, `Thumbs.db` and `desktop.ini` on Windows) are accepted but not kept.

## Locks and versions
When Word or Excel opens a file, the file is locked.

- A locked file is shown as "checked out" on the screens. Nobody else can overwrite or remove it.
- However many times you save while it is open, only one version is added. When you close it (the lock ends), the check-out ends too.
- If an app stops and leaves a lock, the lock ends after one hour.
- A file another user has checked out on the screens cannot be locked (it opens read only).

## Make an app password
To sign in to WebDAV, use a **WebDAV app password**, not the password of the screens. It works even with single sign-on or two-factor authentication.

1. Open "Settings" from the user menu at the top right, and click [API keys & MCP] (the URL is `/auth/api_keys`).
2. In "Make a key", choose "WebDAV (file server)" as its use. As the name, enter the name of the computer (for example "Office laptop").
3. Click [Make], and copy the password shown at once. It cannot be seen again.

- This password works for WebDAV only. It does not work for the API, and an API key does not work for WebDAV.
- If you lose a computer, stop the password with its name. The other passwords keep working.
- After 10 wrong passwords in a minute, signing in is refused for a while.

## Open from Windows
1. In the Explorer, right-click "This PC" and choose "Map network drive".
2. As "Folder", enter this URL:

   `https://<the URL of Exment>/admin/dav/`

   (If the URL of the admin screens of Exment does not end with `/admin`, use that name instead.)
3. Check "Connect using different credentials", and click [Finish].
4. As the user name, enter **your email address or user code**. As the password, enter **the app password**.

- Windows sends a password only over `https://`. Publish Exment over `https://`.
- If it does not open, check that the Windows service "WebClient" is running.

## Open from a Mac
1. In the Finder, choose "Go" > "Connect to Server" (⌘K).
2. Enter `https://<the URL of Exment>/admin/dav/` and click [Connect].
3. As the name, enter **your email address or user code**. As the password, enter **the app password**.

## Server settings (system administrators)
- Do not let the web server, a reverse proxy or a WAF block the WebDAV requests to `/admin/dav/` (PROPFIND, PROPPATCH, MKCOL, MOVE, COPY, LOCK, UNLOCK, PUT, DELETE).
- For large files, match the body size limit of the web server (such as `client_max_body_size` of nginx) and `upload_max_filesize` / `post_max_size` of PHP to the size limit of file sharing.
- WAF rules that inspect the body may stop a file because of its content (source code, logs). Consider excluding the PUT requests to `/admin/dav/` from them.
- Requests for a part of a file (Range: playing a video, resuming a large download) are answered, also when the files are kept on S3.

## Common problems
| Problem | Check |
|---|---|
| 401, it does not open | The user name is your email address or user code. The password is the WebDAV app password (not an API key nor the password of the screens), and it has not expired |
| 404, it does not open | "File sharing" and "File server in WebDAV" are on in Feature Management. The URL ends with `/admin/dav/` |
| 429 | Too many wrong passwords. Wait a minute |
| A file cannot be added (403) | You have the "upload" level or higher in that folder. In a folder that needs an approval, only managers can overwrite an approved file |
| It cannot be saved (423) | Someone else is editing it (checked out) |
| It cannot be added (507) | The space of the workspace is full |
| It cannot be added (413) | The file is over the size limit |

## Related
- [File sharing](/file_server)
- [API keys](/api_key)
- [Feature Management](/feature)
- [File save place](/additional_file_saveplace)
