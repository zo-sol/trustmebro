// HTML rendering. Everything user-typed is escaped before it reaches here.
import { esc, safeImg, absImg, summary, bodyHtml, timeAgo } from './util.js';
import { t, pickLang, CATS, catLabel, LANGS, LANG_LABEL, OG_LOCALE, flag } from './i18n.js';

// US-newspaper look: Playfair Display for the wordmark and story headlines
// (a serif title face in the NYT spirit), Noto kept so Korean/Japanese copy
// still renders when a reader flips the language.
const FONTS =
  'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;0,900;1,700;1,900&family=Noto+Sans+KR:wght@400;500;700;900&family=Noto+Serif+KR:wght@700;900&display=swap';

const SITE = 'Trust Me Bro';

// gray stat icons (replace the old 👍/💬 emoji for a cleaner newsroom look)
const ICON_HEART = '<svg class="ic" width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path fill="#8a8a8a" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
const ICON_CMT = '<svg class="ic" width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path fill="#8a8a8a" d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>';

const KST = 9 * 3600;
const WD = { ko: ['일', '월', '화', '수', '목', '금', '토'], ja: ['日', '月', '火', '水', '木', '金', '土'], en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], ru: ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'] };
const p2 = (n) => String(n).padStart(2, '0');
function kstParts(ts) {
  const d = new Date((ts + KST) * 1000);
  return { y: d.getUTCFullYear(), mo: d.getUTCMonth() + 1, da: d.getUTCDate(), wd: d.getUTCDay(), h: d.getUTCHours(), mi: d.getUTCMinutes() };
}
function todayLine(lang) {
  const p = kstParts(Math.floor(Date.now() / 1000));
  return `${p.y}.${p2(p.mo)}.${p2(p.da)} (${(WD[lang] || WD.ko)[p.wd]})`;
}
function stamp(ts) {
  const p = kstParts(ts);
  return `${p.y}.${p2(p.mo)}.${p2(p.da)} ${p2(p.h)}:${p2(p.mi)}`;
}

// clean home URL, dropping default values
function homeHref({ lang, cat, sort, region, rank }) {
  const u = new URLSearchParams();
  if (lang && lang !== 'en') u.set('lang', lang);
  if (cat) u.set('cat', cat);
  if (sort && sort !== 'hot') u.set('sort', sort);
  if (region === 'mine') u.set('region', 'mine');
  if (rank && rank !== 'hot') u.set('rank', rank);
  const s = u.toString();
  return '/' + (s ? '?' + s : '');
}
const withLang = (path, lang) => path + (lang && lang !== 'en' ? (path.includes('?') ? '&' : '?') + 'lang=' + lang : '');

function metaBits(a, lang) {
  const T = t(lang);
  const net = a.ups - a.downs;
  return [
    `${esc(a.reporter)} ${T.reporterSuffix}`,
    `<span class="st">${ICON_HEART}<b>${net}</b></span>`,
    `<span class="st">${ICON_CMT}${a.comment_count}</span>`,
    timeAgo(a.created_at, lang),
  ].join(' · ');
}

// ---------- shared chrome ----------
function topbar(lang) {
  const T = t(lang);
  // Always explicit ?lang (even ko) so a click overrides the geo default + cookie.
  const langs = LANGS.map(
    (l) => `<a class="${l === lang ? 'on' : ''}" href="/?lang=${l}">${LANG_LABEL[l]}</a>`
  ).join('<span class="sep">·</span>');
  return `<div class="util"><div class="wrap">
    <div class="date">${todayLine(lang)}</div>
    <div class="right"><span class="lang">${langs}</span>
      <a class="write" href="${withLang('/write', lang)}">✎ ${T.write}</a></div>
  </div></div>`;
}

function masthead(lang) {
  const T = t(lang);
  return `<header class="mast"><div class="wrap">
    <a href="${homeHref({ lang })}"><div class="brand">Trust Me Bro</div></a>
    <div class="slogan">${esc(T.tagline)}</div>
  </div></header>`;
}

