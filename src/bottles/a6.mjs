// 메종 크리벨리, 나오미 굿서, 이스뜨와 드 퍼퓸, 아카카파, 솔 데 자네이루, 로얄워터, 본투스탠드아웃, 호텔도슨, 이니시오, 트루동, 아틀리에 데 조르, 시로, 노암, 로브제, 몰튼 브라운, 더 세븐 버츄즈, 오몬드 제인, 오르토 파리시, 밀러 해리스, 메종 21G, 니콜라이, 플러, 펜할리곤스, 나소마토, 프레쉬, 랑트로피스트, 꼼데가르송, 27 87, 아틀리에 코롱, 로라 메르시에
import { rect, box, oval, poly, shoulder, shape, fill, line, text, INK, GLASS, SILVER, GOLD, BLACK, PAPER } from './kit.mjs';
import { snug, HI, turn } from './niche.mjs';
const S = 'serif', BR = '#9a6f1c';
const on = (f, c, w = 3) => [fill(f(5, -4), c), line(f(0, 0), w)];                      // 작은 조각: 색을 먹선에 맞춘다(색 판이 밀리는 만큼 미리 되돌린다)
const petal = (x, y, l, w, a) => (dx = 0, dy = 0) => { const at = turn(x + dx, y + dy, a), p = (u, v) => at(u, v).join(' '); return `M${p(0, 0)}Q${p(l / 2, -w)} ${p(l, 0)}Q${p(l / 2, w)} ${p(0, 0)}z`; }; // 잎·꽃잎 한 장
const rays = (n, cx, cy, r1, r2, from = 0) => Array.from({ length: n }, (_, i) => { const a = from + i * 2 * Math.PI / n, c = Math.cos(a), s = Math.sin(a), k = i % 2 ? 0.86 : 1; return `M${(cx + r1[0] * c).toFixed(1)} ${(cy + r1[1] * s).toFixed(1)}L${(cx + r2[0] * k * c).toFixed(1)} ${(cy + r2[1] * k * s).toFixed(1)}`; }).join('');

// 메종 크리벨리 이리스 말리칸: 회색 원통 뚜껑, 병을 두른 흰 라벨, 금빛 액체와 두꺼운 맑은 바닥
const iris = [
  shape(box(12, 56, 60, 3), '#74777e'), fill(rect(84, 12, 13, 60), '#b4b6bc'), line('M80 72v7M120 72v7', 4),
  shape(rect(49, 80, 102, 168, 6), GLASS), fill(rect(49, 92, 102, 120), '#efbf66'), line('M51 92h98M51 212q49 9 98 0', 3), line('M100 194v15', 3),
  shape(rect(49, 104, 102, 88), PAPER, 4.5),
  text('Iris', 58, 126, 17, { f: S, w: 25, a: 'start', b: 700 }), text('Malikhān', 58, 142, 17, { f: S, w: 62, a: 'start', i: 1 }), text('EAU DE PARFUM', 58, 155, 6, { w: 42, a: 'start', c: '#d0562c', b: 700 }), text('Maison Crivelli', 144, 183, 9, { f: S, w: 56, a: 'end', i: 1 })];

// 나오미 굿서 뉘 드 바켈리트: 두 줄 유리 목, 연둣빛 노란 액체, 자줏빛 갈색 종이 라벨
const bakelite = [
  shape(rect(76, 12, 48, 58, 4), BLACK), line('M88 20v42', 4.5, HI), shape('M85 71q4 9-1 18h32q-5-9-1-18z', GLASS, 4.5), line('M95 72v15M105 72v15', 2.5),
  shape(rect(40, 90, 120, 158, 11), '#e7e39f'), fill('M51 90h98q11 0 11 13H40q0-13 11-13z', '#bcb65c'), fill(rect(40, 232, 120, 16, 7), '#bcb65c'), line('M50 100q50 8 100 0v128q0 6-6 6H56q-6 0-6-6z', 3),
  shape(rect(64, 116, 72, 98), '#94695a', 4),
  text('NUIT', 100, 142, 13, { f: S, w: 28, c: PAPER, b: 700 }), text('DE BAKÉLITE', 100, 157, 10, { f: S, w: 56, c: PAPER, b: 700 }), text('Eau de PARFUM', 100, 175, 7, { f: S, w: 42, c: PAPER }), line('M98 190v15M102 190v15', 1.8, PAPER)];

// 이스뜨와 드 퍼퓸 1725: 가늘고 긴 검은 뚜껑에 세로 글씨, 앞면을 꽉 채운 큰 흰 글자
const casanova = [
  shape(rect(82, 12, 36, 76, 3), BLACK), text('HISTOIRES de PARFUMS', 102.5, 50, 7, { f: S, w: 66, r: -90, c: PAPER }),
  shape(shoulder(90, 126, 158, 22, 7), GLASS), fill('M39 116q0-18 20-18h82q20 0 20 18v120H39z', '#e9cf5f'), line('M42 236h116', 3), line('M50 104q50 7 100 0', 3),
  text('HIST', 100, 154, 51, { f: S, w: 92, c: PAPER, b: 700 }), text('OIRES', 100, 193, 45, { f: S, w: 98, c: PAPER, b: 700 }), text('de', 100, 203, 11, { f: S, w: 11, c: PAPER, i: 1, b: 700 }), text('PARFUMS', 100, 228, 32, { f: S, w: 100, c: PAPER, b: 700 })];

