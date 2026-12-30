// Trust Me Bro - Cloudflare Worker (serves HTML + JSON API, backed by D1).
import { hotScore, sha256hex, clientIp, viewerCountry, safeImg, json, html } from './util.js';
import { detectLang, pickLang, LANGS, CATS } from './i18n.js';
import { frontPage, articlePage, writePage, notFoundPage } from './views.js';
import { CSS } from './style.js';
import { SEED } from './seed.js';
import { OG_PNG } from './ogimage.js';
import { articleOgImage } from './ogcard.js';
import { FAVICON_SVG, FAVICON_PNG } from './favicon.js';

const now = () => Math.floor(Date.now() / 1000);

// ---------- language resolution ----------
// Same site on two domains, different default language: kaderanews.com opens in
// Korean, every other host (trustmebro.forum, the workers.dev dev URL, ...) opens
// in English. A visitor can still switch via the ?lang toggle, and that choice is
// remembered in a per-domain cookie, so the domain default only applies until the
// reader picks a language. Precedence: ?lang > cookie > domain default.
function defaultLang(url) {
  return /(?:^|\.)kaderanews\./i.test(url.hostname) ? 'ko' : 'en';
}
function cookieLang(request) {
  const m = (request.headers.get('cookie') || '').match(/(?:^|;\s*)kl=([a-z]{2})/);
  return m && LANGS.includes(m[1]) ? m[1] : '';
}
// explicit choice (?lang) or remembered cookie; '' if neither
function chosenLang(request, url) {
  const q = url.searchParams.get('lang');
  return LANGS.includes(q) ? q : cookieLang(request);
}
const langCookie = (l) => `kl=${l}; Path=/; Max-Age=31536000; SameSite=Lax`;
function withLangCookie(resp, lang) {
  resp.headers.append('Set-Cookie', langCookie(lang));
  return resp;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const p = url.pathname;
    try {
      if (p === '/app.css') {
        return new Response(CSS, { headers: { 'content-type': 'text/css; charset=utf-8', 'cache-control': 'public,max-age=3600' } });
      }
      // Fallback share card (og:image) for posts without their own photo.
      if (p === '/og.png') {
        return new Response(OG_PNG, { headers: { 'content-type': 'image/png', 'cache-control': 'public,max-age=86400' } });
      }
      if (p === '/favicon.svg') {
        return new Response(FAVICON_SVG, { headers: { 'content-type': 'image/svg+xml; charset=utf-8', 'cache-control': 'public,max-age=604800' } });
      }
      if (p === '/favicon.png' || p === '/favicon.ico') {
        return new Response(FAVICON_PNG, { headers: { 'content-type': 'image/png', 'cache-control': 'public,max-age=604800' } });
      }
      // Serve an uploaded photo from R2.
      const im = p.match(/^\/i\/[a-f0-9]{8,}\.(webp|jpe?g|png)$/i);
      if (request.method === 'GET' && im) return await serveImage(env, p.slice(1));

      if (request.method === 'GET' && p === '/') return await front(request, env, url);
      if (request.method === 'GET' && p === '/write') {
        const lang = chosenLang(request, url) || defaultLang(url);
        return withLangCookie(html(writePage(lang, url.origin)), lang);
      }

      const am = p.match(/^\/article\/(\d+)$/);
      if (request.method === 'GET' && am) return await articleView(request, env, am[1], url);

      const om = p.match(/^\/og\/a\/(\d+)\.png$/);
      if (request.method === 'GET' && om) return await ogArticle(request, env, om[1]);

      if (request.method === 'POST' && p === '/api/upload') return await apiUpload(request, env);
      if (request.method === 'POST' && p === '/api/articles') return await apiCreate(request, env);
      const vm = p.match(/^\/api\/articles\/(\d+)\/vote$/);
      if (request.method === 'POST' && vm) return await apiVote(request, env, vm[1]);
      const cm = p.match(/^\/api\/articles\/(\d+)\/comment$/);
      if (request.method === 'POST' && cm) return await apiComment(request, env, cm[1]);
      if (request.method === 'POST' && p === '/api/enhance') return await apiEnhance(request, env, url);

      return html(notFoundPage(chosenLang(request, url) || defaultLang(url)), 404);
    } catch (e) {
      return json({ error: String(e && e.message || e) }, 500);
    }
  },

  async scheduled(event, env) {
    await prune(env);
  },
};

