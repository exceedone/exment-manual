# Notifications to a person's Teams chat
This page is for administrators in companies that use Teams and want notifications to arrive there.

A notification can go straight to a person's **Teams chat** (Exment 7.2.6 or later).
Exment sends it to a Teams **workflow** (Power Automate), and the workflow posts it to the person's chat as a bot (Flow bot).

- What is sent: the subject, the body and the link to the data. In Teams it arrives as a card (Adaptive Card): the subject as a bold title, the body with its paragraphs and numbered lists, and an "Open" button
- The subject and the body of the notification template are used in the language of the person ([User language](/user_locale))
- The Teams account is the person's **e-mail address** in Exment

<svg class="flow" viewBox="0 0 760 150" role="img" aria-label="How a notification reaches a Teams chat">
<title>An Exment notification is sent to the URL of a Teams workflow, and the workflow posts it to the person's chat as the Flow bot</title>
<defs><marker id="tm1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="30" width="200" height="80" rx="8"/><text x="110" y="56">Exment notification</text><text class="sub" x="110" y="82">action "Teams (personal)"</text>
<rect class="box main" x="280" y="30" width="200" height="80" rx="8"/><text x="380" y="56">Teams workflow</text><text class="sub" x="380" y="82">webhook request received</text>
<rect class="box" x="550" y="30" width="200" height="80" rx="8"/><text x="650" y="56">The person's chat</text><text class="sub" x="650" y="82">a card from the Flow bot</text>
<path class="line" marker-end="url(#tm1)" d="M210 70H278"/>
<path class="line" marker-end="url(#tm1)" d="M480 70H548"/>
<text class="sub" x="380" y="135">The recipient is the Exment user's email address (= the Teams account)</text>
</svg>

> The way to post to a channel used until now ([Webhook](/notify_webhook), Microsoft Teams) relies on the Office 365 connectors, which Microsoft is retiring. The same workflow can post to a channel too (see "To a channel" below).

## 1. Make the workflow in Teams

Someone of the Teams organisation makes it (it runs as their account).

1. In Teams, open **Workflows** from "Apps", then "Create" → "Create from blank"
2. As the trigger, choose **When a Teams webhook request is received**
   - "Who can trigger the flow": **Anyone**. Exment is accepted only by knowing the address, so **keep the address secret**
3. With "New step", add **Post card in a chat or channel**
   - Post as: **Flow bot**
   - Post in: **Chat with Flow bot**
   - Recipient: the expression `triggerBody()?['to_email']`
   - Adaptive Card: the expression `triggerBody()?['card']`
4. Save. The trigger gets an **HTTP POST URL**: copy it

### The JSON Exment sends

The workflow receives JSON in this form. The card (`card`) is made by Exment, so the workflow only posts it as it is.

```json
{
  "to_email": "user1@example.com",
  "title": "Issue updated (No.123)",
  "body": "**Cannot log in**\n\n1. Status changed to In progress",
  "url": "https://exment.example.com/data/issue/123",
  "sender": "Alex Smith",
  "locale": "en",
  "card": { "type": "AdaptiveCard", "version": "1.4", "body": [ ... ], "actions": [ ... ] }
}
```

When you use the "Request Body JSON Schema" of the trigger, put this in.

```json
{
  "type": "object",
  "properties": {
    "to_email": { "type": "string" },
    "title": { "type": "string" },
    "body": { "type": "string" },
    "url": { "type": ["string", "null"] },
    "sender": { "type": ["string", "null"] },
    "locale": { "type": "string" },
    "card": { "type": "object" }
  }
}
```

## 2. Set it in Exment

1. In "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management", set **Teams notifications (personal chat)** to "Use" (it is not used at first)
2. In "System Setting" (Detail Setting), under **Teams (workflow)**, put the copied URL in "New address" and save
   - The address is a secret: after saving it is not shown on the screen again (only "Set (not shown)"). Saving with the field empty keeps the address. To remove it, turn on "Delete the address" and save
   - The address is not written to the operation log either
3. In a notification ([Notification](/notify)), choose **Teams (personal)** as the "Notify Action" and choose the targets (user or organization columns, the creator, ...)

## To a channel

In the workflow, choose **Channel** for "Post in" and the team and channel (no recipient expression). Give the notification one target in Exment: it is sent once per person, so many targets post the same card many times.

## When nothing arrives

- When the log of Exment (storage/logs) says "the Teams workflow answered …", look at the run history of the workflow (Workflows in Teams → the flow → run history) for the reason
- When the recipient is not found, check that the e-mail address of the Exment user is the Teams account (the organisation address)
- When nothing happens, check that "Teams notifications (personal chat)" is set to "Use" in Feature Management and that the address is set in the system setting
- When the same card is posted to a channel several times, check how many people the notification goes to (it is sent once per person)

## Next
- [Notifications](/notify)
- [Settings for notifying a webhook](/notify_webhook) (Slack, Teams channels)