function gnb(lang, activeCat) {
  const items = CATS.map(
    (c) => `<a class="${c === activeCat ? 'on' : ''}" href="${homeHref({ lang, cat: c })}">${esc(catLabel(c, lang))}</a>`
  ).join('');
  return `<nav class="gnb"><div class="wrap">
    <a class="${!activeCat ? 'on' : ''}" href="${homeHref({ lang })}">${t(lang).regionAll}</a>${items}
  </div></nav>`;
}

function footer(lang) {
  const T = t(lang);
  return `<footer><div class="wrap">
    <b>${SITE}</b><br>${esc(T.tagline)}. ${esc(T.disclaimer)}<br>
    &copy; ${new Date().getUTCFullYear()} Trust Me Bro &middot; a parody newspaper, anyone can write.
  </div></footer>`;
}

// ---------- social / SEO head ----------
// Builds the og: + twitter: tags so a shared link shows headline, summary and a
// thumbnail everywhere (KakaoTalk, X/Twitter, Facebook, Slack...).
function metaTags(lang, og) {
  const loc = OG_LOCALE[lang] || 'ko_KR';
  const desc = (og.desc && og.desc.trim()) || t(lang).tagline;
  const out = [`<meta name="description" content="${esc(desc)}">`];
  if (og.url) out.push(`<link rel="canonical" href="${esc(og.url)}">`);
  out.push(
    `<meta property="og:type" content="${og.type || 'website'}">`,
    `<meta property="og:site_name" content="${esc(SITE)}">`,
    `<meta property="og:title" content="${esc(og.title || SITE)}">`,
    `<meta property="og:description" content="${esc(desc)}">`,
    `<meta property="og:locale" content="${loc}">`,
  );
  if (og.url) out.push(`<meta property="og:url" content="${esc(og.url)}">`);
  if (og.image) {
    out.push(
      `<meta property="og:image" content="${esc(og.image)}">`,
      `<meta property="og:image:secure_url" content="${esc(og.image)}">`,
      `<meta property="og:image:alt" content="${esc(og.title || SITE)}">`,
    );
    if (og.imageW) out.push(
      `<meta property="og:image:width" content="${og.imageW}">`,
      `<meta property="og:image:height" content="${og.imageH}">`,
      `<meta property="og:image:type" content="image/png">`,
    );
  }
  out.push(
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(og.title || SITE)}">`,
    `<meta name="twitter:description" content="${esc(desc)}">`,
  );
  if (og.image) out.push(`<meta name="twitter:image" content="${esc(og.image)}">`);
  return out.join('\n');
}

export function page({ lang, title, activeCat = '', main, script = '', og = {} }) {
  lang = pickLang(lang);
  return `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#d3171e">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.png" type="image/png" sizes="64x64">
<link rel="apple-touch-icon" href="/favicon.png">
<title>${title ? esc(title) + ' | ' : ''}${esc(SITE)}</title>
${metaTags(lang, og)}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${FONTS}" rel="stylesheet"><link rel="stylesheet" href="/app.css?v=7">
</head><body>
${topbar(lang)}${masthead(lang)}${gnb(lang, activeCat)}
<div class="wrap">${main}</div>
${footer(lang)}
${script ? `<script>${script}</script>` : ''}
</body></html>`;
}

