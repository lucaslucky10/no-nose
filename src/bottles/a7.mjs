// 러쉬, 에이딕트, 아뜰리에페이, 리베르, 탐니크, 애프터블로우, 로얄워터, 퓨어5, 지땅느
import { rect, box, trap, oval, poly, shoulder, shape, fill, line, text, INK, GLASS, SILVER, BLACK, PAPER } from './kit.mjs';
import { SHINE, STEEL, chrome, tilt } from './daily.mjs';
const r1 = v => +v.toFixed(1), WHITE = '#fffdf6';

// 러쉬 손글씨: 붓으로 휘갈긴 대문자를 획으로 쓴다. [폭, 획…], 칸은 2×3
const B = { D: [2, [.3, 0, 0, 3], [-.3, .3, 1.5, .2, 2, 1.3, 1.3, 2.5, -.2, 3]], I: [.5, [.3, 0, .1, 3]], R: [2, [.3, .1, 0, 3], [-.3, .4, 1.8, 0, 1.6, 1.2, .3, 1.6, 2, 3.2]], T: [2, [-.3, .5, 2.4, 0], [1.1, .3, .8, 3]], Y: [2, [0, 0, .9, 1.4], [2.3, -.3, .4, 3.4]], P: [1.8, [.3, 0, 0, 3.2], [-.3, .4, 1.8, 0, 1.6, 1.3, .2, 1.8]], A: [2, [-.1, 3, 1.2, 0, 1.8, 3.1], [0, 2.1, 2, 1.8]], N: [2, [0, 3, .3, 0, 1.6, 3, 2, -.1]], S: [1.8, [2, 0, .8, .1, .2, 1, 1.7, 1.9, 1.1, 2.9, -.3, 3]], L: [1.6, [.4, 0, 0, 2.9, 1.8, 2.7]], O: [1.8, [1.1, 0, .1, 1.2, .5, 2.9, 1.5, 2.4, 1.8, .7, 1.1, 0]], E: [1.8, [2, 0, .3, .2, 0, 3, 1.8, 2.8], [.2, 1.6, 1.6, 1.3]], J: [1.7, [.1, .3, 2.1, 0], [1.3, .2, 1.1, 2.7, .3, 3, -.2, 2.2]], M: [2.3, [0, 3, .4, 0, 1.2, 1.9, 2.3, 0, 2.3, 3]] };
const brush = (s, cx, y, h, len, w, c) => { const k = h / 3, gap = .8; let W = -gap, x0 = 0, d = ''; for (const c of s) W += B[c][0] + gap; const kx = len / (W + .75); [...s].forEach((c, i) => { for (const p of B[c].slice(1)) for (let j = 0; j < p.length; j += 2) d += `${j ? 'L' : 'M'}${r1(cx + (x0 - W / 2 + p[j] + (1.5 - p[j + 1]) * .25) * kx)} ${r1(y + (p[j + 1] + (i % 2 ? .12 : -.12)) * k)}`; x0 += B[c][0] + gap; }); return line(d, w, c); };

// 러쉬 고체 향수: 돌려 올리는 검은 막대 통, 나사산 위로 솟은 색깔 고체, 벗어 놓은 뚜껑
const stick = (name, wax, top, lid, edge) => [
  shape('M104 24a34 9 0 0 1 68 0v20h-68z', wax, 5), fill(oval(138, 24, 34, 9), top), line('M104 24a34 9 0 0 0 68 0', 3),
  shape(rect(99, 42, 78, 48, 3), BLACK), line('M96 54h84M96 68h84', 6), line('M104 54h68M104 68h68M104 80h68', 2, SHINE),
  fill(rect(92, 88, 92, 160, 8), BLACK), edge, line('M101 100V160', 2.5, SHINE),
  brush(name, 139, 118, 25, 66, 4, WHITE), text('SOLID PERFUME', 143, 166, 7.5, { w: 58, c: WHITE, b: 700 }), line('M118 175h50M124 181h38', 1.5, SHINE), text('LUSH', 143, 222, 15, { w: 38, c: WHITE, b: 700 }), lid];

