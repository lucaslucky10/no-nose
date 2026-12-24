// 니치: 제르조프, 아무아쥬, 퍼퓸 드 말리, 메모 파리, 크리드, 세르주 루텐, BDK 퍼퓸, 엑스 니힐로, 산타 마리아 노벨라, 만세라, 니샤네
import { rect, box, trap, poly, oval, shape, fill, line, text, INK, GLASS, SILVER, BLACK, PAPER } from './kit.mjs';
import { near, mirror, creed, creedMark } from './fashion.mjs';
import { SHINE, dots, ring, freesia, guidance, wulong } from './maison.mjs';
const ser = { f: 'serif' }, GOLDEN = '#e3bd62', PALE = '#f6e2a4';

// 제르조프: 촛불처럼 뾰족한 금색 뚜껑, 어깨가 부풀고 아래로 좁아지는 모난 꽃병, 아래가 좁은 금판
const VASE = 'M72 94Q50 100 49 130Q49 165 66 242Q67 248 73 248H127Q133 248 134 242Q151 165 151 130Q150 100 128 94z', FACET = 'M87 97Q76 116 77 140Q77 184 81 222';
const FRONT = 'M87 94Q76 116 77 140Q77 190 84 248H116Q123 190 123 140Q124 116 113 94z';
const edge = y => 49 + 17 * ((Math.sqrt(4900 + 168 * (y - 130)) - 70) / 84) ** 2;   // 병 왼쪽 가장자리
const low = y => { const p = [0, .2, .4, .6, .8, 1].map(t => [edge(y + (242 - y) * t) - .8, y + (242 - y) * t]); p.push([67.2, 247.2], [72, 248.8]); return poly(...p, ...p.slice().reverse().map(([a, b]) => [200 - a, b])); };
const xer = (body, inside, plate, name, c, cap = GOLDEN) => [
  shape('M100 12Q105 12 108 19Q113 33 124 42L118 82H82L76 42Q87 33 92 19Q95 12 100 12z', cap), fill('M91 45H104V83H94z', PALE), line('M77 43Q100 49 123 43M90 48L92 80M110 48L108 80', 2.8), shape(rect(73, 82, 54, 11, 4), cap, 5),
  shape(VASE, body), inside, near(plate, '#ecca7c', 3.5), text('X', 100, 180, 22, { ...ser, w: 14, c: '#8a6420' }), text(name, 100, 237, 8, { w: Math.min(50, name.length * 5.6), b: 700, c })];
const facets = c => line(FACET + mirror(FACET), 3, c);

// 아무아쥬: 해 모양 메달. 여성은 골 진 돔 뚜껑과 넓은 병, 남성은 단검 자루처럼 양옆으로 벌어진 뚜껑과 좁은 병
const sun = (y, r, f, ray) => [line(ring(12, r + 5, 100, y).map(([a, b], i) => { const [u, v] = ring(12, r + 10, 100, y)[i]; return `M${a.toFixed(1)} ${b.toFixed(1)}L${u.toFixed(1)} ${v.toFixed(1)}`; }).join(''), 4, ray), near(oval(100, y, r), f, 3.5), line(oval(100, y, r - 7), 2)];
export const khanjar = (cap, light, gem, body, inside, medal, c, name) => [
  shape('M57 19Q100 6 143 19L141 38Q122 42 122 72H78Q78 42 59 38z', cap), fill('M88 16H104V74H92V44z', light), line('M83 15L90 42V62M117 15L110 42V62M79 63H121', 3), near(oval(100, 27, 4.5), gem, 2.5),
  shape(rect(41, 74, 118, 174, 5), body), inside, sun(148, 17, medal, medal), text('AMOUAGE', 100, 198, 14, { ...ser, w: 72, b: 700, c }), text(name, 100, 214, 8.5, { ...ser, w: name.length * 6, c })];