// ---------- pages ----------
async function front(request, env, url) {
  const q = url.searchParams;
  const lang = chosenLang(request, url) || defaultLang(url);
  const cat = CATS.includes(q.get('cat')) ? q.get('cat') : '';
  const sort = q.get('sort') === 'new' ? 'new' : 'hot';
  const rank = q.get('rank') === 'comments' ? 'comments' : 'hot';
  const region = q.get('region') === 'mine' ? 'mine' : '';
  const country = viewerCountry(request);

  await ensureSeed(env);

  const where = ['lang=?'];
  const args = [lang];
  if (cat) { where.push('category=?'); args.push(cat); }
  if (region === 'mine') { where.push('region=?'); args.push(country); }
  const order = sort === 'new' ? 'created_at DESC' : 'score DESC';
  const list = await env.DB
    .prepare(`SELECT * FROM articles WHERE ${where.join(' AND ')} ORDER BY ${order} LIMIT 60`)
    .bind(...args).all();

  const rankOrder = rank === 'comments' ? 'comment_count DESC, score DESC' : 'score DESC';
  const rk = await env.DB
    .prepare(`SELECT id,title,ups,downs,comment_count FROM articles WHERE lang=? ORDER BY ${rankOrder} LIMIT 10`)
    .bind(lang).all();

  return withLangCookie(html(frontPage({
    lang, country, cat, sort, region, rankBy: rank, origin: url.origin,
    articles: list.results || [], ranking: rk.results || [],
  })), lang);
}

async function articleView(request, env, id, url) {
  const a = await env.DB.prepare('SELECT * FROM articles WHERE id=?').bind(id).first();
  if (!a) return html(notFoundPage(pickLang(url.searchParams.get('lang'))), 404);
  env.DB.prepare('UPDATE articles SET views=views+1 WHERE id=?').bind(id).run();
  const cs = await env.DB
    .prepare('SELECT author,body,created_at FROM comments WHERE article_id=? ORDER BY created_at DESC LIMIT 200')
    .bind(id).all();
  // Chrome language: an explicit ?lang or a remembered cookie wins; otherwise fall
  // back to the article's own language. Only an explicit ?lang updates the cookie,
  // so merely reading a foreign-language story does not flip the whole site.
  const lang = chosenLang(request, url) || pickLang(a.lang);
  const resp = html(articlePage({ lang, a, comments: cs.results || [], origin: url.origin }));
  return url.searchParams.get('lang') ? withLangCookie(resp, lang) : resp;
}

