import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { PRODUCTS, CATEGORIES } from './src/products.js';
import { TYPES } from './src/store.js';
import { T } from './src/text.mjs';
import { art, plate, defs } from './src/art.mjs';
import { MINUTES, color, positives } from './src/reaction.js';

const SITE = 'https://ruraeru.github.io/bio-demo/';
const OUT = 'docs/';
const START = 20; // 첫 화면에 보여 줄 반응 시간(분)
// 배포 직후 브라우저에 남은 예전 CSS·JS가 새 HTML에 섞이지 않도록 주소에 내용 해시를 붙인다.
const ASSETS = Object.fromEntries(['site.css', 'site.js', 'admin.js', 'store.js', 'products.js', 'reaction.js'].map((f) => [f, readFileSync(`src/${f}`, 'utf8')]));
const V = `?v=${createHash('sha256').update(Object.values(ASSETS).join('')).digest('hex').slice(0, 8)}`;
const bySlug = Object.fromEntries(PRODUCTS.map((p) => [p.slug, p]));

const head = (title, desc, up, extra = '') => `<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}"><meta name="robots" content="noindex">
<link rel="icon" href="${up}assets/icon.svg"><link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"><link rel="stylesheet" href="${up}assets/site.css${V}">${extra}`;
const mark = '<svg class="mark" viewBox="0 0 30 18" aria-hidden="true"><circle cx="9" cy="9" r="8" fill="#d6336f"/><circle cx="21" cy="9" r="8" fill="#f2bd1d"/></svg>';

// path는 언어 폴더 아래 경로('' | 'about/' | 'products/x/'). 모든 링크는 상대 경로라 어느 주소에 올려도 동작한다.
function page(lang, path, title, main, current) {
  const t = T[lang], other = lang === 'ko' ? 'en' : 'ko';
  const root = '../'.repeat(path.split('/').length - 1), up = `../${root}`;
  const link = (key) => `<a href="${root}${key}/"${current === key ? ' aria-current="page"' : ''}>${t.nav[key]}</a>`;
  const alt = ['ko', 'en'].map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE}${l}/${path}">`).join('');
  write(`${lang}/${path}index.html`, `<!doctype html><html lang="${lang}"><head>${head(title ? `${title} | ${t.brand}` : `${t.brand} | ${t.heroH}`, t.desc, up, alt)}
<script type="module" src="${up}assets/site.js${V}"></script></head><body>${defs}
<a class="skip" href="#main">${t.skip}</a>
<div class="demo"><div class="wrap"><span>${t.demo}</span><a href="${up}admin/">${t.admin}</a></div></div>
<header class="top"><div class="wrap"><a class="logo" href="${root || './'}">${mark}${t.brand}</a>
<button class="menu" aria-expanded="false" aria-controls="nav">${t.menu}</button>
<nav id="nav">${link('products')}${link('about')}${link('contact')}<a class="lang" lang="${other}" hreflang="${other}" aria-label="${t.otherAria}" href="${up}${other}/${path}">${t.other}</a></nav></div></header>
<main id="main">${main(t, root, up)}</main>
<footer><div class="wrap"><span class="logo">${mark}${t.brand}</span><p>${t.demo}</p></div></footer></body></html>`);
}

function write(file, body) {
  mkdirSync(dirname(OUT + file), { recursive: true });
  writeFileSync(OUT + file, body);
}

const card = (p, lang, root) => `<a class="card" data-product="${p.slug}" data-cat="${p.cat}" href="${root}products/${p.slug}/">${art(p.art)}<span class="card-body"><small>${CATEGORIES[p.cat][lang]}</small><strong data-f="name">${p.name[lang]}</strong><span data-f="summary">${p.summary[lang]}</span></span></a>`;

// 점 하나가 1분이다. 증폭 단계의 점만 분홍에서 노랑으로 변한다.
const dots = (name, time, t) => {
  const n = parseInt(time);
  return Array.from({ length: n }, (_, i) => `<i${name === t.flow[2][0] ? ` style="background:${color(Math.min(1, Math.max(0, (i - 12) / 8)))}"` : ''}></i>`).join('');
};

const row = (p, lang, root) => `<a class="row" data-product="${p.slug}" data-cat="${p.cat}" href="${root}products/${p.slug}/"><span class="thumb">${art(p.art)}</span><span class="row-body"><small>${CATEGORIES[p.cat][lang]}</small><strong data-f="name">${p.name[lang]}</strong><span data-f="summary">${p.summary[lang]}</span></span><span class="facts">${p.specs[lang].slice(0, 3).map(([k, v]) => `<span><small>${k}</small> ${v}</span>`).join('')}</span></a>`;

