# Guests (people from outside)
Let people from outside, such as customers and partners, sign in to Exment as "guests". A guest sees only what is given to them by name. You invite a guest by mail, or switch an existing user to a guest. A guest may sign in only until an end date.  
This page is for system administrators who invite and manage guests, and for the guests who are invited.

Note: This feature is available in Exment v7.3.1 or later.  
Note: It is off at first. A system administrator turns on "Guests (people from outside)" in "Settings: System" > "[Feature Management](/feature)". While it is off, guests cannot sign in (guests already registered cannot sign in either).

## What a guest can and cannot do
A guest views and edits data like a user. But the settings made for "everyone" do not reach a guest.

| Item | For a guest |
|---|---|
| View and edit data | Only what is given by name: by adding the guest to a role group, or by sharing data with them |
| "All users may view / edit" of a table | Does not reach guests. They do not see that table unless it is given to them |
| "All users" of a plugin | Does not reach guests |
| System dashboards | Not shown |
| System permissions (the "System" permissions of a role group) | Not usable, even in a role group that has them |
| System administrator | A guest cannot be one |
| See other users | Only themselves and the user who invited them. Some plugins also show the people of the same project and so on |
| See organizations | Only the organizations the guest belongs to |
| API keys and app passwords (WebDAV) | Cannot be made |
| How to sign in | A password of Exment only. Not with single sign-on (SSO) or LDAP |

<!-- To check: whether a guest can be chosen in "Share" of data, and what they see after it -->

- A guest whose end date has passed, or who was ended, is signed out at the next page. API tokens they got before stop working too.
- Guests are not among the targets of the notifications and workflows of a table for "all users".

## Open the guests page
Only system administrators can open the guests page, and only while "Guests (people from outside)" is on.

1. Sign in as a system administrator.
2. Open `https://<Exment URL>/admin/guests`.

<!-- To check: the guests page is not in the menu. Decide whether there is a way from the menu, or add one -->

The page has five parts, from the top: "Invite a guest", "Rules for guests", "Make a user a guest", "Invitations" and "Guests".

<!-- Screenshot: the whole guests page ("Invite a guest", "Rules for guests", "Make a user a guest", "Invitations", "Guests") -->

## Invite a guest (system administrators)
1. In "Invite a guest" on the guests page, enter:
   - Mail address (required)
   - Company
   - Why
   - May sign in until (optional): when empty, 90 days from the day the person becomes a guest.
2. Click "Send the invitation".
3. The invitation appears in "Invitations" with the state "Waiting".

- The link in the mail works once, for 7 days.
- If you invite the same mail address again, the earlier link stops working.
- A mail address that is a user already cannot be invited (upper and lower case are the same address). To make a user a guest, use "Make a user a guest" below.
- An invitation still waiting can be revoked with "Revoke" in "Invitations". Its link stops working.

The states of an invitation:

| State | Meaning |
|---|---|
| Waiting | The link has not been used yet |
| Accepted | The guest has registered |
| Expired | 7 days have passed |
| Revoked | It was revoked, or a new invitation was sent to the same address |

<!-- Screenshot: the fields of "Invite a guest" and the "Invitations" list -->

## Accept an invitation (guests)
1. Open the link in the invitation mail. You do not need to sign in.
2. "You are invited as a guest. Choose your name and a password." is shown. Enter your name and your password twice. The password follows the password rules of the site.
3. Check "I agree to the terms" and click "Start".
4. You are back at the sign-in page. Sign in with your mail address and password.

- When "Require two-factor authentication for guests" is on (it is on at first), you enter a code at each sign-in. See [Login (2-factor authentication)](/login_2factor).

<!-- To check: the method of the two factors follows the site setting (mail when none). Check what a guest gets on a site that uses Google Authenticator -->
<!-- Screenshot: the page of the invitation link (name, password, terms, "Start") -->

## Rules for guests (system administrators)
Set them in "Rules for guests" on the guests page and click "Save". The line above shows "Guests now: ○, invitations waiting: ○ / at most ○".

| Item | Meaning | At first |
|---|---|---|
| Mail domains that may be invited | One a line. When set, only people of these domains (and the domains under them) can be guests | Empty (any domain) |
| Mail domains that may not be invited | One a line, such as the domain of your company | Empty |
| Guests at most | Guests are not counted as users | Empty (as many as the users) |
| Days without sign-in before a guest ends | A guest who has not signed in for this many days is ended by the nightly job. 0: never | 90 |
| Require two-factor authentication for guests | A guest enters a code at each sign-in, even when the site does not use two-factor authentication | On |

- The domains and the limit are checked when you invite and when you switch a user to a guest. The domains are checked again when the invitation is accepted.
- The limit counts the guests now plus the invitations waiting.
- The days without sign-in count from the last sign-in, or, for a guest who never signed in, from the day they became a guest.

<!-- Screenshot: the fields of "Rules for guests" and the line with the numbers -->

## The list of guests, and ending a guest (system administrators)
"Guests" shows the name (mail address), the company and "May sign in until". An ended guest shows "(ended)".

- "End now" sets the end date to now. The guest cannot sign in from the next page.
- "Make a user" switches the guest to an ordinary user (see "Make a guest a user" below).

<!-- To check: there is no way in the list to extend the end date or to bring back an ended guest (the mail before the end says "extend the end date on the Guests page"). Decide how, and write it -->
<!-- Screenshot: the "Guests" list ("Make a user", "End now") -->