// ---------- images (R2) ----------
function sniffImage(u) {
  if (u.length > 12 && u[0] === 0x52 && u[1] === 0x49 && u[2] === 0x46 && u[3] === 0x46 && u[8] === 0x57 && u[9] === 0x45 && u[10] === 0x42 && u[11] === 0x50) return 'webp';
  if (u.length > 8 && u[0] === 0x89 && u[1] === 0x50 && u[2] === 0x4e && u[3] === 0x47) return 'png';
  if (u.length > 3 && u[0] === 0xff && u[1] === 0xd8 && u[2] === 0xff) return 'jpg';
  return '';
}
function randHex(n) {
  const a = new Uint8Array(n);
  crypto.getRandomValues(a);
  return [...a].map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function apiUpload(request, env) {
  if (!env.IMG) return json({ error: 'image storage not configured' }, 503);
  const buf = await request.arrayBuffer();
  if (buf.byteLength < 100) return json({ error: 'empty image' }, 400);
  if (buf.byteLength > 2 * 1024 * 1024) return json({ error: 'image too large (max 2MB)' }, 413);
  const u = new Uint8Array(buf);
  const ext = sniffImage(u);
  if (!ext) return json({ error: 'unsupported image type' }, 415);
  const key = 'i/' + randHex(16) + '.' + ext;
  const contentType = 'image/' + (ext === 'jpg' ? 'jpeg' : ext);
  await env.IMG.put(key, buf, { httpMetadata: { contentType, cacheControl: 'public,max-age=31536000,immutable' } });
  return json({ url: '/' + key });
}

async function serveImage(env, key) {
  if (!env.IMG) return new Response('not found', { status: 404 });
  const obj = await env.IMG.get(key);
  if (!obj) return new Response('not found', { status: 404 });
  const h = new Headers();
  h.set('content-type', (obj.httpMetadata && obj.httpMetadata.contentType) || 'image/webp');
  h.set('cache-control', 'public,max-age=31536000,immutable');
  h.set('etag', obj.httpEtag);
  return new Response(obj.body, { headers: h });
}

// Render an article's headline into a newspaper-style share image, cached hard
// at the edge. Falls back to the brand card if the article is gone or render
// fails, so a share link always has a picture.
async function ogArticle(request, env, id) {
  const cache = caches.default;
  const hit = await cache.match(request).catch(() => null);
  if (hit) return hit;
  // A fallback is never cached (no-store), so a one-off render hiccup is not
  // frozen onto a link for days.
  const fallback = () => new Response(OG_PNG, { headers: { 'content-type': 'image/png', 'cache-control': 'no-store' } });
  let a = null;
  try {
    a = await env.DB.prepare('SELECT id,title,body,reporter,image_url,category,lang,created_at FROM articles WHERE id=?').bind(id).first();
  } catch {}
  if (!a) return fallback();
  // workers-og can throw a transient wasm "already initialized" on a warm
  // isolate; one retry clears it.
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const buf = await (await articleOgImage(a, env)).arrayBuffer();
      const out = new Response(buf, { headers: { 'content-type': 'image/png', 'cache-control': 'public,max-age=31536000,immutable' } });
      await cache.put(request, out.clone()).catch(() => {});
      return out;
    } catch {}
  }
  return fallback();
}

// ---------- API ----------
async function readJson(request) {
  try { return await request.json(); } catch { return null; }
}

async function apiCreate(request, env) {
  const d = await readJson(request);
  if (!d) return json({ error: 'bad request' }, 400);
  const title = String(d.title || '').trim().slice(0, 200);
  const reporter = String(d.reporter || '').trim().slice(0, 40);
  const body = String(d.body || '').slice(0, 10000); // cap so huge pastes can't choke the page
  const category = CATS.includes(d.category) ? d.category : 'society';
  const image = safeImg(String(d.image_url || '').trim()); // only our upload path or https
  if (!title) return json({ error: '제목을 입력하세요 / title required' }, 400);
  if (!reporter) return json({ error: '기자 이름을 입력하세요 / reporter required' }, 400);
  if (body.trim().length < 100) return json({ error: '내용은 최소 100자 / body needs 100+ chars' }, 400);

  const lang = detectLang(title + ' ' + body);
  const region = viewerCountry(request);
  const ts = now();
  const score = hotScore(0, 0, 0, ts);
  const r = await env.DB
    .prepare('INSERT INTO articles (title,body,reporter,image_url,category,lang,region,created_at,score) VALUES (?,?,?,?,?,?,?,?,?)')
    .bind(title, body, reporter, image, category, lang, region, ts, score).run();
  return json({ id: r.meta.last_row_id, lang });
}

