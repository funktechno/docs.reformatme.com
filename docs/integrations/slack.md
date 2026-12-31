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

A command in Slack, such as `/gl`, sends your message to ReformatMe and gets it back reformatted.
{: .rm-lead }

* TOC
{:toc}

## How it works

You make a Slack app in your workspace and give its command the address of ReformatMe. The address says which key to use and what to change:

```
https://api.reformatme.com/v1/integrations/slack?token=YOUR_API_KEY&key=*gl&r=https://www.google.com/search?q=
```

With this address, typing `/gl find *glpizza` gives:

```
find https://www.google.com/search?q=pizza
```

| Part of the address | Meaning |
|---|---|
| `token` | Your ReformatMe API key |
| `key`, `r`, `f` and the others | The same as for [Transform]({{ '/docs/transform/#parameters' | relative_url }}). Without `f`: `replace` |
| `oauth` | The bot token of your Slack app (`xoxb-…`). With it, the answer is posted in the channel for everyone. Without it, only you see it |

Good to know:

- When the message has nothing to change, ReformatMe answers nothing and Slack shows nothing.
- Every command counts as one request of your hourly limit, changed or not.
- Slack waits 3 seconds for an answer. [Tell us]({{ '/docs/feedback/' | relative_url }}) if you see Slack's timeout message.
- Your key and the bot token are part of the address, so everyone who can open the app's settings in Slack can read them. Make the app in a workspace where that is fine.

## Set up a command

The pictures are from 2019. Slack's pages have changed since, but the steps and their names are the same.
{: .rm-note }

1. Make a [new Slack app](https://api.slack.com/apps?new_app=1). Any name works, for example `reformatme`. Choose your workspace.

   ![The form that creates a Slack app]({{ '/assets/images/slack/create-a-app.png' | relative_url }})

2. Open **Slash Commands** and choose **Create New Command**.

   ![Slash Commands in the app's menu]({{ '/assets/images/slack/features-slash-commands.png' | relative_url }})

3. Fill in the command, for example `/gl`, and put the ReformatMe address in **Request URL**. Leave "Escape channels, users, and links" off.

   ![The form of a new command with the request URL]({{ '/assets/images/slack/create-new-command-form.png' | relative_url }})

4. Choose **Install App to Workspace**.

   ![The button that installs the app]({{ '/assets/images/slack/install-app-to-workspace.png' | relative_url }})

5. Type the command in Slack: `/gl find *glpizza`.

## Answer in the channel

Without `oauth`, only the person who typed the command sees the answer. To post it in the channel under their name:

1. In the app, open **OAuth & Permissions** and give the bot the permissions to post messages (`chat:write`, `chat:write.customize`) and to read names (`users:read`).

   ![OAuth and Permissions in the app's menu]({{ '/assets/images/slack/features-oauth-permissions.png' | relative_url }})

2. Install the app again. Slack asks for this after every change of permissions.
3. Copy the **Bot User OAuth Token** and add it to the address of the command as `&oauth=xoxb-…`.
4. In a private channel, invite the app first: `/invite @reformatme`.

## Change every message

Slack can send every message of a channel to ReformatMe instead of only commands. In the app, open **Event Subscriptions**, put the same address in **Request URL** and subscribe to the message events you want (`message.channels`, `message.groups` or `message.im`). Add `oauth` to the address, or nothing can be posted back.

![Event Subscriptions with a request URL]({{ '/assets/images/slack/event-subscriptions.png' | relative_url }})

Each message counts as one request, so a busy channel uses up a small plan quickly. One app has one address for events, so one change per app.

## Examples

| Command typed | Address ends with | Slack shows |
|---|---|---|
| `/gl find *glpizza` | `&key=*gl&r=https://www.google.com/search?q=` | find https://www.google.com/search?q=pizza |
| `/shout hello` | `&f=uppercase` | HELLO |
| `/slug My New Page` | `&f=slugify` | my-new-page |

`uppercase` and `slugify` need a paid plan.

## Addresses from before 2026

`https://api.reformatme.com/?t=slack&token=…` and `https://api.reformatme.com/slack?token=…` keep working. There is no need to change a command that uses them.
