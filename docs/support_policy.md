# Support policy (maintained versions)
Please use the latest version. The table shows how long each version line gets fixes. Use a maintained line only if you cannot move to the latest version yet.  
This page is for the people who run the server and plan the updates.

## Which version to use
| Your situation | What to do |
| --- | --- |
| A new installation | Install the latest version (8.0). [Installation](/quickstart) |
| You use 8.0 | When a new 8.0.x comes out, update in the usual way. [Update](/update) |
| You use 7.3 | Until the end date you get security fixes only. Move to 8.0 with the steps of [Update to v8.0](/update/v8_0_0) (PHP 8.3 or later is needed; `composer update` alone does not take you to 8.0) |
| You use 7.2, 7.1 or 7.0 | Until the end date you get security fixes only. Move to 7.3 soon ([Update to v7.3](/update/v7_3_0)), then to 8.0 |
| You use 6.2 | Its framework is no longer supported. Move to v7 by hand. [Update to v7.0.0](/update/v7_0_0) |

## Fixes by version line

| Line | Latest | PHP | Laravel | Database | Fixes | Until |
|---|---|---|---|---|---|---|
| 8.0 (latest) | 8.0.0 | 8.3 – 8.5 | 13 | MySQL 8.0+, MariaDB 10.11+, SQL Server 13.0+ | Bugs, small features, security | Until the next version (8.1) is released, then 6 months of security fixes only |
| 7.3 | 7.3.20 | 8.2 – 8.4 | 12 | same | Security only | 6 months from the release of 8.0 <!-- TODO(GA): 日付を入れる --> |
| 7.2 | 7.2.18 | 8.2 – 8.4 | 12 | same | Security only | 2027-06-01 (6 months from the release of 7.3) |
| 7.1 | 7.1.5 | 8.2 – 8.4 | 12 | same | Security only | 2027-03-31 |
| 7.0 | 7.0.8 | 8.2 – 8.4 | 12 | same | Security only | 2027-03-31 |
| 6.2 | 6.2.22 | 8.2 | 10 | same | Security only | 2027-03-31 |
| Last version for PHP 7.4 | 4.4.3 | 7.3 – 7.4 | — | — | No fixes | Ended |

- The latest line gets bug fixes, small features and security fixes until the next version is released. After that it gets security fixes only, for 6 months.
- The PHP range comes from each version's `composer.json` (8.0: `^8.3`; v7: `^8.2.0`) and the range the install screen checks (8.0: 8.3 or later and below 8.6; v7: 8.2 or later and below 8.5; 6.2: 8.2 or later and below 8.3).
- For database versions, see [Server requirements](/server).

## Update steps and release notes

| Line | Update steps | Release notes |
|---|---|---|
| 8.0 | [Update](/update) (from 7.3, the steps of [Update to v8.0](/update/v8_0_0) are needed) | [Release notes](/release_note) |
| 7.3, 7.2 | [Update](/update) (from 7.2 or earlier to 7.3, the steps of [Update to v7.3](/update/v7_3_0) are needed) | [Release notes](/release_note) |
| 7.1, 7.0 | [Update](/update) (a normal update moves you to 7.2) | [v7.1.5](https://github.com/exceedone/exment/releases/tag/v7.1.5), [v7.0.8](https://github.com/exceedone/exment/releases/tag/v7.0.8) |
| 6.2 | [Update to v7.0.0](/update/v7_0_0) (a manual update is needed) | [v6.2.22](https://github.com/exceedone/exment/releases/tag/v6.2.22) |

## Framework and PHP support
- <span class="red bold">Laravel 10 security fixes ended on February 4, 2025.</span> 6.2 runs on a framework that is no longer supported. Please move to v7 as soon as you can.
- PHP 8.2 security support ends on December 31, 2026. Please plan a move to PHP 8.3 or 8.4 (8.0 runs on PHP 8.3 or later; 6.2 runs on PHP 8.2 only).
- Laravel 12 (v7) security fixes are planned until February 24, 2027.
- Laravel 13 (8.0) security fixes are planned until March 17, 2028.

Sources: [PHP Supported Versions](https://www.php.net/supported-versions.php), [Laravel Support Policy](https://laravel.com/docs/13.x/releases#support-policy)

## How to see your current version
At the bottom of "[System Setting](/system_setting)" in the admin screen: "System version infomation" → "Current Version".

## Announcements
Security releases are announced on [What's new on exment.net](https://exment.net/en/whats-new/) and as GitHub [Security Advisories](https://github.com/exceedone/exment/security/advisories).

## Installation zips
- Zips of the latest version and the maintained lines are on the [Download page](https://exment.net/en/download/).
- Zips of earlier versions are on [GitHub Releases](https://github.com/exceedone/exment/releases), under "Assets" of each version (`…_ja.zip` is Japanese, `…_en.zip` is English). Older versions do not include later bug or security fixes.

## Common problems
| Problem | Where to look |
| --- | --- |
| You do not know your version | "System Setting" → "System version infomation" → "Current Version" |
| PHP is too old to update | Update PHP first (8.0: PHP 8.3 or later; v7.0 to 7.3: 8.2 or later). [Server settings](/server) |
| `composer update` does not take 7.3 to 8.0 | From 7.3 to 8.0 you need the dedicated steps. [Update to v8.0](/update/v8_0_0) |
| `composer update` does not take 6.2 to 7 | From 6.2 to 7 you need the manual steps. [Update to v7.0.0](/update/v7_0_0) |

## Next
- [Update](/update)
- [Release notes](/release_note)