// ---------- front page ----------
// Hero story. No photo -> text-only (no empty gray box).
function heroBlock(a, lang) {
  const href = withLang('/article/' + a.id, lang);
  const img = safeImg(a.image_url);
  const fig = img ? `<img src="${esc(img)}" alt="" loading="lazy">` : '';
  return `<article class="hero"><a href="${href}">
    ${fig}
    <div class="cat">${esc(catLabel(a.category, lang))}</div>
    <h2>${esc(a.title)}</h2>
    <p>${esc(summary(a.body, img ? 120 : 180))}</p>
    <div class="meta">${metaBits(a, lang)}</div>
  </a></article>`;
}
function subItem(a, lang) {
  return `<a href="${withLang('/article/' + a.id, lang)}">
    <span class="cat">${esc(catLabel(a.category, lang))}</span>
    <h3>${esc(a.title)}</h3></a>`;
}
// Card row: text on the left, thumbnail on the right. No photo -> text-only.
function cardItem(a, lang) {
  const href = withLang('/article/' + a.id, lang);
  const img = safeImg(a.image_url);
  const thumb = img ? `<a class="thumb" href="${href}"><img src="${esc(img)}" alt="" loading="lazy"></a>` : '';
  return `<article class="card">
    <div class="body">
      <div class="cat">${esc(catLabel(a.category, lang))}</div>
      <a href="${href}"><h3>${esc(a.title)}</h3></a>
      <p>${esc(summary(a.body, img ? 100 : 170))}</p>
      <div class="meta">${metaBits(a, lang)}</div>
    </div>
    ${thumb}
  </article>`;
}
function rankAside({ lang, ranking, rankBy, cat, sort, region }) {
  const T = t(lang);
  const tab = (key, label) =>
    `<a class="${rankBy === key ? 'on' : ''}" href="${homeHref({ lang, cat, sort, region, rank: key })}">${label}</a>`;
  const items = ranking
    .map(
      (a, i) => `<li class="${i < 3 ? 'top' : ''}">
      <span class="n">${i + 1}</span>
      <div><h4><a href="${withLang('/article/' + a.id, lang)}">${esc(a.title)}</a></h4>
        <div class="mini"><span class="st">${ICON_HEART}${a.ups - a.downs}</span><span class="st">${ICON_CMT}${a.comment_count}</span></div></div></li>`
    )
    .join('');
  return `<aside><div class="box">
    <div class="rank-head"><b>${T.rankTitle}</b>
      <div class="tabs">${tab('hot', T.tabHot)}${tab('comments', T.tabComments)}</div></div>
    <ol class="rank">${items || `<li class="mini">${esc(T.empty)}</li>`}</ol>
  </div></aside>`;
}

export function frontPage(d) {
  const { lang, articles, country, cat, sort, region, origin } = d;
  const T = t(lang);
  const seg = (items) => `<div class="seg">${items}</div>`;
  const sortSeg = seg(
    `<a class="${sort !== 'new' ? 'on' : ''}" href="${homeHref({ lang, cat, sort: 'hot', region })}">${T.sortHot}</a>` +
      `<a class="${sort === 'new' ? 'on' : ''}" href="${homeHref({ lang, cat, sort: 'new', region })}">${T.sortNew}</a>`
  );
  const regionSeg = seg(
    `<a class="${region !== 'mine' ? 'on' : ''}" href="${homeHref({ lang, cat, sort })}">${T.regionAll}</a>` +
      `<a class="${region === 'mine' ? 'on' : ''}" href="${homeHref({ lang, cat, sort, region: 'mine' })}">${T.regionMine} ${flag(country)}</a>`
  );
  const sectionName = catLabel(cat, lang) || T.regionAll;
  const toolbar = `<div class="toolbar">${sortSeg}${regionSeg}<span class="here">${esc(sectionName)}</span></div>`;

  let body;
  if (!articles.length) {
    body = `<div class="layout"><div class="col-main"><div class="empty">${esc(T.empty)}</div></div>${rankAside(d)}</div>`;
  } else {
    const hero = articles[0];
    const subs = articles.slice(1, 5);
    const rest = articles.slice(5);
    const leadRow = `<div class="lead">${heroBlock(hero, lang)}${subs.length ? `<div class="subs">${subs.map((a) => subItem(a, lang)).join('')}</div>` : ''}</div>`;
    const cards = rest.length ? `<hr class="rule"><div class="cards">${rest.map((a) => cardItem(a, lang)).join('')}</div>` : '';
    body = `<div class="layout"><div class="col-main">${leadRow}${cards}</div>${rankAside(d)}</div>`;
  }

  const og = {
    type: 'website',
    title: cat ? `${sectionName} · ${SITE}` : SITE,
    desc: T.tagline,
    image: origin + '/og.png?v=2', imageW: 1200, imageH: 630,
    url: origin + homeHref({ lang, cat }),
  };
  return page({ lang, activeCat: cat, title: cat ? sectionName : '', main: toolbar + body, og });
}

// ---------- article page ----------
const SHARE = {
  ko: { label: '공유', copy: '링크 복사', copied: '복사됨!', x: 'X로 공유' },
  ja: { label: 'シェア', copy: 'リンクをコピー', copied: 'コピーしました', x: 'Xでシェア' },
  en: { label: 'Share', copy: 'Copy link', copied: 'Copied!', x: 'Share on X' },
  ru: { label: 'Поделиться', copy: 'Копировать', copied: 'Скопировано', x: 'Поделиться в X' },
};

