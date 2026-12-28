# Groupware (official plugin)
"Groupware" is the **official plugin** for the groupware of Exment. It is free.  
This page is for the system administrators who install and set up Groupware, and for the users of its web mail and Office. It has the following features now.

- **Web mail**: a mail program in the browser, like Outlook or Gmail
- **Office**: see and edit Word (.docx), Excel (.xlsx) and PowerPoint (.pptx) files with an Office that runs in the browser ([ibisOffice](https://github.com/ibisjp/ibis-office) by ibis inc.)
- **Chat**: talk in group rooms and rooms for two people. Voice calls for up to 4 people too (turned on in Feature Management)
- **Calendar**: see and make events of your own, other people and organizations. Rooms and equipment can be booked too (turned on in Feature Management)
- **Calendar links**: export your calendar as ICS. Read other calendars (an ICS URL, Google Calendar, a Microsoft 365 calendar)

- Source code and docs: [exceedone/exment-plugins (groupware)](https://github.com/exceedone/exment-plugins/tree/main/groupware)
- License: GPL-3.0 (the same as Exment). ibisOffice is AGPL-3.0-only ([The license of ibisOffice](/plugin_groupware)).
- Name in the plugin list: Exment Plugin Groupware. The internal name is `ExmentGroupware` and the URL is `/plugins/exment_groupware`.

## For first-time users
When the system admin puts it in and turns on the features, users open them from the menu.

<svg class="flow" viewBox="0 0 760 200" role="img" aria-label="Getting started with Groupware">
<title>Put it in fromFeature Mgmt. → Turn on mail,chat, calendar → Choose therole groups → Register apps(M365, Google) → Add a mailaccount → Open filesin Office → Talk inchat → Linkcalendars</title>
<defs><marker id="gw0" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="38">System</text>
<text class="left" x="18" y="56">admin</text>
<rect class="box main" x="160" y="22" width="125" height="50" rx="8"/>
<text x="222" y="38" style="font-size:13px">Put it in from</text>
<text x="222" y="56" style="font-size:13px">Feature Mgmt.</text>
<rect class="box" x="315" y="22" width="125" height="50" rx="8"/>
<text x="378" y="38" style="font-size:13px">Turn on mail,</text>
<text x="378" y="56" style="font-size:13px">chat, calendar</text>
<path class="line" marker-end="url(#gw0)" d="M285 47H313"/>
<rect class="box" x="470" y="22" width="125" height="50" rx="8"/>
<text x="532" y="38" style="font-size:13px">Choose the</text>
<text x="532" y="56" style="font-size:13px">role groups</text>
<path class="line" marker-end="url(#gw0)" d="M440 47H468"/>
<rect class="box" x="625" y="22" width="125" height="50" rx="8"/>
<text x="688" y="38" style="font-size:13px">Register apps</text>
<text x="688" y="56" style="font-size:13px">(M365, Google)</text>
<path class="line" marker-end="url(#gw0)" d="M595 47H623"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">Users</text>
<rect class="box" x="160" y="100" width="125" height="50" rx="8"/>
<text x="222" y="116" style="font-size:13px">Add a mail</text>
<text x="222" y="134" style="font-size:13px">account</text>
<rect class="box" x="315" y="100" width="125" height="50" rx="8"/>
<text x="378" y="116" style="font-size:13px">Open files</text>
<text x="378" y="134" style="font-size:13px">in Office</text>
<path class="line" marker-end="url(#gw0)" d="M285 125H313"/>
<rect class="box" x="470" y="100" width="125" height="50" rx="8"/>
<text x="532" y="116" style="font-size:13px">Talk in</text>
<text x="532" y="134" style="font-size:13px">chat</text>
<path class="line" marker-end="url(#gw0)" d="M440 125H468"/>
<rect class="box" x="625" y="100" width="125" height="50" rx="8"/>
<text x="688" y="116" style="font-size:13px">Link</text>
<text x="688" y="134" style="font-size:13px">calendars</text>
<path class="line" marker-end="url(#gw0)" d="M595 125H623"/>
<path class="line" marker-end="url(#gw0)" d="M688 72V86H222V98"/>
<text class="sub" x="380" y="186">Registering for Microsoft 365 or Google is needed only to sign in with them</text>
</svg>

## Find by what you want to do
| What you want to do | Where to look |
| --- | --- |
| Read and write your current mail in the browser | [Web mail](/plugin_groupware?id=Web-mail) |
| Connect Microsoft 365 or Gmail mail | [When you use Microsoft 365 or Google](/plugin_groupware?id=When-you-use-Microsoft-365-or-Google) |
| Open and edit Word, Excel and PowerPoint without downloading | [Office](/plugin_groupware?id=Office) |
| Talk in chat, or by voice | [Chat](/plugin_groupware?id=Chat) |
| Make events, and see other people's events | [Calendar](/plugin_groupware?id=Calendar) |
| Book a room or equipment | [Booking rooms and equipment](/plugin_groupware?id=Booking-rooms-and-equipment) |
| See Exment events in another calendar | [Calendar links](/plugin_groupware?id=Calendar-links) |
| Read Google Calendar or Microsoft 365 events into Exment | [Calendar links](/plugin_groupware?id=Calendar-links) |
| Something does not work | [Common problems](/plugin_groupware?id=Common-problems) |

## Web mail
Exment does not have a mail server. Like Outlook, it connects to the mail server the company uses now with **IMAP** (receive) and **SMTP** (send). The mail stays on the server, so you can also use Outlook and the mail app of your phone. Mail is not copied into Exment.

- Folders, list (newest first, 50 per page), reading pane, search (subject, sender, recipient, body; Japanese works too), filters for unread and flagged, flags, move (also by dragging to a folder), junk mail, delete to the trash, making folders
- New, reply, reply all, forward (with attachments), Cc / Bcc, attachments (up to 25 MB per mail), simple formatting, signature, drafts. `Ctrl+Enter` sends
- One user can use several accounts. The unread count of the inbox is checked every minute.
- Japanese mail (ISO-2022-JP, Shift_JIS) is shown as it is.

| Service | Sign-in | Servers |
| --- | --- | --- |
| Xserver | Password (the user name is the mail address) | `sv****.xserver.jp`, IMAP 993 / SMTP 465 (SSL) |
| KAGOYA | Password (the user name is the mail account name) | IMAP `m***.kagoya.net` 993, SMTP `smtp.kagoya.net` 465 (SSL) |
| Microsoft 365 | Sign in with Microsoft (OAuth 2.0) | `outlook.office365.com` 993, `smtp.office365.com` 587 (STARTTLS) |
| Gmail / Google Workspace | Sign in with Google (OAuth 2.0), or an app password | `imap.gmail.com` 993, `smtp.gmail.com` 465 |
| Others | Password | Any IMAP / SMTP server |

### When you use Microsoft 365 or Google
A system administrator registers an app once and enters its information in the plugin settings ("Settings: System" → "Plugin" > "Exment Plugin Groupware" > "Settings"). The redirect URI to register (`…/plugins/exment_groupware/mail/oauth/callback`) is shown on the settings screen.

- Microsoft: make a web app in "App registrations" of the Azure portal. The delegated permissions of Office 365 Exchange Online `IMAP.AccessAsUser.All` and `SMTP.Send`, and `offline_access openid email profile` are needed. Also, the tenant administrator must allow SMTP authentication (SMTP AUTH) for the user.
- Google: make an OAuth client ID (web application) in the Google Cloud console. The scope is `https://mail.google.com/`. For a Google Workspace used inside the company, if you make the app "Internal", no review by Google is needed.

### How to use
1. Open "Mail" in the left menu (or `/plugins/exment_groupware/mail`).
2. Click "Add an account" and choose the service.
3. For Xserver, KAGOYA and others, enter the password. For Microsoft 365 and Google, click "Sign in" and log in on their screen.

![The inbox of web mail](img/plugin_groupware/gw_mail.png)

### Security
- Passwords and tokens are stored encrypted with the application key (`APP_KEY`).
- HTML mail is shown in a frame where scripts do not run, after the dangerous parts are removed on the server. Outside images are not loaded until you click "Show images".
- Only mail ports of addresses on the internet can be used. To connect to a mail server in the company network, the administrator turns on "Allow mail servers on the internal network" in the settings.

## Office
![A Word file opened in Office (ibisOffice)](img/plugin_groupware/gw_office.png)

### Files in File sharing
When you show a Word, Excel or PowerPoint file in [File sharing](/file_server), the "Open in Office" button is shown.

- Click it to open the editor in a new tab. When you **save**, it is saved as a new version of the file (older versions stay in the version history).
- While it is open for editing, it is **checked out**, and other users cannot change it. It is checked in when you close the editor. Users who can only view, and files checked out by another user, open read-only.
- If another user saved while you were editing, your save is not accepted, so nothing is lost by overwriting.
- When the server has no LibreOffice, the editor is put read-only in the preview area of the file screen. **LibreOffice is not needed** (ibisOffice runs in the browser).
- Click the close button (×) at the top right to check in and leave the editor. A tab opened with "Open in Office" is closed; otherwise, you go back to the file screen (0.4.4 or later). The preview has no close button.
- **An empty file** (0 bytes, such as one made with "New → Word document" in Windows) opens as a new document of the kind its extension says (docx, xlsx, pptx). When you save it, it becomes a real document with that name (0.4.4 or later; before that, it opened as a spreadsheet).

### Attachments of data
Word, Excel and PowerPoint files attached to data can also be seen with the Office in the browser (such as the files of issues, wiki pages and projects of Project Management). This works even without File sharing.

- Only users who can download the file can see it.
- Users who can edit the data see "Edit". When you save, the content of the attachment is updated, and the URL does not change. A comment is left on the data with the user who edited it and a link to the previous content.
- On Exment v7.2.1 or later, the previous content stays as an "Older versions" entry of the attachment ("Version n") ([Replacing and older versions](/data_details)). Up to 10 are kept per attachment (`EXMENT_DOCUMENT_VERSION_LIMIT`). Beyond the limit, the oldest are deleted first, and they are deleted together with the attachment.
- On older versions of Exment, the previous content stays as a separate file, and can be opened only from the link in the comment. This file is not deleted when the attachment is deleted.
- Only attachments can be edited (not the values of file columns). On a site where `EXMENT_FILE_DELETE_USERONLY` is `true`, only the user who uploaded the file can edit it. A file of up to 50 MB can be saved (or Exment's upload limit, if it is smaller).

### Downloading fonts
When you open Office for the first time, ibisOffice offers to download about 100 MB of fonts (Japanese fonts such as BIZ UD Gothic / Mincho, and IPAmj Mincho and the Digital Agency's Add Character GJ Mincho for rare kanji and names; and Korean Noto CJK). They make documents look and print as they were made, also on a PC that does not have these fonts.

- Office works without them. The characters are drawn with the fonts of the PC, so the layout may differ slightly. You can download them later from Help → Setup (セットアップ).
- The fonts are downloaded from ibisOffice's site on GitHub (not from the Exment server) and kept only in the browser (IndexedDB), for each browser and each site. Nothing is stored on the server. Clearing the browser's site data removes them.

## Chat
Talk in group rooms and in rooms for two people. It is not used at first. Turn on **Chat** in "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management", and it opens from "Chat" in the menu.

![A group room in chat](img/plugin_groupware/gw_chat.png)

### Companies it fits
- Those who want to do in-house contact inside Exment, more easily than by mail. Those who do not want to put their data in an outside chat service.

### What it does
- **Rooms**: in a group room, the person who made it (the owner) decides the name and the members. Anyone can leave. There is one room for two people between each two people.
- **Messages**: line breaks, `code`, **bold**, links. `@name` stands out for that person, and in groups `@all` can also be used. Ctrl+Enter sends.
- **Files**: attach or paste them (up to 10, up to 25 MB each). Only the members of the room can open them.
- **Read and unread**: "read by n" is shown under your own messages, and the unread count in the list of rooms.
- **Notices**: the bell rings for one-to-one messages and for messages with your name (or `@all`). If Project Management (ExmentPM) is there, they are also sent by mail or Teams as its "Notices" setting says. "Turn off notifications" stops the notices of that room.
- **How long to keep**: the owner of a room can decide how long messages are kept (30 days to 5 years, or forever). The plugin's batch deletes old ones, with their files, every 5 minutes.
- **Calls**: turn on **Calls** in Feature Management, and [Call] in a room starts a voice call for up to 4 people. Camera and screen sharing can also be used. Browsers connect to each other directly (WebRTC, encrypted), and nothing is recorded. You can also start a call from a calendar event, in the room of the people of that event.

### How it works, and permissions
- New messages are checked every 3 seconds while you look at the page, every 30 seconds while another tab is open, and the checks stop after 30 minutes with no action. No new server is needed (it also works on Exment SaaS).
- Only the members can read a room.
- The users need a role group with the "Access" permission for Groupware (without it, they get 403).

## Calendar
See and make your own events and see those of other people inside Exment. Rooms and equipment can be booked too. It is off at first. Turn on **Calendar** in "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management", and it opens from "Calendar" in the menu.

### What the calendar does
- **Views**: day, week, month and list. "People" shows the events of other people side by side (up to 20 people). Japan's national holidays are shown too.
- **Events**: a title, the date and time (or all day), a place, notes and attendees (up to 100).
- **Repeat**: every day, weekdays, every week, every month or every year. When you change or delete one, choose "This occurrence" or "All occurrences".
- **Replies**: attendees answer "Going", "Not going" or "Maybe".
- **Reminder**: when the event starts, or from 5 minutes to 2 days before, the person who made it and the attendees (except those who answered "Not going") are told by the bell and by mail. If Project Management (ExmentPM) is there, its notice settings of each person are followed.
- **Issues of Project Management**: if ExmentPM is there, the dates and due dates of its issues can be shown on the calendar.
- **Calls**: if **Calls** is on in Feature Management, a call can be started from an event.

### How to use the calendar
1. Press "New event", or press an empty place in the calendar.
2. Enter the title and the time, and choose attendees, rooms and a reminder if you need them.
3. Choose "Visibility", and save.

Only the person who made an event can change or delete it.

### Visibility
| Visibility | The person who made it, and the attendees | Everyone else |
| --- | --- | --- |
| Everyone | See everything | See everything |
| Organization | See everything | Members of the chosen organization see everything. The others see only "Busy" |
| Attendees only | See everything | See only "Busy" |
| Show as busy only | See everything | See only "Busy" |

"Busy" shows only the time. The title, place, notes, attendees and rooms are not shown.

### Booking rooms and equipment
1. A system administrator registers the rooms and equipment (name, kind, capacity and note) in [Rooms] > [Rooms & equipment list] of the calendar.
2. When you make an event, choose from "Rooms & equipment" (up to 10 for one event).
3. Press [Rooms] to see what is free and what is booked that day.

- If the time overlaps another event, you are told before it is saved. You can still save after checking.
- To refuse overlapping bookings, set "When rooms or equipment overlap" in the plugin's settings to "Do not allow saving".
- For a repeating event, overlaps are checked up to one year ahead.
- For a room no longer used, clear "In use (can be booked)" in the list. The earlier bookings stay.

## Calendar links
You can see your calendar in other calendar software (export), and read other calendars into the Exment calendar. It is not used at first. Turn on **Calendar links (ICS)** in "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management" (the calendar is needed), and [Links] appears in the calendar toolbar.

### What is synced in which direction
| Action | Direction | Content | When |
| --- | --- | --- | --- |
| ICS export | Exment → calendar software ("From URL" of Google Calendar, Outlook, iPhone and others) | The person's events and the events they join. From 30 days before to 365 days ahead. Repeating events are expanded one by one | When the software reads the URL |
| Other calendars (ICS URL) | Other calendar → Exment | Events from 30 days before to 180 days ahead | Every 15 minutes, and [Read now] |
| Google Calendar, Microsoft 365 calendar | Google / Microsoft → Exment | The main calendar of that account (read only) | Every 15 minutes, and [Read now] |

- Events read in belong to that person, and cannot be changed in Exment. Nothing is written from Exment to other calendars.
- Other people see only "Busy" (the first setting), or also the subject and the place, as the display setting of the link says.
- With the export URL, only what a person who is not logged in would see on that person's calendar is shown ("Everyone" events with subject and place, others as "Busy" and so on).

### Settings
1. In the calendar, [Links] > [Make an address] makes the export URL (`https://(site)/gw-calendar/ics/(token).ics`). Register it in your calendar software.
2. To read another calendar, use [Add a calendar] and enter the name, the ICS URL and how to show it to other people (up to 10 per person).
3. To read Google or Microsoft calendars, a system administrator registers an app with Google or Microsoft, and enters the client ID and the secret in the plugin settings (such as "Calendar: read Google Calendar"). Users sign in with [Connect Google] or [Connect Microsoft].

![The [Links] screen of the calendar](img/plugin_groupware/gw_calendar.png)

### Interval and running by hand
- Other calendars are read every 15 minutes, a little apart from each other (by the plugin's batch `php artisan exment:batch --name=ExmentGroupware --param1=calendar`, and after the calendar screen is opened). To read at once, press [Read now].
- For Google, only what changed is read.

### When changes collide, and when things are deleted
- The other calendar is the master. Events deleted in the other calendar are also deleted from Exment the next time it is read.
- When it cannot be read, the reason is kept on that link, and the next read waits longer (up to 4 hours). A calendar that cannot be read never makes the screen show an error.

### How to stop it, and the log
- To stop one calendar, delete that link on the [Links] screen. When you no longer want others to know the export URL, also handle it on the [Links] screen.
- To stop everything, turn off "Calendar links (ICS)" in Feature Management.
- Whether each link could be read or not is shown per link on the [Links] screen.

### Keys and permissions
- The URLs of other calendars and the Google and Microsoft tokens are stored encrypted, and are not shown on the screen or in the logs (only the host name is shown on the screen).
- Google asks only for `calendar.readonly`, and Microsoft only for `Calendars.Read` and `offline_access` (read only).
- Other calendars are read only from internet addresses on ports 80, 443, 8080 and 8443. HTTP proxies are not used.
- The export URL may not work when there is a route cache (`php artisan route:cache`). On a site that caches routes, make the cache again after installing the plugin.

## Feature Management (Exment v7.2.1 or later)
- The web mail is shown in "Settings: System" ("Admin Setting" on sites used since older versions) → "[Feature Management](/feature)" as "Mail" (`exment_groupware.mail`). A system administrator chooses whether to use it, and the role groups that may use it.
- Sites that had this plugin installed before keep it "Use" after the update. **On a newly installed site, it is "Don't use" at first**. Set "Mail" to "Use" in Feature Management (while it is "Don't use", the mail screen gives 404).
- Office follows the setting of the File sharing feature. When File sharing is "Don't use", "Open in Office" of File sharing cannot be used.
- The calendar is shown as "Calendar", and the links with other calendars as "Calendar links (ICS)". Both are "Don't use" at first.

## Requirements
- Exment 7.2 or later and PHP 8.2 or later (Groupware 0.6.5 or later).
- To open files of File sharing, an Exment with File sharing (v7.2.1 or later) is needed. Without it, only that part does not work.
- To install ibisOffice, the PHP `zip` extension and a writable `public/` of the site (about 125 MB) are needed.
- To use Office, a browser with WebGPU (Chrome, Edge, or Safari 26 or later) and an HTTPS site are needed.
- LibreOffice and Docker are not needed. It also works on rental servers such as XServer (the server only sends the files; Office runs in the browser).

## Install
1. Install the plugin. On Exment v7.2.1 or later, install it from "Feature Management"; on older versions, upload the zip. See [Official plugins](/plugin_official) for details.
2. To use Office, open the plugin screen (`/plugins/exment_groupware`) as a system administrator and click "Install ibisOffice 0.8.9". The release of ibisOffice (about 40 MB, 125 MB after unpacking) is downloaded, checked against the fixed SHA-256, and put in `public/vendor/exment_groupware/ibisoffice/` of the site.

If there are several web servers, or `public/` cannot be written, publish the unpacked release in another place. Then enter the URL of the folder with `index.html` in "ibisOffice location (URL)" of the plugin settings.

### Web server settings
The editor is large (the `.wasm` is 92 MB, about 24 MB with gzip). Send it compressed and let the browser cache it, and it is downloaded only the first time. Without these settings, you may wait about 10 seconds each time you open it.

**Apache (rental servers such as XServer too)**
- From 0.4.4, the install makes `.gz` copies of the large files and `public/vendor/exment_groupware/ibisoffice/.htaccess`. The `.htaccess` sets the MIME type of `.wasm`, a cache of 1 year, and sending the `.gz` copies to browsers that accept gzip (compressing with `mod_deflate` when there is no copy).
- Every setting is written inside `IfModule`, so settings for modules that do not exist are ignored. So check only that `.htaccess` works (`AllowOverride All`; Exment's own `.htaccess` needs it too).
- For ibisOffice installed with 0.4.3 or older, update to 0.4.4 and install it again on the plugin screen; the copies and the `.htaccess` are made.

**nginx**
nginx does not read `.htaccess`. Add the following to the site settings, and reload the settings.

```nginx
# inside the site's server { }, before location /
location ^~ /vendor/exment_groupware/ibisoffice/ {
    gzip_static on;            # send the .gz copies written at install
    gzip on;                   # compress files without a copy on the fly
    gzip_types application/wasm text/javascript application/javascript text/css application/json image/svg+xml;
    types { application/wasm wasm; }
    expires 1y;
    add_header Cache-Control "public, max-age=31536000, immutable" always;
    # add_header inside location drops the ones in server { }, so write them again
    add_header X-Frame-Options SAMEORIGIN always;
    add_header X-Content-Type-Options nosniff always;
    add_header Referrer-Policy strict-origin-when-cross-origin always;
    try_files $uri =404;
}
```

**Any web server**
- **Set X-Frame-Options to `SAMEORIGIN`, not `DENY`.** The editor is shown in an `iframe` of the same site, so with `DENY` the browser refuses to show it (the screen stays blank). Also set `frame-ancestors` of Content-Security-Policy to `'self'`.
- A site with a Content-Security-Policy needs `script-src 'self' 'wasm-unsafe-eval'`.
- COOP and COEP headers are not needed.

## The license of ibisOffice
ibisOffice is software of ibis inc., under a dual license: AGPL-3.0-only and a commercial license. This plugin runs ibisOffice as it is released (not changed) in a separate frame, and does not include it in the plugin itself (it is downloaded from the release of ibis inc.). The editor screen and the plugin screen show "Powered by ibisOffice".

## Common problems
| Problem | What to check |
| --- | --- |
| The mail screen gives 404 | Is "Mail" set to "Use" in Feature Management? (On a newly installed site, it is "Don't use" at first) |
| Cannot sign in with Microsoft 365 or Google | Is the app registered in the plugin settings? Is the redirect URI the same as the one shown on the settings screen? |
| Cannot send with Microsoft 365 | Has the tenant administrator allowed SMTP authentication (SMTP AUTH) for that user? |
| Cannot connect to the mail server in the company | Is "Allow mail servers on the internal network" on in the settings? |
| "Open in Office" is not shown or does not open | Is File sharing set to "Use"? Is ibisOffice installed? Is the site HTTPS, and does the browser support WebGPU? |
| The editor screen stays blank | Is X-Frame-Options `DENY`? (Set it to `SAMEORIGIN`.) Check `frame-ancestors` and `script-src 'wasm-unsafe-eval'` of the CSP |
| You wait about 10 seconds every time you open it | Turn on compression and caching in [Web server settings](#web-server-settings) |

## Related
- [Official plugins](/plugin_official)
- [File sharing](/file_server)
- [README (GitHub)](https://github.com/exceedone/exment-plugins/blob/main/groupware/README.md)

## Next
[SNS tool](/plugin_sns)