// 퍼퓸 드 말리: 무광 병에 방패와 양옆 돋을새김, 위가 넓고 한쪽에 모가 선 금속 뚜껑
const SHIELD = 'M82 136H118Q119 162 100 178Q81 162 82 136z', BAND = 'M51 170Q62 163 76 166L84 176Q68 172 53 180z';
const HORSES = 'M62 163C52 150 60 141 66 134C73 127 75 120 69 113L58 120', LEGS = 'M71 112L73 105M61 140L50 136L52 128M65 160Q74 156 72 147';
const marly = (body, em, w, cap, capd, light, capW, name, c) => [
  shape(`M${100 - capW / 2} 14Q100 8 ${100 + capW / 2} 14L${96 + capW / 2} 78H${104 - capW / 2}z`, cap), fill(`M110 12L${100 + capW / 2} 14L${96 + capW / 2} 78H107z`, capd), fill(`M${108 - capW / 2} 14H${118 - capW / 2}V78H${111 - capW / 2}z`, light), line('M110 15L107 74', 3),
  shape(box(78, w, 170, 17), body), line(HORSES + mirror(HORSES), 6.5, em), line(LEGS + mirror(LEGS), 4, em), line(SHIELD, 4.5, em), line('M90 144H110Q110 158 100 167Q90 158 90 144z', 2.2, em), line(BAND + mirror(BAND), 3, em),
  text(name, 100, 207, 12, { ...ser, w: name.length * 8, b: 700, c }), text('PARFUMS de MARLY', 100, 221, 7.5, { ...ser, w: 72, c: em }), text('PARIS', 100, 231, 6, { ...ser, w: 20, c: em })];
// 델리나: 허리가 잘록한 분홍 병, 은색 구슬 뚜껑, 목에서 늘어진 분홍 술 두 개
const ROSE = '#b9476a', tassel = (x, y, h) => [near(`M${x - 5} ${y + 9}H${x + 5}L${x + 9} ${y + h}H${x - 9}z`, '#e5809c', 2.8), near(oval(x, y + 4, 6, 5.5), '#fbd3de', 2.8), line(`M${x - 2} ${y + 15}l-2 ${h - 19}M${x + 2} ${y + 15}l2 ${h - 19}`, 1.8, ROSE)];
const FRAME = 'M66 84Q60 84 61 92Q64 112 69 132Q74 160 64 200Q59 220 62 228Q65 232 72 231';
const delina = [
  near(rect(81, 58, 38, 11, 2), '#a9adb6', 4.5), shape(oval(100, 36, 27, 22), '#d3d6dc'), line('M95 12.5Q100 9 105 12.5', 4), line('M74 40Q100 49 126 40', 3), line('M83 29Q88 21 96 19', 3.5, '#ffffff'),
  shape('M60 69Q43 69 44 84Q46 106 54 130Q60 160 48 206Q41 228 43 238Q45 248 58 248H142Q155 248 157 238Q159 228 152 206Q140 160 146 130Q154 106 156 84Q157 69 140 69z', '#f6bccb'),
  line(FRAME, 3, '#cf7d95'), line('M66 84q8 8 17 1q8-7 16 1M72 231q10-7 19 0q9 6 18 0q10-6 19 0M134 200Q141 220 138 228Q135 232 128 231', 3, '#cf7d95'),
  line('M110 72Q116 84 114 100M114 72Q132 92 131 122', 3, ROSE), tassel(114, 100, 48), tassel(131, 122, 50),
  text('DELINA', 90, 196, 10, { ...ser, w: 38, c: '#a4506b', b: 700 }), text('PARFUMS de MARLY', 90, 206, 5.5, { ...ser, w: 42, c: '#a4506b' })];

// 메모 파리: 좁고 높은 각병, 긴 금색 원통 뚜껑, 앞면을 덮는 그림 라벨
const ART = poly([64, 78], [136, 78], [133.5, 224], [66.5, 224]);
const memo = (glass, cap, light, foot, art) => [
  shape(rect(84, 12, 32, 50, 2), cap), fill(rect(93, 12, 9, 50), light), line('M108 18v38', 2.5),
  shape(poly([55, 69], [82, 62], [118, 62], [145, 69], [141, 248], [59, 248]), glass), art, line(ART, 3.5), line('M66 236h68', 2.5, foot)];
