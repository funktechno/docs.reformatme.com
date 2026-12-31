---
layout: default
title: Functions
nav_order: 5
description: Every function of the ReformatMe API with the plan it needs and an example.
permalink: /docs/functions/
---

# Functions
{: .no_toc }

Name the functions in `f`, separated by commas. They run from left to right, each on the result of the one before.
{: .rm-lead }

```bash
curl -X POST "https://api.reformatme.com/v1/transform?f=uppercase,reverse" \
  -H "X-Api-Key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"a": "Hello World"}'
```

```json
{
  "changed": true,
  "functions": ["uppercase", "reverse"],
  "result": {
    "a": "DLROW OLLEH"
  }
}
```

The examples below are the API's own answers. `GET /v1/functions` returns the current list.

| Function | Plan | What it does |
|---|---|---|
{% for fn in site.data.functions -%}
| [`{{ fn.name }}`](#{{ fn.name }}) | {{ fn.plan | capitalize }} | {{ fn.description | replace: '|', '&#124;' }} |
{% endfor %}

A function marked Basic is also in Pro and Enterprise. `replace` is in every plan.

## Each function

{% for fn in site.data.functions %}
<div class="rm-fn">
  <h3 id="{{ fn.name }}"><code>{{ fn.name }}</code> <span class="rm-plan">{{ fn.plan | capitalize }}</span>{% if fn.aliases.size > 0 %} <span class="rm-alias">short name: {{ fn.aliases | join: ", " }}</span>{% endif %}</h3>
  <p>{{ fn.description }}</p>
  <dl class="rm-io">
    <dt>Address</dt><dd>/v1/transform?{{ fn.query | escape }}</dd>
    <dt>Sent</dt><dd>{{ fn.input | escape }}</dd>
    <dt>Returned</dt><dd>{{ fn.output | escape }}</dd>
  </dl>
  <p><a href="{{ '/try/' | relative_url }}?{{ fn.try | escape }}">Try {{ fn.name }}</a></p>
</div>
{% endfor %}

## A function you miss

[Tell us]({{ '/docs/feedback/' | relative_url }}) which one and what you would use it for.
