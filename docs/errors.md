---
layout: default
title: Errors
nav_order: 6
description: The errors of the ReformatMe API, what each one means and what to do about it.
permalink: /docs/errors/
redirect_from:
  - /docs/responses/
---

# Errors
{: .no_toc }

Every error has the same shape:

```json
{
  "error": {
    "code": "unknown_function",
    "message": "Unknown transform function(s): nope, zip",
    "details": {
      "unknown": ["nope", "zip"]
    }
  }
}
```

Let your program look at `code`. The wording of `message` can change. `details` is only there for some errors.

| Status | Code | What happened | What to do |
|---|---|---|---|
| 400 | `bad_request` | The body is not valid JSON | Check the JSON you send |
| 401 | `missing_api_key` | No key was sent | Send it in the `X-Api-Key` header |
| 401 | `invalid_api_key` | The key is unknown, replaced or expired | Use your current key from My account |
| 403 | `tier_required` | Your plan does not include a function you asked for. The message names them | Leave it out, or change plan |
| 404 | `not_found` | There is nothing at this address | Check the path. It starts with `/v1/` |
| 405 | `method_not_allowed` | The address exists, but not for this method. `details.allowed` and the `Allow` header say which | Use `POST` for transform, `GET` for the others |
| 406 | `unknown_function` | A name in `f` is not a function. `details.unknown` lists them | Check the [names]({{ '/docs/functions/' | relative_url }}) |
| 413 | `payload_too_large` | The body is larger than your plan allows | Send less in one request |
| 422 | `unprocessable_entity` | The body is JSON, but a single value | Send an object or a list |
| 429 | `rate_limit_exceeded` | The hourly limit is used up. `details.reset` and `Retry-After` say until when | Wait, or change plan |
| 500 | `internal_error` | Something went wrong on our side | Try again, and [tell us]({{ '/docs/feedback/' | relative_url }}) if it stays |

When several functions are unknown, or several are not in your plan, one error names them all.
