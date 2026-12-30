// Dynamic per-article share image. Renders the article as a newspaper front
// page (PNG) so a link preview looks like a real article. A post with its own
// photo gets a headline + excerpt + photo layout; a photo-less post gets the
// same page with a larger headline. Built on the edge with workers-og (satori
// + resvg); only runs under the wrangler bundler.
import { ImageResponse } from 'workers-og';
import { PhotonImage, crop, resize, SamplingFilter } from '@cf-wasm/photon';
import { pickLang, catLabel } from './i18n.js';

// A serif that carries each language's glyphs. Google Fonts serves all four as
// real TTF, which satori needs (it cannot read woff2).
const SERIF = { ko: 'Noto Serif KR', ja: 'Noto Serif JP', ru: 'PT Serif', en: 'Playfair Display' };
const MONTH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
// An old browser UA makes Google Fonts serve TTF instead of woff2.
const TTF_UA = 'Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1';
const MIME = { webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif' };

function clip(s, n) {
  s = (s || '').replace(/\s+/g, ' ').trim();
  return s.length > n ? s.slice(0, n - 1) + '...' : s;
}

function dateLine(ts) {
  const d = new Date((ts || 0) * 1000);
  return `${MONTH[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

// Fetch a TTF subset covering exactly `chars`. Encoding the text and reading
// the single returned face is what makes CJK work (workers-og's loadGoogleFont
// leaves the text raw and then grabs the first Latin face for CJK families).
async function fontSubset(family, weight, chars) {
  const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&text=${encodeURIComponent(chars)}`;
  const css = await (await fetch(url, { headers: { 'User-Agent': TTF_UA } })).text();
  const m = css.match(/src:\s*url\(([^)]+)\)\s*format\('(?:opentype|truetype)'\)/);
  if (!m) throw new Error('font subset not found');
  return await (await fetch(m[1])).arrayBuffer();
}

// Chunked base64 so a large photo does not blow the call stack.
function toBase64(buf) {
  const b = new Uint8Array(buf);
  let s = '';
  const C = 0x8000;
  for (let i = 0; i < b.length; i += C) s += String.fromCharCode.apply(null, b.subarray(i, i + C));
  return btoa(s);
}

