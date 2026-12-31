---
layout: default
title: Endpoints
nav_order: 7
description: All addresses of the ReformatMe API.
permalink: /docs/endpoints/
---

# Endpoints

All addresses start with `https://api.reformatme.com`.

| Method | Path | Key | What it does |
|---|---|---|---|
| POST | `/v1/transform` | yes | [Changes the text]({{ '/docs/transform/' | relative_url }}) in the JSON you send |
| GET | `/v1/key` | yes | Shows the plan and state of [your key]({{ '/docs/authentication/' | relative_url }}) |
| GET | `/v1/functions` | no | Lists the [functions]({{ '/docs/functions/' | relative_url }}) and the plan each needs |
| GET | `/v1/status` | no | Says whether the API is up, and its version |
| GET | `/v1/info` | no | The name and version of the API |
| POST | `/v1/integrations/slack` | yes | Takes commands and events from [Slack]({{ '/docs/integrations/slack/' | relative_url }}) |

Requests with a key count against your hourly limit.

## Status

```bash
curl "https://api.reformatme.com/v1/status"
```

```json
{
  "status": "ok",
  "version": "1.2.3"
}
```

Every answer of the API also carries its version in the `Release` header, as `Reformatme 1.2.3`.

## OpenAPI

The API describes itself in OpenAPI 3.1 at [`/v1/docs/openapi.json`]({{ site.api_url }}/v1/docs/openapi.json), for tools that generate clients. [`/v1/docs`]({{ site.api_url }}/v1/docs) shows that file as a page.

## The 2018 addresses

`POST /` with `?token=` still works as before. See [the 2018 API]({{ '/docs/legacy/' | relative_url }}).
