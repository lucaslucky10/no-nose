// 조 말론 런던, 르 라보
import { rect, box, trap, oval, shape, fill, line, text, INK, GLASS, SILVER, PAPER } from './kit.mjs';
// 조 말론: 바닥이 두꺼운 네모 유리병, 짧고 둥근 은색 뚜껑, 검은 테를 두른 크림색 라벨
export const jo = (juice, a, b) => [
  shape(box(12, 62, 44, 9), SILVER), line('M72 46h56', 3), shape(box(56, 40, 14), SILVER, 5),
  shape(box(70, 136, 178, 10), GLASS), fill(box(98, 116, 126), juice), line('M42 98h116', 3), line('M42 98v126h116V98', 3),
  shape(box(122, 86, 80), '#f7efdb', 4), line(box(128, 74, 68), 2),
  text('JO MALONE', 100, 147, 10, { w: 58, f: 'serif' }), text('LONDON', 100, 157, 7, { w: 30, f: 'serif' }), line('M74 164h52', 1.6),
  text(a, 100, 176, 8.5, { w: Math.min(62, a.length * 5.4), f: 'serif' }), b && text(b, 100, 187, 8.5, { w: Math.min(62, b.length * 5.4), f: 'serif' })];
// 르 라보: 약국에서 쓰는 듯한 투명 원통, 은색 뚜껑, 타자기 글씨 라벨
export const labo = (name, no, juice) => [
  shape(box(12, 50, 52, 5), SILVER), line('M75 54h50', 3), shape(box(64, 38, 16), SILVER, 5),
  shape('M52 80h96q10 0 10 10v146q0 12-12 12H54q-12 0-12-12V90q0-10 10-10z', GLASS), fill('M50 104h100v126q0 8-8 8H58q-8 0-8-8z', juice), line('M50 104h100', 3), line('M100 80v24', 3),
  shape(rect(42, 128, 116, 82), PAPER, 4),
  text('LE LABO', 100, 146, 13, { w: 64, f: 'type', b: 700 }), line('M52 152h96', 1.6), text(name, 100, 170, 13, { w: Math.min(92, name.length * 9), f: 'type', b: 700 }), text(no, 100, 187, 15, { f: 'type', b: 700 }), line('M52 194h96', 1.6), text('EAU DE PARFUM', 100, 204, 8, { w: 66, f: 'type' })];
export default {
  'wood-sage-sea-salt': jo('#e3efe6', 'Wood Sage', '& Sea Salt'), 'lime-basil-mandarin': jo('#eef0b4', 'Lime Basil', '& Mandarin'), 'english-pear-freesia': jo('#f4efc2', 'English Pear', '& Freesia'),
  'orange-bitters': jo('#f8c27a', 'Orange', 'Bitters'), 'myrrh-tonka': jo('#eebd6a', 'Myrrh', '& Tonka'), 'vanilla-scotch': jo('#e8b365', 'Vanilla', 'Scotch'), 'blackberry-bay': jo('#f0e2ec', 'Blackberry', '& Bay'),
  'santal-33': labo('SANTAL', '33', '#f3e7bf'), 'bergamote-22': labo('BERGAMOTE', '22', '#f0f1cf'), 'labdanum-18': labo('LABDANUM', '18', '#f1d79c'), 'another-13': labo('ANOTHER', '13', '#f2f0ea'),
};
