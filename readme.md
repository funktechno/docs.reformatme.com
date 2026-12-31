# ReformatMe Docs

The pages of <https://docs.reformatme.com>: a Jekyll site with the [Just the Docs](https://just-the-docs.com) theme, built and
served by GitHub Pages from `master`.

## Where things are

| Path | Holds |
|---|---|
| `index.md`, `docs/` | The pages |
| `try.md`, `assets/js/playground.js` | The "Try it" page, which calls the API from the visitor's browser |
| `_data/functions.yml` | The function list with examples. Generated, see below |
| `_sass/color_schemes/` | The colours, light and dark |
| `_sass/custom/custom.scss` | The site's own styles |
| `_includes/` | Small overrides of the theme: page title, extra `<head>` lines, sidebar footer |

GitHub Pages compiles the styles with Ruby Sass 3.7: no `@use`, and no `min()`, `max()` or `clamp()` with mixed units.

## Build it locally

With Docker, the same way GitHub Pages builds it (Bash; in PowerShell use `${PWD}` for `$PWD`):

```bash
docker run --rm -v "$PWD:/site" -e JEKYLL_ENV=production -e PAGES_REPO_NWO=funktechno/docs.reformatme.com \
  --entrypoint bash ghcr.io/actions/jekyll-build-pages:v1.0.13 -c \
  'cd "$BUNDLE_APP_CONFIG" && bin/github-pages build --source /site --destination /site/_site'
```

Then serve `_site` with any static server, for example `npx http-server _site -p 4000`.

With Ruby: `bundle install`, then `bundle exec jekyll serve`.

To try the "Try it" page against another API, add `?api=` to its address, for example
`http://localhost:4000/try/?api=http://127.0.0.1:8080`. Only `localhost`, `127.0.0.1` and `*.reformatme.com` are accepted.

## Update the function list

`_data/functions.yml` is written by a script that asks the API for its functions and calls each one once, so the examples
on the Functions page are real answers. Run it after the API gets a new function. It needs a key of the Pro plan:

```bash
REFORMATME_KEY=<your key> node script/functions-data.mjs
```

```powershell
$env:REFORMATME_KEY = "<your key>"; node script/functions-data.mjs
```
