---
layout: default
title: n8n
parent: Integrations
nav_order: 2
description: Call ReformatMe from an n8n workflow with the HTTP Request node.
permalink: /docs/integrations/n8n/
---

# n8n
{: .no_toc }

An n8n workflow calls ReformatMe with the **HTTP Request** node. There is nothing to install.
{: .rm-lead }

Tested with n8n 3.7.8.
{: .rm-note }

* TOC
{:toc}

## Save your key

Keep the key in a credential, so it is not part of the workflow when you export or share it.

1. In n8n, make a new credential of the type **Header Auth**.
2. **Name**: `X-Api-Key`. **Value**: your ReformatMe API key.
3. Save it under a name you will recognise, for example `ReformatMe API key`.

## Set up the node

Add an **HTTP Request** node after the node that has your text.

| Field | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `https://api.reformatme.com/v1/transform` |
| **Authentication** | **Generic Credential Type**, then **Header Auth** and the credential from above |
| **Send Query Parameters** | On, **Using Fields Below**. One row for each [parameter]({{ '/docs/transform/#parameters' | relative_url }}), for example `f` = `replace,uppercase`, `key` = `py`, `r` = `X` |
| **Send Body** | On, **Body Content Type** `JSON`, **Using Fields Below**. One row for each text, for example `text` = `{% raw %}{{ $json.text }}{% endraw %}` |

With the text `python build failed` coming in, the node gives:

```json
{
  "changed": true,
  "functions": ["replace", "uppercase"],
  "result": {
    "text": "XTHON BUILD FAILED"
  }
}
```

In the nodes after it, the changed text is `{% raw %}{{ $json.result.text }}{% endraw %}`.

You can also choose **Import cURL** in the node and paste a command from [Transform]({{ '/docs/transform/' | relative_url }}) or from the [Try it]({{ '/try/' | relative_url }}) page. Then move the key from the header to a credential.

## A workflow to import

Copy this and paste it on the canvas of a new workflow, or save it as a file and choose **Import JSON** in the workflow's menu. Then open the **ReformatMe** node and choose your credential.

```json
{
  "name": "ReformatMe example",
  "nodes": [
    {
      "parameters": {},
      "id": "6d3f1f0a-2f5e-4c0e-9d5a-000000000001",
      "name": "Start",
      "type": "n8n-nodes-base.manualTrigger",
      "typeVersion": 1,
      "position": [0, 0]
    },
    {
      "parameters": {
        "assignments": {
          "assignments": [
            { "id": "6d3f1f0a-2f5e-4c0e-9d5a-0000000000a1", "name": "text", "value": "python build failed", "type": "string" }
          ]
        },
        "options": {}
      },
      "id": "6d3f1f0a-2f5e-4c0e-9d5a-000000000002",
      "name": "Message",
      "type": "n8n-nodes-base.set",
      "typeVersion": 3.4,
      "position": [220, 0]
    },
    {
      "parameters": {
        "method": "POST",
        "url": "https://api.reformatme.com/v1/transform",
        "authentication": "genericCredentialType",
        "genericAuthType": "httpHeaderAuth",
        "sendQuery": true,
        "queryParameters": {
          "parameters": [
            { "name": "f", "value": "replace,uppercase" },
            { "name": "key", "value": "py" },
            { "name": "r", "value": "X" }
          ]
        },
        "sendBody": true,
        "bodyParameters": {
          "parameters": [
            { "name": "text", "value": "={% raw %}{{ $json.text }}{% endraw %}" }
          ]
        },
        "options": {}
      },
      "id": "6d3f1f0a-2f5e-4c0e-9d5a-000000000003",
      "name": "ReformatMe",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [440, 0]
    }
  ],
  "connections": {
    "Start": { "main": [[{ "node": "Message", "type": "main", "index": 0 }]] },
    "Message": { "main": [[{ "node": "ReformatMe", "type": "main", "index": 0 }]] }
  },
  "settings": { "executionOrder": "v1" }
}
```

`uppercase` needs a paid plan. On the Free plan, take it out of `f`.

## Good to know

- n8n runs the node once for every item that comes in, and each run is one request of your hourly limit. Two items are two requests.
- When the API refuses a request, the node fails and the workflow stops there. That happens for a function your plan does not have (`403`) and when the hourly limit is used up (`429`). See [Errors]({{ '/docs/errors/' | relative_url }}).
