import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

const mem = new Map();
globalThis.localStorage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v), removeItem: (k) => mem.delete(k) };
const { addInquiry, inquiries, invalidFields, overrides, reset, saveProduct, setStatus } = await import('../src/store.js');
const { PRODUCTS } = await import('../src/products.js');

const good = { type: 'quote', product: 'ir-16', company: 'A', name: 'B', country: 'C', email: 'a@b.co', message: 'hi', consent: 'on' };

test('문의 검증', () => {
  assert.deepEqual(invalidFields(good), []);
  assert.deepEqual(invalidFields({ ...good, email: 'a@b', name: '  ', consent: undefined }), ['name', 'email', 'consent']);
  assert.deepEqual(invalidFields({ ...good, type: 'toString' }), ['type']);
});

test('문의 접수, 상태 변경, 초기화', () => {
  const before = inquiries().length;
  const { id } = addInquiry(good, 'en');
  assert.notEqual(addInquiry(good, 'ko').id, id);
  setStatus(id, 'done');
  assert.equal(inquiries().length, before + 2);
  assert.equal(inquiries().find((q) => q.id === id).status, 'done');
  saveProduct('ir-16', { visible: false });
  assert.equal(overrides()['ir-16'].visible, false);
  reset();
  assert.equal(inquiries().length, before);
  assert.deepEqual(overrides(), {});
});

test('제품의 국문·영문 사양 개수가 같다', () => {
  for (const p of PRODUCTS) assert.equal(p.specs.ko.length, p.specs.en.length, p.slug);
});

test('모든 페이지의 내부 링크가 실제 파일을 가리킨다', () => {
  const pages = readdirSync('docs', { recursive: true }).filter((f) => f.endsWith('.html'));
  assert.equal(pages.length, 22);
  for (const f of pages) {
    const html = readFileSync(join('docs', f), 'utf8');
    assert.ok(!html.includes('undefined'), f);
    for (const [, url] of html.matchAll(/(?:href|src)="(?!https?:|#)([^"?#]*)/g)) {
      const target = join('docs', dirname(f), url);
      assert.ok(existsSync(url.endsWith('/') ? join(target, 'index.html') : target), `${f}: ${url}`);
    }
  }
});

test('반응 모형: 시작은 모두 음성, 끝나면 변하는 중인 웰이 없다', async () => {
  const { MINUTES, color, onset, positives, progress } = await import('../src/reaction.js');
  assert.equal(positives(0), 0);
  assert.equal(positives(MINUTES), 54);
  for (let r = 0; r < 8; r++) for (let c = 0; c < 12; c++) assert.ok([0, 1].includes(progress(MINUTES, onset(r, c))));
  assert.equal(color(0), 'rgb(214 51 111)');
  assert.equal(color(1), 'rgb(242 189 29)');
});

test('CSS·JS 주소에 모두 같은 버전이 붙는다', () => {
  const files = readdirSync('docs', { recursive: true }).filter((f) => /\.(html|js)$/.test(f));
  const refs = files.flatMap((f) => [...readFileSync(join('docs', f), 'utf8').matchAll(/(?:assets\/\w+\.(?:css|js)|from '\.\/\w+\.js)([^"']*)/g)].map((m) => m[1]));
  assert.ok(refs.length > 40);
  assert.equal(new Set(refs).size, 1);
  assert.match(refs[0], /^\?v=[0-9a-f]{8}$/);
});
