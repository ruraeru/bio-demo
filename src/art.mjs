// 제품 그림과 웰플레이트를 SVG로 그린다. 분홍은 음성, 노랑은 양성. 빛은 항상 왼쪽 위에서 온다.
import { color, onset, progress } from './reaction.js';

const PINK = '#d6336f', YELLOW = '#f2bd1d';
const HUE = { p: PINK, y: YELLOW };

export const defs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="dip" x1=".2" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#3a0d1f" stop-opacity=".5"/><stop offset=".32" stop-color="#3a0d1f" stop-opacity=".1"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".28"/></linearGradient>
<linearGradient id="rim" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#b9adb1"/><stop offset=".5" stop-color="#ece6e8"/><stop offset="1" stop-color="#fff"/></linearGradient>
<linearGradient id="deck" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e9e3e4"/></linearGradient>
<linearGradient id="face" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9d1d3"/><stop offset="1" stop-color="#b9afb2"/></linearGradient>
<linearGradient id="round" x1="0" x2="1"><stop offset="0" stop-color="#3a1a25" stop-opacity=".3"/><stop offset=".16" stop-color="#3a1a25" stop-opacity=".04"/><stop offset=".3" stop-color="#fff" stop-opacity=".5"/><stop offset=".44" stop-color="#fff" stop-opacity="0"/><stop offset=".78" stop-color="#3a1a25" stop-opacity=".05"/><stop offset="1" stop-color="#3a1a25" stop-opacity=".34"/></linearGradient>
<filter id="soft" x="-30%" y="-200%" width="160%" height="500%"><feGaussianBlur stdDeviation="7"/></filter>
</defs></svg>`;

export function plate(minute, label) {
  const S = 62, X = 82, Y = 74;
  let wells = '', text = '';
  for (let r = 0; r < 8; r++) {
    text += `<text x="34" y="${Y + r * S + 4}">${'ABCDEFGH'[r]}</text>`;
    for (let c = 0; c < 12; c++) {
      const x = X + c * S, y = Y + r * S;
      wells += `<circle cx="${x}" cy="${y}" r="27" fill="url(#rim)"/><circle class="well" data-r="${r}" data-c="${c}" cx="${x}" cy="${y}" r="23" fill="${color(progress(minute, onset(r, c)))}"/><circle cx="${x}" cy="${y}" r="23" fill="url(#dip)"/><path d="M${x - 12} ${y + 14}a18.5 18.5 0 0 0 24 0" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.6" stroke-linecap="round"/>`;
    }
  }
  for (let c = 0; c < 12; c++) text += `<text x="${X + c * S}" y="34">${c + 1}</text>`;
  return `<svg class="plate" viewBox="0 0 804 552" role="img" aria-label="${label}"><path d="M20 2H784a18 18 0 0 1 18 18V532a18 18 0 0 1-18 18H38L2 514V20A18 18 0 0 1 20 2Z" fill="url(#deck)" stroke="#cbc0c3"/><path d="M22 7H782a15 15 0 0 1 15 15V530a15 15 0 0 1-15 15H40L7 512V22A15 15 0 0 1 22 7Z" fill="none" stroke="#fff" stroke-width="2"/>${wells}<g class="axis">${text}</g></svg>`;
}

const shadow = (cx, cy, rx, ry = 9) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#3a1a25" opacity=".28" filter="url(#soft)"/>`;

const tube = (x, k) => `<path d="M${x} 40h32v52l-9 58a7 7 0 0 1-14 0l-9-58Z" fill="#fff" fill-opacity=".75"/><path d="M${x + 1} 88h30v4l-9 57a6 6 0 0 1-12 0L${x + 1} 92Z" fill="${HUE[k]}"/><ellipse cx="${x + 16}" cy="88" rx="15" ry="3.5" fill="#fff" opacity=".45"/><path d="M${x} 40h32v52l-9 58a7 7 0 0 1-14 0l-9-58Z" fill="url(#round)" stroke="#a8999e" stroke-width=".8"/>`;

