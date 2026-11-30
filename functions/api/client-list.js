// Client List signup: saves the person in Shopify as a subscribed customer tagged "Client List".
// Needs two encrypted Cloudflare Pages variables: SHOPIFY_CLIENT_ID and SHOPIFY_CLIENT_SECRET
// (from the "Carrara Client List" app in the Shopify Dev Dashboard, scope write_customers).
const SHOP = '0pckjj-0n';
const API = `https://${SHOP}.myshopify.com/admin/api/2026-04/graphql.json`;
const TAG = 'Client List';
let cached = null; // { token, until }

async function token(env) {
  if (cached && Date.now() < cached.until) return cached.token;
  const r = await fetch(`https://${SHOP}.myshopify.com/admin/oauth/access_token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'client_credentials', client_id: env.SHOPIFY_CLIENT_ID, client_secret: env.SHOPIFY_CLIENT_SECRET })
  });
  if (!r.ok) throw new Error('token ' + r.status);
  const j = await r.json();
  cached = { token: j.access_token, until: Date.now() + (j.expires_in - 120) * 1000 };
  return cached.token;
}

async function gql(env, query, variables) {
  const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Shopify-Access-Token': await token(env) }, body: JSON.stringify({ query, variables }) });
  const j = await r.json();
  if (j.errors) throw new Error(JSON.stringify(j.errors).slice(0, 300));
  return j.data;
}

const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

export async function onRequestPost({ request, env }) {
  let d; try { d = await request.json(); } catch { return json({ ok: false, error: 'bad request' }, 400); }
  if (d['company-website']) return json({ ok: true });
  const email = String(d.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ ok: false, error: 'email' }, 400);
  if (!env.SHOPIFY_CLIENT_ID || !env.SHOPIFY_CLIENT_SECRET) return json({ ok: false, error: 'not configured' }, 503);
  const name = String(d.name || '').trim().slice(0, 120), parts = name.split(/\s+/);
  const firstName = parts.shift() || '', lastName = parts.join(' ');
  const car = String(d.car_we_designed || '').trim().slice(0, 200);
  const phone = String(d.phone || '').trim();
  const note = `Joined the Client List ${new Date().toISOString().slice(0, 10)}` + (car ? `. Car we designed: ${car}` : '') + (phone ? `. Phone given: ${phone}` : '');
  const consent = { marketingState: 'SUBSCRIBED', marketingOptInLevel: 'SINGLE_OPT_IN' };
  try {
    const found = await gql(env, `query($q:String!){customers(first:1,query:$q){nodes{id note}}}`, { q: `email:"${email.replace(/"/g, '')}"` });
    const existing = found.customers.nodes[0];
    if (existing) {
      await gql(env, `mutation($id:ID!,$tags:[String!]!){tagsAdd(id:$id,tags:$tags){userErrors{message}}}`, { id: existing.id, tags: [TAG] });
      await gql(env, `mutation($i:CustomerEmailMarketingConsentUpdateInput!){customerEmailMarketingConsentUpdate(input:$i){userErrors{message}}}`, { i: { customerId: existing.id, emailMarketingConsent: consent } });
      await gql(env, `mutation($i:CustomerInput!){customerUpdate(input:$i){userErrors{message}}}`, { i: { id: existing.id, note: ((existing.note ? existing.note + '\n' : '') + note).slice(0, 4000) } });
      return json({ ok: true, existing: true });
    }
    const input = { email, firstName, lastName, tags: [TAG], note, emailMarketingConsent: consent };
    const r = await gql(env, `mutation($i:CustomerInput!){customerCreate(input:$i){customer{id} userErrors{field message}}}`, { i: input });
    const errs = r.customerCreate.userErrors;
    if (errs.length) return json({ ok: false, error: errs.map(e => e.message).join('; ') }, 422);
    return json({ ok: true });
  } catch (e) {
    return json({ ok: false, error: String(e.message || e).slice(0, 300) }, 502);
  }
}
