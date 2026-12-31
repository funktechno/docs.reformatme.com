---
layout: default
title: Quick start
nav_order: 1
description: Send JSON to the ReformatMe API and get it back with its text reformatted.
permalink: /
---

# ReformatMe API

Send JSON and name the functions. You get the same JSON back with its text changed: a keyword turned into a link, a title into a slug, a name into the right case.
{: .rm-lead }

<div class="rm-actions">
  <a class="btn btn-primary" href="{{ '/try/' | relative_url }}">Try it in the browser</a>
  <a class="btn" href="{{ site.shop_url }}/#pricing">Get a free key</a>
</div>

## A first request

Replace the word `test` with a search link. Your key goes in the `X-Api-Key` header.

```bash
curl -X POST "https://api.reformatme.com/v1/transform?key=test&r=https://www.google.com/search?q=" \
  -H "X-Api-Key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"message": "test1234"}'
```

<div class="rm-pair" markdown="1">
<div markdown="1">

### What you send
{: .no_toc }

```json
{
  "message": "test1234"
}
```

</div>
<div markdown="1">

### What comes back
{: .no_toc }

```json
{
  "changed": true,
  "functions": ["replace"],
  "result": {
    "message": "https://www.google.com/search?q=1234"
  }
}
```

</div>
</div>

Every text value in the JSON is changed, also inside nested objects and lists. Numbers, `true`, `false` and `null` are left alone.

## More than one function

List them in `f`, separated by commas. They run from left to right.

```bash
curl -X POST "https://api.reformatme.com/v1/transform?f=trim,title_case" \
  -H "X-Api-Key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "  ada lovelace "}'
```

```json
{
  "changed": true,
  "functions": ["trim", "title_case"],
  "result": {
    "name": "Ada Lovelace"
  }
}
```

The Free plan has `replace`. The paid plans have [all the functions]({{ '/docs/functions/' | relative_url }}).

## Where to go next

- [Try it]({{ '/try/' | relative_url }}): send requests from this site with your own key.
- [Authentication]({{ '/docs/authentication/' | relative_url }}): the key, the plans and the hourly limit.
- [Transform]({{ '/docs/transform/' | relative_url }}): every parameter of the request.
- [Functions]({{ '/docs/functions/' | relative_url }}): what each one does, with an example.
- [Errors]({{ '/docs/errors/' | relative_url }}): what each error means.
- [Slack]({{ '/docs/integrations/slack/' | relative_url }}): use it from a Slack command.
- [Forwarding]({{ '/docs/integrations/forwarding/' | relative_url }}): change alerts on their way to a Slack channel.
- [n8n]({{ '/docs/integrations/n8n/' | relative_url }}): call it from a workflow.
