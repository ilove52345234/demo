// 參與排名的 17 條職業路線（二轉含進階、忍者與神槍手含覺醒）；吟遊詩人與舞孃共用職業代號，以性別區分
export const JOBS = ["knight", "crusader", "wizard", "sage", "hunter", "bard", "dancer", "priest", "monk", "assassin", "rogue", "blacksmith", "alchemist", "star_gladiator", "soul_linker", "ninja", "gunslinger"];
export const gameJob = id => id === "dancer" ? ["bard", "f"] : [id, "m"];
