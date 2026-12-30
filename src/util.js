// Shared helpers: escaping, the hot-score algorithm, time, hashing.

// Score epoch: 2026-01-01 00:00:00 UTC. Only the ordering matters, not the base.
export const BASE_EPOCH = 1767225600;

// Reddit-style hot score.
//   votes counted on a log10 scale: first 10 give +1, next 90 give +1, next 900 give +1 ...
//   each comment is worth 2 votes, so comment-heavy stories also rise.
//   every 45000s (12.5h) a later story starts +1 point higher, so the front
//   page stays on the last day or two without ever recomputing old stories.
//   a story buried below zero gets a negative log term and sinks.
export function hotScore(ups, downs, comments, createdAt) {
  const s = ups - downs + 2 * comments;
  const order = Math.log10(Math.max(Math.abs(s), 1));
  const sign = s > 0 ? 1 : s < 0 ? -1 : 0;
  const seconds = createdAt - BASE_EPOCH;
  return Math.round((sign * order + seconds / 45000) * 1e7) / 1e7;
}

// HTML text escape. Everything a visitor types runs through this.
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ESC[c]);

// Allow our own uploaded images (same-origin /i/<hex>.webp|jpg|png) and external
// https URLs; anything else (javascript:, data:, ...) is dropped.
export function safeImg(url) {
  const s = typeof url === 'string' ? url.trim() : '';
  if (/^\/i\/[a-f0-9]{8,}\.(webp|jpe?g|png)$/i.test(s)) return s;
  if (/^https:\/\/[^\s"'<>]+$/i.test(s)) return s;
  return '';
}

// Absolute form of a safe image path, for og:image (needs a full URL).
export function absImg(src, origin) {
  return src && src.startsWith('/') ? origin + src : src;
}

// Body preview for cards: collapse whitespace, cut to n chars.
export function summary(body, n = 90) {
  const t = String(body || '').replace(/\s+/g, ' ').trim();
  return t.length > n ? t.slice(0, n) + '\u2026' : t;
}

// Paragraph HTML from a raw body (escaped, blank-line separated).
export function bodyHtml(body) {
  return String(body || '')
    .split(/\n{2,}/)
    .map((p) => '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>')
    .join('');
}

const MIN = 60, HOUR = 3600, DAY = 86400;
const AGO = {
  ko: { now: '방금', m: '분 전', h: '시간 전', d: '일 전' },
  ja: { now: 'たった今', m: '分前', h: '時間前', d: '日前' },
  en: { now: 'just now', m: 'm ago', h: 'h ago', d: 'd ago' },
  ru: { now: 'только что', m: ' мин', h: ' ч', d: ' дн' },
};
export function timeAgo(ts, lang = 'ko') {
  const a = AGO[lang] || AGO.ko;
  const d = Math.max(0, Math.floor(Date.now() / 1000) - ts);
  if (d < MIN) return a.now;
  if (d < HOUR) return Math.floor(d / MIN) + a.m;
  if (d < DAY) return Math.floor(d / HOUR) + a.h;
  return Math.floor(d / DAY) + a.d;
}

export async function sha256hex(s) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function clientIp(request) {
  return (
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-forwarded-for') ||
    '0.0.0.0'
  );
}

export function viewerCountry(request) {
  return (request.cf && request.cf.country) || request.headers.get('cf-ipcountry') || 'XX';
}

export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
}

export function html(body, status = 200) {
  return new Response(body, {
    status,
    headers: { 'content-type': 'text/html; charset=utf-8' },
  });
}
