// 딥티크, 메종 프란시스 커정, 에르메스, 아쿠아 디 파르마, 프레데릭 말, 불리 1803, 킬리안 (두 번째 묶음)
import { rect, box, oval, shape, fill, line, text, INK, GLASS, SILVER, GOLD, BLACK, PAPER } from './kit.mjs';
import { HI, W, turn, pebble, snug, around, dip, malle } from './niche.mjs';
import { NAVY, parma, parmaName, blu, shield } from './classic.mjs';
import { dots, ring } from './maison.mjs';
const FIG = '#a59eb2', ser = { f: 'serif' }, L = { ...ser, a: 'start' }, R = { ...ser, a: 'end' }, spots = pts => pts.map(([x, y]) => `M${x} ${y}h.1`).join('');

// 메종 프란시스 커정: 두 단 네모 뚜껑, 어깨가 비스듬한 두꺼운 각병. 라벨이 있는 병은 색 테를 두르고, 없는 병은 유리에 바로 글자와 네모 도장을 찍는다
const kurk = o => [
  shape(rect(60, 12, 80, 46, 2), o.cap), shape(rect(66, 58, 68, 28), o.neck), fill(rect(84, 58, 14, 28), o.hi), line('M84 60v25M118 60v25', 2.5),
  shape('M66 86h68l37 20v132l-10 10H39l-10-10V106z', GLASS), fill('M71 86h58l36 24v117l-8 8H47l-8-8V110z', o.juice), line('M40 113h120v117l-7 7H47l-7-7zM66 87l-26 26M134 87l26 26', 3),
  o.frame && [snug(52, 122, 96, 104, 0, '#fdfcf6', 3), line(rect(57, 127, 86, 94), 5, o.frame)],
  ['Maison', 'Francis Kurkdjian', 'Paris'].map((s, i) => text(s, o.frame ? 63 : 49, 141 + i * 10.5, 10, { ...L, w: [28, 66, 20][i], c: o.ink })),
  !o.frame && line(rect(88, 206, 24, 20), 2, o.ink), o.name];
const YG = { cap: '#e8cf86', neck: '#cfa950', hi: '#f3e2ae' }, GY = { cap: '#98939d', neck: '#7f7a86', hi: '#c5c1ca' };

// 에르메스 메르베이: 둥근 납작 병이 왼쪽으로 기울어 서고, 은색 뚜껑도 함께 기운다. 비스듬한 바닥에 색이 고이고 별이 떠 있다
const cap = turn(102, 171, -16), P = p => 'M' + p.map(q => cap(...q).join(' ')).join('L') + 'z', disc = (x, y) => `M${68 + x} ${248 + y}A84 84 0 1 1 ${177 + x} ${209 + y}L${134 + x} ${248 + y}z`;
const WD = { E: 67, A: 72, U: 72, D: 72, S: 67, M: 83, R: 72, V: 67, I: 28, L: 61, B: 72, ' ': 34 };
const arc = (s, r, from, to, size, c) => { const wid = t => [...t].reduce((a, k) => a + WD[k], 0), k = (to - from) / wid(s); return [...s.matchAll(/[A-Z]{1,2}/g)].map(m => around([m[0]], 102, 171, r, Math.round(from + k * (wid(s.slice(0, m.index)) + wid(m[0]) / 2)), 0, size, { b: 700, c, w: Math.round(k * wid(m[0]) * r * Math.PI / 180 * .97) })); }; // 글자 너비를 재어 두 자씩 둥글게 놓기
const merveille = (words, to, size, c) => [
  shape(disc(0, 0), c.top), fill('M19.7 188A84 84 0 0 0 68 248H134L177 209A84 84 0 0 0 185.8 176Q100 214 19.7 188z', c.mid), fill('M63 238Q105 244 130 226T182 205L139 244H73z', c.low),
  line('M59 242Q100 248 125 230T176 210', 4), line('M65 101Q106 107 144 99', 3), line('M171 150Q176 166 171 182', 4, PAPER),
  fill(P([[-13, -86], [23, -86], [23, -119], [-13, -119]]), '#d6d8de'), fill(P([[-18.5, -119], [28.5, -119], [28.5, -140], [-18.5, -140]]), '#e6e8ec'),
  line(P([[-18, -82], [18, -82], [18, -115], [-18, -115]])), line(P([[-23.5, -115], [23.5, -115], [23.5, -136], [-23.5, -136]])), line(P([[0, -85], [0, -110]]), 5, '#6f6b78'), line(P([[0, -124], [0, -124.1]]), 7),
  line('M82 158v8M78 162h8M126 142v8M122 146h8M112 190v8M108 194h8M150 166v6M147 169h6M64 176v6M61 179h6', 2.2, c.star), line(spots([[98, 146], [72, 150], [108, 168], [134, 172], [92, 182], [140, 156], [82, 200], [130, 196], [104, 208], [60, 196], [152, 188], [116, 126], [98, 126]]), 3.2, c.star),
  arc(words, 59, -112, to, size, '#e2673a'), text('HERMÈS', 131, 221, 9.5, { ...ser, w: 38, b: 700, r: -24, c: c.ink })];

