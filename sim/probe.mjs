import { boot } from "./boot.mjs"; import { writeFileSync } from "node:fs";
const app = await boot(); const s = await app.newPage();
const out = await s.page.evaluate(() => {
  const jobs=[...G.Wt,...G.za].map(j=>j.id), o={jobs:{},skills:{}};
  for(const j of jobs){const h={...G.OI(j),job:j,promotion:j,look:{gender:"m"}};const adv=G.glastAdvancement(h);h.advancedJob=adv?.id;
    const t=Object.values(G.It).filter(t=>G.ao(j).includes(t.job));
    o.jobs[j]={def:Object.fromEntries(Object.entries(G._e(j)).filter(([k,v])=>typeof v!=="function")),adv,limit:G.specializationLimit(h),line:G.ao(j),cap:G.awakenJobCap$(h,G.Oa[3]),talents:t.map(t=>({...t,name:G.d(t.name)}))}}
  for(const [id,k] of Object.entries(G.we)) o.skills[id]={...Object.fromEntries(Object.entries(k).filter(([a,v])=>typeof v!=="function")),name:G.d(k.name)};
  o.oa=G.Oa;o.kh=G.kh;o.zs=G.ua;o.dk=G.dk;o.Ue=G.Ue;o.fw=G.fw;o.stages=G.stages()&&Object.keys(G.stages());o.src={loadout:G.yg.toString().slice(0,6000),ob:G.ob.toString(),Mv:G.Mv.toString(),Sh:G.Sh.toString()};
  return JSON.stringify(o,(k,v)=>typeof v==="function"?undefined:v);
}); writeFileSync(process.argv[2], out); await app.close();