// Pull a post's own photo out of R2 as a data URI satori can embed. Returns
// null (so the card drops to the photo-less layout) if anything is missing.
// Turn a post's photo into a small square thumbnail satori can embed cheaply.
// Every format goes through Photon: decode (this is also the only way resvg can
// take a webp), center-crop to a square, shrink to 440px, re-encode as jpeg.
// Embedding a tiny image is what keeps the render under the CPU limit; a full
// size photo made resvg overrun. Any failure just drops the photo.
async function photoThumb(env, imageUrl) {
  if (!env || !env.IMG || !imageUrl) return null;
  const ext = (imageUrl.split('.').pop() || '').toLowerCase();
  if (ext !== 'webp' && !MIME[ext]) return null;
  const obj = await env.IMG.get(imageUrl.replace(/^\//, '')).catch(() => null);
  if (!obj) return null;
  let src, sq, small;
  try {
    src = PhotonImage.new_from_byteslice(new Uint8Array(await obj.arrayBuffer()));
    const w = src.get_width(), h = src.get_height();
    const side = Math.min(w, h);
    const x = Math.floor((w - side) / 2), y = Math.floor((h - side) / 2);
    sq = crop(src, x, y, x + side, y + side);
    small = resize(sq, 440, 440, SamplingFilter.Triangle);
    return `data:image/jpeg;base64,${toBase64(small.get_bytes_jpeg(82))}`;
  } catch {
    return null;
  } finally {
    src && src.free();
    sq && sq.free();
    small && small.free();
  }
}

// Satori takes an element tree directly (type/props/children). Building it as
// objects, not an HTML string, means the title and body are literal text: no
// HTML escaping, no entity artifacts, and no way for a stray "<" to break it.
const el = (type, style, children) => ({ type, props: { style, children } });

export async function articleOgImage(a, env) {
  const lang = pickLang(a.lang);
  const family = SERIF[lang] || SERIF.en;
  const photo = await photoThumb(env, a.image_url);
  const title = clip(a.title, photo ? 96 : 120);
  const dek = clip(a.body, photo ? 118 : 150);
  const kicker = (catLabel(a.category, lang) || '').toUpperCase();
  const date = dateLine(a.created_at);
  const reporter = clip(a.reporter, 40);
  const hsize = photo
    ? (title.length <= 36 ? 52 : title.length <= 72 ? 42 : 34)
    : (title.length <= 42 ? 62 : title.length <= 85 ? 48 : 40);

  // Subset the fonts to the unique glyphs this card draws (both weights). Latin
  // basics are always included so the masthead, date, and byline never tofu.
  const base = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .,:%()\'"!?-';
  const chars = [...new Set(base + 'TRUST ME BRO By ' + title + dek + kicker + date + reporter)].join('');
  const [bold, reg] = await Promise.all([
    fontSubset(family, 700, chars),
    fontSubset(family, 400, chars),
  ]);

  const masthead = el('div', { display: 'flex', justifyContent: 'center', borderBottom: '3px solid #111111', paddingBottom: 14 }, [
    el('div', { display: 'flex', fontSize: 30, fontWeight: 700, letterSpacing: 5, color: '#111111' }, 'TRUST ME BRO'),
  ]);
  const metaRow = el('div', { display: 'flex', justifyContent: 'space-between', paddingTop: 12, paddingBottom: photo ? 22 : 30, fontSize: 19, fontWeight: 400, color: '#777777' }, [
    el('div', { display: 'flex', color: '#cc0000', fontWeight: 700, letterSpacing: 2 }, kicker),
    el('div', { display: 'flex' }, date),
  ]);
  const byline = el('div', { display: 'flex', borderTop: '1px solid #cccccc', paddingTop: 16, fontSize: 20, fontWeight: 400, color: '#888888' }, 'By ' + reporter);

  const headline = el('div', { display: 'flex', fontSize: hsize, fontWeight: 700, lineHeight: 1.08, color: '#111111', letterSpacing: -1 }, title);
  const dekEl = el('div', { display: 'flex', fontSize: photo ? 24 : 26, fontWeight: 400, lineHeight: 1.42, color: '#444444', marginTop: 22 }, dek);

  let main;
  if (photo) {
    const imgNode = { type: 'img', props: { src: photo, width: 404, height: 404, style: { width: 404, height: 404, objectFit: 'cover' } } };
    main = el('div', { display: 'flex', flex: 1, alignItems: 'center' }, [
      el('div', { display: 'flex', flexDirection: 'column', flex: 1, paddingRight: 44, justifyContent: 'center' }, [headline, dekEl]),
      el('div', { display: 'flex', width: 404, height: 404, overflow: 'hidden', border: '1px solid #e2e2e2' }, [imgNode]),
    ]);
  } else {
    main = el('div', { display: 'flex', flexDirection: 'column', flex: 1 }, [headline, dekEl, el('div', { display: 'flex', flex: 1 }, [])]);
  }

  const tree = el('div', { width: 1200, height: 630, display: 'flex', flexDirection: 'column', background: '#ffffff', fontFamily: 'S' }, [
    el('div', { height: 14, background: '#cc0000', display: 'flex' }, []),
    el('div', { display: 'flex', flexDirection: 'column', flex: 1, paddingTop: 44, paddingBottom: 40, paddingLeft: 72, paddingRight: 72 }, [masthead, metaRow, main, byline]),
  ]);

  return new ImageResponse(tree, {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'S', data: bold, weight: 700, style: 'normal' },
      { name: 'S', data: reg, weight: 400, style: 'normal' },
    ],
  });
}
