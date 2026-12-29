# Security check
Checks the settings that keep this site safe. "Settings: System" > "Security Check" (the URL is `/security_check`) lists them with their state now.  
It is for system administrators and server administrators. Open it after the installation and after each update.

Note: this screen is available in Exment v7.2.1 or later.  
Note: only system administrators can see this screen.

![Security check (Japanese screen)](ja/img/security_check/security_check1.png)

## Reading the page
- Each item shows ✓ ("OK") when it is fine, ✕ ("Please fix") when it should be fixed, and ⚠ ("Could not be checked") when this server could not check it.
- For an item marked "Please fix", follow the "How to fix" shown under it. For "Application key (APP_KEY)" on a site already in use, first put the `APP_KEY` used before back in `.env`, before you run `php artisan key:generate`. If you have no copy, it is also in the `.env` inside the zip of a [backup](/backup) (when "Config File" was among the backup targets). With a new key, the values saved encrypted can no longer be read.
- The items with a [Fix] button can be fixed from this page. What was fixed goes to the operation log.
- "Check the setting method" opens how to set the item.
- Ask the server administrator to change the server settings (web server, php.ini, .env).

At the install too, the "Check System Requirements" screen lists the server items that should be fixed (read only; it never stops the install).  
When you save the initial setting and something should be fixed right away, this page opens.

## Items
| Item | What it checks |
|---|---|
| Permissions of the important files | `.env` and the config cache hold secrets such as the database password. Make them unreadable by the other users of the server (e.g. 640). Do not make storage readable and writable by everyone |
| Debug mode (APP_DEBUG) | In debug mode, the details of errors are shown on the page. Turn it off in production |
| PHP error display (display_errors) | PHP errors that happen before Exment gets the request are shown on the page with the file paths. Turn it Off in production (`display_errors = Off` in php.ini or `public/.user.ini`) |
| Application key (APP_KEY) | The key for encryption and the signature of sessions. Each site needs its own value |
| Environment (APP_ENV) | Set `production` for a production site |
| https | Use https so passwords and data are not read on the way. Put a certificate on the web server and make `APP_URL` in `.env` start with `https://` |
| Headers for safety | The headers that tell browsers not to show the site inside another site, not to guess file types, not to send too much referrer, and to use https only (X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Strict-Transport-Security). Set them on the web server |
| What must not be seen from outside | `.env`, `.git`, `storage` and `vendor` must not open in a browser (403 or 404) |
| Passwords of the system administrators | Do not keep the first password, or a password equal to the user code. Change it in "Settings" of the user menu at the top right |
| Two-step sign-in | Confirm a login with a code from mail or an authenticator app, besides the password ([Login setting](/login_setting)) |
| Where webhooks go | Notification webhooks are not sent to addresses of the server's inside network (`EXMENT_NOTIFY_WEBHOOK_DENY_PRIVATE=true` in `.env`). A site that sends them inside on purpose leaves it as it is |
| Versions of Exment and the plugins | Keep Exment and the official plugins up to date: Exment by the [update](/update), the official plugins in [Feature Management](/feature) |
| Versions of PHP and the database | Use versions that still get security fixes (PHP 8.3 or later, MySQL 8.0, MariaDB 10.11, SQL Server 2016 or later) |
| The session cookie | The login cookie cannot be read by JavaScript, is not sent with requests from other sites, and is sent only over https when the site uses https |
| Where the keys of the encryption are | When the keys of the encrypted columns are kept in a key service (AWS KMS, Secrets Manager, Vault), the keys can be read from it now ([Where the keys of the encryption are](/data_key_provider)). From v7.3.0 |

### Examples of the security headers
Add these lines to the web server. Then reload the web server (an Apache .htaccess works as it is), and check again on this page.

~~~
# nginx (in server { })
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
# only with https
add_header Strict-Transport-Security "max-age=31536000" always;
~~~

~~~
# Apache (at the top of public/.htaccess of Exment, or in the Apache config; needs mod_headers)
<IfModule mod_headers.c>
    Header always set X-Frame-Options "SAMEORIGIN"
    Header always set X-Content-Type-Options "nosniff"
    Header always set Referrer-Policy "strict-origin-when-cross-origin"
    # only with https
    Header always set Strict-Transport-Security "max-age=31536000"
</IfModule>
~~~

- Add Strict-Transport-Security only to a site used with https. With it, browsers open the site only with https for one year.
- In nginx, when a `location { }` has its own `add_header`, write the same lines in that `location` too (with `add_header` inside, the outer ones are not used).
- On a rental server (Xserver, etc.), write them in .htaccess.

### When it says "could not check"
The headers for safety and what must not be seen from outside are checked by the server asking its own site. Where the server cannot reach its own site (inside Docker, behind a firewall, etc.), they cannot be checked. Open the addresses shown on the page in a browser on a computer outside the server instead.

## Common problems
| Problem | Where to look |
|---|---|
| ⚠ ("Could not be checked") is shown | "When it says "could not check"" above |
| The headers were added, but it still shows ✕ | Did you reload the web server? With nginx, did you also write `add_header` inside `location { }`? |
| APP_KEY is still the sample value | From v7.3.3, change it with `php artisan exment:app-key` on the server. The values saved encrypted (such as the mail password) stay readable. For the steps, see [Protecting secrets](/secrets?id=changing-app_key). On an earlier version, [update](/update) first. If you only run `php artisan key:generate` on a site in use, the saved values can no longer be read |
| You want to fix it but cannot touch the server | Give the "How to fix" of this page to the server administrator |

## Related
- [Tuning](/tuning)
- [Feature Management](/feature)
- [Login setting](/login_setting)
