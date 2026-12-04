# API rate limit (settings added in v7.4)
Exment v7.4.0 adds the following to the API rate limit.  
The limit you had (requests per minute, [When the API returns 429](/additional_429_too_many)) works as before.

Note: the features of this page are available in Exment v7.4.0 and later.

## A separate limit for writing
You can set a limit only for the calls that write (creating, updating and deleting data: anything but GET). Writing is heavier than reading, so you can allow many reads and fewer writes.

1. Enter a number in "API rate limit for writing (per minute)" in "Settings: System" and press [Save].
2. When set, writes are counted apart from reads. When it is empty or 0, they are counted together with reads, as before.

Note: on a site that sets `EXMENT_API_MAX_RATE_LIMIT` in .env, the value of .env is used for both reads and writes as before, and this field is not shown.

## A limit for the whole site
Besides the limit for each user, you can set how many requests per minute the whole site (all users together) may make. This keeps one heavy user from slowing the server for everyone.

- Write it in .env, for example `EXMENT_API_SITE_LIMIT=600` (requests per minute). 0 turns it off.
- When it is not written, a site on your own server has no such limit (as before).
- On Exment SaaS (cloud), it is 600 per minute from the start.

## Who reached the limit
The screen "Temporary raise of the API rate limit" shows who reached a limit in the last 24 hours: the number of calls refused (429), for each user. Use it to decide whose limit to raise.

- Only the numbers are kept, not the content of the calls or IP addresses.
- The numbers are kept in the cache, so clearing the cache sets them back to 0.

## A limit without an end
In "Temporary raise of the API rate limit", choose "No end" to keep the limit of a user or an API client until it is deleted. Use it for an API client of a daily data link, for example.

- It cannot go over the ceiling of the site (the maximum set on Exment SaaS, for example).
- To stop it, delete it from the list.

[←Back to When the API returns 429](/additional_429_too_many)