const zig = (y, x, n, c) => line(`M${x} ${y}` + 'l3-4l3 4'.repeat(n), 1.6, c);
const TAN = '#dcb463', BR = '#6d4f1c';
const african = [
  near(ART, '#b98f3f'), near('M65 142A35 35 0 0 1 135 142z', '#eccb78'), near(oval(100, 138, 25), BLACK), near('M65 142H135L134 200l-4 5l-6-5l-6 5l-6-5l-6 5l-6-5l-6 5l-6-5l-6 5l-6-5l-6 5L66 200z', BLACK),
  zig(87, 67, 11, BR), zig(94, 67, 11, BR), zig(101, 67, 11, BR), zig(108, 67, 2, BR), zig(108, 121, 2, BR), zig(115, 67, 1, BR), zig(115, 127, 1, BR), zig(213, 67, 11, BR), zig(220, 67, 11, BR), line('M65 142A35 35 0 0 1 135 142', 3),
  near('M69 155Q67 149 76 148Q81 146 82 138Q79 130 84 126L85 121L89 124Q95 121 98 129Q100 135 108 135Q123 133 129 143Q133 151 130 156Q100 160 69 155z', TAN), line('M128 146Q134 152 131 161', 3.2, TAN), dots([[86, 143], [92, 138], [94, 147], [101, 142], [103, 150], [110, 141], [112, 150], [119, 143], [121, 151], [78, 152], [87, 151]], 2.8), dots([[86, 130]], 2.4),
  text('AFRICAN LEATHER', 100, 171, 9, { ...ser, w: 54, b: 700, c: '#f6e6bd' }), text('EAU DE PARFUM', 100, 179, 5, { w: 30, c: '#f6e6bd' }), text('MEMO', 100, 193, 13, { ...ser, w: 34, b: 700, c: '#f6e6bd' })];
const leaf = (x, y, l, a, w = .24) => { const r = a * Math.PI / 180, u = Math.sin(r), v = -Math.cos(r), p = (t, s) => `${(x + u * l * t + v * l * s).toFixed(1)} ${(y + v * l * t - u * l * s).toFixed(1)}`; return `M${x} ${y}Q${p(.5, w)} ${p(1, 0)}Q${p(.5, -w)} ${x} ${y}z`; };
const OC = '#c99f4b';
const ithaque = [
  near(ART, '#d8cdeb'), near('M64 78H136L135 122L125 112L118 128L107 108L97 121L87 106L78 126L65 112z', BLACK), near('M66 224H134L135 172L125 184L116 168L106 186L94 170L84 188L76 172L65 180z', BLACK),
  near('M70 78H77L75 106L70 108zM86 78H92L90 101L87 101zM103 78H111L109 104L105 104zM122 78H129L127 109L122 107z', OC), near(leaf(82, 221, 38, -16) + leaf(92, 222, 36, 22) + leaf(118, 222, 42, -14) + leaf(126, 222, 34, 14), OC, 1.8), near(leaf(76, 221, 26, -6, .16) + leaf(106, 222, 30, 4), '#eee8f8', 1.8),
  line('M84 78v18M99 78v24M117 78v26', 2, '#eee8f8'),
  text('ITHAQUE', 100, 142, 10, { ...ser, w: 36, b: 700 }), text('EAU DE PARFUM', 100, 149, 4.5, { w: 27 }), text('MEMO', 100, 162, 12, { ...ser, w: 32, b: 700 })];
const HORSE = 'M65 146Q63 116 80 101L84 86L93 95Q108 102 122 120Q123 129 114 129Q104 124 98 121Q93 131 103 146Q84 158 65 146z', KNOT = 'M136 92Q120 90 117 104Q122 114 136 110M135 136Q121 138 119 152Q125 162 134 158M66 180Q78 178 83 166Q77 156 66 160M134 184Q123 180 124 168M68 222Q70 209 81 210Q86 216 82 222M134 206Q124 206 121 216L122 222';
const irish = [
  near(ART, '#262444'), near(HORSE + KNOT, '#e2a63d'), line(HORSE + KNOT, 2.2, '#f3f1ec'),
  line('M70 142Q69 120 84 107M76 145Q76 126 90 114', 2, '#f3f1ec'), dots([[93, 104]], 3.4),
  line('M67 82q2 14 12 12M98 82q4 12 14 8t6-10M108 128q-4 14 6 14t18-12M103 146q8 10-2 16t-16 4M106 158q8-10 14 0t-10 6M66 190q6 6 9 1M86 214q8 8 16 2t18-2', 2.2, '#f3f1ec'),
  near(oval(100, 190, 21), '#efbd58', 2.6), text('IRISH LEATHER', 100, 185, 6, { ...ser, w: 32, b: 700 }), text('EAU DE PARFUM', 100, 190, 3.6, { w: 22 }), text('MEMO', 100, 201, 11, { ...ser, w: 27, b: 700 })];

