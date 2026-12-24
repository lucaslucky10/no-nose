// 바이레도·톰 포드·이솝·르 라보·조 말론·탬버린즈·논픽션·마르지엘라·클린·필로소피·센녹 두 번째 묶음
import { rect, box, oval, poly, shape, fill, line, text, INK, GLASS, SILVER, BLACK, PAPER } from './kit.mjs';
import { byredo, ford, clean, snug, HI } from './niche.mjs';
import { labo } from './jo-labo.mjs';
import { tam, replica, non } from './seoul.mjs';
import { philo } from './maison.mjs';
export const flat = p => p.flat(Infinity).filter(Boolean);
export const tint = (parts, c) => flat(parts).map(p => p.s ? { ...p, c } : p);                                  // 글자 색만 바꾸기
export const reword = (parts, words) => flat(parts).map(p => p.s in words ? words[p.s] : p);                    // 글자만 바꾸기

// 바이레도 두 줄 이름(모하비 고스트)
export const byredo2 = (a, wa, b, wb, juice) => reword(byredo(a, wa, juice), { [a]: [text(a, 100, 178, 16, { w: wa, b: 500 }), text(b, 100, 195, 16, { w: wb, b: 500 })] });
// 바닐 앙티크 익스트레 드 퍼퓸: 금색 반구 뚜껑, 넓은 테를 두른 투명한 목, 호박색 액체 밑으로 두껍게 남은 맑은 바닥, 유리에 바로 찍은 흰 글자
export const vanille = [
  shape('M69 69H131V84H69z', GLASS, 5), shape(box(82, 118, 166, 9), GLASS), fill('M51 81H159V193Q105 202 51 193z', '#e5911f'), fill('M51 81H63V195L51 193z', '#cc7212'), fill('M147 81H159V193L147 195z', '#cc7212'),
  shape('M66 60V46C66 24 81 12 100 12S134 24 134 46V60z', '#c59c4c'), line('M77 52V43C77 34 82 27 89 23', 3.5, '#f1dca4'), snug(61, 60, 78, 9, 4, GLASS),
  line('M44 197Q100 206 156 197', 4), line('M50 238Q100 244 150 238', 2.5),
  text('BYREDO', 100, 117, 10, { w: 42, c: PAPER }), text('VANILLE', 100, 143, 15, { w: 66, c: PAPER }), text('ANTIQUE', 100, 160, 15, { w: 66, c: PAPER }), text('EXTRAIT DE PARFUM', 100, 184, 6, { w: 56, c: PAPER })];

// 블랙 오키드: 세로 골이 촘촘한 검은 병, 둥근 긴 뚜껑, 목에 맨 금색 끈, 금색 네모 라벨
export const flutes = [[8, 131], [17, 96], [26, 99], [35, 104], [44, 114]].map(([d, y]) => d < 30 ? `M${100 - d} ${y}V144M${100 + d} ${y}V144M${100 - d} 217V238M${100 + d} 217V238` : `M${100 - d} ${y}V238M${100 + d} ${y}V238`).join('');
export const orchid = [
  shape('M86 88H114C142 91 157 106 157 130V236q0 12-12 12H55q-12 0-12-12V130C43 106 58 91 86 88z', BLACK), line(flutes, 2.5, '#6d6679'),
  shape('M83 70V29Q83 12 100 12T117 29V70z', BLACK, 5), line('M92 28V62M101 25V62', 2.5, HI), snug(79, 68, 42, 6, 3, BLACK), snug(81, 76, 38, 11, 1, '#d8ab4a', 3.5),
  line('M96 93V124M105 93V118', 8.5), line('M96 80V124M105 80V118', 4, '#e9c469'),
  snug(71, 149, 58, 62, 0, '#c9973a'), fill(poly([76, 145], [120, 145], [90, 207], [76, 207]), '#e6bf66'), line(rect(71, 149, 58, 62), 4),
  text('TOM FORD', 100, 176, 8.5, { w: 42, b: 700 }), text('BLACK ORCHID', 100, 187, 7, { w: 46, b: 700 }), text('EAU DE PARFUM', 100, 203, 5, { w: 32 })];