// 러쉬 바디 스프레이: 부리가 달린 검은 방아쇠 분무기, 둥근 어깨의 검은 병, 향마다 색이 다른 아치 테두리
const spray = (name, edge) => [
  fill('M50 18Q52 13 60 13H112Q122 13 129 20L150 41L143 58H95Q94 46 84 40Q76 35 62 36L48 38Q44 30 50 18z', BLACK), shape(rect(62, 38, 27, 17, 3), '#f0eff2', 3.5),
  line('M95 58Q94 46 84 40Q76 35 62 36L48 38Q44 30 50 18Q52 13 60 13H112Q122 13 129 20L150 41L143 58z', 6), shape('M44 38H61Q55 50 58 64Q60 84 49 99L34 93Q42 78 41 64Q39 50 44 38z', BLACK, 5), line('M50 48Q48 56 50 66Q51 78 46 88', 2, SHINE), line('M62 21H110Q118 21 124 27', 2.5, SHINE),
  shape(rect(95, 58, 36, 22), BLACK, 5), line('M103 62v14', 2, SHINE), shape(trap(80, 38, 32, 46, 113), BLACK, 5),
  shape(shoulder(112, 98, 136, 36, 9, 113), BLACK), line('M74 239V152Q74 121 105 121H121Q152 121 152 152V239z', 3, edge),
  brush(name, 113, 146, 23, 58, 3.8, WHITE), text('BODY SPRAY', 113, 188, 9, { w: 54, c: WHITE, b: 700 }), line('M88 197h50M92 203h42M96 209h34', 1.5, SHINE), text('LUSH', 113, 231, 12, { w: 31, c: WHITE, b: 700 })];

// 에이딕트: 위를 납작하게 눌러 접은 은색 금속 튜브, 아래로 좁아져 검은 뚜껑으로 선다. 글씨는 세로
const addict = (name, w, no, x = 0) => [
  fill(poly([62 + x, 22], [138 + x, 22], [125 + x, 208], [75 + x, 208]), SILVER), fill(poly([72 + x, 24], [92 + x, 24], [93 + x, 206], [80 + x, 206]), '#eceef1'), fill(poly([124 + x, 24], [137 + x, 24], [125 + x, 206], [116 + x, 206]), STEEL),
  shape(rect(59 + x, 12, 82, 13, 2), '#a9acb6', 5), line(`M${62 + x} 25L${75 + x} 208H${125 + x}L${138 + x} 25`, 6),
  shape(rect(85 + x, 211, 30, 37, 3), BLACK), line(`M${93 + x} 220v19`, 2.5, SHINE),
  text(no, 100 + x, 50, 8, { w: 14, b: 700 }), text('Naked', 98 + x, 160, 16, { w: 42, r: -90, a: 'start' }), text(name, 114 + x, 160, 16, { w, r: -90, a: 'start' }), text('Solid Perfume', 95 + x, 202, 6, { w: 32, r: -90, a: 'start' }), text("a'ddict", 113 + x, 202, 9, { w: 30, r: -90, a: 'start', c: '#5f6370' })];
// 오크모스는 뚜껑이 위로 가고 끝이 넓게 벌어진 모양에 501과 큰 A'ddict가 있는 튜브
const oakmoss = [
  shape(rect(85, 12, 30, 34, 3), BLACK), line('M93 20v18', 2.5, SHINE), fill('M80 50H120L125 56Q128 150 143 234H57Q72 150 75 56z', SILVER), fill('M82 56H93Q92 150 72 232H61Q78 150 82 56z', '#eceef1'), fill('M116 56H125Q128 150 141 232H126Q114 150 116 56z', STEEL),
  shape('M80 49H120L125 56Q128 150 143 234V248H57V234Q72 150 75 56z', null), fill(rect(57, 234, 86, 14), '#a9acb6'), line('M58 234H142', 3.5), line('M100 156L92 206M100 156L110 206', 2, '#8b8f9b'),
  text('501', 100, 76, 13, { w: 26 }), text('Oakmoss', 103, 146, 9, { w: 38, r: -90, a: 'start' }), text("A'ddict", 100, 223, 22, { w: 62, f: 'serif' })];