// 크리드 은색 뚜껑: 앞은 밝고 오른쪽 면은 어둡다
const steel = [fill('M113 14Q122 16 129 19C129 42 119 54 119 80H108Q108 40 113 14z', '#8f94a0'), line('M112 18Q107 44 108 76', 2.5)];
const crest = c => line('M92 164H108V174Q108 181 100 184Q92 181 92 174z', 3, c);

// 세르주 루텐: 좁고 높은 두꺼운 유리병, 검은 구슬 뚜껑. 라벨은 검은 테 두른 살구빛 종이이거나 병을 거의 덮는 검은 판
const lutens = (juice, label) => [
  shape(oval(100, 30, 18), '#3a2d30'), line('M89 27Q92 19 99 18', 3.5, SHINE), near(rect(89, 47, 22, 9, 1), GLASS, 4),
  shape(rect(56, 56, 88, 192, 3), GLASS), fill('M65 68H135L132 234H68z', juice), line('M65 68H135L132 234H68z', 3), line('M58 246L68 234M142 246L132 234', 2.5), label];
const seal = (y, a, b) => [near(rect(94, y, 12, 17), a), line(`M98 ${y + 4}v9h4M102 ${y + 3}v5`, 1.8, b)];
const paper = (name, w) => [near(rect(72, 88, 56, 92), '#f3e4cf', 4), text('SERGE LUTENS', 100, 110, 8.5, { ...ser, w: 47, b: 700 }), line('M96 115h8', 1.4), text(name, 100, 126, 8.5, { ...ser, w, i: 1 }), seal(147, INK, '#f3e4cf'), text('PARIS', 100, 173, 5.5, { ...ser, w: 17 })];
const slab = name => [near(rect(75, 76, 50, 146), BLACK), line(rect(75, 76, 50, 146), 3), text('SERGE', 100, 112, 21, { w: 34, c: '#f4f1ec' }), text('LUTENS', 100, 134, 21, { w: 34, c: '#f4f1ec' }), text(name, 100, 189, 8, { ...ser, w: 41, i: 1, c: '#b9b3c2' }), seal(197, '#f4f1ec', INK)];

// BDK: 모서리가 앞으로 온 각병, 넓은 검은 버섯 뚜껑(가운데 홈), 두 면을 접어 두른 흰 라벨
const bdk = (juice, dark, a, b) => [
  shape('M52 70Q50 32 66 20Q80 12 100 12Q120 12 134 20Q150 32 148 70Q148 77 141 77H59Q52 77 52 70z', BLACK), line('M94 16V40H106V16', 3, SHINE), line('M63 60Q62 38 72 28', 4, SHINE), near(rect(80, 77, 40, 10), BLACK, 4),
  shape('M43 88H157V240L100 248L43 240z', GLASS), fill('M52 99H148V224L100 232L52 224z', juice), fill('M100 99H148V224L100 232z', dark), line('M52 99H148V224L100 232L52 224z', 3), line('M100 90V116M100 201V246M43 238L52 224M157 238L148 224', 2.6),
  near('M54 117L100 121L146 117V193L100 199L54 193z', PAPER, 4), text(a, 76, 151, 7.5, { w: a.length * 4.6, b: 700 }), text(b, 76, 160, 7.5, { w: Math.min(36, b.length * 4.6), b: 700 }), line('M66 172h20M69 178h14', 1.5), text('bdk', 123, 164, 25, { ...ser, w: 36 }), text('PARFUMS', 123, 174, 6, { w: 32, b: 700 })];

