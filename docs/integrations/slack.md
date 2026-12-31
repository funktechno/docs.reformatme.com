---
layout: default
title: Slack
parent: Integrations
nav_order: 1
description: Set up a Slack command that reformats your message with ReformatMe.
permalink: /docs/integrations/slack/
---

# Slack
{: .no_toc }

A command in Slack, such as `/reformat`, sends your message to ReformatMe and gets it back reformatted.
{: .rm-lead }

* TOC
{:toc}

## Set up a command

1. Make a [new Slack app](https://api.slack.com/apps?new_app=1). Choose **Pick features**, give it a name, for example `reformatme`, and choose your workspace.

   ![The window that creates a Slack app, with Pick features at the bottom]({{ '/assets/images/slack/new-app.png' | relative_url }})

2. Under **Basic Information**, copy the **Signing Secret**. ReformatMe uses it to check that a request really comes from Slack.

   ![The Signing Secret under Basic Information]({{ '/assets/images/slack/signing-secret.png' | relative_url }})

3. Save a [connection]({{ '/docs/integrations/connections/' | relative_url }}) with the signing secret and what to change:

   ```bash
   curl -X POST "https://api.reformatme.com/v1/connections" \
     -H "X-Api-Key: YOUR_API_KEY" \
     -H "Content-Type: application/json" \
     -d '{"tool": "slack", "name": "Team chat",
          "functions": ["replace"],
          "options": {"key": "py", "r": "X"},
          "signing_secret": "YOUR_SIGNING_SECRET"}'
   ```

   Copy the `url` from the answer.

4. In the Slack app, open **Slash Commands** and choose **Create New Command**.

   ![Slash Commands in the menu of the app, with the button Create New Command]({{ '/assets/images/slack/slash-commands.png' | relative_url }})

5. Fill in the command, for example `/reformat`, and put the `url` in **Request URL**. Leave "Escape channels, users, and links" off, then save.

   ![The form of a new command with the address of the connection as the request URL]({{ '/assets/images/slack/new-command.png' | relative_url }})

6. Open **Install App** and install the app to your workspace. Slack asks for this again after a new command or a change of permissions.

   ![Install App in the menu of the app]({{ '/assets/images/slack/install-app.png' | relative_url }})

7. Type `/reformat python build failed` in a channel.

   ![The command typed in the message box of a channel]({{ '/assets/images/slack/command-typed.png' | relative_url }})

   The answer is `Xthon build failed`, and only you see it.

   ![The answer of the app, marked as only visible to you]({{ '/assets/images/slack/command-answer.png' | relative_url }})

## Answer in the channel

To post the answer in the channel for everyone:

1. In the app, open **OAuth & Permissions** and give the bot the permissions to post messages (`chat:write`, `chat:write.customize`) and to read names (`users:read`).
2. Install the app again and copy the **Bot User OAuth Token** (`xoxb-…`).
3. Save a new connection with `"bot_token": "xoxb-…"` added, and put its `url` in the command.
4. In a private channel, invite the app first: `/invite @reformatme`.

## Change every message

Slack can send every message of a channel to ReformatMe instead of only commands. The app then posts the changed text as a new message below the original.

1. Save a connection with the bot token, as in [Answer in the channel](#answer-in-the-channel).
2. In the app, open **Event Subscriptions** and turn on **Enable Events**.

   ![Event Subscriptions with the switch Enable Events]({{ '/assets/images/slack/events.png' | relative_url }})

3. Put the `url` of the connection in **Request URL**. Slack checks it at once and shows **Verified**.
4. Open **Subscribe to bot events**, choose **Add Bot User Event** and add `message.channels` (or `message.groups` for private channels). Save.

   ![Subscribe to bot events with message.channels chosen]({{ '/assets/images/slack/bot-events.png' | relative_url }})

5. Invite the app to each channel it should watch: `/invite @reformatme`. It sees no other channels.

Messages with nothing to change, and messages written by apps, are left alone.

Each message in the channel counts as one request, also the ones the app posts itself, so a busy channel uses up a small plan quickly. One app has one address for events, so one change per app.

## Without a connection

You can also put the key and what to change in the **Request URL** itself:

```
https://api.reformatme.com/v1/integrations/slack?token=YOUR_API_KEY&key=*gl&r=https://www.google.com/search?q=
```

| Part of the address | Meaning |
|---|---|
| `token` | Your ReformatMe API key |
| `key`, `r`, `f` and the others | The same as for [Transform]({{ '/docs/transform/#parameters' | relative_url }}). Without `f`: `replace` |
| `oauth` | The bot token of your Slack app, to answer in the channel |

Everyone who can open the app's settings can then read your key and the bot token, and ReformatMe cannot check that a request comes from Slack. A connection avoids both.

## Good to know

- When the message has nothing to change, ReformatMe answers nothing and Slack shows nothing.
- Every command counts as one request of your hourly limit, changed or not.
- Slack waits 3 seconds for an answer. [Tell us]({{ '/docs/feedback/' | relative_url }}) if you see Slack's timeout message.

## Examples

| Command typed | What the connection does | Slack shows |
|---|---|---|
| `/gl find *glpizza` | `replace` with `key` `*gl` and `r` `https://www.google.com/search?q=` | find https://www.google.com/search?q=pizza |
| `/shout hello` | `uppercase` | HELLO |
| `/slug My New Page` | `slugify` | my-new-page |

Each of these has its own connection, because a connection makes one kind of change.
`uppercase` and `slugify` need a paid plan.
