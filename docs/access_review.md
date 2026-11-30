# Review of permissions
Review the users and their permissions regularly. Who is in which role group and organization is written down, and the people chosen decide, for each user, keep, remove or change. The results are kept and shown in the IT audit report.  
It can be used for the "regular review of access rights" that audits such as ISMS ask for.  
This page is for the system administrators who start a review, and for the reviewers (heads of departments and so on).

Note: This feature is available in Exment v7.3.1 or later.  
Note: It is off at first. A system administrator turns on "Periodic review of permissions" in "Settings: System" > "[Feature Management](/feature)" (key `access_review`).

## How it works
1. A system administrator starts a review (it can also start automatically at an interval).
2. The users who may sign in now are written down as they are when it starts.
3. The users are given to the "reviewer" chosen for each organization. The reviewers are told by mail.
4. The reviewers decide keep, remove or change for the users given to them.
5. A system administrator changes the permissions from the decisions. A user decided "Remove" can be stopped from this page (while "Review of accounts not used" is on).
6. A system administrator closes the review. Closed reviews are in the IT audit report.

**The review itself changes no permission.** A system administrator changes them.

## Opening the page
1. Open "Settings: System" > "Review of permissions" (URL `/admin/access_reviews`).
2. Reviewers can also open it from the link in the mail.

- "Review of permissions" is in the menu right below "Accounts not used". It is shown only while "Periodic review of permissions" is on.
- The menu shows it to system administrators, and to people who have users to review in an open review.
- Only system administrators start and close reviews and set the periodic review (the system administrators of the system setting, and the people with the "System" permission by a role group).
- Guests cannot open it.
- While it is off, the URL shows "This feature is not used on this site." (404).

- A reviewer who is not a system administrator also sees "Review of permissions" in the menu (and its parent "Settings: System") while an open review gives them people to review. People with nobody to review do not see it.

!["Review of permissions" in the menu (Japanese screen)](ja/img/access_review/r01_menu.png)
![The page of reviews of permissions (Japanese screen)](ja/img/access_review/r02_page.png)

## Starting a review (system administrators)
1. In "Start a review", enter:
   - Name (required): e.g. "Review of the first half of 2027"
   - Due date: today or later. It may be empty (then no reminder is sent before the due date)
   - Reviewer of each organization: a mail address or user code for each organization. The users of an organization left empty are reviewed by the system administrators
2. Press [Start], then OK on "Start the review? The reviewers will get a mail.".
3. The page of the review opens.

The users who may sign in now are written down. Guests and stopped accounts ([Accounts not used](/account_inactivity)) are left out. For each user, these are written down as they are when it starts:

| Item | Description |
|---|---|
| Role groups | The user's own role groups and those of the user's organizations |
| Organizations | The organizations the user is in |
| Last sign-in | The last sign-in. "Never" when there is none |
| API keys | The number of API keys that can be used now |
| Administrator | A mark when the user is a system administrator |

- Each user goes to the reviewer of one of their organizations. When there is none, they go to the system administrators.
- Nobody is given themselves (a reviewer in their own organization goes to the reviewer of another of their organizations, or to the system administrators).
- The reviewers, and the system administrators when some users go to them, are told by mail.
- The reviewers entered are kept and used for the next reviews (also those started automatically).
- On a site that does not use organizations, "Reviewer of each organization" is not shown, and the system administrators review everyone.

![Start a review (Japanese screen)](ja/img/access_review/r03_start.png)

## Deciding (reviewers and system administrators)
The page of a review lists the users given to you, one per row. System administrators see everyone and a "Reviewer" column.

1. For each user, choose "Keep", "Remove" or "Change".
2. For "Remove" and "Change", write why in "Comment" (required).
3. Press [Save] at the bottom. "N saved." is shown.

- You need not decide everyone at once. What you decided is saved. You can change it until the review is closed.
- A reviewer sees only the users given to them. The count at the top ("N of M decided") is also of their own users.
- You cannot decide your own row: it shows "You (another person decides)". The row of a system administrator is decided by another system administrator. On a site with one system administrator, that row stays "Not decided".
- Who decided and when is shown under the comment.

| Decision | Meaning |
|---|---|
| Keep | The permissions are right |
| Remove | The access should go (a comment is required) |
| Change | The permissions should be changed (a comment is required) |

![A review (Japanese screen)](ja/img/access_review/r04_review_page.png)
![A review (Japanese screen)](ja/img/access_review/r04b_review_table.png)

