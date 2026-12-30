# Access by country
Exment looks up the country of the IP address and lets through only the access from the countries you choose. For example, you can let the site be used only from Japan.  
This page is for the system administrators of Exment and the administrators of the server.

Note: This feature is available in Exment v7.3.3 or later.  
Note: It is off at first. A system administrator turns on "Access by country" in "Settings: System" > "[Feature Management](/feature)". Then choose the countries on the page described here and turn it on.

## How it works
- Exment looks up the country of the IP address of each access, and stops it when the country is not allowed.
- The data of the countries is made from the allocation tables that the regional internet registries (APNIC, ARIN, RIPE NCC, LACNIC and AFRINIC) publish every day. No key, no account and no licence are needed.
- The country is "the country the IP address was given to", not the place where the person is. See [Things to know](/country_filter?id=things-to-know).
- The country is checked after the [IP filter](/additional_ip_filter). When both are used, only an access that passes both gets through.
- The country is checked before the login.

### Who passes
It is decided in this order.

1. Nothing is stopped when:
   - "Use the access by country" is off;
   - the feature is off in Feature Management;
   - the server's `.env` has `EXMENT_COUNTRY_FILTER_DISABLED=true`;
   - there is no data of the countries (nobody is shut out by missing data).
2. An IP in "Addresses that always pass" passes.
3. An IP of an allowed country passes.
4. An IP whose country is not known passes if "Let through the addresses whose country is not known" is on (on at first).
5. Everything else is stopped.

Note: When an error happens while the country is checked, the request is let through (the IP filter and the login still work).

## Open the page
Only system administrators can open this page.

1. Turn on "Access by country" in [Feature Management](/feature), turn on "Show" of "Menu", and save.
2. Sign in as a system administrator and open "Settings: System" > "Access by country" in the menu (on sites used since older versions, it is under "Admin Setting"; the URL is `/admin/country_filter`).

- While "Access by country" is off, the URL cannot be used.
- Anyone who is not a system administrator gets a 403.

The page has "State" at the top and "Settings" below.

!["Access by country" in Feature Management (Japanese screen)](ja/img/country_filter/c01_feature_row.png)
![The page of access by country (Japanese screen)](ja/img/country_filter/c02_page.png)

## State
| Item | Meaning |
| --- | --- |
| Filter | "Stopping" or "Not stopping". Even when it is on, it shows "Not stopping" when there is no data or the server turned it off |
| Your IP address | The IP address of the person looking and its country. "country not known" when the country is not known |
| Data of the countries (IPv4 / IPv6 ranges) | When the data was made and the number of IPv4 and IPv6 ranges. When it could not be taken several times in a row, the count is shown too |
| Stopped today | The number of requests stopped today. Only the number; the stopped addresses are not kept |

Press [Update now] to take the data of the countries at once.

![The state (Japanese screen)](ja/img/country_filter/c03_status.png)

## Get the data of the countries
Without the data, no country appears in the list and nothing is stopped. Take the data first.

1. In [System Setting](/system_setting) under "Settings: System", set "Perform server external communication" to "YES".
2. On the "Access by country" page, press [Update now].
3. When "The data of the countries was taken again" appears, you are done.

- The server must be able to reach the sites of the five registries.
- It takes some time (five tables are downloaded).
- You can also take it on the server: `php artisan exment:country-filter --update`
- The data is kept in `storage/app/exment/geoip` (`countries.bin` and `countries.json`).

### Taken again every day
- While "Access by country" is on, the data is taken again every day at 2:40 ("Data of the countries taken again" in [Scheduled jobs](/scheduled_jobs); `php artisan exment:geoip-update`). The cron must be running.
- The new data is used only when all five tables are there and each matches the `.md5` the registry publishes beside it. Otherwise the last data stays.
- After 3 failures in a row, the system administrators get a bell notification "The data of the countries could not be taken".
- The data is not taken (not even by [Update now]) when "Perform server external communication" is "NO", or when `.env` has `EXMENT_GEOIP_AUTO_UPDATE=false`.

## Settings
1. Fill in "Settings" on the page.
2. Press [Save].

