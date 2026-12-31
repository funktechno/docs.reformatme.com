---
layout: default
title: The 2018 API
nav_order: 9
description: The first ReformatMe API, POST / with a token in the address. It still works.
permalink: /docs/legacy/
redirect_from:
  - /docs/parameters/
  - /docs/responses/
  - /docs/headers/
---

# The 2018 API
{: .no_toc }

The first version of the API still works as it did, so nothing you built on it has to change. For anything new, use [`/v1/transform`]({{ '/docs/transform/' | relative_url }}): it changes nested text too, has more functions and clearer errors.
{: .rm-lead }

* TOC
{:toc}

## The request

```bash
curl -X POST "https://api.reformatme.com/?token=YOUR_API_KEY&key=py&r=https://www.google.com/search?q=" \
  -H "Accept: application/json" \
  -d '{"body": "I would like a google pypizza search"}'
```

```json
{
  "body": "I would like a google https:\/\/www.google.com\/search?q=pizza search",
  "changed": 1
}
```

| Parameter | Meaning |
|---|---|
| `token` | Your API key. Required |
| `key` | The keyword to look for. Required |
| `r` | What to put in its place. Required |
| `f` | Functions, separated by commas. Needs a paid plan. Without it: `replace` |
| `t` | `slack`, for the [Slack integration]({{ '/docs/integrations/slack/' | relative_url }}) |
| `oauth` | The bot token for the Slack integration |

How it differs from `/v1/transform`:

- Only the text values at the top of the JSON are changed, not nested ones.
- A value is only changed when it contains the keyword.
- The answer is your JSON with `changed` added: `1` when something changed, `0` when not.
- Slashes in the answer are escaped (`\/`).
- Without `Accept: application/json`, the answer is sent as `text/html`.

## Errors

Errors have an `errorMsg`, and some an `errors` text:

```json
{
  "errorMsg": "Too Many Requests",
  "errors": "Rate exceeded, consider upgrading your subscription or using a different key. Resets after 60 minutes."
}
```

| Status | When |
|---|---|
| 401 Unauthorized | The key is unknown or has no plan |
| 403 Forbidden | `f` was sent with a key of the Free plan |
| 405 Method Not Allowed | Anything but `POST` |
| 412 Precondition Failed | `token`, `key` or `r` is missing |
| 429 Too Many Requests | The hourly limit is used up |

## Moving to v1

| 2018 | v1 |
|---|---|
| `POST /?token=…` | `POST /v1/transform` with the key in the `X-Api-Key` header |
| The answer is your JSON plus `changed: 1` | Your JSON is under `result`, and `changed` is `true` or `false` |
| `{"errorMsg": "…"}` | `{"error": {"code": "…", "message": "…"}}` |
| `GET /status`, `GET /info` | `GET /v1/status`, `GET /v1/info` |
