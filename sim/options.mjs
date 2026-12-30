// 每一種生存手段怎麼改配置；補生存（patch.mjs）和效益比較（survive.mjs）共用
import { ROUTES } from "./routes.mjs";
const fill = id => [id, id, id, id];
// 生存技：同職業兩條路線列過的都算候選，不合法的組合會自動跳過
export const lives = r => [...new Map(ROUTES.filter(q => q.job === r.job).flatMap(q => q.four).filter(f => f[1] === "生" && f[0] !== r.main).map(f => [f[0], f])).values()];
// 每一種生存手段：名稱、怎麼改配置
// 復活次數直接加總：飾品共 4 格，裝幾張就能復活幾次。名稱寫「總共幾張」，已經有那麼多張就略過
export const accs = x => ["acc1", "acc2"].flatMap(k => x.cards[k] ?? [x.cards.acc[0], x.cards.acc[0]]);
export const lifeCards = x => accs(x).filter(c => c === 4144).length;
export const revive = n => [`復活卡 ${n} 張`, x => { if (lifeCards(x) >= n) return null; const c = Array.from({ length: 4 }, (_, i) => i < n ? 4144 : x.cards.acc[0]); return { ...x, cards: { ...x.cards, acc1: c.slice(0, 2), acc2: c.slice(2) } }; }];
export const patches = r => [
  ...[1, 2, 3, 4].map(revive), ["鎧甲換血量卡", x => ({ ...x, cards: { ...x.cards, armor: fill(4054) } })], ["鎧甲換防重擊卡", x => ({ ...x, cards: { ...x.cards, armor: fill(4299) } })], ["披風換減傷卡", x => ({ ...x, cards: { ...x.cards, garment: fill(4174) } })],
  ["頭飾換血量卡", x => ({ ...x, cards: { ...x.cards, head: fill(4372) } })], ["鞋子換血量卡", x => ({ ...x, cards: { ...x.cards, shoes: fill(4378) } })], ["VIT 點到 40", x => ({ ...x, want: { ...x.want, vit: 40 } })], ["剩餘天賦點生存", x => ({ ...x, tough: .5 })],
  ...lives(r).map(f => ["換上" + f[0], x => x.skills.includes(f[0]) ? null : { ...x, skills: [...x.skills.slice(0, 4), f[0]] }]), ...r.open ? [["開局技能", x => x.skills.includes(r.open) ? { ...x, open: r.open } : { ...x, open: r.open, skills: [...x.skills.slice(0, 4), r.open] }]] : []];
// 換分支：打王定案時換掉的四招如果含生存技，整組換回來也是一種補法；mode "kit" 連卡片都用原本偏生存的那套
export const swapped = (r, x, whole) => { const y = { ...x, spec: r.spec, skills: r.skills, open: r.open }; return whole ? { ...y, cards: { acc1: [4144, x.cards.acc[0]], acc: x.cards.acc }, want: undefined, tough: undefined, focus: undefined } : y; };
