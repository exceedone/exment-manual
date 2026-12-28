# Accounts not used
Tell the users who have not signed in for a long time by mail. If an account is still not used, it is stopped (by the nightly job). System administrators can also stop an account and bring it back by hand.  
If you choose a column for the leaving date, the people past their leaving date can be listed or stopped automatically. The people in no organization are listed too.  
This page is for system administrators.

Note: This feature is available in Exment v7.3.3 or later.  
Note: It is off at first. A system administrator turns on "Review of accounts not used" in "Settings: System" > "[Feature Management](/feature)" (key `account_inactivity`). While it is off, the page does not open and the nightly job does nothing.

## How it works
1. Every night, for each user, the days since the last use are counted.
2. A person not used for "Days without signing in before telling" (90 at first) is told by mail. The system administrators get the list of the people told, in one mail.
3. If the account is still not used "Days after telling before stopping" (30 at first) after that, it is stopped.
4. An account is always told first. It is never stopped without being told.
5. If the person signs in again in between, the days are counted again from then.

"The last use" is the newest of:

- the last sign-in (from the record of sign-ins)
- the day the user was made
- the last use of an API key (when "For accounts that use API keys, a day the key was used counts as a sign-in" is on; on at first)

The counting starts from the first night the nightly job runs after the feature is turned on. Until "Days without signing in before telling" (90 at first) have passed since that night, nobody is told or stopped. When the job has not run for 7 days or more (for example while the feature was off), the counting starts again from the night it runs.  
The record of sign-ins is kept from v7.3.0. So a site updated from v7.2 does not tell everybody on the first night either.

These people are not counted:

- guests (they have their own rules: [Guests (people from outside)](/guest))
- system administrators (when "Do not count the system administrators" is on; on at first)
- the people written in "Users not counted"
- the people already stopped

## A stopped account
When an account is stopped:

- The person cannot sign in, by any way: password, single sign-on (SSO) or LDAP.
- Their open pages are closed. The next page they open goes back to the login page with "This account is stopped. Ask an administrator."
- The API and the plugins' API cannot be used.
- Their API keys and app passwords stop. Their OAuth tokens stop too.
- If a new way of signing in (SSO and so on) is made for the person later, it is stopped too.

When the account is brought back, the person can sign in again. The API keys are not brought back: the person makes new ones.

## Opening the page
Only system administrators can open this page (the system administrators of the system setting, and the people with the "System" permission by a role group).

1. Sign in as a system administrator.
2. Open "Settings: System" > "Accounts not used" (URL `/admin/account_inactivity`).

- "Accounts not used" is in the menu right below "Guests". It is shown only while "Review of accounts not used" is on.
- While it is off, the URL shows "This feature is not used on this site." (404).

From the top, the page has "Rules", "Stop an account", "Attention" (only when there is someone), "Accounts stopped and accounts told" and "Records".

!["Accounts not used" in the menu (Japanese screen)](ja/img/account_inactivity/a01_menu.png)
![The page of accounts not used (Japanese screen)](ja/img/account_inactivity/a02_page.png)

## Rules
Set the rules in "Rules" and press [Save].

| Item | Description | At first |
|---|---|---|
| Days without signing in before telling | The people not used for these days are told. 1 to 3650 | 90 |
| Days after telling before stopping | Stopped if still not used these days after being told. 0: never stopped (only told). 0 to 3650 | 30 |
| Do not count the system administrators (stop them by hand) | When on, system administrators are neither told nor stopped | On |
| For accounts that use API keys, a day the key was used counts as a sign-in | Keeps integration accounts that only use the API from being stopped | On |
| Leaving date column | A date column of the users used as the leaving date (see "Leaving date" below) | Not used |
| When the leaving date has passed | Nothing / Show under "Attention" / Stop (automatic) | Show under "Attention" |
| Users not counted | Mail addresses or user codes, one per line | Empty |

- The last system administrator is never stopped.
- The people in "Users not counted" are shown by their user code after saving. A person who is not found is not kept.
- The nightly job runs from the night of the day you turn the feature on. If the values at first do not suit you, save "Rules" right after turning it on.

![The rules (Japanese screen)](ja/img/account_inactivity/a03_rules.png)

## Leaving date
Make a date column ("Date" or "Date and time") in the users table and enter the leaving dates.

1. In "Leaving date column", choose that column.
2. Choose what to do when the leaving date has passed.
3. Press [Save].

| Choice | What happens |
|---|---|
| Nothing | Nothing |
| Show under "Attention" | The people past their leaving date are shown under "Attention" on this page. They are not stopped |
| Stop (automatic) | The nightly job stops the accounts of the people past their leaving date. The reason is "Past the leaving date (date) (automatic)" |

- The leaving date itself does not count. The person is "past" from the next day.
- Dates such as 2026-11-30 and 2026/11/30 are read.
- The leaving date wins over "Users not counted" and "Do not count the system administrators": those people are also listed or stopped once past their leaving date. Only the last system administrator is never stopped.
- People already stopped are not shown.

### Protections when stopping automatically
So that a wrong column does not stop everyone:

- **The number is confirmed when you save.** When you choose "Stop (automatic)", or change the column, it is not saved at once. The page says "N people will be stopped the next night (at most M a night). If that is right, check the confirmation and save again." Check "I checked that N people will be stopped the next night" and press [Save] again.
- **The night stops at most a limit.** The limit is 5, or 5% of the people who may sign in, the smaller (at least 1).
- **Over the limit, nobody is stopped.** The system administrators get the mail "Too many people past their leaving date: nobody was stopped". While it is over the limit, this mail comes every night. Check the column and the dates in it.