## Acting on the decisions (system administrators)
The review changes no permission. A system administrator looks at the decisions and changes the permissions.

- For "Change", change the [role groups](/role_group) or [organizations](/organization).
- A row decided "Remove" has a [Stop] button. The button is shown only while "Review of accounts not used" is on in [Feature Management](/feature), because a stopped account is brought back on its page. It stops that account. The reason is '"Remove" in the review of permissions "(name of the review)"' and the comment. For stopped accounts, see [Accounts not used](/account_inactivity).
- A stopped user has a "Stopped" mark.

While it is off, the row shows instead: "To stop the account, turn on "Review of accounts not used" in Feature Management (a stopped account is brought back on its page)."

![A "remove" row (Japanese screen)](ja/img/access_review/r05_remove_row.png)

## Closing a review (system administrators)
1. Press [Close the review] on the page of the review.
2. Press OK on "Close the review? The decisions can no longer be changed.".

- A closed review is kept as it is. Users not decided stay "Not decided".
- Closed reviews are in the IT audit report, in the section "Review of permissions". For the reviews closed in the period of the report, each user with Review, Closed, user, Decision, Decided by and Comment.

## Reviews
"Reviews" at the bottom lists the reviews, newest first (up to 100).

| Column | Description |
|---|---|
| Name | Opens the page of the review |
| State | Open, Closed |
| Due date | The due date |
| Progress | "N of M decided" |
| Started | The day it started |

A reviewer sees only the reviews that have users given to them.

## Periodic review (system administrators)
Set "Periodic review" and press [Save].

| Item | Description | At first |
|---|---|---|
| Start automatically | Not automatically, Every 6 months, Every year | Not automatically |
| Due date (days after the start) | The due date of a review started automatically. 1 to 365 | 30 |
| Remind how many days before the due date | 0: no reminder. 0 to 60 | 7 |

- An automatic review starts on the night when 6 months (a year) have passed since the last review started. When there is no review yet, it starts the night of the day you set it.
- An automatic review is named "Periodic review (date)". Its reviewers are the last "Reviewer of each organization".
- The reminder is sent once per review, when the due date is closer than the days set. It goes to the reviewers who still have users not decided (also for reviews started by hand; never for a review without a due date).

![Periodic reviews (Japanese screen)](ja/img/access_review/r06_schedule.png)

## The nightly job
Every night at 4:40, the job "Review of permissions: start on schedule and remind before the due date" runs. It starts the automatic reviews and sends the reminders.

The job needs the scheduled jobs (cron) to be set. See [Scheduled jobs](/scheduled_jobs). The command is `php artisan exment:access-review`. While "Periodic review of permissions" is off, it does nothing.

## Mail templates
These mail templates are used. They are made the first time they are needed. You can change the text on the [Mail template](/mail) page.

| Template | When |
|---|---|
| Review of permissions | A review starts (to the reviewers) |
| Review of permissions: due soon | Before the due date (to the reviewers who still have users not decided) |

- The people of an organization with no reviewer go to the system administrators (the system administrators of the system setting and the people with the "System" permission by a role group).
- Each template is made once, in the language of the time it is made, and the same text goes to everybody.

- Sending mail needs the [Mail send setting](/mailsend_setting).

## Common problems
| Problem | What to check |
|---|---|
| "For remove and change, write why in the comment." | "Remove" and "Change" need a comment |
| "You cannot decide about yourself (another system administrator decides)." | Your own row is decided by another person |
| "This user of this review cannot be decided (a closed review, or not given to you)." | Is the review closed? Is the user given to you? |
| A reviewer gets 403 on the page | Does the review have users given to that person? |
| I entered a reviewer, but the users went to the system administrators | Check the mail address or user code. Are the users in that organization? |
| A user is not in the review | Guests and stopped accounts are left out. Users made after the start are not in it either |
| The review does not start automatically | Is "Start automatically" set? Have 6 months (a year) passed since the last start? Are the scheduled jobs (cron) running? |
| The mail does not arrive | The mail send setting. Does the reviewer have a mail address? |
| The page says "This feature is not used on this site." | Is "Periodic review of permissions" on? |

## Related pages
- [Feature Management](/feature)
- [Accounts not used](/account_inactivity)
- [Permission](/permission)
- [Role group / Authority setting](/role_group)
- [Organization](/organization)
- [User / Login user](/user)
- [Mail template](/mail)
- [Mail send setting](/mailsend_setting)
- [Scheduled jobs](/scheduled_jobs)