// 아뜰리에페이(새 병): 연노랑 버섯 뚜껑, 뿌연 유리 토막, 앞면 그림 라벨과 노란 아래 띠
export const faye = (name, w, sky, scene) => [
  shape('M72 52Q60 49 60 33Q60 12 84 12H116Q140 12 140 33Q140 49 128 52z', '#f3e586'), fill('M74 34Q74 20 90 20H104Q92 24 84 36z', '#fdf8cf'), shape(rect(70, 52, 60, 33), '#f3e586'),
  shape(box(85, 118, 163, 3), '#eef3f2'), fill(box(96, 100, 142), sky), scene, fill(box(222, 100, 16), '#f7eda4'), line(box(96, 100, 142), 3.5), line('M50 222h100', 3),
  text('ATELIER FAYE', 100, 114, 13, { w: 86, f: 'serif', b: 700 }), text(name, 100, 122, 5.5, { w: w * .62, f: 'serif', b: 700 }), text('EAU DE PARFUM', 100, 233, 6, { w: 50, f: 'serif' })];
const cloud = (x, y, k) => `M${x} ${y}q${-3 * k} ${-6 * k} ${4 * k} ${-7 * k}q${2 * k} ${-7 * k} ${9 * k} ${-4 * k}q${8 * k} ${-3 * k} ${8 * k} ${4 * k}q${7 * k} ${k} ${3 * k} ${7 * k}z`;
const fir = (x, y, k) => `M${x} ${y}l${-7 * k} ${11 * k}h${4 * k}l${-6 * k} ${11 * k}h${18 * k}l${-6 * k} ${-11 * k}h${4 * k}z`;

// 리베르: 가는 원통, 병보다 조금 좁은 큰 원통 뚜껑, 앞을 감싼 흰 라벨. 클라우드 사이는 뿌연 유리에 흰 뚜껑, 그린 사운즈는 맑은 유리에 샴페인색 뚜껑
const liber = (cap, dark, glass, a, b, w, clear) => [
  clear && fill(box(74, 40, 12), SILVER), shape(box(12, 62, 66, 3), cap), fill(rect(116, 12, 15, 66), dark), clear && line('M80 20v50', 2.5, '#efe8da'),
  shape(box(80, 80, 168, 5), glass), clear ? [line('M64 95H136M64 228Q100 234 136 228', 2.5), line('M100 84v20', 2.5)] : line('M64 90Q100 96 136 90', 2, '#aab3a8'),
  shape(rect(70, 104, 62, 104), WHITE, 3), clear && line('M108 212L103 226', 2),
  text('LIBER', 100, 122, 9.5, { w: 32, b: 700 }), text(a, 100, 141, 19, { w: a.length * 8.8, f: 'serif' }), text(b, 100, 158, 19, { w, f: 'serif' }), line('M76 169h9M76 173h6M118 169h9M121 173h6', 1.6), text('EAU DE', 127, 193, 6.5, { w: 21, a: 'end' }), text('PARFUM', 127, 200, 6.5, { w: 25, a: 'end' })];

// 탐니크 러셀브: 위가 넓은 튜브, 육각 뚜껑으로 거꾸로 선다. 흰 것은 우먼, 검은 것은 맨
const tamniq = (who, f, side, c, soft) => [
  fill(poly([54, 24], [146, 24], [131, 210], [69, 210]), f), fill(poly([128, 26], [145, 26], [130, 208], [120, 208]), side), shape(rect(50, 12, 100, 14, 2), f, 5), line('M53 26L69 212H131L147 26z', 6),
  fill(rect(80, 212, 40, 12), PAPER), line('M81 215v7M119 215v7', 5), shape(poly([76, 223], [124, 223], [128, 228], [128, 242], [123, 248], [77, 248], [72, 242], [72, 228]), f), line('M88 226v19M112 226v19', 2.5, soft),
  line('M100 38l10 10l-10 10l-10-10zM95 48h10', 2, c), text('TAMNIQ', 100, 69, 7.5, { w: 32, c }), text('LoSELF', 100, 93, 17, { w: 52, b: 700, c }), text('SOLID PERFUME', 100, 104, 7, { w: 58, b: 700, c }),
  line('M116 116L106 126M94 139L84 149', 1.8, c), text(who, 100, 136, 8.5, { w: who.length * 6.6, b: 700, c }), line('M88 160h24M91 168h18M89 176h22M85 184h30M92 192h16', 1.8, soft), line('M84 202h32', 1.4, soft)];

