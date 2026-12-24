// 탬버린즈, 메종 마르지엘라 레플리카, 논픽션, 센녹, SW19, 포맨트, 그랑핸드
import { rect, box, trap, oval, poly, shoulder, shape, fill, line, text, INK, GLASS, SILVER, BLACK, PAPER } from './kit.mjs';
export const SHINE = '#8d8798', IVORY = '#f4f1e4', r1 = v => +v.toFixed(1);
// 라벨: 글자가 옆 색에 닿지 않게 색을 덜 어긋나게 놓는다. d는 시작점 다음의 상대 좌표 윤곽
export const tag = (x, y, d, f = PAPER, w = 3.5) => [fill(`M${x + 3.4} ${y - 2.4}${d}`, f), w && line(`M${x} ${y}${d}`, w)];

// 탬버린즈: 안쪽 액체 칸 바닥이 둥글고 앞유리가 아래로 휘어 벌어지는 각병, 위쪽 절반을 덮는 흰 라벨. 뚜껑은 향마다 다르다
export const tam = (y, w, name, o) => {
  const L = 100 - w / 2, R = 100 + w / 2, m = y + 80, i = o.side === BLACK ? 17 : 12, k = i + 8; // i: 옆 유리 두께
  return [shape(trap(y, w - 5, 248 - y, w), o.side), o.foot && fill(poly([L + 1, 214], [R - 1, 214], [R, 248], [L, 248]), o.foot),
    tag(L + i, y + 20, `h${w - 2 * i}v60q0 ${222 - m} ${i - 5} ${242 - m}h${10 - w}q${i - 5}-20 ${i - 5} ${m - 242}z`, o.pane, 0), o.foot && fill(rect(L + 7, 222, w - 11, 20), o.foot),
    tag(L + k, m - 6, `h${w - 2 * k}V206q0 11-11 11h${22 - w + 2 * k}q-11 0-11-11z`, o.juice, 0),
    line(`M${L + i} ${m}Q${L + i} 222 ${L + 5} 242M${R - i} ${m}Q${R - i} 222 ${R - 5} 242`, 2.5), line(`M${L + k} ${m}V208q0 11 11 11H${R - k - 11}q11 0 11-11V${m}`, 3.5), line(`M100 ${m}V206`, 2),
    tag(L + 8, y + 12, `h${w - 16}v68h${16 - w}z`, o.paper), text('TAMBURINS', 100, y + 32, 15, { w: w - 32, b: 700 }), text(name, 100, y + 65, 8, { w: name.length * 5.4, b: 700 }), text('PERFUME', 100, y + 73, 5, { w: 23 })];
};
// 버가샌달: 옆면이 보이는 짙은 풀빛 유리, 주사위 같은 검은 뚜껑, 연초록 액체
export const berga = [
  shape(poly([54, 15], [124, 12], [146, 18], [146, 70], [124, 76], [54, 76]), BLACK), line('M124 18V70', 2.5, SHINE), line('M80 80v5M116 80v5', 4),
  shape(poly([36, 88], [130, 88], [164, 92], [164, 238], [130, 248], [36, 248]), '#5d7262'), fill(poly([133, 90], [164, 94], [164, 238], [133, 246]), '#3f5046'),
  fill('M47 96H120V170Q120 222 126 242H40Q47 222 47 170z', '#d9ead0'), fill('M57 162H110V206q0 12-12 12H69q-12 0-12-12z', '#a9cf97'),
  line('M130 91V245', 4), line('M47 170Q47 222 41 241H126Q120 222 120 170', 2.5), line('M57 170V206q0 12 12 12H98q12 0 12-12V170', 3.5), line('M83 170V206', 2),
  tag(42, 100, 'h82v68h-82z'), text('TAMBURINS', 83, 120, 14, { w: 67, b: 700 }), text('BERGA SANDAL', 83, 153, 7.5, { w: 52, b: 700 }), text('PERFUME', 83, 161, 5, { w: 22 })];

