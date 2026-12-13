# Change / delete "admin" included in URL
The value in front of the URLs of Exment (such as "/admin") is set by `ADMIN_ROUTE_PREFIX` in `.env`.

- **A site newly installed on the setup screen of v8.0**: the screens are at "app". Example: http://localhost/app . The API is at `/api` (see "Three prefixes on the setup page" below).
- **A site newly installed with v7.2.1 to v7.3**: nothing by default. Example: http://localhost
- **A site installed with an older version**: "admin" (`ADMIN_ROUTE_PREFIX=admin`, or no setting and the old default). Example: http://localhost/admin . An update does not change it.

The URLs of this manual are for the default without a value. On a site with "admin" or another value, add it after the URL of the site (e.g. `(Exment URL)/auth/login` → `(Exment URL)/admin/auth/login`).

When installing, you can set it on the last page of the setup, "**Value in front of the URLs**" (empty for none; "admin" for the same as older versions). To change it later, edit `.env` as follows.

### Change procedure

- In the root directory of Exment, open the ".env" file.
- Write one of the following values:

~~~
### 1. Nothing in front (the default from v7.2.1)
ADMIN_ROUTE_PREFIX=
# "http://localhost" becomes the URL of Exment

### 2. "admin" (the same as a site of an older version)
ADMIN_ROUTE_PREFIX=admin
# "http://localhost/admin" becomes the URL of Exment

### 3. Another name
ADMIN_ROUTE_PREFIX=admin184628
# "http://localhost/admin184628" becomes the URL of Exment
~~~

- When a site that had "admin" is set to nothing, opening an old URL (`/admin/...`) goes to the same page (`/...`) (GET only, from v7.2.1). Bookmarks and links in mails keep working.
- With "admin", the URL without it ([http://localhost](http://localhost)) shows another page (the default page of the framework). A site for general users who do not log in can be built there ([public site](/public_site)).
![Prefix change](img/quickstart/route_prefix1.png)

### URLs after changing or removing "admin"
If you change or remove "admin", **all Exment URLs change, including the API and login callbacks**, not only the screen URLs.  
Also update the URLs registered in other systems (API authentication and execution, SSO callback URLs, LINE Webhook URL, plugin URLs, etc.). Only opening a page (GET) moves from an old `/admin/...`, so change the URLs of the API and webhooks.

| Usage | Nothing (default from v7.2.1) | "admin" (an older site) | Changed to "admin184628" |
| ---- | ---- | ---- | ---- |
| Login screen | (Exment URL)/auth/login | (Exment URL)/admin/auth/login | (Exment URL)/admin184628/auth/login |
| API token | (Exment URL)/oauth/token | (Exment URL)/admin/oauth/token | (Exment URL)/admin184628/oauth/token |
| API execution | (Exment URL)/api/data/(table name) | (Exment URL)/admin/api/data/(table name) | (Exment URL)/admin184628/api/data/(table name) |
| API Setting | (Exment URL)/api_setting | (Exment URL)/admin/api_setting | (Exment URL)/admin184628/api_setting |
| SSO (OAuth) callback | (Exment URL)/auth/login/(provider name)/callback | (Exment URL)/admin/auth/login/(provider name)/callback | (Exment URL)/admin184628/auth/login/(provider name)/callback |
| Plugin (page) | (Exment URL)/plugins/(URL) | (Exment URL)/admin/plugins/(URL) | (Exment URL)/admin184628/plugins/(URL) |



### Three prefixes on the setup page (v8.0.0 or later)
The setup page of v8.0.0 has three fields for the prefixes of the URLs.

| Field | At first | `.env` |
| ---- | ---- | ---- |
| Public site | (empty) | `EXMENT_PUBLIC_ROUTE_PREFIX` |
| Screens | `app` (e.g. `http://localhost/app`) | `ADMIN_ROUTE_PREFIX` |
| Settings | `admin` (in v8.0 it only decides whether "/" moves on to the screens; the settings screens stay under the screens prefix, e.g. `/app/system`) | `EXMENT_MANAGE_ROUTE_PREFIX` |

- A site installed on this page has the API apart from the screens, at `/api` and `/oauth` (`EXMENT_API_ROUTE_PREFIX=` empty).
- A site updated from v7.3 keeps all its URLs, the API included (`/admin/api` on a site with "admin"). Without `EXMENT_API_ROUTE_PREFIX` in `.env`, the API is under `ADMIN_ROUTE_PREFIX` as before.
- With `app`, add `/app` to the URLs of the screens in this manual (e.g. `(Exment URL)/app/auth/login`).
- The public site prefix is used by the public forms while the feature "Public site" is on ([Feature Management](/feature)).
- Words that Exment uses (`api`, `oauth`, `publicform`, `forms`, `install`, `files` and others) cannot be used.

[←Back to list of additional settings](/quickstart_more)
