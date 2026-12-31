import { PRODUCTS } from './products.js?v=8548f940';
import { STATUSES, TYPES, inquiries, overrides, reset, saveProduct, setStatus } from './store.js?v=8548f940';

const $ = (s) => document.querySelector(s);
// 문의 내용은 외부 입력이므로 항상 textContent로만 넣는다.
const el = (tag, props = {}, ...kids) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids);
  return node;
};
const attempt = (fn) => {
  try {
    fn();
    $('#admin-e').textContent = '';
    return true;
  } catch {
    $('#admin-e').textContent = '저장하지 못했습니다. 브라우저의 저장 공간 설정을 확인해 주세요';
    return false;
  }
};
const when = (iso) => new Date(iso).toLocaleString('ko-KR', { month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });
const productName = (slug) => overrides()[slug]?.name.ko ?? PRODUCTS.find((p) => p.slug === slug)?.name.ko ?? '선택 안 함';

let selected = location.hash.slice(1);

function drawInquiries() {
  const list = inquiries();
  const q = list.find((x) => x.id === selected) ?? list[0];
  selected = q.id;
  $('#count').textContent = `신규 ${list.filter((x) => x.status === 'new').length}건 / 전체 ${list.length}건`;
  $('#rows').replaceChildren(...list.map((x) => {
    const b = el('button', { onclick: () => { selected = x.id; drawInquiries(); $('#rows [aria-current]').focus(); } },
      el('strong', { textContent: x.company }),
      el('span', { className: `status ${x.status}`, textContent: STATUSES[x.status] }),
      el('span', { textContent: productName(x.product) }),
      el('time', { textContent: when(x.at) }));
    if (x.id === q.id) b.setAttribute('aria-current', 'true');
    return el('li', {}, b);
  }));

  const select = el('select', { id: 'status', onchange: () => { attempt(() => setStatus(q.id, select.value)); drawInquiries(); $('#status').focus(); } },
    ...Object.entries(STATUSES).map(([value, textContent]) => el('option', { value, textContent, selected: value === q.status })));
  const facts = [['접수 번호', q.id], ['유형', TYPES[q.type].ko], ['제품', productName(q.product)], ['담당자', q.name], ['국가', q.country], ['이메일', q.email], ['접수 언어', q.lang === 'ko' ? '국문' : '영문'], ['접수 시각', when(q.at)]];
  $('#view').replaceChildren(
    el('div', { className: 'view-head' }, el('h2', { textContent: q.company }), el('label', {}, '처리 상태', select)),
    el('p', { className: 'message', textContent: q.message }),
    el('dl', { className: 'specs' }, ...facts.map(([k, v]) => el('div', {}, el('dt', { textContent: k }), el('dd', { textContent: v })))));
}

function drawProducts() {
  const edits = overrides();
  $('#editors').replaceChildren(...PRODUCTS.map((p) => {
    const now = edits[p.slug] ?? { name: p.name, summary: p.summary, visible: true };
    const input = (tag, name, label, value) => el('label', { className: 'field' }, label, el(tag, { name, value, required: true, maxLength: tag === 'input' ? 80 : 300 }));
    const saved = el('span', { className: 'saved', role: 'status' });
    const form = el('form', {
      oninput: () => { saved.textContent = ''; },
      onsubmit: (e) => {
        e.preventDefault();
        const f = form.elements;
        const value = { name: { ko: f.nameKo.value, en: f.nameEn.value }, summary: { ko: f.sumKo.value, en: f.sumEn.value }, visible: f.visible.checked };
        if (attempt(() => saveProduct(p.slug, value))) {
          title.textContent = value.name.ko;
          saved.textContent = '저장했습니다';
          drawInquiries();
        }
      },
    },
    el('div', { className: 'two' },
      input('input', 'nameKo', '제품명 (국문)', now.name.ko), input('input', 'nameEn', '제품명 (영문)', now.name.en),
      input('textarea', 'sumKo', '소개 (국문)', now.summary.ko), input('textarea', 'sumEn', '소개 (영문)', now.summary.en)),
    el('label', { className: 'check' }, el('input', { type: 'checkbox', name: 'visible', checked: now.visible }), el('span', { textContent: '사이트에 공개' })),
    el('div', { className: 'actions' }, el('button', { className: 'btn', textContent: '저장' }), el('a', { className: 'btn ghost', href: `../ko/products/${p.slug}/`, textContent: '페이지 보기' }), saved));
    const title = el('strong', { textContent: now.name.ko });
    return el('details', {}, el('summary', {}, title, el('span', { textContent: p.code })), form);
  }));
}

for (const b of document.querySelectorAll('[data-tab]')) {
  b.addEventListener('click', () => {
    for (const x of document.querySelectorAll('[data-tab]')) {
      x.setAttribute('aria-pressed', x === b);
      $(`#${x.dataset.tab}`).hidden = x !== b;
    }
  });
}
$('#reset').addEventListener('click', () => {
  if (!confirm('접수한 문의와 제품 수정 내용을 모두 지우고 처음 상태로 되돌릴까요?')) return;
  attempt(reset);
  drawInquiries();
  drawProducts();
});

drawInquiries();
drawProducts();
