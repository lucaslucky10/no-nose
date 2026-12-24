// 샤넬, 디올, 입생로랑, 겔랑, 프라다, 불가리, 루이 비통, 까르띠에, 끌로에, 로에베
import { rect, box, oval, shoulder, shape, fill, line, text, INK, GLASS, SILVER, GOLD, BLACK, PAPER } from './kit.mjs';
import { near, mirror, GRAY } from './fashion.mjs';
import { strap, times } from './classic.mjs';
import { loewe } from './maison.mjs';
const ser = { f: 'serif' }, ROSE = '#e0a183', CREAM = '#fbf3e4', RED = '#cf2331';
const both = d => [d, mirror(d)];                                            // 좌우 한 쌍

// 샤넬 코코: 모서리를 깎은 수정 마개, 금색 목 띠, 네모 병, 금테 라벨
export const coco = ({ glass, juice, cap, facet, neck, label, name, ink, dark }) => [
  shape('M74 12H126L142 23V41L126 52H74L58 41V23z', cap), line('M74 12L83 23H117L126 12M83 23V41L74 52M117 23V41L126 52M83 41H117M58 23H83M58 41H83M142 23H117M142 41H117', 2.5, facet),
  near(box(52, 38, 8), dark ? BLACK : GLASS, 4), near(box(60, 48, 16, 2), neck, 5), dark && line('M79 65h42M79 71h42', 2.5, GOLD),
  shape(box(77, 140, 171, 7), glass), juice && [fill('M39 88H161L157 226Q156 233 148 233H52Q44 233 43 226z', juice), line('M39 88H161L157 226Q156 233 148 233H52Q44 233 43 226z', 3)], dark && line('M42 90V232M158 90V206', 3, '#5d5668'),
  near(box(108, 70, 86), GOLD, 4), near(box(113, 60, 76), label, 2),
  text('COCO', 100, 134, 17, { w: 44, c: ink }), text(name, 100, 144, 6, { w: name.length > 5 ? 48 : 16, c: ink }), text('CHANEL', 100, 170, 14, { w: 50, b: 700, c: ink }), text('PARIS', 100, 180, 6, { w: 18, c: ink })];

// 프라다 루나 로사: 어깨가 각진 넓은 병, 세로로 붙은 빨간 PRADA 띠, 빨간 점이 박힌 두 단 뚜껑, 아래쪽은 검은 고무
export const luna = ({ cap, shine, glass, plates, seam, name }) => [
  shape(box(12, 50, 14, 4), cap, 5), shape(box(26, 60, 44, 3), cap), line('M78 34V62', 4.5, shine), line('M121 34V62', 2.5, shine), fill(oval(105, 17, 5), RED), line(oval(100, 21, 5), 2.5),
  shape('M20 88Q20 76 32 75Q100 70 168 75Q180 76 180 88V226Q180 240 166 243Q100 251 34 243Q20 240 20 226z', glass), plates, line('M22 183Q100 189 178 183', seam ? 4 : 5, seam ?? INK),
  near(rect(87, 72, 26, 104), RED, 4), text('PRADA', 105.5, 124, 17, { w: 86, r: -90, ...ser, b: 700, c: '#ffffff' }), text(name, 100, 215, 10, { w: 58, b: 700, c: '#8d8798' })];

// 불가리 아쿠아: 조약돌처럼 둥근 병. 윗부분이 통째로 뚜껑이다
const aqvaText = (y, name, w) => [text('AQVA', 100, y, 25, { w: 78, ...ser, c: '#ffffff' }), text(name, 100, y + 14, 8, { w, c: '#ffffff' })];

// 루이 비통: 어깨가 둥근 유리 원통, 유리 목 속으로 들어가는 검은 마개와 납작한 원반 손잡이
export const lv = (a, juice, name, w) => [
  shape('M64 17Q64 12 72 12H128Q136 12 136 17V24Q136 29 128 29H72Q64 29 64 24z', BLACK), line('M71 19H110', 2.5, GRAY), near(box(29, 42, 17), BLACK, 5), line('M85 33V44', 3, GRAY),
  shape('M78 54H122V86H78z', GLASS, 5), near('M83 54H117L115 76H85z', BLACK, 4), near(rect(68, 46, 64, 9, 4), a, 4.5),
  shape(shoulder(84, 108, 164, 28, 14), a), juice, line('M58 232Q100 222 142 232', 3), line('M57 114V144', 4, '#ffffff'),
  text(name, 100, 160, 13, { w, b: 700 }), text('LOUIS VUITTON', 100, 174, 8, { w: 66, c: '#7f8a94' })];