// 메종 마르지엘라 레플리카: 어깨가 비스듬한 원통, 흰 실을 감은 목, 뚜껑 없이 드러난 은색 분무구, 약병 같은 큰 흰 천 라벨, 두꺼운 유리 바닥
export const replica = (name, juice, w) => [
  shape('M87 12h26q-6 9-2 19H89q4-10-2-19z', SILVER, 5), line('M100 20v10', 3), shape(trap(31, 32, 10, 42), SILVER, 4), shape(box(41, 50, 21, 4), IVORY, 5), line('M79 48h42M79 55h42', 1.6, '#a39d8e'),
  shape('M80 63H120L145 75Q152 79 152 87V238q0 10-10 10H58q-10 0-10-10V87Q48 79 55 75z', GLASS), fill('M74 69H126L143 77Q149 80 149 88V222H51V88Q51 80 57 77z', juice), line('M52 85Q100 91 148 85', 2.5), line('M51 224Q100 230 149 224', 3),
  tag(56, 93, 'h88v122h-88z'), line(rect(60, 97, 80, 114), 1),
  text('REPLICA', 100, 112, 13, { w: 47, b: 700 }), line('M66 117.5h68M63 122h74M71 126.5h58', 1.8),
  text('Originally:', 64, 136, 6, { b: 700, a: 'start' }), text(name, 100, 145, 7.5, { w, f: 'type', b: 700 }), text('Provenance and Period:', 64, 154, 6, { b: 700, a: 'start' }), text('Fragrance Description:', 64, 168, 6, { b: 700, a: 'start' }), text('Style Description:', 64, 182, 6, { b: 700, a: 'start' }),
  line('M64 147.5h72M64 161h72M64 175h72M64 189h72', 1, '#8f8a86'), text('Maison Margiela', 100, 201, 9, { w: 60, f: 'serif' }), text('PARIS', 100, 208, 5, { w: 15, f: 'serif' })];

// 논픽션: 바닥이 둥근 두꺼운 원통, 검은 원통 뚜껑, 반원과 네모를 이은 라벨. NONFICTION이 반원을 따라 돈다(상탈 크림은 위, 가이악 플라워는 아래)
export const ring = (cy, r, s) => [...'NONFICTION'].map((c, i) => { const d = (i - 4.5) * 20.5, t = d * Math.PI / 180; return text(c, r1(100 + r * Math.sin(t)), r1(cy - s * r * Math.cos(t)), 11, { f: 'serif', r: Math.round(s * d) }); });
export const non = (label, juice, body) => [
  shape(box(12, 60, 58, 3), BLACK), line('M80 22v38', 3, SHINE), line('M82 74h36', 4),
  shape(shoulder(78, 108, 170, 9, 26), GLASS), fill('M51 92H149V212H51z', juice), line('M50 90h100', 2.5), line('M49 217Q100 225 151 217', 3), tag(...label), body];
export const santal = non([62, 135, 'a38 38 0 0 1 76 0v69q0 5-5 5h-66q-5 0-5-5z'], '#e9ebd3', [
  line('M66 146v-11a34 34 0 0 1 68 0v11', 1.5), ring(135, 22.5, 1), line('M82 202H68V150h64v52h-14', 1.5),
  text('SANTAL', 100, 166, 13, { w: 46, f: 'serif' }), text('CREAM', 100, 179, 13, { w: 43, f: 'serif' }), text('100ml — 3.4fl', 100, 190, 7.5, { w: 50, f: 'serif' }), text('Perfume', 100, 204.5, 9, { w: 31, f: 'serif' })]);
export const gaiac = non([62, 100, 'h76v64a38 38 0 0 1-76 0z'], '#cfd3ae', [
  line('M66 154v10a34 34 0 0 0 68 0v-10', 1.5), ring(164, 30.5, -1), line('M82 147H68V105h64v42h-14', 1.5),
  text('GAIAC', 100, 119, 13, { w: 38, f: 'serif' }), text('FLOWER', 100, 131, 13, { w: 50, f: 'serif' }), text('100ml — 3.4fl', 100, 141, 7.5, { w: 50, f: 'serif' }), text('Perfume', 100, 150, 9, { w: 31, f: 'serif' })]);

// 센녹: 정사각에 가까운 투명 각병, 하얀 공 뚜껑, 앞면을 거의 덮는 흰 라벨에 아주 굵은 향 이름
export const sennok = (juice, words) => [
  shape(oval(100, 51, 39), PAPER), fill('M141 42A38 38 0 0 1 76 76A48 48 0 0 0 141 42z', '#dcdae2'), line('M75 44Q79 30 92 25', 3, '#c9c4cf'), line('M86 92h28', 5),
  shape(rect(23, 97, 154, 151, 3), GLASS), tag(33, 107, 'h134v123q0 7-7 7h-120q-7 0-7-7z', juice, 2.5),
  tag(42, 112, 'h116v120h-116z', PAPER, 0), words.map(([s, w], i) => text(s, 100, 136 + i * 20, 23, { w, b: 900 })), text('SENNOK', 100, 217, 8.5, { w: 34, b: 900 }), text('PERFUME', 100, 224, 5, { w: 20 }), line('M84 229h32', 1)];