// 아카카파 화이트 모스: 바닥이 살짝 넓은 맑은 각병, 은색 뚜껑, 하얀 라벨
const moss = [
  shape(rect(76, 12, 48, 60, 2), SILVER), fill(rect(86, 12, 10, 60), '#f4f5f7'), fill(rect(108, 12, 14, 60), '#565963'),
  shape('M34 76h132l4 166q0 6-6 6H36q-6 0-6-6z', GLASS), fill('M43 88h114l3 134q-60 7-120 0z', '#f0f5f1'), line('M43 88q57 8 114 0l3 134q-60 7-120 0zM32 240h136', 3), line('M100 78v24', 3),
  shape(rect(56, 103, 88, 106), PAPER, 3),
  text('ACCA KAPPA', 100, 125, 11, { w: 72, b: 700 }), text('dal 1869', 100, 136, 8.5, { f: S, w: 28, i: 1 }), text('Muschio Bianco', 100, 183, 8.5, { w: 58, b: 700 }), line('M68 188h64', 1.8), text('ACQUA DI COLONIA', 100, 199, 7.5, { w: 66, b: 700 })];

// 솔 데 자네이루 62: 병의 셋째쯤 되는 크고 흰 뚜껑, 호박색 액체, 흰 타원 띠 속의 큰 62
const cheirosa = [
  shape('M63 26q0-14 14-14h46q14 0 14 14l2 76H61z', '#fbf4ee'), fill('M118 12h5q14 0 14 14l2 76h-15z', '#e4d6cd'), line(oval(100, 53, 15, 12), 2.5, '#d5c5bb'), line('M91 53q9-9 18 0', 2.5, '#d5c5bb'),
  shape('M65 102h70v124q0 22-22 22H87q-22 0-22-22z', '#f5aa2c'), fill('M65 102h12v140q-12-4-12-16z', '#dc7f17'), fill('M66 232q34 9 68 0q-3 16-21 16H87q-18 0-21-16z', '#dc7f17'), line(rect(73, 111, 54, 112, 27), 3, '#fff6e2'),
  text('SOL DE', 100, 131, 8.5, { f: S, w: 25, c: '#fff6e2', b: 700 }), text('JANEIRO', 100, 141, 8.5, { f: S, w: 34, c: '#fff6e2', b: 700 }), text('62', 100, 187, 48, { f: S, w: 46, c: '#fffaf0', b: 700 }), text('CHEIROSA', 100, 203, 7, { w: 32, c: '#fff6e2', b: 700 })];

// 로얄워터 안티프리즈: 병만큼 긴 은색 뚜껑, 뿌연 유리 네모 기둥, 왕관이 찍힌 흰 라벨
const antifreeze = [
  shape(rect(69, 12, 62, 84, 4), SILVER), fill(rect(82, 12, 11, 84), '#f6f7f8'), fill(rect(109, 12, 13, 84), '#5d606a'),
  shape(rect(60, 99, 80, 149, 6), '#dfe6e3'), fill(rect(68, 108, 64, 124, 4), '#eef2ee'), line('M62 236h76', 3), line('M100 198v26', 3),
  shape(rect(71, 113, 58, 80), PAPER, 3.5), ...on((x, y) => poly([91 + x, 133 + y], [89 + x, 123 + y], [95 + x, 128 + y], [100 + x, 120 + y], [105 + x, 128 + y], [111 + x, 123 + y], [109 + x, 133 + y]), BLACK, 1.5),
  text('Antifreeze', 100, 154, 11.5, { f: S, w: 44, b: 700 }), line('M97 164h6M79 182h12M109 182h12', 1.8)];

// 본투스탠드아웃 더티 라이스: 백자처럼 하얀 병. 넓은 원판에서 잘록해지는 실패 모양 뚜껑, 빨간 글자
const RED = '#cf1f2e';
const rice = [
  shape('M44 12h112q4 0 4 4v7q0 5-6 7q-28 9-28 38v12q0 5 4 6l24 6q6 2 6 8v142q0 6-6 6H46q-6 0-6-6V100q0-6 6-8l24-6q4-1 4-6V68q0-29-28-38q-6-2-6-7v-7q0-4 4-4z', '#fbf8f3'),
  fill('M150 91l4 1q6 2 6 8v142q0 6-6 6h-9V90zM117 66q2-26 34-36q9-3 9-8v2q0 5-6 7q-28 9-28 38v14h-9z', '#dcd5cc'), line('M43 27q57 7 114 0', 3), line('M75 83h50', 3.5),
  text('BORNTOSTANDOUT', 100, 128, 7, { w: 46, c: RED, b: 700 }), text('DIRTY RICE', 100, 160, 30, { w: 92, c: RED, b: 700 }), text('EAU DE PARFUM', 100, 228, 7, { w: 38, c: RED, b: 700 })];