function shareBar(lang, shareUrl) {
  const S = SHARE[lang] || SHARE.ko;
  // X/Twitter intent with ONLY the url (no text), per request.
  const x = 'https://twitter.com/intent/tweet?url=' + encodeURIComponent(shareUrl);
  return `<div class="sharebar">
    <span class="slabel">${esc(S.label)}</span>
    <button type="button" class="sbtn copy" data-done="${esc(S.copied)}">
      <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M16 1H4a2 2 0 0 0-2 2v12h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11v14z"/></svg>
      <span>${esc(S.copy)}</span></button>
    <a class="sbtn x" href="${esc(x)}" target="_blank" rel="noopener noreferrer">
      <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M18.9 2H22l-7.3 8.4L23 22h-6.8l-5.3-6.9L4.8 22H1.7l7.8-8.9L1 2h7l4.8 6.3L18.9 2zm-1.2 18h1.9L7.1 4H5.1l12.6 16z"/></svg>
      <span>${esc(S.x)}</span></a>
  </div>`;
}

function commentLi(c, lang) {
  return `<li><span class="who">${esc(c.author)}</span><span class="when">${timeAgo(c.created_at, lang)}</span>
    <div class="txt">${esc(c.body)}</div></li>`;
}
function handle(reporter) {
  const m = String(reporter || '').match(/[a-z]+/gi);
  return (m ? m.join('') : 'desk').toLowerCase() + '@trustmebro.news';
}

export function articlePage({ lang, a, comments, origin }) {
  const T = t(lang);
  const shareUrl = origin + '/article/' + a.id;
  const imgSafe = safeImg(a.image_url);
  const hasImg = !!imgSafe;
  const subhead = a.subhead ? `<p class="subhead">${esc(a.subhead)}</p>` : '';
  const caption = `<figcaption>${esc(a.reporter)} ${T.reporterSuffix} · ${SITE}</figcaption>`;
  const main = `<article class="article" data-id="${a.id}" data-share="${esc(shareUrl)}">
    <div class="cat">${esc(catLabel(a.category, lang))}</div>
    <h1>${esc(a.title)}</h1>
    ${subhead}
    <div class="byline">
      <span class="rep">${esc(a.reporter)} ${T.reporterSuffix}</span>
      <span>${esc(handle(a.reporter))}</span>
      <span>${flag(a.region)} ${T.published} ${stamp(a.created_at)}</span>
      <span>${T.views} ${a.views}</span>
    </div>
    ${shareBar(lang, shareUrl)}
    ${hasImg ? `<figure><img src="${esc(imgSafe)}" alt="" loading="lazy">${caption}</figure>` : ''}
    <div class="content">${bodyHtml(a.body)}</div>
    <div class="disclaimer">${esc(T.disclaimer)}</div>
    <div class="votebar">
      <button class="up" data-dir="1">▲ ${T.recommend}<span class="c" id="ups">${a.ups}</span></button>
      <button class="down" data-dir="-1">▼ ${T.bury}<span class="c" id="downs">${a.downs}</span></button>
    </div>
    ${shareBar(lang, shareUrl)}
    <section class="comments">
      <h3>${T.comments} <b id="ccount">${a.comment_count}</b></h3>
      <div class="cform">
        <input id="cname" maxlength="40" placeholder="${esc(T.cName)}">
        <textarea id="cbody" maxlength="2000" rows="1" placeholder="${esc(T.cBody)}"></textarea>
        <button id="csend">${esc(T.cSubmit)}</button>
      </div>
      <ul class="clist" id="clist">${comments.map((c) => commentLi(c, lang)).join('')}</ul>
    </section>
    <a class="backToList" href="${homeHref({ lang })}">${T.backToList}</a>
  </article>`;
  const og = {
    type: 'article',
    title: a.title,
    desc: summary(a.body, 150),
    // Always the composed newspaper card (headline + excerpt, plus the photo
    // when the post has one), so every share looks like a real article.
    image: origin + '/og/a/' + a.id + '.png',
    imageW: 1200, imageH: 630,
    url: shareUrl,
  };
  return page({ lang, title: a.title, main, script: articleScript(lang), og });
}

