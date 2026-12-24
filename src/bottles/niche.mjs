// 딥티크, 바이레도, 톰 포드, 클린, 이솝, 프레데릭 말, 킬리안
import { rect, box, poly, shape, fill, line, text, INK, GLASS, SILVER, BLACK, PAPER } from './kit.mjs';
export const HI = '#8d8798', n = v => +v.toFixed(1);
// 네모와 타원 사이의 둥근 꼴(딥티크 라벨·통). k가 클수록 네모에 가깝다. r은 기울기(도)
export const turn = (cx, cy, r) => { const a = r * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return (u, v) => [n(cx + u * c - v * s), n(cy + u * s + v * c)]; };
export const pebble = (cx, cy, rx, ry, k = 0.7, r = 0) => {
  const at = turn(cx, cy, r), p = (u, v) => at(u * rx, v * ry).join(' ');
  return `M${p(0, -1)}C${p(k, -1)} ${p(1, -k)} ${p(1, 0)}C${p(1, k)} ${p(k, 1)} ${p(0, 1)}C${p(-k, 1)} ${p(-1, k)} ${p(-1, 0)}C${p(-1, -k)} ${p(-k, -1)} ${p(0, -1)}z`;
};
// 작은 부품은 색이 어긋나면 지저분해서 색 판을 먹선에 맞춘다(그림 도구의 -5, +4를 미리 되돌린다)
export const snug = (x, y, w, h, r, f, ink = 4) => [fill(rect(x + 5, y - 4, w, h, r), f), line(rect(x, y, w, h, r), ink)];
// 글자를 한 자씩 둥글게 놓기
export const around = (s, cx, cy, r, from, step, size, o) => [...s].map((ch, i) => { const d = from + step * i, a = d * Math.PI / 180; return text(ch, n(cx + r * Math.sin(a)), n(cy - r * Math.cos(a)), size, { r: d, ...o }); });

// 딥티크: 납작한 타원 유리병, 검은 원통 뚜껑과 넓은 받침, 글자가 빙 도는 타원 라벨. 오 드 퍼퓸은 검은 라벨, 오 드 뚜왈렛은 흰 라벨
export const dip = (juice, dark, mid, art, level) => {
  const bg = dark ? BLACK : PAPER, c = dark ? PAPER : INK, f = 'serif';
  return [
    shape('M66 91H134C157 95 168 122 168 160C168 204 158 230 140 248H60C42 230 32 204 32 160C32 122 43 95 66 91z', GLASS),
    fill(level ? `M43 ${level}H157C157 214 146 234 100 234C54 234 43 214 43 ${level}z` : pebble(100, 166, 57, 67, 0.68), juice),
    line('M68 100C50 106 43 130 43 164C43 214 54 234 100 234C146 234 157 214 157 164C157 130 150 106 132 100', 3),
    level && line(`M44 ${level}H58M142 ${level}H156`, 3), !level && line('M100 94v17', 3),
    shape(box(12, 48, 62, 3), BLACK), line('M85 20v44', 3.5, HI), snug(82, 74, 36, 7, 0, BLACK, 5), snug(66, 81, 68, 11, 2, BLACK, 5), line('M74 86.5h30', 2.5, HI),
    fill(pebble(103, 163, 42, 55), bg), line(pebble(100, 166, 42, 55), 4), dark && line(pebble(100, 166, 38.5, 51.5), 1.5, c), fill(pebble(102, 164, 26, 40), mid), line(pebble(100, 166, 26, 40), 2.5, c),
    text('diptyque', 100, 123, 7.5, { w: 29, f, c }), text('paris 5e', 100, 213.8, 6.5, { w: 24, f, c }), text('saint germain', 70, 166, 7, { w: 46, f, c, r: -90 }), text('34 boulevard', 130, 166, 7, { w: 44, f, c, r: 90 }), art];
};
export const W = { b: 700, f: 'serif', c: PAPER };
// 딥티크 오르페옹 고체 향수: 비스듬히 연 검은 조약돌 통. 뚜껑 가운데 파란 산과 햇살, 아래 칸에 크림색 고체(뚜껑에 가려지는 선은 빼고 그림)
export const lid = turn(113, 147, 42), art = turn(118, 143, 42), P = (at, p) => 'M' + p.map(q => at(...q).join(' ')).join('L');
export const ridge = [[-46, 2], [-37, -6], [-20, -8], [-10, -13], [-1, -13], [-1, -6], [8, -5], [9, 2], [19, 4], [24, 12], [36, 20]], rays = r => r.map(([a, b, c, d]) => P(lid, [[a, b], [c, d]])).join('');
export const orpheon = [
  fill('M14 194a78 32 0 0 1 156 0v20a78 32 0 0 1-156 0z', BLACK), fill('M33 189a62 24 0 0 1 124 0a62 24 0 0 1-124 0z', '#f8efc9'),
  line('M170 200V214A78 32 0 0 1 14 214V194A78 32 0 0 1 55.4 165.7'), line('M165.6 204.6A78 32 0 0 1 14 194', 3, HI), line('M117.3 214.6A62 24 0 0 1 60.4 171.9', 3),
  shape(pebble(113, 147, 78, 55, 0.68, 42), BLACK), line(pebble(113, 147, 70, 47.5, 0.68, 42), 2.5, HI),
  fill(P(art, [...ridge, [21, 26], [0, 28], [-21, 26], [-36, 21], [-45, 12]]) + 'z', '#2f86dc'), line(P(lid, ridge), 2.5, '#c3e8ef'), line(pebble(113, 147, 51, 32, 0.68, 42), 2.5, HI),
  line(rays([[-10, -19, -12, -26], [0, -19, 1, -26], [6, -12, 11, -25], [14, -7, 24, -22], [16, -1, 35, -17], [25, 4, 42, -9]]), 2.5, '#c3e8ef'), line(rays([[-36, -12, -39, -15], [-28, -13, -32, -21], [-19, -14, -22, -25], [29, 10, 45, 0], [36, 15, 44, 10]]), 2.5, '#f27f93'),
  line([[-30, 8], [-17, 4], [-20, 18], [-6, 10], [-4, 22], [10, 17]].map(q => P(lid, [q]) + 'h.1').join(''), 4, '#f27f93'),
  text('diptyque', ...lid(0, -36.5), 9, { r: 42, f: 'serif', c: HI, w: 38 }), text('34 bd saint germain', ...lid(0, 41.5), 7.5, { r: 42, f: 'serif', c: HI, w: 60 })];