async function apiVote(request, env, id) {
  const d = await readJson(request);
  const dir = d && (d.dir === 1 || d.dir === '1') ? 1 : d && (d.dir === -1 || d.dir === '-1') ? -1 : 0;
  if (!dir) return json({ error: 'bad direction' }, 400);
  const a = await env.DB.prepare('SELECT ups,downs,comment_count,created_at FROM articles WHERE id=?').bind(id).first();
  if (!a) return json({ error: 'not found' }, 404);

  const voter = await sha256hex(clientIp(request) + '|' + id);
  const prev = await env.DB.prepare('SELECT dir FROM votes WHERE article_id=? AND voter=?').bind(id, voter).first();
  let ups = a.ups, downs = a.downs;
  if (!prev) {
    await env.DB.prepare('INSERT INTO votes (article_id,voter,dir) VALUES (?,?,?)').bind(id, voter, dir).run();
    dir === 1 ? ups++ : downs++;
  } else if (prev.dir === dir) {
    await env.DB.prepare('DELETE FROM votes WHERE article_id=? AND voter=?').bind(id, voter).run();
    dir === 1 ? ups-- : downs--;
  } else {
    await env.DB.prepare('UPDATE votes SET dir=? WHERE article_id=? AND voter=?').bind(dir, id, voter).run();
    if (dir === 1) { ups++; downs--; } else { downs++; ups--; }
  }
  ups = Math.max(0, ups); downs = Math.max(0, downs);
  const score = hotScore(ups, downs, a.comment_count, a.created_at);
  await env.DB.prepare('UPDATE articles SET ups=?,downs=?,score=? WHERE id=?').bind(ups, downs, score, id).run();
  return json({ ups, downs, score });
}

const WHEN_NOW = { ko: '방금', ja: 'たった今', en: 'just now', ru: 'только что' };

async function apiComment(request, env, id) {
  const d = await readJson(request);
  if (!d) return json({ error: 'bad request' }, 400);
  const author = String(d.author || '').trim().slice(0, 40) || '익명';
  const body = String(d.body || '').trim().slice(0, 2000);
  if (!body) return json({ error: '댓글을 입력하세요 / comment required' }, 400);
  const a = await env.DB.prepare('SELECT ups,downs,comment_count,created_at,lang FROM articles WHERE id=?').bind(id).first();
  if (!a) return json({ error: 'not found' }, 404);

  const ts = now();
  await env.DB.prepare('INSERT INTO comments (article_id,author,body,created_at) VALUES (?,?,?,?)').bind(id, author, body, ts).run();
  const cc = a.comment_count + 1;
  const score = hotScore(a.ups, a.downs, cc, a.created_at);
  await env.DB.prepare('UPDATE articles SET comment_count=?,score=? WHERE id=?').bind(cc, score, id).run();
  return json({ ok: true, author, when: WHEN_NOW[a.lang] || WHEN_NOW.ko, comment_count: cc });
}

// ---------- AI polish ("make it professional") ----------
// Draft rewrite via the same cheap OpenAI model Q uses (gpt-5.4-nano, Responses
// API). The key lives only in env (wrangler secret), never in the browser. This
// endpoint never writes an article; it just returns polished text for preview.
const ENHANCE_LIMIT = 5;        // requests per IP per minute
const ENHANCE_MAX_INPUT = 4000; // chars sent to the model (token/cost cap)

function enhanceOriginOk(request, url) {
  const o = request.headers.get('origin');
  if (!o) return true; // non-browser or same-origin; Origin is only a light filter
  try {
    const h = new URL(o).host;
    return h === url.host || /(?:^|\.)(kaderanews\.com|trustmebro\.forum)$/i.test(h) || /\.workers\.dev$/i.test(h);
  } catch { return false; }
}

// fixed 1-minute window per IP, stored in D1 (free tier allows far more writes than KV)
async function enhanceRateOk(env, ip) {
  const win = Math.floor(now() / 60);
  const row = await env.DB.prepare('SELECT win,n FROM enhance_rl WHERE ip=?').bind(ip).first();
  if (row && row.win === win) {
    if (row.n >= ENHANCE_LIMIT) return false;
    await env.DB.prepare('UPDATE enhance_rl SET n=n+1 WHERE ip=?').bind(ip).run();
  } else {
    await env.DB.prepare('INSERT INTO enhance_rl (ip,win,n) VALUES (?,?,1) ON CONFLICT(ip) DO UPDATE SET win=excluded.win, n=1').bind(ip, win).run();
  }
  return true;
}

// Responses API returns an output[] of messages; output_text is an SDK-only convenience.
function openaiOutputText(j) {
  if (j && typeof j.output_text === 'string' && j.output_text) return j.output_text;
  let s = '';
  for (const item of (j && j.output) || []) {
    if (item.type === 'message') for (const c of item.content || []) if (c.type === 'output_text' && c.text) s += c.text;
  }
  return s;
}