const ribs = (x, y, w, h) => Array.from({ length: Math.floor(w / 6) }, (_, i) => `<path d="M${x + 4 + i * 6} ${y + 5}v${h - 10}" stroke="#fff" stroke-opacity=".16" stroke-width="1.5"/>`).join('');
const cap = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>${ribs(x, y, w, h)}<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="url(#round)"/>`;

const BOTTLE = 'M82 62h56v14c0 14 36 18 36 46v116a14 14 0 0 1-14 14H60a14 14 0 0 1-14-14V122c0-28 36-32 36-46Z';
const bottle = (lid, liquid, code) => `${shadow(112, 252, 70)}<path d="${BOTTLE}" fill="#fbf8f8"/><path d="M47 128h126v110a13 13 0 0 1-13 13H60a13 13 0 0 1-13-13Z" fill="${liquid}"/><ellipse cx="110" cy="128" rx="63" ry="6" fill="#fff" opacity=".4"/><rect x="46" y="148" width="128" height="74" fill="#fff"/><path d="M46 148h128M46 222h128" stroke="#3a1a25" stroke-opacity=".12"/><path d="${BOTTLE}" fill="url(#round)" stroke="#a8999e" stroke-width=".8"/><circle cx="66" cy="168" r="5" fill="${PINK}"/><circle cx="78" cy="168" r="5" fill="${YELLOW}"/><text x="61" y="206" font-size="24" font-weight="500" fill="#221a1d">${code}</text>${cap(76, 14, 68, 50, lid)}`;

const readerWells = Array.from({ length: 16 }, (_, i) => {
  const row = Math.floor(i / 8), gap = row ? 33 : 31, x = 240 + (i % 8 - 3.5) * gap, y = row ? 110 : 82;
  return `<ellipse cx="${x}" cy="${y}" rx="${row ? 12 : 11.2}" ry="${row ? 9.6 : 8.8}" fill="${HUE['yppypyyppppypppp'[i]]}"/><ellipse cx="${x}" cy="${y}" rx="${row ? 12 : 11.2}" ry="${row ? 9.6 : 8.8}" fill="url(#dip)"/>`;
}).join('');

// [viewBox, 그림]. viewBox는 물체에 딱 맞춘 범위다.
const ART = {
  strip: ['0 10 320 170', () => `${shadow(162, 160, 130, 7)}${[...'yppypypp'].map((k, i) => tube(16 + i * 36.6, k)).join('')}<rect x="8" y="32" width="305" height="11" rx="4" fill="url(#deck)" stroke="#a8999e" stroke-width=".8"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${15 + i * 36.6}" y="22" width="34" height="11" rx="4" fill="url(#deck)" stroke="#a8999e" stroke-width=".8"/>`).join('')}`],
  kit: ['0 6 320 220', () => `${shadow(162, 210, 136)}<path d="M52 20h216l34 70H18Z" fill="#fff" stroke="#a8999e" stroke-width=".8"/><path d="M62 27h196l25 57H37Z" fill="#cfc5c8"/>${Array.from({ length: 24 }, (_, i) => { const row = Math.floor(i / 8), gap = 23 + row * 1.8; return `<ellipse cx="${160 + (i % 8 - 3.5) * gap}" cy="${38 + row * 17}" rx="${8 + row * 0.6}" ry="${5.6 + row * 0.6}" fill="${HUE['pppppppppypppppppppppypp'[i]]}"/><ellipse cx="${160 + (i % 8 - 3.5) * gap}" cy="${38 + row * 17}" rx="${8 + row * 0.6}" ry="${5.6 + row * 0.6}" fill="url(#dip)"/>`; }).join('')}<path d="M18 90h284v110a8 8 0 0 1-8 8H26a8 8 0 0 1-8-8Z" fill="url(#deck)" stroke="#a8999e" stroke-width=".8"/><path d="M18 90h284v5H18Z" fill="#3a1a25" opacity=".08"/><circle cx="50" cy="132" r="8" fill="${PINK}"/><circle cx="69" cy="132" r="8" fill="${YELLOW}"/><text x="42" y="182" font-size="28" font-weight="500" fill="#221a1d">OD-E3</text>`],
  bottle: ['20 6 184 258', () => bottle('#7c1a40', PINK, 'OD-CM')],
  bottle2: ['20 6 184 258', () => bottle('#4a3f43', '#dfe3e6', 'OD-QL')],
  reader: ['20 28 440 268', () => `${shadow(240, 278, 196, 10)}<path d="M108 44h264a18 18 0 0 1 17 13l48 163H43L91 57a18 18 0 0 1 17-13Z" fill="url(#deck)"/><path d="M108 45h264a17 17 0 0 1 16 12" fill="none" stroke="#fff" stroke-width="2"/><path d="M43 220h394v40a16 16 0 0 1-16 16H59a16 16 0 0 1-16-16Z" fill="url(#face)"/><path d="M43 220h394" stroke="#fff" stroke-width="2.5"/><path d="M116 62h248l12 66H104Z" fill="#2c2125" stroke="#1b1316" stroke-linejoin="round" stroke-width="5"/>${readerWells}<path d="M96 145h190l5 61H81Z" fill="#1b1316" stroke="#1b1316" stroke-linejoin="round" stroke-width="7"/><text x="100" y="172" fill="#fff" font-size="22" font-weight="500">65.0°C</text><text x="98" y="196" fill="#bdb0b4" font-size="14">18:24 / 30:00</text><path d="M202 198h78" stroke="#fff" stroke-opacity=".25"/><path d="M202 194h78" stroke="${PINK}" stroke-width="2"/><path d="M202 194c30 0 26-42 74-43" fill="none" stroke="${YELLOW}" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="358" cy="176" rx="24" ry="20" fill="#b9afb2"/><ellipse cx="357" cy="173" rx="23" ry="19" fill="url(#deck)"/><path d="M357 164v8" stroke="#221a1d" stroke-width="2.5" stroke-linecap="round"/><path d="M349 168a10 9 0 1 0 16 0" fill="none" stroke="#221a1d" stroke-width="2.5" stroke-linecap="round"/><path d="M66 248h88" stroke="#3a1a25" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/><circle cx="396" cy="248" r="5" fill="${PINK}"/><circle cx="409" cy="248" r="5" fill="${YELLOW}"/>`],
  tube: ['10 8 180 262', () => `${shadow(80, 256, 34, 7)}${shadow(150, 256, 16, 5)}<path d="M54 62h50v166a25 25 0 0 1-50 0Z" fill="#fff"/><path d="M55 148h48v80a24 24 0 0 1-48 0Z" fill="${PINK}"/><ellipse cx="79" cy="148" rx="24" ry="5" fill="#fff" opacity=".45"/><path d="M54 62h50v166a25 25 0 0 1-50 0Z" fill="url(#round)" stroke="#a8999e" stroke-width=".8"/>${cap(48, 16, 62, 48, '#7c1a40')}<path d="M150 252V76" stroke="#cfc5c8" stroke-width="5" stroke-linecap="round"/><rect x="142" y="24" width="16" height="58" rx="8" fill="#fff"/><rect x="142" y="24" width="16" height="58" rx="8" fill="url(#round)" stroke="#a8999e" stroke-width=".8"/>`],
};

// 모든 그림을 3:2 화면에 놓는다. 숫자는 화면을 채우는 비율로, 큰 장비와 작은 소모품의 크기 차이를 보여 준다.
const FILL = { reader: 0.86, kit: 0.68, strip: 0.62, bottle: 0.7, bottle2: 0.7, tube: 0.74 };

function frame(key) {
  const [x, y, w, h] = ART[key][0].split(' ').map(Number);
  const W = Math.max(w, h * 1.5) / FILL[key], H = W / 1.5;
  return [x + w / 2 - W / 2, y + h / 2 - H / 2, W, H].map((n) => +n.toFixed(1)).join(' ');
}

export const art = (key, label = '') =>
  `<svg class="art" viewBox="${frame(key)}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${ART[key][1]()}</svg>`;
