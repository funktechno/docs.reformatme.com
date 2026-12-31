---
layout: default
title: Try it
nav_order: 2
description: Send requests to the ReformatMe API from your browser, with your own key.
permalink: /try/
---

# Try it

Send a request from this page and see the API's answer.

<noscript><p class="rm-note">This page needs JavaScript. Without it, use the <code>curl</code> commands on the other pages.</p></noscript>

<div class="rm-try" id="rm-try" data-api="{{ site.api_url }}">

  <div class="rm-keybar" role="group" aria-labelledby="rm-key-label">
    <label id="rm-key-label" for="rm-key">Your API key</label>
    <div class="rm-keyrow">
      <input id="rm-key" type="password" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Paste your key" aria-describedby="rm-key-note rm-key-problem">
      <button type="button" class="rm-button" id="rm-key-show" aria-pressed="false">Show</button>
      <button type="button" class="rm-button" id="rm-key-forget" hidden>Forget</button>
    </div>
    <p class="rm-problem" id="rm-key-problem" role="alert" hidden></p>
    <p class="rm-hint" id="rm-key-note">Kept in this browser tab until you close it, and sent only to the API. No key yet? <a href="{{ site.shop_url }}/#pricing">Get a free one</a>.</p>
    <p class="rm-hint" id="rm-where" hidden></p>
  </div>

  <div class="rm-tabs" role="tablist" aria-label="What to call">
    <button type="button" role="tab" data-tab="transform" aria-selected="true" aria-controls="rm-request">Transform</button>
    <button type="button" role="tab" data-tab="key" aria-selected="false" aria-controls="rm-request" tabindex="-1">Your key</button>
    <button type="button" role="tab" data-tab="functions" aria-selected="false" aria-controls="rm-request" tabindex="-1">Functions</button>
    <button type="button" role="tab" data-tab="status" aria-selected="false" aria-controls="rm-request" tabindex="-1">Status</button>
  </div>

  <div id="rm-request" role="tabpanel">
    <p class="rm-route"><b id="rm-route-method">POST</b><span id="rm-route-path">/v1/transform</span></p>

    <p id="rm-about-transform">Changes the text in the JSON you send. Counts as one request of your hourly limit.</p>
    <p id="rm-about-key" hidden>Shows the plan of your key and whether it is active. Counts as one request of your hourly limit.</p>
    <p id="rm-about-functions" hidden>Lists the functions and the plan each one needs. Needs no key.</p>
    <p id="rm-about-status" hidden>Says whether the API is up, and its version. Needs no key.</p>

    <div id="rm-transform-form">
      <fieldset>
        <legend>Functions</legend>
        <div id="rm-fns"></div>
        <p class="rm-hint" id="rm-fns-hint" aria-live="polite"></p>
      </fieldset>

      <div class="rm-grid" id="rm-options" style="margin-top: 1rem">
        <div id="rm-field-key">
          <label for="rm-key-word">Keyword <code>key</code></label>
          <input id="rm-key-word" type="text" class="rm-mono" value="test" autocomplete="off" spellcheck="false">
        </div>
        <div id="rm-field-r">
          <label for="rm-r">Replacement <code>r</code></label>
          <input id="rm-r" type="text" class="rm-mono" value="https://www.google.com/search?q=" autocomplete="off" spellcheck="false">
        </div>
        <div id="rm-field-pattern" hidden>
          <label for="rm-pattern">Pattern <code>pattern</code></label>
          <input id="rm-pattern" type="text" class="rm-mono" value="/\d+/" autocomplete="off" spellcheck="false">
        </div>
        <div id="rm-field-length" hidden>
          <label for="rm-length">Length <code>length</code></label>
          <input id="rm-length" type="number" min="0" inputmode="numeric" value="10">
        </div>
        <div id="rm-field-side" hidden>
          <label for="rm-side">Side <code>side</code></label>
          <select id="rm-side">
            <option value="right">right</option>
            <option value="left">left</option>
            <option value="both">both</option>
          </select>
        </div>
        <div id="rm-field-pad" hidden>
          <label for="rm-pad">Pad with <code>pad</code></label>
          <input id="rm-pad" type="text" class="rm-mono" value="0" autocomplete="off" spellcheck="false">
        </div>
      </div>

      <label for="rm-body">JSON to send</label>
      <textarea id="rm-body" spellcheck="false" autocapitalize="off" autocorrect="off" aria-describedby="rm-body-problem"></textarea>
      <p class="rm-problem" id="rm-body-problem" role="alert" hidden></p>
    </div>

    <div class="rm-send">
      <button type="button" class="rm-button rm-button-primary" id="rm-send">Send request</button>
    </div>
  </div>

  <section class="rm-panel" aria-labelledby="rm-answer-title">
    <div class="rm-panel-head">
      <h2 id="rm-answer-title" class="no_toc">Answer</h2>
      <button type="button" class="rm-button" id="rm-answer-copy" hidden>Copy</button>
    </div>
    <div role="status" aria-live="polite">
      <p class="rm-empty" id="rm-answer-empty">Nothing sent yet.</p>
      <div id="rm-answer" hidden>
        <p class="rm-meta"><span class="rm-status" id="rm-answer-status"></span><span id="rm-answer-time"></span><span id="rm-answer-left"></span></p>
        <p class="rm-explain" id="rm-answer-explain" hidden></p>
        <pre id="rm-answer-body" tabindex="0"></pre>
      </div>
    </div>
  </section>

  <section class="rm-panel" aria-labelledby="rm-curl-title">
    <div class="rm-panel-head">
      <h2 id="rm-curl-title" class="no_toc">The same request with curl</h2>
      <button type="button" class="rm-button" id="rm-curl-copy">Copy</button>
    </div>
    <pre id="rm-curl" tabindex="0"></pre>
    <p class="rm-hint">Your key is not put in the command. Replace <code>YOUR_API_KEY</code> when you run it.</p>
  </section>

  <script type="application/json" id="rm-functions">{{ site.data.functions | jsonify }}</script>
</div>

<script src="{{ '/assets/js/playground.js' | relative_url }}" defer></script>
