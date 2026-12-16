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
  return `<!DOCTYPE html><html lang="en"><head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>Live Session — Carrara Design</title>
  <meta name="robots" content="noindex, nofollow" />
  <meta name="theme-color" content="#000000" />
  <script>try{if(localStorage.getItem('cd-theme')==='light'){document.documentElement.classList.add('theme-light');document.querySelector('meta[name="theme-color"]').setAttribute('content','#f5f5f3')}}catch(e){}</script>
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png?v=2" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow:wght@300;400;500&display=swap" />
  <style>
/* live-v2: private live viewport page, light/dark, waiting state */
*{box-sizing:border-box}
:root{--bg:#000;--fg:#f2f2f0;--mute:rgba(242,242,240,.55);--faint:rgba(242,242,240,.32);--line:rgba(255,255,255,.1);--panel:#0b0b0b}
html.theme-light{--bg:#f5f5f3;--fg:#101010;--mute:rgba(16,16,16,.55);--faint:rgba(16,16,16,.35);--line:rgba(0,0,0,.1);--panel:#e9e9e6}
html,body{margin:0;background:var(--bg);color:var(--fg);transition:background .45s ease,color .45s ease}
body.lv{min-height:100vh;min-height:100svh;font-family:"Barlow","Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased;display:flex;flex-direction:column}
.lv-logo{display:block;width:52px;height:auto}
.lv-logo.l-dark{display:none}
html.theme-light .lv-logo.l-dark{display:block}
html.theme-light .lv-logo.l-light{display:none}

.lv-top{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:clamp(18px,3.2vh,34px) clamp(12px,2.5vw,40px) 0}
.lv-top .lv-logos{grid-column:2}
.lv-theme{grid-column:3;justify-self:end;position:relative;width:36px;height:36px;border:0;background:none;color:var(--fg);cursor:pointer;padding:0;opacity:.85}
.lv-theme:hover{opacity:1}
.lv-theme svg{position:absolute;inset:8px;width:20px;height:20px;transition:opacity .35s ease,transform .5s cubic-bezier(.65,0,.35,1)}
html:not(.theme-light) .lv-theme .t-sun{opacity:0;transform:rotate(-90deg) scale(.6)}
html.theme-light .lv-theme .t-moon{opacity:0;transform:rotate(90deg) scale(.6)}

.lv-main{flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;width:100%;padding:clamp(12px,2.2vh,26px) clamp(12px,2.5vw,40px) clamp(14px,2.4vh,26px)}
.lv-kicker{margin:0 0 clamp(12px,2vh,20px);font-size:15px;font-weight:400;letter-spacing:.01em;color:var(--mute);display:flex;align-items:center;gap:10px}
.lv-dot{width:8px;height:8px;border-radius:50%;border:1px solid var(--fg);background:transparent;opacity:.8;transition:background .4s,border-color .4s}
body.is-live .lv-dot{background:#e0392f;border-color:#e0392f;opacity:1;animation:lvp 2s infinite}
@keyframes lvp{0%{box-shadow:0 0 0 0 rgba(224,57,47,.55)}70%{box-shadow:0 0 0 9px rgba(224,57,47,0)}100%{box-shadow:0 0 0 0 rgba(224,57,47,0)}}

.lv-stage{position:relative;width:min(100%,calc((100svh - 190px) * 16 / 9));aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:var(--panel);border:1px solid var(--line);transition:background .45s}
@supports not (aspect-ratio:16/9){.lv-stage{height:56.25vw}}
.lv-stage iframe{position:absolute;inset:0;z-index:2;width:100%;height:100%;border:0;display:block;background:transparent}
body.is-live .lv-stage{background:#000}
.lv-wait{position:absolute;inset:0;z-index:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;pointer-events:none;transition:opacity .6s ease;text-align:center;padding:20px}
.lv-wait p{margin:0;font-family:"Barlow","Helvetica Neue",Arial,sans-serif;font-weight:300;font-size:clamp(18px,2.2vw,30px);letter-spacing:.01em;color:var(--fg);opacity:.28}
body.is-live .lv-wait{opacity:0}
.lv-tap{position:absolute;inset:0;z-index:3;width:100%;height:100%;border:0;margin:0;padding:0;background:transparent;cursor:pointer;-webkit-tap-highlight-color:transparent}
.lv-close{display:none;position:absolute;top:max(12px,env(safe-area-inset-top));right:max(12px,env(safe-area-inset-right));z-index:5;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.5);color:#fff;font:300 24px/1 "Barlow",sans-serif;cursor:pointer;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}

.lv-foot{text-align:center;padding:14px 20px calc(22px + env(safe-area-inset-bottom));font-size:13px;font-weight:400;color:var(--faint)}
.lv-foot a{color:inherit;text-decoration:none;transition:color .25s}
.lv-foot a:hover{color:var(--fg)}

/* full screen, the iPhone fallback and the desktop pop-out window */
.lv-stage.is-full{position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;aspect-ratio:auto;border-radius:0;border:0;z-index:50;background:#000}
.lv-stage.is-full .lv-wait p{color:#f2f2f0;opacity:.28}
.lv-stage.is-full .lv-tap{display:none}
.lv-stage.is-full .lv-close{display:block}
.lv-stage:fullscreen{width:100vw;height:100vh;border-radius:0;border:0;background:#000}
.lv-stage:fullscreen .lv-wait p{color:#f2f2f0}
.lv-stage:fullscreen .lv-tap{display:none}
.lv-stage:fullscreen .lv-close{display:block}
@media (orientation:portrait) and (max-width:900px){
  .lv-stage.is-full.rot{inset:auto;top:50%;left:50%;width:100vh;width:100dvh;height:100vw;transform:translate(-50%,-50%) rotate(90deg)}
}
body.lv-solo .lv-top,body.lv-solo .lv-kicker,body.lv-solo .lv-foot{text-align:center;padding:14px 20px calc(22px + env(safe-area-inset-bottom));font-size:13px;font-weight:400;color:var(--faint)}
body.lv-solo .lv-main{padding:0}
body.lv-solo .lv-stage .lv-tap{display:block}
body.lv-solo .lv-stage:fullscreen .lv-tap{display:none}

/* password gate */
.lv-gate-wrap{flex:1;display:flex;align-items:center;justify-content:center}
.lv-gate-box{width:100%;max-width:360px;padding:24px 24px 8vh;text-align:center;display:flex;flex-direction:column;align-items:center}
.lv-gate-box .lv-logo{width:60px;margin-bottom:34px}
.lv-gate .lv-kicker{margin:0;justify-content:center}
.lv-gate h1{margin:10px 0 28px;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;font-style:italic;font-weight:700;font-size:clamp(26px,6vw,34px);letter-spacing:-.01em}
.lv-form{width:100%;display:flex;flex-direction:column;gap:12px}
.lv-form input{width:100%;height:50px;padding:0 18px;border-radius:999px;border:1px solid var(--line);background:transparent;color:var(--fg);font:400 16px "Barlow",sans-serif;text-align:center;outline:none}
html:not(.theme-light) .lv-form input{border-color:rgba(255,255,255,.22)}
.lv-form input:focus{border-color:var(--mute)}
.lv-form button{height:50px;border-radius:999px;border:1px solid var(--fg);background:var(--fg);color:var(--bg);font:500 11px "Barlow",sans-serif;letter-spacing:.24em;text-transform:uppercase;cursor:pointer}
.lv-err{margin:14px 0 0;font-size:13px;color:#d9655b}
.lv-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}

/* loader shown while the stream sharpens up after it connects */
.lv-load{position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;background:#050505;opacity:0;visibility:hidden;transition:opacity .9s ease,visibility 0s linear .9s;pointer-events:none}
body.is-loading .lv-load{opacity:1;visibility:visible;transition:opacity .35s ease,visibility 0s}
.lv-ring{position:relative;width:clamp(76px,7vw,104px);aspect-ratio:1;display:flex;align-items:center;justify-content:center}
.lv-ring::before{content:"";position:absolute;inset:0;border-radius:50%;padding:1.5px;background:conic-gradient(from 0deg,rgba(0,146,70,0) 0deg,#009246 70deg,rgba(255,255,255,.9) 150deg,#ce2b37 230deg,rgba(206,43,55,0) 330deg);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:lvspin 2.6s linear infinite}
.lv-ring::after{content:"";position:absolute;inset:0;border-radius:50%;border:1px solid rgba(255,255,255,.06)}
.lv-ring img{width:46%;height:auto;opacity:.92;animation:lvbreath 2.8s ease-in-out infinite}
@keyframes lvspin{to{transform:rotate(360deg)}}
@keyframes lvbreath{50%{opacity:.55}}
.lv-load em{position:absolute;bottom:clamp(18px,7%,48px);left:0;right:0;text-align:center;font-style:normal;font-weight:300;font-size:clamp(13px,1.2vw,16px);letter-spacing:.02em;color:#f2f2f0;opacity:.3}
@media (prefers-reduced-motion:reduce){.lv-ring::before{animation-duration:4s}.lv-ring img{animation:none}}

/* logo moves to the bottom, a little larger; the header keeps only the light/dark switch */
body.lv:not(.lv-gate) .lv-top{padding-top:clamp(14px,2.2vh,24px)}
.lv-foot .lv-logos{display:block}
.lv-foot .lv-logo{width:68px;margin:0 auto;opacity:.95}
.lv-foot a{display:inline-block}

</style>
</head>
<body class="lv lv-gate">
  <header class="lv-top">
    <button class="lv-theme" id="theme" type="button" aria-label="Switch light or dark mode"><svg class="t-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg><svg class="t-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg></button>
  </header>
  <div class="lv-gate-wrap"><main class="lv-gate-box">
    <span class="lv-logos"><img class="lv-logo l-light" src="/logo.png" alt="Carrara Design" width="640" height="398"><img class="lv-logo l-dark" src="/logo-grey.png" alt="" width="640" height="398" aria-hidden="true"></span>
    <p class="lv-kicker">Private session</p>
    <h1>Beyond the Configurator</h1>
    <form method="POST" action="${action}" class="lv-form">
      <label for="pw" class="lv-sr">Password</label>
      <input id="pw" name="password" type="password" placeholder="Password" autocomplete="current-password" autofocus required>
      <button type="submit">Enter</button>
    </form>
    <p class="lv-err" ${wrong ? '' : 'hidden'}>That password isn’t right. Please try again.</p>
  </main></div>
  <footer class="lv-foot">© 2026 <a href="https://carrara.design/">Carrara Design</a></footer>
  <script>(function(){var root=document.documentElement,tb=document.getElementById('theme');if(tb)tb.addEventListener('click',function(){var l=!root.classList.contains('theme-light');root.classList.toggle('theme-light',l);try{localStorage.setItem('cd-theme',l?'light':'dark')}catch(e){}})})();</script>
</body></html>`;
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