// 바이레도: 반구 뚜껑이 큰 낮은 원통 병. 앞을 거의 다 덮는 흰 라벨
export const byredo = (name, w, juice) => [
  shape(box(102, 162, 146, 5), GLASS), fill(box(114, 150, 126, 3), juice), line('M22 114H178M24 240H176', 3), snug(76, 102, 48, 8, 0, BLACK, 3),
  shape('M50 100V60C50 28 72 12 100 12S150 28 150 60V100z', BLACK), line('M63 88V62C63 48 69 38 78 31', 4, HI),
  shape(box(125, 136, 107), PAPER, 4),
  text('BYREDO', 100, 153, 11, { w: 52 }), text(name, 100, 186, 17, { w, b: 500 }), text('EAU DE PARFUM', 100, 217, 6.5, { w: 50 })];

// 톰 포드: 체스말처럼 위가 벌어진 뚜껑, 잘록한 목, 네모 라벨
export const ford = (a, b, o) => [
  shape('M63 86H137V92C137 105 146 112 160 114V248H40V114C54 112 63 105 63 92z', o.glass), fill(rect(49, 122, 102, 112, 8), o.juice),
  line('M44 114H156', 3, o.in), line('M49 124V222q0 12 12 12H139q12 0 12-12V124', 3, o.in),
  shape('M40 12H160V31C146 33 138 41 138 54V86H62V54C62 41 54 33 40 31z', o.cap), line('M46 31H154M74 42V78', 3, o.in),
  shape(box(128, 94, 90), o.gold, 4),
  text('TOM FORD', 100, 149, 13, { w: 70, c: o.ink }), text(a, 100, 171, 11, { w: a.length * 7.6, b: 700, c: o.ink }), text(b, 100, 184, 11, { w: b.length * 7.6, b: 700, c: o.ink }), text('EAU DE PARFUM', 100, 204, 7, { w: 60, c: o.ink })];

