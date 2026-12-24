// 디올, 샤넬, 에르메스, 프라다, 크리드, 몽블랑, 버버리
import { rect, box, trap, oval, shoulder, shape, fill, line, text, INK, GLASS, SILVER, BLACK, PAPER } from './kit.mjs';
export const GRAY = '#8d8798';                                              // 검은 병 위의 밝은 선
export const mirror = d => d.replace(/([A-Z])([^A-Zz]*)/g, (_, c, s) => c + s.trim().split(/[ ,]+/).map((v, i) => i % 2 ? v : 200 - v).join(' ')); // 좌우 뒤집기(절대 좌표만)
// 작은 조각은 색 판을 먹선에 바짝 붙인다(다 어긋나면 뭉개져 보인다)
export const near = (d, f, w = 0, x = 3.5, y = -3) => [fill(d.replace(/([MLHVQCA])([^A-Za-z]*)/g, (_, c, s) => c + s.trim().split(/[ ,]+/).map((v, i) => +(+v + (c === 'H' ? x : c === 'V' ? y : c === 'A' ? [0, 0, 0, 0, 0, x, y][i % 7] : i % 2 ? y : x)).toFixed(1)).join(' ')), f), w && line(d, w)];
// 소바쥬 계열: 가로 홈이 세 줄 난 검은 원통 뚜껑, 바닥이 둥근 원통
export const drum = (y, w) => { const l = 100 - w / 2, r = 100 + w / 2; return `M${l} ${y + 10}Q${l} ${y} ${l + 10} ${y}H${r - 10}Q${r} ${y} ${r} ${y + 10}V232Q${r} 242 ${r - 12} 244Q100 252 ${l + 12} 244Q${l} 242 ${l} 232z`; };
export const ridged = (w, h) => [shape(box(12, w, h, 4), BLACK), [1, 2, 3].map(i => line(`M${100 - w / 2 + 5} ${12 + h * i / 4 - 2}h${w - 14}`, 3, GRAY)), line(`M${100 - w / 2 + 6} ${6 + h}h${w - 15}`, 3, SILVER)];
// 샹스: 은테 두른 동그란 납작병, 속이 비치는 네모 뚜껑
export const chance = (juice, pale, name) => [
  shape(box(24, 50, 50, 2), GLASS, 5), near(box(38, 18, 36, 3), SILVER, 3), line('M91 50h18', 2.5), near(box(74, 32, 13), SILVER, 5), line('M94 78v5M106 78v5', 2.5),
  shape('M67 248A86 84 0 1 1 133 248z', '#d3d9dc'), shape('M70 237A74 72 0 1 1 130 237z', pale, 3.5), fill('M49 119Q100 130 151 119A74 72 0 0 1 130 237H70A74 72 0 0 1 49 119z', juice), line('M49 119Q100 130 151 119', 3), line('M100 90v57', 2.5),
  text('CHANCE', 100, 168, 15, { w: 58, b: 700, c: '#ffffff' }), text('CHANEL', 100, 184, 15, { w: 58, b: 700 }), text(name, 100, 224, 8, { w: 56, c: '#8a5a3c' })];
// 크리드: 위로 벌어진 뚜껑, 비스듬한 어깨, X자로 엇갈린 밑줄, 받침 테
export const creed = (cap, glass, inside, foot = glass) => [
  shape('M71 19Q100 8 129 19C129 42 119 54 119 80H81C81 54 71 42 71 19z', cap), shape('M82 89Q80 97 62 102L44 108Q38 110 38 118V236H162V118Q162 110 156 108L138 102Q120 97 118 89z', glass), near(box(80, 40, 9, 3), foot, 4), inside, near(rect(33, 236, 134, 12, 5), foot, 5)];