function articleScript(lang) {
  // No backticks inside; keep it plain so it nests safely in the page template.
  return [
    "var A=document.querySelector('.article'),id=A.dataset.id,voted=localStorage.getItem('v'+id);",
    "function mark(){document.querySelectorAll('.votebar button').forEach(function(b){b.classList.toggle('on',b.dataset.dir===voted);});}mark();",
    "document.querySelectorAll('.votebar button').forEach(function(b){b.addEventListener('click',function(){",
    "  var dir=Number(b.dataset.dir);",
    "  fetch('/api/articles/'+id+'/vote',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({dir:dir})})",
    "   .then(function(r){return r.json();}).then(function(j){",
    "     if(j.error)return;document.getElementById('ups').textContent=j.ups;document.getElementById('downs').textContent=j.downs;",
    "     voted=(voted==String(dir))?'':String(dir);if(voted)localStorage.setItem('v'+id,voted);else localStorage.removeItem('v'+id);mark();});",
    "});});",
    // share: copy link
    "var share=A.dataset.share||location.href;",
    "document.querySelectorAll('.sharebar .copy').forEach(function(cb){cb.addEventListener('click',function(){",
    "  var ok=function(){var sp=cb.querySelector('span'),o=sp.textContent;sp.textContent=cb.dataset.done;cb.classList.add('ok');setTimeout(function(){sp.textContent=o;cb.classList.remove('ok');},1500);};",
    "  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(share).then(ok,function(){window.prompt('',share);});}",
    "  else{window.prompt('',share);}",
    "});});",
    // comments
    "var send=document.getElementById('csend');send.addEventListener('click',function(){",
    "  var n=document.getElementById('cname'),t=document.getElementById('cbody');",
    "  var body=t.value.trim();if(!body)return;send.disabled=true;",
    "  fetch('/api/articles/'+id+'/comment',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({author:n.value,body:body})})",
    "   .then(function(r){return r.json();}).then(function(j){send.disabled=false;if(j.error){alert(j.error);return;}",
    "     var li=document.createElement('li');li.innerHTML='<span class=\"who\"></span> <span class=\"when\">'+j.when+'</span><div class=\"txt\"></div>';",
    "     li.querySelector('.who').textContent=j.author;li.querySelector('.txt').textContent=body;",
    "     document.getElementById('clist').prepend(li);document.getElementById('ccount').textContent=j.comment_count;t.value='';});",
    "});",
    "document.getElementById('cbody').addEventListener('keydown',function(e){if((e.metaKey||e.ctrlKey)&&e.key==='Enter')send.click();});",
  ].join('\n');
}