// 옴브레 레더: 뚜껑까지 새까만 낮은 원통, 앞면에 눌러 새긴 네모 테와 흰 글자
export const ombre = [
  shape(box(12, 92, 90, 4), BLACK), line('M66 22V90', 4, HI), shape(box(102, 156, 146, 9), BLACK), line('M33 114Q100 120 167 114', 2, '#6d6679'), line('M30 128V226', 2.5, HI),
  line(box(143, 126, 76, 2), 2.5, HI), text('TOM FORD', 100, 180, 18, { w: 80, b: 700, c: PAPER }), text('OMBRÉ LEATHER', 100, 198, 12, { w: 94, b: 500, c: PAPER })];
// 누아르 익스트림: 병과 너비가 같은 금색 주름 뚜껑, 납작하고 넓은 짙은 갈색 각병, 금색 글자
export const noir = [
  shape(rect(16, 43, 168, 80, 2), '#ddb458'), fill(rect(50, 43, 26, 80), '#f0d48c'), fill(rect(150, 43, 26, 80), '#b98a34'), line(Array.from({ length: 19 }, (_, i) => `M${23.5 + i * 8.5} 48V119`).join(''), 2.5, '#8a6420'), line(rect(16, 43, 168, 80, 2), 6),
  shape(rect(14, 124, 172, 124, 7), '#35231f'), line('M31 136H169V214q0 18-18 18H49q-18 0-18-18z', 2.5, '#85695f'),
  ...[['TOM FORD', 189, 16, 70], ['NOIR', 204, 16, 34], ['EXTREME', 217, 11, 46]].map(([s, y, z, w]) => text(s, 100, y, z, { w, b: 500, c: '#edc566' }))];

// 이솝 갈색 약병: 어깨가 크게 둥근 원통, 긴 검은 원통 뚜껑, 두꺼운 바닥. c는 [가운데, 옆, 바닥] 유리 색
export const aesop = (c, body) => [
  shape('M74 78H126C145 82 153 98 153 122V240q0 8-8 8H55q-8 0-8-8V122C47 98 55 82 74 78z', c[0]), fill('M74 78C55 82 47 98 47 122V222H61V122C61 104 66 90 84 78z', c[1]), fill('M126 78C145 82 153 98 153 122V222H143V122C143 104 136 90 118 78z', c[1]), fill('M47 222Q100 231 153 222V240q0 8-8 8H55q-8 0-8-8z', c[2]),
  line('M50 221Q100 231 150 221', 4), shape(box(12, 52, 66, 4), BLACK), line('M85 20V68', 3.5, HI), body];
export const printed = (name, w) => [text('Aēsop.', 66, 142, 19, { a: 'start', w: 48, f: 'serif', c: PAPER }), text(name, 66, 173, 13, { a: 'start', w, c: PAPER }), text('Eau de Parfum', 66, 213, 6.5, { a: 'start', w: 38, c: PAPER })];
// 마라케시 인텐스: 병 앞을 덮는 고동색 라벨, 아랍 글씨 자리의 흘림 줄과 흰 이름
export const marrakech = aesop(['#eb9a26', '#c0671a', '#a9500f'], [
  line('M52 104Q100 111 148 104', 2.5), line('M100 80V106', 2.5), snug(59, 119, 82, 96, 3, '#6b4a3c', 3.5),
  text('Aēsop.', 66, 136, 17, { a: 'start', w: 40, f: 'serif', c: PAPER }), line('M67 163c7 4 9-9 13-8s-3 9 3 8 5-7 8-6 0 8 6 6 4-12 7-12 0 13 7 10', 1.8, PAPER),
  text('Marrakech', 66, 181, 11, { a: 'start', w: 51, b: 700, c: PAPER }), text('Intense', 66, 192, 11, { a: 'start', w: 37, b: 700, c: PAPER }), line('M66 205H134', 1.2, PAPER)]);

