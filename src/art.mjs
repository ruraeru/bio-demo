// 제품 그림과 웰플레이트를 SVG로 그린다. 분홍은 음성, 노랑은 양성.
export const PINK = '#d6336f';
export const YELLOW = '#f2bd1d';

export const defs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<radialGradient id="wp" cx=".42" cy=".36" r=".7"><stop offset="0" stop-color="#ee6d9b"/><stop offset=".6" stop-color="${PINK}"/><stop offset="1" stop-color="#a51d50"/></radialGradient>
<radialGradient id="wy" cx=".42" cy=".36" r=".7"><stop offset="0" stop-color="#ffe07a"/><stop offset=".6" stop-color="${YELLOW}"/><stop offset="1" stop-color="#c98c08"/></radialGradient>
<radialGradient id="wo" cx=".42" cy=".36" r=".7"><stop offset="0" stop-color="#ffb487"/><stop offset=".6" stop-color="#ee7f4b"/><stop offset="1" stop-color="#bd4f24"/></radialGradient>
<linearGradient id="plastic" x1="0" x2="1"><stop offset="0" stop-color="#d9dadf"/><stop offset=".25" stop-color="#fafafb"/><stop offset=".7" stop-color="#eeeef1"/><stop offset="1" stop-color="#c6c7ce"/></linearGradient>
<linearGradient id="shell" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdfdfe"/><stop offset="1" stop-color="#dcdde2"/></linearGradient>
</defs></svg>`;

const FILL = { p: 'url(#wp)', y: 'url(#wy)', o: 'url(#wo)' };

// 왼쪽(고농도)에서 오른쪽으로 희석될수록 음성이 늘어난다. 행마다 전환 지점이 조금씩 다르다.
const CUTOFF = [7, 6, 7, 8, 6, 7, 7, 6];

export function plate(label) {
  const S = 60, X = 74, Y = 70;
  let out = '';
  for (let r = 0; r < 8; r++) {
    out += `<text x="38" y="${Y + r * S + 5}" class="pl">${'ABCDEFGH'[r]}</text>`;
    for (let c = 0; c < 12; c++) {
      const k = c < CUTOFF[r] ? 'y' : c === CUTOFF[r] && r % 3 === 1 ? 'o' : 'p';
      const x = X + c * S, y = Y + r * S;
      out += `<circle cx="${x}" cy="${y}" r="26" fill="#c9cad1"/><circle cx="${x}" cy="${y + 1.5}" r="25" fill="#fff"/><circle cx="${x}" cy="${y}" r="21.5" fill="${FILL[k]}"/><ellipse cx="${x - 7}" cy="${y - 9}" rx="6" ry="3.5" fill="#fff" opacity=".55" transform="rotate(-35 ${x - 7} ${y - 9})"/>`;
    }
  }
  for (let c = 0; c < 12; c++) out += `<text x="${X + c * S}" y="32" class="pl">${c + 1}</text>`;
  return `<svg class="plate" viewBox="0 0 780 540" role="img" aria-label="${label}"><path d="M22 4H758a18 18 0 0 1 18 18V518a18 18 0 0 1-18 18H40L4 500V22A18 18 0 0 1 22 4Z" fill="url(#shell)" stroke="#c3c4cb"/><path d="M26 11H754a15 15 0 0 1 15 15V514a15 15 0 0 1-15 15H43L11 497V26a15 15 0 0 1 15-15Z" fill="none" stroke="#fff" stroke-width="2"/>${out}</svg>`;
}

const tube = (x, y, k) => `<path d="M${x} ${y}h28v44l-8 42a6 6 0 0 1-12 0l-8-42Z" fill="#fff" fill-opacity=".8" stroke="#b9bac2"/><path d="M${x + 1.5} ${y + 34}h25v10l-7.6 41a5 5 0 0 1-9.8 0l-7.6-41Z" fill="${FILL[k]}"/><path d="M${x + 6} ${y + 6}v40" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`;
const shadow = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="7" fill="#1c1b20" opacity=".1"/>`;

