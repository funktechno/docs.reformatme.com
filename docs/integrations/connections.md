---
layout: default
title: Saved connections
parent: Integrations
nav_order: 6
description: Save what a chat tool needs once, so that your API key is not part of an address.
permalink: /docs/integrations/connections/
---

# Saved connections
{: .no_toc }

A connection keeps the functions, their options and the secrets of one tool. The tool gets an address with an id in it instead of your API key.
{: .rm-lead }

* TOC
{:toc}

## Save one

```bash
curl -X POST "https://api.reformatme.com/v1/connections" \
  -H "X-Api-Key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"tool": "slack", "name": "Team chat",
       "functions": ["replace", "uppercase"],
       "options": {"key": "py", "r": "X"},
       "signing_secret": "YOUR_SIGNING_SECRET"}'
```

The answer has the `id` of the connection and its `url`, the address to give the tool.

| Field | Meaning |
|---|---|
| `tool` | `slack` or `forward` |
| `name` | A name for your own list |
| `functions` | The [functions]({{ '/docs/functions/' | relative_url }}) to run, in order. Without it: `replace` |
| `options` | `key`, `r`, `pattern`, `length`, `side` and `pad`, the same as for [Transform]({{ '/docs/transform/#parameters' | relative_url }}) |
| `signing_secret`, `bot_token` | For [Slack]({{ '/docs/integrations/slack/' | relative_url }}). The bot token is optional |
| `target` | For [forwarding]({{ '/docs/integrations/forwarding/' | relative_url }}) |

## List and delete

```bash
curl "https://api.reformatme.com/v1/connections" -H "X-Api-Key: YOUR_API_KEY"

curl -X DELETE "https://api.reformatme.com/v1/connections?id=CONNECTION_ID" \
  -H "X-Api-Key: YOUR_API_KEY"
```

The list never shows the secrets. They are stored encrypted and cannot be read back.

To change a connection, delete it and save a new one. The new one has a new address, so change it in the tool too.

## Good to know

- Your plan sets how many connections you can have. The list shows the number as `limit`.
- Connections belong to your account. They keep working when you get a new key, and stop when your account has no valid key.
- Requests through a connection count against the same hourly limit as your own.