export const creedMark = c => [text('CREED', 100, 132, 20, { w: 78, f: 'serif', b: 700, c }), line('M62 133Q86 146 138 152M138 133Q114 146 62 152', 3, c)];
export default {
  // 거의 검은 남색의 낮고 굵은 원통, 앞면의 가는 네모 테
  'sauvage-elixir': [ridged(70, 78), shape(drum(90, 128), '#1f2744'), near(rect(125, 105, 17, 107), '#2f4c8c'), line(rect(50, 104, 100, 108), 2.5, '#7c8cb8'),
    text('SAUVAGE', 100, 142, 19, { w: 86, f: 'serif', c: '#eceef4' }), text('ELIXIR', 100, 156, 8, { w: 28, f: 'serif', c: '#eceef4' }), text('Dior', 100, 197, 20, { w: 36, f: 'serif', c: '#eceef4' })],
  // 엘릭서보다 가늘고 높은 원통, 위는 짙은 남색이고 바닥으로 갈수록 맑아진다
  'sauvage': [ridged(60, 64), shape(drum(76, 104), '#20273f'), near('M50 180H150V212H50z', '#36558f'), near('M50 210H150V228H50z', '#8db0d8'), near('M49 224Q100 235 151 224V232Q152 242 140 244Q100 251 60 244Q48 242 49 232z', '#e6eef2'), line('M52 224Q100 235 148 224', 3.5),
    text('SAUVAGE', 100, 132, 18, { w: 80, f: 'serif', c: '#eceef4' }), text('EAU DE TOILETTE', 100, 144, 6, { w: 40, c: '#b9c2d8' }), text('Dior', 100, 201, 19, { w: 34, f: 'serif', c: '#ffffff' })],
  // 분홍 각병, 목에 맨 은색 리본, 위로 벌어진 투명 뚜껑 안에 은색 펌프
  'miss-dior-blooming-bouquet': (() => {
    const loop = 'M90 73Q62 66 38 48L45 68L30 88Q62 96 90 86z', fold = 'M88 79Q66 73 52 78Q64 89 88 82z';
    return [fill(trap(12, 74, 66, 60), GLASS), line('M69.5 64L63 12H137L130.5 64', 5), near(box(24, 46, 52), SILVER), line('M77 68V24H123V68M88 36v34M100 36v32M112 36v34M77 35h46', 3),
      near('M60 104Q64 92 84 90H116Q136 92 140 104z', '#f3a5bd'), line('M61 102Q64 97 72 95M139 102Q136 97 128 95', 3.5),
      shape(box(104, 160, 144, 6), GLASS), shape('M31 113H169L165 214Q163 233 144 233H56Q37 233 35 214z', '#f8b9cb', 3.5),
      shape(loop, '#d9dbe1', 4.5), shape(mirror(loop), '#d9dbe1', 4.5), near(fold, '#9a9ca6', 2.5), near(mirror(fold), '#9a9ca6', 2.5), near(rect(88, 70, 24, 19, 5), '#eceef1', 4.5),
      shape(box(130, 98, 56), PAPER, 4), line(box(135, 88, 46), 1.8), text('Miss Dior', 100, 160, 21, { w: 72, f: 'serif', i: 1 }), text('BLOOMING BOUQUET', 100, 173, 7, { w: 66 })];
  })(),
  // 병과 폭이 같은 투명 뚜껑 속 흰 펌프, 물빛 액체 가운데 굵은 흰 관
  'dior-homme-cologne': [shape(box(12, 104, 64, 3), '#eef4f6'), near('M84 45V30Q84 21 93 21H107Q116 21 116 30V45z', PAPER, 3.5), near(box(45, 42, 20), SILVER, 3.5), line('M88 49v12M96 49v12M104 49v12M112 49v12', 2.5), near(box(65, 50, 8), '#2d4596', 3),
    shape(box(76, 104, 172, 4), GLASS), shape('M57 86H143L140 226Q139 236 129 236H71Q61 236 60 226z', '#bcd9f2', 3.5), fill('M122 86H143L140 226Q139 236 129 236H122z', '#8fbce6'), near(box(88, 20, 104), '#f3f9fc'), line('M90 87V192H110V87', 3),
    text('DIOR HOMME', 100, 211, 10, { w: 62, f: 'serif' }), text('COLOGNE', 100, 224, 11, { w: 54, f: 'serif', b: 700, c: '#27408f' })],
  // 거의 검은 남색 네모병, 같은 색 네모 뚜껑, 은색 목 띠, 앞면 가는 테
  'bleu-de-chanel': [shape(box(24, 62, 56, 2), '#232c49'), line('M79 32v38', 3, '#6c7aa6'), shape(box(80, 50, 10), SILVER, 5), shape(box(90, 164, 158, 4), '#2a3557'), near(box(102, 140, 134), '#1b2340'), line(box(102, 140, 134), 2.5, '#8a98c2'),
    text('BLEU', 100, 148, 21, { w: 56, c: '#e8edf8' }), text('DE', 100, 162, 9, { w: 13, c: '#e8edf8' }), text('CHANEL', 100, 182, 21, { w: 82, c: '#e8edf8' }), text('EAU DE PARFUM', 100, 226, 8.5, { w: 72, c: '#e8edf8' })],
  'chance-eau-fraiche': chance('#b3da7f', '#dcedc0', 'EAU FRAÎCHE'), 'chance-eau-tendre': chance('#f4aebb', '#fadde0', 'EAU TENDRE'),
  // 아래로 좁아지는 높은 초록 병, 검은 모자 모양 뚜껑, 어깨 밑 동그란 돋을새김
  'pamplemousse-rose': [near('M80 40L84 66H116L120 40z', BLACK, 5), near('M75 34Q75 12 100 12Q125 12 125 34z', BLACK, 6), near(box(32, 64, 10, 4), BLACK, 5), line('M84 27Q87 20 95 18M94 48l1 12M107 48v12', 3, GRAY),
    shape('M60 84Q60 66 78 66H122Q140 66 140 84L133 240Q132 248 124 248H76Q68 248 67 240z', '#b8de55'), fill('M140 100L133 240Q132 248 124 248H120L131 150z', '#7cc043'), near('M66 212Q100 220 134 212L133 240Q132 248 124 248H76Q68 248 67 240z', '#3f9a3a'), line('M69 212Q100 220 131 212', 3),
    line(oval(100, 104, 18), 3), line(oval(100, 104, 9), 2.5), line([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => { const a = i * Math.PI / 5, p = r => `${(100 + r * Math.cos(a)).toFixed(1)} ${(104 + r * Math.sin(a)).toFixed(1)}`; return `M${p(12.5)}L${p(14.5)}`; }).join(''), 2.5),
    text('Eau de', 100, 228, 8, { w: 22, c: '#ffffff' }), text('pamplemousse rose', 100, 238, 8, { w: 52, c: '#ffffff' })],
  // 검은 중절모 뚜껑, 목에 묶은 무늬 리본, 동심원이 새겨진 복숭앗빛 네모병
  'twilly': [fill(rect(21, 114, 130, 134, 14), '#f9c5a5'), near('M24 208H151V234Q151 248 137 248H35Q21 248 21 234z', '#f29fb2'), line('M136 114H137Q151 114 151 128V234Q151 248 137 248H35Q21 248 21 234V128Q21 114 35 114H113', 6), line('M30 233h112', 3),
    near('M52 78H122V114H52z', PAPER), near('M52 78H66L74 114H52z', '#e8642c'), near('M84 78H104L98 97L104 114H78z', '#f0b429'), line('M52 82V111M52 97L66 86L74 112L86 84L96 98L90 111M96 98L112 86', 3), line('M55 112h56', 3),
    near('M126 90Q146 84 160 73Q180 59 189 75Q191 90 168 97Q146 101 126 97z', '#2f9c97'), line('M129 89Q146 84 160 73Q180 59 189 75Q191 90 168 97Q148 101 130 97', 4.5), near('M150 91Q166 81 179 76Q179 86 164 91z', PAPER, 2.5), near('M124 100L130 97Q164 106 188 122L179 137Q158 114 128 102z', '#f0b429'), line('M131 97Q164 106 188 122L179 137Q160 116 131 104', 4), near('M114 98H127L142 138L130 136L123 147z', '#d63384'), line('M114 103L123 147L130 136L142 138L128 102', 4), near(oval(120, 93, 8, 9), '#e8642c', 4),
    shape('M35 66C35 28 54 13 86 13C118 13 137 28 137 66z', BLACK), near(rect(18, 62, 136, 17, 8), BLACK, 6), line('M50 46Q54 30 70 25', 4, GRAY), line('M32 70h42', 3, GRAY),
    line(oval(86, 182, 45), 2.5), line(oval(86, 182, 37), 2.5), near(oval(86, 182, 30), PAPER, 4), text('Twilly', 86, 183, 19, { w: 42, f: 'serif' }), text("d'Hermès", 86, 196, 11, { w: 38, f: 'serif' })],
  // 검은 원통 뚜껑과 은색 목, 얇은 검은 판을 얹은 두꺼운 유리, 바닥이 파여 두 발로 선다
  'terre-dhermes': [shape(box(12, 56, 52, 4), BLACK), line('M80 20v34', 3.5, GRAY), near(box(64, 44, 18), SILVER, 5), line('M89 68v7M111 68v7', 3),
    shape('M22 82H178V248H150V237H50V248H22z', GLASS), line('M23 85H177', 10), shape('M31 104H169L163 196Q161 214 143 214H57Q39 214 37 196z', '#e8da55', 3.5), line('M30 94Q58 108 80 94M170 94Q142 108 120 94', 2.5), line('M100 105V126M102 164L105 208', 2.5), line('M56 226h88', 3),
    text('TERRE', 58, 142, 17, { w: 48, a: 'start', c: '#d2401a' }), text("D'HERMÈS", 67, 158, 17, { w: 76, a: 'start', c: '#d2401a' })],
  // 은테 두른 민트색 가죽 뚜껑, 두꺼운 유리에 연두 액체, 양끝이 뾰족한 은색 타원 문장
  'infusion-diris': [shape(box(12, 52, 56, 3), '#bfe2cc'), near(box(12, 52, 8, 2), SILVER), near(box(61, 52, 7), SILVER), line('M76 20h48M76 61h48', 3), shape('M43 86Q43 77 52 75L80 68H120L148 75Q157 77 157 86V239Q157 248 148 248H52Q43 248 43 239z', GLASS),
    shape('M53 90Q100 78 147 90L142 216Q141 229 128 229H72Q59 229 58 216z', '#dfe99c', 3.5), near('M61 132Q72 107 100 106Q128 107 139 132Q128 157 100 158Q72 157 61 132z', SILVER, 4), line('M69 132Q78 114 100 113Q122 114 131 132Q122 150 100 151Q78 150 69 132z', 2), near(oval(100, 100, 5), SILVER, 3),
    text('PRADA', 100, 135, 14, { w: 45, f: 'serif', b: 700 }), text('MILANO', 100, 144, 6, { w: 22 })],
  // 거꾸로 선 세모 병, 옆으로 긴 검은 네모 뚜껑, 두꺼운 분홍 유리 속 붉은 액체
  'paradoxe-intense': [shape(box(92, 68, 42, 5), BLACK), line('M74 100h36', 3, GRAY), near(box(134, 28, 12), SILVER, 5), line('M95 138v5M105 138v5', 2),
    shape('M32 146H168Q184 147 187 159Q188 167 180 176L115 242Q100 254 85 242L20 176Q12 167 13 159Q16 147 32 146z', '#f08c92'), near('M42 158H158Q172 160 163 171L108 229Q100 236 92 229L37 171Q28 160 42 158z', '#dc3f38', 3.5),
    text('PRADA', 100, 184, 20, { w: 68, f: 'serif', b: 700 }), line('M92 193H108V203Q108 211 100 215Q92 211 92 203z', 3)],
  // 아래쪽을 감싼 검은 가죽 띠, 은색 명판
  'aventus': creed(BLACK, GLASS, [near('M71 19Q100 8 129 19L128 29Q100 19 72 29z', SILVER), line('M76 28Q100 19 124 28', 3), line('M90 40Q94 52 92 72', 3, GRAY), fill(rect(38, 140, 124, 22), '#e3e8c6'), creedMark(INK), near('M38 162H162V236H38z', BLACK, 4), line('M44 170h112M44 228h112', 2, '#5d5668'),
    near(rect(60, 178, 80, 42), SILVER, 3.5), near('M92 184H108V194Q108 200 100 203Q92 200 92 194z', PAPER, 2.5), text('AVENTUS', 100, 215, 10, { w: 58, f: 'serif', b: 700 })], SILVER),
  // 하얀 병, 지붕처럼 솟은 은파랑 라벨
  'virgin-island-water': creed('#dde1f3', '#eff4f5', [near(oval(100, 21, 14, 4), '#4867ad', 2.5), creedMark(INK), near('M58 168L100 159L142 168V228H58z', '#b9c9e8', 4), near('M58 191H142V228H58z', '#e2eaf6'), near('M93 170H107V179Q107 185 100 188Q93 185 93 179z', PAPER, 2.5), text('VIRGIN', 100, 202, 11, { w: 40, b: 700, c: '#2b478f' }), text('ISLAND WATER', 100, 215, 10.5, { w: 70, b: 700, c: '#2b478f' })], '#dfe7ea'),
  // 병도 뚜껑도 온통 금빛
  'millesime-imperial': creed('#e4b850', '#e4b850', [fill('M84 16H96L98 78H90z', '#f6e09b'), fill('M54 106L72 100V236H54z', '#f6e09b'), fill('M146 105L156 108Q162 110 162 118V236H146z', '#b9872c'), line(oval(100, 21, 14, 4), 2.5), creedMark(INK), line('M92 164H108V174Q108 181 100 184Q92 181 92 174z', 3), text('MILLESIME', 100, 203, 11, { w: 62, f: 'serif' }), text('IMPERIAL', 100, 216, 11, { w: 54, f: 'serif' })], '#cf9f3c'),
  // 배가 부른 납작병, 물결처럼 잘린 검은 아래와 은빛 어깨, 고리 진 은색 뚜껑
  'legend': [shape('M28 82Q30 66 50 64H150Q170 66 172 82Q184 154 173 228Q171 241 152 244Q100 252 48 244Q29 241 27 228Q16 154 28 82z', '#d4d7dd'), near('M23 116Q100 88 177 116Q181 172 173 228Q171 241 152 244Q100 252 48 244Q29 241 27 228Q19 172 23 116z', BLACK), line('M24 116Q100 88 176 116', 4), line('M36 134Q31 180 38 222', 3.5, GRAY),
    shape('M69 22Q69 12 80 12H120Q131 12 131 22V64H69z', '#e3e5ea'), line('M72 24h56M72 48h56M72 56h56', 3), text('MONTBLANC', 100, 40, 9.5, { w: 46, b: 700 }), line('M100 84h.1', 13), line('M98 82h.1', 3.5, GRAY)],
  // 세로로 깎인 검은 큰 뚜껑, 가죽을 두른 원통, 속이 비치는 유리 밑동
  'explorer': [shape('M52 26Q53 12 68 12H132Q147 12 148 26V78H52z', BLACK), fill(rect(64, 15, 9, 61), GRAY), fill(rect(80, 13, 4, 63), GRAY), fill(rect(122, 13, 12, 63), GRAY), line('M59 26v46M140 26v46M108 20v52', 2.5, '#5d5668'),
    shape('M31 86Q31 78 39 78H161Q169 78 169 86V236Q169 242 158 244Q100 252 42 244Q31 242 31 236z', GLASS), near('M31 90H169V186Q100 198 31 186z', BLACK), line('M34 91h132', 3), line('M33 186Q100 198 167 186', 4), line('M46 222Q100 206 154 222Q100 236 46 222z', 3),
    line([103, 119, 135, 151, 167, 181].map((y, j) => [45, 58, 71, 84, 97, 110, 123, 136, 149].map(x => x + (j % 2 ? 7 : 0)).filter(x => Math.hypot(x - 98, y - 154) > 18).map(x => `M${x} ${y}l3-4`).join('')).join(''), 2, '#5d5668'), fill(oval(105, 148, 5), '#ffffff'), line(oval(100, 152, 9), 2.5, '#ffffff')],
  // 위로 벌어진 결 있는 검은 뚜껑과 아래로 좁아지는 하늘빛 병이 맞물린다
  '버버리-터치-포맨': [shape('M53 17Q100 7 147 17L135 76H65z', BLACK), line([0, 1, 2, 3, 4, 5, 6].map(i => `M${62 + i * 12.7} 22L${71.5 + i * 9.5} 70`).join(''), 2.2, '#6f687b'),
    shape('M43 82Q43 76 49 76H151Q157 76 157 82L140 241Q139 248 131 248H69Q61 248 60 241z', GLASS), shape('M52 88H148L135 224H65z', '#c6dff2', 3.5), fill('M130 88H148L135 224H121z', '#a9cce9'),
    text('BURBERRY', 100, 146, 14, { w: 74, f: 'serif', b: 700 }), text('TOUCH', 100, 158, 9, { w: 32, f: 'serif', b: 700 }), text('FOR MEN', 100, 208, 8, { w: 36, f: 'serif', b: 700 })],
  // 어깨가 동그란 연노랑 원통, 은색 뚜껑
  'weekend-for-men': [shape(box(12, 56, 50, 5), SILVER), line('M78 52h44', 3), near(box(62, 42, 14), SILVER, 5), shape(shoulder(76, 112, 172, 42, 12), GLASS), fill('M52 118H149V230H52z', '#f4eba6'), line('M52 118h96', 3), line('M100 80v60', 3), line('M56 230h88', 3),
    text('BURBERRY', 100, 166, 16, { w: 84, f: 'serif', b: 700 }), text('WEEKEND', 100, 181, 9.5, { w: 52, f: 'serif' }), text('FOR MEN', 100, 214, 9, { w: 40, f: 'serif' })],
};
