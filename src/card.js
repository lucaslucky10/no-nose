// 결과 그림(1080x1350): 좋아한 물건이 코가 된 얼굴과 맡아 볼 향수 셋. 그림은 이 기기 안에서만 그린다.
import { bottle } from './view.js';
const W = 1080, H = 1350, INK = '#1b1424', D = "'Bagel Fat One'", B = "'IBM Plex Sans KR'";
const pic = (inner, box, w, h) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="${w}" height="${h}">${inner}</svg>`); });
const file = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
function part(sel, keep) { const s = document.querySelector(sel).cloneNode(true); s.querySelectorAll('[class^="e-"],[class^="m-"]').forEach(e => { if (!e.getAttribute('class').endsWith(keep)) e.remove(); }); return s.innerHTML; }
const thing = (id, w) => pic(document.getElementById('i-' + id).innerHTML, '-8 -4 216 208', w, w * 208 / 216);
const some = (ids, T) => ids.slice(0, 6).map(i => T[i].name).join(', ') + (ids.length > 6 ? ` 외 ${ids.length - 6}개` : '');
export async function card({ like, hate, list, T, host }) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  const bg = like.length ? T[like[0]].bg : '#ffc82e', names = list.slice(0, 3).map(r => r.p), text = '내 코가 고른 향수 AI는 코가 없다 좋아요 싫어요, 외 개 0123456789' + host + [...like, ...hate].map(i => T[i].name).join('') + names.map(p => p.brand + p.name).join('');
  await Promise.all([`400 100px ${D}`, `700 60px ${B}`, `600 34px ${B}`].map(f => document.fonts.load(f, text)));
  const fit = (s, y, size, font, max, at = W / 2, align = 'center', ink = INK) => { x.fillStyle = ink; x.textAlign = align; do x.font = `${font.replace('$', size)}`; while (x.measureText(s).width > max && --size > 20); x.fillText(s, at, y); };
  x.fillStyle = bg; x.fillRect(0, 0, W, H);
  fit('내 코가 고른 향수', 146, 112, `400 $px ${D}`, 960);
  const nose = like[0] ?? hate[0], [e, n, m] = await Promise.all([pic(part('.eyes', 'like'), '0 0 400 124', 500, 155), thing(nose, 330), pic(part('.mouth', 'like'), '0 0 200 84', 250, 105)]);
  x.drawImage(e, 290, 196); x.drawImage(n, 375, 318); x.drawImage(m, 415, 640);
  // 볼 자리에 나머지 좋아한 물건
  const side = await Promise.all(like.slice(1, 5).map(id => thing(id, 170))); side.forEach((i, k) => x.drawImage(i, k % 2 ? 800 : 110, 380 + Math.floor(k / 2) * 180));
  fit(like.length ? '좋아요 ' + some(like, T) : '싫어요 ' + some(hate, T), 798, 36, `600 $px ${B}`, 980);
  if (like.length && hate.length) fit('싫어요 ' + some(hate, T), 846, 36, `600 $px ${B}`, 980);
  x.fillStyle = '#fff'; x.fillRect(0, 872, W, 384); x.fillStyle = INK; x.fillRect(0, 1256, W, 94); x.fillRect(40, 1136, W - 80, 9); // 선반
  const own = p => file('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(bottle(p, T).replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="246"')));
  const jars = await Promise.all(names.map(p => p.d ? file(`bottles/${encodeURIComponent(p.id)}.svg`).catch(() => own(p)) : own(p)));
  names.forEach((p, i) => { const at = 200 + i * 340; x.drawImage(jars[i], at - 90, 897, 188, 244); fit(String(i + 1), 960, 58, `400 $px ${D}`, 60, at - 126); fit(p.name, 1192, 38, `700 $px ${B}`, 316, at); if (p.brand) fit(p.brand, 1234, 28, `600 $px ${B}`, 316, at); });
  fit('AI는 코가 없다', 1321, 50, `400 $px ${D}`, 460, 60, 'left', '#fff'); fit(host, 1319, 30, `600 $px ${B}`, 500, 1020, 'right', '#fff');
  return new Promise(ok => c.toBlob(ok, 'image/png'));
}