## The notice before the end, and the nightly job
Every night at 4:10, the job "Guests: tell before a guest ends, end the guests who do not sign in" runs.

- 7 days before a guest's end date, the user who invited them is told by mail (once a guest). When nobody invited them, or that user is gone, the system administrators are told.
- Guests who have not signed in for "Days without sign-in before a guest ends" are ended.

This job needs the scheduled jobs (cron) to be set up. See [Scheduled jobs](/scheduled_jobs). The command is `php artisan exment:guest-daily`. While "Guests (people from outside)" is off, it does nothing.

## Make a user a guest (system administrators)
Make someone a guest, for example a person who left and now works on contract.

1. In "Make a user a guest" on the guests page, enter a mail address or user code and click "Check".
2. The next page shows what the person has now. For each item, choose what happens "After the switch".
3. If you chose "Give to someone else" for any item, enter a mail address or user code in "User to give them to" (another person, not a guest).
4. Enter the "Reason" (required). You can also enter the company and "May sign in until" (when empty, 90 days).
5. Click "Make a guest".

| Item | Choices (bold: the default) |
|---|---|
| Role groups | **Take off**, Keep |
| Organizations | **Take off**, Keep |
| External share links of file sharing | **Take off**, Keep |
| Workflows waiting for this person | **Take off**, Keep, Give to someone else |
| Own dashboards and views | **Keep**, Give to someone else |
| Notifications sent to this person | **Take off**, Keep, Give to someone else |
| Data this person is in charge of (user columns) | **Keep**, Give to someone else |
| API keys and app passwords | Always "All stopped" |

- Even if role groups or organizations are kept, a guest cannot use the "everyone" settings or system permissions.
- All their open sessions are closed.
- Up to 5,000 records in charge can be given to someone else. If there are more, give some of them by hand first. No notifications are sent when records are given.
- The switch is recorded with who, when, why and what was taken off. Changes of role groups are also recorded in the history of permission changes.

<!-- To check: where the record of the switches can be seen on screen (the logs page or other) -->

A user cannot be switched when they are:

- A system administrator (take them out of the system administrators in the system settings first)
- Yourself
- Already a guest
- Outside the domains of "Rules for guests", or when the guests have reached the limit

Note: A person who signed in with single sign-on (SSO) or LDAP also becomes a guest. But a guest can sign in only with a password of Exment.

<!-- To check: how a person who signed in only with SSO or LDAP gets a password of Exment after becoming a guest -->
<!-- Screenshot: the "Make a user a guest" check page (the table of Item / Now / After the switch) -->

## Make a guest a user (system administrators)
Make a guest an ordinary user, for example a partner who joined the company.

1. In the "Guests" list on the guests page, click "Make a user" for the person.
2. "Domain of the email address" is shown. Check that it is your company's.
3. Check the role groups and organizations to give.
4. "Ask for a new password at the next sign-in" is on at first.
5. Enter the "Reason" (required) and click "Make a user".

- The end date and limits of a guest are removed. The places shared with them stay.
- All their open sessions are closed. When they sign in again, they are a user.

<!-- Screenshot: the "Make a guest a user" page (domain, role groups, organizations, reason) -->

## Mail templates
Two mail templates are used. They are made the first time they are needed. You can change the text on the [Mail templates](/mail) page.

| Template | When |
|---|---|
| Invitation of a guest | When an invitation is sent |
| A guest ends soon | 7 days before a guest's end date, to the user who invited them |

- The body of the invitation mail (with its link) is not kept in the history of sent mails.
- To send mail, [the mail settings](/mailsend_setting) are needed.

## Limits
- Only system administrators invite, switch and end guests.
- A guest signs in only with a password of Exment.
- A guest cannot make API keys or app passwords.
- When the server setting `EXMENT_GUEST_MAX` (in `.env`) has a number, "Guests at most" cannot be more than it.

## Common problems
| Problem | What to check |
|---|---|
| "This mail address is a user already" | A user cannot be invited. Use "Make a user a guest" above |
| "People of the domain "…" cannot be guests under the rules for guests" | The domains in "Rules for guests" |
| "The guests have reached the limit (○)" | End guests no longer needed, revoke waiting invitations, or change the limit |
| The invitation link shows "This link of an invitation cannot be used" | It was used, 7 days have passed, or it was revoked. Send a new invitation. It is also shown while "Guests (people from outside)" is off |
| A guest sees "Guest sign-in is not available now, or it has expired" | Is "Guests (people from outside)" on? Has the end date passed? Was the guest ended? Does the guest sign in with SSO or LDAP? |
| The invitation link returns 429 | It was opened many times in a short time. Wait a minute |
| The guests page returns 403 | Are you a system administrator? Is "Guests (people from outside)" on? |
| The mail before the end does not arrive | Do the scheduled jobs (cron) run? The mail settings |
| "A system administrator cannot be made a guest" | Take them out of the system administrators in the system settings first |

## Related
- [Feature Management](/feature)
- [Users and login users](/user)
- [Organizations](/organization)
- [Roles and permissions](/permission)
- [Role groups](/role_group)
- [Login settings](/login_setting)
- [Login (2-factor authentication)](/login_2factor)
- [API keys](/api_key)
- [Mail templates](/mail)
- [Scheduled jobs](/scheduled_jobs)
- [System settings](/system_setting)
