# Guests (people from outside)
Let people from outside, such as customers and partners, sign in to Exment as "guests". A guest sees only what is given to them by name. You invite a guest by mail, or switch an existing user to a guest. A guest always has an end date.  
This page is for system administrators who invite and manage guests, and for the guests who are invited.

Note: This feature is available in Exment v7.3.2 or later.  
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

### Sharing one record
As with users, you can give a guest records one by one with "Share" on a data page.

1. Put the guest in a role group that has "View" (only their own and shared data) on that table. For a table where the guest is in no role group, the guest is not offered as a share target.
2. In "Share" on the data page, choose the guest under "View" or "Edit".

- The guest sees only the shared records. The other records of the table stay hidden.
- A record shared to "Edit" can be changed by the guest.

- A guest whose end date has passed, or who was ended, is signed out at the next page. API tokens they got before stop working too.
- Guests are not among the targets of the notifications and workflows of a table for "all users".

## Open the guests page
Only system administrators can open the guests page.

1. Sign in as a system administrator.
2. Open "Settings: System" > "Guests" (on sites used since older versions, it is under "Admin Setting"; the URL is `/admin/guests`).

- "Guests" is in the menu right after "Data Sync". It is shown only while "Guests (people from outside)" is on. If it is not in the menu, save [Feature Management](/feature) and it is added at the end of "Settings: System".
- While "Guests (people from outside)" is off, the URL answers 404.

At the top of the page are "Invite a guest", "Rules for guests" and "Make a user a guest". Below them are three tabs: "Guests", "Invitations" and "Records".

!["Settings: System" > "Guests" in the menu (Japanese screen)](ja/img/guest/guest_menu_row.png)
![The guests page (Japanese screen)](ja/img/guest/guest_1_tab_guests.png)

## Invite a guest (system administrators)
1. In "Invite a guest" on the guests page, enter:
   - Mail address (required)
   - Company
   - Why
   - May sign in until (90 days if empty): when empty, 90 days from the day the person becomes a guest.
2. Click "Send the invitation".
3. The invitation appears in the "Invitations" tab with the state "Waiting".

- The link in the mail works once, for 7 days.
- If you invite the same mail address again, the earlier link stops working.
- A mail address that is a user already cannot be invited (upper and lower case are the same address). To make a user a guest, use "Make a user a guest" below.
- An invitation still waiting can be revoked with "Revoke" in the "Invitations" tab. Its link stops working.

The states of an invitation:

| State | Meaning |
|---|---|
| Waiting | The link has not been used yet |
| Accepted | The guest has registered |
| Expired | 7 days have passed |
| Revoked | It was revoked, or a new invitation was sent to the same address |

The "Invitations" tab also shows rows marked "Choose a password". These are the links sent when a user is switched to a guest (see "People who sign in only with SSO or LDAP" below).

![Invite a guest (Japanese screen)](ja/img/guest/guest_2_invite.png)

![The Invitations tab (Japanese screen)](ja/img/guest/guest_2_invitations.png)

## Accept an invitation (guests)
1. Open the link in the invitation mail. You do not need to sign in.
2. "You are invited as a guest. Choose your name and a password." is shown. Enter your name and your password twice. The password follows the password rules of the site.
3. Check "I agree to the terms" and click "Start".
4. You are back at the sign-in page. Sign in with your mail address and password.

- When "Require two-factor authentication for guests" is on (it is on at first), you enter a code sent by mail at each sign-in. Even when the site uses Google Authenticator, a guest always gets the code by mail. See [Login (2-factor authentication)](/login_2factor).

![The invitation link page (Japanese screen)](ja/img/guest/guest_3_invite_link.png)

## Rules for guests (system administrators)
Set them in "Rules for guests" on the guests page and click "Save". The line above shows "Guests now: ○, invitations waiting: ○ / at most ○".

| Item | Meaning | At first |
|---|---|---|
| Mail domains that may be invited | One a line. When set, only people of these domains (and the domains under them) can be guests | Empty (any domain) |
| Mail domains that may not be invited | One a line, such as the domain of your company | Empty |
| Guests at most | Guests are not counted as users | Empty (as many as the users) |
| Days without sign-in before a guest ends | A guest who has not signed in for this many days is ended by the nightly job. 0: never | 90 |
| Require two-factor authentication for guests | A guest enters a code sent by mail at each sign-in, even when the site does not use two-factor authentication | On |

- The domains and the limit are checked when you invite, when you switch a user to a guest, and when you bring back an ended guest. When you extend, only the domains are checked. The domains are checked again when the invitation is accepted.
- The limit counts the guests now plus the invitations waiting (the "Choose a password" links are not counted).
- The days without sign-in count from the last sign-in, or, for a guest who never signed in, from the day they became a guest. After the end date is extended or the guest is brought back, they count from that day.