// 애프터블로우: 위를 싹둑 자른 큰 공 뚜껑, 은색 목, 어깨와 아래가 둥글고 받침이 달린 뿌연 병, 무지개처럼 휜 After blow
const bow = (cx, cy, r, size) => [...'After blow'].map((c, i) => c === ' ' ? '' : text(c, r1(cx + r * Math.sin(BOW[i] * Math.PI / 180)), r1(cy - r * Math.cos(BOW[i] * Math.PI / 180)), size, { f: 'serif', r: BOW[i], b: 700 }));
const BOW = [-62, -44, -32, -20, -7, 0, 10, 21, 34, 53]; // 글자 폭이 달라 각도를 따로 준다
const afterblow = (cap, shine, top, low, foot, note, name, w) => [
  shape('M64 12H136Q155 28 155 50Q155 74 131 88H69Q45 74 45 50Q45 28 64 12z', cap), fill('M66 18H82Q64 32 63 56Q52 48 55 34Q58 24 66 18z', shine), line('M62 15Q100 22 138 15', 2.5, shine === SHINE ? SHINE : INK),
  shape(rect(76, 88, 48, 9), SILVER, 4), line('M88 89v7M100 89v7M112 89v7', 3),
  fill('M74 97H126Q130 104 146 107Q165 111 165 128V192Q165 206 151 215H49Q35 206 35 192V128Q35 111 54 107Q70 104 74 97z', top), fill('M35 176Q100 188 165 176V192Q165 206 151 215H49Q35 206 35 192z', low), fill('M49 215H151V240Q151 248 143 248H57Q49 248 49 240z', foot),
  line('M74 97H126Q130 104 146 107Q165 111 165 128V192Q165 206 151 215V240Q151 248 143 248H57Q49 248 49 240V215Q35 206 35 192V128Q35 111 54 107Q70 104 74 97z', 6), line('M52 216Q100 224 148 216', 3.5), line('M44 128V170', 3, WHITE),
  bow(100, 184, 47, 20), note.map((s, i) => text(s, 100, 164 + i * 8, 7, { w: s.length * 4.3, f: 'serif', b: 700 })), text(name, 100, 191, 11, { w, f: 'serif', b: 700 })];

// 퓨어5: 굵고 긴 검은 원통 뚜껑, 위쪽을 감싼 흰 라벨, 두꺼운 유리 바닥
const pure5 = (w, cw, ch, nw, rows) => { const L = 100 - w / 2, y = 12 + ch, lw = w - 22, h = rows.h; return [
  fill(box(y, cw - 16, 10), GLASS), shape(box(12, cw, ch, 3), BLACK), line(`M${r1(100 - cw / 2 + 9)} 22v${ch - 20}`, 3.5, SHINE), line(`M${100 - cw / 2 + 9} ${y + 3}v4M${100 + cw / 2 - 9} ${y + 3}v4`, 4),
  shape(shoulder(y + 9, w, 239 - y, 9, 12), GLASS), fill(box(y + 24, w - 14, 204 - y, 3), '#f2f3ec'), line(`M${L + 6} ${y + 24}H${194 - L}`, 2.5), line(`M${L + 4} 226Q100 234 ${196 - L} 226`, 3), line(`M${100} ${y + 10}V${y + 32}`, 2.5),
  shape(box(y + 32, lw, h), WHITE, 3), text('pure5', 100, y + 50, 15, { w: 30, f: 'serif' }), rows.n.map((s, i) => text(s, 100, y + rows.y + i * 16, 16, { w: nw[i], f: 'serif' })), line(`M80 ${y + 32 + h - 18}h40M85 ${y + 32 + h - 12}h30`, 1.4)]; };

