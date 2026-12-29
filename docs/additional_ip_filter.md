# IP filter
This setting decides which IP addresses can access the Web pages and the API of Exment.

- You register only the IP addresses that are allowed (a white list).
- The addresses for the Web pages and for the API are registered separately. For example, you can "restrict the IP addresses only for the API".


### Setup steps
1. Open [Detail Setting] in System settings, and enter the IP addresses to allow in "IP Filter Setting".
2. <span class="red bold">Before you save, check that the IP address of the device you are using is in the list for the web pages.</span> If it is not, you cannot open the pages either. In that case, follow "Forcibly disable IP restrictions" below.

![IP filter settings](img/quickstart/ip_filter.png)

#### Setting details

| What you want | How to enter it | Example |
| ---- | ---- | ---- |
| Allow one fixed IP address | Enter the IP address as it is | 123.4.5.6 |
| Allow a range of IP addresses | Enter it in subnet mask format | Example 1: 123.4.0.0/16 → access is allowed from 123.4.0.0 to 123.4.255.255<br>Example 2: 123.4.10.0/24 → access is allowed from 123.4.10.0 to 123.4.10.255 |
| Allow access from localhost on a server built on localhost | Enter "::1" | ::1 |
| Allow several IP addresses | Enter them on separate lines. Access is allowed when any one of them matches | |


#### IPv6 (7.3.0)
From Exment 7.3.0, IPv6 addresses and ranges can be written too, mixed with IPv4 ones.

| What you want | How to enter it | Example |
| ---- | ---- | ---- |
| Allow one IPv6 address | Enter the address as it is (upper or lower case, short or long form) | 2001:db8::10 |
| Allow the network of a home or an office | Enter the /64 the provider gives | 2001:db8:1:2::/64 |
| Allow a larger IPv6 range | Enter it with its prefix length | 2001:db8::/32 |

- An IPv4 client seen by a dual-stack server as `::ffff:192.0.2.7` is compared as `192.0.2.7`: an IPv4 line such as `192.0.2.0/24` matches it.
- Lines can be separated by line breaks or commas. A line that is not an address or a range cannot be saved.
- The limits of tries (the login lockout, the API rate limit) count an IPv6 address as its /64: changing the address inside the same /64 does not get more tries.
- With "Shortened" in the IP setting of Log Management, an IPv6 address is kept as its /64 (`2001:db8:1:2::/64`).

#### Forcibly disable IP restrictions
These steps stop the IP restriction, for example when you set the IP addresses of the Web pages wrongly and can no longer access the site.

- Open the ".env" file and add the following value.

~~~
EXMENT_DISABLE_IP_FILTER=true
~~~

- Run `php artisan config:cache` in the Exment folder. Until then, the change does not apply. See [Apply the change](/config#apply-the-change) for details.
- When you have fixed the IP address setting, remove this line and run `php artisan config:cache` again.


#### Users exempt from the IP filter (7.3.0)
From Exment 7.3.0 you can choose users who are exempt from the IP filter of the web pages, for example people who work from home or on a business trip.

- In System settings → [Detail Setting] → "IP Filter Setting", choose from the three items below. If nothing is chosen, nothing changes.

| Item | Who is exempt |
| ---- | ---- |
| Exempt users (web pages) | The chosen users |
| Exempt organizations (web pages) | The users of the chosen organizations and of the organizations below them |
| Exempt role groups (web pages) | The users of the chosen role groups (as a user or through an organization) |

- Only the web pages are affected. The API, the API keys and MCP keep the IP filter for the API.
- When an exempt user works from an address that is not allowed, the login history records "Out of the IP filter (exempt)", once per session and address.
- When a user who is not exempt logs in from an address that is not allowed, the login is refused. The login history records only a failure ("out of the IP filter"). It is not counted as a success, and no new-IP-address notice is sent.
- The IT audit report has two sections: "Exempt from the IP filter" and "Uses from out of the IP filter".

> [!WARNING]
> **For administrators:** while at least one exemption is set, the following pages can be opened from IP addresses that are not allowed:
> - the login page (with its images)
> - the forgotten-password, password-reset and password-change pages
> - the SSO (OAuth, SAML) login and callback pages
>
> A user who is not exempt cannot get past the login. But the login page is visible and logins can be tried (the usual lockout settings apply). When no exemption is set, these pages stay closed from outside, as before.
>
> The install pages and the file share links stay closed from outside even when exemptions are set.

#### Limit access by country
You can also limit access by the country of the IP address (v7.3.3 or later). See [Access by country](/country_filter).


[←Back to list of additional settings](/quickstart_more)
