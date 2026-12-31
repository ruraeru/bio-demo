import { color, onset, positives, progress } from './reaction.js?v=8548f940';
import { addInquiry, invalidFields, overrides } from './store.js?v=8548f940';

const lang = document.documentElement.lang;
const $ = (s) => document.querySelector(s);

const menu = $('.menu');
menu.addEventListener('click', () => {
  const open = $('#nav').classList.toggle('open');
  menu.setAttribute('aria-expanded', open);
});

// 언어를 바꿔도 선택한 제품(?product=)을 유지한다.
$('.lang').search = location.search;

// 관리자가 수정한 제품 정보를 반영한다.
const edits = overrides();
for (const el of document.querySelectorAll('[data-product], [data-detail]')) {
  const edit = edits[el.dataset.product ?? el.dataset.detail];
  if (!edit) continue;
  for (const f of el.querySelectorAll('[data-f]')) f.textContent = edit[f.dataset.f][lang];
  if (edit.visible) continue;
  el.hidden = true;
  if (el.dataset.detail) $('#hidden-note').hidden = false;
}

const time = $('#time');
if (time) {
  const wells = [...document.querySelectorAll('.well')].map((el) => [el, onset(+el.dataset.r, +el.dataset.c)]);
  const draw = () => {
    const m = +time.value, n = positives(m);
    for (const [el, start] of wells) el.setAttribute('fill', color(progress(m, start)));
    $('#minute').textContent = m;
    $('#positive').textContent = n;
    time.setAttribute('aria-valuetext', time.dataset.text.replace('{m}', m).replace('{n}', n));
  };
  time.addEventListener('input', draw);
  draw();
}

const list = $('#list');
if (list) {
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const apply = (cat) => {
    let shown = 0;
    for (const card of list.children) {
      card.hidden = edits[card.dataset.product]?.visible === false || (cat !== '' && card.dataset.cat !== cat);
      if (!card.hidden) shown++;
    }
    $('#empty').hidden = shown > 0;
    for (const b of buttons) b.setAttribute('aria-pressed', b.dataset.filter === cat);
  };
  for (const b of buttons) b.addEventListener('click', () => apply(b.dataset.filter));
  apply('');
}

const form = $('#contact');
if (form) {
  const { err, sample } = JSON.parse(form.dataset.text);
  for (const o of [...form.product.options]) {
    const edit = edits[o.value];
    if (edit) o.textContent = edit.name[lang];
    if (edit?.visible === false) o.remove();
  }
  const wanted = new URLSearchParams(location.search).get('product');
  if ([...form.product.options].some((o) => o.value === wanted)) form.product.value = wanted;

  const mark = (key, message) => {
    const input = form.elements[key];
    $(`#${key}-e`).textContent = message;
    input.setAttribute('aria-invalid', message !== '');
  };
  const keys = ['company', 'name', 'country', 'email', 'message', 'consent'];
  for (const key of keys) form.elements[key].addEventListener('input', () => mark(key, ''));

  $('#sample').addEventListener('click', () => {
    for (const [k, v] of Object.entries(sample)) form.elements[k].value = v;
    form.elements.consent.checked = true;
    for (const key of keys) mark(key, '');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const bad = invalidFields(data);
    for (const key of keys) mark(key, bad.includes(key) ? err[key] ?? err.required : '');
    const first = keys.find((k) => bad.includes(k));
    if (first) return form.elements[first].focus();
    try {
      const { id } = addInquiry(data, lang);
      $('#ref').textContent = id;
      $('#to-admin').hash = id;
      form.hidden = true;
      $('#done').hidden = false;
      $('#done').focus();
    } catch {
      $('#save-e').textContent = err.save;
    }
  });
}
