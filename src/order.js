// 뿌린 직후 나는 냄새인지 오래 남는 냄새인지. n = [처음 난다고 쓴 문장 수, 남는다고 쓴 문장 수] (AI 답변에서 셈)
// 문장이 두 개도 안 되면 이름을 붙이지 않고 자리만 정한다.
export const stage = n => (!n || n[0] + n[1] < 2 ? '' : n[1] > n[0] ? '오래 남는 냄새' : '뿌린 직후 냄새');
const when = n => (n && n[0] + n[1] ? n[1] / (n[0] + n[1]) : 0.5);
export const byTime = (list, S) => [...list].sort((a, b) => when(S[a[0]]) - when(S[b[0]]) || b[1] - a[1]);
export const changes = (ids, S) => { const s = ids.map(id => stage(S[id])); return s.includes('뿌린 직후 냄새') && s.includes('오래 남는 냄새'); };
