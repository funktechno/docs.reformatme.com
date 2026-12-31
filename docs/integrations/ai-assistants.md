---
layout: default
title: AI assistants (MCP)
parent: Integrations
nav_order: 5
description: Give an AI assistant the ReformatMe functions as a tool, over the Model Context Protocol.
permalink: /docs/integrations/ai-assistants/
---

# AI assistants (MCP)
{: .no_toc }

Give an assistant ReformatMe as a tool, over the [Model Context Protocol](https://modelcontextprotocol.io/). Then ask for a change in your own words.
{: .rm-lead }

Tested with Claude Code 2.1.206.
{: .rm-note }

* TOC
{:toc}

## Connect Claude Code

```bash
claude mcp add --transport http reformatme https://api.reformatme.com/v1/mcp \
  --header "X-Api-Key: YOUR_API_KEY"
```

`claude mcp list` then shows `reformatme` as **Connected**. "Failed to connect" usually means that the key is wrong.

## Connect another assistant

Any assistant that can use a remote MCP server and send a header of your choice should work:

| Setting | Value |
|---|---|
| **Address** | `https://api.reformatme.com/v1/mcp` |
| **Transport** | HTTP (also called Streamable HTTP) |
| **Header** | `X-Api-Key: YOUR_API_KEY`, or `Authorization: Bearer YOUR_API_KEY` |

An assistant that only offers to sign in (OAuth) cannot connect.

## Ask for a change

> Use the reformatme tool on "python build failed": replace "py" with "X", then make it upper case.

The assistant calls the tool `reformat`:

```json
{
  "text": "python build failed",
  "functions": ["replace", "uppercase"],
  "keyword": "py",
  "replacement": "X"
}
```

and gets back:

```
XTHON BUILD FAILED
```

## Good to know

- `keyword` and `replacement` are what `key` and `r` are in [Transform]({{ '/docs/transform/#parameters' | relative_url }}). The other parameters have the same names, and the [functions]({{ '/docs/functions/' | relative_url }}) are applied in the order given.
- Each call of the tool counts as one request of your hourly limit. Connecting does not count.
- When something is not possible, such as a function above your plan, the tool says why, so the assistant can tell you.
- The assistant's own service sees your text too, not only ReformatMe.
