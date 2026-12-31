---
layout: default
title: Transform
nav_order: 4
description: The transform request of the ReformatMe API, its parameters and its answer.
permalink: /docs/transform/
redirect_from:
  - /docs/parameters/
---

# Transform
{: .no_toc }

`POST /v1/transform` changes the text in the JSON you send.
{: .rm-lead }

* TOC
{:toc}

## The request

The JSON goes in the body. What to do with it goes in the address.

```bash
curl -X POST "https://api.reformatme.com/v1/transform?key=py&r=hello&f=replace,uppercase" \
  -H "X-Api-Key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"a": "say py now"}'
```

```json
{
  "changed": true,
  "functions": ["replace", "uppercase"],
  "result": {
    "a": "SAY HELLO NOW"
  }
}
```

### Parameters

| Parameter | Used by | Meaning |
|---|---|---|
| `f` | | The functions to run, separated by commas, in order. Without it: `replace` |
| `key` | `replace`, `count` | The keyword to look for |
| `r` | `replace`, `regex_replace` | What to put in its place |
| `pattern` | `regex_replace` | A regular expression with its delimiters, such as `/\d+/` |
| `length` | `truncate`, `pad` | The length to cut or fill to |
| `side` | `pad` | Where to fill: `right` (the default), `left` or `both` |
| `pad` | `pad` | The text to fill with |

Values with characters such as `&`, `#`, `+` or a space must be URL-encoded, as in any address.

### The body

A JSON object or a list. Every text value in it is changed, at any depth:

```json
{
  "message": "test1234",
  "nested": {
    "a": ["test me", 5, true]
  }
}
```

With `?key=test&r=https://www.google.com/search?q=` this comes back as:

```json
{
  "changed": true,
  "functions": ["replace"],
  "result": {
    "message": "https://www.google.com/search?q=1234",
    "nested": {
      "a": ["https://www.google.com/search?q= me", 5, true]
    }
  }
}
```

The names of the fields are yours to choose and are not changed. The largest body depends on [your plan]({{ '/docs/authentication/#plans' | relative_url }}).

## The answer

| Field | Meaning |
|---|---|
| `changed` | `true` when at least one text value is different from what you sent |
| `functions` | The functions that ran, in order, by their full names |
| `result` | Your JSON, in the same shape, with the text changed |

The headers carry your [hourly limit]({{ '/docs/authentication/#the-hourly-limit' | relative_url }}), the time the API took (`X-Response-Time`) and its version (`Release`).

## When it fails

| Status | Code | Why |
|---|---|---|
| 400 | `bad_request` | The body is not valid JSON |
| 403 | `tier_required` | Your plan does not include a function in `f` |
| 406 | `unknown_function` | A name in `f` is not a function. `details.unknown` lists them |
| 413 | `payload_too_large` | The body is larger than your plan allows |
| 422 | `unprocessable_entity` | The body is JSON, but a single value instead of an object or a list |

Nothing is changed when a request fails: you get the error and no `result`. All errors are on the [errors page]({{ '/docs/errors/' | relative_url }}).
