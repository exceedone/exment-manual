# Safety check
This function checks the safety of employees by LINE and email in an emergency, such as an earthquake or a typhoon.  
An administrator can send a safety check from the screen, and a safety check can also be sent automatically when an earthquake at or above the set seismic intensity occurs.  
The answers can be checked on the safety check screen and in the safety check answer table.  
※ The safety check is available from v7.0.0.  
This page is for system administrators who prepare and send safety checks.

<svg class="flow" viewBox="0 0 760 200" role="img" aria-label="The flow of a safety check">
<title>Sent by hand, as a drill or by an earthquake, it reaches people by LINE and email; they answer; the administrator checks the answers and resends to those who have not answered</title>
<defs><marker id="sc1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="60" width="150" height="80" rx="8"/><text x="85" y="86">Start</text><text class="sub" x="85" y="112">manual, drill, earthquake</text>
<rect class="box main" x="200" y="60" width="150" height="80" rx="8"/><text x="275" y="86">Send</text><text class="sub" x="275" y="112">an answer record per user</text>
<rect class="box" x="390" y="20" width="150" height="60" rx="8"/><text x="465" y="42">LINE</text><text class="sub" x="465" y="62">buttons on a card</text>
<rect class="box" x="390" y="120" width="150" height="60" rx="8"/><text x="465" y="142">Email</text><text class="sub" x="465" y="162">answer page from the link</text>
<rect class="box" x="590" y="60" width="160" height="80" rx="8"/><text x="670" y="86">Check the answers</text><text class="sub" x="670" y="112">safety check screen</text>
<path class="line" marker-end="url(#sc1)" d="M160 100H198"/>
<path class="line" marker-end="url(#sc1)" d="M350 90C370 90 370 50 388 50"/>
<path class="line" marker-end="url(#sc1)" d="M350 110C370 110 370 150 388 150"/>
<path class="line" marker-end="url(#sc1)" d="M540 50C565 50 565 90 588 90"/>
<path class="line" marker-end="url(#sc1)" d="M540 150C565 150 565 110 588 110"/>
<path class="line" marker-end="url(#sc1)" d="M670 140V190H275V142"/><text class="sub" x="472" y="184">resend to those not answered, then close</text>
</svg>

The steps until you use it are as follows.

1. Do the [preparation](/safety_check?id=preparation) (LINE, mail and the task schedule).
2. Set the [safety check settings](/safety_check?id=safety-check-settings) (whether to send automatically for an earthquake, and so on).
3. [Send a safety check](/safety_check?id=sending-a-safety-check).
4. The employees [answer](/safety_check?id=answering).
5. [Check the answers](/safety_check?id=checking-the-answers) and, if needed, [resend or close](/safety_check?id=resending-and-closing).

![Safety check card received on LINE](img/safety_check/safety_check_line_card.png)

## How the safety check works
- Each time a safety check is sent, one data record is created in "Safety Check Events".
- At the same time, one data record of "Safety Check Answers" is created for each target user, with the answer status "not_answered" (not answered yet). At first every user is a target; "Target Organizations", "Target View" and "Excluded Users" of the safety check settings narrow them down.
- The safety check is sent to each user as follows. Users who receive both LINE and email can answer from either of them.

| Method | Sent to | How to answer |
| --- | --- | --- |
| LINE | Users who have [linked their LINE account](/line?id=linking-a-line-account) | The "Safe", "Minor Injury" and "Need Help" buttons on the card |
| Email | Users who have an email address (including users who have linked their LINE account) | The answer page opened from the link in the email (no login required) |

※ Nothing is sent to users who have neither linked their LINE account nor registered an email address.

### Trigger types
A safety check has the following trigger types.

| Trigger type | Description |
| --- | --- |
| Manual | An administrator sends it from the safety check screen. It can be used in any emergency, such as an earthquake, a typhoon or a fire. |
| Drill | Sent in the same way as "Manual". "[Drill]" is added to the beginning of the title of the messages. |
| JMA Auto | Sent automatically when an earthquake at or above the set seismic intensity occurs. |

## Preparation
First, a system administrator turns "Safety check" on in "Settings: System" ("Admin Setting" on sites used since older versions) → "[Feature Management](/feature)". On a new site it is off at first (sites that already used the safety check keep it on).

