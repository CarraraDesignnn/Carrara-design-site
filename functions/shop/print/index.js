// Gives each print listing its own link preview (title + photo) when shared.
const SHOP = 'https://0pckjj-0n.myshopify.com/api/2026-04/graphql.json';
const TOKEN = '5fb3738732300eaaf58e711ecfefec82'; // public Storefront token, same one the shop page uses
const Q = 'query($h:String!){product(handle:$h){title featuredImage{url altText}}}';

class Attr {
  constructor(v) { this.v = v; }
  element(el) { el.setAttribute('content', this.v); }
}
class Text {
  constructor(v) { this.v = v; }
  element(el) { el.setInnerContent(this.v); }
}

export async function onRequest(ctx) {
  const res = await ctx.next();
  const url = new URL(ctx.request.url);
  const handle = url.searchParams.get('p');
  if (!handle || !(res.headers.get('content-type') || '').includes('text/html')) return res;
  let p = null;
  try {
    const r = await fetch(SHOP, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': TOKEN },
      body: JSON.stringify({ query: Q, variables: { h: handle } }),
      cf: { cacheTtl: 600, cacheEverything: true },
    });
    p = (await r.json()).data.product;
  } catch (e) { return res; }
  if (!p) return res;
  const name = p.title.replace(/\s*[-–—]\s*The Serafino Collection\s*$/i, '');
  const title = name + ' — The Serafino Collection | Carrara Design';
  const desc = 'A framed fine art print of ' + name + ' from The Serafino Collection, by Carrara Design.';
  const pageUrl = 'https://carrara.design/shop/print/?p=' + encodeURIComponent(handle);
  let rw = new HTMLRewriter()
    .on('title', new Text(title))
    .on('meta[property="og:title"]', new Attr(title))
    .on('meta[name="twitter:title"]', new Attr(title))
    .on('meta[property="og:description"]', new Attr(desc))
    .on('meta[name="twitter:description"]', new Attr(desc))
    .on('meta[property="og:url"]', new Attr(pageUrl))
    .on('meta[property="og:image:alt"]', new Attr(name));
  if (p.featuredImage && p.featuredImage.url) {
    const u = new URL(p.featuredImage.url);
    u.searchParams.set('width', '1200'); u.searchParams.set('height', '630'); u.searchParams.set('crop', 'center'); u.searchParams.set('format', 'pjpg');
    rw = rw.on('meta[property="og:image"]', new Attr(u.toString()))
           .on('meta[name="twitter:image"]', new Attr(u.toString()));
  }
  const out = rw.transform(res);
  const h = new Headers(out.headers); h.delete('content-length');
  return new Response(out.body, { status: out.status, headers: h });
}