// 클린: 웜코튼은 통째로 청록 유리, 퓨어 솝은 옆에서 감싸 온 테 두른 라벨, 리저브는 나무 토막 뚜껑
export const wood = '#7b5230';
export const clean = {
  'warm-cotton': [
    shape(box(12, 46, 80, 4), SILVER), line('M87 20V84', 3, PAPER), line('M113 20V84', 2.5),
    shape(box(92, 124, 156, 4), '#2c9a98'), fill(rect(51, 100, 108, 128, 3), '#56bab4'), line('M46 104H154V222q0 12-12 12H58q-12 0-12-12z', 3),
    text('CLEAN', 100, 136, 18, { w: 82, c: PAPER }), text('WARM', 100, 164, 13, { w: 50, c: PAPER }), text('COTTON', 100, 180, 13, { w: 68, c: PAPER }), text('Eau de Toilette', 100, 220, 7.5, { w: 48, c: PAPER })],
  'pure-soap': [
    shape(box(12, 56, 71, 3), SILVER), line('M83 20V75', 3, PAPER), line('M116 20V75', 2.5),
    shape(box(84, 132, 164, 8), GLASS), fill(rect(51, 102, 108, 128, 12), '#f3f8f4'), line('M46 118V104q0-6 6-6H148q6 0 6 6V218q0 16-16 16H62q-16 0-16-16V211', 3),
    fill('M40 115H147V206H40z', '#57a8de'), fill('M40 124H138V197H40z', PAPER), line('M36 119H142V210H36', 4), line('M37 128H133V201H37', 2.5),
    text('CLEAN', 85, 159, 19, { w: 72, b: 500 }), text('CLASSIC', 85, 171, 7.5, { w: 32 }), line('M54 168.5h10M106 168.5h10', 1.5), text('PURE SOAP', 85, 191, 8.5, { w: 48, b: 700 })],
  'reserve-skin': [
    shape(box(12, 82, 84, 5), '#c0935f'), line('M69 20C72 44 66 66 70 88M80 18C76 40 84 62 79 90M91 20C95 46 88 64 92 88M103 18C99 44 107 60 102 90M115 20C119 40 111 68 116 88M128 20C125 46 132 66 128 88', 2.5, wood),
    shape('M50 98H150q8 0 8 8L154 240q0 8-8 8H54q-8 0-8-8L42 106q0-8 8-8z', GLASS), fill('M55 112H145V212q0 14-14 14H69q-14 0-14-14z', '#f0dfb2'), line('M50 113H150L148 212q-1 14-15 14H67q-14 0-15-14z', 3), line('M56 238H144', 2.5),
    shape(box(128, 80, 86), PAPER, 4),
    text('CLEAN', 100, 149, 16, { w: 64 }), text('RESERVE', 100, 159, 7, { w: 32 }), line('M70 156.5h9M121 156.5h9', 1.4), text('SCENT', 67, 174, 5.5, { a: 'start', w: 16 }), text('skin', 67, 184, 10, { a: 'start', w: 18, b: 700 }), text('[reserve blend]', 67, 193, 7, { a: 'start', w: 44, b: 700 }), text('TYPE', 67, 206, 5.5, { a: 'start', w: 13 }), text('FAMILY', 103, 206, 5.5, { a: 'start', w: 20 })],
};

// 이솝 테싯: 갈색 약병 유리, 어깨가 크게 둥근 원통, 병에 바로 찍은 흰 글자, 두꺼운 바닥
export const tacit = [
  shape('M74 78H126C145 82 153 98 153 122V240q0 8-8 8H55q-8 0-8-8V122C47 98 55 82 74 78z', '#dd8a28'), fill('M74 78C55 82 47 98 47 122V222H61V122C61 104 66 90 84 78z', '#b3601d'), fill('M126 78C145 82 153 98 153 122V222H143V122C143 104 136 90 118 78z', '#b3601d'), fill('M47 222Q100 231 153 222V240q0 8-8 8H55q-8 0-8-8z', '#8a4519'),
  line('M50 221Q100 231 150 221', 4), line('M100 82C98 104 116 118 119 146C122 176 126 200 139 216', 3, '#8a4519'),
  shape(box(12, 50, 66, 4), BLACK), line('M86 20V68', 3.5, HI),
  text('Aēsop.', 64, 142, 19, { a: 'start', w: 48, f: 'serif', c: PAPER }), text('Tacit', 64, 170, 12, { a: 'start', w: 23, c: PAPER }), text('Eau de Parfum', 64, 214, 6.5, { a: 'start', w: 38, c: PAPER })];

