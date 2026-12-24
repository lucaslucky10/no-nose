// 산타 마리아 노벨라, 퍼퓸 드 말리, 메종 크리벨리, 니샤네, 아무아쥬, 메종 루이 마리, 메종 프란시스 커정, 로렌조 빌로레시, 로에베, 나오미 굿서, 줄로지스트, 디에스앤더가, 불리, 줄리엣 해즈 어 건, 필로소피, 자라 × 조 러브스
import { rect, box, trap, poly, oval, shape, fill, line, text, INK, GLASS, SILVER, GOLD, BLACK, PAPER } from './kit.mjs';
export const SHINE = '#8d8798', ser = { f: 'serif' };
export const dots = (pts, w, c) => line(pts.map(([x, y]) => `M${+x.toFixed(1)} ${+y.toFixed(1)}h.1`).join(''), w, c); // 구슬 줄
export const ring = (n, r, cx, cy) => Array.from({ length: n }, (_, i) => [cx + r * Math.sin(i * 2 * Math.PI / n), cy - r * Math.cos(i * 2 * Math.PI / n)]);
export const row = (n, x, y, dx, dy) => Array.from({ length: n }, (_, i) => [x + i * dx, y + i * dy]);

export const plate = (x, y, w, h, r, f, sw) => [fill(rect(x + 5, y - 4, w, h, r), f), line(rect(x, y, w, h, r), sw)]; // 얇은 조각은 색이 어긋나면 비어 보여서 먹선에 맞춘다

// 산타 마리아 노벨라: 모서리가 크게 둥근 네모 병, 납작한 금색 단추 뚜껑, 휘장·구슬 테를 금색으로 찍은 라벨
export const BR = '#9a6f1c';
export const freesia = [
  shape('M69 46v28h62v-28', '#c79a3a'), line('M69 66h62', 3), shape(oval(100, 31, 45, 19), '#e2bb58'), line('M68 27q30-9 58-3', 3, '#fff3c9'),
  shape(rect(16.5, 74, 167, 174, 52), GLASS), fill(rect(29, 88, 142, 146, 40), '#f4f1da'), line(rect(29, 88, 142, 146, 40), 3), line('M100 77v32', 3),
  shape(rect(46, 110, 108, 108, 5), PAPER, 4),
  dots([...row(6, 55, 118, 6.6, 0), ...row(6, 112, 118, 6.6, 0)], 3, BR), line('M54 123h36M110 123h36', 1.8, BR), line(oval(100, 121, 5), 2.2, BR),
  line('M56 126q15 15 31 1v8M144 126q-15 15-31 1v8', 2.4, BR), dots([...row(9, 54, 129, 0, 5), ...row(9, 146, 129, 0, 5)], 2.8, BR),
  line('M54 174v26M146 174v26M63 211h74', 1.8, BR), line(oval(56, 209, 4) + oval(144, 209, 4), 2, BR),
  text('FRESIA', 100, 155, 10, { ...ser, w: 34, c: BR }), text('Officina Profumo', 100, 173, 7.5, { ...ser, w: 52, c: BR }), text('Santa Maria Novella', 100, 187, 11, { ...ser, w: 82, c: BR, b: 700 }), text('Firenze 1221', 100, 200, 8, { ...ser, w: 42, c: BR })];

// 퍼퓸 드 말리 레이튼: 무광 남색 병, 위가 넓고 가운데가 접힌 은색 뚜껑, 방패와 양옆 돋을새김
export const EM = '#8aa0cb', side = 'M61 155c-10-12-5-22 6-24c10-2 7-15-6-19M69 129c6-6 13-5 14 3M55 163h25', flip = 'M139 155c10-12 5-22-6-24c-10-2-7-15 6-19M131 129c-6-6-13-5-14 3M145 163h-25';
export const layton = [
  shape(rect(39, 76, 122, 172, 15), '#263b66'), shape('M69 14q16-3 31 2q15-5 31-2l-4 62H73z', '#cdced3'), fill('M69 14q16-3 31 2v60H73z', '#eaeaec'), line('M100 17v64M93 76l7 7 7-7', 3.5),
  line('M81 135h38q1 27-19 43q-20-16-19-43z', 5, EM), line('M90 143h20q0 15-10 24q-10-9-10-24z', 2.5, EM), line(side + flip, 5, EM),
  text('PARFUMS de MARLY', 100, 214, 10, { ...ser, w: 96, c: EM }), text('PARIS', 100, 227, 8, { ...ser, w: 26, c: EM })];