// 프레데릭 말 100ml: 키 큰 원통 병, 굵은 검은 뚜껑. 병을 두른 검은 띠의 높이는 향수마다 다르다
const tall = (juice, y, h, words) => [
  shape(box(76, 130, 172, 7), GLASS), fill(box(90, 130, 138, 0, 105), juice), line('M38 90H162', 3), line('M39 226Q100 234 161 226', 3), snug(84, 76, 32, 9, 0, BLACK, 3),
  shape(box(12, 88, 64, 3), BLACK), line('M66 22V64', 4, HI), snug(35, y, 130, h, 0, BLACK), y + h < 190 && line(`M100 ${y + h + 4}V218`, 3), words];
const sign = (by, y1, y2) => [text(by, 100, y1, 11, { ...ser, w: by.length * 5, i: 1, c: PAPER }), text('EDITIONS DE PARFUMS', 100, y2, 6.5, { w: 70, c: '#d9b767' }), text('FREDERIC MALLE', 100, y2 + 11, 9.5, { w: 78, b: 700, c: PAPER })];

// 불리 오 트리쁠: 귀를 깎은 도자기빛 약병, 금색 구슬 뚜껑, 구슬 테를 두른 큰 금색 메달에 향 이름
const triple = (o, a, wa) => [
  shape('M76 66v19h48v-19', '#8f6a28'), shape(oval(100, 41, 37, 29), o.cap), line('M100 14v29M87 16Q75 27 76 41M113 16Q125 27 124 41M100 58v10M80 55l5 9M120 55l-5 9', 2.5, '#7d5a1c'), line('M64 41q36 9 72 0M66 52q34 9 68 0', 3), line(spots([[72, 48.5], [81, 50.5], [90.5, 51.5], [100, 52], [109.5, 51.5], [119, 50.5], [128, 48.5]]), 4, '#f6e3ad'),
  shape('M50 85h100l20 22v88l-20 25 20 22v6H30v-6l20-22-20-25v-88z', o.body), fill('M55 226h100l20 22v-4H35v4z', o.dark), line('M60 95h80l20 16v80l-22 27 12 20H50l12-20-22-27v-80z', 3, o.trim),
  line(oval(100, 149, o.r + 3), 7, o.medal), dots(ring(28, o.r + 6, 100, 149), 6, o.trim2), fill(oval(105, 145, o.r), o.medal), line(oval(100, 149, o.r), 3),
  text('EAU TRIPLE', 100, 137, 9, { ...ser, w: 42, b: 700, c: o.ink }), text(a, 100, 148, 9.5, { ...ser, w: wa, b: 700, c: o.ink }), line('M100 180q-11-12 0-25q11 13 0 25zM100 180v-16', 2.5, '#7d5a1c'),
  text('BULY 1803', 100, 215, 9, { ...ser, w: 42, b: 700, c: o.ink }), line('M76 222h48M70 229h60', 1.6)];

// 킬리안: 맑고 두꺼운 바닥의 네모 병, 금색 원통 뚜껑, 가운데 금색 이름판
const kilian = (glass, juice, gold, c, a, b) => [
  shape(box(12, 50, 47, 3), '#dcae66'), fill(rect(84, 12, 14, 47), '#f5dcaa'), line('M112 18v36', 3, '#9a6c2c'), shape(box(59, 42, 13), '#b98840', 5),
  shape(box(72, 124, 176, 3), glass), fill(rect(51, 77, 108, 143), juice), line('M46 75V224H154V75', 3), line('M40 246L46 224M160 246L154 224', 2.5),
  snug(71, 104, 58, 72, 0, gold, 3.5), text(a, 100, 123, 13, { ...ser, i: 1, w: a.length * 5, b: 700, c }), text(b, 100, 137, 13, { ...ser, i: 1, w: b.length * 5, b: 700, c }), text('by', 100, 148, 8, { ...ser, i: 1, c }), text('Kilian', 100, 167, 19, { ...ser, i: 1, w: 46, b: 700, c })];