// 프레데릭 말: 병만큼 굵은 검은 원통 뚜껑, 낮은 원통 병을 한 바퀴 두른 검은 라벨, 빨간 이름
export const malle = (names, by) => [
  shape(box(107, 164, 141, 7), GLASS), fill(box(121, 164, 106), '#efe2a0'), line('M21 121H179', 3), line('M22 227Q100 235 178 227', 3), snug(84, 107, 32, 9, 0, BLACK, 3),
  shape(box(12, 128, 95, 3), BLACK), line('M49 24V94', 4, HI),
  snug(18, 131, 164, 84, 0, BLACK),
  by && text(by, 100, 148, 12, { w: 92, f: 'serif', i: 1, c: PAPER }), names.map((s, i) => text(s, 100, (by ? 167 : 170) + 16 * i, by ? 17 : 21, { w: by ? s.length * 10.6 : 112, c: '#f0503c' })),
  text('EDITIONS DE PARFUMS', 100, by ? 194 : 190, 6.5, { w: 74, c: '#d9b767' }), text('FREDERIC MALLE', 100, by ? 206 : 204, 10, { w: 86, b: 700, c: PAPER })];

// 더 문: 같은 병의 100ml. 몸통이 높고 뚜껑이 좁으며, 라벨에 '달'을 뜻하는 붉은 아랍 글씨가 크게 있다
export const moon = [
  shape(box(76, 130, 172, 7), GLASS), fill(box(92, 130, 138), '#f0dd84'), line('M38 92H162', 3), line('M39 227Q100 235 161 227', 3), snug(84, 76, 32, 9, 0, BLACK, 3),
  shape(box(12, 82, 64, 3), BLACK), line('M68 22V64', 4, HI), snug(35, 104, 130, 96, 0, BLACK),
  text('Julien Rasquinet', 100, 120, 10, { w: 66, f: 'serif', i: 1, c: PAPER }), text('القمر', 100, 154, 38, { f: 'serif', c: '#f0503c' }),
  text('(THE MOON)', 100, 174, 8, { w: 48, c: PAPER }), text('EDITIONS DE PARFUMS', 100, 184, 6.5, { w: 70, c: '#d9b767' }), text('FREDERIC MALLE', 100, 194, 9, { w: 74, b: 700, c: PAPER })];

// 킬리안 엔젤스 셰어: 위스키잔 같은 새김 유리. 잎맥처럼 가운데로 모이는 잎 모양 컷, 뚜껑 속 금색 대롱, 금색 마름모 라벨, 맑고 두꺼운 바닥
export const inLabel = (x, y) => Math.abs(x - 100) / 53 + Math.abs(y - 163) / 55 < 1;
export const leaf = (s, x, y, k) => `M${x} ${y}q${s * (k / 2 + 4)} ${k / 2 - 4} ${s * k} ${k}q${s * (-k / 2 - 4)} ${4 - k / 2} ${-s * k} ${-k}z`;
export const cuts = (y1, len, ...starts) => starts.map(([x, y]) => { let k = 0; while (k < len && x + k < 80 && y + k < y1 && !inLabel(x + k, y + k)) k += 2; return [x, y, k]; }); // 라벨·대롱·바닥에서 멈춘다
export const both = (cs, dx = 0, dy = 0) => cs.map(([x, y, k]) => leaf(1, x + dx, y + dy, k) + leaf(-1, 200 - x + dx, y + dy, k)).join(''); // 왼쪽 컷을 오른쪽에 뒤집어 놓는다
export const clear = [...cuts(87, 40, [32, 19], [32, 36], [32, 53], [32, 70], [50, 18], [67, 18]), ...cuts(242, 24, [34, 213], [51, 217], [68, 220])], amber = cuts(200, 60, [33, 101], [33, 119], [33, 137], [33, 155], [33, 173], [51, 101], [68, 101]);
export const angels = [
  shape(rect(24, 12, 152, 82, 9), GLASS), shape('M26 94H174V236q0 12-12 12H38q-12 0-12-12z', GLASS), fill('M31 97H179V199Q105 214 31 199z', '#df8f27'),
  fill(both(clear, 5, -4), PAPER), fill(both(amber, 5, -4), '#f9cd7c'), line(both([...clear, ...amber]), 2.5),
  line('M29 203Q100 218 171 203', 3), line('M88 97V121M100 97V109M112 97V121M92 221V243M108 221V243', 2.5),
  snug(86, 12, 28, 82, 0, '#dcb55a'), line('M95 20V86', 3, PAPER),
  fill(poly([105, 112], [150, 159], [105, 206], [60, 159]), '#b88a3a'), line(poly([100, 116], [145, 163], [100, 210], [55, 163]), 4), text("ANGELS'", 100, 158, 11.5, { w: 52, f: 'serif', c: PAPER }), text('SHARE', 100, 170, 11.5, { w: 43, f: 'serif', c: PAPER }), text('Kilian', 100, 187, 13, { w: 31, f: 'serif', i: 1, c: PAPER })];