// 메종 크리벨리: 가는 원통, 진회색 원통 뚜껑, 병을 두른 흰 라벨, 새빨간 액체와 두꺼운 바닥
export const hibiscus = [
  shape(box(12, 58, 67, 3), '#64666c'), fill(rect(83, 12, 13, 67), '#a7a9af'), line('M78 79v6M122 79v6', 4),
  shape(rect(55, 85, 90, 163, 6), '#d2321f'), fill(rect(55, 85, 90, 20, 5), '#a3211a'), fill('M55 225q45 9 90 0v17q0 6-6 6H61q-6 0-6-6z', '#f08a5c'), line('M57 225q43 9 86 0', 3), line('M100 190v24', 3),
  shape(rect(55, 104, 90, 86), PAPER, 4.5),
  text('Hibiscus', 62, 124, 15, { ...ser, w: 48, a: 'start', b: 700 }), text('Mahajád', 62, 139, 15, { ...ser, w: 50, a: 'start', i: 1, b: 700 }), text('EXTRAIT DE PARFUM', 62, 151, 6, { w: 46, a: 'start', c: '#c3301f', b: 700 }), text('Maison Crivelli', 139, 182, 9, { ...ser, w: 54, a: 'end', b: 700 })];

// 니샤네 우롱차: 두꺼운 유리 각병, 위가 물결처럼 솟은 금색 뚜껑, 금테 흰 라벨에 큰 NISHANE
export const wulong = [
  shape('M56 15q42 0 68 5q14 1 18-8v76l-13 11H69L56 88z', '#dfb754'), fill('M66 15l17 1v83H70l-4-3z', '#f3dc95'), line('M56 87h86M124 21v66l-3 12', 3),
  shape(rect(27, 101, 146, 147, 3), GLASS), fill('M37 111h126q-8 18-7 60t4 62H40q3-20 4-62t-7-60z', '#efe79f'), line('M37 111h126q-8 18-7 60t4 62H40q3-20 4-62t-7-60z', 3),
  shape(rect(46, 119, 108, 109), PAPER, 3.5), line(rect(50, 123, 100, 101), 3.5, GOLD),
  text('WŪLÓNG CHÁ', 100, 139, 10.5, { ...ser, w: 64, b: 700 }), text('NISHANE', 100, 173, 25, { w: 92, c: '#c5941f', b: 700 }), text('Extrait de Parfum', 100, 184, 8, { ...ser, w: 52 }), text('SHANGHAI', 100, 209, 7, { w: 38 }), line('M56 214h88M56 218h88', 1.5)];

// 아무아쥬 가이던스 46: 분홍에서 붉은색으로 짙어지는 넓은 각병, 세로 골이 난 돔 뚜껑, 해 모양 표시
export const guidance = [
  shape('M57 71C48 42 66 18 100 17C134 18 152 42 143 71z', '#c9a69b'), line('M100 20v49M91 24q-14 19-10 45M109 24q14 19 10 45M76 33q-13 15-9 36M124 33q13 15 9 36', 3), shape(oval(100, 16, 6, 4), GOLD, 4), shape(rect(62, 71, 76, 12), '#e0bd6b', 5),
  shape(rect(14, 83, 172, 165, 7), '#efb0a4'), fill(rect(14, 134, 172, 50), '#e47f6d'), fill(rect(14, 184, 172, 64, 6), '#cf3d31'), fill('M14 236q86-9 172 0v6q0 6-6 6H20q-6 0-6-6z', '#8c2027'), line('M27 92q-3 70 0 140M173 92q3 70 0 140M27 232q73-8 146 0', 3),
  line(ring(12, 26, 100, 150).map(([x, y], i) => { const [u, v] = ring(12, 32, 100, 150)[i]; return `M${x.toFixed(1)} ${y.toFixed(1)}L${u.toFixed(1)} ${v.toFixed(1)}`; }).join(''), 4.5, '#f6e3d6'), fill(oval(104, 147, 20), '#dcc6ba'), line(oval(100, 150, 20), 4), line(oval(100, 150, 14), 1.8, '#a98a7d'),
  text('AMOUAGE', 100, 203, 17, { w: 84, c: '#fff4e6', b: 700 }), text('GUIDANCE 46', 100, 220, 10, { w: 76, c: '#fff4e6', b: 700 })];

