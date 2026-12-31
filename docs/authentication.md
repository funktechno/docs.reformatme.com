---
layout: default
title: Authentication
nav_order: 3
description: How to send your ReformatMe API key, what each plan allows and how the hourly limit works.
permalink: /docs/authentication/
redirect_from:
  - /docs/headers/
---

# Authentication
{: .no_toc }

* TOC
{:toc}

## Your key

You make your key at [reformatme.com]({{ site.shop_url }}) under **My account, API keys**. It is hidden there until you press **Show**; **Copy** copies it without showing it. **Replace my key** gives you a new one: the old key stops working at once and can no longer be looked up.

Send the key in the `X-Api-Key` header:

```bash
curl "https://api.reformatme.com/v1/key" -H "X-Api-Key: YOUR_API_KEY"
```

```json
{
  "key": "...1118",
  "tier": "basic",
  "status": "active",
  "expires_at": null
}
```

`/v1/key` shows the plan of the key you sent and the last four characters of it.

The key can also go in the address as `?token=YOUR_API_KEY`. Avoid that where you can: addresses end up in logs and browser histories. When both are sent, the header is used.
{: .rm-note }

## Plans

| Plan | Requests an hour | Functions | Largest request |
|---|---|---|---|
| Free | 20 | `replace` | 64 KB |
| Basic | 100 | all except `regex_replace` | 256 KB |
| Pro | 1,000 | all | 1 MB |
| Enterprise | no limit | all | 5 MB |

Prices are on the [pricing table]({{ site.shop_url }}/#pricing). A new plan applies to the key you already have.

## The hourly limit

Requests are counted per key, in hours that start with your first request. Every counted answer says where you stand:

| Header | Meaning |
|---|---|
| `X-RateLimit-Limit` | Requests your plan allows in the hour |
| `X-RateLimit-Remaining` | Requests left |
| `X-RateLimit-Reset` | When the next hour starts, as a Unix time |

Over the limit, the API answers `429` with a `Retry-After` header: the seconds until the next hour starts.

```json
{
  "error": {
    "code": "rate_limit_exceeded",
    "message": "Rate limit exceeded. Consider upgrading your subscription or waiting for the window to reset.",
    "details": {
      "reset": 1798679439,
      "limit": 20
    }
  }
}
```

## Calling from a web page

A page on another site can call the API from the visitor's browser. Anyone who opens that page can read a key that is in it, so only do this with the visitor's own key, as the [Try it]({{ '/try/' | relative_url }}) page does. Otherwise call the API from your server.

## Errors

| Status | Code | Meaning |
|---|---|---|
| 401 | `missing_api_key` | No key was sent |
| 401 | `invalid_api_key` | The key is unknown, replaced or expired |
| 403 | `tier_required` | Your plan does not include a function you asked for |
| 429 | `rate_limit_exceeded` | The hourly limit is used up |

All errors are on the [errors page]({{ '/docs/errors/' | relative_url }}).