| Item | Meaning |
| --- | --- |
| Use the access by country | When on, requests start to be stopped. Choose at least one country when it is on |
| Countries allowed | The countries that pass. Hold Ctrl (⌘ on a Mac) to choose several. The list holds the countries in the data |
| Let through the addresses whose country is not known | Whether an IP not in the allocation tables passes. On at first |
| Addresses that always pass | The IPs that always pass, whatever their country. One a line (or separated by commas). An IP address or a range (`192.0.2.0/24`, `2001:db8::/32` and so on). At first it holds the inside networks (see below) |
| Where to stop | "The pages, the login and the API" (at first), "The pages and the login", "The login only", "The API only" |
| Applied in | "Exment (Laravel)" (at first) or "Also Apache's .htaccess" ([Also write Apache's .htaccess](/country_filter?id=also-write-apache-s-htaccess)) |

- At first, "Addresses that always pass" holds these ranges. If the site is not behind a proxy or a load balancer, you may delete them.
  - `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `127.0.0.0/8`, `::1`, `fc00::/7`
- Put the fixed IPs of your offices there to avoid being shut out.
- Country names are shown in the language of the page (on a server whose PHP has no intl, as two-letter codes such as `JP`).

![The settings (Japanese screen)](ja/img/country_filter/c04_settings.png)

## Not shutting yourself out
When you save, Exment checks whether the settings would stop your own IP address.

- If they would, the settings are not saved, and "With these settings your IP address (..., country) would be stopped. ..." appears.
- Add the country, or put your IP in "Addresses that always pass", and save again.
- To save all the same, check "Save, knowing that my IP address will be stopped", which then appears, and save.

Note: This check is made when "Where to stop" is "The pages, the login and the API" or "The pages and the login". It is not made for "The login only" or "The API only".  
Note: It is not made when there is no data of the countries (nothing is stopped then).

![When your own IP address would be stopped (Japanese screen)](ja/img/country_filter/c05a_self_blocked_error.png)
![When your own IP address would be stopped (Japanese screen)](ja/img/country_filter/c05b_confirm_self.png)

## When you are shut out
If a wrong setting keeps even the system administrators out, turn the filter off on the server. Do one of these.

- Run this command on the server. "Use the access by country" is turned off, and the lines written in `.htaccess` are taken away.

~~~
php artisan exment:country-filter --disable
~~~

- Write this value in the server's `.env`. It works without the database.

~~~
EXMENT_COUNTRY_FILTER_DISABLED=true
~~~

- Run `php artisan config:cache` in the Exment folder. Until then, the change does not apply. See [Apply the change](/config#apply-the-change) for details.
- While `.env` turns it off, the page shows "The access by country is turned off by the server (EXMENT_COUNTRY_FILTER_DISABLED)." When you have fixed the settings, delete the line from `.env` and run `php artisan config:cache` again.
- If "Also Apache's .htaccess" was used, Apache stops requests before PHP, so `.env` alone does not bring you back at once. After writing `.env`, run `php artisan exment:country-filter` to take the lines of `.htaccess` away at once. `--disable` also takes them away. You may also delete the lines from "# BEGIN Exment Country Filter" to "# END Exment Country Filter" in `public/.htaccess` by hand.

## Behind a proxy or a load balancer
The country is looked up from the IP address Exment (Laravel) sees. A site behind a proxy or a load balancer needs these settings.

- Write the IPs of the proxies or load balancers in front in `ADMIN_TRUST_PROXY_IPS` of `.env` ([Settings when using a reverse proxy](/additional_reverse_proxy)).
- The original IP address in the `X-Forwarded-For` header is used only when the request comes from a trusted proxy. `X-Forwarded-For` from anywhere else is ignored, so a client cannot claim an IP of another country.
- The header used can be changed with `ADMIN_TRUST_PROXY_HEADERS` ([Settings when using a reverse proxy](/additional_reverse_proxy)).

~~~
ADMIN_TRUST_PROXY_IPS=192.0.2.10,192.0.2.11
~~~

The page may show these messages.

| Message | Meaning and what to do |
| --- | --- |
| The server trusts every proxy (ADMIN_TRUST_PROXY_IPS is "*"). ... | Anyone can write `X-Forwarded-For`, so the access by country cannot be relied on. Write only the IPs of the proxies in `ADMIN_TRUST_PROXY_IPS`. With this setting, "Addresses that always pass" is matched against the address of the connection itself (claiming an inside IP does not get through) |
| Your IP address (...) is of an inside network. ... | Behind a proxy without `ADMIN_TRUST_PROXY_IPS`, everyone looks like the proxy's IP and nothing is stopped by country. If the inside ranges are in "Addresses that always pass", everyone passes. Write `ADMIN_TRUST_PROXY_IPS` |

## Also write Apache's .htaccess
When "Applied in" is "Also Apache's .htaccess", the allowed IP ranges are written as `Require ip` in Apache's `public/.htaccess`. Apache then stops the requests before PHP runs, which spares the server. Exment (Laravel) still checks too.

### Which to use
| | Exment (Laravel) | Also Apache's .htaccess |
| --- | --- | --- |
| Server | Any (Apache, nginx and so on) | Apache only. It cannot be chosen on other servers |
| Where to stop | Any of the four | Only "The pages, the login and the API" |
| IPs of no known country | Pass or not, as you choose | Only when "Let through the addresses whose country is not known" is off |
| Number of countries | Any | Up to 5,000 ranges (see "The limit") |
| Load on the server | Stopped requests still reach PHP | Stopped requests do not reach PHP |

- Start with "Exment (Laravel)". If many requests are stopped and the server is under load, and it is Apache, consider "Also Apache's .htaccess".
- When the conditions above are not met, the lines of `.htaccess` are taken away and Exment alone stops the requests. The page shows ".htaccess can be written only when "Where to stop" is everything and ... is off. ..."

### What is written
- Only the lines between "# BEGIN Exment Country Filter" and "# END Exment Country Filter" at the top of `public/.htaccess` are rewritten. The rest of the file is not changed.
- The ranges of the allowed countries and the "Addresses that always pass" are written.
- The file before the change is kept in `storage/app/exment/country_filter/htaccess.backup`.
- After writing, Exment opens the site's login page once. If it answers with a 500 error or does not answer, the file is put back (for example when Apache's `AllowOverride` does not allow `Require`).
- After the daily update, the lines are checked against the settings and written again if they differ (changed by hand, or lost in an update of Exment). If nothing changed, nothing is written.
- The file written can be changed with `EXMENT_COUNTRY_FILTER_HTACCESS_PATH` in `.env`.

Under "Applied in", the page shows "Last written: date (... lines)" and the result.

| Result | Meaning |
| --- | --- |
| written | Written in `.htaccess` |
| taken away | The lines were taken away from `.htaccess` |
| nothing changed | Same as what was already written |
| .htaccess cannot be written (Exment stops the requests) | No permission to write the file |
| the server did not take the Require of .htaccess, so it was put back (...) | After writing, the site answered 500 or did not answer. Check `AllowOverride` |
| The ranges of the countries allowed are too many (..., at most ...). ... | Over the limit, so nothing is written; Exment stops the requests |

![Applied in, and last written (Japanese screen)](ja/img/country_filter/c06_target_last.png)

### The limit
- Apache reads `.htaccess` at every request, and a large file slows it down. At most 5,000 ranges are written (change with `EXMENT_COUNTRY_FILTER_HTACCESS_MAX` in `.env`).
- Japan alone fits. Several large countries (for example Japan, Vietnam and the US) go over the limit. Then nothing is written and Exment stops the requests.

### Apache behind a load balancer
Behind a load balancer, Apache needs `mod_remoteip`. Without it, Apache sees only the IP of the load balancer.

For example (how a module is loaded differs by server; write the address range of your load balancer in `RemoteIPInternalProxy`):

```apache
LoadModule remoteip_module modules/mod_remoteip.so
RemoteIPHeader X-Forwarded-For
# the addresses of the load balancer (an example: write yours)
RemoteIPInternalProxy 10.0.0.0/8
```

- For a proxy that is not on an internal address, use `RemoteIPTrustedProxy` instead.
- Reload Apache after writing it.

## The page shown when stopped
- For the pages and the login, the same 403 page as the IP filter shows "Unauthorized IP address."
- For the API, a 403 with a JSON of error code `301` (IP address not allowed) is returned.
- When `.htaccess` stops the request, Apache's 403 page is shown.

![The page shown when an access is stopped (Japanese screen)](ja/img/country_filter/c07b_stopped_exment.png)

## Commands and .env
### Commands
| Command | What it does |
| --- | --- |
| `php artisan exment:country-filter` | Shows the state (on or off, stopping or not, countries, unknown countries, where to stop, the data). When `EXMENT_COUNTRY_FILTER_DISABLED=true`, takes the lines of `.htaccess` away |
| `php artisan exment:country-filter --disable` | Turns "Use the access by country" off and takes the lines of `.htaccess` away |
| `php artisan exment:country-filter --update` | Takes the data of the countries now |
| `php artisan exment:geoip-update` | The daily update (runs by itself every day at 2:40) |

### .env
| Key | Default | Role |
| --- | --- | --- |
| `EXMENT_COUNTRY_FILTER_DISABLED` | `false` | `true` turns the access by country off whatever the settings say (when you are shut out) |
| `EXMENT_GEOIP_DATA_PATH` | none (`storage/app/exment/geoip`) | The folder of the data of the countries. For several sites on one server that share the data |
| `EXMENT_GEOIP_AUTO_UPDATE` | `true` | `false`: this site does not take the data (it is taken elsewhere into the same folder) |
| `EXMENT_COUNTRY_FILTER_HTACCESS_PATH` | none (`public/.htaccess`) | The `.htaccess` file written |
| `EXMENT_COUNTRY_FILTER_HTACCESS_MAX` | `5000` | The most ranges written in `.htaccess` |

Note: After changing `.env`, run `php artisan config:cache` ([Apply the change](/config#apply-the-change)).

## Things to know
- **The country is the one the IP address was given to.** It does not find where the person is. A cloud IP is in the country it was registered in.
- **An access through a VPN or a proxy has the country of the exit IP.** From abroad, a VPN in Japan passes as Japan. In Japan, an access through a cloud or VPN abroad is stopped.
- The allocation tables change from time to time. They are taken every day, but just after a change the data may still be old.
- An IP not in the tables follows "Let through the addresses whose country is not known".
- The country of an IP is remembered for a day.
- Stopped IP addresses are not kept. "Stopped today" is only a number.
- When the feature is turned off in Feature Management, the lines written in `.htaccess` are removed the next time an Exment page is opened (or at the daily job, or by `php artisan exment:country-filter`).

## Common problems
| Problem | What to check |
| --- | --- |
| It stays "Not stopping" | Is "Use the access by country" on? Is there data? Does `.env` have `EXMENT_COUNTRY_FILTER_DISABLED=true`? |
| No country in the list | There is no data yet. Press [Update now] |
| "The data of the countries could not be taken" | Is "Perform server external communication" "YES"? Can the server reach outside? Is `EXMENT_GEOIP_AUTO_UPDATE=false`? |
| Access from other countries gets through | Is "Your IP address" an inside IP (behind a proxy: `ADMIN_TRUST_PROXY_IPS`)? Is a wide range in "Addresses that always pass"? |
| You are stopped yourself | Turn it off on the server: [When you are shut out](/country_filter?id=when-you-are-shut-out) |
| "Also Apache's .htaccess" cannot be chosen | The server is not Apache. Exment (Laravel) stops the requests |
| Nothing is written in `.htaccess` | Is "Where to stop" everything? Is "Let through the addresses whose country is not known" off? Are the ranges over the limit? See the result under "Last written" |
| The .htaccess was put back after writing | Check that Apache's `AllowOverride` allows `Require` in `.htaccess` |
| Behind a load balancer, with .htaccess everyone is stopped or everyone passes | Is `mod_remoteip` set up in Apache? |

## Related pages
- [Feature Management](/feature)
- [IP filter](/additional_ip_filter)
- [Settings when using a reverse proxy](/additional_reverse_proxy)
- [Scheduled jobs](/scheduled_jobs)
- [System Setting](/system_setting)