async function apiEnhance(request, env, url) {
  if (!enhanceOriginOk(request, url)) return json({ error: 'forbidden' }, 403);
  if (!env.OPENAI_API_KEY) return json({ error: 'ai disabled' }, 503);
  const ip = clientIp(request);
  if (!(await enhanceRateOk(env, ip))) return json({ error: 'rate_limited' }, 429);

  let d;
  try { d = await request.json(); } catch { return json({ error: 'bad request' }, 400); }
  let body = String((d && d.body) || '');
  const title = String((d && d.title) || '').slice(0, 200);
  let lang = (d && d.lang) || 'en';
  if (!LANGS.includes(lang)) lang = 'en';
  if (body.trim().length < 20) return json({ error: 'too short' }, 400);
  if (body.length > ENHANCE_MAX_INPUT) body = body.slice(0, ENHANCE_MAX_INPUT);

  const langName = { ko: 'Korean', ja: 'Japanese', en: 'English', ru: 'Russian' }[lang];
  const sys = `You are a newspaper copy editor for a satirical news site. Rewrite the user's rough draft into a clean, professional ${langName} news article. Write in ${langName} only. Keep the same claims and events, do not add new facts, and do not invent real names, numbers, or direct quotes that are not already in the draft. Use a neutral, straight-news tone in 1 to 3 short paragraphs. Return only the rewritten article body, with no headline and no preface.`;
  const input = `[SYSTEM]\n${sys}\n\n[DRAFT]\n${title ? 'Headline: ' + title + '\n\n' : ''}${body}`;

  let r;
  try {
    r = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { authorization: `Bearer ${env.OPENAI_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({ model: 'gpt-5.4-nano', input }),
    });
  } catch { return json({ error: 'ai unreachable' }, 502); }
  if (!r.ok) return json({ error: 'ai error' }, 502);
  let j;
  try { j = await r.json(); } catch { return json({ error: 'ai error' }, 502); }
  const out = openaiOutputText(j).trim();
  if (!out) return json({ error: 'empty' }, 502);
  return json({ body: out });
}

// ---------- housekeeping ----------
async function ensureSeed(env) {
  const row = await env.DB.prepare('SELECT 1 FROM articles LIMIT 1').first();
  if (row) return;
  const base = now();
  for (const s of SEED) {
    const ts = base - (s.ageH || 0) * 3600;
    const cc = (s.comments || []).length;
    const score = hotScore(s.ups || 0, s.downs || 0, cc, ts);
    const r = await env.DB
      .prepare('INSERT INTO articles (title,body,reporter,image_url,category,lang,region,created_at,ups,downs,comment_count,views,score) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)')
      .bind(s.title, s.body, s.reporter, s.img || null, s.cat, s.lang, s.region, ts, s.ups || 0, s.downs || 0, cc, s.views || 0, score)
      .run();
    const aid = r.meta.last_row_id;
    let k = 0;
    for (const c of s.comments || []) {
      await env.DB.prepare('INSERT INTO comments (article_id,author,body,created_at) VALUES (?,?,?,?)')
        .bind(aid, c[0], c[1], ts + (++k) * 300).run();
    }
  }
}

async function prune(env) {
  const cut = now() - 30 * 86400;
  const cond = 'created_at<? AND (ups-downs)<3 AND comment_count<3';
  const old = await env.DB.prepare(`SELECT id FROM articles WHERE ${cond}`).bind(cut).all();
  for (const r of old.results || []) {
    await env.DB.prepare('DELETE FROM comments WHERE article_id=?').bind(r.id).run();
    await env.DB.prepare('DELETE FROM votes WHERE article_id=?').bind(r.id).run();
  }
  await env.DB.prepare(`DELETE FROM articles WHERE ${cond}`).bind(cut).run();
  // drop stale per-IP rate-limit rows (older than a day)
  await env.DB.prepare('DELETE FROM enhance_rl WHERE win < ?').bind(Math.floor(now() / 60) - 1440).run().catch(() => {});
}