// SW19: 투명 각병, 원통 뚜껑, 아치 모양 흰 라벨의 가장자리를 따라 글이 한 바퀴 돌아 안쪽으로 감긴다
export const G = { A: [0, 0, 1, 3, 2, 0, 1.6, 1, .4, 1], T: [0, 3, 2, 3, 1, 3, 1, 0], R: [0, 0, 0, 3, 2, 3, 2, 1.6, 0, 1.4, 2, 0], N: [0, 0, 0, 3, 2, 0, 2, 3], S: [2, 2.7, 1, 3, 0, 2.2, 2, .9, 1, 0, 0, .3], I: [1, 0, 1, 3], O: [0, 0, 0, 3, 2, 3, 2, 0, 0, 0], L: [0, 3, 0, 0, 2, 0], C: [2, 3, 0, 3, 0, 0, 2, 0], E: [2, 3, 0, 3, 0, 1.5, 1.7, 1.5, 0, 1.5, 0, 0, 2, 0], V: [0, 3, 1, 0, 2, 3], M: [0, 0, 0, 3, 1, 1, 2, 3, 2, 0] };
export const arc = (s, r, from, step, cy = 147) => [...s].map((c, i) => { // 좁고 긴 글자를 획으로 그려 호 위에 세운다
  const p = G[c]; if (!p) return ''; let d = '', X, Y;
  for (let k = 0; k < p.length; k += 2) { const t = (from + i * step + (p[k] - 1) * 68 / r) * Math.PI / 180, q = r + p[k + 1] * 2.2, x = r1(100 + q * Math.sin(t)), y = r1(cy - q * Math.cos(t)); d += k ? `l${r1(x - X)} ${r1(y - Y)}` : `M${x} ${y}`; X = x; Y = y; }
  return d; }).join('').replace(/ -/g, '-').replace(/([^\d.])0\./g, '$1.');
export const sw = (hour, cap, juice, c = INK) => [
  shape(box(12, 70, 70, 3), cap), line('M77 22v48', 3, cap === BLACK ? SHINE : '#c9c4cf'), line('M84 86h32', 5),
  shape(rect(38, 91, 124, 157, 3), GLASS), tag(47, 113, 'h106l-3 118q-1 6-7 6h-86q-6 0-7-6z', juice, 0), line('M71 113H46L50 231q1 6 7 6H143q6 0 7-6L154 113H129', 2.5),
  tag(56, 147, 'a44 44 0 0 1 88 0v83h-88z'), line(arc('A TRANSITIONAL SCENT', 33, -54, 7.3) + arc('OVER TIME', 22, -66, 10.6), 1.1, c),
  text('OF THE GREEN FORESTS', 133, 186, 8.6, { w: 74, r: 90, c }), text('OF WIMBLEDON, LONDON', 100, 220, 8.6, { w: 62, r: 180, c }), text('BETWEEN THAT CHANGES', 67, 186, 8.6, { w: 74, r: -90, c }),
  text('SW19', 100, 177, 18, { w: 40, b: 700, c }), text(hour, 100, 191, 13, { w: hour.length * 6.4, b: 700, c }), line('M89 200h22M87 205h26', 1.2, c)];

// 포맨트: 낮고 넓은 검은 원통, 모자처럼 넓은 뚜껑과 잘록한 목, 앞면을 덮는 흰 라벨의 큰 FORMENT
export const forment = [
  shape('M60 53H140q-7 5-7 13V103H67V66q0-8-7-13z', BLACK), shape(box(13, 100, 40, 5), BLACK), line('M61 21v22', 3, SHINE), line('M75 66v28', 3, SHINE), line('M54 52h92', 2, SHINE),
  shape(shoulder(100, 172, 148, 8, 24), BLACK), line('M24 237H176', 2, SHINE), tag(24, 109, 'h152v118h-152z', PAPER, 3),
  text('FORMENT', 100, 145, 32, { w: 134, b: 700 }), text('Cotton Hug', 100, 208, 11, { w: 52 }), text('SIGNATURE PERFUME', 100, 217, 5.5, { w: 55, b: 700 })];