![Rules for guests (Japanese screen)](ja/img/guest/guest_4_rules.png)

## The "Guests" tab: extend, bring back, end (system administrators)
The "Guests" tab shows the name (mail address), the company and "May sign in until". An ended guest shows "(ended)".

Each guest has these buttons:

| Button | What it does |
|---|---|
| Make a user | Switches the guest to an ordinary user (see "Make a guest a user" below) |
| End now | Sets the end date to now. The guest cannot sign in from the next page (only for guests not ended) |
| Extend | Sets a later end date (guests not ended) |
| Bring back (with an end date) | Brings an ended guest back with a new end date. They can sign in again |
| Send the link to choose a password again | Shown only for a guest who has no password of Exment yet (SSO or LDAP only, not ended). Mails a new link (see "People who sign in only with SSO or LDAP" below) |

To extend or bring back:

1. Click "Extend" (for an ended guest, "Bring back (with an end date)").
2. Choose the "New end date" (required). At first it shows 90 days after the current end date (or after today, if it has passed). It must be after tomorrow.
3. Enter the "Reason" (required).
4. Click "Extend" ("Bring back (with an end date)") again.

- The mail 7 days before the end is sent again before the new end date.
- When extending and when bringing back, the domains of the current "Rules for guests" are checked. A guest whose domain may not be invited now cannot be extended ("People of the domain "…" cannot be guests under the rules for guests." is shown).
- The limit is checked only when bringing back.
- A guest who was brought back is not ended by the nightly job until "Days without sign-in before a guest ends" have passed again from that day.
- Extending, bringing back and ending are kept in the "Records" tab.

![The Guests tab (Extend, Bring back) (Japanese screen)](ja/img/guest/guest_5_guest_list.png)

## The "Records" tab (system administrators)
Switches between guests and users, and guests extended, brought back or ended. The latest 300 are shown, newest first.

| Column | Meaning |
|---|---|
| When | The date and time |
| Name | Whom it is about |
| What | "User → guest", "Guest → user", "Extended (new end date)", "Ended" or "Password link sent". "brought back" is added when a guest was brought back |
| By | Who did it. "(automatic)" when the nightly job ended the guest |
| Reason | The reason entered |

- Changes of role groups are also recorded in the history of permission changes.

![The Records tab (Japanese screen)](ja/img/guest/guest_1_tab_records.png)

## The notice before the end, and the nightly job
Every night at 4:25, the job "Guests: tell before a guest ends, end the guests who do not sign in" runs.

- 7 days before a guest's end date, the user who invited them is told by mail (once for each end date; after an extension they are told again). When nobody invited them, or that user is gone, the system administrators are told.
- Guests who have not signed in for "Days without sign-in before a guest ends" are ended. This is kept in the "Records" tab as "(automatic)".

This job needs the scheduled jobs (cron) to be set up. See [Scheduled jobs](/scheduled_jobs). The command is `php artisan exment:guest-daily`. While "Guests (people from outside)" is off, it does nothing.

## Make a user a guest (system administrators)
Make someone a guest, for example a person who left and now works on contract.

1. In "Make a user a guest" on the guests page, enter a mail address or user code and click "Check".
2. The next page shows what the person has now. For each item, choose what happens "After the switch".
3. If you chose "Give to someone else" for any item, enter a mail address or user code in "User to give them to" (another person, not a guest).
4. Enter the "Reason" (required). You can also enter the company and "May sign in until" (90 days if empty).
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
- The switch is kept in the "Records" tab.

A user cannot be switched when they are:

- A system administrator (take them out of the system administrators in the system settings first)
- Yourself
- Already a guest
- Outside the domains of "Rules for guests", or when the guests have reached the limit
- A person who signs in only with SSO or LDAP and has no mail address

![Make a user a guest (Japanese screen)](ja/img/guest/guest_6_to_guest_sso.png)

### People who sign in only with SSO or LDAP
A guest signs in only with a password of Exment. So when a person who signs in only with single sign-on (SSO) or LDAP becomes a guest, a link to choose a password is sent by mail.

1. The check page shows "This person signs in only with single sign-on (SSO) or LDAP. …".
2. After you click "Make a guest", "The person is now a guest. A link to choose a password was sent by mail." is shown.
3. The person opens the link in the mail. It works once, for 7 days.
4. "Choose the password you sign in with as a guest." is shown. They enter the password twice, check "I agree to the terms" and click "Start".
5. They sign in with their mail address and the new password.