// 호텔도슨 레이트 체크아웃: 옆 모서리를 계단처럼 깎은 크리스털 병, 굵은 검은 뚜껑, 겹테 라벨
const dawson = [
  shape(rect(67, 12, 66, 88, 4), BLACK), line('M80 21v64', 4.5, HI), line('M70 91h60', 2.5, HI),
  shape('M66 103h68l8 12h10l12 13v90l-10 9v21H46v-21l-10-9v-90l12-13h10z', GLASS), fill('M60 121h80v102H60z', '#f4f3e6'),
  line('M58 115h84M60 117v107h80V117M48 118v106M152 118v106M42 128v88M158 128v88M46 228h108', 2.5), line('M50 240l8-7 8 7 9-7 8 7 9-7 8 7 8-7 9 7 8-7 9 7 8-7 8 7', 2.5),
  shape(rect(67, 127, 66, 88), '#e6e2ea', 3.5), line(rect(71.5, 131.5, 57, 79), 2),
  text('HOTEL DAWSON', 100, 146, 7, { f: S, w: 46, b: 700 }), fill(oval(100, 167, 4.5, 6) + oval(110, 167, 4.5, 6) + oval(100, 181, 4.5, 6) + oval(110, 181, 4.5, 6), INK), text('LATE CHECKOUT', 100, 204, 6.5, { f: S, w: 45, b: 700 })];

// 이니시오 사이드 이펙트: 통째로 보라색인 무광 각병, 병만큼 넓은 납작 뚜껑, 금색 마름모판
const PU = '#4a2d72', PL = '#a48cc6';
const dia = r => (x = 0, y = 0) => poly([100 + x, 156 - r + y], [100 + r + x, 156 + y], [100 + x, 156 + r + y], [100 - r + x, 156 + y]);
const side = [
  shape(rect(76, 48, 48, 30), '#33204f'), shape(rect(37, 12, 126, 36, 4), PU), fill(rect(152, 12, 11, 36, 3), '#765a9e'), line('M47 21h92', 3, PL),
  shape(rect(33, 78, 134, 170, 7), PU), fill('M156 78h4q7 0 7 7v156q0 7-7 7h-4z', '#765a9e'), line('M44 92v140', 3, PL),
  ...on(dia(43), '#efdc96', 4), line(dia(33)(), 2.5, BR), line(dia(19)(), 2.5, BR), line('M100 129v12M100 171v12M73 156h12M115 156h12', 2.5, BR), line(oval(100, 156, 5), 2.5, BR)];

// 트루동 메디: 세로 골이 난 암녹색 뚜껑, 어깨가 비스듬한 원통, 테 두른 흰 라벨에 금색 이름
const medie = [
  shape(rect(58, 12, 84, 76, 5), '#434f1e'), fill(rect(70, 12, 10, 76), '#76863a'), line('M68 17v66M78 17v66M89 17v66M100 17v66M111 17v66M122 17v66M132 17v66', 2.5, '#a3b05e'),
  shape('M64 91h72q3 8 15 12q15 5 15 14v121q0 10-10 10H44q-10 0-10-10V117q0-9 15-14q12-4 15-12z', GLASS), fill('M34 117h132v106q-66 9-132 0z', '#eef0ae'), line('M36 117q64 8 128 0M36 223q64 9 128 0', 3), line('M100 93v26', 3),
  shape(rect(64, 137, 72, 62), '#f1eff0', 4), line(rect(69, 142, 62, 52), 1.6, '#a8a5ad'),
  text('TRVDON', 100, 164, 12, { f: S, w: 44, b: 700 }), line('M95 170q5 4 10 0', 1.8), text('MÉDIE', 100, 184, 9.5, { w: 28, c: '#bf8a1e', b: 700 })];

// 아틀리에 데 조르 룬 펠린: 위가 벌어진 검은 모난 뚜껑, 둥근 병에 라벨에서 뻗는 햇살 홈, 떠다니는 금박
const FG = '#a06c06';
const lune = [
  shape('M66 15q34-6 68 0l-3 22-14 19v12H83V56L69 37z', BLACK), line('M84 20l5 32M116 20l-5 32', 3, HI),
  shape('M83 71h34q6 9 23 15q23 9 23 54q0 60-15 90q-8 18-25 18H77q-17 0-25-18q-15-30-15-90q0-45 23-54q17-6 23-15z', GLASS), fill('M60 90h80q23 9 23 50q0 50-11 80q-52 9-104 0q-11-30-11-80q0-41 23-50z', '#f4c41d'),
  line('M61 90q39 8 78 0M49 223q51 10 102 0', 3), line(rays(26, 100, 154, [30, 36], [55, 57]), 3, FG), line('M56 116h.1M72 104h.1M134 112h.1M148 146h.1M50 168h.1M62 200h.1M140 192h.1M120 212h.1M88 214h.1', 4, PAPER),
  ...snug(77, 126, 46, 56, 0, BLACK), line(rect(80.5, 129.5, 39, 49), 1.8, '#d9ae4c'), text('ATELIER', 100, 143, 7, { w: 28, c: '#f1d58e' }), text('LUNE', 100, 154, 7.5, { w: 21, c: PAPER, b: 700 }), text('FÉLINE', 100, 162, 7.5, { w: 27, c: PAPER, b: 700 }), text('DES ORS', 100, 173, 7, { w: 28, c: '#f1d58e' })];