const big = (s, x, y, size, o) => text(s, x, y, size, { b: 700, ...o });
export default {
  // 탐 다오: 검은 라벨 안 밝은 무늬 바탕에 검고 굵은 T A M / D A O(가운데 A가 어긋남)
  'tam-dao': dip('#edf1da', 1, '#e4e1e8', [line('M80 137q6-7 11 0t-4 7M120 137q-6-7-11 0t4 7M78 168q6-6 11 0t11 0t11 0t11 0M84 197q-3-7 5-6M116 197q3-7-5-6M95 203q5-6 10 0', 2.2, '#8d8798'), ['T', 'A', 'M', 'D', 'A', 'O'].map((s, i) => big(s, [86, 100, 114, 86, 100, 114][i], [161, 150, 161, 186, 194, 186][i], 17))]),
  // 오르페옹 오 드 퍼퓸: 네모 창이 줄지은 어두운 바탕에 흰 글자 OR/PHE/ON
  'orpheon-edp': dip('#f0e6a0', 1, '#3a3544', [[134, 152, 170, 188].map(y => [81, 95, 109].map(x => fill(rect(x + 5, y - 4, 10, 13, 2), '#716b7d'))), [['O', 93, 152], ['R', 108, 155], ['P', 86, 170], ['H', 99, 172], ['E', 112, 169], ['O', 93, 188], ['N', 108, 189]].map(([s, x, y]) => text(s, x, y, 17, W))]),
  // 필로시코스: 검은 라벨, 이름 아래 테두리를 넘어온 무화과 두 알
  philosykos: dip('#ddf0c4', 1, BLACK, [text('PHILOSYKOS', 100, 154, 9, { ...W, w: 45 }), line('M83 186h.1', 28), line('M84 180L88 168', 13), line('M108 191h.1', 25), line('M108 186L112 175', 12), line('M83 186h.1', 23, FIG), line('M84 180L88 168', 8, FIG), line('M108 191h.1', 20, FIG), line('M108 186L112 175', 7, FIG), line('M88 168Q75 177 77 192M88 168Q83 180 85 195M88 168Q93 179 91 190M112 175Q101 184 103 197M112 175Q109 186 110 199M112 175Q117 184 115 194', 1.8)]),
  // 로 파피에: 흰 라벨, 물에 번진 먹 얼룩 위에 L'EAU PAPIER
  'leau-papier': dip('#f1f1dc', 0, '#d3d1d8', [fill(pebble(94, 138, 12, 9) + pebble(117, 141, 10, 14) + pebble(118, 183, 10, 14) + pebble(92, 190, 13, 8), '#a5a1ae'), fill(pebble(101, 159, 20, 17), '#f1eff3'), line(oval(88, 140, 2.5) + oval(108, 135, 2), 2), text("L'EAU", 99, 158, 10, { ...ser, w: 25, b: 700 }), text('PAPIER', 100, 175, 14, { ...ser, w: 41, b: 700 })]),
  'mfk-724': kurk({ ...YG, juice: '#f1f4f2', frame: '#3f6fb4', ink: '#b0852f', name: [text('724', 138, 185, 19, { ...R, w: 31, c: '#2f5fa8' }), text('Eau de parfum', 100, 214, 8, { ...ser, w: 44, c: '#2f5fa8' })] }),
  'mfk-a-la-rose': kurk({ ...YG, juice: '#f9c5bf', frame: '#a5d64c', ink: '#b0852f', name: [text('À la rose', 138, 186, 15, { ...R, w: 48, b: 700, c: '#c9246b' }), text('Eau de parfum', 100, 214, 8, { ...ser, w: 44, c: '#b0852f' })] }),
  'masculin-pluriel': kurk({ ...GY, juice: '#8d8891', ink: '#f4f1f5', name: [text('masculin', 151, 183, 9, { ...R, w: 32, c: '#f4f1f5' }), text('Pluriel', 151, 197, 16, { ...R, w: 46, c: '#f4f1f5' })] }),
  'gentle-fluidity-gold': kurk({ ...YG, juice: '#f2d67c', ink: '#8f5f10', name: [text('gentle', 118, 183, 13, { ...R, w: 32, c: '#8f5f10' }), text('Fluidity', 151, 197, 16, { ...R, w: 49, c: '#8f5f10' })] }),
  apom: kurk({ ...YG, juice: '#f6f3ac', ink: '#94721c', name: text('APOM', 151, 192, 18, { ...R, w: 52, c: '#94721c' }) }),
  'aqua-universalis': kurk({ ...GY, juice: '#f2f5f6', ink: '#474352', name: [text('Aqua', 151, 183, 14, { ...R, w: 30, c: '#474352' }), text('Universalis', 151, 197, 14, { ...R, w: 62, c: '#474352' })] }),
  'grand-soir': kurk({ ...YG, juice: '#dd7a1b', ink: '#ffe6a8', name: text('Grand Soir', 151, 188, 15, { ...R, w: 64, c: '#ffe6a8' }) }),
  merveilles: merveille('EAU DES MERVEILLES', 34, 12, { top: '#f3f1e8', mid: '#fbdca0', low: '#ee8433', star: '#c08a34', ink: '#a8521c' }),
  'merveilles-bleue': merveille('EAU DES MERVEILLES BLEUE', 56, 10.5, { top: '#e8f1ef', mid: '#a5dfe6', low: '#2fb4d2', star: '#5f9fb0', ink: '#1f6f8a' }),
  // 운 자르뎅 수르 닐: 손잡이처럼 둥근 유리 뚜껑 속 쇠 심, 청동빛 목, 아래로 갈수록 청록이 짙어지는 유리
  'jardin-sur-le-nil': [
    shape('M60 56C58 28 74 12 100 12S142 28 140 56Q148 57 147 63T138 69L130 77H70L62 69Q54 69 53 63T60 56z', GLASS), snug(86, 32, 28, 45, 3, '#c9bfb4', 3), line('M70 42Q73 28 84 22', 4, PAPER), line('M60 57H84M116 57H140', 3),
    shape(box(77, 56, 27), '#b99a7c'), fill(rect(86, 77, 13, 27), '#e2cfb9'),
    shape('M54 118Q54 104 68 104H132Q146 104 146 118L152 240Q152 248 144 248H56Q48 248 48 240z', '#cdeed6'), fill('M54 118Q54 104 68 104H132Q146 104 146 118L146.3 124H53.7z', '#6fcf97'), fill('M50 200H150L152 240Q152 248 144 248H56Q48 248 48 240z', '#54c4b4'),
    fill('M68 113H142L137 214Q136 222 127 222H83Q74 222 73 214z', '#f1f1b6'), fill('M72 188H138L137 214Q136 222 127 222H83Q74 222 73 214z', '#cfe9b4'), line('M63 117H137L132 218Q131 226 122 226H78Q69 226 68 218z', 3),
    text('UN JARDIN', 100, 146, 13, { ...ser, w: 54, c: '#2c7a45' }), text('SUR LE NIL', 100, 160, 13, { ...ser, w: 52, c: '#2c7a45' }), text('HERMÈS', 100, 212, 10, { ...ser, w: 40, b: 700, c: '#1f5f4a' }), text('PARIS', 100, 220, 5.5, { ...ser, w: 14, c: '#1f5f4a' })],
  // 떼르 데르메스 오 인텐스 베티베: 갈색 원통 뚜껑, 어깨 없는 두꺼운 네모 유리, 다리처럼 뚫린 바닥의 주황빛 발
  'terre-eau-intense-vetiver': [
    shape(box(12, 50, 43, 4), '#5b3a2e'), line('M87 20V46', 4, '#a07a68'), shape(box(55, 32, 17), SILVER, 5), fill(rect(94, 55, 8, 17), '#eef0f3'),
    shape('M34 72H166V248H132V239H68V248H34z', GLASS), fill('M48 82Q105 91 162 82L156 206Q155 219 143 219H67Q55 219 54 206z', '#f0df83'), line('M43 86Q100 95 157 86L151 210Q150 223 138 223H62Q50 223 49 210z', 3), line('M88 92h24', 3), line('M37 79H163', 2.5),
    fill('M39 235H73V244H39zM137 235H171V244H137z', '#ee6a2b'), line('M37 238H66M134 238H163', 3),
    text('TERRE', 62, 131, 16, { a: 'start', w: 42, c: '#d9541e' }), text("D'HERMÈS", 72, 145, 16, { a: 'start', w: 66, c: '#d9541e' }), text('EAU INTENSE', 100, 164, 10, { w: 58, b: 700, c: '#4a3020' }), text('VÉTIVER', 100, 176, 10, { w: 38, b: 700, c: '#4a3020' })],
  // 오 드 네롤리 도레: 버섯처럼 챙이 있는 검은 둥근 뚜껑, 아래로 좁아지는 길쭉한 샛노란 병, 돋을새김한 둥근 표시
  'neroli-dore': [
    shape('M73 34C73 19 84 12 100 12S127 19 127 34H131Q135 34 135 39T131 44H127L121 66H79L73 44H69Q65 44 65 39T69 34z', BLACK), line('M83 22L80 31M117 22L120 31M76 44H124', 3.5, HI), line('M86 50V60', 3, HI),
    shape('M80 66V73H68Q59 73 59 82L64 240Q64 248 72 248H128Q136 248 136 240L141 82Q141 73 132 73H120V66z', '#e3d022'), fill('M75 84H135L131 236H79z', '#f7ec5c'), fill('M77 196H133L131 236H79z', '#c3ae17'), line('M69 84L74 236H126L131 84', 3),
    line(oval(100, 117, 20), 3, '#a8960f'), line(oval(100, 117, 14), 2, '#a8960f'), line('M100 117h.1', 9, '#a8960f'), text('Eau de', 100, 214, 11, { w: 30, c: PAPER, b: 700 }), text('néroli doré', 100, 227, 11, { w: 43, c: PAPER, b: 700 })],
  'arancia-di-capri': blu('ARANCIA', 'di CAPRI', '#e4662c'),
  'bergamotto-di-calabria': blu('BERGAMOTTO', 'di CALABRIA', '#7f9f1c'),
  // 만다리노 디 시칠리아: 같은 파란 뚜껑이지만 병이 짙은 초록으로 비치고 바닥만 파랗다
  'mandarino-di-sicilia': parma('#2a3aa6', '#2f8a7a', '#17665a', '#1f3f8f', [parmaName(NAVY), text('Blu Mediterraneo', 100, 170, 9.5, { ...ser, w: 70, i: 1, c: NAVY }), line(shield(177, 5), 3, NAVY), line('M100 178v9', 3, NAVY), text('MANDARINO', 100, 205, 9, { w: 56, b: 700, c: '#d97f14' }), text('di SICILIA', 100, 215, 8, { w: 50, b: 700, c: '#d97f14' })]),
  // 본조르노: 검은 뚜껑, 진한 호박빛 노랑 향수
  buongiorno: parma(BLACK, '#f8dc8a', '#efa81f', '#f7cf63', [parmaName(INK), line(shield(163, 9), 3.5), line('M100 166v11', 3), text('BUONGIORNO', 100, 201, 9, { w: 58, b: 700 }), text('EAU DE PARFUM', 100, 211, 6.5, { w: 46 })]),
  // 콜로니아 에센자: 지금 파는 투명한 연노랑 병, 검은 뚜껑(예전 판은 병까지 검다)
  'colonia-essenza': parma(BLACK, GLASS, '#efe9b4', GLASS, [parmaName(INK), text('COLONIA', 100, 169, 8.5, { w: 38 }), text('ESSENZA', 100, 179, 8.5, { w: 38 }), line(shield(188, 9), 3.5), line('M100 191v11', 3)]),
  'musc-ravageur': malle(['MUSC RAVAGEUR'], 'Maurice Roucel'),
  'french-lover': tall('#e3da7c', 106, 72, [sign('Pierre Bourdon', 122, 156), text('FRENCH LOVER', 100, 143, 18, { w: 116, c: '#f0503c' })]),
  'eau-de-magnolia': tall('#f7f7f1', 106, 72, [sign('Carlos Benaïm', 122, 156), text('EAU DE MAGNOLIA', 100, 143, 17, { w: 120, c: '#f0503c' })]),
  // 더 나이트: 라벨이 훨씬 높고 '밤'을 뜻하는 붉은 아랍 글씨가 크다. 꿀빛 액체
  'malle-the-night': tall('#efb943', 98, 108, [sign('Dominique Ropion', 114, 186), text('الليل', 100, 154, 44, { ...ser, c: '#f0503c' }), text('(THE NIGHT)', 100, 174, 9, { w: 50, b: 700, c: PAPER })]),
  'buly-iris-de-malte': triple({ cap: '#c79b45', body: '#f4f3f8', dark: '#d5d5e2', trim: GOLD, medal: '#e3b84d', trim2: '#b98a2e', ink: '#8e2a20', r: 40 }, 'IRIS DE MALTE', 60),
  'buly-concombre': triple({ cap: '#b8863c', body: '#a6dcb4', dark: '#79bd90', trim: '#4f9a6d', medal: '#f0bf83', trim2: '#d79a55', ink: '#2f5f45', r: 35 }, 'CONCOMBRE', 50),
  'good-girl-gone-bad': kilian(GLASS, '#fffefa', '#b98a48', PAPER, 'Good girl', 'gone Bad'),
  // 롤링 인 러브: 같은 병에 짙은 붉은 액체, 밝은 금색 이름판
  'rolling-in-love': kilian('#e58b86', '#a51322', '#e6c272', '#4a2412', 'Rolling', 'in Love'),
};