// ---------- write page ----------
export function writePage(lang, origin) {
  const T = t(lang);
  const opts = CATS.map((c) => `<option value="${c}">${esc(catLabel(c, lang))}</option>`).join('');
  const main = `<form class="form" id="wf" autocomplete="off">
    <h1>${esc(T.writeTitle)}</h1>
    <p class="lead-note">${esc(T.disclaimer)}</p>
    <label>${esc(T.fTitle)}</label>
    <input id="f_title" maxlength="200" placeholder="${esc(T.fTitlePh)}" required>
    <div class="row">
      <div><label>${esc(T.fReporter)}</label><input id="f_rep" maxlength="40" placeholder="${esc(T.fReporterPh)}" required></div>
      <div><label>${esc(T.fCategory)}</label><select id="f_cat">${opts}</select></div>
    </div>
    <label>${esc(T.fImage)}</label>
    <input type="hidden" id="f_img">
    <input type="file" id="f_file" accept="image/*" hidden>
    <div class="uploader" id="drop">
      <div class="dz-idle" id="dzidle">
        <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path fill="currentColor" d="M19 13v6H5v-6H3v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6h-2zM11 4.83V15h2V4.83l3.59 3.58L18 7l-6-6-6 6 1.41 1.41L11 4.83z"/></svg>
        <b>${esc(T.upChoose)}</b><span>${esc(T.upHint)}</span>
      </div>
      <div class="dz-prev" id="dzprev" hidden>
        <img id="dzimg" alt="">
        <button type="button" id="dzremove">${esc(T.upRemove)}</button>
      </div>
      <div class="dz-busy" id="dzbusy" hidden><span class="spin"></span>${esc(T.upBusy)}</div>
    </div>
    <label>${esc(T.fBody)}</label>
    <textarea id="f_body" maxlength="10000" placeholder="${esc(T.fBodyPh)}" required></textarea>
    <div class="aibar">
      <button type="button" class="ai" id="enhance"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M11 2l1.6 4.3L17 8l-4.4 1.7L11 14l-1.6-4.3L5 8l4.4-1.7L11 2zm7 9l.9 2.4L21 14l-2.1.8L18 17l-.9-2.2L15 14l2.1-.6L18 11z"/></svg> ${esc(T.enhance)}</button>
      <button type="button" class="ai ghost" id="undo" hidden>${esc(T.enhanceUndo)}</button>
      <span class="ai-busy" id="aibusy" hidden><span class="spin"></span></span>
    </div>
    <div class="bar">
      <span class="count" id="count">${esc(T.fBodyHint)}</span>
      <button type="submit" id="submit" disabled>${esc(T.submit)}</button>
    </div>
    <div class="err" id="err"></div>
  </form>`;
  const og = { type: 'website', title: T.writeTitle, desc: T.tagline, image: (origin || '') + '/og.png?v=2', imageW: 1200, imageH: 630, url: (origin || '') + '/write' };
  return page({ lang, title: T.writeTitle, main, script: writeScript(lang), og });
}