// 시로 사봉: 새하얀 가는 원통, 한 치수 좁은 긴 뚜껑, 가운데로 세로로 내려온 글자
const shiro = [
  shape(rect(74, 12, 52, 82, 5), '#fdfcf9'), fill(rect(114, 12, 12, 82, 5), '#d9d8d6'), shape(rect(68, 97, 64, 151, 8), '#f6f5f1'), fill(rect(119, 97, 13, 151, 6), '#d9d8d6'),
  text('SHIRO', 95.5, 138, 14, { w: 46, r: 90, b: 700 }), text('FRAGRANCE', 97.5, 186, 7, { w: 38, r: 90 }), text('SAVON', 100, 223, 7, { w: 20, b: 700 }), text('EAU DE PARFUM', 100, 233, 6, { w: 34 })];

// 노암 아메리칸 런드리: 커다란 금색 구슬 뚜껑, 맑은 원통, 유리에 바로 찍은 금색 글자와 줄무늬 원
const noam = [
  shape(oval(100, 49, 39, 37), '#d4a02c'), fill('M66 62q38 22 78-2q-10 26-39 26T66 62z', '#a4720f'), line('M74 42q4-15 18-18', 5, '#fff0bd'), ...snug(80, 86, 40, 8, 0, '#d4a02c', 4),
  shape(rect(45, 94, 110, 154, 7), GLASS), fill('M45 104h110v116q-55 11-110 0z', '#f6f3df'), line('M47 104h106M47 220q53 11 106 0', 3),
  text('Noam', 100, 120, 9, { w: 24, c: BR, b: 700 }), text('American', 100, 142, 20, { w: 78, c: BR, b: 700 }), text('Laundry', 100, 160, 20, { w: 66, c: BR, b: 700 }), fill(oval(105, 177, 15), '#c08c22'), line('M101 175h13M101 182h14M88 189h23', 3, '#f6f3df'), line('M91 175h.1M95 181h.1M90 182h.1', 3, '#f6f3df'), text('04', 100, 208, 8.5, { c: BR, b: 700 })];

// 로브제 델포이: 금이 간 흰 돌 구슬 뚜껑, 어깨가 크게 둥근 청록 유리병, 좁고 긴 흰 글자
const delphes = [
  shape(oval(100, 49, 39, 37), '#f0eee8'), line('M80 18l5 9-9 8-11 1M85 27l11-3 3-11M96 24l9 6 12-5 3-8M105 30l1 10-12 4-9-6 0-11M76 35l1 11-14 6M77 46l10 4 7-6M106 40l12 3 5-10-6-8M123 33l12-1M118 43l4 11 15-1M87 50l-3 11-13 3-7-4M94 44l10 8 14-9M104 52l-2 12 10 5 10-6 0-9M84 61l9 7 9-4M71 64l3 11M93 68l-3 14M112 69l-1 14M122 63l9 5', 2.2), line('M79 28l3 5M99 34l-3 6M124 26l-4 4M87 53l5 3M110 47l4 5M97 59l3 4M118 60l-4-3M80 57l-3 5', 1.6),
  line('M84 87h32', 5), shape(shoulder(91, 120, 157, 46, 9), '#1f86a5'), fill('M44 120q4-29 42-29h-2q-28 8-28 46v98H40v-98z', '#14617c'), fill('M40 226h120v13q0 9-9 9H49q-9 0-9-9z', '#14617c'), line('M57 107q43 9 86 0M42 228q58 7 116 0', 3), line('M146 122v84', 3.5, '#7cc4d8'),
  text('DELPHES', 100, 163, 30, { w: 58, c: PAPER, b: 700 }), text("L'OBJET", 100, 216, 13, { w: 40, c: PAPER, b: 700 })];

// 몰튼 브라운 리차지 블랙 페퍼: 갈색 유리구슬, 넓은 은색 어깨통, 그을린 갈색 원통 병
const pepper = [
  shape('M72 70a37 37 0 1 1 56 0z', '#7a3b16'), fill('M72 66q34 12 62-14q-1 12-7 18H73z', '#4d210b'), line('M77 42q4-13 17-17', 5, '#e2a46c'),
  shape(rect(40, 70, 120, 68, 3), '#aeb1b8'), fill(rect(52, 70, 26, 68), '#eceef0'), fill(rect(138, 70, 22, 68), '#6b6e77'),
  shape(rect(40, 142, 120, 106, 6), '#3a2823'), fill(rect(68, 142, 74, 106), '#6b3d24'), fill(rect(82, 142, 46, 106), '#8a5230'), line('M44 224q56 9 112 0', 3), line('M51 152v60', 3, HI),
  text('MOLTON BROWN', 100, 115, 13, { f: S, w: 92, b: 700 }), text('LONDON', 100, 126, 7, { f: S, w: 28 }), text('RE-CHARGE BLACK PEPPER', 100, 162, 7, { w: 88, c: PAPER, b: 700 })];