// 메종 루이 마리: 맑은 각병, 은색 분무구가 비치는 투명 네모 뚜껑, 왼쪽 정렬 세리프 라벨
export const balincourt = [
  shape(rect(61, 12, 78, 38, 5), GLASS), shape(rect(85, 24, 30, 26, 2), SILVER, 3.5), line('M95 25v24M105 25v24', 2), shape(box(50, 56, 33, 3), SILVER, 5), fill(rect(84, 50, 14, 33), '#eceef1'), line('M83 83v6M117 83v6', 4),
  shape(rect(28, 89, 144, 159, 5), GLASS), fill('M39 100h122v118q0 10-10 10H49q-10 0-10-10z', '#f1f3e4'), line('M39 100h122v118q0 10-10 10H49q-10 0-10-10z', 3), line('M100 90v23', 3),
  shape(rect(61, 113, 78, 98), '#f2edcd', 3.5),
  text('Maison Louis Marie', 67, 138, 8.5, { ...ser, w: 65, a: 'start', b: 700 }), text('No.04', 67, 149, 8.5, { ...ser, w: 21, a: 'start', b: 700 }), text('Bois de Balincourt', 67, 160, 8.5, { ...ser, w: 60, a: 'start', i: 1, b: 700 }), text('Eau de Parfum', 100, 193, 6.5, { ...ser, w: 34 }), text('50 mL', 100, 202, 6.5, { ...ser, w: 16 })];

// 바카라 루쥬 540 오 드 퍼퓸: 어깨가 비스듬한 투명 각병, 두 단 금색 네모 뚜껑, 빨간 네모 라벨에 금색 글자
export const GT = '#f6d68c';
export const baccarat = [
  shape(rect(61, 12, 78, 47, 2), '#e6cb7e'), shape(rect(66, 59, 68, 28), '#cfa950'), fill(rect(84, 59, 14, 28), '#f3e2ae'), line('M84 60v26M118 60v26', 2.5),
  shape('M66 87h68l37 20v131l-10 10H39l-10-10V107z', GLASS), fill('M40 113h120v117l-7 7H47l-7-7z', '#f7dda0'), line('M40 113h120v117l-7 7H47l-7-7zM66 87l-26 26M134 87l26 26', 3),
  shape(rect(51, 123, 98, 100), '#b3222c', 3.5), line(rect(55, 127, 90, 92), 2, GT),
  text('Maison', 61, 140, 9, { ...ser, w: 26, a: 'start', c: GT }), text('Francis Kurkdjian', 61, 150, 9, { ...ser, w: 62, a: 'start', c: GT }), text('Paris', 61, 160, 9, { ...ser, w: 18, a: 'start', c: GT }),
  text('Baccarat', 140, 181, 17, { ...ser, w: 52, a: 'end', c: GT, i: 1 }), text('Rouge 540', 140, 193, 11, { ...ser, w: 42, a: 'end', c: GT }), text('Eau de parfum', 100, 213, 7.5, { ...ser, w: 42, c: GT })];

// 로렌조 빌로레시: 여섯모 무광 유리, 모난 은색 버섯 뚜껑, 은색 여덟모 라벨
export const teint = [
  shape(rect(78, 42, 44, 30), '#9da1a9'), fill(rect(93, 42, 14, 30), '#dcdee2'), line('M89 43v28M111 43v28', 3), shape('M73 12h54l9 10v8l-11 12H75L64 30v-8z', '#c9ccd2'), fill('M73 12h54l9 10H64z', '#8e929b'), line('M64 22h72M84 22v19M116 22v19', 3),
  shape('M58 73h84l16 13v156q0 6-6 6H48q-6 0-6-6V86z', '#dde4dc'), fill('M68 88h64v160H68z', '#f6eecb'), fill('M42 228l26 5h64l26-5v14q0 6-6 6H48q-6 0-6-6z', '#ebefe9'), line('M42 86l26 4h64l26-4M68 90v157M132 90v157M42 228l26 5h64l26-5', 3),
  shape(poly([82, 101], [118, 101], [127, 110], [127, 146], [118, 155], [82, 155], [73, 146], [73, 110]), '#7f8691', 3.5),
  text('LORENZO', 98, 113, 6.5, { w: 27, c: PAPER }), text('VILLORESI', 98, 123, 9.5, { w: 40, c: PAPER, b: 700 }), text('FIRENZE', 98, 131, 6, { w: 25, c: PAPER }), text('TEINT DE NEIGE', 98, 146, 7, { w: 41, c: PAPER, b: 700 })];