export default {
  // 청록 고체, 옆에 세워 둔 뚜껑
  'dirty-solid': stick('DIRTY', '#1596b0', '#4fc4d6', [
    fill('M18 184V238Q18 248 28 248H94Q104 248 104 238V184z', BLACK), fill(oval(61, 184, 43, 13), '#6b6478'), line('M18 184V238Q18 248 28 248H94Q104 248 104 238V184', 6), line(oval(61, 184, 43, 13), 5), fill(oval(61, 187, 32, 8), BLACK), line('M28 208v28', 2.5, SHINE)],
    line('M104 248H176q8 0 8-8V96q0-8-8-8H100q-8 0-8 8V174', 6)),
  // 상아색 고체, 비스듬히 넘어진 뚜껑
  'lush-pansy': stick('PANSY', '#ecdcae', '#fbf2d2', [
    fill('M16.9 207.8L42 243.8A38 17 -35 0 0 104.1 200.2L79.1 164.2z', BLACK), fill(tilt(48, 186, 38, 17, -35), '#6b6478'), fill(tilt(51, 190, 28, 11, -35), BLACK), line('M16.9 207.8L42 243.8A38 17 -35 0 0 104.1 200.2L79.1 164.2', 6), line(tilt(48, 186, 38, 17, -35), 5), line('M64 214L82 238', 2.5, SHINE)],
    line('M97 248H176q8 0 8-8V96q0-8-8-8H100q-8 0-8 8V179', 6)),
  'lush-dirty-spray': spray('DIRTY', '#35c2ae'),
  'lush-salty': spray('SALTY', '#5b74e0'),
  // 로즈 잼: 샛노란 액체가 비치는 네모 유리병, 긴 검은 뚜껑, 앞을 덮는 흰 라벨의 붓글씨
  'rose-jam': [
    fill(box(90, 34, 10), GLASS), shape(box(12, 54, 78, 3), BLACK), line('M82 22v58', 3.5, SHINE), line('M84 93v4M116 93v4', 4), shape(box(98, 98, 150, 3), GLASS), fill(box(108, 86, 122), '#ffd91f'), line('M52 100Q60 160 57 230H143Q140 160 148 100', 3), line('M100 100v18', 3),
    shape(box(120, 68, 98), WHITE, 3.5), brush('ROSE', 100, 138, 19, 48, 3.6, INK), brush('JAM', 99, 164, 19, 39, 3.6, INK), text('LUSH', 100, 208, 10, { w: 24, b: 700 })],
  'addict-musk103': addict('Musk', 36, '103'),
  // 샌달우드: 튜브 입구를 뚫는 동그란 머리의 금속 바늘이 함께 온다
  'addict-sandal201': [addict('Sandalwood', 86, '201', -14), shape(oval(158, 158, 15), SILVER, 5), line(oval(158, 158, 7), 2), line('M158 174V244', 4.5)],
  'addict-oakmoss501': oakmoss,
  // 데이오프(올리브영에서 흔히 보이는 병): 구릿빛 원통 뚜껑, 무늬 테두리를 두른 살구빛 라벨에 양 떼가 있는 산 풍경
  'faye-day-off': [
    shape(box(12, 52, 74, 3), '#7b4636'), fill(rect(108, 12, 11, 74), '#b4775f'), line('M82 20v58', 2.5, '#c9967f'), shape(box(86, 118, 162, 6), GLASS), fill(box(99, 98, 142), '#f8e6dc'), line(box(99, 98, 142), 3), line(box(105, 86, 130), 1.6, '#a8877f'),
    text('Day Off', 62, 124, 14, { w: 44, f: 'serif', a: 'start' }), line('M62 131h40M62 136h54M62 141h34', 1.4, '#8c7a80'),
    fill(rect(61, 150, 78, 78), '#fbf3ea'), fill('M61 163L72 157L82 164L97 155L109 164L122 158L139 167V178Q120 173 100 178Q80 183 61 177z', '#a9b2cc'), fill('M61 196Q80 188 100 192Q122 196 139 189V228H61z', '#c9c2bd'), fill(tilt(116, 212, 18, 7, -4), '#e9eef4'),
    line('M61 177Q80 183 100 178Q120 173 139 178M61 197Q80 188 100 192Q122 196 139 189', 2), line('M61 163L72 157L82 164L97 155L109 164L122 158L139 167', 2), line(tilt(112, 214, 18, 7, -4), 2),
    [[76, 187, 1], [122, 185, -1], [76, 212, 1]].map(([x, y, k]) => [fill(oval(x + 3, y - 2, 8, 5.5), WHITE), line(oval(x, y, 8, 5.5) + `M${x - 4} ${y + 5.5}v4M${x + 4} ${y + 5.5}v4`, 2), line(`M${x + 9 * k} ${y - 2}l${1.5 * k} 1.5`, 5)]), line(rect(61, 150, 78, 78), 2)],
  // 캐시미어 허그: 눈밭에서 눈사람을 만드는 아이
  'faye-cashmere-hug': faye('CASHMERE HUG', 66, '#a7cfe8', [
    fill(fir(62, 142, 1) + fir(138, 138, 1.1) + fir(80, 146, .8), '#6f9a94'), fill('M50 178Q74 162 100 168Q128 172 150 160V222H50z', '#f7fafb'), line('M50 178Q62 170 72 167M133 167Q142 165 150 160', 2.5),
    shape(oval(118, 194, 19, 18), WHITE, 3), shape(oval(118, 166, 13), WHITE, 3), fill('M106 158Q118 144 130 158z', '#d98b6a'), line('M105 158Q118 144 131 158z', 2.5), line('M114 165v.1M122 165v.1M118 189v.1M118 197v.1', 3.5), line('M118 169l6 2', 3, '#e0772f'),
    shape('M70 172Q78 166 88 172L104 178L102 185L90 184L93 212H64z', '#efd3ad', 3), shape(oval(79, 163, 9.5), '#f8d9c0', 3), shape('M68 158Q69 146 79 146Q89 146 90 158z', '#c9684f', 3), shape(oval(79, 143, 3), '#fffdf6', 2.5), line('M76 164.5v.1M83 164.5v.1', 2.8), line('M72 213v6M85 213v6', 4)]),
  // 블루 코튼: 파란 하늘 아래 빨랫줄과 흰 이불, 풀밭의 아이와 양
  'faye-blue-cotton': faye('BLUE COTTON', 60, '#6db3ea', [
    fill(cloud(57, 146, 1.1) + cloud(108, 142, 1.3), '#fffdf6'), fill('M50 192Q100 182 150 190V222H50z', '#86b257'), line('M50 192Q100 182 150 190', 2.5),
    fill('M63 156Q75 161 91 161V186Q75 187 64 184zM119 161Q135 160 146 154V182Q133 187 120 186z', '#fffdf6'), line('M50 154Q100 172 150 153', 2), line('M60 158Q72 163 88 163V188Q72 189 61 186zM116 163Q132 162 143 157V184Q130 189 117 188z', 2.5), line('M74 163v24M130 162v25', 1.5),
    shape('M96 180H108L114 206H91z', '#dbe8f7', 3), fill(oval(102, 170, 9), INK), line('M96 184L86 176M108 184L118 176', 3.5), line('M98 207v8M107 207v8', 3), fill(oval(137, 204, 9, 6), '#fffdf6'), line(oval(134, 206, 9, 6), 2.5), line('M130 212v5M138 212v5', 2.5), fill(oval(144, 203, 4), INK)]),
  'liber-between-clouds': liber('#fbfaf5', '#d9dad6', '#dfe7dc', 'Cloud', 'Sai', 25, false),
  'liber-green-sounds': liber('#c0ae8d', '#94836a', GLASS, 'Green', 'Sounds', 52, true),
  russelove: tamniq('WOMAN', '#f3f1ea', '#d9d6ce', INK, '#8d8896'),
  'tamnique-woody-man': tamniq('MAN', BLACK, '#4a4356', '#fffdf6', '#a7a1b2'),
  'afterblow-powdery-rose': afterblow(BLACK, SHINE, '#d6e8f1', '#bcd9e8', '#a9cbdd', ['BABY ROSE,', 'POWDERY MUSK'], 'POWDERY ROSE', 80),
  'afterblow-rose-bouquet': afterblow('#f3b4bf', '#fbdbe0', '#fcf0f1', '#f8cfd5', '#f0a3b1', ['FLORAL MUSK', 'ROSE'], 'ROSE BOUQUET', 80),
  // 로얄워터 블랑쉬(30ml): 거울 같은 긴 은색 뚜껑, 가늘고 긴 뿌연 네모 병, 세로 라벨
  'royalwater-blanche': [
    chrome(46, 72, [.3, .2]), shape(rect(70, 84, 60, 10), '#eceeea', 5), shape(box(94, 78, 154, 3), '#dde2dd'), fill(rect(122, 96, 17, 150), '#c9d0cb'), fill('M74 206H122V238H74z', '#eef1ed'), line('M74 214Q76 232 90 234H112Q124 232 126 214', 2.5, '#8d9791'),
    shape(box(106, 54, 92), WHITE, 3), text('ROYAL WATER', 100, 119, 7, { w: 42, b: 700 }), line('M84 124h32', 1.2), text('Blanche', 100, 152, 13, { w: 40, f: 'serif' }), line('M100 164v.1', 3), line('M78 190h9M113 190h9', 1.6)],
  // 로얄워터 블랑 솝(엑스트레 10ml): 같은 재질의 작고 통통한 병, 라벨 위에 작은 왕관
  'royalwater-blanc-soap': [
    chrome(72, 88, [.42, .2]), shape('M58 104H142Q148 104 148 111V244Q148 248 144 248H56Q52 248 52 244V111Q52 104 58 104z', '#e2e6e0'), fill(rect(132, 107, 15, 139), '#cbd2cc'), line('M60 104V100H140V104', 5),
    shape(box(118, 62, 90), WHITE, 3), fill('M91 137L88 126L95 131L100 123L105 131L112 126L109 137z', INK), text('Blanc', 100, 158, 14, { w: 31, f: 'serif', b: 700 }), text('Soap', 100, 172, 14, { w: 28, f: 'serif', b: 700 }), line('M100 183v.1', 3), line('M75 200h10M115 200h10', 1.6), line('M64 226H124', 2.5, '#a9b3ac')],
  // 핑크 솝은 가늘고 긴 병, 소프트허쉬는 넓은 50ml 병
  'pure5-pink-soap': pure5(78, 58, 70, [48], { n: ['Pink Soap'], y: 74, h: 84 }),
  'pure5-soft-hush': pure5(124, 68, 70, [66], { n: ['Soft Hush'], y: 78, h: 96 }),
  // 지땅느 엠파이어(엑스트레): 긴 검은 뚜껑, 오른쪽 모서리까지 감긴 회색·흰색 라벨의 붓글씨 Gitane
  'gitane-empire': [
    fill(box(98, 32, 8), GLASS), shape(box(12, 54, 86, 3), BLACK), line('M82 22v66', 3.5, SHINE), line('M85 100v3M115 100v3', 4), shape(box(105, 122, 143, 4), GLASS), fill(box(112, 108, 116), '#f3ecbf'), line('M154 126V114H46V222Q46 231 55 231H145Q154 231 154 222V220', 2.5), line('M100 108v18', 2.5),
    fill(rect(64, 126, 101, 90), WHITE), fill(rect(64, 125, 101, 36), '#b3b4b8'), line('M161 128H61V218H161', 3), line('M61 165H161', 2), text('Gitane', 109, 156, 29, { w: 84, f: 'serif', b: 700, i: 1 }), text('EMPIRE', 109, 180, 9, { w: 32 }), text('Extrait de Parfum', 109, 195, 9, { w: 66 }), text('G I T A N E', 109, 211, 10, { w: 80 })],
  // 지땅느 팬시스프링(오 드 퍼퓸): 투명한 네모 덩어리 뚜껑 속 은색 분무구, 두꺼운 유리 속 아래로 좁아지는 칸, 휜 대롱
  'gitane-fancy-spring': [
    shape(rect(56, 12, 88, 42, 5), GLASS), shape('M80 54V28Q80 20 88 20H112Q120 20 120 28V54z', '#eceef1', 4), line('M93 28V54M107 28V54', 3), shape(box(54, 58, 26, 2), SILVER), fill(rect(100, 54, 9, 26), STEEL),
    shape(shoulder(80, 118, 168, 20, 14), GLASS), fill('M52 102Q100 108 148 102L143 212Q142 226 128 226H72Q58 226 57 212z', '#eef0b0'), line('M52 96Q52 90 58 90H142Q148 90 148 96L143 212Q142 226 128 226H72Q58 226 57 212z', 3), line('M51 104Q100 110 149 104', 2.5), line('M103 90V112M103 163Q104 184 92 201', 2.5),
    text('FANCY SPRING', 100, 128, 11, { w: 62 }), text('GITANE', 100, 149, 18, { w: 62, b: 700 }), text('FRUITY', 100, 158, 7, { w: 24, b: 700 }), text('EAU DE PARFUM', 100, 211, 9, { w: 66, b: 700 })],
};