// 조 말론 코롱 인텐스: 검은 풀빛 유리로 된 길쭉한 각병, 버섯처럼 둥근 은색 뚜껑, 유리에 바로 찍은 글자
export const intense = (a, b) => [
  shape(box(44, 42, 24, 2), SILVER, 5), shape(box(12, 66, 34, 16), SILVER), fill(rect(103, 12, 12, 56), '#5d606a'), fill(rect(77, 17, 11, 24, 5), '#f1f2f4'),
  shape(box(68, 108, 180, 5), '#1f2a18'), fill('M66 80H144V206q0 16-16 16H82q-16 0-16-16z', '#3d5020'), line('M60 78V206q0 16 16 16H124q16 0 16-16V78', 2.5, '#8da06a'), line('M56 236H144', 2, '#8da06a'),
  text('JO MALONE', 100, 146, 12, { w: 66, f: 'serif', c: PAPER }), text('LONDON', 100, 156, 6.5, { w: 26, f: 'serif', c: PAPER }), text(a, 100, 193, 9, { w: 40, f: 'serif', c: PAPER }), text(b, 100, 203, 9, { w: 58, f: 'serif', c: PAPER }), text('COLOGNE INTENSE', 100, 212, 6, { w: 54, c: PAPER })];

// 블루 히노키: 모래 돌을 깎은 듯한 큰 공 뚜껑, 물빛 유리, 짙은 청회색 거울 라벨
export const specks = [[70, 62], [78, 40], [84, 74], [90, 27], [92, 55], [103, 40], [108, 68], [112, 24], [118, 52], [122, 82], [130, 38], [134, 64], [100, 88], [76, 84], [64, 48], [126, 66]].map(([x, y]) => `M${x} ${y}h.1`).join('');
export const hinoki = [
  shape(oval(100, 57, 45), '#d3c1a0'), fill('M136.9 31.2A45 45 0 0 1 81 97.8A52 52 0 0 0 136.9 31.2z', '#b8a27d'), line(specks, 3, '#8f7a57'),
  tint(tam(103, 116, 'BLUE HINOKI', { side: '#9fd3da', pane: '#d8eff1', juice: '#b5e2e6', paper: '#45606b' }), '#e4f0f1')];
// 펌키니: 은빛 네모 뚜껑, 투명 유리, 빛이 비스듬히 지나가는 은색 거울 라벨
export const pumkini = [
  shape(box(12, 86, 66, 2), '#cfd1d8'), fill(rect(110, 12, 38, 66), '#b7bac4'), line('M62 19V70', 3, PAPER), line('M84 82h32', 5),
  tam(86, 122, 'PUMKINI', { side: GLASS, pane: '#f2f6f5', juice: '#e6ebea', paper: '#c5c8d0' }), fill(poly([108, 96], [138, 96], [98, 163], [68, 163]), '#e9ebef')];

// 논픽션 새 라벨: 네모와 반원 스티커가 따로 붙는다. 젠틀 나잇은 네모가 위, 네롤리 드림은 뒤집힌 반원이 위
export const card = (y, a, wa, b, wb) => [line(`M82 ${y + 57}H67.500V${y + 4.5}h65v52.500h-14.500`, 1.5), text(a, 100, y + 19, 13.5, { w: wa, f: 'serif', b: 500 }), text(b, 100, y + 32, 13.5, { w: wb, f: 'serif', b: 500 }), text('100ml — 3.4fl', 100, y + 44, 8, { w: 54, f: 'serif' }), text('Perfume', 100, y + 59.5, 9, { w: 32, f: 'serif' })];
export const arch = (cy, r, s) => [...'NONFICTION'].map((c, i) => { const d = (i - 4.5) * 18.8, t = d * Math.PI / 180; return text(c, +(100 + r * Math.sin(t)).toFixed(1), +(cy - s * r * Math.cos(t)).toFixed(1), 10.5, { f: 'serif', r: Math.round(s * d) }); });
export const gentle = non([63, 96, 'h74v63h-74zm0 113v-7a37 37 0 0 1 74 0v7z'], '#e8e8c2', [card(96, 'GENTLE', 52, 'NIGHT', 44), arch(202, 26, 1)]);
export const neroli = non([63, 97, 'h74v5a37 37 0 0 1-74 0zm0 48h74v63h-74z'], '#f6efa9', [card(145, 'NEROLI', 50, 'DREAM', 48), arch(102.5, 32, -1)]);

