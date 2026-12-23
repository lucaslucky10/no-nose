// 결과 그림(1080x1350): 좋아한 물건이 코가 된 얼굴과 맡아 볼 향수 셋. 그림은 이 기기 안에서만 그린다.
const W = 1080, H = 1350, INK = '#1b1424', D = "'Bagel Fat One'", B = "'IBM Plex Sans KR'";
const pic = (inner, box, w, h) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="${w}" height="${h}">${inner}</svg>`); });
function part(sel, keep) { const s = document.querySelector(sel).cloneNode(true); s.querySelectorAll('[class^="e-"],[class^="m-"]').forEach(e => { if (!e.getAttribute('class').endsWith(keep)) e.remove(); }); return s.innerHTML; }
const thing = (id, w) => pic(document.getElementById('i-' + id).innerHTML, '-8 -4 216 208', w, w * 208 / 216);
export async function card({ like, hate, list, T, host }) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  const bg = like.length ? T[like[0]].bg : '#ffc82e', names = list.slice(0, 3).map(r => r.p), text = '내 코가 고른 향수 AI는 코가 없다 좋아요 싫어요, 123' + host + [...like, ...hate].map(i => T[i].name).join('') + names.map(p => p.brand + p.name).join('');
  await Promise.all([`400 100px ${D}`, `700 60px ${B}`, `600 34px ${B}`].map(f => document.fonts.load(f, text)));
  const fit = (s, y, size, font, max, at = W / 2, align = 'center', ink = INK) => { x.fillStyle = ink; x.textAlign = align; do x.font = `${font.replace('$', size)}`; while (x.measureText(s).width > max && --size > 20); x.fillText(s, at, y); };
  x.fillStyle = bg; x.fillRect(0, 0, W, H);
  fit('내 코가 고른 향수', 146, 112, `400 $px ${D}`, 960);
  const nose = like[0] ?? hate[0], [e, n, m] = await Promise.all([pic(part('.eyes', 'like'), '0 0 400 124', 500, 155), thing(nose, 330), pic(part('.mouth', 'like'), '0 0 200 84', 250, 105)]);
  x.drawImage(e, 290, 196); x.drawImage(n, 375, 318); x.drawImage(m, 415, 640);
  // 볼 자리에 나머지 좋아한 물건
  const side = await Promise.all(like.slice(1, 5).map(id => thing(id, 170))); side.forEach((i, k) => x.drawImage(i, k % 2 ? 800 : 110, 380 + Math.floor(k / 2) * 180));
  fit(like.length ? '좋아요 ' + like.map(i => T[i].name).join(', ') : '싫어요 ' + hate.map(i => T[i].name).join(', '), 812, 36, `600 $px ${B}`, 980);
  if (like.length && hate.length) fit('싫어요 ' + hate.map(i => T[i].name).join(', '), 862, 36, `600 $px ${B}`, 980);
  x.fillStyle = '#fff'; x.fillRect(0, 900, W, 330); x.fillStyle = INK; x.fillRect(0, 1230, W, 120);
  names.forEach((p, i) => { const y = 975 + i * 96; fit(String(i + 1), y, 58, `400 $px ${D}`, 60, 60, 'left'); fit(p.name, y, 52, `700 $px ${B}`, p.brand ? 560 : 860, 130, 'left'); if (p.brand) fit(p.brand, y, 32, `600 $px ${B}`, 300, 1020, 'right'); });
  fit('AI는 코가 없다', 1306, 50, `400 $px ${D}`, 460, 60, 'left', '#fff'); fit(host, 1304, 30, `600 $px ${B}`, 500, 1020, 'right', '#fff');
  return new Promise(ok => c.toBlob(ok, 'image/png'));
}
