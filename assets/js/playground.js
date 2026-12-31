// The "Try it" page: sends a request to the API from the visitor's browser and shows the answer.
// The key is kept in sessionStorage (this tab, until it is closed) and is only ever sent to the API in the
// X-Api-Key header. It is never put in an address, in the copied curl command or in analytics.
(function () {
  'use strict';

  var root = document.getElementById('rm-try');
  if (!root) {
    return;
  }

  var KEY_STORE = 'reformatme.key';
  var TIMEOUT_MS = 20000;
  var $ = function (id) { return document.getElementById(id); };
  var params = new URLSearchParams(window.location.search);

  // Which query parameters a function reads, besides f.
  var OPTIONS = {
    replace: ['key', 'r'],
    count: ['key'],
    regex_replace: ['pattern', 'r'],
    truncate: ['length'],
    pad: ['length', 'side', 'pad']
  };
  var FIELDS = ['key', 'r', 'pattern', 'length', 'side', 'pad'];

  // The keyword's field cannot be called rm-key: that is the API key.
  function fieldInput(field) {
    return document.getElementById(field === 'key' ? 'rm-key-word' : 'rm-' + field);
  }

  var ROUTES = {
    transform: { method: 'POST', path: '/v1/transform', needsKey: true },
    key: { method: 'GET', path: '/v1/key', needsKey: true },
    functions: { method: 'GET', path: '/v1/functions', needsKey: false },
    status: { method: 'GET', path: '/v1/status', needsKey: false }
  };

  // What an error means and what to do, by the API's error code.
  var EXPLAIN = {
    missing_api_key: 'This request needs your API key. Paste it at the top of the page.',
    invalid_api_key: 'The API did not accept this key. Check that all of it was pasted. A new key made under My account replaces the old one.',
    tier_required: 'Your plan does not include one of the functions you picked. The Free plan has replace only.',
    rate_limit_exceeded: 'This key has used all its requests for this hour.',
    unknown_function: 'The API does not know one of the function names.',
    bad_request: 'The API could not read the JSON you sent.',
    unprocessable_entity: 'The JSON must be an object or a list, not a single value.',
    payload_too_large: 'The JSON is larger than your plan allows in one request.',
    internal_error: 'Something went wrong on our side. Try again in a moment, and tell us if it stays.'
  };

  var state = { tab: 'transform', picked: [], functions: [], busy: false };

  // -------------------------------------------------------------------------------------------------------------
  // Where requests go
  // -------------------------------------------------------------------------------------------------------------

  // ?api= may point the page at the dev API or a local one, and at nothing else: a link must not be able to make
  // this page send somebody's key to another server.
  function apiBase() {
    var fallback = root.getAttribute('data-api');
    var wanted = params.get('api');
    if (!wanted) {
      return fallback;
    }
    try {
      var url = new URL(wanted);
      var local = url.hostname === 'localhost' || url.hostname === '127.0.0.1';
      var ours = url.protocol === 'https:' && /(^|\.)reformatme\.com$/.test(url.hostname);
      if (local || ours) {
        return url.origin;
      }
    } catch (e) {
      // Not an address: use the normal one.
    }
    return fallback;
  }

  var API = apiBase();

  // -------------------------------------------------------------------------------------------------------------
  // The key
  // -------------------------------------------------------------------------------------------------------------

  var keyInput = $('rm-key');

  function storedKey() {
    try {
      return window.sessionStorage.getItem(KEY_STORE) || '';
    } catch (e) {
      return '';
    }
  }

  function storeKey(value) {
    try {
      if (value) {
        window.sessionStorage.setItem(KEY_STORE, value);
      } else {
        window.sessionStorage.removeItem(KEY_STORE);
      }
    } catch (e) {
      // Private windows may refuse storage: the key then lives in the field only.
    }
  }

  function currentKey() {
    return keyInput.value.trim();
  }

  function keyProblem(text) {
    var box = $('rm-key-problem');
    box.textContent = text || '';
    box.hidden = !text;
  }

  keyInput.value = storedKey();
  keyInput.addEventListener('input', function () {
    storeKey(currentKey());
    $('rm-key-forget').hidden = !currentKey();
    keyProblem('');
  });
  $('rm-key-forget').hidden = !currentKey();

  $('rm-key-show').addEventListener('click', function () {
    var show = keyInput.type === 'password';
    keyInput.type = show ? 'text' : 'password';
    this.textContent = show ? 'Hide' : 'Show';
    this.setAttribute('aria-pressed', show ? 'true' : 'false');
  });

  $('rm-key-forget').addEventListener('click', function () {
    keyInput.value = '';
    storeKey('');
    this.hidden = true;
    keyInput.focus();
  });

  // -------------------------------------------------------------------------------------------------------------
  // Functions and their options
  // -------------------------------------------------------------------------------------------------------------

  var PLAN_TITLES = { free: 'Every plan', basic: 'Basic, Pro and Enterprise', pro: 'Pro and Enterprise' };

  function functionButton(fn) {
    var at = state.picked.indexOf(fn.name);
    var button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-pressed', at >= 0 ? 'true' : 'false');
    button.title = fn.description;
    if (at >= 0 && state.picked.length > 1) {
      var order = document.createElement('span');
      order.className = 'rm-order';
      order.textContent = String(at + 1);
      button.appendChild(order);
    }
    button.appendChild(document.createTextNode(fn.name));
    button.addEventListener('click', function () {
      var i = state.picked.indexOf(fn.name);
      if (i >= 0) {
        state.picked.splice(i, 1);
      } else {
        state.picked.push(fn.name);
      }
      drawFunctions(fn.name);
      refresh();
    });
    return button;
  }

  // One row of buttons per plan, so the plan is said once and not on every button.
  function drawFunctions(focusName) {
    var box = $('rm-fns');
    box.textContent = '';
    var plans = [];
    state.functions.forEach(function (fn) {
      if (plans.indexOf(fn.plan) < 0) {
        plans.push(fn.plan);
      }
    });
    plans.forEach(function (plan) {
      var title = document.createElement('p');
      title.className = 'rm-chips-title';
      title.textContent = PLAN_TITLES[plan] || plan;
      var list = document.createElement('ul');
      list.className = 'rm-chips';
      state.functions.forEach(function (fn) {
        if (fn.plan !== plan) {
          return;
        }
        var item = document.createElement('li');
        var button = functionButton(fn);
        item.appendChild(button);
        list.appendChild(item);
        if (fn.name === focusName) {
          window.setTimeout(function () { button.focus(); }, 0);
        }
      });
      box.appendChild(title);
      box.appendChild(list);
    });
    $('rm-fns-hint').textContent = state.picked.length === 0
      ? 'None picked: the API then uses replace.'
      : state.picked.length === 1 ? 'Pick more to run them one after the other.' : 'They run in this order: ' + state.picked.join(', then ') + '.';
  }

  function wantedFields() {
    var picked = state.picked.length ? state.picked : ['replace'];
    var wanted = [];
    picked.forEach(function (name) {
      (OPTIONS[name] || []).forEach(function (field) {
        if (wanted.indexOf(field) < 0) {
          wanted.push(field);
        }
      });
    });
    return wanted;
  }

  function showFields() {
    var wanted = wantedFields();
    FIELDS.forEach(function (field) {
      $('rm-field-' + field).hidden = wanted.indexOf(field) < 0;
    });
    $('rm-options').hidden = wanted.length === 0;
  }

  function loadFunctions() {
    try {
      state.functions = JSON.parse($('rm-functions').textContent).map(function (fn) {
        return { name: fn.name, plan: fn.plan, description: fn.description };
      });
    } catch (e) {
      state.functions = [];
    }
    drawFunctions();
    // The list in the page is from when the site was built; the API has the current one.
    fetch(API + '/v1/functions').then(function (res) {
      return res.ok ? res.json() : null;
    }).then(function (data) {
      if (data && Array.isArray(data.functions) && data.functions.length) {
        state.functions = data.functions.map(function (fn) {
          return { name: fn.name, plan: fn.tier, description: fn.description };
        });
        drawFunctions();
      }
    }).catch(function () {
      // The built-in list stays.
    });
  }

  // -------------------------------------------------------------------------------------------------------------
  // The request
  // -------------------------------------------------------------------------------------------------------------

  var bodyInput = $('rm-body');

  function bodyState() {
    var text = bodyInput.value.trim();
    if (!text) {
      return { problem: 'Enter the JSON to send.' };
    }
    try {
      var value = JSON.parse(text);
      if (value === null || typeof value !== 'object') {
        return { problem: 'The JSON must be an object or a list, for example {"message": "some text"}.' };
      }
      return { value: value };
    } catch (e) {
      return { problem: 'This is not valid JSON. ' + e.message + '.' };
    }
  }

  // Encoded as far as an address needs it, so the copied command stays readable: ":", "/", "?", "=" and ","
  // may stand in a value as they are.
  function encode(value) {
    return encodeURIComponent(value).replace(/%(3A|2F|3F|3D|2C)/gi, function (match) {
      return decodeURIComponent(match);
    });
  }

  function query() {
    var parts = [];
    if (state.tab !== 'transform') {
      return '';
    }
    if (state.picked.length) {
      parts.push('f=' + encode(state.picked.join(',')));
    }
    wantedFields().forEach(function (field) {
      var value = fieldInput(field).value;
      if (value !== '') {
        parts.push(field + '=' + encode(value));
      }
    });
    return parts.join('&');
  }

  function address() {
    var q = query();
    return API + ROUTES[state.tab].path + (q ? '?' + q : '');
  }

  function curl() {
    var route = ROUTES[state.tab];
    var lines = ['curl' + (route.method === 'POST' ? ' -X POST' : '') + ' "' + address() + '"'];
    if (route.needsKey) {
      lines.push('-H "X-Api-Key: YOUR_API_KEY"');
    }
    if (route.method === 'POST') {
      var body = bodyState();
      var text = body.value ? JSON.stringify(body.value) : bodyInput.value.trim();
      lines.push('-H "Content-Type: application/json"');
      lines.push("-d '" + text.replace(/'/g, "'\\''") + "'");
    }
    return lines.join(' \\\n  ');
  }

  function refresh() {
    var route = ROUTES[state.tab];
    showFields();
    $('rm-route-method').textContent = route.method;
    $('rm-route-path').textContent = route.path;
    $('rm-curl').textContent = curl();
    if (state.tab === 'transform') {
      var body = bodyState();
      $('rm-body-problem').textContent = body.problem || '';
      $('rm-body-problem').hidden = !body.problem || bodyInput.value.trim() === '';
    }
  }

  // -------------------------------------------------------------------------------------------------------------
  // The answer
  // -------------------------------------------------------------------------------------------------------------

  function escapeHtml(text) {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function paintJson(value) {
    var text = escapeHtml(JSON.stringify(value, null, 2));
    return text.replace(/("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g, function (match, string, colon, literal) {
      if (string) {
        return '<span class="' + (colon ? 'rm-k' : 'rm-s') + '">' + string + '</span>' + (colon || '');
      }
      return '<span class="' + (literal ? 'rm-l' : 'rm-n') + '">' + match + '</span>';
    });
  }

  function clock(unixSeconds) {
    return new Date(unixSeconds * 1000).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  }

  function showAnswer(parts) {
    $('rm-answer-empty').hidden = true;
    $('rm-answer').hidden = false;
    var status = $('rm-answer-status');
    status.textContent = parts.status;
    status.className = 'rm-status rm-status-' + parts.kind;
    $('rm-answer-time').textContent = parts.time || '';
    $('rm-answer-left').textContent = parts.left || '';
    var explain = $('rm-answer-explain');
    explain.textContent = parts.explain || '';
    explain.hidden = !parts.explain;
    var pre = $('rm-answer-body');
    pre.hidden = parts.html === undefined && parts.text === undefined;
    if (parts.html !== undefined) {
      pre.innerHTML = parts.html;
    } else {
      pre.textContent = parts.text || '';
    }
    $('rm-answer-copy').hidden = pre.hidden;
  }

  function showWaiting(text) {
    $('rm-answer').hidden = true;
    var empty = $('rm-answer-empty');
    empty.hidden = false;
    empty.textContent = text;
  }

  function describe(res, raw, ms) {
    var data;
    try {
      data = raw === '' ? undefined : JSON.parse(raw);
    } catch (e) {
      data = undefined;
    }
    var parts = {
      status: res.status + (res.statusText ? ' ' + res.statusText : ''),
      kind: res.ok ? 'ok' : res.status === 429 ? 'warn' : 'bad',
      time: 'Answered in ' + Math.round(ms) + ' ms'
    };
    var limit = res.headers.get('X-RateLimit-Limit');
    var remaining = res.headers.get('X-RateLimit-Remaining');
    var reset = Number(res.headers.get('X-RateLimit-Reset'));
    if (limit !== null && remaining !== null) {
      parts.left = remaining + ' of ' + limit + ' requests left this hour' + (reset ? ', new hour at ' + clock(reset) : '');
    }
    if (!res.ok) {
      var code = data && data.error && data.error.code;
      parts.explain = EXPLAIN[code] || '';
      if (code === 'rate_limit_exceeded' && reset) {
        parts.explain += ' It works again at ' + clock(reset) + '.';
      }
    }
    if (data !== undefined) {
      parts.html = paintJson(data);
    } else if (raw !== '') {
      parts.text = raw;
    } else {
      parts.explain = parts.explain || 'The answer has no content.';
    }
    return parts;
  }

  function send() {
    if (state.busy) {
      return;
    }
    var route = ROUTES[state.tab];
    var key = currentKey();
    if (route.needsKey && !key) {
      keyProblem('Paste your API key first. This request needs one.');
      keyInput.focus();
      return;
    }
    var options = { method: route.method, headers: {} };
    if (route.needsKey) {
      options.headers['X-Api-Key'] = key;
    }
    if (route.method === 'POST') {
      var body = bodyState();
      if (body.problem) {
        $('rm-body-problem').textContent = body.problem;
        $('rm-body-problem').hidden = false;
        bodyInput.focus();
        return;
      }
      options.headers['Content-Type'] = 'application/json';
      options.body = JSON.stringify(body.value);
    }

    var button = $('rm-send');
    var abort = new AbortController();
    var timer = window.setTimeout(function () { abort.abort(); }, TIMEOUT_MS);
    options.signal = abort.signal;
    state.busy = true;
    button.disabled = true;
    button.textContent = 'Sending…';
    showWaiting('Waiting for the answer…');
    var started = window.performance.now();

    fetch(address(), options).then(function (res) {
      return res.text().then(function (raw) {
        showAnswer(describe(res, raw, window.performance.now() - started));
      });
    }).catch(function (error) {
      showAnswer({
        status: 'No answer',
        kind: 'bad',
        explain: error && error.name === 'AbortError'
          ? 'The API did not answer within ' + (TIMEOUT_MS / 1000) + ' seconds. Try again.'
          : 'The request did not reach the API. Check your connection and try again.'
      });
    }).then(function () {
      window.clearTimeout(timer);
      state.busy = false;
      button.disabled = false;
      button.textContent = 'Send request';
    });
  }

  // -------------------------------------------------------------------------------------------------------------
  // Tabs, copy buttons, start
  // -------------------------------------------------------------------------------------------------------------

  var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));

  function selectTab(name, focus) {
    state.tab = name;
    tabs.forEach(function (tab) {
      var on = tab.getAttribute('data-tab') === name;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
      if (on && focus) {
        tab.focus();
      }
    });
    $('rm-transform-form').hidden = name !== 'transform';
    Object.keys(ROUTES).forEach(function (route) {
      $('rm-about-' + route).hidden = route !== name;
    });
    refresh();
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      selectTab(tab.getAttribute('data-tab'));
    });
    tab.addEventListener('keydown', function (event) {
      var step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
      if (step) {
        event.preventDefault();
        selectTab(tabs[(index + step + tabs.length) % tabs.length].getAttribute('data-tab'), true);
      }
    });
  });

  function copyFrom(buttonId, sourceId) {
    $(buttonId).addEventListener('click', function () {
      var button = this;
      var label = button.textContent;
      var done = function (text) {
        button.textContent = text;
        window.setTimeout(function () { button.textContent = label; }, 2000);
      };
      if (!navigator.clipboard) {
        done('Select and copy by hand');
        return;
      }
      navigator.clipboard.writeText($(sourceId).textContent).then(function () {
        done('Copied');
      }, function () {
        done('Select and copy by hand');
      });
    });
  }

  copyFrom('rm-curl-copy', 'rm-curl');
  copyFrom('rm-answer-copy', 'rm-answer-body');

  FIELDS.forEach(function (field) {
    var input = fieldInput(field);
    if (params.has(field)) {
      input.value = params.get(field);
    }
    input.addEventListener('input', refresh);
  });
  bodyInput.addEventListener('input', refresh);
  $('rm-send').addEventListener('click', send);

  // A link from the function reference fills the form: ?f=slugify&text=Hello
  if (params.has('f')) {
    state.picked = params.get('f').split(',').filter(Boolean);
  } else {
    state.picked = ['replace'];
  }
  // Set here and not in the page: the theme's layout squeezes the line breaks out of a textarea.
  bodyInput.value = JSON.stringify(params.has('text') ? { text: params.get('text') } : { message: 'test1234' }, null, 2);

  if (API !== root.getAttribute('data-api')) {
    var where = $('rm-where');
    where.textContent = 'Requests go to ' + API + ', not to the live API.';
    where.hidden = false;
  }

  loadFunctions();
  selectTab(ROUTES[params.get('endpoint')] ? params.get('endpoint') : 'transform');
}());