// 퓨어 그레이스: 맑은 유리, 은색 테를 두른 흰 라벨에 겹쳐 쓴 pure grace
export const ser = { f: 'serif' };
export const pure = flat(philo('#f3f7f8', 'frame', [snug(66, 119, 68, 94, 0, PAPER, 2),
  text('pure', 126, 139, 12, { ...ser, w: 21, a: 'end' }), text('grace', 100, 157, 24, { ...ser, w: 54 }), line('M74 171h52M79 177h42', 1.4), text('eau de parfum', 100, 193, 7, { ...ser, w: 34, b: 700 }), text('philosophy', 100, 207, 9, { ...ser, w: 38 })])).flatMap(p => p.f === 'frame' ? snug(60, 113, 80, 106, 0, '#b4b8c2', 3.5) : p);

// 솝 클린 솝: 뿌연 유리에 하늘색 공 뚜껑, 앞면을 채운 하늘색 라벨과 두꺼운 흰 글자
export const soap = [
  shape(oval(100, 51, 39), '#8fc0e8'), fill('M141 42A38 38 0 0 1 76 76A48 48 0 0 0 141 42z', '#6c9fd0'), line('M75 44Q79 30 92 25', 4, PAPER), line('M86 92h28', 5),
  shape(rect(23, 97, 154, 151, 5), '#dbe7df'), snug(36, 109, 128, 127, 1, '#8fcbea', 3),
  [['SOAP', 68], ['CLEAN', 86], ['SOAP', 68]].map(([s, w], i) => text(s, 100, 137 + i * 20, 24, { w, b: 900, c: PAPER })), text('SENNOK', 100, 215, 9, { w: 36, b: 900, c: PAPER }), text('PERFUME', 100, 223, 5.5, { w: 22, c: PAPER })];
// 센녹 솔리드 퍼퓸: 손가락만 한 스틱. 레몬비누는 뚜껑을 닫은 하늘색 통
export const lemon = [
  shape('M50 40Q50 12 78 12H122Q150 12 150 40V234q0 14-14 14H64q-14 0-14-14z', '#a5cff0'), fill('M143 21Q150 29 150 40V234q0 9-7 12z', '#7fb0de'), line('M50 112H150', 4), line('M62 98V42Q62 28 74 25', 4, PAPER),
  text('SENNOK', 100, 72, 11, { w: 46, b: 900 }), text('LEMON', 100, 154, 22, { w: 74, b: 900 }), text('BINU', 100, 173, 22, { w: 56, b: 900 }), text('SENNOK', 100, 210, 10, { w: 42, b: 900 }), text('SOLID PERFUME', 100, 219, 6, { w: 42 }), text('0.24 oz. / 7g', 100, 227, 6, { w: 32 })];
// 바닐라파크: 하얀 스틱을 열어 크림색 고체가 솟은 모습, 옆에 세워 둔 뚜껑
export const white = '#f1f3ee', gray = '#d5dad6';
export const vanilla = [
  shape('M25 88V72Q25 58 40 58H72Q87 58 87 72V88z', '#f6e9b8'), shape(rect(22, 84, 68, 50, 2), white), fill(rect(82, 84, 8, 50), gray), shape(rect(17, 131, 78, 26, 4), white), fill(rect(88, 131, 7, 26), gray),
  shape(rect(14, 155, 84, 93, 7), white), fill('M92 155q6 1 6 7v79q0 6-6 7z', gray),
  shape('M106 172Q106 153 125 153H167Q186 153 186 172V241q0 7-7 7H113q-7 0-7-7z', white), fill('M179 157Q186 162 186 172V241q0 6-7 7z', gray),
  text('VANILLA', 55, 183, 15.5, { w: 64, b: 900 }), text('PARK', 55, 197, 15.5, { w: 42, b: 900 }), text('SENNOK', 56, 223, 8.5, { w: 34, b: 900 }), text('SOLID PERFUME', 56, 231, 5.5, { w: 36 }), text('SENNOK', 146, 206, 12, { w: 46, b: 900 })];