// 킬리안 스모킹 핫: 투명 유리 안에 검은 판, 옆으로 비치는 누런 액체, 쇠빛 뚜껑, 은회색 네모 라벨
export const smoking = [
  shape(box(72, 118, 176, 4), GLASS), fill('M51 76H159L147 219H63z', '#cfc02f'), fill(box(76, 84, 143, 0, 105), BLACK), line('M46 80L58 223M154 80L142 223', 2.5), line('M58 76V223H142V76', 3), line('M44 237H156', 2.5),
  snug(81, 59, 38, 13, 0, '#55515e', 5), shape(box(12, 48, 47, 3), '#6f6b78'), line('M86 20V48', 4, SILVER), line('M79 53H121', 2.5),
  snug(73, 102, 54, 72, 0, '#b4b6bd'),
  text('Smoking', 100, 121, 12, { w: 40, f: 'serif', i: 1, b: 700 }), text('Hot', 100, 134, 12, { w: 19, f: 'serif', i: 1, b: 700 }), text('by', 100, 145, 7.5, { f: 'serif', i: 1 }), text('Kilian', 100, 163, 17, { w: 42, f: 'serif', i: 1, b: 700 })];

export default {
  'eau-des-sens': dip('#eef0c4', 0, '#e9e6df', [around('SENS', 100, 166, 9.5, -104, 46, 16, { b: 700 }), text('EAU', 111, 170, 8.5, { b: 700, r: 100, w: 16 }), text('DES', 97, 178, 8.5, { b: 700, r: 188, w: 16 })], 170),
  'orpheon': orpheon,
  'fleur-de-peau': dip('#f3d3ae', 1, '#6d6878', [line('M100 147C93 141 95 135 100 130C105 135 107 141 100 147z', 2.5, PAPER), text('FLEUR', 100, 162, 13, { ...W, w: 39 }), text('DE', 100, 173, 9, W), text('PEAU', 100, 187, 13, { ...W, w: 36 })]),
  'eau-duelle': dip('#f3cf6c', 1, '#4a4555', [line('M82 153V141L85.5 135L89 141V153M78 156Q96 147 122 158M84 187H116M90 194H110', 2.5, PAPER), text('EAU', 107, 168, 8, { ...W, w: 17 }), text('DUELLE', 100, 180, 12, { ...W, w: 40 })]),
  'do-son': dip('#e3f08f', 0, '#e4e2e6', [line('M82 180q4-4 8 0t8 0M87 189q4-4 8 0t8 0', 2.5), [['D', 86, 158, -8], ['O', 95, 147, 0], ['S', 109, 150, 18], ['O', 111, 164, 30], ['N', 107, 180, 14]].map(([s, x, y, r]) => text(s, x, y, 14, { f: 'serif', b: 700, r }))]),
  'oud-palao': dip('#e9e6a6', 1, '#cfcad6', [['O', 92, 147, 12], ['UD', 101, 161, 26], ['P', 107, 174, 10], ['A', 96, 178, 12], ['L', 87, 189, 10], ['AO', 104, 198, 26]].map(([s, x, y, w]) => text(s, x, y, 15, { f: 'serif', b: 700, w }))),
  'byredo-blanche': byredo('BLANCHE', 78, '#e9f0dd'),
  'bal-dafrique': byredo("BAL D'AFRIQUE", 116, '#f5e27c'),
  'tobacco-vanille': ford('TOBACCO', 'VANILLE', { glass: '#3d2821', juice: '#5e3826', cap: '#3d2821', in: '#a98468', gold: '#efc765', ink: '#3a2418' }),
  'white-suede': ford('WHITE', 'SUEDE', { glass: GLASS, juice: '#f6efc6', cap: '#fbfaf4', in: INK, gold: '#c89a48', ink: PAPER }),
  ...clean, tacit,
  'portrait-of-a-lady': malle(['PORTRAIT', 'OF A LADY'], 'Dominique Ropion'),
  'the-moon': moon,
  'angels-share': angels, 'smoking-hot': smoking,
};