const bottle = (cap, liquid, code) => `${shadow(200, 262, 74)}<rect x="164" y="42" width="72" height="42" rx="6" fill="${cap}"/><path d="M174 46v34M186 46v34M198 46v34M210 46v34M222 46v34" stroke="#fff" stroke-opacity=".25" stroke-width="3"/><path d="M172 84h56v12c0 10 34 14 34 38v112a14 14 0 0 1-14 14h-96a14 14 0 0 1-14-14V134c0-24 34-28 34-38Z" fill="url(#plastic)" stroke="#b9bac2"/><path d="M141 160h118v84a12 12 0 0 1-12 12h-94a12 12 0 0 1-12-12Z" fill="${liquid}" opacity=".85"/><rect x="138" y="154" width="124" height="70" fill="#fff"/><circle cx="156" cy="173" r="6" fill="${PINK}"/><circle cx="170" cy="173" r="6" fill="${YELLOW}"/><text x="150" y="208" class="al">${code}</text>`;

const ART = {
  strip: () => `${shadow(200, 218, 150)}<rect x="52" y="104" width="296" height="14" rx="5" fill="url(#shell)" stroke="#b9bac2"/>${['y', 'p', 'p', 'y', 'p', 'p', 'y', 'p'].map((k, i) => tube(62 + i * 35.5, 118, k)).join('')}${Array.from({ length: 8 }, (_, i) => `<rect x="${60 + i * 35.5}" y="92" width="32" height="13" rx="4" fill="#fff" stroke="#b9bac2"/>`).join('')}`,
  kit: () => `${shadow(200, 254, 142)}<path d="M66 118h268v122a10 10 0 0 1-10 10H76a10 10 0 0 1-10-10Z" fill="url(#shell)" stroke="#b9bac2"/><path d="M66 118 92 58h216l26 60Z" fill="#ececf0" stroke="#b9bac2"/><path d="M84 112 102 68h196l18 44Z" fill="#cfd0d7"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${126 + (i % 6) * 30}" cy="${80 + Math.floor(i / 6) * 20}" r="8" fill="${FILL[i % 5 === 0 ? 'y' : 'p']}" stroke="#fff" stroke-width="2"/>`).join('')}<rect x="66" y="146" width="268" height="74" fill="#fff"/><circle cx="94" cy="183" r="11" fill="${PINK}"/><circle cx="119" cy="183" r="11" fill="${YELLOW}"/><text x="146" y="190" class="al">OD-E3</text>`,
  bottle: () => bottle('#8f1c48', PINK, 'OD-CM'),
  bottle2: () => bottle('#4b4c55', '#cdd3dc', 'OD-QL'),
  reader: () => `${shadow(200, 252, 150)}<path d="M84 74h232a16 16 0 0 1 16 14l14 138a18 18 0 0 1-18 20H72a18 18 0 0 1-18-20L68 88a16 16 0 0 1 16-14Z" fill="url(#shell)" stroke="#b9bac2"/><rect x="92" y="92" width="216" height="52" rx="8" fill="#3a3b43"/>${Array.from({ length: 16 }, (_, i) => `<circle cx="${109 + (i % 8) * 26}" cy="${107 + Math.floor(i / 8) * 22}" r="8" fill="${FILL['ypypppyyyppppypp'[i]]}"/>`).join('')}<rect x="84" y="158" width="150" height="72" rx="8" fill="#1f2026"/><text x="98" y="184" fill="#fff" font-size="17" font-weight="500">65.0°C</text><text x="98" y="210" fill="#b7b8c1" font-size="13">18:24 / 30:00</text><path d="M182 190c18 0 14-18 40-20" fill="none" stroke="${YELLOW}" stroke-width="3" stroke-linecap="round"/><circle cx="282" cy="194" r="18" fill="#fff" stroke="#b9bac2"/><circle cx="282" cy="194" r="6" fill="${PINK}"/>`,
  tube: () => `${shadow(188, 262, 40)}${shadow(262, 262, 16)}<rect x="160" y="34" width="56" height="42" rx="6" fill="#8f1c48"/><path d="M168 38v34M178 38v34M188 38v34M198 38v34M208 38v34" stroke="#fff" stroke-opacity=".25" stroke-width="3"/><path d="M165 76h46v160a23 23 0 0 1-46 0Z" fill="url(#plastic)" stroke="#b9bac2"/><path d="M167 172h42v64a21 21 0 0 1-42 0Z" fill="url(#wp)" opacity=".85"/><path d="M175 84v132" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/><path d="M262 256V78" stroke="#c6c7ce" stroke-width="5" stroke-linecap="round"/><rect x="255" y="40" width="14" height="46" rx="7" fill="#fff" stroke="#b9bac2"/>`,
};

export const art = (key, label = '') =>
  `<svg class="art" viewBox="0 12 400 290" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${ART[key]()}</svg>`;