// 더 세븐 버츄즈 바닐라 우즈: 분홍 바탕에 초록 잎과 노란 바닐라꽃을 그린 라벨, 검은 원통 뚜껑
const GRN = '#2f6b45';
const woods = [
  shape(rect(69, 12, 62, 64, 2), BLACK), line('M82 20v48', 4.5, HI),
  shape(rect(35, 79, 130, 169, 5), GLASS), fill(rect(35, 88, 130, 150), '#f7dccb'), shape(rect(45, 89, 110, 149), PAPER, 3.5), ...snug(53, 112, 94, 94, 0, '#e987c9', 3.5),
  line('M116 114L92 152 70 204M60 116l-4 34M56 170l26-22', 5, INK), [petal(90, 152, 38, 11, -112), petal(92, 158, 34, 10, 10), petal(78, 176, 24, 9, 175), petal(94, 172, 36, 9, 58), petal(116, 194, 28, 8, 5)].map(p => on(p, GRN, 2.5)),
  [[-95, 27], [-28, 24], [35, 22], [100, 28], [160, 25], [215, 22]].map(([a, l]) => on(petal(122, 148, l, 6.5, a), '#fbf0a6', 2.5)), ...on((x, y) => oval(122 + x, 149 + y, 4.5), '#e8b52b', 2),
  text('VANILLA WOODS', 100, 106, 11, { f: S, w: 82 }), line('M54 213h92', 1.6), text('THE 7 VIRTUES', 100, 229, 11, { f: S, w: 70 })];

// 오몬드 제인 우먼: 넓적한 금색 마개와 겹고리 목, 샛노란 액체가 찬 두꺼운 각병
const ormonde = [
  shape(rect(57, 12, 86, 26, 4), '#e4c88b'), fill(rect(66, 12, 16, 26), '#f8ebc8'), ...snug(74, 38, 52, 10, 3, '#cfa95c'), ...snug(79, 48, 42, 8, 0, '#a57f36'), ...snug(70, 56, 60, 11, 3, '#e4c88b'),
  shape(rect(22, 70, 156, 178, 5), GLASS), fill('M40 82h120v140H40z', '#f3d126'), line('M40 82q60 9 120 0v140H40zM24 72l16 11M176 72l-16 11M40 222l-15 24M160 222l15 24', 3), line('M100 72v30', 3),
  text('ORMONDE JAYNE', 100, 142, 15, { f: S, w: 104, c: '#6d4d0b', b: 700 }), text('ORMONDE WOMAN', 100, 180, 9.5, { f: S, w: 74, c: '#6d4d0b', b: 700 }), text('EAU DE PARFUM', 100, 191, 6.5, { f: S, w: 42, c: '#6d4d0b' }), text('CREATED IN LONDON', 100, 214, 6.5, { f: S, w: 52, c: '#6d4d0b' })];

// 오르토 파리시 메가마레: 돌처럼 거친 회녹색 뚜껑, 어깨가 둥근 유리병 속 잿빛 액체, 옆으로 치우쳐 감긴 가죽빛 띠
const mega = [
  shape('M70 19q30-9 60 0v72q-30 9-60 0z', '#87917c'), fill('M70 19q30-9 60 0q-30 10-60 0z', '#c0bcae'), line('M71 20q29 9 58 0', 3), line('M80 38l3 6M96 46l-3 7M112 36l2 7M121 54l-3 5M84 66l4 5M104 64l-3 8M118 76l3 6M92 84l3 3M78 54v4', 2.5, '#5a6450'),
  shape('M82 96h36v7q38 7 40 48v89q0 8-8 8H50q-8 0-8-8v-89q2-41 40-48z', GLASS), fill('M84 110q-30 8-32 44l7 60q1 9 10 9h62q9 0 10-9l7-60q-2-36-32-44z', '#77748a'), line('M84 111q-30 8-32 43l7 60q1 9 10 9h62q9 0 10-9l2.5-22M116 111q25 7 31 36M82 104q18 6 36 0M46 234h108', 3), line('M66 142q4-14 14-19M112 124q22 8 26 24', 3.5, '#c9c7d6'),
  ...snug(108, 148, 50, 17, 0, BLACK, 3.5), ...snug(82, 169, 76, 22, 0, '#dcb98d'), text('MEGAMARE', 118, 184, 10, { w: 58, b: 700 })];

// 밀러 해리스 티 토닉: 넓은 각병 전체에 가는 펜으로 그린 가시 꽃·겹꽃·잎, 허리가 들어간 액체
const TK = '#85884f';
const tonique = [
  shape(rect(69, 12, 62, 69, 2), BLACK), line('M82 20v52', 4.5, HI),
  shape(rect(16, 84, 168, 164, 4), GLASS), fill('M28 95q72 9 144 0q-8 62 2 128q-74 8-148 0q10-66 2-128z', '#eef0b2'), line('M28 95q72 9 144 0q-8 62 2 128q-74 8-148 0q10-66 2-128z', 3),
  line(rays(26, 56, 176, [6, 6], [25, 25]), 1.8, TK), line('M133 109q15-7 20 5q13 4 7 16q7 13-7 17q-6 11-19 5q-13 4-17-8q-11-7-4-18q0-13 13-13z' + 'M133 119q12-4 13 7q4 10-9 11q-12 3-12-8q0-8 8-10zM133 126q6 0 4 6', 2.2, TK), line('M133 153q-2 16-6 30M124 196q4-22 38-30q2 28-38 30q20-10 31-22', 2.2, TK),
  text('Tea', 88, 157, 25, { f: S, w: 35 }), text('Tonique', 96, 179, 25, { f: S, w: 84 }), text('Miller Harris', 96, 207, 15, { f: S, w: 78, b: 700 }), text('PERFUMER LONDON', 96, 216, 6, { w: 54 })];