const lvLow = (y, f) => fill(`M46 ${y}H154V234Q154 248 140 248H60Q46 248 46 234z`, f);

// 겔랑 아쿠아 알레고리아 어깨의 벌집: 돔 안에 드는 변만 긋는다
const comb = (() => {
  const s = 8.4, dx = s * Math.sqrt(3), ok = (x, y) => y < 123 && y > 85 && Math.abs(x - 100) < 49 * Math.sqrt(Math.max(0, 1 - ((127 - y) / 46) ** 2)) - 2;
  const P = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`; let d = '';
  for (let r = 0; r < 5; r++) for (let c = -4; c < 5; c++) {
    const x = 100 + (c + (r % 2 ? .5 : 0)) * dx, y = 80 + r * s * 1.5, v = [[x, y + s], [x - dx / 2, y + s / 2], [x - dx / 2, y - s / 2], [x, y - s]];
    for (let i = 0; i < 3; i++) if (ok(...v[i]) && ok(...v[i + 1])) d += `M${P(...v[i])}L${P(...v[i + 1])}`;
  }
  return d;
})();

export default {
  // 비스듬히 본 각병. 은색 띠가 모서리를 돌아 두 갈래로 벌어지며 옆으로 누운 Y가 된다
  'ysl-y': [shape(rect(64, 12, 56, 52, 5), BLACK), line('M73 22V54', 4, GRAY), line('M71 17H112', 2.5, SILVER), near(rect(71, 64, 42, 10), SILVER, 4),
    shape('M38 86L64 74H164V234L118 248H38z', '#1c2342'), near('M52 156H106V186H52z', '#2c4684'), near('M52 184H106V206H52z', '#4b7cc0'), near('M52 204H106V221H52z', '#8fc0e8'), near('M41 229H115V245H41z', GLASS), near('M121 229L161 217V231L121 243z', '#aebccb'),
    line('M41 88H118M118 87L162 75M118 91V118M118 148V226', 2.5, '#7c8cb8'), line('M52 156V221H106V156', 2.5), line('M41 229H118V246M118 229L161 217', 3),
    near('M49 118H118L164 86V110L143 131L164 154V178L118 146H49z', '#e6e8ec', 4), line('M118 119V145', 2.5), text('YVES SAINT LAURENT', 83, 135.5, 8.5, { w: 62, ...ser })],
  // 비스듬히 깎인 검은 뚜껑, 결이 난 금색 목, 연노랑 향수, 왼쪽 모서리부터 병을 감는 금색 막대
  'ysl-libre': [shape('M77 12L123 23V56H77z', BLACK), fill('M77 12L123 23V37z', '#5b5466'), line('M82 18L119 34', 3, GRAY), near(rect(77, 56, 46, 18), GOLD, 5), line('M81 62H119M81 68H119', 2),
    shape(box(76, 104, 172, 4), GLASS), fill('M59 86H141L137 218Q136 224 130 224H70Q64 224 63 218z', '#f6e48f'), line('M59 86H141L137 218Q136 224 130 224H70Q64 224 63 218z', 3), line('M100 86V162', 2.5),
    strap('M42 166V216', 6), strap('M84 200Q82 166 110 166Q138 170 126 210'), strap('M46 206L160 172'), strap('M46 178Q70 180 86 190L160 224')],
  // 검은 반짝이 가루를 입힌 병, 동그란 돔 뚜껑, 한가운데 살굿빛 동그란 창
  'black-opium': [shape('M76 42A24 28 0 0 1 124 42V46H119V74H81V46H76z', BLACK), line('M84 40Q86 25 97 21', 4, GRAY), line('M81 48H119', 2.5, GRAY), line('M88 54V68', 3, GRAY),
    shape('M32 74Q100 68 168 74Q174 75 173 82Q167 160 173 238Q174 246 166 247Q100 251 34 247Q26 246 27 238Q33 160 27 82Q26 75 32 74z', BLACK), line('M35 160H56M144 160H165', 3, GRAY),
    line(times(96, i => { const x = 38 + Math.round(i * .7549 % 1 * 125), y = 83 + Math.round(i * .5698 % 1 * 157); return Math.hypot(x - 100, y - 160) > 48 && Math.abs(y - 160) > 5 && (y > 90 || x < 74 || x > 126) ? `M${x} ${y}h.1` : ''; }), 2.6, '#a59db3'),
    line(oval(100, 160, 40), 6, SILVER), near(oval(100, 160, 37), '#ee9c86', 3), near('M66 175Q100 181 134 175Q124 197 100 197Q76 197 66 175z', '#fadfd6'), text('BLACK', 100, 158, 16, { w: 48, c: '#7d3b34' }), text('OPIUM', 100, 174, 18, { w: 56, b: 700 }), text('YVES SAINT LAURENT', 100, 183, 5, { w: 40 })],
  // 위아래로 긴 검은 각병, 네모난 검은 뚜껑, 아래로 갈수록 비치는 잿빛 유리(큰 글자 도안은 긴 타원으로만)
  'myslf': [shape(box(12, 46, 46, 2), BLACK), line('M85 20V50', 4, GRAY), shape(box(60, 82, 188, 3), BLACK), near('M69 176H131V222Q131 226 127 226H73Q69 226 69 222z', '#4c4757'), near('M69 204H131V222Q131 226 127 226H73Q69 226 69 222z', '#77727f'),
    line('M68 72V222Q68 227 73 227H127Q132 227 132 222V72', 2.5, GRAY), line('M66 239H134', 2, GRAY), strap(oval(100, 126, 13, 34), 4, SILVER), line('M100 98V154', 3, SILVER), text('MYSLF', 100, 196, 14, { w: 44, b: 700, c: '#ffffff' })],
  'coco-mademoiselle': coco({ glass: GLASS, juice: '#f9b7a0', cap: '#eef4f4', facet: INK, neck: GOLD, label: CREAM, name: 'MADEMOISELLE', ink: INK }),
  'coco-noir': coco({ glass: BLACK, cap: BLACK, facet: GRAY, neck: BLACK, label: BLACK, name: 'NOIR', ink: '#f4ead2', dark: 1 }),
  // 네 모서리에서 가운데 라벨로 모이는 선이 난 정사각 병, 납작한 금색 T자 뚜껑
  'gabrielle': [shape(box(12, 70, 26, 3), '#e9c589'), line('M72 19H112', 3, PAPER), shape(box(38, 40, 40), '#e9c589', 5), line('M90 42V74M111 42V74', 3), near(box(72, 58, 11, 3), '#e9c589', 4),
    shape(box(83, 168, 165, 5), GLASS), fill('M24 90H176L130 136H70z', '#fbdc9f'), fill('M24 90L70 136V196L24 240z', '#f3b95c'), fill('M176 90L130 136V196L176 240z', '#f3b95c'), fill('M24 240L70 196H130L176 240z', '#eca745'), line(rect(24, 90, 152, 150), 3),
    line('M24 90L70 136M176 90L130 136M24 240L70 196M176 240L130 196', 3), near(rect(70, 136, 60, 60), PAPER, 3.5), text('GABRIELLE', 100, 158, 9.5, { w: 50 }), text('CHANEL', 100, 174, 13, { w: 52, b: 700 }), text('PARIS', 100, 184, 6, { w: 18 })],
  // 립스틱처럼 가늘고 긴 남색 각병, 동글납작한 은색 단추 뚜껑, 은색 목 띠
  'dior-addict': [near('M82 17Q82 12 100 12Q118 12 118 17Q118 23 108 24H92Q82 23 82 17z', SILVER, 4.5), near(box(24, 18, 9), '#8f929c', 4), shape(box(33, 60, 52, 2), '#1c2350'), near(rect(107, 36, 20, 46), '#3551a3'), line('M78 41V78', 3, '#7c8cb8'),
    near(box(84, 64, 12, 2), SILVER, 4), shape(box(96, 60, 152, 3), '#1c2350'), near('M112 99H127V245H100z', '#3551a3'), near('M119 99H127V245H113z', '#5b7fd0'), line('M78 105V206', 3, '#7c8cb8'), text('Dior', 96, 233, 19, { w: 34, ...ser, c: '#ffffff' })],
  // 사과처럼 어깨가 넓은 새빨간 병, 울퉁불퉁 빚은 검은 뚜껑, 은색 목 고리
  'hypnotic-poison': [shape('M64 56Q58 42 70 30Q82 12 104 12Q120 10 130 24Q144 36 138 54Q132 70 120 78H82Q68 70 64 56z', BLACK), line('M74 48Q74 32 90 22M112 18Q108 34 122 44Q130 48 131 56', 4, GRAY), near(rect(74, 78, 52, 12, 4), SILVER, 5),
    shape('M80 91H120Q140 94 160 103Q186 115 186 150Q183 212 142 244Q137 248 128 248H72Q63 248 58 244Q17 212 14 150Q14 115 40 103Q60 94 80 91z', '#d8232d'), both('M52 100Q14 108 14 150Q17 212 58 244L66 247Q22 172 52 100z').map(d => fill(d, '#8f1322')),
    both('M52 101Q24 170 66 244').map(d => line(d, 3.5)), line('M66 116Q56 134 56 158', 5, '#f79a94'), text('HYPNOTIC', 100, 152, 14, { w: 70, ...ser, c: '#fde9d9' }), text('POISON', 100, 173, 22, { w: 80, ...ser, c: '#fde9d9' }), text('Dior', 100, 213, 15, { w: 27, ...ser, c: '#fde9d9' })],
  // 목걸이를 감은 듯 고리 진 긴 금색 목, 물방울 몸통, 유리구슬 뚜껑
  'jadore': [shape(oval(100, 31, 21, 19), '#f3f1ea'), line('M89 28Q91 20 99 18', 3.5, '#ffffff'),
    shape('M78 126C64 150 55 176 57 204Q60 230 82 245Q100 250 118 245Q140 230 143 204C145 176 136 150 122 126z', GLASS), fill('M78 126C66 150 61 176 63 202Q66 224 84 233Q100 237 116 233Q134 224 137 202C139 176 134 150 122 126z', '#f4b73f'), fill('M112 128H122C134 150 139 176 137 202Q134 224 116 233Q134 184 112 128z', '#e08f22'), line('M68 224Q82 236 100 236Q118 236 132 224', 3), line('M70 166Q65 186 70 206', 4.5, '#fff0c4'),
    near('M85 48H115Q111 62 112 80Q114 104 124 127Q100 135 76 127Q86 104 88 80Q89 62 85 48z', GOLD, 5), line([[57, 12], [65, 11.5], [73, 11], [81, 11.5], [89, 12], [97, 13.5], [105, 15.5], [113, 18.5], [121, 21]].map(([y, w]) => `M${100 - w} ${y}Q100 ${y + 5} ${100 + w} ${y}`).join(''), 2.5), text("J'adore", 100, 192, 17, { w: 50, ...ser, i: 1 })],
  // 벌집무늬 금빛 돔 어깨, 금색 공 뚜껑, 아래는 연노랑 향수가 비치는 원통
  'mandarine-basilic': [shape(oval(100, 34, 23, 22), GOLD), line('M87 33Q88 23 97 19', 4, '#fff3cd'), near(box(56, 40, 28, 2), GOLD, 5), line('M91 62V80', 4, '#fff3cd'), line('M110 60V80', 2.5),
    fill('M80 84Q48 92 48 126H152Q152 92 120 84z', '#e9c063'), line('M48 123Q49 92 80 84H120Q151 92 152 123', 6), line(comb, 2.5), near(rect(44, 123, 112, 14, 5), GOLD, 4), line('M54 128H112', 2.5, '#fff3cd'),
    fill('M48 137H152V238Q152 244 142 245Q100 251 58 245Q48 244 48 238z', GLASS), fill('M48 137H152V226Q100 234 48 226z', '#f9dd83'), line('M48 137V238Q48 244 58 245Q100 251 142 245Q152 244 152 238V137', 6), line('M51 227Q100 234 149 227', 3), near(rect(64, 146, 72, 72), PAPER, 3.5),
    text('AQUA', 100, 160, 9, { w: 26 }), text('ALLEGORIA', 100, 170, 9, { w: 54 }), text('MANDARINE BASILIC', 100, 179, 6, { w: 54, b: 700, c: '#d9701d' }), near(oval(100, 189, 4, 5), '#f08a2c', 2.5), text('GUERLAIN', 100, 210, 10, { w: 52, b: 700 })],
  // 여덟모로 깎아 벌어진 검은 마개, 어깨를 비스듬히 친 두꺼운 유리, 금테 두른 검은 라벨과 짙은 호박색
  'double-vanille': [shape('M66 12H134L147 24L128 46H72L53 24z', BLACK), line('M59 24H141', 3, GRAY), line('M72 28L80 42M128 28L120 42', 2.5, GRAY), near(box(46, 56, 28, 2), BLACK, 5), line(oval(100, 60, 7), 2.5, GRAY), near(box(74, 46, 6), GLASS, 3.5),
    shape('M74 80H126L156 106V240Q156 248 148 248H52Q44 248 44 240V106z', GLASS), fill('M76 86H124L148 108V226H52V108z', '#cf6a1c'), fill('M76 86H124L132 108H68z', '#f0a04b'), line('M52 108H148V226H52z', 3), line('M76 84L66 108M124 84L134 108', 2.5),
    near(rect(62, 117, 76, 100), GOLD, 4), near(rect(67, 122, 66, 90), BLACK, 2), text('SPIRITUEUSE', 100, 158, 9, { w: 54, c: '#f4e3bd' }), text('DOUBLE VANILLE', 100, 169, 9, { w: 58, c: '#f4e3bd' }), text('GUERLAIN', 100, 201, 10, { w: 50, b: 700, c: '#f4e3bd' })],
  // 부채 모양 파란 뚜껑, 굽이 달린 넓은 술잔 몸통, 목에 단 검은 리본과 금색 단추
  'shalimar': [shape('M68 64Q58 16 100 16Q142 16 132 64Q124 72 100 72Q76 72 68 64z', '#2b4d9b'), fill('M68 64Q58 16 100 16Q82 28 84 70Q74 70 68 64z', '#6d93d6'), line('M84 26Q80 46 85 68M116 26Q120 46 115 68M100 20V32', 2.5), text('Guerlain', 100, 48, 9, { w: 28, ...ser, i: 1, c: '#f6e3a6' }), near(box(72, 38, 12), BLACK, 4.5),
    shape('M84 84H116V95Q140 105 182 111Q189 113 188 122Q178 190 130 225H70Q22 190 12 122Q11 113 18 111Q60 105 84 95z', GLASS), fill('M22 118Q100 98 178 118Q166 172 124 204H76Q34 172 22 118z', '#f6ac3c'), both('M22 118L50 111Q52 168 80 206L70 214Q28 176 22 118z').map(d => fill(d, '#dd7a22')),
    line('M18 117Q100 99 182 117', 3), both('M50 112Q52 168 82 208').map(d => line(d, 3)), line('M82 208H118', 3), shape('M72 226H128L138 240Q140 248 132 248H68Q60 248 62 240z', GLASS, 5),
    near('M112 88L124 84L148 120L136 122L132 132L122 112z', BLACK, 4), near(oval(115, 84, 7), GOLD, 4), text('SHALIMAR', 98, 154, 14, { w: 78, ...ser, b: 700 })],
  // 은색 T자 뚜껑, 검은 가죽이 감싼 옆면, 앞 유리에 비치는 세로 은빛 기둥, 바닥 모서리를 깎은 병
  'prada-lhomme': [shape(box(12, 60, 32, 2), SILVER), line('M78 20V37', 4.5, '#ffffff'), line('M120 18V39', 2.5), near(box(44, 42, 26), SILVER, 5), line('M88 50V66', 4, '#ffffff'), line('M111 48V66', 2.5),
    shape('M46 72H154Q160 72 160 78V232L146 248H54L40 232V78Q40 72 46 72z', GLASS), fill('M40 84H58V226H40z', BLACK), fill('M142 84H160V226H142z', BLACK), fill(rect(58, 84, 84, 142), '#7d7988'), fill(rect(68, 84, 12, 142), '#54505f'), fill(rect(90, 84, 22, 142), '#d9dbe1'), fill(rect(122, 84, 12, 142), '#54505f'),
    line('M43 84H157M43 227H157', 3), line('M58 84V227M142 84V227', 3.5), line('M52 238H148', 2.5), text('PRADA', 100, 112, 17, { w: 58, ...ser, b: 700 }), near('M94 120H106V128Q106 134 100 137Q94 134 94 128z', PAPER, 2.5)],
  // 위쪽만 파랗게 비치고 아래로 까맣게 잠기는 병, 검은 뚜껑
  'luna-rossa-ocean': luna({ cap: BLACK, shine: GRAY, glass: '#1c2340', plates: [fill('M20 88Q20 76 32 75Q100 70 168 75Q180 76 180 88V122Q100 132 20 122z', '#1f63a8'), fill('M20 122Q100 132 180 122V146Q100 156 20 146z', '#24407c'), fill('M20 183Q100 189 180 183V226Q180 240 166 243Q100 251 34 243Q20 240 20 226z', BLACK), line('M31 90V172', 3.5, '#7fb4e4')], seam: '#6c7aa6', name: 'OCEAN' }),
  // 잿빛으로 비치는 유리와 까만 고무 밑동, 은색 뚜껑
  'luna-rossa-carbon': luna({ cap: SILVER, shine: '#ffffff', glass: '#c9ced3', plates: [fill('M20 88Q20 76 32 75H46V186H20z', '#9ba1a9'), fill('M154 75H168Q180 76 180 88V186H154z', '#9ba1a9'), fill('M20 183Q100 189 180 183V226Q180 240 166 243Q100 251 34 243Q20 240 20 226z', BLACK), line('M46 78V184M154 78V184', 2.5)], name: 'CARBON' }),
  // 네모난 검은 병, 반은 장밋빛 금이고 반은 검은 낮은 뚜껑, 어깨 밑을 가르는 금빛 줄
  'man-in-black': [shape(box(12, 66, 24, 3), ROSE), near(rect(67, 12, 16, 24, 3), BLACK), near(rect(97, 12, 12, 24), '#f7d3bf'), line('M83 14V34M109 14V34', 2.5), shape('M38 38H162L168 44V242L162 248H38L32 242V44z', '#383242'), fill('M38 38H162L168 44V88H32V44z', '#17121e'),
    line('M35 90H165', 6, ROSE), line('M41 48V80', 3, GRAY), line('M41 100V234', 3, GRAY), text('BVLGARI', 100, 72, 21, { w: 108, ...ser, c: '#f0c3aa' }), text('BVLGARI', 100, 142, 8, { w: 38, ...ser, c: '#f0c3aa' }), text('MAN', 100, 168, 30, { w: 78, ...ser, c: '#f0c3aa' }), text('IN BLACK', 100, 192, 12, { w: 62, b: 700, c: '#f0c3aa' })],
  // 구릿빛 조약돌. 살굿빛 뚜껑이 활처럼 휘어 덮인다
  'bvlgari-aqva-amara': [shape(oval(100, 169, 86, 77), '#f3cba4'), fill('M21.8 137Q100 100 178.2 137A86 77 0 1 1 21.8 137z', '#b65f2e'), fill('M21.8 137Q100 100 178.2 137L183 152Q100 118 17 152z', '#6f331e'), fill('M24 206Q100 224 176 206A86 77 0 0 1 24 206z', '#e2965c'), line('M22 137Q100 100 178 137', 4), line('M60 108Q76 100 96 99', 4, '#ffffff'), line('M27 172Q29 190 38 204', 4, '#f3cba4'), aqvaText(170, 'AMARA', 38)],
  // 바닷빛 조약돌. 위쪽 은빛 투명 뚜껑 한가운데에 분무 단추
  'bvlgari-aqva': [near('M83 71H117L122 84H78z', GLASS), line('M78 82L83 71H117L122 82', 5), shape(oval(100, 164, 86, 83), '#dfe5e9'), fill('M58 134Q60 104 74 95H126Q140 104 142 134z', '#b9c0c9'), fill('M19 134H181A86 83 0 1 1 19 134z', '#12898f'), fill('M22 200Q100 216 178 200A86 83 0 0 1 22 200z', '#0b5468'), line('M58 132Q60 104 74 96H126Q140 104 142 132', 3), line('M18 135H182', 5), line('M29 150Q26 176 38 200', 4.5, '#7fd3cf'), aqvaText(172, 'POUR HOMME', 58)],
  // 서로 맞물린 두 고리: 보라 유리 테와 은빛 옆면이 S자로 엇갈린다
  'omnia-amethyste': [shape('M26.4 134.1A82 82 0 1 1 173.6 125.9A82 82 0 1 1 26.4 134.1z', '#e2e1e8'), ['M90 12.4A82 82 0 0 0 34.6 146L80 158C62 106 68 46 90 12.4z', 'M110 247.6A82 82 0 0 0 165.4 114L120 102C138 154 132 214 110 247.6z'].map(d => near(d, '#a565cc', 5)),
    near('M58 26Q30 52 28 96Q30 122 40 138L54 141Q38 82 72 26z', '#cf9fe8'), near('M142 234Q170 208 172 164Q170 138 160 122L146 119Q162 178 128 234z', '#7d3fa8'), line('M80 158Q104 156 100 130Q96 104 120 102', 5),
    [...'BVLGARI'].map((c, i) => { const a = (-86 + i * 14.5) * Math.PI / 180; return text(c, +(98 + 64 * Math.cos(a)).toFixed(1), +(94 + 64 * Math.sin(a)).toFixed(1), 12, { ...ser, b: 700, r: Math.round(4 + i * 14.5) }); }), text('OMNIA', 72, 200, 13, { w: 48, ...ser }), text('AMETHYSTE', 74, 211, 7, { w: 40 })],
  'pacific-chill': lv('#bfe4f3', [lvLow(138, '#bdeccb'), lvLow(176, '#7fdb8e'), lvLow(210, '#33b75c')], 'PACIFIC CHILL', 88),
  'le-jour-se-leve': lv('#fbe9da', [lvLow(116, '#fbd7b4'), lvLow(214, '#f3bd8d')], 'LE JOUR SE LÈVE', 92),
  'lv-imagination': lv('#d3e9ea', [lvLow(142, '#a9d3d6'), lvLow(214, '#7fb9bf')], 'IMAGINATION', 84),
  // 납작한 금색 판 뚜껑과 금색 띠, 유리 속에 각지게 깎인 표범 얼굴
  'la-panthere': [shape(box(12, 138, 13, 3), '#ecd6a4', 5), near(box(25, 98, 21), '#c79f58', 4.5), line(times(10, i => `M${59 + i * 9.1} 29v13`), 2.5), shape(box(46, 138, 28, 2), '#ecd6a4', 5), text('Cartier', 100, 66, 18, { w: 56, ...ser, i: 1 }),
    shape('M31 74H169V236Q169 248 157 248H43Q31 248 31 236z', GLASS), fill('M42 80H158L150 176L130 234H70L50 176z', '#f7c98c'), fill('M78 80H122L112 158L120 196H80L88 158z', '#fde6c3'), fill('M50 176L84 188L70 234z', '#eca65f'), fill('M150 176L116 188L130 234z', '#eca65f'),
    line('M42 80H158L150 176L130 234H70L50 176z', 3.5), both('M46 82L58 112L80 90').map(d => line(d, 3)), both('M80 90L89 156L80 196').map(d => line(d, 3)), both('M54 146L87 165L66 166z').map(d => near(d, '#fff3d6', 3)), near('M86 196H114L104 208H96z', '#8a4b2a', 3), line('M100 208V216M80 224Q92 228 100 216Q108 228 120 224M62 190L74 194M138 190L126 194', 3)],
  // 세로 주름 유리, 은색 판 어깨, 목에 묶어 양옆으로 뻗은 살구색 리본, 깎은 유리 뚜껑
  'chloe-edp': [shape('M66 70Q66 62 74 62H126Q134 62 134 70V92Q134 100 126 100H74Q66 100 66 92z', '#e9eef1'), line('M78 64V98M92 64V98M108 64V98M122 64V98', 3), fill(rect(83, 66, 9, 34), SILVER), fill(rect(113, 66, 9, 34), SILVER),
    both('M93 106Q58 82 12 92L25 109L15 128Q62 126 93 116z').map(d => shape(d, '#eec0a3', 5)), both('M92 110Q62 101 34 104').map(d => line(d, 2.5)),
    shape(box(126, 116, 122, 4), GLASS), fill(rect(48, 150, 104, 82), '#f9dfa6'), fill(rect(42, 126, 116, 23), SILVER), line('M44 150H156', 4), line(times(10, i => `M${52.5 + i * 10.6} 156V228`), 2.8), line('M50 234Q100 226 150 234', 2.5), near(rect(89, 102, 22, 18, 5), '#e3aa89', 4), text('Chloé', 100, 144, 15, { w: 38, ...ser, b: 700 })],
  // 말안장 가방처럼 둥근 유리, 하늘빛 가죽을 두른 금색 뚜껑, NOMADE 금판, 옆에 늘어뜨린 파란 끈
  'chloe-nomade': [shape(rect(70, 12, 56, 66, 4), GOLD), near(rect(70, 30, 56, 24), '#7f9cc4', 4), line('M76 20H112', 3, '#fff3cd'), line('M73 64H123', 2.5),
    fill('M58 88H138Q160 90 166 112Q182 164 172 206Q164 240 138 247H58Q32 240 24 206Q14 164 30 112Q36 90 58 88z', GLASS), line('M57 88Q36 90 30 112Q14 164 24 206Q32 240 58 247H138Q164 240 172 206Q182 164 166 112Q160 90 139 88', 6), fill('M52 106H144Q160 160 152 200Q146 226 126 230H70Q50 226 44 200Q36 160 52 106z', '#fbe7a0'), line('M57 106H52Q36 160 44 200Q50 226 70 230H126Q146 226 152 200Q160 160 144 106H139', 3),
    line([[39, 118], [36, 129], [34, 140], [33, 151], [32, 162], [32, 173], [32, 184], [33, 195]].map(([x, y]) => `M${x - 4} ${y}l4 6l4-6M${200 - x - 8} ${y}l4 6l4-6`).join(''), 2.2, '#8a97a3'), near(rect(58, 78, 80, 34, 3), GOLD, 5), text('NOMADE', 98, 100, 13, { w: 60, b: 700 }), strap('M130 74Q156 66 170 90Q184 116 182 150', 5, '#5b82b8'), near('M176 152H188L191 186H173z', '#5b82b8', 3.5), line('M182 160V184', 2)],
  // 아이레: 수틸레사와 같은 병에 올리브빛 도는 노란 유리, 라벨에 이름은 AIRE뿐
  'loewe-aire': loewe.filter(p => p.s !== 'SUTILEZA').map(p => ({ ...p, f: { '#cfe2c6': '#ece6b6', '#97c298': '#dbcf7e' }[p.f] ?? p.f })),
  // 001 맨: 두꺼운 투명 유리벽, 잿빛 도는 나무 뚜껑, 반투명 흰 라벨 밑으로 드러난 살굿빛 향수
  'loewe-001-man': [shape(box(12, 50, 58, 3), '#9b8f82'), line('M85 20V62M94 16V38M96 46V66M105 22V64M114 16V44', 2, '#6d6258'), near(box(70, 28, 6), GLASS, 3.5),
    shape(box(76, 108, 172, 3), GLASS), fill('M56 88H144V222Q144 234 132 234H68Q56 234 56 222z', '#f6d5b8'), fill(rect(56, 88, 88, 86), '#fbfaf6'), line('M56 88H144V222Q144 234 132 234H68Q56 234 56 222z', 3), line('M58 174H142', 2.5),
    text('LOEWE', 100, 116, 20, { w: 62, ...ser, b: 700 }), text('001', 100, 128, 10, { w: 17, ...ser, b: 700 }), text('MAN', 100, 164, 8, { w: 17, b: 700 })],
};
