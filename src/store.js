// shortcut: 데이터가 이 브라우저에만 저장된다. 실서비스에서는 이 파일을 서버 API 호출로 교체한다.
const INQUIRIES = 'ondamwell.inquiries';
const OVERRIDES = 'ondamwell.products';

export const STATUSES = { new: '신규', progress: '확인 중', done: '답변 완료' };
export const TYPES = {
  quote: { ko: '견적 요청', en: 'Request a quote' },
  distribution: { ko: '유통·대리점', en: 'Distribution' },
  technical: { ko: '기술 문의', en: 'Technical question' },
};

const SAMPLES = [
  { id: 'Q-1003', at: '2026-12-29T05:12:00Z', lang: 'en', status: 'new', type: 'distribution', product: 'respi-4', company: 'Example Medical Supply', name: 'A. Tan', country: 'Singapore', email: 'tan@example.com', message: 'We supply clinics in Singapore and Malaysia. Please send distributor terms and the minimum order for the respiratory kit.' },
  { id: 'Q-1002', at: '2026-12-28T01:40:00Z', lang: 'ko', status: 'progress', type: 'quote', product: 'ir-16', company: '예시대학교 미생물학과', name: '김예시', country: '대한민국', email: 'lab@example.com', message: 'IR-16 2대와 비색 마스터믹스 12.5 mL 견적을 부탁드립니다. 1월 중 납품이 가능한지도 알려 주세요.' },
  { id: 'Q-1001', at: '2026-12-24T07:25:00Z', lang: 'ko', status: 'done', type: 'technical', product: 'entero-3', company: '예시푸드', name: '이보기', country: '대한민국', email: 'qa@example.com', message: '증균 배양 시간이 8시간인 경우에도 사용할 수 있는지 문의드립니다.' },
];

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

export const inquiries = () => read(INQUIRIES, SAMPLES);
export const overrides = () => read(OVERRIDES, {});

/** 잘못된 필드 이름 목록을 돌려준다. 빈 배열이면 통과. */
export function invalidFields(form) {
  const bad = ['company', 'name', 'country', 'message'].filter((k) => !form[k]?.trim());
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email?.trim() ?? '')) bad.push('email');
  if (!Object.hasOwn(TYPES, form.type ?? '')) bad.push('type');
  if (!form.consent) bad.push('consent');
  return bad;
}

export function addInquiry(form, lang) {
  const list = inquiries();
  const next = Math.max(1000, ...list.map((q) => Number(q.id.slice(2)))) + 1;
  const { type, product, company, name, country, email, message } = form;
  const item = { id: `Q-${next}`, at: new Date().toISOString(), lang, status: 'new', type, product, company, name, country, email, message };
  write(INQUIRIES, [item, ...list]);
  return item;
}

export function setStatus(id, status) {
  write(INQUIRIES, inquiries().map((q) => (q.id === id ? { ...q, status } : q)));
}

export function saveProduct(slug, value) {
  write(OVERRIDES, { ...overrides(), [slug]: value });
}

export function reset() {
  localStorage.removeItem(INQUIRIES);
  localStorage.removeItem(OVERRIDES);
}
