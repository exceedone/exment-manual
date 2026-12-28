# SNS tool (official plugin)
"SNS tool" (Exment Plugin SNS) is the **official plugin** that sends messages to your customers through your company's SNS accounts. It is free.  
This page is for the system administrators who install and set up the SNS tool, and for the staff who send messages with it. **Today it supports LINE Official Account (Messaging API).** Meta (Facebook, Instagram), X and Google are coming soon, and are shown as "Coming soon" on the screens.

- **Accounts**: the list of your SNS accounts, with the friends / followers, the messages sent this month and the last time something was received. A dashboard adds up all the accounts
- **Friends and tags**: friends are added by themselves when someone adds the account as a friend. Put tags on them to narrow the recipients
- **Message templates**: text, image and buttons
- **Sending**: a message to one friend, broadcasts narrowed by tags (or to everyone), step messages (scenarios)
- **Opt-out, message log**: a friend can stop and resume messages with a word or a button. What was sent and received is kept

- Source code and docs: [exceedone/exment-plugins (sns)](https://github.com/exceedone/exment-plugins/tree/main/sns)
- License: GPL-3.0 (the same as Exment)
- Name in the plugin list: Exment Plugin SNS. The internal name is `ExmentSns` and the URL is `/admin/plugins/exment_sns`.
- Accounts, friends, tags, message templates, scenarios and broadcasts are ordinary tables of Exment, so their columns, views, permissions and API work as usual.

This is not the same as [LINE integration](/line) of Exment itself, which sends Exment's notices to the staff. **Use a different LINE channel from the one used for Exment's LINE notifications** (a channel can have only one webhook URL).

## For first-time users
A system administrator installs it, connects a LINE account and turns on the features. Then the staff make tags and templates and send.

<svg class="flow" viewBox="0 0 760 200" role="img" aria-label="Getting started with the SNS tool">
<title>Install it, turn on "SNS tool" → Run setup → Add a LINE account (channel ID, secret) → Webhook URL in LINE, turn on webhook and send → Tags and templates → Scenarios (step messages) → Broadcast: test, then send → Message log and dashboard</title>
<defs><marker id="sns0" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="38">System</text>
<text class="left" x="18" y="56">admin</text>
<rect class="box main" x="160" y="22" width="125" height="50" rx="8"/>
<text x="222" y="38" style="font-size:13px">Install it, turn</text>
<text x="222" y="56" style="font-size:13px">on "SNS tool"</text>
<rect class="box" x="315" y="22" width="125" height="50" rx="8"/>
<text x="378" y="38" style="font-size:13px">Run</text>
<text x="378" y="56" style="font-size:13px">setup</text>
<path class="line" marker-end="url(#sns0)" d="M285 47H313"/>
<rect class="box" x="470" y="22" width="125" height="50" rx="8"/>
<text x="532" y="38" style="font-size:13px">Add a LINE account</text>
<text x="532" y="56" style="font-size:13px">(ID, secret)</text>
<path class="line" marker-end="url(#sns0)" d="M440 47H468"/>
<rect class="box" x="625" y="22" width="125" height="50" rx="8"/>
<text x="688" y="38" style="font-size:13px">Webhook URL,</text>
<text x="688" y="56" style="font-size:13px">turn on sending</text>
<path class="line" marker-end="url(#sns0)" d="M595 47H623"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="116">SNS staff,</text>
<text class="left" x="18" y="134">senders</text>
<rect class="box" x="160" y="100" width="125" height="50" rx="8"/>
<text x="222" y="116" style="font-size:13px">Tags and</text>
<text x="222" y="134" style="font-size:13px">templates</text>
<rect class="box" x="315" y="100" width="125" height="50" rx="8"/>
<text x="378" y="116" style="font-size:13px">Scenarios</text>
<text x="378" y="134" style="font-size:13px">(step messages)</text>
<path class="line" marker-end="url(#sns0)" d="M285 125H313"/>
<rect class="box" x="470" y="100" width="125" height="50" rx="8"/>
<text x="532" y="116" style="font-size:13px">Broadcast: test,</text>
<text x="532" y="134" style="font-size:13px">then send</text>
<path class="line" marker-end="url(#sns0)" d="M440 125H468"/>
<rect class="box" x="625" y="100" width="125" height="50" rx="8"/>
<text x="688" y="116" style="font-size:13px">Message log</text>
<text x="688" y="134" style="font-size:13px">and dashboard</text>
<path class="line" marker-end="url(#sns0)" d="M595 125H623"/>
<path class="line" marker-end="url(#sns0)" d="M688 72V86H222V98"/>
<text class="sub" x="380" y="186">The features start off: nothing is sent until "Send to SNS" is turned on</text>
</svg>

## Find by what you want to do
| What you want to do | Where to look |
| --- | --- |
| Put it in for the first time | [Install and setup](/plugin_sns?id=Install-and-setup) |
| Prepare the LINE side | [Before you start: the LINE side](/plugin_sns?id=Before-you-start-the-LINE-side) |
| Connect a LINE Official Account | [Add a LINE account](/plugin_sns?id=Add-a-LINE-account) |
| Send a message to one customer | [Send to one friend](/plugin_sns?id=Send-to-one-friend) |
| Send to many customers at once | [Broadcasts](/plugin_sns?id=Broadcasts) |
| Send messages one after another after someone adds the account | [Step messages (scenarios)](/plugin_sns?id=Step-messages-scenarios) |
| See what was sent, and the numbers | [Message log and dashboard](/plugin_sns?id=Message-log-and-dashboard) |
| Something does not work | [Common problems](/plugin_sns?id=Common-problems) |

## Requirements
- Exment 7.3.3 or later (it uses Feature Management and the encryption of secrets).
- Exment must be published at an `https://` URL that LINE can reach from the internet, with a valid SSL certificate (LINE sends follows, blocks and messages to the webhook URL).
- [Task schedule](/additional_task_schedule) must be running. The plugin's work every minute sends step messages, scheduled broadcasts and retries.
- A LINE Official Account with the Messaging API enabled, and **a channel only for this plugin**.

## Before you start: the LINE side
Do the following in [LINE Developers](https://developers.line.biz/) and LINE Official Account Manager.

1. Create a LINE Official Account and enable the Messaging API. This makes a provider and a Messaging API channel. **One Messaging API channel is one account of the SNS tool.**
2. In the "Basic settings" of the channel, find the **channel ID** (a number) and the **channel secret** (32 letters and digits). You enter them in Exment later.
3. If this plugin sends the greeting and the replies, turn off LINE's own auto-reply and greeting messages.

Do not use the channel that Exment's [LINE integration](/line) uses for notifications. A channel can have only one webhook URL, so one of the two would stop receiving.

## Install and setup
Note: being prepared for release (0.2.0). Once released, it is installed like the other official plugins, from "Free official plugins" of Feature Management or from [GitHub Releases](https://github.com/exceedone/exment-plugins/releases) ([Official plugins and packs](/plugin_official)).

1. Install the plugin, and set "SNS tool" to "Use" in "Settings: System" ("Admin Setting" on sites used since older versions) → "[Feature Management](/feature)" (see the next section).
2. Open "SNS" in the left menu (or `/admin/plugins/exment_sns`), open "Setup" and press "Run setup". The tables (accounts, friends, tags, message templates, scenarios and their steps, broadcasts, consents) and the role groups (SNS admins, SNS staff, SNS senders) are made.
3. Put the users in the role groups ([Roles and permissions](/plugin_sns?id=Roles-and-permissions)).

Running the setup again keeps what is already there, including what you changed ("Run again (add what is missing)"). Run it again after an update when the screen says that newer tables are there.

## Turn on the features (Feature Management)
The plugin has three rows in "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management". **All of them are "Don't use" when the plugin is installed.** While a row is off, its screens and addresses answer 404.

| Row | What it covers |
| --- | --- |
| "SNS tool" (`exment_sns.app`) | The screens of the plugin, the work every minute, the dashboard |
| "Send to SNS" (`exment_sns.send`) | Every message sent to the SNS (step messages, broadcasts, a message to one friend, greetings, replies). While it is off, nothing is sent. What is planned stays, and goes on when it is turned on |
| "Webhook from SNS" (`exment_sns.webhook`) | The public addresses the SNS call to report follows, blocks, messages and button taps (`/exment-sns/webhook/{sns}/{key}`, one per account) |

- "Send to SNS" and "Webhook from SNS" work only while "SNS tool" is "Use".
- While "Send to SNS" or "Webhook from SNS" is off, the screens of the plugin say so at the top, with the link "Open Feature Management".
- A demo site (the demo mode of Exment) never sends, even when it is turned on.

A good order: turn on "SNS tool", connect the account and test it, turn on "Webhook from SNS", and turn on "Send to SNS" last.

## Add a LINE account
On "Accounts" (the first screen of the plugin), an SNS admin presses "Add an account". Keep the "SNS" as "LINE" and enter the following.

| Item | What to enter |
| --- | --- |
| "Name" | The name shown in the plugin |
| "Basic ID" | The ID starting with @ (for example `@abc1234`). Only for display |
| "Status" | "In use" or "Stopped". Nothing is sent from a stopped account |
| "Time zone" | Used for the quiet hours and for "Days after at" of step messages (for example `Asia/Tokyo`) |
| "Quiet hours (from)" / "Quiet hours (to)" | Step messages are not sent in these hours; they are moved to the end of them (for example 21:00 to 9:00) |
| "Greeting on follow" | The template sent when someone adds the account as a friend. It is sent as a reply, so it does not count in the month's messages |
| "Opt-out words" / "Opt-in words" | One per line. At first "配信停止" and "stop" / "配信再開" and "start" ([Opt-out](/plugin_sns?id=Opt-out)) |

Do not change the "SNS" of an account later.

### Connection settings
The account's screen shows its state, the time zone, the quiet hours, "Connection" ("Set" or "Not set"), the "Webhook URL" and the last requests from LINE. Below them, an SNS admin enters the "Connection settings (SNS admins only)".

1. In "Access token", choose "Get a short-lived token each time from the channel ID and secret (recommended)".
2. Enter the "Channel ID" and the "Channel secret" from LINE Developers, and press "Save".

- With "Use a long-lived token", you paste a "Long-lived channel access token" instead. A long-lived token never expires, and if it leaks, anyone can send messages from this account. Use short-lived tokens whenever you can.
- The values you enter are stored encrypted and never shown again. The screen only says "Set" or "Not set". Leave a field empty to keep the current value.
- In the account list, an account without connection settings shows "Connection not set up yet".

### Test the connection
Press "Test the connection". When it works, it says "Connected to LINE (the bot's name)" and shows how many messages are left this month. When it fails, the reason is shown after "Could not connect to LINE:".

### Webhook URL
1. Copy the "Webhook URL" of the account's screen (`https://<site>/exment-sns/webhook/line/<key of 24 characters>`).
2. In the "Messaging API" settings of the channel in LINE Developers, enter it as "Webhook URL", and turn on "Use webhook" and "Webhook redelivery".
3. Set "Webhook from SNS" to "Use" in Feature Management, and press "Verify" in LINE Developers.
4. When "Last reached by the SNS" on the account's screen shows a time, it is connected.

- The key in the URL is not a secret: what protects it is LINE's signature, checked with the channel secret.
- "Make a new webhook key" changes the URL. Enter the new URL in LINE Developers again.
- When nothing arrives, "Last request from LINE refused" on the account's screen shows the time and the reason ([Common problems](/plugin_sns?id=Common-problems)).

## Friends and tags
- When someone adds the LINE account as a friend, they are added to "Friends" by themselves. Blocking and unblocking change their "State" ("Friend" or "Blocked").
- "Friends" can be narrowed by account, tag and state. A friend's screen shows their tags, opt-out, the scenarios they are in and the messages with them.
- Tags are made in the table "SNS tags" (from "Tables" at the top of the plugin). Put them on friends in "Tags" of the friend, with a button of a message ("tag_add" / "tag_remove"), or after a step of a scenario.
- Tags are used to narrow broadcasts, and to start and stop scenarios.
- To link a friend who is a member of your staff to an Exment user, use "Linked Exment user" of the friend.

## Message templates
Templates are made in the table "SNS message templates". They are used by a message to one friend, broadcasts, scenarios and the greeting.

| Kind | Content |
| --- | --- |
| "Text" | A text. `{name}` becomes the friend's display name (empty in broadcasts) |
| "Image" | An image from an `https://` URL |
| "Buttons" | A title, a text and up to 4 buttons, with an image above if you like. The text can be up to 160 characters (60 with a title or an image). Enter an "Alternative text (shown in notifications)" too |

Write the buttons one per line as `label|action|value`. The actions are `url`, `message`, `tag_add`, `tag_remove`, `scenario` and `optout` (the value is the ID of a tag or a scenario). Example: `See more|url|https://example.com/`

## Send to one friend
On a friend's screen, "Send to this friend" sends a template, or a text you type. It uses 1 message of the month. It cannot be sent to a friend who has blocked the account or opted out. SNS senders and SNS admins can send.

## Broadcasts
A broadcast is made by SNS staff as a draft, tested, and then sent by an SNS sender.

1. In "Broadcasts", press "New broadcast" and enter "Subject", "Account", "Recipients" ("Narrow by tags" or "Everyone"), "Tags (any of them)", "Excluded tags", "Message templates" (up to 5) and "Send at".
2. Press "Send a test (to test friends)". It is sent to the friends whose "Test recipient" is yes; set it on your own friend record (your own LINE). If the content changes after the test, test again.
3. An SNS sender (or an SNS admin) checks the number of recipients and the messages left this month, and presses "Send". With a future "Send at", the button is "Schedule".

- **Nothing is sent when there are not enough messages left this month.** Friends who opted out are not counted.
- "Narrow by tags" sends to the friends with any of the tags, 500 friends per request (multicast). "Everyone" uses LINE's broadcast when nobody opted out; otherwise it is sent by multicast, leaving the friends who opted out.
- A scheduled broadcast is sent by the work every minute at its time. "Cancel the schedule" works until 5 minutes before.
- A broadcast cannot be undone after it is sent.

## Step messages (scenarios)
A scenario sends several messages one after another, for example after someone adds the account as a friend.

1. In the table "SNS scenarios", enter "Name", "Account" and "Start": "Follow", "Tag added" (with a "Start tag") or "Manual or button". "Stop tags" stop the scenario for friends who have one of them. With "A friend may enter again", a friend who finished can enter again.
2. Add its steps in "SNS scenario steps": "Order" (from 1), "Wait" ("Minutes after" the previous step, or "Days after at" a time of the account's time zone), "Message templates" (up to 5), "Send only with these tags", "Do not send with these tags", and the tags to add or remove after sending.
3. Set the "Status" of the scenario to "In use" ("Draft" and "Stopped" send nothing).

- The work every minute sends the steps that are due. Just before each send, it checks again that the person is still a friend, has not opted out, has no stop tag, and that it is not in the quiet hours (then it waits until they end).
- A friend gets each step only once. Each send uses 1 message of the month.
- A tag added after a step can start another scenario that starts with that tag.

## Opt-out
- When a friend sends one of the "Opt-out words" (at first "配信停止" or "stop"), or taps a button with the action `optout`, messages to them stop, and so do the scenarios in progress. One of the "Opt-in words" ("配信再開" or "start") resumes them. The friend gets a short reply each time.
- On the friend's screen, "Stop messages" and "Resume messages" do the same.
- Nothing is sent to a friend who opted out, except tests.

## Message log and dashboard
- "Message log" shows what was sent and received: the time, the direction, the kind, a summary, the number of recipients and the state ("Waiting", "Waiting to retry", "Sent", "Failed" and others). It can be narrowed by account.
- Sends that fail with 429, a 5xx error or a timeout are retried after 10 seconds, 30 seconds, 2 minutes and 10 minutes, with the same retry key, so a friend does not get the same message twice. 400 and 403 are not retried; the reason is kept in the log.
- "Dashboard" shows all the accounts together, then each account: friends, blocks, sent in 30 days, the messages left this month, daily charts of new friends, blocks and sends, and the most tapped buttons. It can be narrowed to one account. It can also be put on Exment's [dashboard](/dashboard) as a "Plugin" box.
- The bodies of webhooks are removed after 30 days, and the contents of sends (kept for retries) after 180 days.

## Roles and permissions
The setup makes three role groups. A system administrator adds the people in "[Role group](/role_group)".

| Role group | Can |
| --- | --- |
| "SNS admins" (`sns_admin_group`) | Accounts and their connection settings (secret, tokens), and everything else |
| "SNS staff" (`sns_staff_group`) | Friends, tags, message templates, scenarios, broadcast drafts and tests. Cannot send broadcasts |
| "SNS senders" (`sns_sender_group`) | Send, schedule and cancel broadcasts. Send to one friend |

System administrators can do everything an SNS admin can. Users who are in none of them get "You do not have permission to use this screen". The "SNS" entry of the menu is shown only to those who can use it.

## Security and personal data
- The channel secret and the access tokens are stored encrypted, apart from the tables you can see. They are never shown on the screens and never written to the logs (nor the body or headers of a request).
- **Sending is off at first.** Nothing is sent until "Send to SNS" is turned on in Feature Management, and you can stop every send at once by turning it off.
- A webhook request without a correct LINE signature is refused. Many bad requests from the same address are refused for 30 minutes.
- When `APP_KEY` changes, `php artisan exment:app-key` moves the plugin's secrets too.
- A friend's ID, display name, picture and messages are personal data. Write the purpose and a link to your terms in the greeting template. Consents can be kept in "SNS consents".

## Coming soon: Meta, X and Google
"SNS" on "Accounts" lists Meta (Facebook, Instagram), X and Google with "Coming soon". They cannot be used yet: they send nothing and receive nothing. When they become available, accounts are added from the same place, and friends, tags, templates, scenarios and broadcasts work the same way.

## Common problems
| Problem | What to check |
| --- | --- |
| The screen gives 404 | Is "SNS tool" set to "Use" in Feature Management? |
| "The SNS tool has not been set up yet" | Run "Setup" |
| Nothing is sent | Is "Send to SNS" "Use"? Is the account "In use"? Is the [task schedule](/additional_task_schedule) running (step messages, scheduled broadcasts)? A demo site never sends |
| "Verify" in LINE Developers fails | Is "Webhook from SNS" "Use"? See "Last request from LINE refused" on the account's screen |
| `signature_mismatch` | The channel secret differs from the channel of the URL. Enter the channel secret from "Basic settings" again |
| `key_unknown` | An old URL, or the URL of another account. After "Make a new webhook key", enter the new URL in LINE Developers |
| `rate_limited` | Too many bad requests came from that address. Wait 30 minutes, and check the URL and the secret |
| The notices of Exment's LINE integration stopped | The same channel is used by both. Use a separate channel for this plugin |
| "Not enough messages left this month" | Check the plan of the LINE Official Account. "Test the connection" shows the messages left |
| The test of a broadcast is not sent | Set "Test recipient" to yes on your own friend record |

## Related
- [Official plugins and packs](/plugin_official)
- [LINE integration](/line)
- [Feature Management](/feature)
- [Task schedule](/additional_task_schedule)
- [README (GitHub)](https://github.com/exceedone/exment-plugins/blob/main/sns/README.md)

## Next
[Release notes](/release_note)