const cta = (t, root) => `<section class="cta"><div class="wrap"><div><h2>${t.ctaH}</h2><p>${t.ctaP}</p></div><a class="btn" href="${root}contact/">${t.ctaB}</a></div></section>`;

rmSync(OUT, { recursive: true, force: true });

for (const lang of ['ko', 'en']) {
  page(lang, '', '', (t, root) => `<section class="hero"><div class="wrap"><div class="hero-text"><h1>${t.heroH}</h1><p>${t.heroP}</p><div class="actions"><a class="btn" href="products/">${t.seeProducts}</a><a class="btn ghost" href="contact/">${t.ask}</a></div></div>
<div class="timer"><p class="figure"><strong><span id="minute">${START}</span>${t.min}</strong><span>${t.pos} <span id="positive">${positives(START)}</span> / 96${t.wells}</span></p><label for="time">${t.time}</label><input type="range" id="time" min="0" max="${MINUTES}" value="${START}" autocomplete="off" data-text="${t.timeText}"><p class="ends"><span>0${t.min}</span><span>${MINUTES}${t.min}</span></p></div>
<figure><div class="bench">${plate(START, t.plateAlt)}</div><figcaption><span><i class="dot y"></i>${t.pos}</span><span><i class="dot p"></i>${t.neg}</span><span>${t.plateCap}</span></figcaption></figure></div></section>
<section class="block"><div class="wrap"><div class="head"><div><h2>${t.prodH}</h2><p>${t.prodP}</p></div><a class="more" href="products/">${t.all}</a></div><div class="grid lead">${['ir-16', 'respi-4', 'colormix'].map((s) => card(bySlug[s], lang, root)).join('')}</div></div></section>
<section class="block tint"><div class="wrap"><h2>${t.flowH}</h2><ol class="flow">${t.flow.map(([name, time, text, slug]) => `<li><span class="dots" aria-hidden="true">${dots(name, time, t)}</span><h3>${name} <span>${time}</span></h3><p>${text}</p><a data-product="${slug}" href="products/${slug}/"><span data-f="name">${bySlug[slug].name[lang]}</span></a></li>`).join('')}</ol></div></section>${cta(t, root)}`);

  page(lang, 'products/', T[lang].listH, (t, root) => `<section class="block first"><div class="wrap"><h1>${t.listH}</h1><p class="intro">${t.listP}</p>
<div class="filters" role="group" aria-label="${t.filterAria}"><button aria-pressed="true" data-filter="">${t.filterAll}</button>${Object.entries(CATEGORIES).map(([k, c]) => `<button aria-pressed="false" data-filter="${k}">${c[lang]}</button>`).join('')}</div>
<div class="rows" id="list">${PRODUCTS.map((p) => row(p, lang, root)).join('')}</div><p class="empty" id="empty" role="status" hidden>${t.empty}</p></div></section>`, 'products');

  for (const p of PRODUCTS) {
    const related = PRODUCTS.filter((x) => x.slug !== p.slug && x.cat !== p.cat).slice(0, 3);
    page(lang, `products/${p.slug}/`, p.name[lang], (t, root) => `<section class="block first"><div class="wrap"><a class="more" href="../">${t.back}</a>
<p class="notice" id="hidden-note" hidden>${t.hidden}</p>
<div class="detail" data-detail="${p.slug}"><div class="stage">${art(p.art, p.name[lang])}</div><div><small>${CATEGORIES[p.cat][lang]}</small><h1 data-f="name">${p.name[lang]}</h1><p data-f="summary">${p.summary[lang]}</p><p class="code">${t.code} ${p.code}</p><a class="btn" href="${root}contact/?product=${p.slug}">${t.askThis}</a></div></div>
<h2>${t.specH}</h2><dl class="specs">${p.specs[lang].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div></section>
<section class="block tint"><div class="wrap"><h2>${t.related}</h2><div class="grid">${related.map((x) => card(x, lang, root)).join('')}</div></div></section>`, 'products');
  }

  page(lang, 'about/', T[lang].nav.about, (t, root) => `<section class="block first"><div class="wrap"><div class="about"><div><h1>${t.aboutH}</h1>${t.aboutP.map((x) => `<p>${x}</p>`).join('')}</div><div class="stage">${art('reader', t.aboutArt)}</div></div></div></section>
<section class="block tint"><div class="wrap cols"><div><h2>${t.histH}</h2><dl class="specs">${t.hist.map(([y, x]) => `<div><dt>${y}</dt><dd>${x}</dd></div>`).join('')}</dl></div><div><h2>${t.placeH}</h2><dl class="specs">${t.place.map(([y, x]) => `<div><dt>${y}</dt><dd>${x}</dd></div>`).join('')}</dl></div></div></section>${cta(t, root)}`, 'about');

  const field = (t, key, attrs = '', tag = 'input') => `<div class="field"><label for="${key}">${t.f[key]}</label><${tag} id="${key}" name="${key}" required aria-describedby="${key}-e" ${attrs}>${tag === 'textarea' ? '</textarea>' : ''}<p class="err" id="${key}-e"></p></div>`;
  page(lang, 'contact/', T[lang].contactH, (t, root, up) => `<section class="block first"><div class="wrap contact"><div><h1>${t.contactH}</h1><p class="intro">${t.contactP}</p><p class="notice">${t.note}</p></div>
<div><form id="contact" novalidate data-text='${JSON.stringify({ err: t.err, sample: t.sample }).replaceAll("'", '&#39;')}'>
<fieldset class="field"><legend>${t.f.type}</legend><div class="seg">${Object.entries(TYPES).map(([k, v], i) => `<label><input type="radio" name="type" value="${k}"${i ? '' : ' checked'}><span>${v[lang]}</span></label>`).join('')}</div></fieldset>
<div class="field"><label for="product">${t.f.product}</label><select id="product" name="product"><option value="">${t.f.any}</option>${PRODUCTS.map((p) => `<option value="${p.slug}">${p.name[lang]}</option>`).join('')}</select></div>
<div class="two">${field(t, 'company', 'maxlength="100" autocomplete="organization"')}${field(t, 'name', 'maxlength="60" autocomplete="name"')}${field(t, 'country', 'maxlength="60" autocomplete="country-name"')}${field(t, 'email', 'type="email" maxlength="200" autocomplete="email"')}</div>
${field(t, 'message', 'rows="5" maxlength="2000"', 'textarea')}
<div class="field"><label class="check"><input type="checkbox" id="consent" name="consent" required aria-describedby="consent-e"><span>${t.f.consent}</span></label><p class="err" id="consent-e"></p></div>
<p class="err" id="save-e" role="alert"></p><div class="actions"><button class="btn">${t.f.submit}</button><button type="button" class="btn ghost" id="sample">${t.f.sample}</button></div></form>
<div id="done" class="done" tabindex="-1" hidden><h2>${t.doneH}</h2><p>${t.doneP} <strong id="ref"></strong></p><div class="actions"><a class="btn" id="to-admin" href="${up}admin/">${t.doneAdmin}</a><a class="btn ghost" href="./">${t.again}</a></div></div></div></div></section>`, 'contact');
}