// 그랑핸드 수지 살몬: 가늘고 긴 투명 분무병, 반투명 덮개 속 분무구, 올이 보이는 삼베 천에 타자기 글씨를 찍은 라벨
export const weave = y => `M60 ${y}` + 'l5 5 5-5'.repeat(8);
export const susie = [
  shape(trap(12, 32, 56, 39), '#dbe5f0', 5), fill(rect(94, 24, 13, 42), PAPER), line('M93 66V38h4V26h9v12h3V66', 2.5), shape(box(67, 46, 22, 3), '#dbe5f0', 5), line('M79 75h42M79 81h42', 2),
  shape(shoulder(92, 90, 156, 24, 12), GLASS), fill(shoulder(104, 80, 140, 14, 8), '#f3ecc9'), line('M62 104h76', 2.5), line('M100 95v17', 2.5),
  tag(55, 116, 'h90v118h-90z', '#dcc08c', 0), tag(55, 134, 'h90v82h-90z', '#f3e8cf', 0), line('M55 116h90M55 234h90', 3), line(weave(119) + weave(125) + weave(219) + weave(225), 1.5, '#8f6c38'),
  text('SUSIE SALMON.', 61, 148, 11, { w: 78, b: 900, a: 'start' }), text('GRANHAND.', 61, 211, 7.5, { w: 38, b: 900, a: 'start' }), [['14-2, Jahamun-ro', 78], ['Jongno-gu, Seoul', 78], ['Web : www.granhand', 78]].map(([s, w], i) => text(s, 61, 163 + i * 13, 9, { w, f: 'type', b: 700, a: 'start' }))];

export default {
  // 카모: 검은 유리와 높은 검은 네모 뚜껑
  chamo: [shape(box(12, 84, 64, 2), BLACK), line('M61 67h78', 2.5, SHINE), line('M84 81h32', 5), tam(86, 122, 'CHAMO', { side: BLACK, pane: '#e4e6e2', juice: '#e3e2b8' })],
  'berga-sandal': berga,
  // 보타리: 은색 조약돌 두 개를 포갠 뚜껑, 검은 유리
  botari: [
    shape('M50 80C54 71 70 72 90 73C112 69 146 68 150 77C153 86 128 98 100 98C72 98 47 90 50 80z', SILVER, 5), shape('M56 23C74 14 94 13 114 13C140 13 152 26 151 42C150 60 126 69 98 69C68 69 49 60 49 40Q49 27 56 23z', SILVER, 5),
    fill('M58 23Q82 14 116 14Q104 36 83 37Q66 37 58 23z', '#a4a8b2'), fill('M84 47Q110 41 126 20Q147 26 145 43Q143 54 122 58Q104 50 84 47z', '#eef0f2'), fill('M66 78Q100 82 140 75Q136 86 104 88Q78 88 66 78z', '#eef0f2'),
    line('M55 25Q66 43 87 41Q109 38 119 14', 3.5), line('M60 57Q86 46 110 55Q124 60 138 56', 2.5), line('M64 82Q92 89 112 83Q126 79 137 82', 2.5), line('M86 102h28', 6),
    tam(107, 116, 'BOTTARI', { side: BLACK, pane: '#e4e6e2', juice: '#d3d5cc' })],
  // 썸머테일스: 가는 가로 홈이 촘촘한 상아색 원통 뚜껑, 투명 유리
  'summer-tales': [shape(trap(12, 94, 66, 88), IVORY), line('M58 22h84M58 30h84M58 38h84M59 46h82M59 54h82M59 62h82M60 70h80', 1.8, '#b3ad99'), shape(box(80, 52, 11), SILVER, 4), line('M84 82v7M92 82v7M100 82v7M108 82v7M116 82v7', 2), tam(94, 112, 'SUMMER TAILS', { side: GLASS, pane: '#eef4f3', juice: '#f3efc4' })],
  // 이브닝글로우: 분홍에서 살구, 연두로 물드는 유리와 분홍 네모 뚜껑
  'evening-glow': [shape(box(14, 84, 64, 3), '#e3a0a8'), line('M126 20v52', 2.5), shape(box(79, 40, 9), '#f0c08a', 4), tam(89, 130, 'EVENING GLOW', { side: '#f3a596', pane: '#f8c79a', juice: '#fbe08f', foot: '#bfe04f', paper: '#f9bcb0' })],
  'lazy-sunday-morning': replica('Lazy Sunday Morning', '#f0f3ee', 72), 'by-the-fireplace': replica('By the Fireplace', '#efaa4b', 62), 'jazz-club': replica('Jazz Club', '#cb6b2c', 38),
  'santal-cream': santal, 'gaiac-flower': gaiac,
  'after-bath': sennok('#f1ee9f', [['AFTER', 82], ['BATH', 72]]), 'slow-september': sennok('#dfe6dc', [['SLOW', 64], ['SEPTEM', 92], ['-BER', 52]]),
  '6am': sw('6am', BLACK, '#e9efee'), '3pm': sw('3pm', PAPER, '#eeb066', '#e8702a'), midnight: sw('Midnight', BLACK, '#e9efee'),
  'cotton-hug': forment, 'susie-salmon': susie,
};