// 로에베 아이레 수틸레사: 좁고 높은 연초록 각병, 나무 원통 뚜껑, 위쪽에 붙은 흰 라벨
export const WG = '#9c6a35';
export const loewe = [
  shape(rect(77, 12, 46, 60, 3), '#d39c60'), line('M87 18v47M96 15v40M105 24v44M114 16v36', 2, WG),
  shape(rect(56, 72, 88, 176, 4), '#cfe2c6'), fill('M65 82h70v136q0 14-14 14H79q-14 0-14-14z', '#97c298'), line('M65 82h70v136q0 14-14 14H79q-14 0-14-14z', 3), line('M100 172v48', 3),
  shape(rect(72, 90, 56, 82), PAPER, 3.5),
  text('LOEWE', 99, 109, 14, { ...ser, w: 41, b: 700 }), text('AIRE', 99, 119, 7.5, { ...ser, w: 17, b: 700 }), text('SUTILEZA', 99, 164, 7, { w: 32 })];

// 나오미 굿서: 황톳빛 액체가 찬 각병, 잘록한 투명 목, 검은 원통 뚜껑, 갈색 종이 라벨
export const ascese = [
  shape(rect(75, 12, 50, 60, 4), BLACK), line('M87 20v44', 4.5, SHINE), line('M94 20v44', 2, SHINE), shape('M84 73q5 10-1 21h34q-6-11-1-21z', GLASS, 4.5), line('M94 75v17', 2),
  shape(rect(39, 94, 122, 154, 16), '#f2c777'), fill('M55 94h90q16 0 16 14H39q0-14 16-14z', '#dfa94f'), line('M70 101q30 9 60 0', 3), line(rect(47, 109, 106, 131, 9), 2.5), line('M100 106v14', 3),
  shape(rect(65, 121, 70, 104), '#a07b68', 4),
  text('BOIS', 99, 146, 12.5, { ...ser, w: 26, b: 700 }), text("D'ASCÈSE", 99, 160, 12.5, { ...ser, w: 50, b: 700 }), text('Eau de PARFUM', 99, 178, 7, { ...ser, w: 42 }), line('M97 196v17M101 196v17', 1.8)];

// 줄로지스트 스퀴드: 잘록한 허리와 넓은 유리 받침, 남색·흰 띠, 가운데 타원 메달
export const CR = '#f3efdd', NV = '#28457a';
export const squid = [
  shape(rect(70, 12, 60, 75, 2), '#dcc791'), fill(rect(86, 12, 17, 75), '#f5ebcb'), fill(rect(103, 12, 8, 75), '#a98e55'), line('M70 73h60M70 79h60', 2.5),
  shape('M38 87h124v99l-13 15v16l13 7v18q0 6-6 6H44q-6 0-6-6v-18l13-7v-16l-13-15z', GLASS), fill('M38 87h124v99l-13 15H51l-13-15z', NV), fill(rect(38, 105, 124, 67), CR), line('M38 105h34M128 105h34M38 172h34M128 172h34', 3.5), line('M51 201h98M51 217h98', 3),
  fill(oval(105, 135, 37, 45), CR), line(oval(100, 139, 37, 45), 5), fill(oval(105, 135, 29, 37), BLACK), line(oval(100, 139, 29, 37), 3),
  line('M100 108q12 13 9 33H91q-3-20 9-33zM94 116l-10 11 7 4M106 116l10 11-7 4M92 145q-3 11-10 16M97 145q1 13-4 24M103 145q-1 13 4 24M108 145q3 11 10 16', 3, CR), dots([[96, 135], [104, 135]], 3.6, CR),
  text('ZOOLOGIST', 100, 240, 10, { ...ser, w: 78, b: 700 })];