// 메종 21G 오션 오디세이: 가늘고 높은 네모 기둥, 검은 뚜껑과 금색 테, 아래에서 위로 쓴 이름
const ocean = [
  shape(rect(68, 12, 64, 60, 6), '#2a2f3e'), line('M80 21v42', 4, HI), ...snug(69, 73, 62, 6, 0, GOLD, 3.5),
  shape(rect(68, 80, 64, 168, 5), GLASS), fill(rect(75, 88, 50, 138), '#f4f3d8'), line('M75 88h50v134q0 5-5 5H80q-5 0-5-5z', 3), line('M70 238h60', 2.5),
  text('MAISON 21G', 100, 104, 7, { w: 40, b: 700 }), text('PARIS', 100, 112, 5.5, { w: 15 }), text('OCEAN', 99, 180, 17, { w: 58, r: -90, b: 700 }), text('ODYSSEY', 114, 152, 11, { w: 48, r: -90, b: 700 })];

// 니콜라이 뿌드르 드 머스크 인텐스: 아래에 고리 네 줄을 두른 금색 뚜껑, 네모 병 아래 절반을 덮은 금색 라벨, 동그란 표시
const nicolai = [
  shape(rect(70, 12, 60, 86, 3), '#cf9f45'), fill(rect(82, 12, 14, 86), '#f3dca0'), fill(rect(118, 12, 12, 86), '#996c1f'), line('M70 68h60M70 76h60M70 84h60M70 91h60', 3),
  shape(rect(34, 101, 132, 147, 4), GLASS), fill(rect(43, 111, 114, 126), '#f3e2ab'), line('M43 111q57 7 114 0v126H43z', 3), line('M100 102v13', 3),
  line(oval(100, 139, 21), 2.5), line('M100 132q-9-4-9 4t6 8q3 1 6 0q6-2 6-8t-9-4q0-5 5-6', 2), text('NICOLAÏ', 100, 152, 6.5, { w: 26, b: 700 }),
  ...snug(43, 166, 114, 71, 0, '#cfa24a'), text('POUDRE DE MUSC', 100, 188, 15, { w: 98, b: 700 }), text('INTENSE', 100, 200, 9, { w: 46, b: 700 }), line('M84 213q8-8 16 0t16 0', 2, PAPER), text('EAU DE PARFUM', 100, 231, 7, { w: 72, b: 700 })];

// 플러 바닐라 스킨: 병과 거의 같은 크기의 하얀 둥근 뚜껑, 낮고 통통한 살굿빛 병
const phlur = [
  shape('M43 95L45 32q1-20 20-20h70q19 0 20 20l2 63q0 5-5 5H48q-5 0-5-5z', '#f7f5f2'), fill('M128 12h7q19 0 20 20l2 63q0 5-5 5h-20z', '#d3d0cf'), line('M56 36q1-12 13-13', 3.5, '#c9c5c4'),
  shape('M38 105h124q13 0 13 13v96q0 34-34 34H59q-34 0-34-34v-96q0-13 13-13z', '#c8804f'), fill('M41 118h118v92q0 20-20 20H61q-20 0-20-20z', '#edb690'), line('M29 216q71 18 142 0', 3), line('M36 117q64 8 128 0', 3), line('M100 106v18', 3),
  text('PHLUR', 100, 145, 11, { w: 36, b: 700 }), text('VANILLA', 100, 170, 20, { w: 82, b: 700 }), text('SKIN', 100, 189, 20, { w: 47, b: 700 }), text('EAU DE PARFUM', 100, 207, 7.5, { w: 58 })];

// 펜할리곤스 할페티: 유리구슬 마개, 연두 리본, 방패꼴 검은 라벨에 붉은 이름
const bow = '#b7dca0', shield = (o = 0) => (x = 0, y = 0) => `M${50 + o + x} ${132 + o + y}H${150 - o + x}V${170 + y}Q${148 - o + x} ${206 - o + y} ${100 + x} ${230 - o + y}Q${52 + o + x} ${206 - o + y} ${50 + o + x} ${170 + y}z`;
const halfeti = [
  shape(oval(100, 31, 20, 19), GLASS), line('M89 29q2-7 9-8', 3.5, PAPER), ...snug(77, 51, 46, 9, 3, GOLD),
  shape('M80 92h40q5 10 22 16q12 4 12 15v115q0 10-10 10H56q-10 0-10-10V123q0-11 12-15q17-6 22-16z', GLASS), fill('M46 118h108v106q-54 8-108 0z', '#f0f0b4'), line('M50 116q50 7 100 0M48 236q52 6 104 0', 3),
  ...on((x, y) => `M${89 + x} ${71 + y}L${54 + x} ${61 + y}l5 16-5 16L${89 + x} ${85 + y}zM${111 + x} ${71 + y}l35-10-5 16 5 16-35-8z`, bow, 4.5), ...on((x, y) => rect(90 + x, 66 + y, 20, 24, 4), '#d3ebc1', 4), line('M95 87l10-17M66 68l14 6M66 87l14-6M134 68l-14 6M134 87l-14-6', 2.2),
  ...on(shield(), BLACK, 4.5), line(shield(6)(), 2.2, '#d9ae4c'), line(oval(100, 150, 7), 2.5, '#e2bd62'), line('M100 143v14M93 150h14', 2, '#e2bd62'), text("PENHALIGON'S", 100, 172, 12, { f: S, w: 82, c: PAPER, b: 700 }), text('HALFETI', 100, 192, 18, { f: S, w: 60, c: '#f0414d', b: 700 }), ...on((x, y) => oval(100 + x, 209 + y, 8), '#a32530', 0), line(oval(100, 209, 8), 2.5, '#e2bd62')];