export default {
  'gypsy-water': byredo('GYPSY WATER', 108, '#e4ecb8'),
  'mojave-ghost': byredo2('MOJAVE', 62, 'GHOST', 52, '#f5ead2'),
  'super-cedar': byredo('SUPER CEDAR', 108, '#d3e8c6'),
  'oud-immortel': byredo('OUD IMMORTEL', 116, '#f4e780'),
  bibliotheque: byredo('BIBLIOTHÈQUE', 114, '#d6d08c'),
  'la-tulipe': byredo('LA TULIPE', 80, '#eef2b0'),
  'vanille-antique': vanille,
  // 오드 우드: 회갈색 유리와 먹색 뚜껑, 짙은 회색 라벨에 흰 글자
  'oud-wood': ford('OUD', 'WOOD', { glass: '#3b3633', juice: '#5c4f47', cap: '#2e2a2b', in: '#978d85', gold: '#3f4047', ink: PAPER }),
  'neroli-portofino': ford('NEROLI', 'PORTOFINO', { glass: '#0b6f70', juice: '#17a09f', cap: '#0a5558', in: '#6fd0c8', gold: '#edc268', ink: INK }),
  // 만다리노 디 아말피: 뚜껑까지 비치는 하늘빛 유리
  'mandarino-di-amalfi': [ford('MANDARINO', 'DI AMALFI', { glass: '#8fe3ef', juice: '#45c7de', cap: '#4fb6dc', in: INK, gold: '#e0c98c', ink: INK }), fill(box(35, 34, 51), '#c4f1f8'), line('M83 35V82M117 35V82', 2.5)],
  // 상탈 블러쉬: 투명 유리, 짙은 갈색 뚜껑과 라벨, 살구빛 액체
  'santal-blush': [ford('SANTAL', 'BLUSH', { glass: GLASS, juice: '#f3cf92', cap: '#43261d', in: INK, gold: '#43261d', ink: '#f3d9a4' }), line('M46 31H154M74 42V78', 3, '#a98468')],
  'black-orchid': orchid, 'ombre-leather': ombre, 'noir-extreme': noir,
  'marrakech-intense': marrakech,
  'aesop-hwyl': aesop(['#e08a1e', '#b3601d', '#8a4519'], printed('Hwyl', 23)),
  'aesop-karst': aesop(['#a9682f', '#7c431c', '#5f3114'], [printed('Karst', 26), line('M124 82L131 212', 2.5, '#5f3114')]),
  'the-noir-29': labo('THÉ NOIR', '29', '#dfe2a4'),
  'cypress-grapevine': intense('CYPRESS', '& GRAPEVINE'),
  'blue-hinoki': hinoki, pumkini,
  'gentle-night': gentle, 'neroli-dream': neroli,
  'bubble-bath': replica('Bubble Bath', '#b5e8cf', 46), 'afternoon-delight': replica('Afternoon Delight', '#f5e08a', 66),
  // 쿨 코튼: 퓨어 솝과 같은 병에 청록 테 라벨
  'cool-cotton': reword(clean['pure-soap'], { 'PURE SOAP': text('COOL COTTON', 85, 191, 8.5, { w: 58, b: 700 }) }).map(p => p.f === '#57a8de' ? { ...p, f: '#2fb0b8' } : p),
  'pure-grace': pure,
  'sennok-clean-soap': soap, 'sennok-lemon-soap': lemon, 'sennok-vanilla-park': vanilla,
};