// 디에스앤더가 디베이저: 투명 원통, 병 폭만 한 검은 원판과 가는 검은 뚜껑, 살구빛 베이지 라벨
export const debaser = [
  shape(rect(80, 12, 40, 66, 3), BLACK), line('M91 20v50', 4, SHINE), plate(52, 78, 96, 10, 3, BLACK, 5),
  shape(rect(55, 88, 90, 160, 6), GLASS), fill('M55 98h90v125q-45 6-90 0z', '#f5ebc0'), line('M57 98h86M57 223q43 7 86 0', 3), line('M100 91v25M100 175v38', 3),
  shape(rect(62, 116, 76, 59), '#dcc3a3', 3.5),
  text('DEBASER', 100, 142, 17, { w: 62, b: 700 }), text('D.S. & DURGA', 100, 160, 8, { w: 44, b: 700 }), text('eau de parfum', 100, 168, 6, { w: 34 })];

// 불리 1803: 귀를 깎은 흰 약병(아래가 잘록했다 벌어짐), 새김 띠를 두른 금색 구슬 뚜껑, 금테와 금색 둥근 메달
export const buly = [
  shape('M74 63v22h52v-22', '#a37a2e'), line('M74 77h52', 3), shape(oval(100, 41, 41, 29), '#c79b45'), line('M60 33q40 11 80 0M60 47q40 11 80 0', 3), line('M68 42q5-6 9 1t10 2q4-7 9 0t9 0q4-7 9 0t10-2q4-7 9-1', 2),
  shape('M50 85h100l20 22v90l-20 24 20 22v5H30v-5l20-22-20-24v-90z', '#eceff0'), fill('M62 97h76l14 14v82l-18 22 10 25H56l10-25-18-22v-82z', PAPER),
  line('M61 97h78l13 14v81l-22 24 10 24H60l10-24-22-24v-81z', 3, GOLD), dots(ring(30, 43, 100, 155), 5, GOLD), shape(oval(100, 155, 39), '#e3b84d', 3.5),
  text('BULY', 100, 149, 17, { ...ser, w: 44, c: '#9c2f1c', b: 700 }), text('1803', 100, 162, 11, { ...ser, w: 26, c: '#9c2f1c', b: 700 }), line('M100 191q-10-11 0-23q10 12 0 23zM100 191v-14', 2.5, '#94691a'), line('M80 224h40M78 230h44', 1.6)];

// 줄리엣 해즈 어 건: 새하얀 무광 원통과 위가 넓은 흰 뚜껑, 회색 글자, NOT만 빨강, 옅은 덩굴무늬
export const VN = '#c3c9d2', GY = '#6b727e';
export const juliette = [
  shape(trap(12, 56, 57, 48), '#f7f8fa'), shape('M48 78q0-7 10-7h84q10 0 10 7v158q0 12-52 12t-52-12z', '#e9ecf0'),
  line('M60 100q0-12 11-12t9 10q-6 6-8-1M88 88h20q9 0 9 9t9 8M140 86v14q-6 8-10 2M58 206h13q8 0 8 9t9 9q8-1 6-8q-6-3-7 3M142 198q-13 0-13 11t-12 11v13M100 236q-6-7 1-11M142 222q-8 1-7 9', 2.2, VN),
  text('Juliette', 59, 142, 23, { ...ser, w: 68, a: 'start', c: GY, b: 700 }), text('has a gun', 142, 158, 18, { ...ser, w: 74, a: 'end', c: GY, b: 700 }), line('M138 165q-6 9-13 5t-1-8q6 0 2 6t-12 5t-2-8', 2, GY),
  text('NOT', 63, 189, 9.5, { w: 20, a: 'start', c: '#c8262c', b: 700 }), text('A PERFUME', 87, 189, 9.5, { w: 51, a: 'start', c: GY, b: 700 })];

