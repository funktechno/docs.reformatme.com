---
layout: default
title: Forwarding
parent: Integrations
nav_order: 4
description: Reformat the messages of alerts and feeds on their way to a Slack channel.
permalink: /docs/integrations/forwarding/
---

# Forwarding
{: .no_toc }

For tools that post to a webhook, such as monitoring alerts and feeds. They post to ReformatMe, which changes the text and sends the message on to your Slack channel.
{: .rm-lead }

Needs the Basic plan or higher.
{: .rm-note }

* TOC
{:toc}

## Set it up

1. Make a Slack webhook for the channel and copy its address.

   Open your [app](https://api.slack.com/apps), then **Incoming Webhooks**, turn them on and choose **Add New Webhook**. Choose the channel and copy the address.

   ![The incoming webhooks of a Slack app, with the button Add New Webhook]({{ '/assets/images/slack/incoming-webhooks.png' | relative_url }})

2. Save a [connection]({{ '/docs/integrations/connections/' | relative_url }}) with that address as the `target`:

   ```bash
   curl -X POST "https://api.reformatme.com/v1/connections" \
     -H "X-Api-Key: YOUR_API_KEY" \
     -H "Content-Type: application/json" \
     -d '{"tool": "forward", "name": "Alerts",
          "functions": ["replace"],
          "options": {"key": "py", "r": "X"},
          "target": "YOUR_WEBHOOK_ADDRESS"}'
   ```

3. Give your tool the `url` from the answer as its webhook address.

## Send a message

The message must be in Slack's format: `{"text": "..."}`.

```bash
curl -X POST "YOUR_CONNECTION_URL" \
  -H "Content-Type: application/json" \
  -d '{"text": "python build failed"}'
```

The channel gets `Xthon build failed`, and your tool gets:

```json
{"forwarded": true, "status": 200, "changed": true}
```

`status` is what Slack answered.

## What is changed

- The values of `text`, `content`, `title` and `description`, at any depth.
- The `name` and `value` of each row in a list called `fields`.

Links, pictures, colours and everything else are sent on as they came. A message with nothing to change is sent on too.

## When it does not arrive

| Answer | Meaning |
|---|---|
| `502 forward_failed` | Slack did not accept the message. `details.status` is what it answered, for example 404 when the webhook does not exist |
| `422 unprocessable_entity` | The message is not a JSON object or list |
| `429` | The hourly limit of your plan is used up |

Everyone who has the address of the connection can post to the channel, as with any webhook. If it leaks, delete the connection and save a new one.
