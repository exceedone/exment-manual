# Support policy (maintained versions)
Please use the latest version. The table shows how long each version line gets fixes. Use a maintained line only if you cannot move to the latest version yet.  
This page is for the people who run the server and plan the updates.

## Which version to use
| Your situation | What to do |
| --- | --- |
| A new installation | Install the latest version (7.3). [Installation](/quickstart) |
| You use 7.3 | When a new 7.3.x comes out, update in the usual way. [Update](/update) |
| You use 7.2 | Until the end date you get security fixes only. Please plan the [update to v7.3](/update/v7_3_0). Until then, [update](/update) within 7.2.x |
| You use 7.1 or 7.0 | Until the end date you get security fixes only. Soon, [update](/update) to 7.2 first, then plan the [update to v7.3](/update/v7_3_0) |
| You use 6.2 | Its framework is no longer supported. Move to v7 by hand. [Update to v7.0.0](/update/v7_0_0) |

## Fixes by version line

| Line | Latest | PHP | Laravel | Database | Fixes | Until |
|---|---|---|---|---|---|---|
| 7.3 (latest) | 7.3.23 | 8.2 – 8.4 | 12 | MySQL 8.0+, MariaDB 10.11+, SQL Server 13.0+ | Bugs, small features, security | Until 8.0 is released, then 6 months of security fixes only |
| 7.2 | 7.2.19 | 8.2 – 8.4 | 12 | MySQL 8.0+, MariaDB 10.11+, SQL Server 13.0+ | Security only | 2027-06-01 |
| 7.1 | 7.1.7 | 8.2 – 8.4 | 12 | same | Security only | 2027-03-31 |
| 7.0 | 7.0.10 | 8.2 – 8.4 | 12 | same | Security only | 2027-03-31 |
| 6.2 | 6.2.24 | 8.2 | 10 | same | Security only | 2027-03-31 |
| Last version for PHP 7.4 | 4.4.3 | 7.3 – 7.4 | — | — | No fixes | Ended |

- The PHP range comes from each version's `composer.json` (`^8.2.0`) and the range the install screen checks (v7: 8.2 or later and below 8.5; 6.2: 8.2 or later and below 8.3).
- For database versions, see [Server requirements](/server).

## Update steps and release notes

| Line | Update steps | Release notes |
|---|---|---|
| 7.3 | [Update](/update) | [Release notes](/release_note) |
| 7.2 | [Update](/update), [update to v7.3](/update/v7_3_0) | [Release notes](/release_note) |
| 7.1, 7.0 | [Update](/update) (a normal update moves you to 7.2) | [v7.1.7](https://github.com/exceedone/exment/releases/tag/v7.1.7), [v7.0.10](https://github.com/exceedone/exment/releases/tag/v7.0.10) |
| 6.2 | [Update to v7.0.0](/update/v7_0_0) (a manual update is needed) | [v6.2.24](https://github.com/exceedone/exment/releases/tag/v6.2.24) |

## Framework and PHP support
- <span class="red bold">Laravel 10 security fixes ended on February 4, 2025.</span> 6.2 runs on a framework that is no longer supported. Please move to v7 as soon as you can.
- PHP 8.2 security support ended on December 31, 2026. Please plan a move to PHP 8.3 or 8.4 (6.2 runs on PHP 8.2 only).
- Laravel 12 (v7) security fixes are planned until February 24, 2027.

Sources: [PHP Supported Versions](https://www.php.net/supported-versions.php), [Laravel Support Policy](https://laravel.com/docs/12.x/releases#support-policy)

## How to see your current version
At the bottom of "[System Setting](/system_setting)" in the admin screen: "System version information" → "Current Version".

## Announcements
Security releases are announced on [What's new on exment.net](https://exment.net/en/whats-new/) and as GitHub [Security Advisories](https://github.com/exceedone/exment/security/advisories).

## Installation zips
- Zips of the latest version and the maintained lines are on the [Download page](https://exment.net/en/download/).
- Zips of earlier versions are on [GitHub Releases](https://github.com/exceedone/exment/releases), under "Assets" of each version (`…_ja.zip` is Japanese, `…_en.zip` is English). Older versions do not include later bug or security fixes.

## Common problems
| Problem | Where to look |
| --- | --- |
| You do not know your version | "System Setting" → "System version information" → "Current Version" |
| PHP is too old to update | Move PHP to 8.2 or later first. [Server settings](/server) |
| `composer update` does not take 6.2 to 7 | From 6.2 to 7 you need the manual steps. [Update to v7.0.0](/update/v7_0_0) |

## Next
- [Update](/update)
- [Release notes](/release_note)
