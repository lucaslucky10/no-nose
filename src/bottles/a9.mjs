// 비아 퍼퓸, 이매지너리 오서스, 멈칫
import { rect, box, oval, shoulder, shape, fill, line, text, GLASS, BLACK, PAPER } from './kit.mjs';
import { SHINE, chrome } from './daily.mjs';

// 비아 퍼퓸 표시: 굵은 세로획으로 된 세 글자와 점
const via = (x, y, k = 1) => line(`M${x} ${y}v${9 * k}q0 ${4 * k} ${5 * k} ${4 * k}V${y}M${x + 11 * k} ${y}v${13 * k}M${x + 17 * k} ${y + 13 * k}V${y + 3 * k}q0 ${-3 * k} ${6 * k} ${-3 * k}v${13 * k}M${x + 17 * k} ${y + 7 * k}h${6 * k}M${x + 28 * k} ${y + 12.5 * k}v.5`, 3 * k);

// 30ml: 은색 원통 뚜껑, 어깨가 둥근 투명 원통, 두꺼운 유리 바닥, 비스듬히 붙은 흰 동그라미 라벨
const basic = (name, w, juice, size = 9.5) => [
  ...chrome(56, 76),
  shape(shoulder(88, 104, 160, 40, 12), GLASS), fill('M58 130Q58 100 88 100H112Q142 100 142 130V206Q142 216 132 216H68Q58 216 58 206z', juice), line('M56 206Q56 219 70 219H130Q144 219 144 206M52 230Q100 239 148 230', 3), line('M101 90V126', 2.5), line('M61 124Q62 108 76 103', 3, '#ffffff'),
  shape(oval(94, 168, 38), PAPER, 4), text(name, 96, 164, size, { w, b: 700, r: 28 }), text('PERFUME', 92, 174, 5, { w: 20, r: 28 }), via(73, 184, .9)];

// 10ml: 검은 원통 뚜껑, 길고 가는 투명 유리관, 세로로 붙은 좁은 흰 라벨
const travel = (name, w) => [
  shape(rect(80, 12, 40, 68, 3), BLACK), line('M88 20V72', 3, SHINE),
  shape(rect(76, 80, 48, 168, 8), GLASS), fill(rect(83, 96, 34, 134, 7), '#f1f2dd'), line('M78 91H122', 3), line('M82 224Q82 233 91 233H109Q118 233 118 224', 3), line('M100 92V110M100 204V222', 2.2), line('M82 100V214', 2, '#ffffff'),
  shape(rect(85, 108, 32, 98, 5), PAPER, 3.5), text(name, 99, 113, 9.5, { w, b: 700, r: 90, a: 'start' }), text('PERFUME', 91, 113, 5.5, { w: 24, r: 90, a: 'start' }), via(91, 187, .62)];

// 위스퍼드 미스에 찍힌 조각상: 왼쪽 위에서 비스듬히 내려오는 옷자락과 그 끝의 두 다리
const ROBE = 'M44 98H82Q84 114 98 122Q112 128 118 140Q128 142 126 152Q118 156 122 162Q128 170 120 176Q112 174 110 182Q100 182 94 170Q84 170 76 160Q62 162 52 150Q42 134 44 98z';
const LEGS = 'M63 158Q69 167 68 175Q63 179 66 185L70 194Q75 197 78 191Q80 182 77 174L78 160M90 168Q97 181 96 192Q90 197 93 204L98 217Q104 221 107 214Q109 203 106 194Q105 186 108 178';

export default {
  'via-bitter-peach': basic('BITTER PEACH', 60, '#fbeedd'),
  'via-rose-freak': basic('ROSE PRICK', 52, '#f8e9e6'),
  'via-lichen': travel("LICHEN D'ECOSSE", 66),
  'via-blanche': travel('BLANCHE', 42),

  // 은색 원통 뚜껑, 어깨가 살짝 기운 납작한 네모 병, 연노랑 액체, 겹겹이 두른 금색 네모 테, 왼쪽 위에서 내려오는 조각상 다리
  'whispered-myth': [
    ...chrome(52, 73),
    shape('M34 96Q34 92 42 91L80 85H120L158 91Q166 92 166 96V240Q166 248 158 248H42Q34 248 34 240z', GLASS), fill('M40 98H160V238Q160 240 158 240H42Q40 240 40 238z', '#f6e7a4'), line('M38 238H162', 3), line('M88 87Q100 95 112 87', 2.5),
    ...[[50, 107, 100, 123, 3, '#c9993a'], [57, 115, 86, 107, 2.4, '#cfa348'], [64, 123, 72, 91, 2, '#d6ae58'], [71, 131, 58, 75, 1.6, '#dbb868']].flatMap(([x, y, w, h, t, c], i) => [fill(rect(x, y, w, h), c), fill(rect(x + t, y + t, w - 2 * t, h - 2 * t), ['#f6e7a4', '#f7eaaf', '#f9eebc', '#fbf3cd'][i])]),
    // 옷자락에 싸인 몸 → 구부린 왼다리, 곧게 뻗은 오른다리
    fill(ROBE, '#9b9b94'), fill(LEGS, '#c9c8be'), fill('M48 98H62Q58 122 70 142Q80 154 82 168Q70 160 56 158Q46 144 44 120z', '#6f6f69'), line(ROBE, 3.5), line(LEGS, 3),
    line('M70 100Q70 122 86 136Q100 148 102 162M80 116Q84 130 98 140Q110 148 112 158M56 112Q60 134 76 148', 1.8, '#4b4b48'), line('M76 104Q78 120 90 130M66 126Q74 142 88 152', 1.6, '#e4e3da')],

  // 병만큼 긴 검은 뚜껑, 진한 갈색 네모 병, 글자 수가 한 줄씩 줄어드는 흰 세리프 글씨
  'mumchit-bunny-soap': [
    shape(rect(68, 12, 64, 88, 4), BLACK), line('M88 20V92', 3.5, SHINE), line('M122 22V92', 2, '#46404f'),
    shape(rect(50, 100, 100, 148, 10), '#7a3216'), fill(rect(58, 110, 70, 126, 6), '#a34a1f'), fill('M130 106H140Q144 107 144 112V236Q144 242 138 242H130z', '#4d1d10'), line('M129 106V240M58 238H129', 3), line('M95 100V108', 5), line('M103 170L109 200', 2, '#5f2411'),
    ...[['STAY', 46, 129], ['PER', 34, 144], ['FU', 23, 159], ['M', 14, 174], ['E', 9.5, 189]].map(([s, w, y]) => text(s, 93, y, 18, { w, f: 'serif', c: '#f4e6d6' })),
    text('BUNNY SOAP', 93, 211, 9, { w: 54, f: 'serif', b: 700, c: '#f4e6d6' }), line('M72 217H114M78 222H108', 1.3, '#d9bfa8'), text('MUMCHIT', 93, 234, 7, { w: 32, c: '#f4e6d6' })],
};
