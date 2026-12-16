// Private live viewport: /live/aha1ul4u9v/ behind a password, checked here on the server.
const ROOM = '/live/aha1ul4u9v/';
const PASS = 'baliblue';
const COOKIE = 'cd_live';

async function token() {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('carrara-live-v1:' + PASS));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}

function gate(url, wrong) {
  const action = url.pathname + url.search;
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Live Session — Carrara Design</title><meta name="robots" content="noindex, nofollow"><meta name="theme-color" content="#000000">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png?v=2">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow:wght@300;400;500&display=swap">
<link rel="stylesheet" href="/assets/live-v1.css"></head>
<body class="lv lv-gate"><main class="lv-gate-box">
<img class="lv-logo" src="/logo.png" alt="Carrara Design" width="640" height="398">
<p class="lv-kicker">Private session</p>
<h1>Live from the Studio</h1>
<form method="POST" action="${action}" class="lv-form">
<label for="pw" class="lv-sr">Password</label>
<input id="pw" name="password" type="password" placeholder="Password" autocomplete="current-password" autofocus required>
<button type="submit">Enter</button>
</form>
<p class="lv-err" ${wrong ? '' : 'hidden'}>That password isn’t right. Please try again.</p>
</main></body></html>`;
}

export async function onRequest(ctx) {
  const url = new URL(ctx.request.url);
  if (!url.pathname.startsWith(ROOM)) return new Response('Not found', { status: 404 });
  const t = await token();
  const headers = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' };

  if (ctx.request.method === 'POST') {
    const form = await ctx.request.formData().catch(() => null);
    const pw = form ? String(form.get('password') || '').trim().toLowerCase() : '';
    if (pw === PASS) {
      return new Response(null, { status: 303, headers: {
        Location: url.pathname + url.search,
        'Set-Cookie': `${COOKIE}=${t}; Path=/live/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax`,
        'Cache-Control': 'no-store' } });
    }
    return new Response(gate(url, true), { status: 401, headers });
  }

  const ck = (ctx.request.headers.get('Cookie') || '').split(/;\s*/).find(c => c.startsWith(COOKIE + '='));
  if (ck && ck.slice(COOKIE.length + 1) === t) {
    const res = await ctx.next();
    const out = new Response(res.body, res);
    out.headers.set('Cache-Control', 'no-store');
    out.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return out;
  }
  return new Response(gate(url, false), { status: 200, headers });
}