- A person with no mail address cannot be switched. Add a mail address first.
- If the mail cannot be sent, "The person is now a guest, but the mail with the link to choose a password could not be sent." is shown. The switch is done. Check [the mail settings](/mailsend_setting), then send the link again as below.
- When the guest ends ("End now", ended by the nightly job, or switched back to a user), the unused links stop working. A link of an ended guest does not work.

**Send the link again** (the mail did not arrive, or 7 days have passed)

1. In the "Guests" tab, click "Send the link to choose a password again" for the person.
2. "A new link is sent and the old one stops working. Send it?" is shown. Click OK to send.
3. A new link (once, for 7 days) is mailed, and the old links stop working. It is kept in the "Records" tab as "Password link sent".

- It cannot be sent to a person who already has a password of Exment, or to an ended guest ("This person needs no link to choose a password" is shown).

![Send the link to choose a password again (Japanese screen)](ja/img/guest/guest_password_link_button.png)

![Send the link to choose a password again (Japanese screen)](ja/img/guest/guest_password_link_confirm.png)
![Check page for an SSO or LDAP user (Japanese screen)](ja/img/guest/guest_6_to_guest_sso.png)

![The Choose a password page (Japanese screen)](ja/img/guest/guest_8_password_link.png)

## Make a guest a user (system administrators)
Make a guest an ordinary user, for example a partner who joined the company.

1. In the "Guests" tab, click "Make a user" for the person.
2. "Domain of the email address" is shown. Check that it is your company's.
3. Check the role groups and organizations to give.
4. "Ask for a new password at the next sign-in" is on at first.
5. Enter the "Reason" (required) and click "Make a user".

- The end date and limits of a guest are removed. The places shared with them stay.
- All their open sessions are closed. When they sign in again, they are a user.

![Make a guest a user (Japanese screen)](ja/img/guest/guest_7_to_user.png)

## Mail templates
Three mail templates are used. They are made the first time they are needed. You can change the text on the [Mail templates](/mail) page.

| Template | When |
|---|---|
| Invitation of a guest | When an invitation is sent |
| Guest: choose a password | When a person who signs in only with SSO or LDAP becomes a guest |
| A guest ends soon | 7 days before a guest's end date, to the user who invited them |

- The bodies of the invitation mail and the password mail (with their links) are not kept in the history of sent mails.
- To send mail, [the mail settings](/mailsend_setting) are needed.

## Limits
- Only system administrators invite, switch, extend and end guests.
- A guest always has an end date. A guest without one cannot be made.
- A guest signs in only with a password of Exment.
- A guest's two-factor code is always sent by mail.
- When "Require two-factor authentication for guests" is on, a guest without an email address cannot sign in and sees a message to contact the administrator. Enter an email address for such guests (v8.0.0 or later).
- A guest cannot make API keys or app passwords.
- When the server setting `EXMENT_GUEST_MAX` (in `.env`) has a number, "Guests at most" cannot be more than it.

## Common problems
| Problem | What to check |
|---|---|
| "This mail address is a user already" | A user cannot be invited. Use "Make a user a guest" above |
| "People of the domain "…" cannot be guests under the rules for guests" | The domains in "Rules for guests" |
| "The guests have reached the limit (○)" | End guests no longer needed, revoke waiting invitations, or change the limit |
| The invitation link shows "This link of an invitation cannot be used" | It was used, 7 days have passed, or it was revoked. Send a new invitation. It is also shown while "Guests (people from outside)" is off |
| A guest sees "Guest sign-in is not available now, or it has expired" | Is "Guests (people from outside)" on? Has the end date passed (you can bring the guest back in the "Guests" tab)? Does the guest sign in with SSO or LDAP? |
| "The new end date must be after tomorrow." | Choose a new end date after tomorrow when extending or bringing back |
| "This person has no mail address, so the link to choose a password cannot be sent." | Add a mail address to the person first |
| A guest without a mail address cannot sign in and is asked to contact the administrator (v7.3.15 or later) | When "Require two-factor authentication for guests" is on, the code is sent to the guest by mail. Add a mail address to the guest |
| The invitation link returns 429 | It was opened many times in a short time. Wait a minute |
| The guests page returns 404 | Is "Guests (people from outside)" on? |
| The guests page returns 403 | Are you signed in as a system administrator? |
| "Guests" is not in the menu | Is "Guests (people from outside)" on? Save [Feature Management](/feature) to add it to the menu |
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
- [Mail settings](/mailsend_setting)
- [Scheduled jobs](/scheduled_jobs)
- [System settings](/system_setting)
