// 웰플레이트 반응 모형. 10배씩 희석할수록 색이 늦게 변하고, 검출 한계를 넘으면 변하지 않는다.
export const MINUTES = 30;
const CUTOFF = [7, 6, 7, 8, 6, 7, 7, 6]; // 행별 양성 웰 수
const LAG = [0, 0.6, 0.2, 0.9, 0.4, 0, 0.7, 0.3];
const TURN = 3.5; // 분홍에서 노랑까지 걸리는 시간(분)
const STOPS = [[214, 51, 111], [238, 134, 72], [242, 189, 29]];

export const onset = (row, col) => (col < CUTOFF[row] ? 7 + 2.5 * col + LAG[row] : Infinity);
export const progress = (minute, start) => Math.min(1, Math.max(0, (minute - start) / TURN));

export function color(p) {
  const i = p < 0.5 ? 0 : 1, k = p * 2 - i;
  return `rgb(${STOPS[i].map((v, n) => Math.round(v + (STOPS[i + 1][n] - v) * k)).join(' ')})`;
}

export function positives(minute) {
  let n = 0;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 12; c++) if (progress(minute, onset(r, c)) === 1) n++;
  return n;
}