// 엑스 니힐로: 빗금을 새긴 금색 원통 뚜껑, 옆이 두꺼운 투명 각병, 육각 이름표와 파란 테 네모 이름
const hatch = [22, 31, 40, 49, 58].map((y, j) => [0, 1, 2, 3, 4, 5].map(i => `M${76 + i * 8 + (j % 2) * 3} ${y}l6-5`).join('')).join('');
const nihilo = (cap, light, juice, a, b, w) => [
  shape('M72 70H128L122 80V97H78V80z', cap), shape(rect(69, 12, 62, 58, 5), cap), fill(rect(82, 13, 11, 84), light), line(hatch, 2, '#8a6a2a'), line('M74 65h52M80 81h40', 2.6),
  shape(rect(48, 97, 104, 151, 4), GLASS), fill('M62 108H138V218Q138 228 128 228H72Q62 228 62 218z', juice), line('M62 108H138V218Q138 228 128 228H72Q62 228 62 218zM50 99L62 108M150 99L138 108M50 246L64 226M150 246L136 226', 2.8),
  near('M72 121H128L133 127V136L128 142H72L67 136V127z', '#f5e9c4', 2.6), text('EX NIHILO', 100, 135, 9, { ...ser, w: 50, b: 700, c: '#8f6d22' }),
  near(rect(71, 153, 58, 50), PAPER), line(rect(71, 153, 58, 50), 2.6, '#6f86c4'), text(a, 100, 171, 10, { f: 'type', w: a.length * 6, b: 700, c: '#33509f' }), text(b, 100, 183, 10, { f: 'type', w, b: 700, c: '#33509f' }), text('EAU DE PARFUM', 100, 194, 5.5, { f: 'type', w: 36, c: '#33509f' })];

// 산타 마리아 노벨라: 이미 그린 프레지아 병에서 액체 색과 이름만 바꾼다
const novella = (juice, name, w) => freesia.map(p => p.s === 'FRESIA' ? { ...p, s: name, w } : p.f === '#f4f1da' ? { ...p, f: juice } : p);

// 만세라: 어깨가 비스듬한 유리 원통, 홈 두 줄 난 검은 뚜껑, 왼쪽으로 치우친 긴 흰 라벨
const mancera = (juice, dark, a, b) => [
  shape(rect(75, 12, 50, 52, 5), BLACK), line('M85 20v24', 4.5, SHINE), line('M79 51h42M79 57h42', 2.4, SHINE),
  shape('M79 66H121L145 77Q150 80 150 86V236Q150 248 138 248H62Q50 248 50 236V86Q50 80 55 77z', GLASS), fill('M55 80L79 70H121L145 80Q150 84 150 90V216Q100 226 50 216V90Q50 84 55 80z', juice), fill('M134 75L145 80Q150 84 150 90V216Q143 218 134 219z', dark), line('M52 216Q100 226 148 216', 3), line('M59 234Q100 242 141 234', 2.5), line('M53 80Q100 88 147 80', 2.6),
  near(rect(68, 92, 56, 116), '#f7f4ee', 3.5), near(oval(114, 103, 5, 4), INK), text('MANCERA', 119, 121, 10, { w: 45, a: 'end', b: 700 }), text('PARIS', 119, 128, 5, { w: 15, a: 'end' }), text(a, 119, 172, 10, { w: a.length * 5.6, a: 'end', b: 700 }), text(b, 119, 183, 10, { w: b.length * 5.6, a: 'end', b: 700 }), text('EAU DE PARFUM', 119, 194, 5.5, { w: 38, a: 'end' }), line('M74 201h8M108 201h10', 1.5)];