![Leaving dates (Japanese screen)](ja/img/account_inactivity/a04_leaving.png)
![Leaving dates (Japanese screen)](ja/img/account_inactivity/a04b_leaving_confirm_full.png)

## Attention
"Attention" is shown only when there are such people.

| Why | Description |
|---|---|
| Past the leaving date (date) | People past their leaving date and not stopped yet (with "Show under "Attention"" or "Stop (automatic)") |
| In no organization | People who may sign in but are in no organization. Only on sites that use organizations. Guests are not shown |

A person who left may only have been taken out of the organizations and can still sign in. Decide whether to stop them with "Stop an account" above.

![Attention (Japanese screen)](ja/img/account_inactivity/a05_attention.png)

## Stopping an account by hand
1. In "Stop an account", enter the mail address or user code in "User".
2. Enter a "Reason" (required).
3. Press [Stop], then OK on "Stop this account?".

You cannot stop:

- without a reason ("Enter a reason.")
- your own account ("You cannot stop your own account.")
- the last system administrator ("This is the last system administrator, so it cannot be stopped."), that is, when no other system administrator who is not stopped remains

![Stop an account (Japanese screen)](ja/img/account_inactivity/a06_suspend.png)

## Bringing an account back
"Accounts stopped and accounts told" lists the people stopped and told. The state is "Stopped" or "Told".

1. In the row of the person, enter the reason in "Reason" (required).
2. Press [Bring back], then OK on "Bring this account back? It will be able to sign in.".

- Bringing back also clears "Told". But "the last use" does not change. If the person still does not sign in, they are told again the next night and stopped again after the days. Ask the person to sign in after you bring them back.
- The API keys are not brought back. Ask the person to make new ones.

![Accounts stopped and told (Japanese screen)](ja/img/account_inactivity/a07_list.png)

## Records
The records of stopping, bringing back and telling. The newest 300 are shown.

| Column | Description |
|---|---|
| When | The date and time |
| User | Who it is about |
| What | Stopped, Brought back, Told |
| By | Who did it. "(automatic)" for the nightly job |
| Reason | The reason entered. For an automatic stop, such as "Not used for ... days (automatic)" |

![Records (Japanese screen)](ja/img/account_inactivity/a08_log.png)

## The nightly job
Every night at 4:20, the job "Accounts not used: tell and stop" runs. It tells, stops, and stops at the leaving dates.

The job needs the scheduled jobs (cron) to be set. See [Scheduled jobs](/scheduled_jobs). The command is `php artisan exment:account-inactivity`. While "Review of accounts not used" is off, it does nothing.

## Mail templates
These mail templates are used. They are made the first time they are needed. You can change the text on the [Mail template](/mail) page.

| Template | When | To |
|---|---|---|
| Account not used | A person not used for a long time is found | The person |
| Accounts not used (administrators) | The list of the people told that night | System administrators |
| Stopping at the leaving dates held | More people past their leaving date than the limit of a night | System administrators |

- Sending mail needs the [Mail send setting](/mailsend_setting).
- A person without a mail address gets no mail. They are still counted as "Told", and stopped after the days.

- "System administrators" in the table are the system administrators of the system setting and the people with the "System" permission by a role group (the people of its organizations too).
- When an account is stopped (by the night or by hand), the person gets no mail. It is kept in "Records".
- Each template is made once, in the language of the time it is made, and the same text goes to everybody. For another language, change the text on the [Mail template](/mail) page.

## When the feature is turned off
- The page and menu cannot be used, and the nightly job does nothing.
- **Stopped accounts stay stopped.** To bring one back, turn the feature on again and bring it back on this page.

## Common problems
| Problem | What to check |
|---|---|
| "This account is stopped. Ask an administrator." and the person cannot sign in | The account is stopped. A system administrator brings it back in "Accounts stopped and accounts told" |
| A person brought back was stopped again | Bringing back does not change "the last use". Ask the person to sign in after bringing them back. Put people who never use it in "Users not counted" |
| The API does not work after bringing back | The API keys are not brought back. Make a new API key |
| An integration account may be stopped | Turn on "For accounts that use API keys, a day the key was used counts as a sign-in", or put it in "Users not counted". A day an OAuth token was used does not count, so put an account that connects with OAuth in "Users not counted" |
| "This is the last system administrator, so it cannot be stopped." | No other system administrator who is not stopped remains. Make another system administrator first |
| "You cannot stop your own account." | Ask another system administrator |
| "That user was not found." | Check the mail address or user code |
| Many people were told on the night "Days without signing in before telling" had passed after turning it on | The people who have not used it since the counting started are told together on that night. They are stopped only after "Days after telling before stopping". To never stop, set it to 0 |
| People past their leaving date are not stopped | Is the action "Stop (automatic)"? Is the number over the limit (the administrators get a mail)? Is it the leaving date itself? Are the scheduled jobs (cron) running? |
| The mail does not arrive | The mail send setting. Does the person have a mail address? Are the scheduled jobs (cron) running? |
| The page says "This feature is not used on this site." | Is "Review of accounts not used" on? |
| The page is 403 | Are you signed in as a system administrator? |

## Related pages
- [Feature Management](/feature)
- [Review of permissions](/access_review)
- [Guests (people from outside)](/guest)
- [User / Login user](/user)
- [Organization](/organization)
- [Role group / Authority setting](/role_group)
- [API keys](/api_key)
- [Mail template](/mail)
- [Mail send setting](/mailsend_setting)
- [Scheduled jobs](/scheduled_jobs)
