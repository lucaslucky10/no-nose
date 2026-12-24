// API 답변 원문 → 향수마다 냄새 낱말과 근거 문장. 새 주의 응답을 넣어도 같은 규칙으로 돈다.
import { THINGS, MISSING } from './things.mjs';
import { NAMES, NOT_PERFUME, WRONG } from './names.mjs';
const GENERIC = /^(edp|edt|오드|퍼퓸|뚜왈렛|향수|고체|솔리드|오드퍼퓸|parfum|eau|de|for|the|바디미스트|\d+(ml|g)?.*)$/i;
export const clean = t => t.replace(/\[([^\]]*)\]\([^)\s]*\)/g, '$1').replace(/https?:\/\/[^\s)\]]+/g, '').replace(/\[\d+(?:,\s*\d+)*\]/g, '')
  .replace(/\\([()\-~\[\]])/g, '$1').replace(/[*#`_]+/g, '').replace(/\((?:[\w-]+\.)+[a-z]{2,}(?:\.[a-z]{2})?\)/g, '').replace(/[ \t]+/g, ' ');
// 띄어쓰기가 달라도 같은 이름으로 본다
const esc = s => [...s.replace(/\s+/g, '')].map(c => c.replace(/[.*+?^${}()|[\]\\]/, '\\$&')).join('\\s*');
const known = name => NAMES.find(n => n[3].test(name));
function aliases(name) {
  const k = known(name); if (k?.[4]) return k[4].map(s => s.replace(/\\/g, ''));
  const base = name.replace(/\(.*?\)/g, '').replace(/\[.*?\]/g, '').trim();
  const cut = base.split(/\s+/).filter(w => !GENERIC.test(w)).join(' ');
  const rest = cut.split(' ').slice(1).join(' ');
  return [...new Set([name, base, cut, rest.length > 3 ? rest : '', ...(k ? [k[1] + ' ' + k[2], ...(k[5] ?? [])] : [])])].filter(s => s.length > 1);
}
function spots(text, name) {
  const list = aliases(name).sort((x, y) => y.length - x.length); if (!list.length) return [];
  const re = new RegExp(list.map(esc).join('|'), 'gi');
  return [...text.matchAll(re)].map(m => [m.index, m.index + m[0].length]);
}
// "흔한 레몬 대신", "비누보다는"처럼 아니라고 말한 낱말은 세지 않는다
const denied = (t, end) => /^\s*(향|냄새)?\s*((이?나|·|\/)\s*\S{1,6}\s*)?(대신|보다|없이|이 아니|가 아니|이?\s*거의 없|과는 결이 달|이 부담|이 나는지)/.test(t.slice(end, end + 18));
// 그 향수를 설명하는 줄이 아니라 고르는 법을 안내하는 줄
const ADVICE = /알려주|예산|고를 때|고려해 볼|선택 시|선택하는|선택 팁|취향별로|좁혀|선호하시|어떤 분위기|상황별|\?\s*$|^\s*[-•]?\s*(고려 사항|참고 사항|유의 사항|추천 대상)|\[\[|\]\(\)/;
const LABEL = /^\s*[-•]?\s*(향|특징|설명|주요|노트|추천|이미지|매력|가격|용량)/;
export function words(seg) {
  const hit = {};
  for (const th of THINGS) for (const m of seg.matchAll(th.re)) if (!denied(seg, m.index + m[0].length)) (hit[th.id] ??= []).push(m[0]);
  return hit;
}
function tidy(s) {
  // 문장 끝의 인용 번호, 가격과 별점, 링크 안내, 출처 표시를 뗀다
  s = s.replace(/\s+/g, ' ').trim().replace(/(?<=[가-힣)”"])\s\d(?=\s*(?:[→+.,]|$))/g, '').replace(/^>\s*/, '').replace(/^₩[\d,]+\s*—\s*/, '').replace(/^\d\.\d★\s*\([\d,]+ reviews\)\s*—\s*/, '').replace(/^[^—.]{1,14}\s—\s(?=.{20})/, '')
    .replace(/^.{0,24}제품의 상세 페이지로 이동합니다\.?\)?\s*[:：]?\s*/, '').replace(/\s*\(출처[^)]*\)/g, '').replace(/^["“]([^"”]+)["”]$/, '$1').replace(/\s+([.,])/g, '$1');
  for (let i = 0; i < 4; i++) s = s.replace(/^[\s\-–—:：•|,.*()]+/, '').replace(/^\([^)]{0,60}\)\s*/, '')
    .replace(/^(남성용[^)]*\)|[A-Za-z][^:：()]{0,50}\))\s*[:：]?\s*/, '')
    .replace(/^(오 드 (퍼퓸|뚜왈렛|코롱)|오드퍼퓸|코롱|EDP|EDT|\d+ml|향의 특징|향조 ?특징|향 ?특징|향의 느낌|향 느낌|향 계열|향조|핵심 노트|분위기|느낌|느낌상|계열|특징|설명|추천 이유|추천 향|매력|이미지|노트|주요 노트)(\s*\([^)]*\))?\s*[:：—-]\s*/, '').replace(/^(은|는|이|가|의)\s+/, '').replace(/^[^()]{0,12}\)\s*[:：]\s*/, '').replace(/^추천 포인트\s*[:：]\s*/, '');
  return s.replace(/[\s\-–—:•|,]+$/, '').trim();
}
// 다른 향수를 설명한 문장이거나 앞이 잘린 문장이면 근거로 쓰지 않는다
const CUT = /^(처럼|부터|또는|까지|보다는?|[와과] 같은|등[의은도]? |도 |나 |이나 )/;
// 쇼핑몰 상품 제목을 그대로 옮긴 것과 끝이 잘린 문장
const GOODS = /승무원|명품 수제|\d\+\d|롱래스팅|(향수|비누향|우디향|살냄새|퍼퓸|샌달우드).*\d+ ?ml( |$)(?!.*[.요다]$)|\d+ ?ml .*(향수|비누향|살냄새|머스크향|우디향)$|(어우러지|더했|되었|하였)$/;
const other = (s, k) => NAMES.some(n => n[0] !== k?.[0] && n[1] !== k?.[1] && n[1].length > 2 && s.includes(n[1])) || NAMES.some(n => n[0] !== k?.[0] && n[2].length > 3 && !Object.keys(words(n[2])).length && !/^오 드|머스크|로즈|피오니|매그놀리아|네롤리|프리지아/.test(n[2]) && /[가-힣]{2}/.test(n[2]) && n[2] !== k?.[2] && !k?.[2]?.includes(n[2]) && s.includes(n[2]));
// '카모 - (선물포장) …'처럼 다른 향수 이름으로 시작하는 소제목
const head = (l, k) => { const t = l.replace(/^[\s•\-]+/, '').split(/\s+[-–(]|\s*[:：]/)[0].trim(); return t.length > 1 && NAMES.some(n => n[0] !== k?.[0] && n[2] === t); };
function sentence(seg) {
  const parts = seg.split(/(?<=[.!?])\s+|\n/).map(tidy).filter(s => s.length > 5);
  const best = parts.map(p => [Object.keys(words(p)).length, p]).sort((a, b) => b[0] - a[0])[0];
  if (!best || !best[0]) return null;
  return best[1];
}
// 이름 사전에 없는 향수는 AI 두 곳 이상이 설명했을 때만 넣는다. '브랜드 솔리드 퍼퓸'처럼 향이 여러 개인 제품군 이름은 향수 하나로 치지 않는다
const LINE = /^\S+\s+(솔리드|고체|퍼퓸|오드|오 드)\s*(퍼퓸|향수|밤)?$/;
const shortName = n => n.replace(/\s*\d+(ml|g)\b.*$/, '').replace(/\s*\([^)]*\)?$/, '').replace(/\s*[-–]\s*/g, ' ').replace(/ 공식 EDP$/, '').trim();
export function extract(api) {
  const cat = 'products-beauty-fragrance', out = new Map(), answers = [];
  for (const r of api.results) {
    if (!r.question.categories.includes(cat)) continue;
    const label = Object.fromEntries(r.models.map(m => [m.model_id, m.name]));
    for (const a of r.responses) {
      if (!a.response_text) continue;
      const text = clean(a.response_text); answers.push({ q: r.question, a, text });
      const ents = (a.entities ?? []).map(e => ({ ...e, at: spots(text, e.name) }));
      const all = ents.flatMap(e => e.at.map(p => ({ key: known(e.name)?.[0] ?? e.slug, s: p[0], e: p[1] }))).sort((x, y) => x.s - y.s || y.e - x.e);
      const starts = all.filter((x, i) => !all.some((y, j) => j !== i && y.s <= x.s && y.e >= x.e && (y.e - y.s > x.e - x.s)));
      for (const e of ents) {
        if (NOT_PERFUME.test(e.name)) continue;
        const k = known(e.name), key = k?.[0] ?? e.slug;
        for (const p of starts.filter(x => x.key === key)) {
          const next = starts.find(x => x.s >= p.e && x.key !== key);
          let seg = text.slice(p.e, Math.min(next?.s ?? text.length, p.e + 330));
          const cutAt = [/\n\s*(-{3,}|💡|#|\d+[.)]\s|[①-⑳])/, /\n(?=\s*[-•]?\s*[^\n:]{2,40}(계열|타입|취향)\b[^\n]{0,20}\n)/, /\n\s*\n(?!\s*[-•]?\s*(향|특징|설명|주요|추천|이미지|가격))/].map(x => seg.search(x)).filter(i => i > 18);
          if (cutAt.length) seg = seg.slice(0, Math.min(...cutAt));
          // 다음 향수가 다른 줄에 있으면 그 줄 앞에서 끊고, 끝에 남은 소제목도 뺀다. 표는 자기 행까지만 본다
          const nl = text.lastIndexOf('\n', next?.s ?? 0), row = text.slice(text.lastIndexOf('\n', p.s) + 1, p.e).trimStart().startsWith('|');
          if (next && nl > p.e) seg = seg.slice(0, nl - p.e);
          if (row) seg = seg.split('\n')[0].split('|').slice(0, 2).join(' ');
          let lines = seg.split('\n').filter((l, i) => i === 0 || !ADVICE.test(l)); { const i = lines.findIndex((l, i) => i > 0 && !/[.요다]\s*$/.test(l) && (other(l, k) || head(l, k))); if (i > 0) lines = lines.slice(0, i); } // 다른 향수의 소제목이 나오면 거기서 끝 if (ADVICE.test(lines[0]) && /\?|알려주|\[\[|\]\(\)/.test(lines[0])) continue;
          const last = lines.at(-1).trim(); if (lines.length > 1 && last.length < 46 && !LABEL.test(last) && !/[.요다]$/.test(last)) lines.pop();
          seg = lines.join('\n');
          // 한 줄에 여러 향수를 견주는 문장은 그 향수 몫의 마디까지만 본다
          if (next && !/\n/.test(text.slice(p.e, next.s))) seg = seg.replace(/(,|이고|며|고,)\s*[^,]{0,14}$/, '');
          // 같은 칸에 있어도 다른 향수를 말하는 문장의 냄새는 세지 않는다
          const hit = words(seg.split(/(?<=[.!?])\s+|\n/).filter(s => !other(s, k) && !/(다면|하면|라면|때는?)\s*$/.test(s) && !WRONG.some(([id, t]) => id === key && s.includes(t))).join('\n')); if (!Object.keys(hit).length) continue;
          const quote = sentence(seg); if (!quote || CUT.test(quote) || GOODS.test(quote) || other(quote, k) || WRONG.some(([id, t]) => id === key && quote.includes(t))) continue;
          const P = out.get(key) ?? { id: k ? key : shortName(e.name).toLowerCase().replace(/[^0-9a-z가-힣]+/g, '-'), brand: k?.[1] ?? '', name: k?.[2] ?? shortName(e.name), slug: e.slug, said: [] };
          const prev = P.said.find(s => s.model === a.model_id && s.q === r.question.slug);
          const rec = { model: a.model_id, ai: label[a.model_id], q: r.question.slug, ask: r.question.text, week: a.week_start, quote, things: Object.keys(hit), miss: MISSING.filter(([, re]) => re.test(seg)).map(m => m[0]) };
          if (!prev) P.said.push(rec); else { const things = [...new Set([...prev.things, ...rec.things])], miss = [...new Set([...prev.miss, ...rec.miss])]; Object.assign(prev, rec.things.length > prev.things.length ? rec : {}, { things, miss }); } // 한 답에서 두 번 말했으면 냄새는 합치고 더 자세한 문장을 남긴다
          out.set(key, P);
        }
      }
    }
  }
  const byWeek = Object.groupBy(answers, x => x.a.week_start), weekly = Object.fromEntries(Object.entries(byWeek).map(([w, xs]) => [w, { facts: facts(xs), stages: stages(xs) }]));
  return { ...total([...out.values()].filter(P => P.brand || (!LINE.test(P.name) && new Set(P.said.map(s => seat(s.model))).size > 1)), weekly), questions: api.results.filter(r => r.question.categories.includes(cat)).map(r => ({ slug: r.question.slug, text: r.question.text })) };
}
// 같은 AI의 새 버전은 같은 곳으로 센다
export const seat = model => (/^anthropic/.test(model) ? 'Claude' : /^google/.test(model) ? 'Gemini' : /^openai/.test(model) ? 'ChatGPT' : ({ 'serpapi/google-ai-overview': 'Google AI Overviews', 'serpapi/google-ai-mode': 'Google AI Mode', 'serpapi/naver-ai-mode': 'Naver AI Tab', 'serpapi/naver-ai-overview': 'Naver AI Briefing', 'serpapi/bing-copilot': 'Microsoft Copilot' })[model] ?? model);
// 향수마다 냄새를 말한 AI 수를 세고, 주마다 센 숫자를 더한다
function total(list, weekly) {
  const perfumes = list.map(P => {
    const said = P.said.map(s => ({ ...s, by: seat(s.model) })).sort((a, b) => b.week.localeCompare(a.week) || b.things.length - a.things.length), n = {};
    for (const s of said) for (const t of s.things) (n[t] ??= new Set()).add(s.by);
    return { ...P, said, things: Object.entries(n).map(([id, s]) => [id, s.size]).sort((a, b) => b[1] - a[1]), miss: [...new Set(said.flatMap(s => s.miss))] };
  }).sort((a, b) => b.said.length - a.said.length || b.things.length - a.things.length);
  const sum = { facts: {}, stages: {} }; for (const { facts: f, stages: g } of Object.values(weekly)) {
    for (const k in f) sum.facts[k] = (sum.facts[k] ?? 0) + f[k]; for (const k in g) { const t = sum.stages[k] ??= [0, 0]; t[0] += g[k][0]; t[1] += g[k][1]; } }
  return { perfumes, ...sum, weekly };
}
// 새 주의 결과에 지난 주들을 더한다. 같은 AI가 같은 질문에 다시 답했으면 새 답만 남기고, 반년(26주)이 지난 답은 뺀다
export function merge(now, old, week) {
  const from = new Date(new Date(week + 'T00:00Z').getTime() - 26 * 7 * 864e5).toISOString().slice(0, 10), by = new Map(now.perfumes.map(p => [p.id, { ...p, said: [...p.said] }]));
  for (const p of old.perfumes) { const q = by.get(p.id); if (!q) { by.set(p.id, p); continue; } for (const s of p.said) if (!q.said.some(x => seat(x.model) === seat(s.model) && x.q === s.q)) q.said.push(s); }
  const list = [...by.values()].map(p => ({ ...p, said: p.said.filter(s => s.week > from) })).filter(p => p.said.length);
  const weekly = Object.fromEntries(Object.entries({ ...old.weekly, ...now.weekly }).filter(([w]) => w > from)), qs = new Map([...(old.questions ?? []), ...now.questions].map(q => [q.slug, q]));
  return { ...total(list, weekly), questions: [...qs.values()].filter(q => now.questions.some(x => x.slug === q.slug) || list.some(p => p.said.some(s => s.q === q.slug))) };
}
// 냄새마다 '시작하는 냄새'로 말한 문장 수와 '남는 냄새'로 말한 문장 수. 병의 층과 맡는 순서를 이 숫자로 정한다.
export function stages(answers) {
  const n = {}, add = (part, i) => { for (const id of Object.keys(words(part))) (n[id] ??= [0, 0])[i]++; };
  for (const { text } of answers) for (const s of text.split(/(?<=[.!?])\s+|\n/)) {
    let m = s.match(/^(.*?)시작(.*)$/); if (m) { add(m[1], 0); add(m[2], 1); continue; }
    if ((m = s.match(/^(.*?)(?:뒤로|지나면?|후에)(.*)(?:잔향|마무리|남)/))) { add(m[1], 0); add(m[2], 1); continue; }
    if ((m = s.match(/([^,.]{0,40})(?:잔향|베이스)/))) add(m[1], 1);
  }
  return n;
}
export function facts(answers) {
  const self = /(저는|제가|저도|AI(인|는|라서)|인공지능)[^.\n]{0,25}(향|냄새|시향)[^.\n]{0,25}(못|없|불가|어렵)/;
  const go = /시향|착향|맡아 ?보|맡아본/;
  const rec = answers.filter(x => !/디스커버리/.test(x.q.text));
  return { answers: answers.length, admits: answers.filter(x => self.test(x.text)).length, recs: rec.length, goSmell: rec.filter(x => go.test(x.text)).length };
}