// 필로소피: 두꺼운 유리 안쪽이 아래로 좁아지는 각병, 가는 은색 원통 뚜껑, 소문자 라벨
export const philo = (juice, label, words) => [
  shape(rect(76, 12, 48, 66, 3), SILVER), fill(rect(103, 12, 12, 66), '#5d606a'), fill(rect(86, 12, 9, 66), '#f1f2f4'),
  shape(rect(36, 80, 128, 168, 4), GLASS), fill('M44 93h112l-7 131q-1 12-13 12H64q-12 0-13-12z', juice), line('M44 93h112l-7 131q-1 12-13 12H64q-12 0-13-12z', 3), line('M100 82v31', 3),
  shape(rect(60, 113, 80, 106), label, 3.5), words];
export const grace = philo('#fbf1f1', '#f4c6cf', [
  text('amazing', 132, 146, 10.5, { ...ser, w: 34, a: 'end' }), text('grace', 132, 163, 24, { ...ser, w: 56, a: 'end' }), text('philosophy', 68, 200, 7.5, { ...ser, w: 32, a: 'start', b: 700 }), line('M104 198h28M68 206h64', 1.6)]);
export const cashmere = philo('#ecc071', '#f5ead6', [
  text('fresh', 70, 143, 22, { ...ser, w: 42, a: 'start' }), text('cream', 132, 155, 16, { ...ser, w: 40, a: 'end' }), text('warm cashmere', 132, 166, 9, { ...ser, w: 58, a: 'end', i: 1 }), line('M72 180h56M78 186h44', 1.6), text('philosophy', 100, 208, 9, { ...ser, w: 38, b: 700 })]);

// 자라 × 조 러브스 워터릴리: 앞면 전체가 흰 판인 좁은 각병, 검은 원통 뚜껑, 줄이 맞닿은 세리프 이름
export const waterlily = [
  shape(rect(71, 12, 58, 57, 3), BLACK), line('M83 20v41', 4.5, SHINE),
  shape(rect(52, 73, 96, 175, 8), '#dbe9e1'), shape(rect(64, 80, 72, 158), PAPER, 3), line('M53 79l11 4M147 79l-11 4M54 243l10-7M146 243l-10-7', 2.5),
  line('M87 91h26M76 229h48', 1.8), text('WATERLILY', 100, 152, 14, { ...ser, w: 58, b: 700 }), text('TEA DRESS', 100, 169, 14, { ...ser, w: 54, b: 700 })];
// 에보니 우드(라벨에 ZARA EMOTIONS라고 적힌 병): 둥근 챙이 달린 모자 같은 검은 뚜껑, 원통 병, 검은 테 라벨
export const ebony = [
  shape(rect(72, 12, 56, 46, 2), BLACK), fill('M78 64h54v17l26 8v3H52v-3l26-8z', BLACK), line('M73 68h54v17l26 8v3H47v-3l26-8z', 5), plate(51, 58, 98, 9, 3, BLACK, 5), line('M83 20v30', 4, SHINE), line('M84 74v10', 3, SHINE),
  shape('M47 96h106v144q0 8-8 8H55q-8 0-8-8z', GLASS), fill('M47 96h106v108q-53 14-106 0z', '#f4e6a6'), line('M49 205q51 13 102 0', 3), line('M49 224q51 11 102 0', 2.5),
  shape(rect(64, 116, 72, 77), '#f2ede2', 4), line(rect(69, 121, 62, 67), 1.6),
  text('EBONY', 100, 139, 11, { w: 40, b: 700 }), text('WOOD', 100, 151, 11, { w: 34, b: 700 }), text('ZARA EMOTIONS', 100, 181, 6.5, { w: 50, b: 700 })];

export default {
  freesia, layton, 'hibiscus-mahajad': hibiscus, 'wulong-cha': wulong, 'guidance-46': guidance, 'bois-de-balincourt': balincourt, 'baccarat-rouge-540': baccarat,
  '로렌조-빌로레시-떵-드-네쥬-오-드-뚜왈렛': teint, '로에베-아이레-수틸레사': loewe, 'bois-dascese': ascese, squid, '디에스앤더가-디베이저-오-드-퍼퓸': debaser, '불리-1803-오-뒤-플랑비': buly,
  'not-a-perfume': juliette, 'amazing-grace': grace, 'warm-cashmere': cashmere, 'waterlily-tea-dress': waterlily, 'ebony-wood': ebony,
};