The other preparation depends on how you use it.

| How you use it | What to prepare |
| --- | --- |
| **To send by LINE** | Set up [LINE integration](/line) (the LINE Official Account, "LINE Setting" in the system settings, and the webhook), and ask each user to link their LINE account. |
| **To send by email** | Set up [mail sending](/mailsend_setting). Also check [Mail settings](/safety_check?id=mail-settings). |
| **To send automatically when an earthquake occurs** | You need to set up the [task schedule](/additional_task_schedule). The Exment server must also be able to access the API that provides earthquake information (https://api.p2pquake.net). |

※ Only users with the system administrator permission can use the safety check screen.

## Installation
The tables and the menu used by the safety check are created automatically when Exment is installed or updated.  
For an existing environment, run "php artisan exment:update" by following the [update](/update) procedure.

The following items are created.

| Type | Name | Description |
| --- | --- | --- |
| Table | Safety Check Events | One data record is created each time a safety check is sent. |
| Table | Safety Check Answers | One data record is created for each safety check and each user. |
| Menu | Safety Check | The screen to send, resend and close safety checks. |
| Mail template | Safety check mail | The template of the safety check email. |
| LINE Flex template | Safety Check | Its Flex key is "safety_check". The content of the safety check card on LINE is fixed, so editing this template does not change the card. Do not select it in the notification settings, and do not edit or delete it. |

※ If they are not created, run "php artisan exment:patchdata line_safety_check".

## Safety check settings
1. Click "Settings: System" > "Safety Check Settings" in the left menu (the URL is `/admin/safety_check_setting`). It also opens from "Recipient settings" on the safety check screen.
2. Set the following items and click [Save].

![Safety Check Settings](img/safety_check/safety_check_setting.png)

| Item | Description |
| --- | --- |
| Auto-send on Earthquake | If YES, a safety check is sent automatically when an earthquake at or above "Minimum Seismic Intensity to Auto-send" occurs. If NO, safety checks can only be sent from the safety check screen.<br />Initial value: NO |
| Minimum Seismic Intensity to Auto-send | Select the seismic intensity for automatic sending from Shindo 4, 5 Lower, 5 Upper, 6 Lower, 6 Upper and 7. It is compared with the maximum intensity in the whole country of the earthquake information. It cannot be narrowed down by region.<br />Initial value: Shindo 5 Lower |
| Resend Interval (minutes) | How long (minutes) a safety check is not sent again for the same earthquake. Several pieces of information (preliminary, detailed, corrected, and so on) are announced for one earthquake. Information about the same earthquake that arrives within this time after sending does not trigger another safety check. For a different earthquake, a safety check is sent regardless of this time.<br />Initial value: 60 |
| Additional Response Window (minutes) | How long (minutes) messages sent after pressing an answer button on LINE are recorded as "additional responses". The window is extended each time an additional response is sent.<br />Initial value: 60 |
| Earthquake History Range (minutes) | No safety check is sent automatically for earthquake information issued more than this number of minutes ago. This prevents mass sending for past earthquakes right after the function is enabled or after the task schedule has stopped. Normally, leave it at "10".<br />Initial value: 10 |
| Manual Resend Interval (minutes) | How long (minutes) after [Resend] is executed until it can be executed again. 0 means no limit.<br />Initial value: 5 |
| Mail Answer Link Expiry (days) | How many days the answer link in the mail can be used after it is sent. The link of a closed safety check cannot be used even within this period. Users who have not answered and whose link has expired get a new link with [Resend]. 0 means no expiry (at most 3650).<br />Initial value: 7 |
| Target Organizations | Sends only to the users who belong to the selected organizations (including their child organizations). When empty, it is sent to every user. It is also sent to every user when organizations are not used, or when all the selected organizations have been deleted. |
| Target View | When a view of the user table is selected, sends only to the users that match the conditions of that view (e.g. "Employment type" is "Employee"). When empty, it does not narrow down. A summary view cannot be selected. |
| Excluded Users | The selected users never receive it (e.g. users who have left, external users). |

※ For the numeric items other than "Manual Resend Interval (minutes)" and "Mail Answer Link Expiry (days)", if 0 or an empty value is saved, the initial value is used.  
※ "Target Organizations", "Target View" and "Excluded Users" are available in Exment v7.3.0 or later. When they are combined, it is sent to the users who match all of them.
- The same recipients are used for manual or drill sending, [Resend], and the automatic sending on an earthquake (exment:safetywatch).
- Users who are not recipients get no answer data, and are not counted as "not answered".
- A user removed from the recipients after a send is not sent a resend. Their earlier answer data stays.

## Mail settings

### Answer link
A safety check email contains a link that opens the answer page (answer link). Note the following two points.

- **Use a URL that employees can open**: the answer link is created from the Exment URL.
    - When a safety check is sent automatically for an earthquake, "APP_URL" in the ".env" file is used. Set "APP_URL" to a URL that employees can access from outside the company.
    - When you send from the screen, also open Exment at a URL that employees can access, and send.
- **Changing "APP_KEY" makes the links already sent invalid**: the answer link has a signature that uses "APP_KEY" in the ".env" file. If "APP_KEY" is changed after the email is sent, send new links with [Resend].

### Mail template
The subject and body of the email can be changed in "Safety check mail" of the [mail templates](/mail). The initial values are as follows.

~~~
Subject:
[${system:site_name}] ${safety_title}

Body:
${safety_body}

Please answer your safety status from the link below.
${answer_url}

Link your LINE account to receive and answer via LINE next time.
~~~

| Variable | Description |
| --- | --- |
| ${safety_title} | The title of the safety check. For a drill, "[Drill]" is added to the beginning. |
| ${safety_body} | The date and time the safety check was triggered, and the earthquake information (for "JMA Auto"). |
| ${answer_url} | The answer link. |

※ If "${answer_url}" is removed from the body, users cannot answer from the email. Be sure to keep it.

## Sending a safety check

### Opening the screen
Click "Admin Setting" > "Safety Check" in the left menu (in v7.0 it is at the top of the left menu). You can also open it from the following URL.

~~~
http(s)://(Exment URL)/safety_check
~~~

> Note: the URL is for the default without "/admin" (a site newly installed with v7.2.1 or later). If `ADMIN_ROUTE_PREFIX` in `.env` has a value (an older site has "admin"), add it after the URL of the site (e.g. `http(s)://(Exment URL)/admin/safety_check`). For details, see [Change / delete "admin" included in URL](/additional_prefix).

### Sending manually or as a drill
1. Enter the title of the safety check in "Title" of "Send New" (example: Typhoon No. 15 safety check).
2. Select "Manual" or "Drill" in "Trigger Type".
3. Before sending, "Recipients: N users" is shown. The "Recipient settings" link opens the settings screen (v7.3.0 and later).
4. Click [Send]. "Started sending the safety check." is shown, and an "Open" safety check is added to the list.
5. The safety check is sent after the screen is shown. When the sending is finished, "Sent Count" and "Target Count" on the list are updated. Reload the screen to check them.

![Send New](img/safety_check/safety_check_send.png)

- **A drill is also sent to all the target users**. Its LINE messages are also counted toward the message limit.
- **Do not click [Send] repeatedly**. A new safety check cannot be sent until the previous sending executed by the same user is finished (up to 10 minutes). If "A send is already in progress. Please wait a moment and refresh the page." is shown, the previous safety check is still being sent. Wait a moment and refresh the page.
- When there are many users, sending may take time.

**When you use the delayed execution of notifications (the queue)**

- The sending process itself runs without a queue worker.
- If you use [Delayed execution of notification processing](/additional_queue), LINE messages and emails are delivered in the queue, so a queue worker must be running.
- With a queue, messages that failed are sent again automatically (up to 3 attempts, including the first one). LINE messages are sent again only when LINE is busy (HTTP 429) or returns a server error (HTTP 5xx).

### Sending automatically when an earthquake occurs
When "Auto-send on Earthquake" in "Safety Check Settings" is YES, Exment gets the earthquake information of the Japan Meteorological Agency from the P2P earthquake information API every minute.  
When there is earthquake information that meets all of the following conditions, a safety check with the trigger type "JMA Auto" is sent automatically.

- The maximum seismic intensity in the whole country is at or above "Minimum Seismic Intensity to Auto-send"
- "Earthquake History Range (minutes)" has not passed since the earthquake information was issued
- No safety check has been sent for the same earthquake within "Resend Interval (minutes)"

- The title of an automatically sent safety check is "Safety Check Events（(occurrence date and time) (hypocenter)）".
- When it is sent with information issued before the hypocenter is determined (seismic intensity bulletin), the hypocenter is shown as "Hypocenter pending". When information that arrives later determines the hypocenter, the title is updated (the safety check is not sent again).

※ Automatic sending requires the [task schedule](/additional_task_schedule). The task schedule runs the command "exment:safetywatch" every minute.

## Answering
This section describes how users answer. Use it to guide your employees.

### Answering on LINE
Users who have linked their LINE account receive a card with the "Safe", "Minor Injury" and "Need Help" buttons.

- **To answer**: press one of the buttons. A reply that confirms the recorded answer arrives, such as: Recorded "Safe". If you have additional details, please send them as a message.
- **To change the answer**: press another button. The last button pressed is recorded.
- **To add details**: send a message after pressing a button. The reply "Additional response added." arrives, and the message is recorded as an "additional response".

![Answering on LINE](img/safety_check/safety_check_line_answer.png)

※ Send an additional response within "Additional Response Window (minutes)" (60 minutes by default) after pressing a button or sending the previous additional response. If the window has passed, press a button again and then send the message.

### Answering by email
Users who have an email address receive an email that contains the answer link.

![Safety check email](img/safety_check/safety_check_mail.png)

1. Click the link in the email. The answer page opens without logging in.
2. Select the current status ("Safe", "Minor Injury" or "Need Help"), enter "Additional response (optional)" if needed, and click [Submit].

![Answer page](img/safety_check/safety_check_answer_form.png)

3. When "Your answer has been recorded" is shown, the answer is complete.

- When you open the same link again, the current answer is shown. You can change the answer until the safety check is closed.
- The answer link expires after "Mail Answer Link Expiry (days)" of the safety check settings (7 days at first). Users cannot answer after the link expires or after the safety check is closed. Users who have not answered and whose link has expired get a new link with [Resend].
- **Do not forward the safety check email to others**. Anyone who knows the link can answer as that user.
- Even if the [IP filter settings](/additional_ip_filter) are used, the answer page can be opened from outside the company.

The following messages may be shown on the answer page.

| Message | Description |
| --- | --- |
| This safety check has been closed. | The safety check has been closed, so it cannot be answered. |
| This link is invalid. Please contact your administrator. | The link is not correct. It is shown when a part of the link is missing, or when "APP_KEY" was changed after the email was sent. |

## Checking the answers

### Safety check screen
The list on the safety check screen shows the status of each safety check.

![List of safety checks](img/safety_check/safety_check_list.png)

| Column | Description |
| --- | --- |
| Title | The title of the safety check. |
| Trigger Type | "Manual", "Drill" or "JMA Auto". |
| Status | "Open" or "Closed". |
| Triggered At | The date and time the safety check was sent. |
| Sent Count | The number of users to whom LINE or email (at least one of them) was sent at the first sending. [Resend] does not change it. |
| Target Count | The number of users targeted by the safety check. |
| Answered Count | The number of users who have answered. |
| Action | The [Resend] and [Close] buttons. They are not shown for closed safety checks. |

### Safety Check Answers table
The answer of each user can be checked in the "Safety Check Answers" table.  
The table is not shown in the left menu. Open the following URL.

~~~
http(s)://(Exment URL)/data/safety_check_answer
~~~

![Safety check answer details](img/safety_check/safety_check_answer_detail.png)

| Column | Description |
| --- | --- |
| Event | The safety check that the answer belongs to. |
| User | The user who answers. |
| Answer Status | "not_answered" (not answered yet), "safe" (Safe), "minor_injury" (Minor Injury) or "need_help" (Need Help). |
| Additional Response | The additional responses. Each one is added with the date and time it was sent (month/day hour:minute). |
| Answered At | The date and time of the last answer. |
| Answer Channel | The method used to answer: "line" or "mail". |
| LINE Not Linked | YES if the user had not linked their LINE account when the safety check was sent. |

※ Even if "LINE Not Linked" is YES, the user may have answered by email. To find the users who received neither LINE nor email, check the users whose "LINE Not Linked" is YES and who have no email address.

#### Examples of views
Creating [custom views](/view) for the Safety Check Answers table makes the answers easier to check.

- **List of users who have not answered** : Create a view (normal view) and add the condition "Answer Status" is "not_answered" to the data display conditions. Add a condition on "Event" to narrow down to a specific safety check.
- **Number of users by answer status** : Create a summary view that groups by "Answer Status" and shows the count.

## Resending and closing
On the list of the safety check screen, you can execute [Resend] and [Close] for each safety check.

### Resend
Click [Resend], and click [Confirm] in the confirmation dialog. "Started resending." is shown.

- LINE and email are sent again **only to the users who have not answered yet**. Nothing is sent to the users who have already answered.
- Users added after the first sending, or who became targets after it, also receive it, and "Target Count" is updated. Users who stopped being targets after the first sending do not receive it again.
- Resending is also executed after the screen is shown.

※ If the database is SQL Server, set "Manual Resend Interval (minutes)" of the [safety check settings](/safety_check?id=safety-check-settings) to **0** in the current versions. With 1 or more (5 at first), [Resend] ends with an error, and neither LINE nor email is sent. The first sending works as it is.  
If an error screen is shown after [Resend], nothing was sent. Set "Manual Resend Interval (minutes)" to 0, and click [Resend] again.  
With 0 there is no limit on the interval: if you click [Resend] repeatedly, the users who have not answered yet receive it each time. After one click, check that "Started resending." is shown.

![Resend](img/safety_check/safety_check_resend.png)

- [Resend] cannot be executed again until "Manual Resend Interval (minutes)" (5 minutes by default) has passed since the previous [Resend]. A message such as "Please wait at least 5 minutes between re-sends." is shown.
- "Sent Count" keeps the value of the first sending. Check the latest answers with "Answered Count" or the Safety Check Answers table.

### Close
Click [Close], and click [Confirm] in the confirmation dialog.  
The status becomes "Closed", and from then on the safety check can no longer be answered from either LINE or email. The recorded answers are kept.

![Close](img/safety_check/safety_check_close.png)

- **A closed safety check cannot be put back to "Open"**. To check the safety again, send a new safety check.
- After a safety check is closed, pressing a LINE button or opening the email link shows "This safety check has been closed.".

## Troubleshooting
| Symptom | Main causes | What to do |
| --- | --- | --- |
| "The safety check tables are missing or incomplete." is shown on the safety check screen | The update, or the creation of the safety check tables, has not been completed | Run "php artisan migrate". If the message still appears, run "php artisan exment:patchdata line_safety_check". |
| No safety check is sent automatically when an earthquake occurs | - "Auto-send on Earthquake" is NO<br />- The task schedule is not running<br />- The maximum seismic intensity in the whole country is below "Minimum Seismic Intensity to Auto-send"<br />- The earthquake information is older than "Earthquake History Range (minutes)" | Check the settings and the [task schedule](/additional_task_schedule). Check the logs that contain "safety check" in "storage/logs/laravel.log". |
| "Sent Count" and "Target Count" on the list are not updated a while after sending | - The sending has not finished yet<br />- An error occurred in the sending process | Wait a moment and reload the screen. If they are still not updated, check the logs that contain "safety check", such as "safety check send failed" and "safety check LINE dispatch failed", in "storage/logs/laravel.log". |
| The email does not arrive | - The mail sending settings are not correct<br />- The user has no email address | Check that email can be sent with the test mail of the system settings. Check the logs that contain "safety check mail" in "storage/logs/laravel.log". |
| Opening the email link shows "This link is invalid." | - "APP_KEY" was changed after the email was sent<br />- A part of the link is missing | Send new links with [Resend]. |
| The email link cannot be opened | The answer link uses a URL that cannot be accessed from outside the company (localhost, an internal IP address, and so on) | Check [Answer link](/safety_check?id=answer-link), and send new links with [Resend]. |
| Sending a message on LINE replies "Invalid command." | - No answer button has been pressed<br />- "Additional Response Window (minutes)" has passed<br />- The safety check has been closed | Press an answer button, and then send the message. Additional responses can also be entered on the answer page opened from the email. |

## Next
- [LINE integration](/line)
- [Mail sending settings](/mailsend_setting)