write('index.html', `<!doctype html><html lang="ko"><head>${head('온담웰 Ondamwell', T.ko.desc, '')}<script>location.replace(/^ko/i.test(navigator.language)?'ko/':'en/')</script></head><body><main class="wrap block"><p><a href="ko/">한국어</a></p><p><a href="en/">English</a></p></main></body></html>`);

write('admin/index.html', `<!doctype html><html lang="ko"><head>${head('관리자 | 온담웰', '데모 관리자 화면', '../')}<script type="module" src="../assets/admin.js${V}"></script></head><body class="admin">
<header class="top"><div class="wrap"><a class="logo" href="../ko/">${mark}온담웰 관리자</a><nav class="open"><a href="../ko/">국문 사이트</a><a href="../en/">영문 사이트</a></nav></div></header>
<main class="wrap"><p class="notice">데모라서 로그인을 생략했습니다. 모든 변경은 이 브라우저에만 저장됩니다. <button class="text" id="reset">처음 상태로 되돌리기</button></p>
<div class="filters" role="group" aria-label="관리 메뉴"><button aria-pressed="true" data-tab="inquiries">문의</button><button aria-pressed="false" data-tab="products">제품</button></div>
<p class="err" id="admin-e" role="alert"></p>
<section id="inquiries"><h1>문의 <span id="count"></span></h1><div class="inbox"><ul id="rows"></ul><article id="view" aria-live="polite"></article></div></section>
<section id="products" hidden><h1>제품</h1><div id="editors"></div></section></main></body></html>`);

write('.nojekyll', '');
write('assets/icon.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="11" cy="16" r="9" fill="#d6336f"/><circle cx="21" cy="16" r="9" fill="#f2bd1d"/></svg>');
for (const [f, body] of Object.entries(ASSETS)) write(`assets/${f}`, body.replace(/from '(\.\/[\w]+\.js)'/g, `from '$1${V}'`));