export default {
  // 위는 짙은 파랑, 아래로 갈수록 맑아진다
  'xerjoff-torino21': xer('#2436b4', [fill(low(146), '#4668d6'), fill(low(180), '#a5bcf0'), fill(low(212), '#e4ebf2'), line('M87 97Q76 116 77 140Q77 180 80 209M113 97Q124 116 123 140Q123 180 120 209M62 209Q100 218 138 209', 3)], trap(148, 35, 48, 26), 'TORINO 21', '#8a6420'),
  // 불투명한 청록, 앞면만 조금 밝다
  'erba-pura': xer('#2690a8', [fill(FRONT, '#3fb2c6'), facets()], trap(148, 35, 48, 26), 'ERBA PURA', '#f3f3df'),
  // 뿌연 상앗빛 유리, 금판 아래 초록·빨강 끈
  'xerjoff-renaissance': xer('#dedfca', [fill(FRONT, '#f4f3e4'), facets('#a9a993'), line('M87 221Q93 214 99 207', 4, '#2c8d57'), line('M113 221Q107 214 101 207', 4, '#cc3340')], trap(146, 35, 48, 26), 'RENAISSANCE', INK),
  // 맑은 유리 속 황금빛 액체, 금판이 액체 바닥까지 내려온다
  'xerjoff-gibeon': xer(GLASS, [fill('M77 102Q58 108 58 132Q58 165 67 205Q69 214 79 214H121Q131 214 133 205Q142 165 142 132Q142 108 123 102z', '#f0cb5e'), line('M77 102Q58 108 58 132Q58 165 67 205Q69 214 79 214H121Q131 214 133 205Q142 165 142 132Q142 108 123 102z', 3), line('M89 103Q79 118 79 142L82 212M111 103Q121 118 121 142L118 212', 2.6)], trap(150, 40, 64, 35), 'GIBEON', INK),
  // 온통 장밋빛 불투명 병(46은 아래로 짙어짐)
  'amouage-guidance': [guidance.slice(0, 4), shape('M17 84H183Q178 165 185 242Q185 248 179 248H21Q15 248 15 242Q22 165 17 84z', '#eda7a5'), fill('M25 88H37Q32 165 36 244H24Q30 165 25 88z', '#f8cdc8'), fill('M172 88H183Q178 165 185 242Q185 248 179 248H171Q176 165 172 88z', '#d98885'), line('M29 95Q34 165 29 238M171 95Q166 165 171 238', 3),
    sun(148, 22, '#c79c93', '#a87a74'), text('AMOUAGE', 100, 206, 18, { w: 88, c: '#fff6e8', b: 700 }), text('GUIDANCE', 100, 225, 11, { w: 62, c: '#fff6e8', b: 700 })],
  'interlude-man': khanjar('#d9b04c', PALE, '#2c3c8f', '#2441cf', [fill(rect(41, 140, 118, 50), '#1c2c94'), fill('M41 190H159V243Q159 248 154 248H46Q41 248 41 243z', '#161b52'), line('M52 85V236', 3.5, '#6d86ee')], '#ecc766', '#f6e2a4', 'INTERLUDE'),
  'amouage-reflection': khanjar(SILVER, '#f1f2f4', '#6b6f7a', GLASS, [fill('M51 86H149Q141 160 149 234Q100 226 51 234Q59 160 51 86z', '#f0f1d8'), line('M51 86H149Q141 160 149 234Q100 226 51 234Q59 160 51 86z', 3), line('M100 87V112', 2.6)], '#a9adb8', INK, 'REFLECTION'),
  delina, 'percival': marly('#3a55b4', '#8ea4e6', 122, SILVER, '#9297a3', '#f3f4f6', 64, 'PERCIVAL', '#dfe6fb'), 'haltane': marly('#2f6143', '#7fb08c', 128, '#dcb55a', '#b78d35', PALE, 78, 'HALTANE', '#f0cf85'),
  'memo-african-leather': memo(BLACK, '#d6a45a', '#f6dba4', SHINE, african), 'memo-ithaque': memo('#eceaf1', '#d9a87c', '#f8dfc4', INK, ithaque), 'memo-irish-leather': memo(BLACK, '#c9952f', '#f3d27c', SHINE, irish),
  // 연둣빛에서 짙은 초록, 검은 바닥으로 번지는 병과 검은 뚜껑
  'original-vetiver': creed(BLACK, '#e6eeb4', [near('M71 19Q100 8 129 19L128 29Q100 19 72 29z', SILVER), line('M76 28Q100 19 124 28', 3), line('M88 40Q92 54 90 72', 3.5, SHINE), fill(rect(38, 150, 124, 20), '#9fd08f'), fill(rect(38, 168, 124, 24), '#2f9e63'), fill(rect(38, 190, 124, 24), '#17633f'), fill(rect(38, 212, 124, 24), '#17302a'), creedMark(INK), text('ORIGINAL', 100, 193, 12, { w: 58, b: 700, c: '#f2f7df' }), text('VETIVER', 100, 207, 12, { w: 52, b: 700, c: '#f2f7df' }), line('M66 218h68M74 224h52', 1.6, '#b9d8b8')], '#17302a'),
  // 뚜껑까지 온통 은빛 도는 흰색
  'silver-mountain-water': creed('#dfe2e8', '#eef0f4', [steel, fill('M142 100L156 108Q162 110 162 118V236H146z', '#cdd2dc'), creedMark('#8d94a3'), text('SILVER', 100, 188, 12, { w: 42, b: 700 }), text('MOUNTAIN WATER', 100, 202, 11, { w: 90, b: 700 }), line('M64 212h72M72 219h56', 1.6)], '#dde1e8'),
  // 무광 분홍 병과 은색 뚜껑
  'spring-flower': creed('#dfe2e8', '#f5b9cc', [steel, fill('M142 100L156 108Q162 110 162 118V236H146z', '#e394ad'), creedMark('#b8557a'), crest('#ffffff'), text('SPRING', 100, 203, 12, { w: 46, b: 700, c: '#ffffff' }), text('FLOWER', 100, 217, 12, { w: 50, b: 700, c: '#ffffff' })], '#f5b9cc'),
  'un-bois-vanille': lutens('#f2cf86', paper('Un bois vanille', 42)), 'feminite-du-bois': lutens('#d9a5a8', slab('Féminité du bois')), 'fille-de-berlin': lutens('#c81f45', paper('La fille de Berlin', 46)),
  'gris-charnel': bdk('#bd9596', '#a37a7e', 'GRIS', 'CHARNEL'), 'bdk-312': bdk('#fbdccf', '#f5c3b3', '312', 'SAINT-HONORÉ'),
  'fleur-narcotique': nihilo('#d5c394', '#f2e8c8', '#f3f7f7', 'FLEUR', 'NARCOTIQUE', 52), 'santal-calling': nihilo('#dcb255', '#f6e2a4', '#f3efcb', 'SANTAL', 'CALLING', 42),
  'melograno': novella('#e6ebb4', 'MELOGRANO', 48), 'smn-muschio': novella('#ec9a34', 'MUSCHIO', 54),
  'cedrat-boise': mancera('#e6e596', '#cfcd70', 'CEDRAT', 'BOISE'), 'choco-violette': mancera('#d07a2c', '#a9571c', 'CHOCO', 'VIOLETTE'),
  // 검은 라벨에 금색 글자
  'nishane-ani': [wulong.slice(0, 3), wulong.slice(3, 6).map(p => p.f === '#efe79f' ? { ...p, f: '#d9cd86' } : p), near(rect(48, 121, 104, 104), BLACK, 3.5), line(rect(54, 127, 92, 92), 2.6, '#e3bd62'),
    text('ANI', 100, 144, 12, { ...ser, w: 26, b: 700, c: '#f0d48c' }), text('NISHANE', 100, 178, 23, { w: 82, b: 700, c: '#f0d48c' }), text('Extrait de Parfum', 100, 191, 8.5, { ...ser, w: 52, c: '#f0d48c' }), text('PARIS', 100, 215, 7, { w: 22, c: '#f0d48c' })],
  // 라벨 없이 통째로 베이지색인 네모 병
  'hacivat': [wulong.slice(0, 3), shape(rect(27, 101, 146, 147, 3), '#ece4d3'), fill(rect(158, 101, 15, 147), '#d3c8b2'), text('HACIVAT', 92, 137, 11, { ...ser, w: 46, c: '#6c665f' }), text('NISHANE', 92, 176, 25, { w: 98, c: '#5d5a5c' }), text('Extrait de Parfum', 92, 189, 8.5, { ...ser, w: 52, c: '#6c665f' }), text('ISTANBUL', 92, 224, 7.5, { w: 38, c: '#6c665f' })],
};
