// 병 그림 도구. 실물을 보고 알아낸 윤곽을 색 판(살짝 어긋남)과 먹선으로 그린다. 판은 200×260, 바닥은 y=248, 가운데는 x=100.
export const INK = '#1b1424', GLASS = '#dfe9ea', SILVER = '#c3c6cd', GOLD = '#d2a63c', BLACK = '#2b2533', PAPER = '#fffdf6';
const n = v => +v.toFixed(1);
// 윤곽 만들기: 모두 path 문자열을 돌려준다
export const rect = (x, y, w, h, r = 0) => r ? `M${n(x + r)} ${n(y)}h${n(w - 2 * r)}q${r} 0 ${r} ${r}v${n(h - 2 * r)}q0 ${r} ${-r} ${r}h${n(2 * r - w)}q${-r} 0 ${-r} ${-r}v${n(2 * r - h)}q0 ${-r} ${r} ${-r}z` : `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`;
export const box = (y, w, h, r = 0, cx = 100) => rect(cx - w / 2, y, w, h, r);                       // 가운데 맞춘 네모
export const trap = (y, top, h, bottom, cx = 100) => `M${n(cx - top / 2)} ${n(y)}h${n(top)}L${n(cx + bottom / 2)} ${n(y + h)}h${n(-bottom)}z`; // 위아래 너비가 다른 네모
export const oval = (cx, cy, rx, ry = rx) => `M${n(cx - rx)} ${n(cy)}a${rx} ${ry} 0 1 0 ${n(2 * rx)} 0a${rx} ${ry} 0 1 0 ${n(-2 * rx)} 0z`;
export const poly = (...p) => 'M' + p.map(([x, y]) => `${n(x)} ${n(y)}`).join('L') + 'z';
export const shoulder = (y, w, h, r, b = 8, cx = 100) => { const l = cx - w / 2, R = cx + w / 2, B = y + h; return `M${n(l)} ${n(y + r)}Q${n(l)} ${n(y)} ${n(l + r)} ${n(y)}H${n(R - r)}Q${n(R)} ${n(y)} ${n(R)} ${n(y + r)}V${n(B - b)}q0 ${b} ${-b} ${b}H${n(l + b)}q${-b} 0 ${-b} ${-b}z`; }; // 어깨만 많이 둥근 병
// 판에 올리기
export const shape = (d, f, w = 6) => ({ d, f, w });                // 색 + 먹선
export const fill = (d, f) => ({ d, f });                          // 색만(먹선 없음)
export const line = (d, w = 3.5, c = INK) => ({ d, w, c });          // 선만
export const text = (s, x, y, size, o = {}) => ({ s, x, y, size, ...o }); // o: w(글줄 너비), c(색), f('serif'|'type'|'sans'), b(굵기), a('start'|'end'), r(돌리기), i(기울임)
const FF = { sans: "Helvetica,Arial,sans-serif", serif: "Georgia,'Times New Roman',serif", type: "'Courier New',monospace" };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
export function svg(parts) {
  const P = parts.flat(Infinity).filter(Boolean);
  const color = P.filter(p => p.f && p.d).map(p => `<path d="${p.d}" fill="${p.f}"/>`).join('');
  const ink = P.filter(p => p.w && p.d).map(p => `<path d="${p.d}" stroke-width="${p.w}"${p.c && p.c !== INK ? ` stroke="${p.c}"` : ''}/>`).join('');
  const words = P.filter(p => p.s).map(p => `<text x="${p.x}" y="${p.y}" font-size="${p.size}" font-family="${FF[p.f ?? 'sans']}" fill="${p.c ?? INK}" text-anchor="${p.a ?? 'middle'}"${p.b ? ` font-weight="${p.b}"` : ''}${p.i ? ' font-style="italic"' : ''}${p.w ? ` textLength="${p.w}" lengthAdjust="spacingAndGlyphs"` : ''}${p.r ? ` transform="rotate(${p.r} ${p.x} ${p.y})"` : ''}>${esc(p.s)}</text>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 260" width="200" height="260"><g transform="translate(-5 4)">${color}</g><g fill="none" stroke="${INK}" stroke-linejoin="round" stroke-linecap="round">${ink}</g>${words}</svg>`;
}