// 나소마토 블랙 아프가노: 병보다 큰 검은 나무토막 뚜껑, 두꺼운 유리 속 새까만 액체, 왼쪽으로 치우친 작은 흰 라벨
const afgano = [
  shape('M53 15q47-5 94 0q4 51 0 102q-47 5-94 0q-4-51 0-102z', BLACK), line('M63 22q3 44-1 88M73 20q-3 50 1 92M84 18q3 40-1 70M94 24q-3 44 1 88M105 18q2 46-1 74M116 22q-3 48 1 90M127 19q3 44-1 92M138 22q-3 40 1 86M84 98v14M105 102v11', 2.5, '#7b7587'),
  ...snug(80, 120, 40, 18, 0, SILVER), line('M92 121v16M108 121v16', 3),
  shape(rect(56, 139, 88, 109, 3), GLASS), fill('M65 150h70v54q0 25-25 25H90q-25 0-25-25z', BLACK), line('M65 185V150h70v54q0 25-25 25H90q-14 0-21-8', 3), line('M125 158v44', 3.5, HI),
  ...snug(56, 186, 62, 34, 0, PAPER, 3.5), text('Black', 86, 201, 13, { w: 32, b: 700 }), text('Afgano', 86, 214, 13, { w: 42, b: 700 })];

// 프레쉬 헤스페리데스 그레이프프루트: 술병처럼 목이 긴 둥근 어깨 병, 낮은 검은 뚜껑, 하늘색 테 라벨
const fresh = [
  shape(rect(76, 12, 48, 28, 4), BLACK), line('M85 18v16M93 18v16M107 18v16M115 18v16', 2.5, HI),
  shape('M81 43h38v36q0 7 9 11q27 11 27 46v102q0 10-10 10H55q-10 0-10-10V136q0-35 27-46q9-4 9-11z', GLASS), fill('M52 110h96q7 10 7 28v88q-55 9-110 0v-88q0-18 7-28z', '#f3efa9'), line('M54 110q46 7 92 0M47 228q53 9 106 0', 3), line('M100 46v84', 3),
  shape(rect(51, 137, 98, 78), '#f5f8fa', 3.5), line(rect(56, 142, 88, 68), 3.5, '#8db4dd'),
  text('fresh', 100, 161, 21, { f: S, w: 42, i: 1 }), text('HESPERIDES', 100, 178, 12, { f: S, w: 72, c: '#4c6687', b: 700 }), text('eau de parfum', 100, 187, 7.5, { f: S, w: 42, i: 1 }), text('GRAPEFRUIT', 100, 200, 12, { f: S, w: 72, c: '#4c6687', b: 700 })];

// 랑트로피스트 도리안스 스플린: 뚜껑은 반듯한데 몸통이 왼쪽으로 기운 원통, 주황빛 호박색 액체
const dorian = [
  shape(rect(66, 12, 82, 72, 4), '#3b3d49'), fill(rect(77, 12, 14, 72), '#c9ccd4'), fill(rect(96, 12, 9, 72), '#6d86a6'), fill(rect(132, 12, 9, 72), '#8f939e'), ...snug(74, 85, 68, 6, 0, BLACK, 3), ...snug(68, 92, 78, 7, 2, SILVER, 4),
  shape('M68 100h78l-20 141q-1 7-8 7H56q-8 0-7-8z', '#ef8d1e'), fill('M68 100h16l-20 146h-8q-8 0-7-8z', '#c7610f'), fill('M51 226h77l-2 15q-1 7-8 7H56q-8 0-7-8z', '#f7cf62'), line('M52 226q37 9 75 0', 3), line('M131 116l-13 92', 3.5, '#fcd08a'),
  text("DORIAN'S SPLEEN", 105, 158, 9.5, { w: 78, r: -82, c: '#6e1609', b: 700 })];