function writeScript(lang) {
  const T = t(lang);
  // Pass labels as data; the "needMore" count is rebuilt client-side (\u0000 is the number slot).
  const labels = JSON.stringify({ lang, submit: T.submit, submitting: T.submitting, ready: T.ready, upErr: T.upErr, moreA: T.needMore(0).replace('0', '\u0000'), enhancing: T.enhancing, undo: T.enhanceUndo, enhErr: T.enhanceErr, enhShort: T.enhanceShort });
  return [
    'var L=' + labels + ';',
    "var body=document.getElementById('f_body'),cnt=document.getElementById('count'),btn=document.getElementById('submit'),err=document.getElementById('err');",
    "function upd(){var n=body.value.trim().length;if(n>=100){cnt.textContent=L.ready+' ('+n+')';cnt.className='count ok';btn.disabled=false;}",
    "  else{cnt.textContent=L.moreA.replace('\\u0000',String(100-n));cnt.className='count bad';btn.disabled=true;}}",
    'body.addEventListener("input",upd);upd();',
    // ---- image: resize + WebP in the browser, then upload to R2 ----
    "var fileInput=document.getElementById('f_file'),hidden=document.getElementById('f_img'),drop=document.getElementById('drop');",
    "var dzidle=document.getElementById('dzidle'),dzprev=document.getElementById('dzprev'),dzbusy=document.getElementById('dzbusy'),dzimg=document.getElementById('dzimg');",
    // inline display wins over any (even stale/cached) CSS, so only one state ever shows
    "function dzShow(s){var m={idle:dzidle,prev:dzprev,busy:dzbusy};for(var k in m){var on=k===s;m[k].hidden=!on;m[k].style.display=on?'flex':'none';}}dzShow('idle');",
    "dzidle.addEventListener('click',function(){fileInput.click();});",
    "fileInput.addEventListener('change',function(){if(fileInput.files[0])handleFile(fileInput.files[0]);});",
    "drop.addEventListener('dragover',function(e){e.preventDefault();drop.classList.add('over');});",
    "drop.addEventListener('dragleave',function(){drop.classList.remove('over');});",
    "drop.addEventListener('drop',function(e){e.preventDefault();drop.classList.remove('over');var f=e.dataTransfer&&e.dataTransfer.files[0];if(f)handleFile(f);});",
    "document.addEventListener('paste',function(e){var it=e.clipboardData&&e.clipboardData.items;if(!it)return;for(var i=0;i<it.length;i++){if(it[i].type&&it[i].type.indexOf('image')===0){var f=it[i].getAsFile();if(f){handleFile(f);e.preventDefault();return;}}}});",
    "document.getElementById('dzremove').addEventListener('click',function(){hidden.value='';fileInput.value='';dzShow('idle');});",
    "function dzFail(){dzShow('idle');err.textContent=L.upErr;}",
    "function handleFile(file){if(!file.type||file.type.indexOf('image')!==0){dzFail();return;}err.textContent='';dzShow('busy');",
    "  var img=new Image(),u=URL.createObjectURL(file);",
    "  img.onload=function(){URL.revokeObjectURL(u);var MW=1200,MH=1500,w=img.naturalWidth,h=img.naturalHeight,s=Math.min(1,MW/w,MH/h);",
    "    var cw=Math.max(1,Math.round(w*s)),ch=Math.max(1,Math.round(h*s));",
    "    var c=document.createElement('canvas');c.width=cw;c.height=ch;c.getContext('2d').drawImage(img,0,0,cw,ch);",
    "    c.toBlob(function(b){if(b){upBlob(b);}else{c.toBlob(function(b2){b2?upBlob(b2):dzFail();},'image/jpeg',0.85);}},'image/webp',0.82);};",
    "  img.onerror=function(){URL.revokeObjectURL(u);dzFail();};img.src=u;}",
    "function upBlob(blob){fetch('/api/upload',{method:'POST',headers:{'content-type':blob.type||'image/webp'},body:blob})",
    "  .then(function(r){return r.json();}).then(function(j){if(j.error||!j.url){dzFail();return;}hidden.value=j.url;dzimg.src=j.url;dzShow('prev');}).catch(dzFail);}",
    "document.getElementById('wf').addEventListener('submit',function(e){e.preventDefault();err.textContent='';",
    "  var title=document.getElementById('f_title').value.trim(),rep=document.getElementById('f_rep').value.trim();",
    "  var payload={title:title,reporter:rep,category:document.getElementById('f_cat').value,image_url:document.getElementById('f_img').value.trim(),body:body.value};",
    "  if(!title||!rep||body.value.trim().length<100)return;btn.disabled=true;btn.textContent=L.submitting;",
    "  fetch('/api/articles',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload)})",
    "   .then(function(r){return r.json();}).then(function(j){",
    "     if(j.error){err.textContent=j.error;btn.disabled=false;btn.textContent=L.submit;return;}",
    "     var q=(L.lang&&L.lang!=='ko')?('?lang='+L.lang):'';location.href='/article/'+j.id+q;})",
    "   .catch(function(){err.textContent='network error';btn.disabled=false;btn.textContent=L.submit;});",
    '});',
    // ---- AI polish: rewrite the draft more professionally (preview only, saved on submit) ----
    "var enh=document.getElementById('enhance'),undo=document.getElementById('undo'),aib=document.getElementById('aibusy'),prevBody=null;",
    "enh.addEventListener('click',function(){",
    "  if(body.value.trim().length<30){err.textContent=L.enhShort;return;}",
    "  err.textContent='';enh.disabled=true;var old=enh.innerHTML;enh.textContent=L.enhancing;aib.hidden=false;aib.style.display='inline-flex';",
    "  var payload={title:document.getElementById('f_title').value.trim(),body:body.value,lang:L.lang};",
    "  function done(){enh.disabled=false;enh.innerHTML=old;aib.hidden=true;aib.style.display='none';}",
    "  fetch('/api/enhance',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload)})",
    "   .then(function(r){return r.json().then(function(j){return {ok:r.ok,j:j};},function(){return {ok:false,j:null};});})",
    "   .then(function(res){done();if(!res.ok||!res.j||!res.j.body){err.textContent=L.enhErr;return;}",
    "     prevBody=body.value;body.value=res.j.body;upd();undo.hidden=false;})",
    "   .catch(function(){done();err.textContent=L.enhErr;});",
    "});",
    "undo.addEventListener('click',function(){if(prevBody!==null){body.value=prevBody;prevBody=null;undo.hidden=true;upd();}});",
  ].join('\n');
}

export function notFoundPage(lang) {
  lang = pickLang(lang);
  return page({ lang, title: '404', main: `<div class="empty">${esc(t(lang).notFound)}</div>`, og: { type: 'website', title: '404 · ' + SITE, desc: t(lang).notFound } });
}
