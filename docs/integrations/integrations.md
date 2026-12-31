---
layout: default
title: Integrations
nav_order: 8
has_children: true
has_toc: false
description: Use ReformatMe from the tools you already work in.
permalink: /docs/integrations/
---

# Integrations

Use ReformatMe from a tool you already work in. An integration uses your API key and counts against the same hourly limit as your own requests.
{: .rm-lead }

| Tool | What you can do | Plan |
|---|---|---|
| [Slack]({{ '/docs/integrations/slack/' | relative_url }}) | A command that reformats your message | Any |
| [Forwarding]({{ '/docs/integrations/forwarding/' | relative_url }}) | Change alerts and feeds on their way to a Slack channel | Basic or higher |
| [n8n]({{ '/docs/integrations/n8n/' | relative_url }}) | Call the API from a workflow | Any |
| [AI assistants]({{ '/docs/integrations/ai-assistants/' | relative_url }}) | Give an assistant such as Claude Code the functions as a tool | Any |

For Slack and forwarding you save a [connection]({{ '/docs/integrations/connections/' | relative_url }}) once, so your key is not in an address.

Anything that can send an HTTP request can call the API too: see [Transform]({{ '/docs/transform/' | relative_url }}).