// 꼼데가르송 인센스 시리즈: 어깨 둥근 검은 알루미늄 원통, 은색 뚜껑. 흰 INCENSE에 겹쳐 쓴 도시 이름 색이 다르다
const incense = (name, w, c, body) => [
  shape(rect(75, 12, 50, 54, 3), SILVER), fill(rect(85, 12, 11, 54), '#f7f8f9'), fill(rect(108, 12, 11, 54), '#5d606a'),
  shape(shoulder(69, 80, 179, 26, 6), body), line('M72 96q2-13 14-16', 4, HI), line('M71 106v18M71 172v50', 3, HI), line('M66 238h68', 2.5, HI),
  text('INCENSE', 101, 146, 17, { w: 60, c: PAPER, b: 700 }), text(name, 101, 160, 17, { w, c, b: 700 }), text('SERIES 3', 101, 208, 8, { w: 30, c: PAPER, b: 700 }), text('COMME des GARÇONS', 101, 222, 5.5, { w: 48, c: PAPER, b: 700 }), text('parfums PARFUMS', 101, 230, 7, { w: 52, c: PAPER, b: 700 })];

// 27 87 제네틱 블리스: 모서리가 둥근 납작한 새까만 병, 좁은 검은 뚜껑, 위에는 이름, 아래에는 흐린 숫자
const bliss = [
  shape(rect(81, 12, 38, 50, 3), BLACK), line('M91 20v34', 4, HI),
  shape(rect(48, 65, 104, 183, 18), BLACK), line('M59 84v142', 3, HI), line('M64 72h70', 3, HI),
  text('EAU DE PARFUM', 104, 92, 5.5, { w: 32, c: PAPER }), text('genetic bliss', 104, 107, 15, { f: S, w: 68, c: PAPER, b: 700 }), text('27', 82, 214, 23, { f: S, w: 24, c: '#8d8798' }), text('87', 126, 214, 23, { f: S, w: 24, c: '#8d8798' }), line('M97 209q3-7 5-1t4-3 6 0', 2.2, PAPER), line('M92 226h24', 1.8, HI)];

// 아틀리에 코롱 클레멘타인 캘리포니아: 자줏빛 뚜껑, 맑은 병 오른쪽 끝까지 붙은 청록 라벨, 흘림체 이름
const clem = [
  shape(rect(77, 12, 46, 56, 3), '#5f1f2e'), fill(rect(86, 12, 9, 56), '#a4556a'),
  shape(rect(42, 71, 116, 177, 15), GLASS), fill(rect(50, 88, 100, 146, 8), '#f7f6e3'), line('M54 84q46 9 92 0M46 234q54 8 108 0', 3), line('M100 74v24M96 210l-10 18', 3), line('M50 100v118', 2.5),
  ...snug(62, 98, 96, 111, 0, '#74cfc0'), text('L', 118, 122, 26, { f: S, c: '#a7e4da' }), text('C', 82, 170, 26, { f: S, c: '#a7e4da' }),
  text('Atelier Cologne', 110, 146, 18, { f: S, w: 88, i: 1, b: 700 }), text('Clémentine California', 110, 183, 9.5, { f: S, w: 84, b: 700 }), text('Cologne Absolue', 110, 195, 7, { f: S, w: 48 })];

// 로라 메르시에 앰버 바닐라: 연분홍 원통 뚜껑, 어깨가 아주 둥근 맑은 병, 흰 라벨에 분홍 이름
const vanille = [
  shape(rect(67, 12, 66, 70, 5), '#f1d3d5'), fill(rect(120, 12, 13, 70, 4), '#d9adb2'), ...snug(71, 83, 58, 10, 3, '#e4bfc3'),
  shape(shoulder(95, 126, 153, 52, 9), GLASS), fill('M37 146q1-36 36-42h54q35 6 36 42v82q-63 9-126 0z', '#f8efcf'), line('M66 106q34 7 68 0M39 228q61 9 122 0', 3), line('M100 97v42', 3),
  shape(rect(58, 141, 84, 74), PAPER, 3.5),
  text('LAURA MERCIER', 100, 162, 9.5, { w: 56, b: 700 }), text('AMBRE VANILLE', 100, 180, 10, { f: S, w: 62, c: '#cf7f8a', b: 700 }), line('M96 188h8', 1.8), text('EAU DE PARFUM', 100, 203, 8.5, { w: 56 })];

export default {
  'iris-malikhan': iris, 'nuit-de-bakelite': bakelite, 'casanova-1725': casanova, 'white-moss': moss, 'cheirosa-62': cheirosa, antifreeze, 'dirty-rice': rice, 'late-checkout': dawson, 'side-effect': side,
  'trudon-medie': medie, 'lune-feline': lune, 'shiro-savon': shiro, 'noam-american-laundry': noam, delphes, 'recharge-black-pepper': pepper, 'vanilla-woods': woods, 'ormonde-woman': ormonde, megamare: mega,
  'tea-tonique': tonique, 'ocean-odyssey': ocean, 'nicolai-musc-intense': nicolai, 'phlur-vanilla-skin': phlur, halfeti, 'black-afgano': afgano, 'fresh-hesperides': fresh, 'dorians-spleen': dorian,
  'cdg-kyoto': incense('KYOTO', 48, '#3f8df0', '#3a3036'), 'cdg-avignon': incense('AVIGNON', 60, '#f0333f', BLACK), 'genetic-bliss': bliss, 'clementine-california': clem, 'ambre-vanille': vanille,
};
