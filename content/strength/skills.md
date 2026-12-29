---
title: 技能實測排行
group: 強度與測試
order: 87
summary: 每個職業全部技能的官方測試場成績，選主力技能前先看這頁
version: 2.14.1
---

<!-- 這頁由 sim/skill-report.mjs 產生，請改程式或重跑測試，不要手改 -->

每一招都照官方技能測試場的規則單獨測：300 秒、單體 1 隻與群體 40 隻各 3 次、15 張普通卡、寶箱道具 +10。條件見[模擬測試方法](methods.md#skill)。

> [!NOTE]
> 這裡只看單招輸出。波利不會動也不會攻擊，所以**貼身和地面技能會比實戰好看**，選主力時還要看攻擊方式。

括號內是該項在職業內的名次；綜合依單體與群體的幾何平均排序。▲ 表示群體成績被測試場的規則壓低：每隻波利只有 125 萬 HP，一發打死後多出來的傷害不算。「不限血量群體」把波利的 HP 調到打不死，看得出真正的群體輸出，名次只供參考。武器只比有 T4 掉落來源的。

<a id="knight"></a>

## 騎士

| 綜合 | 技能 | 單體 DPS | 群體 DPS | 不限血量群體 | 攻擊方式 | 吃的攻擊力 | 最佳武器 | 最有效的天賦（單體／群體） |
|---:|---|---:|---:|---:|---|---|---|---|
| 1 | [投擲長矛攻擊](../wiki/skills/knight.md#knight-spear_boomerang) | 98.7 萬（6） | 4,732 萬▲（1） | 22,623 萬（1） | 貫穿投射 | 近戰（STR） | [步兵長矛](../wiki/equip/weapon.md#1407) | 龍之矛 +48%／+58%<br>雙矛 +60%／+35%<br>真實打擊 +23%／+11% |
| 2 | [怪物互擊](../wiki/skills/knight.md#knight-bowling_bash) | 243 萬（1） | 1,213 萬▲（5） | 5,134 萬（3） | 貼身 | 近戰（STR） | [妖劍 弒光](../wiki/equip/weapon.md#1138) | 流血打擊 +21%／+28%<br>真實打擊 +22%／+23%<br>暈眩打擊 +0%／+29% |
| 3 | [衝鋒攻擊](../wiki/skills/knight.md#knight-charge_attack) | 140 萬（5） | 1,557 萬▲（2） | 3,236 萬（5） | 貼身 | 近戰（STR） | [水靈之刀](../wiki/equip/weapon.md#1131) | 碾壓 +0%／+101%<br>馬刺 +10%／+32%<br>真實打擊 +18%／+23% |
| 4 | [狂擊](../wiki/skills/swordsman.md#swordsman-bash) | 163 萬（3） | 1,231 萬▲（3） | 2,887 萬（6） | 貼身 | 近戰（STR） | [水靈之刀](../wiki/equip/weapon.md#1131) | 粉碎狂擊 +0%／+623%<br>致命一擊 +0%／+51%<br>真實打擊 +20%／+22% |
| 5 | [騎乘攻擊](../wiki/skills/knight.md#knight-brandish_spear) | 153 萬（4） | 910 萬▲（8） | 3,652 萬（4） | 中距離 | 近戰（STR） | [水靈之刀](../wiki/equip/weapon.md#1131) | 戰爭旋風 +48%／+48%<br>腎上腺素 +30%／+30%<br>真實打擊 +21%／+23% |
| 6 | [螺旋擊刺](../wiki/skills/knight.md#knight-advanced_spiral) | 223 萬（2） | 388 萬▲（10） | 2,251 萬（9） | 貼身 | 近戰（STR） | [妖劍 弒光](../wiki/equip/weapon.md#1138) | 真實打擊 +21%／+23%<br>狂亂 +13%／+12%<br>螺旋擊刺 +12%／+12% |
| 7 | [連刺攻擊](../wiki/skills/knight.md#knight-pierce) | 98.1 萬（7） | 756 萬▲（9） | 6,478 萬（2） | 貼身 | 近戰（STR） | [步兵長矛](../wiki/equip/weapon.md#1407) | 雙重突刺 +0%／+183%<br>真實打擊 +19%／+22%<br>破甲 +15%／+14% |
| 8 | [怒爆](../wiki/skills/swordsman.md#swordsman-magnum) | 63.2 萬（8） | 1,128 萬▲（6） | 2,547 萬（7） | 自身周圍 | 近戰（STR） | [妖劍 弒光](../wiki/equip/weapon.md#1138) | 地獄怒爆 +154%／+124%<br>腎上腺素 +30%／+30%<br>真實打擊 +17%／+23% |
| 9 | [盾牌衝擊](../wiki/skills/swordsman.md#swordsman-shield_bash) | 29.3 萬（9） | 1,217 萬▲（4） | 2,374 萬（8） | 貫穿投射 | 近戰（STR） | [妖劍 弒光](../wiki/equip/weapon.md#1138) | 壓路機 +49%／+472%<br>真實打擊 +23%／+23%<br>狂亂 +12%／+12% |
| 10 | [劍舞](../wiki/skills/swordsman.md#swordsman-sword_dance) | 27.3 萬（10） | 982 萬（7） | 1,056 萬（10） | 自身周圍 | 近戰（STR） | [水靈之刀](../wiki/equip/weapon.md#1131) | 死亡之舞 +53%／+39%<br>迅捷之舞 +7%／+55%<br>腎上腺素 +30%／+30% |
| 11 | [降低士氣的吶喊](../wiki/skills/swordsman.md#swordsman-demoralizing_shout) | 7630（11） | 37.4 萬（11） | 37.8 萬（11） | 自身周圍 | 近戰（STR） | [妖劍 弒光](../wiki/equip/weapon.md#1138) | 腎上腺素 +30%／+30%<br>真實打擊 +21%／+23%<br>雙重斬擊 +26%／+0% |

不造成傷害、不列名次：[挑釁](../wiki/skills/swordsman.md#swordsman-provoke)、[反擊](../wiki/skills/knight.md#knight-auto_counter)。

<a id="crusader"></a>

## 十字軍

| 綜合 | 技能 | 單體 DPS | 群體 DPS | 不限血量群體 | 攻擊方式 | 吃的攻擊力 | 最佳武器 | 最有效的天賦（單體／群體） |
|---:|---|---:|---:|---:|---|---|---|---|
| 1 | [迴旋盾擊](../wiki/skills/crusader.md#crusader-shield_boomerang) | 200 萬（3） | 8,595 萬▲（1） | 31,046 萬（1） | 貫穿投射 | 近戰（STR） | [妖劍 弒光](../wiki/equip/weapon.md#1138) | 邊緣打擊 +-13%／+360%<br>威壓 +-5%／+105%<br>壁壘之盾 +48%／+6% |
| 2 | [聖十字攻擊](../wiki/skills/crusader.md#crusader-holy_cross) | 293 萬（1） | 759 萬▲（10） | 2,131 萬（8） | 貼身 | 近戰（STR） | [水靈之刀](../wiki/equip/weapon.md#1131) | 雙重十字 +0%／+198%<br>審判十字 +46%／+78%<br>熱忱 +18%／+22% |
| 3 | [狂擊](../wiki/skills/swordsman.md#swordsman-bash) | 156 萬（4） | 1,332 萬▲（4） | 2,886 萬（4） | 貼身 | 近戰（STR） | [水靈之刀](../wiki/equip/weapon.md#1131) | 粉碎狂擊 +0%／+623%<br>致命一擊 +0%／+51%<br>熱忱 +20%／+22% |
| 4 | [捨命攻擊](../wiki/skills/crusader.md#crusader-advanced_martyr) | 117 萬（5） | 1,644 萬▲（3） | 3,429 萬（2） | 貼身 | 近戰（STR） | [水靈之刀](../wiki/equip/weapon.md#1131) | 腎上腺素 +30%／+30%<br>熱忱 +19%／+23%<br>致命精準 +18%／+10% |
| 5 | [聖錘 十字星](../wiki/skills/crusader.md#crusader-grand_cross) | 70.7 萬（6） | 1,303 萬▲（5） | 3,103 萬（3） | 自身周圍 | 近戰（STR） | [妖劍 弒光](../wiki/equip/weapon.md#1138) | 聖化之地 +64%／+77%<br>腎上腺素 +30%／+30%<br>熱忱 +25%／+22% |
| 6 | [盾擊](../wiki/skills/crusader.md#crusader-shield_charge) | 50.6 萬（8） | 1,712 萬（2） | 1,929 萬（10） | 貼身 | 近戰（STR） | [水靈之刀](../wiki/equip/weapon.md#1131) | 壁壘衝鋒 +48%／+63%<br>腎上腺素 +30%／+30%<br>熱忱 +21%／+22% |
| 7 | [連續盾擊](../wiki/skills/crusader.md#crusader-advanced_shield_chain) | 203 萬（2） | 411 萬▲（11） | 2,362 萬（6） | 遠程鎖定 | 近戰（STR） | [妖劍 弒光](../wiki/equip/weapon.md#1138) | 雙重斬擊 +20%／+71%<br>連續盾擊 +24%／+23%<br>熱忱 +22%／+23% |
| 8 | [怒爆](../wiki/skills/swordsman.md#swordsman-magnum) | 63.2 萬（7） | 1,128 萬▲（7） | 2,547 萬（5） | 自身周圍 | 近戰（STR） | [妖劍 弒光](../wiki/equip/weapon.md#1138) | 地獄怒爆 +154%／+124%<br>腎上腺素 +30%／+30%<br>熱忱 +17%／+23% |
| 9 | [神之威壓](../wiki/skills/crusader.md#crusader-advanced_pressure) | 45.2 萬（9） | 883 萬▲（9） | 2,091 萬（9） | 遠程鎖定 | 魔法（INT） | [死神之鐮](../wiki/equip/weapon.md#1466) | 雙重斬擊 +0%／+133%<br>雙手劍使用熟練度 +0%／+80%<br>腎上腺素 +30%／+30% |
| 10 | [盾牌衝擊](../wiki/skills/swordsman.md#swordsman-shield_bash) | 29.5 萬（10） | 1,217 萬▲（6） | 2,355 萬（7） | 貫穿投射 | 近戰（STR） | [妖劍 弒光](../wiki/equip/weapon.md#1138) | 壓路機 +49%／+472%<br>熱忱 +23%／+23%<br>狂亂 +12%／+12% |
| 11 | [劍舞](../wiki/skills/swordsman.md#swordsman-sword_dance) | 27.6 萬（11） | 992 萬（8） | 1,047 萬（11） | 自身周圍 | 近戰（STR） | [水靈之刀](../wiki/equip/weapon.md#1131) | 死亡之舞 +53%／+39%<br>迅捷之舞 +7%／+55%<br>腎上腺素 +30%／+30% |
| 12 | [降低士氣的吶喊](../wiki/skills/swordsman.md#swordsman-demoralizing_shout) | 7630（12） | 37.4 萬（12） | 37.8 萬（12） | 自身周圍 | 近戰（STR） | [妖劍 弒光](../wiki/equip/weapon.md#1138) | 腎上腺素 +30%／+30%<br>熱忱 +21%／+23%<br>雙重斬擊 +26%／+0% |

不造成傷害、不列名次：[挑釁](../wiki/skills/swordsman.md#swordsman-provoke)。

<a id="wizard"></a>

## 巫師

| 綜合 | 技能 | 單體 DPS | 群體 DPS | 不限血量群體 | 攻擊方式 | 吃的攻擊力 | 最佳武器 | 最有效的天賦（單體／群體） |
|---:|---|---:|---:|---:|---|---|---|---|
| 1 | [雷鳴術](../wiki/skills/wizard.md#wizard-jupitel_thunder) | 554 萬（1） | 2,697 萬▲（4） | 27,859 萬（1） | 投射 | 魔法（INT） | [言靈魔杖 🏮 燈籠節](../wiki/equip/weapon.md#1612) | 朱比特之怒 +48%／+83%<br>連鎖閃電 +0%／+92%<br>火山之怒 +22%／+22% |
| 2 | [隕石術](../wiki/skills/wizard.md#wizard-meteor_storm) | 233 萬（4） | 5,263 萬▲（1） | 8,619 萬（3） | 指定地面 | 魔法（INT） | [波爾多之杖](../wiki/equip/weapon.md#1648) | 火雨 +43%／+68%<br>天降岩石 +40%／+48%<br>流星雨 +40%／+46% |
| 3 | [怒雷強擊](../wiki/skills/wizard.md#wizard-lord_of_vermilion) | 234 萬（3） | 4,638 萬▲（2） | 10,047 萬（2） | 指定地面 | 魔法（INT） | [言靈魔杖 🏮 燈籠節](../wiki/equip/weapon.md#1612) | 天空之怒 +40%／+33%<br>火山之怒 +22%／+22%<br>過載 +22%／+22% |
| 4 | [聖靈召喚](../wiki/skills/mage.md#mage-soul_strike) | 328 萬（2） | 3,231 萬（3） | 2,501 萬（8） | 遠程鎖定 | 魔法（INT） | [波爾多之杖](../wiki/equip/weapon.md#1648) | 靈魂軍團 +88%／+65%<br>分裂靈魂 +0%／+139%<br>火山之怒 +20%／+22% |
| 5 | [念力連擊](../wiki/skills/wizard.md#wizard-advanced_napalm_vulcan) | 189 萬（6） | 1,852 萬▲（6） | 3,883 萬（6） | 遠程鎖定 | 魔法（INT） | [波爾多之杖](../wiki/equip/weapon.md#1648) | 火山之怒 +22%／+22%<br>過載 +22%／+22%<br>念力連擊 +21%／+13% |
| 6 | [火柱攻擊](../wiki/skills/wizard.md#wizard-fire_pillar) | 190 萬（5） | 1,672 萬▲（8） | 7,198 萬（5） | 指定地面 | 魔法（INT） | [波爾多之杖](../wiki/equip/weapon.md#1648) | 更多火柱 +50%／+43%<br>雙重施法 +59%／+0%<br>永恆風暴 +59%／+0% |
| 7 | [暴風雪](../wiki/skills/wizard.md#wizard-storm_gust) | 76.2 萬（7） | 2,365 萬（5） | 3,029 萬（7） | 指定地面 | 魔法（INT） | [波爾多之杖](../wiki/equip/weapon.md#1648) | 雙重暴風雪 +20%／+100%<br>長暴風雪 +42%／+40%<br>火山之怒 +22%／+22% |
| 8 | [重力原野](../wiki/skills/wizard.md#wizard-advanced_gravity) | 57.5 萬（9） | 1,817 萬（7） | 2,168 萬（10） | 指定地面 | 魔法（INT） | [言靈魔杖 🏮 燈籠節](../wiki/equip/weapon.md#1612) | 火山之怒 +20%／+23%<br>過載 +20%／+23%<br>重力原野 +13%／+13% |
| 9 | [心靈爆破](../wiki/skills/mage.md#mage-napalm) | 52.2 萬（13） | 1,655 萬▲（9） | 8,512 萬（4） | 遠程鎖定 | 魔法（INT） | [言靈魔杖 🏮 燈籠節](../wiki/equip/weapon.md#1612) | 禪心 +4%／+68%<br>石化術 +10%／+45%<br>火山之怒 +21%／+22% |
| 10 | [雷爆術](../wiki/skills/mage.md#mage-thunderstorm) | 54.7 萬（11） | 1,289 萬▲（10） | 2,290 萬（9） | 指定地面 | 魔法（INT） | [波爾多之杖](../wiki/equip/weapon.md#1648) | 電力混沌 +-22%／+112%<br>雙重施法 +47%／+0%<br>永恆風暴 +47%／+0% |
| 11 | [火狩](../wiki/skills/mage.md#mage-sight) | 55.1 萬（10） | 1,015 萬▲（12） | 2,157 萬（11） | 環繞 | 魔法（INT） | [波爾多之杖](../wiki/equip/weapon.md#1648) | 更多火焰 +75%／+23%<br>火山之怒 +21%／+22%<br>過載 +21%／+22% |
| 12 | [火焰之壁](../wiki/skills/mage.md#mage-fire_wall) | 42.3 萬（14） | 1,138 萬▲（11） | 1,794 萬（12） | 指定地面 | 魔法（INT） | [言靈魔杖 🏮 燈籠節](../wiki/equip/weapon.md#1612) | 火山之怒 +19%／+23%<br>過載 +19%／+23%<br>火焰術士 +30%／+10% |
| 13 | [魔擊術](../wiki/skills/wizard.md#wizard-advanced_magic_crasher) | 37.7 萬（16） | 527 萬▲（13） | 803 萬（13） | 遠程鎖定 | 混合 | [言靈魔杖 🏮 燈籠節](../wiki/equip/weapon.md#1612) | 火山之怒 +19%／+23%<br>過載 +19%／+23%<br>魔擊術 +15%／+15% |
| 14 | [雷擊術](../wiki/skills/mage.md#mage-lightning) | 58.1 萬（8） | 315 萬（15） | 363 萬（16） | 遠程鎖定 | 魔法（INT） | [波爾多之杖](../wiki/equip/weapon.md#1648) | 電壓彈幕 +190%／+175%<br>火山之怒 +23%／+24%<br>過載 +23%／+24% |
| 15 | [火箭術](../wiki/skills/mage.md#mage-firebolt) | 53.3 萬（12） | 240 萬（17） | 349 萬（17） | 遠程鎖定 | 魔法（INT） | [波爾多之杖](../wiki/equip/weapon.md#1648) | 火焰彈幕 +193%／+264%<br>多重火焰 +0%／+127%<br>火山之怒 +23%／+25% |
| 16 | [冰箭術](../wiki/skills/mage.md#mage-coldbolt) | 38.8 萬（15） | 200 萬（18） | 220 萬（18） | 遠程鎖定 | 魔法（INT） | [波爾多之杖](../wiki/equip/weapon.md#1648) | 冰霜彈幕 +186%／+164%<br>火山之怒 +16%／+22%<br>過載 +16%／+22% |
| 17 | [吸魂術](../wiki/skills/wizard.md#wizard-advanced_soul_drain) | 11.8 萬（17） | 345 萬（14） | 518 萬（14） | 遠程鎖定 | 魔法（INT） | [波爾多之杖](../wiki/equip/weapon.md#1648) | 火山之怒 +22%／+24%<br>過載 +22%／+24%<br>吸魂術 +13%／+13% |
| 18 | [咖般塔音](../wiki/skills/wizard.md#wizard-advanced_ganbantein) | 9.2 萬（18） | 307 萬（16） | 375 萬（15） | 遠程鎖定 | 魔法（INT） | [波爾多之杖](../wiki/equip/weapon.md#1648) | 咖般塔音 +36%／+13%<br>火山之怒 +21%／+22%<br>過載 +21%／+22% |
| 19 | [霜凍之術](../wiki/skills/wizard.md#wizard-frost_nova) | 2.9 萬（19） | 104 萬（19） | 118 萬（19） | 自身周圍 | 魔法（INT） | [波爾多之杖](../wiki/equip/weapon.md#1648) | 毀滅新星 +48%／+48%<br>火山之怒 +22%／+23%<br>過載 +22%／+23% |
| 20 | [冰凍術](../wiki/skills/mage.md#mage-frost_diver) | 1.1 萬（20） | 1.1 萬（20） | 1.1 萬（20） | 遠程鎖定 | 魔法（INT） | [波爾多之杖](../wiki/equip/weapon.md#1648) | 火山之怒 +14%／+25%<br>過載 +14%／+25%<br>煙火術 +7%／+13% |

<a id="sage"></a>

## 賢者

| 綜合 | 技能 | 單體 DPS | 群體 DPS | 不限血量群體 | 攻擊方式 | 吃的攻擊力 | 最佳武器 | 最有效的天賦（單體／群體） |
|---:|---|---:|---:|---:|---|---|---|---|
| 1 | [聖靈召喚](../wiki/skills/mage.md#mage-soul_strike) | 332 萬（2） | 2,715 萬（2） | 2,571 萬（5） | 遠程鎖定 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 靈魂軍團 +88%／+65%<br>分裂靈魂 +0%／+139%<br>地殼之力 +20%／+22% |
| 2 | [火元素領域](../wiki/skills/sage.md#sage-volcano) | 114 萬（4） | 3,666 萬（1） | 4,259 萬（2） | 腳下地面 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 永恆火山 +61%／+0%<br>地殼之力 +22%／+23%<br>靈魂燃燒 +22%／+23% |
| 3 | [精神耗弱術](../wiki/skills/sage.md#sage-advanced_soul_burn) | 189 萬（3） | 1,065 萬▲（7） | 2,792 萬（4） | 遠程鎖定 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 精神耗弱術 +24%／+69%<br>禪心 +10%／+52%<br>地殼之力 +22%／+23% |
| 4 | [崩裂術](../wiki/skills/sage.md#sage-heavens_drive) | 89.8 萬（5） | 1,699 萬▲（3） | 3,708 萬（3） | 指定地面 | 魔法（INT） | [日記本](../wiki/equip/weapon.md#1558) | 地殼之力 +20%／+23%<br>靈魂燃燒 +20%／+23%<br>破碎之地 +22%／+18% |
| 5 | [地震術](../wiki/skills/sage.md#sage-earth_spike) | 412 萬（1） | 289 萬▲（14） | 1,685 萬（8） | 遠程鎖定 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 山峰 +48%／+48%<br>尖刺領域 +0%／+73%<br>快速尖刺 +20%／+29% |
| 6 | [心靈爆破](../wiki/skills/mage.md#mage-napalm) | 48.9 萬（10） | 1,582 萬▲（4） | 7,546 萬（1） | 遠程鎖定 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 禪心 +15%／+81%<br>石化術 +10%／+45%<br>地殼之力 +21%／+22% |
| 7 | [雷爆術](../wiki/skills/mage.md#mage-thunderstorm) | 68.6 萬（6） | 1,106 萬▲（6） | 2,404 萬（6） | 指定地面 | 魔法（INT） | [日記本](../wiki/equip/weapon.md#1558) | 雙重施法 +90%／+0%<br>奧術專注 +90%／+0%<br>地殼之力 +18%／+23% |
| 8 | [火狩](../wiki/skills/mage.md#mage-sight) | 50.2 萬（9） | 924 萬▲（8） | 1,897 萬（7） | 環繞 | 魔法（INT） | [日記本](../wiki/equip/weapon.md#1558) | 更多火焰 +75%／+23%<br>地殼之力 +21%／+22%<br>靈魂燃燒 +21%／+22% |
| 9 | [薄霧牆](../wiki/skills/sage.md#sage-advanced_fog) | 33.4 萬（13） | 1,118 萬（5） | 1,299 萬（11） | 腳下地面 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 地殼之力 +22%／+22%<br>靈魂燃燒 +22%／+22%<br>薄霧牆 +17%／+12% |
| 10 | [火焰之壁](../wiki/skills/mage.md#mage-fire_wall) | 32.0 萬（14） | 901 萬▲（9） | 1,431 萬（9） | 指定地面 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 地殼之力 +19%／+23%<br>靈魂燃燒 +19%／+23%<br>禪心 +17%／+21% |
| 11 | [易燃之網](../wiki/skills/sage.md#sage-advanced_spider_web) | 34.7 萬（12） | 790 萬▲（10） | 1,393 萬（10） | 遠程鎖定 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 易燃之網 +36%／+67%<br>禪心 +22%／+50%<br>地殼之力 +18%／+21% |
| 12 | [精神撼動](../wiki/skills/sage.md#sage-advanced_mind_breaker) | 31.6 萬（15） | 643 萬▲（11） | 1,221 萬（12） | 遠程鎖定 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 雙重施法 +1%／+105%<br>奧術專注 +1%／+105%<br>精神撼動 +24%／+68% |
| 13 | [雷擊術](../wiki/skills/mage.md#mage-lightning) | 57.7 萬（7） | 312 萬（13） | 345 萬（14） | 遠程鎖定 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 電壓彈幕 +190%／+175%<br>地殼之力 +23%／+24%<br>靈魂燃燒 +23%／+24% |
| 14 | [火箭術](../wiki/skills/mage.md#mage-firebolt) | 51.7 萬（8） | 227 萬（15） | 334 萬（15） | 遠程鎖定 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 火焰彈幕 +193%／+264%<br>多重火焰 +0%／+127%<br>地殼之力 +23%／+25% |
| 15 | [冰箭術](../wiki/skills/mage.md#mage-coldbolt) | 35.8 萬（11） | 195 萬（16） | 210 萬（17） | 遠程鎖定 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 冰霜彈幕 +186%／+164%<br>地殼之力 +16%／+22%<br>靈魂燃燒 +16%／+22% |
| 16 | [水元素領域](../wiki/skills/sage.md#sage-deluge) | 10.9 萬（16） | 514 萬（12） | 441 萬（13） | 腳下地面 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 永恆洪水 +62%／+0%<br>地殼之力 +22%／+22%<br>靈魂燃燒 +22%／+22% |
| 17 | [隨機技能](../wiki/skills/sage.md#sage-abracadabra) | 9.5 萬（17） | 146 萬（17） | 214 萬（16） | 自身周圍 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 雙重戲法 +294%／+1981567% |
| 18 | [冰凍術](../wiki/skills/mage.md#mage-frost_diver) | 1.1 萬（18） | 9988（18） | 9982（18） | 遠程鎖定 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 地殼之力 +14%／+25%<br>靈魂燃燒 +14%／+25%<br>煙火術 +7%／+12% |

<a id="hunter"></a>

## 獵人

| 綜合 | 技能 | 單體 DPS | 群體 DPS | 不限血量群體 | 攻擊方式 | 吃的攻擊力 | 最佳武器 | 最有效的天賦（單體／群體） |
|---:|---|---:|---:|---:|---|---|---|---|
| 1 | [動物猛擊](../wiki/skills/hunter.md#hunter-beast_strafing) | 343 萬（1） | 2,990 萬▲（2） | 21,171 萬（2） | 投射 | 遠程（DEX） | [貝利斯塔強弩](../wiki/equip/weapon.md#1722) | 雙重齊射 +139%／+41%<br>貫穿箭頭 +12%／+56%<br>第三支箭 +49%／+7% |
| 2 | [幻影箭](../wiki/skills/hunter.md#hunter-phantasmic_arrow) | 338 萬（2） | 1,836 萬▲（5） | 44,212 萬（1） | 貫穿投射 | 遠程（DEX） | [長柄短劍](../wiki/equip/weapon.md#1219) | 幻影衝擊 +-6%／+82%<br>弱點 +22%／+19%<br>猛禽本能 +22%／+19% |
| 3 | [閃電衝擊](../wiki/skills/hunter.md#hunter-blitz_beat) | 330 萬（3） | 1,393 萬▲（9） | 3,232 萬（8） | 遠程鎖定 | 遠程（DEX） | [長柄短劍](../wiki/equip/weapon.md#1219) | 鳥群 +67%／+17%<br>弱點 +21%／+21%<br>猛禽本能 +21%／+21% |
| 4 | [爆散陷阱](../wiki/skills/hunter.md#hunter-claymore_trap) | 111 萬（8） | 4,105 萬（1） | 3,751 萬（7） | 指定地面 | 遠程（DEX） | [貝利斯塔強弩](../wiki/equip/weapon.md#1722) | 更多陷阱 +91%／+86%<br>重新佈置 +62%／+82%<br>定時爆炸陷阱 +44%／+83% |
| 5 | [衝鋒箭](../wiki/skills/archer.md#archer-arrow_repel) | 165 萬（5） | 2,591 萬▲（3） | 7,381 萬（5） | 貫穿投射 | 遠程（DEX） | [貝利斯塔強弩](../wiki/equip/weapon.md#1722) | 弱點 +22%／+21%<br>猛禽本能 +22%／+21%<br>咬擊 +22%／+21% |
| 6 | [箭矢暴雨](../wiki/skills/archer.md#archer-arrow_rain) | 117 萬（7） | 2,199 萬▲（4） | 4,447 萬（6） | 指定地面 | 遠程（DEX） | [長柄短劍](../wiki/equip/weapon.md#1219) | 弱點 +21%／+21%<br>猛禽本能 +21%／+21%<br>咬擊 +21%／+21% |
| 7 | [獵鷹突擊](../wiki/skills/hunter.md#hunter-advanced_falcon_assault) | 280 萬（4） | 453 萬▲（14） | 2,926 萬（9） | 遠程鎖定 | 遠程（DEX） | [長柄短劍](../wiki/equip/weapon.md#1219) | 弱點 +21%／+21%<br>猛禽本能 +21%／+21%<br>咬擊 +21%／+21% |
| 8 | [銳利射擊](../wiki/skills/hunter.md#hunter-advanced_sharpshot) | 126 萬（6） | 985 萬▲（11） | 10,390 萬（3） | 貫穿投射 | 遠程（DEX） | [長柄短劍](../wiki/equip/weapon.md#1219) | 弱點 +23%／+17%<br>猛禽本能 +23%／+17%<br>咬擊 +23%／+17% |
| 9 | [定位陷阱](../wiki/skills/hunter.md#hunter-advanced_ankle_snare) | 59.1 萬（11） | 1,504 萬（7） | 2,213 萬（11） | 指定地面 | 遠程（DEX） | [長柄短劍](../wiki/equip/weapon.md#1219) | 弱點 +23%／+21%<br>猛禽本能 +23%／+21%<br>咬擊 +23%／+21% |
| 10 | [二連矢](../wiki/skills/archer.md#archer-double_strafe) | 65.4 萬（10） | 1,308 萬▲（10） | 2,023 萬（13） | 投射 | 遠程（DEX） | [長柄短劍](../wiki/equip/weapon.md#1219) | 延伸齊射 +0%／+58%<br>弱點 +22%／+23%<br>猛禽本能 +22%／+23% |
| 11 | [霜凍陷阱](../wiki/skills/hunter.md#hunter-advanced_freezing_trap) | 48.9 萬（12） | 1,607 萬（6） | 2,032 萬（12） | 指定地面 | 遠程（DEX） | [長柄短劍](../wiki/equip/weapon.md#1219) | 弱點 +19%／+22%<br>猛禽本能 +19%／+22%<br>咬擊 +19%／+22% |
| 12 | [箭雨](../wiki/skills/archer.md#archer-arrow_shower) | 74.4 萬（9） | 959 萬▲（12） | 2,681 萬（10） | 遠程鎖定 | 遠程（DEX） | [長柄短劍](../wiki/equip/weapon.md#1219) | 弱點 +20%／+21%<br>猛禽本能 +20%／+21%<br>咬擊 +20%／+21% |
| 13 | [火焰箭](../wiki/skills/archer.md#archer-fire_arrow) | 45.7 萬（13） | 1,441 萬▲（8） | 9,530 萬（4） | 遠程鎖定 | 混合 | [長柄短劍](../wiki/equip/weapon.md#1219) | 火焰箭 +0%／+166%<br>生命之焰 +44%／+48%<br>弱點 +23%／+22% |
| 14 | [奧術射擊](../wiki/skills/archer.md#archer-arcane_shot) | 12.6 萬（14） | 894 萬▲（13） | 1,569 萬（14） | 遠程鎖定 | 混合 | [長柄短劍](../wiki/equip/weapon.md#1219) | 雙重射擊 +0%／+101%<br>敏捷心智 +40%／+19%<br>風之徵兆 +40%／+19% |
| 15 | [撤退](../wiki/skills/archer.md#archer-retreat) | 6.0 萬（15） | 170 萬（15） | 175 萬（15） | 貫穿投射 | 遠程（DEX） | [長柄短劍](../wiki/equip/weapon.md#1219) | 弱點 +21%／+22%<br>猛禽本能 +21%／+22%<br>咬擊 +21%／+22% |

不造成傷害、不列名次：[獵鷹尋敵](../wiki/skills/hunter.md#hunter-detecting)、[睡魔陷阱](../wiki/skills/hunter.md#hunter-sandman)。

<a id="bard"></a>

## 吟遊詩人

| 綜合 | 技能 | 單體 DPS | 群體 DPS | 不限血量群體 | 攻擊方式 | 吃的攻擊力 | 最佳武器 | 最有效的天賦（單體／群體） |
|---:|---|---:|---:|---:|---|---|---|---|
| 1 | [奧義箭亂舞](../wiki/skills/bard.md#bard-arrow_vulcan) | 388 萬（1） | 3,435 萬▲（2） | 19,937 萬（1） | 投射 | 遠程（DEX） | [豎琴](../wiki/equip/weapon.md#1909) | 盛大終章 +48%／+72%<br>弱點 +22%／+23%<br>忠實聽眾 +22%／+23% |
| 2 | [不諧和音](../wiki/skills/bard.md#bard-dissonance) | 171 萬（2） | 7,468 萬（1） | 9,734 萬（2） | 自身周圍 | 遠程（DEX） | [電子吉他](../wiki/equip/weapon.md#1913) | 交響曲 +44%／+61%<br>弱點 +21%／+23%<br>忠實聽眾 +21%／+23% |
| 3 | [衝鋒箭](../wiki/skills/archer.md#archer-arrow_repel) | 134 萬（3） | 2,388 萬▲（3） | 6,021 萬（4） | 貫穿投射 | 遠程（DEX） | [貝利斯塔強弩](../wiki/equip/weapon.md#1722) | 弱點 +22%／+21%<br>忠實聽眾 +22%／+21%<br>掌聲 +22%／+21% |
| 4 | [箭矢暴雨](../wiki/skills/archer.md#archer-arrow_rain) | 117 萬（4） | 2,295 萬▲（4） | 4,366 萬（5） | 指定地面 | 遠程（DEX） | [電子吉他](../wiki/equip/weapon.md#1913) | 弱點 +23%／+23%<br>忠實聽眾 +23%／+23%<br>掌聲 +23%／+23% |
| 5 | [命運的塔羅牌](../wiki/skills/bard.md#bard-advanced_tarot) | 82.4 萬（5） | 1,193 萬▲（7） | 2,059 萬（7） | 指定地面 | 魔法（INT） | [電子吉他](../wiki/equip/weapon.md#1913) | 命運的塔羅牌 +23%／+53%<br>弱點 +19%／+23%<br>忠實聽眾 +19%／+23% |
| 6 | [二連矢](../wiki/skills/archer.md#archer-double_strafe) | 61.5 萬（7） | 1,342 萬（6） | 1,945 萬（8） | 投射 | 遠程（DEX） | [電子吉他](../wiki/equip/weapon.md#1913) | 延伸齊射 +0%／+58%<br>弱點 +24%／+25%<br>忠實聽眾 +24%／+25% |
| 7 | [火焰箭](../wiki/skills/archer.md#archer-fire_arrow) | 45.1 萬（8） | 1,589 萬▲（5） | 7,818 萬（3） | 遠程鎖定 | 混合 | [豎琴](../wiki/equip/weapon.md#1909) | 火焰箭 +0%／+170%<br>生命之焰 +44%／+38%<br>弱點 +22%／+23% |
| 8 | [箭雨](../wiki/skills/archer.md#archer-arrow_shower) | 70.1 萬（6） | 960 萬▲（11） | 2,515 萬（6） | 遠程鎖定 | 遠程（DEX） | [電子吉他](../wiki/equip/weapon.md#1913) | 弱點 +22%／+23%<br>忠實聽眾 +22%／+23%<br>掌聲 +22%／+23% |
| 9 | [傀儡師的把戲](../wiki/skills/bard.md#bard-advanced_marionette) | 32.2 萬（9） | 997 萬（9） | 1,102 萬（12） | 指定地面 | 魔法（INT） | [豎琴](../wiki/equip/weapon.md#1909) | 奧術之流 +45%／+54%<br>安可 +45%／+54%<br>傀儡師的把戲 +15%／+37% |
| 10 | [落花伴著月光下的水車小屋](../wiki/skills/bard.md#bard-advanced_moonlit) | 29.9 萬（10） | 1,004 萬（8） | 1,248 萬（10） | 腳下地面 | 魔法（INT） | [豎琴](../wiki/equip/weapon.md#1909) | 弱點 +20%／+22%<br>忠實聽眾 +20%／+22%<br>掌聲 +20%／+22% |
| 11 | [冷笑話](../wiki/skills/bard.md#bard-advanced_frost_joke) | 26.7 萬（11） | 716 萬▲（12） | 1,189 萬（11） | 自身周圍 | 魔法（INT） | [電子吉他](../wiki/equip/weapon.md#1913) | 弱點 +25%／+22%<br>忠實聽眾 +25%／+22%<br>掌聲 +25%／+22% |
| 12 | [奧術射擊](../wiki/skills/archer.md#archer-arcane_shot) | 11.2 萬（12） | 978 萬（10） | 1,418 萬（9） | 遠程鎖定 | 混合 | [豎琴](../wiki/equip/weapon.md#1909) | 雙重射擊 +0%／+110%<br>弱點 +20%／+22%<br>忠實聽眾 +20%／+22% |
| 13 | [撤退](../wiki/skills/archer.md#archer-retreat) | 6.1 萬（13） | 170 萬（13） | 179 萬（13） | 貫穿投射 | 遠程（DEX） | [電子吉他](../wiki/equip/weapon.md#1913) | 弱點 +23%／+24%<br>忠實聽眾 +23%／+24%<br>掌聲 +23%／+24% |

不造成傷害、不列名次：[搖籃曲](../wiki/skills/bard.md#bard-lullaby)、[洛奇的悲鳴](../wiki/skills/bard.md#bard-lokis_veil)。

<a id="dancer"></a>

## 舞孃

| 綜合 | 技能 | 單體 DPS | 群體 DPS | 不限血量群體 | 攻擊方式 | 吃的攻擊力 | 最佳武器 | 最有效的天賦（單體／群體） |
|---:|---|---:|---:|---:|---|---|---|---|
| 1 | [不諧和音](../wiki/skills/dancer.md#dancer-dissonance) | 160 萬（2） | 6,863 萬（1） | 9,161 萬（2） | 自身周圍 | 遠程（DEX） | [秘鞭 眷戀](../wiki/equip/weapon.md#1964) | 交響曲 +37%／+60%<br>弱點 +21%／+23%<br>忠實聽眾 +21%／+23% |
| 2 | [奧義箭亂舞](../wiki/skills/dancer.md#dancer-arrow_vulcan) | 318 萬（1） | 3,126 萬▲（2） | 16,288 萬（1） | 投射 | 遠程（DEX） | [幸運鞭子](../wiki/equip/weapon.md#1958) | 盛大終章 +48%／+33%<br>弱點 +22%／+23%<br>忠實聽眾 +22%／+23% |
| 3 | [衝鋒箭](../wiki/skills/archer.md#archer-arrow_repel) | 134 萬（3） | 2,388 萬▲（3） | 6,021 萬（4） | 貫穿投射 | 遠程（DEX） | [貝利斯塔強弩](../wiki/equip/weapon.md#1722) | 弱點 +22%／+21%<br>忠實聽眾 +22%／+21%<br>掌聲 +22%／+21% |
| 4 | [箭矢暴雨](../wiki/skills/archer.md#archer-arrow_rain) | 114 萬（4） | 2,293 萬▲（4） | 4,873 萬（5） | 指定地面 | 遠程（DEX） | [幸運鞭子](../wiki/equip/weapon.md#1958) | 弱點 +22%／+22%<br>忠實聽眾 +22%／+22%<br>掌聲 +22%／+22% |
| 5 | [命運的塔羅牌](../wiki/skills/dancer.md#dancer-advanced_tarot) | 98.1 萬（5） | 1,400 萬▲（6） | 2,309 萬（7） | 指定地面 | 魔法（INT） | [秘鞭 眷戀](../wiki/equip/weapon.md#1964) | 命運的塔羅牌 +22%／+54%<br>敏捷心智 +8%／+36%<br>節奏 +8%／+36% |
| 6 | [火焰箭](../wiki/skills/archer.md#archer-fire_arrow) | 43.2 萬（8） | 1,705 萬▲（5） | 7,411 萬（3） | 遠程鎖定 | 混合 | [秘鞭 眷戀](../wiki/equip/weapon.md#1964) | 火焰箭 +0%／+170%<br>生命之焰 +44%／+38%<br>弱點 +22%／+23% |
| 7 | [箭雨](../wiki/skills/archer.md#archer-arrow_shower) | 68.4 萬（6） | 947 萬▲（10） | 2,477 萬（6） | 遠程鎖定 | 遠程（DEX） | [長柄短劍](../wiki/equip/weapon.md#1219) | 弱點 +20%／+21%<br>忠實聽眾 +20%／+21%<br>掌聲 +20%／+21% |
| 8 | [二連矢](../wiki/skills/archer.md#archer-double_strafe) | 65.5 萬（7） | 949 萬▲（9） | 1,427 萬（8） | 投射 | 遠程（DEX） | [秘鞭 眷戀](../wiki/equip/weapon.md#1964) | 延伸齊射 +0%／+73%<br>弱點 +23%／+25%<br>忠實聽眾 +23%／+25% |
| 9 | [傀儡師的把戲](../wiki/skills/dancer.md#dancer-advanced_marionette) | 32.3 萬（9） | 971 萬（8） | 1,108 萬（11） | 指定地面 | 魔法（INT） | [秘鞭 眷戀](../wiki/equip/weapon.md#1964) | 奧術之流 +45%／+54%<br>安可 +45%／+54%<br>傀儡師的把戲 +15%／+37% |
| 10 | [落花伴著月光下的水車小屋](../wiki/skills/dancer.md#dancer-advanced_moonlit) | 30.1 萬（10） | 980 萬（7） | 1,254 萬（10） | 腳下地面 | 魔法（INT） | [秘鞭 眷戀](../wiki/equip/weapon.md#1964) | 弱點 +20%／+22%<br>忠實聽眾 +20%／+22%<br>掌聲 +20%／+22% |
| 11 | [奧術射擊](../wiki/skills/archer.md#archer-arcane_shot) | 11.2 萬（12） | 942 萬▲（11） | 1,415 萬（9） | 遠程鎖定 | 混合 | [秘鞭 眷戀](../wiki/equip/weapon.md#1964) | 雙重射擊 +0%／+110%<br>弱點 +20%／+22%<br>忠實聽眾 +20%／+22% |
| 12 | [驚聲尖叫](../wiki/skills/dancer.md#dancer-advanced_scream) | 14.0 萬（11） | 409 萬（12） | 557 萬（12） | 自身周圍 | 魔法（INT） | [長柄短劍](../wiki/equip/weapon.md#1219) | 弱點 +23%／+21%<br>忠實聽眾 +23%／+21%<br>掌聲 +23%／+21% |
| 13 | [撤退](../wiki/skills/archer.md#archer-retreat) | 6.2 萬（13） | 171 萬（13） | 182 萬（13） | 貫穿投射 | 遠程（DEX） | [秘鞭 眷戀](../wiki/equip/weapon.md#1964) | 弱點 +19%／+21%<br>忠實聽眾 +19%／+21%<br>掌聲 +19%／+21% |

不造成傷害、不列名次：[洛奇的悲鳴](../wiki/skills/dancer.md#dancer-lokis_veil)、[搖籃曲](../wiki/skills/dancer.md#dancer-lullaby)。

<a id="priest"></a>

## 祭司

| 綜合 | 技能 | 單體 DPS | 群體 DPS | 不限血量群體 | 攻擊方式 | 吃的攻擊力 | 最佳武器 | 最有效的天賦（單體／群體） |
|---:|---|---:|---:|---:|---|---|---|---|
| 1 | [十字驅魔攻擊](../wiki/skills/priest.md#priest-magnus_exorcismus) | 324 萬（1） | 5,865 萬▲（1） | 10,932 萬（2） | 指定地面 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 審判 +37%／+45%<br>淨化之地 +31%／+31%<br>更多十字 +25%／+34% |
| 2 | [神聖之光](../wiki/skills/acolyte.md#acolyte-holy_light) | 168 萬（2） | 4,388 萬▲（2） | 30,811 萬（1） | 遠程鎖定 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 雙重之光 +0%／+56%<br>宣判 +20%／+21%<br>審判 +10%／+10% |
| 3 | [神聖殿堂](../wiki/skills/priest.md#priest-advanced_basilica) | 161 萬（3） | 3,583 萬（3） | 5,207 萬（3） | 腳下地面 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 神聖熱忱 +70%／+94%<br>六合拳 +38%／+94%<br>宣判 +17%／+22% |
| 4 | [天使之光](../wiki/skills/acolyte.md#acolyte-signum_crucis) | 35.3 萬（5） | 1,709 萬（4） | 1,220 萬（4） | 指定地面 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 神聖審判 +111%／+51%<br>宣判 +21%／+23%<br>聖化之地 +18%／+22% |
| 5 | [神聖重擊](../wiki/skills/acolyte.md#acolyte-holy_smite) | 119 萬（4） | 299 萬▲（9） | 569 萬（6） | 貼身 | 近戰（STR） | [聖錘 十字星](../wiki/equip/weapon.md#1528) | 宣判 +18%／+21%<br>熱忱 +11%／+25%<br>魔力回充 +9%／+22% |
| 6 | [光耀之堂](../wiki/skills/priest.md#priest-sanctuary) | 30.8 萬（6） | 1,089 萬（5） | 1,181 萬（5） | 腳下地面 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 聖地 +82%／+10%<br>不息聖域 +38%／+15%<br>六合拳 +50%／+0% |
| 7 | [天使之淚](../wiki/skills/acolyte.md#acolyte-aqua_benedicta) | 19.0 萬（7） | 420 萬（6） | 448 萬（9） | 指定地面 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 聖化之地 +54%／+17%<br>宣判 +22%／+22%<br>熱忱 +30%／+2% |
| 8 | [聖母之祈福](../wiki/skills/priest.md#priest-benedictio) | 12.9 萬（8） | 409 萬（7） | 525 萬（7） | 自身周圍 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 燃燒審判 +48%／+48%<br>宣判 +23%／+23%<br>聖火 +17%／+17% |
| 9 | [天使之怒](../wiki/skills/priest.md#priest-advanced_lex_aeterna) | 12.6 萬（9） | 352 萬（8） | 493 萬（8） | 遠程鎖定 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 宣判 +22%／+24%<br>天使之怒 +13%／+13%<br>審判 +11%／+12% |
| 10 | [治癒術](../wiki/skills/acolyte.md#acolyte-heal) | 6.9 萬（10） | 265 萬（10） | 278 萬（10） | 自身周圍 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 六合拳 +13%／+107%<br>神聖熱忱 +13%／+107%<br>生命之泉 +39%／+36% |
| 11 | [緩速術](../wiki/skills/acolyte.md#acolyte-decrease_agi) | 6987（11） | 26.6 萬（11） | 27.5 萬（11） | 自身周圍 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | 宣判 +22%／+23%<br>神聖熱忱 +35%／+0%<br>審判 +11%／+11% |
| 12 | [光獵](../wiki/skills/acolyte.md#acolyte-ruwach) | 0（12） | 11.1 萬（12） | 10.9 萬（12） | 環繞 | 魔法（INT） | [預言錄](../wiki/equip/weapon.md#1557) | — |

<a id="monk"></a>

## 武僧

| 綜合 | 技能 | 單體 DPS | 群體 DPS | 不限血量群體 | 攻擊方式 | 吃的攻擊力 | 最佳武器 | 最有效的天賦（單體／群體） |
|---:|---|---:|---:|---:|---|---|---|---|
| 1 | [神聖之光](../wiki/skills/acolyte.md#acolyte-holy_light) | 171 萬（4） | 4,306 萬▲（1） | 31,230 萬（1） | 遠程鎖定 | 魔法（INT） | [言靈魔杖 🏮 燈籠節](../wiki/equip/weapon.md#1612) | 雙重之光 +0%／+69%<br>氣之專注 +20%／+21%<br>門檻 +20%／+21% |
| 2 | [彈指神通](../wiki/skills/monk.md#monk-finger_offensive) | 170 萬（5） | 2,190 萬（2） | 3,247 萬（4） | 投射 | 近戰（STR） | [風靈拳套](../wiki/equip/weapon.md#1813) | 死亡之指 +48%／+56%<br>氣之專注 +21%／+23%<br>門檻 +21%／+23% |
| 3 | [浸透勁](../wiki/skills/monk.md#monk-advanced_investigate) | 179 萬（3） | 1,043 萬▲（6） | 1,912 萬（7） | 貼身 | 近戰（STR） | [風靈拳套](../wiki/equip/weapon.md#1813) | 氣之專注 +20%／+22%<br>門檻 +20%／+22%<br>六合拳 +15%／+25% |
| 4 | [連環全身掌](../wiki/skills/monk.md#monk-chain_combo) | 321 萬（1） | 439 萬▲（10） | 2,097 萬（6） | 貼身 | 近戰（STR） | [風靈拳套](../wiki/equip/weapon.md#1813) | 雙重連擊 +0%／+235%<br>無限連擊 +94%／+94%<br>連續打擊 +0%／+47% |
| 5 | [猛虎硬爬山](../wiki/skills/monk.md#monk-advanced_palm_strike) | 80.5 萬（7） | 1,647 萬▲（3） | 7,168 萬（3） | 貼身 | 近戰（STR） | [風靈拳套](../wiki/equip/weapon.md#1813) | 猛虎硬爬山 +28%／+11%<br>氣之專注 +21%／+14%<br>門檻 +21%／+14% |
| 6 | [猛龍誇強](../wiki/skills/monk.md#monk-combo_finish) | 62.3 萬（9） | 1,617 萬▲（4） | 12,939 萬（2） | 貼身 | 近戰（STR） | [風靈拳套](../wiki/equip/weapon.md#1813) | 氣之專注 +23%／+17%<br>門檻 +23%／+17%<br>快速終結 +2%／+24% |
| 7 | [伏虎拳](../wiki/skills/monk.md#monk-advanced_glacier_fist) | 78.1 萬（8） | 911 萬▲（7） | 1,880 萬（8） | 貼身 | 近戰（STR） | [風靈拳套](../wiki/equip/weapon.md#1813) | 氣之專注 +15%／+22%<br>門檻 +15%／+22%<br>伏虎拳 +15%／+15% |
| 8 | [氣絕崩擊](../wiki/skills/monk.md#monk-advanced_chain_crush) | 209 萬（2） | 312 萬▲（11） | 2,279 萬（5） | 貼身 | 近戰（STR） | [風靈拳套](../wiki/equip/weapon.md#1813) | 氣絕崩擊 +29%／+35%<br>六合拳 +0%／+54%<br>三重打擊 +0%／+54% |
| 9 | [神聖重擊](../wiki/skills/acolyte.md#acolyte-holy_smite) | 124 萬（6） | 300 萬▲（12） | 619 萬（11） | 貼身 | 近戰（STR） | [風靈拳套](../wiki/equip/weapon.md#1813) | 氣之專注 +18%／+21%<br>門檻 +18%／+21%<br>熱忱 +11%／+25% |
| 10 | [天使之光](../wiki/skills/acolyte.md#acolyte-signum_crucis) | 31.0 萬（10） | 1,057 萬（5） | 1,124 萬（10） | 指定地面 | 魔法（INT） | [言靈魔杖 🏮 燈籠節](../wiki/equip/weapon.md#1612) | 神聖審判 +111%／+51%<br>氣之專注 +21%／+23%<br>門檻 +21%／+23% |
| 11 | [阿修羅霸凰拳](../wiki/skills/monk.md#monk-asura_strike) | 29.6 萬（11） | 447 萬▲（9） | 1,263 萬（9） | 貼身 | 近戰（STR） | [風靈拳套](../wiki/equip/weapon.md#1813) | 阿修羅波動 +0%／+384%<br>阿修羅隕坑 +43%／+166%<br>氣之專注 +19%／+23% |
| 12 | [天使之淚](../wiki/skills/acolyte.md#acolyte-aqua_benedicta) | 18.9 萬（12） | 447 萬（8） | 463 萬（12） | 指定地面 | 魔法（INT） | [言靈魔杖 🏮 燈籠節](../wiki/equip/weapon.md#1612) | 聖化之地 +57%／+17%<br>氣之專注 +21%／+22%<br>門檻 +21%／+22% |
| 13 | [治癒術](../wiki/skills/acolyte.md#acolyte-heal) | 6.0 萬（13） | 217 萬（13） | 229 萬（13） | 自身周圍 | 魔法（INT） | [風靈拳套](../wiki/equip/weapon.md#1813) | 六合拳 +13%／+107%<br>三重打擊 +13%／+107%<br>生命之泉 +38%／+36% |
| 14 | [蓄氣](../wiki/skills/monk.md#monk-call_spirits) | 2312（15） | 145 萬（14） | 164 萬（14） | 環繞 | 近戰（STR） | [風靈拳套](../wiki/equip/weapon.md#1813) | 永恆氣彈 +106%／+1%<br>更多氣彈 +93%／+-5%<br>氣之專注 +25%／+23% |
| 15 | [緩速術](../wiki/skills/acolyte.md#acolyte-decrease_agi) | 6498（14） | 28.0 萬（15） | 29.1 萬（15） | 自身周圍 | 魔法（INT） | [巫杖 魂咬](../wiki/equip/weapon.md#1613) | 氣之專注 +22%／+23%<br>門檻 +22%／+23%<br>三重打擊 +35%／+0% |
| 16 | [光獵](../wiki/skills/acolyte.md#acolyte-ruwach) | 0（16） | 12.5 萬（16） | 12.8 萬（16） | 環繞 | 魔法（INT） | [巫杖 魂咬](../wiki/equip/weapon.md#1613) | — |

<a id="assassin"></a>

## 刺客

| 綜合 | 技能 | 單體 DPS | 群體 DPS | 不限血量群體 | 攻擊方式 | 吃的攻擊力 | 最佳武器 | 最有效的天賦（單體／群體） |
|---:|---|---:|---:|---:|---|---|---|---|
| 1 | [毒刃](../wiki/skills/assassin.md#assassin-venom_knife) | 186 萬（2） | 3,433 萬▲（1） | 19,904 萬（2） | 投射 | 近戰（STR） | [冰靈拳刃](../wiki/equip/weapon.md#1256) | 飛刀之雨 +97%／+37%<br>致命打擊 +23%／+22%<br>暗影之眼 +23%／+22% |
| 2 | [投擲石頭](../wiki/skills/thief.md#thief-throw_stone) | 193 萬（1） | 2,748 萬▲（2） | 4,508 萬（6） | 投射 | 近戰（STR） | [冰靈拳刃](../wiki/equip/weapon.md#1256) | 精準投石 +21%／+848%<br>石雨 +198%／+208%<br>速度激發 +59%／+68% |
| 3 | [撒菱](../wiki/skills/thief.md#thief-caltrops) | 148 萬（5） | 1,974 萬▲（5） | 8,299 萬（3） | 腳下地面 | 近戰（STR） | [冰靈拳刃](../wiki/equip/weapon.md#1256) | 伏擊 +0%／+51%<br>致命打擊 +25%／+25%<br>暗影之眼 +25%／+25% |
| 4 | [黑暗瞬間](../wiki/skills/assassin.md#assassin-advanced_meteor_assault) | 170 萬（3） | 1,617 萬▲（6） | 5,769 萬（4） | 自身周圍 | 近戰（STR） | [洛奇的指甲](../wiki/equip/weapon.md#1262) | 致命打擊 +25%／+25%<br>暗影之眼 +25%／+25%<br>伏擊 +0%／+50% |
| 5 | [飛刀扇](../wiki/skills/thief.md#thief-fan_of_knives) | 74.8 萬（8） | 2,380 萬（3） | 3,033 萬（8） | 自身周圍 | 近戰（STR） | [冰靈拳刃](../wiki/equip/weapon.md#1256) | 速度激發 +60%／+80%<br>伏擊 +0%／+60%<br>致命打擊 +25%／+25% |
| 6 | [毒液製作](../wiki/skills/assassin.md#assassin-advanced_create_poison) | 60.7 萬（9） | 2,343 萬▲（4） | 4,283 萬（7） | 指定地面 | 遠程（DEX） | [洛奇的指甲](../wiki/equip/weapon.md#1262) | 伏擊 +0%／+86%<br>致命打擊 +25%／+25%<br>暗影之眼 +25%／+25% |
| 7 | [音速投擲](../wiki/skills/assassin.md#assassin-sonic_blow) | 153 萬（4） | 636 萬▲（11） | 5,008 萬（5） | 貼身 | 近戰（STR） | [冰靈拳刃](../wiki/equip/weapon.md#1256) | 雙重音速投擲 +0%／+178%<br>伏擊 +0%／+56%<br>致命打擊 +25%／+25% |
| 8 | [無影之牙](../wiki/skills/assassin.md#assassin-grimtooth) | 98.4 萬（6） | 687 萬▲（9） | 28,199 萬（1） | 中距離 | 近戰（STR） | [洛奇的指甲](../wiki/equip/weapon.md#1262) | 黑暗瞬間 +10%／+129%<br>連鎖之牙 +0%／+133%<br>撕裂 +46%／+39% |
| 9 | [病毒散撥](../wiki/skills/assassin.md#assassin-venom_dust) | 33.5 萬（10） | 1,426 萬（7） | 1,939 萬（9） | 指定地面 | 遠程（DEX） | [洛奇的指甲](../wiki/equip/weapon.md#1262) | 強效毒素 +43%／+43%<br>毒物學 +20%／+20%<br>毒素 +20%／+20% |
| 10 | [施毒](../wiki/skills/thief.md#thief-envenom) | 94.3 萬（7） | 425 萬▲（13） | 1,004 萬（10） | 貼身 | 近戰（STR） | [冰靈拳刃](../wiki/equip/weapon.md#1256) | 短劍散射 +0%／+82%<br>伏擊 +0%／+52%<br>致命打擊 +19%／+22% |
| 11 | [心靈震波](../wiki/skills/assassin.md#assassin-advanced_soul_rend) | 33.0 萬（11） | 639 萬（10） | 904 萬（12） | 遠程鎖定 | 混合 | [冰靈拳刃](../wiki/equip/weapon.md#1256) | 伏擊 +0%／+69%<br>致命打擊 +25%／+25%<br>暗影之眼 +25%／+25% |
| 12 | [毒藥瓶](../wiki/skills/thief.md#thief-poison_bomb) | 14.8 萬（13） | 815 萬（8） | 981 萬（11） | 中距離 | 近戰（STR） | [洛奇的指甲](../wiki/equip/weapon.md#1262) | 藥瓶彈幕 +0%／+47%<br>強效毒素 +19%／+18%<br>伏擊 +0%／+31% |
| 13 | [噴砂](../wiki/skills/thief.md#thief-sand_attack) | 21.7 萬（12） | 425 萬（12） | 516 萬（13） | 中距離 | 近戰（STR） | [洛奇的指甲](../wiki/equip/weapon.md#1262) | 速度激發 +62%／+141%<br>致命打擊 +25%／+25%<br>暗影之眼 +25%／+25% |

<a id="rogue"></a>

## 流氓

| 綜合 | 技能 | 單體 DPS | 群體 DPS | 不限血量群體 | 攻擊方式 | 吃的攻擊力 | 最佳武器 | 最有效的天賦（單體／群體） |
|---:|---|---:|---:|---:|---|---|---|---|
| 1 | [投擲石頭](../wiki/skills/thief.md#thief-throw_stone) | 199 萬（1） | 2,656 萬▲（2） | 4,354 萬（4） | 投射 | 近戰（STR） | [貝利斯塔強弩](../wiki/equip/weapon.md#1722) | 精準投石 +21%／+742%<br>石雨 +88%／+58%<br>速度激發 +60%／+71% |
| 2 | [背刺](../wiki/skills/rogue.md#rogue-back_stab) | 193 萬（2） | 2,094 萬▲（4） | 3,838 萬（5） | 貼身 | 近戰（STR） | [長柄短劍](../wiki/equip/weapon.md#1219) | 致命一刺 +46%／+52%<br>奸詐之傷 +37%／+33%<br>伏擊 +0%／+46% |
| 3 | [塗鴉](../wiki/skills/rogue.md#rogue-graffiti) | 91.4 萬（5） | 4,272 萬▲（1） | 9,838 萬（1） | 指定地面 | 遠程（DEX） | [紅蓮劍 🏮 燈籠節](../wiki/equip/weapon.md#13420) | 傑作 +47%／+21%<br>伏擊 +0%／+57%<br>奸詐 +22%／+22% |
| 4 | [撒菱](../wiki/skills/thief.md#thief-caltrops) | 143 萬（4） | 1,984 萬▲（5） | 7,771 萬（2） | 腳下地面 | 近戰（STR） | [長柄短劍](../wiki/equip/weapon.md#1219) | 伏擊 +0%／+46%<br>奸詐 +21%／+21%<br>骯髒手段 +21%／+21% |
| 5 | [卸除鎧甲](../wiki/skills/rogue.md#rogue-advanced_strip_armor) | 170 萬（3） | 1,317 萬▲（7） | 6,759 萬（3） | 遠程鎖定 | 遠程（DEX） | [長柄短劍](../wiki/equip/weapon.md#1219) | 伏擊 +0%／+103%<br>二刀連擊 +0%／+65%<br>抄襲 +0%／+65% |
| 6 | [飛刀扇](../wiki/skills/thief.md#thief-fan_of_knives) | 72.2 萬（7） | 2,304 萬（3） | 2,900 萬（6） | 自身周圍 | 近戰（STR） | [長柄短劍](../wiki/equip/weapon.md#1219) | 速度激發 +65%／+79%<br>伏擊 +0%／+56%<br>奸詐 +21%／+22% |
| 7 | [緊密的約束](../wiki/skills/rogue.md#rogue-advanced_close_confine) | 42.9 萬（8） | 1,494 萬▲（6） | 2,563 萬（7） | 自身周圍 | 近戰（STR） | [長柄短劍](../wiki/equip/weapon.md#1219) | 伏擊 +0%／+44%<br>奸詐 +21%／+21%<br>骯髒手段 +21%／+21% |
| 8 | [所有卸除](../wiki/skills/rogue.md#rogue-advanced_full_strip) | 35.8 萬（9） | 1,136 萬▲（8） | 2,272 萬（8） | 遠程鎖定 | 遠程（DEX） | [紅蓮劍 🏮 燈籠節](../wiki/equip/weapon.md#13420) | 所有卸除 +27%／+20%<br>伏擊 +0%／+46%<br>奸詐 +22%／+23% |
| 9 | [施毒](../wiki/skills/thief.md#thief-envenom) | 79.4 萬（6） | 498 萬▲（13） | 811 萬（12） | 貼身 | 近戰（STR） | [長柄短劍](../wiki/equip/weapon.md#1219) | 短劍散射 +0%／+88%<br>伏擊 +0%／+45%<br>奸詐 +14%／+18% |
| 10 | [潛擊](../wiki/skills/rogue.md#rogue-raid) | 24.8 萬（10） | 967 萬▲（9） | 1,478 萬（10） | 自身周圍 | 遠程（DEX） | [長柄短劍](../wiki/equip/weapon.md#1219) | 伏擊 +0%／+49%<br>奸詐 +23%／+21%<br>骯髒手段 +23%／+21% |
| 11 | [偷錢](../wiki/skills/rogue.md#rogue-steal_coin) | 17.0 萬（12） | 809 萬▲（10） | 1,519 萬（9） | 貼身 | 近戰（STR） | [長柄短劍](../wiki/equip/weapon.md#1219) | 扒手 +0%／+160%<br>重擊 +46%／+48%<br>奸詐 +22%／+22% |
| 12 | [脅持](../wiki/skills/rogue.md#rogue-intimidate) | 14.6 萬（14） | 518 萬▲（12） | 1,239 萬（11） | 貼身 | 近戰（STR） | [長柄短劍](../wiki/equip/weapon.md#1219) | 一次兩個 +0%／+178%<br>伏擊 +0%／+52%<br>奸詐 +21%／+20% |
| 13 | [毒藥瓶](../wiki/skills/thief.md#thief-poison_bomb) | 11.0 萬（15） | 649 萬（11） | 786 萬（13） | 中距離 | 近戰（STR） | [紅蓮劍 🏮 燈籠節](../wiki/equip/weapon.md#13420) | 藥瓶彈幕 +0%／+48%<br>強效毒素 +20%／+17%<br>伏擊 +0%／+29% |
| 14 | [噴砂](../wiki/skills/thief.md#thief-sand_attack) | 15.6 萬（13） | 331 萬（14） | 456 萬（14） | 中距離 | 近戰（STR） | [紅蓮劍 🏮 燈籠節](../wiki/equip/weapon.md#13420) | 速度激發 +57%／+42%<br>奸詐 +23%／+22%<br>骯髒手段 +23%／+22% |
| 15 | [自由保護](../wiki/skills/rogue.md#rogue-advanced_preserve) | 18.5 萬（11） | 261 萬（15） | 291 萬（15） | 遠程鎖定 | 遠程（DEX） | [長柄短劍](../wiki/equip/weapon.md#1219) | 奸詐 +21%／+22%<br>骯髒手段 +21%／+22%<br>伏擊 +0%／+43% |

不造成傷害、不列名次：[卸除武器](../wiki/skills/rogue.md#rogue-divest_weapon)。

<a id="blacksmith"></a>

## 鐵匠

| 綜合 | 技能 | 單體 DPS | 群體 DPS | 不限血量群體 | 攻擊方式 | 吃的攻擊力 | 最佳武器 | 最有效的天賦（單體／群體） |
|---:|---|---:|---:|---:|---|---|---|---|
| 1 | [回力斧](../wiki/skills/blacksmith.md#blacksmith-axe_boomerang) | 171 萬（2） | 4,179 萬▲（1） | 8,296 萬（1） | 貫穿投射 | 近戰（STR） | [鋼斧](../wiki/equip/weapon.md#1355) | 巨人之斧 +84%／+36%<br>雙斧 +22%／+30%<br>粉碎打擊 +20%／+22% |
| 2 | [手推車終結技](../wiki/skills/blacksmith.md#blacksmith-advanced_cart_termination) | 182 萬（1） | 1,538 萬▲（4） | 3,678 萬（3） | 貼身 | 近戰（STR） | [超重雙手斧](../wiki/equip/weapon.md#1370) | 粉碎打擊 +19%／+22%<br>利鎬 +19%／+22%<br>手推車終結技 +15%／+16% |
| 3 | [旋風斧](../wiki/skills/blacksmith.md#blacksmith-axe_tornado) | 94.1 萬（4） | 2,653 萬（2） | 3,766 萬（2） | 自身周圍 | 近戰（STR） | [超重雙手斧](../wiki/equip/weapon.md#1370) | 再轉一圈 +59%／+45%<br>鋼鐵龍捲 +42%／+39%<br>粉碎打擊 +22%／+22% |
| 4 | [野蠻凶砍](../wiki/skills/blacksmith.md#blacksmith-advanced_shatter) | 58.9 萬（5） | 1,741 萬（3） | 2,518 萬（4） | 自身周圍 | 近戰（STR） | [超重雙手斧](../wiki/equip/weapon.md#1370) | 粉碎打擊 +21%／+22%<br>利鎬 +21%／+22%<br>野蠻凶砍 +23%／+16% |
| 5 | [大地之擊](../wiki/skills/blacksmith.md#blacksmith-advanced_hammer_fall) | 51.4 萬（6） | 1,372 萬▲（5） | 2,118 萬（5） | 自身周圍 | 近戰（STR） | [超重雙手斧](../wiki/equip/weapon.md#1370) | 大地之擊 +26%／+14%<br>粉碎打擊 +17%／+21%<br>利鎬 +17%／+21% |
| 6 | [尋找礦石](../wiki/skills/blacksmith.md#blacksmith-ore_discovery) | 35.4 萬（7） | 1,026 萬（6） | 1,490 萬（6） | 指定地面 | 近戰（STR） | [鋼斧](../wiki/equip/weapon.md#1355) | 落石崩塌 +118%／+87%<br>粉碎打擊 +17%／+21%<br>利鎬 +17%／+21% |
| 7 | [衝擊震地](../wiki/skills/blacksmith.md#blacksmith-rush_quake) | 27.9 萬（8） | 857 萬（7） | 1,144 萬（7） | 自身周圍 | 近戰（STR） | [超重雙手斧](../wiki/equip/weapon.md#1370) | 裂谷 +43%／+19%<br>粉碎打擊 +25%／+21%<br>利鎬 +25%／+21% |
| 8 | [手推車攻擊](../wiki/skills/merchant.md#merchant-cart_revolution) | 25.3 萬（9） | 621 萬（8） | 646 萬（8） | 中距離 | 近戰（STR） | [超重雙手斧](../wiki/equip/weapon.md#1370) | 手推車終結技 +300%／+-2%<br>雙重迴旋 +0%／+76%<br>粉碎打擊 +19%／+22% |
| 9 | [金錢攻擊](../wiki/skills/merchant.md#merchant-mammonite) | 115 萬（3） | 135 萬▲（12） | 233 萬（11） | 貼身 | 近戰（STR） | [超重雙手斧](../wiki/equip/weapon.md#1370) | 粉碎打擊 +19%／+22%<br>利鎬 +19%／+22%<br>爆擊打擊 +9%／+11% |
| 10 | [金幣雨](../wiki/skills/merchant.md#merchant-zeny_rain) | 13.3 萬（10） | 495 萬（9） | 527 萬（9） | 指定地面 | 近戰（STR） | [超重雙手斧](../wiki/equip/weapon.md#1370) | 密集之雨 +60%／+124%<br>粉碎打擊 +22%／+21%<br>利鎬 +22%／+21% |
| 11 | [露天商店](../wiki/skills/merchant.md#merchant-vending) | 8.9 萬（11） | 341 萬（10） | 494 萬（10） | 指定地面 | 近戰（STR） | [超重雙手斧](../wiki/equip/weapon.md#1370) | 粉碎打擊 +13%／+21%<br>利鎬 +13%／+21%<br>高效負重 +26%／+0% |
| 12 | [貪婪](../wiki/skills/blacksmith.md#blacksmith-greed) | 5.2 萬（12） | 182 萬（11） | 208 萬（12） | 自身周圍 | 近戰（STR） | [超重雙手斧](../wiki/equip/weapon.md#1370) | 粉碎打擊 +21%／+22%<br>利鎬 +21%／+22%<br>爆擊打擊 +10%／+11% |
| 13 | [手推車衝撞](../wiki/skills/merchant.md#merchant-cart_rush) | 3322（13） | 44.8 萬▲（13） | 89.0 萬（13） | 貼身 | 近戰（STR） | [超重雙手斧](../wiki/equip/weapon.md#1370) | 新輪子 +197157%／+0%<br>動能 +197157%／+0%<br>補貨 +153463%／+0% |

<a id="alchemist"></a>

## 鍊金術師

| 綜合 | 技能 | 單體 DPS | 群體 DPS | 不限血量群體 | 攻擊方式 | 吃的攻擊力 | 最佳武器 | 最有效的天賦（單體／群體） |
|---:|---|---:|---:|---:|---|---|---|---|
| 1 | [強酸攻擊](../wiki/skills/alchemist.md#alchemist-acid_terror) | 251 萬（3） | 5,059 萬▲（1） | 86,301 萬（1） | 投射 | 近戰（STR） | [超重雙手斧](../wiki/equip/weapon.md#1370) | 強酸飛濺 +0%／+469%<br>雙瓶 +69%／+9%<br>強酸炸彈 +64%／+-1% |
| 2 | [生物調撥](../wiki/skills/alchemist.md#alchemist-summon_flora) | 1,247 萬（1） | 936 萬（5） | 1,296 萬（5） | 腳下地面 | 遠程（DEX） | [超重雙手斧](../wiki/equip/weapon.md#1370) | 花園 +149%／+68%<br>配方 +22%／+22%<br>食人花園 +27%／+10% |
| 3 | [火煙瓶投擲](../wiki/skills/alchemist.md#alchemist-demonstration) | 121 萬（4） | 2,723 萬▲（2） | 4,918 萬（2） | 指定地面 | 遠程（DEX） | [紅蓮劍 🏮 燈籠節](../wiki/equip/weapon.md#13420) | 永恆之火 +33%／+14%<br>配方 +22%／+22%<br>慢燃 +15%／+14% |
| 4 | [植物栽培](../wiki/skills/alchemist.md#alchemist-advanced_cultivation) | 91.7 萬（6） | 1,272 萬（3） | 1,536 萬（4） | 指定地面 | 魔法（INT） | [鋼斧](../wiki/equip/weapon.md#1355) | 植物栽培 +56%／+14%<br>配方 +19%／+21%<br>實驗室 +37%／+0% |
| 5 | [生命體召喚](../wiki/skills/alchemist.md#alchemist-call_homunculus) | 451 萬（2） | 238 萬▲（10） | 805 萬（7） | 環繞 | 近戰（STR） | [超重雙手斧](../wiki/equip/weapon.md#1370) | 生命體 S +51%／+51%<br>配方 +20%／+21%<br>第二隻生命體 +-1%／+33% |
| 6 | [強酸火煙瓶投擲](../wiki/skills/alchemist.md#alchemist-advanced_acid_bomb) | 38.7 萬（7） | 1,063 萬▲（4） | 1,615 萬（3） | 指定地面 | 混合 | [超重雙手斧](../wiki/equip/weapon.md#1370) | 配方 +20%／+22%<br>強酸火煙瓶投擲 +19%／+15%<br>爆擊打擊 +10%／+11% |
| 7 | [氣泡蟲召喚](../wiki/skills/alchemist.md#alchemist-advanced_sphere_mine) | 26.9 萬（9） | 811 萬（6） | 1,090 萬（6） | 指定地面 | 混合 | [超重雙手斧](../wiki/equip/weapon.md#1370) | 氣泡蟲召喚 +34%／+14%<br>配方 +21%／+22%<br>爆擊打擊 +10%／+11% |
| 8 | [手推車攻擊](../wiki/skills/merchant.md#merchant-cart_revolution) | 28.1 萬（8） | 620 萬（7） | 635 萬（8） | 中距離 | 近戰（STR） | [超重雙手斧](../wiki/equip/weapon.md#1370) | 手推車終結技 +300%／+-2%<br>雙重迴旋 +0%／+76%<br>配方 +19%／+22% |
| 9 | [金錢攻擊](../wiki/skills/merchant.md#merchant-mammonite) | 106 萬（5） | 139 萬▲（11） | 211 萬（11） | 貼身 | 近戰（STR） | [超重雙手斧](../wiki/equip/weapon.md#1370) | 配方 +19%／+22%<br>爆擊打擊 +9%／+11%<br>沉重金幣 +10%／+10% |
| 10 | [金幣雨](../wiki/skills/merchant.md#merchant-zeny_rain) | 12.8 萬（10） | 478 萬（8） | 506 萬（9） | 指定地面 | 近戰（STR） | [超重雙手斧](../wiki/equip/weapon.md#1370) | 密集之雨 +60%／+124%<br>配方 +22%／+21%<br>爆擊打擊 +11%／+11% |
| 11 | [露天商店](../wiki/skills/merchant.md#merchant-vending) | 9.4 萬（11） | 336 萬（9） | 471 萬（10） | 指定地面 | 近戰（STR） | [超重雙手斧](../wiki/equip/weapon.md#1370) | 配方 +13%／+21%<br>高效負重 +26%／+0%<br>揮發混合物 +26%／+0% |
| 12 | [手推車衝撞](../wiki/skills/merchant.md#merchant-cart_rush) | 2507（12） | 46.7 萬▲（12） | 93.5 萬（12） | 貼身 | 近戰（STR） | [超重雙手斧](../wiki/equip/weapon.md#1370) | 新輪子 +197157%／+0%<br>實驗室 +197157%／+0%<br>遺傳學 +197157%／+0% |

不造成傷害、不列名次：[纖細藥水投擲](../wiki/skills/alchemist.md#alchemist-advanced_slim_pitcher)。

<a id="star_gladiator"></a>

## 拳聖

| 綜合 | 技能 | 單體 DPS | 群體 DPS | 不限血量群體 | 攻擊方式 | 吃的攻擊力 | 最佳武器 | 最有效的天賦（單體／群體） |
|---:|---|---:|---:|---:|---|---|---|---|
| 1 | [太陽的溫暖](../wiki/skills/star_gladiator.md#star_gladiator-warmth_sun) | 193 萬（2） | 13,942 萬（1） | 7,307 萬（2） | 自身周圍 | 近戰（STR） | [風靈拳套](../wiki/equip/weapon.md#1813) | 太陽之冠 +51%／+45%<br>閃焰 +22%／+18%<br>夜之光 +22%／+18% |
| 2 | [新月踢](../wiki/skills/star_gladiator.md#star_gladiator-new_moon_kick) | 335 萬（1） | 1,688 萬▲（4） | 3,813 萬（4） | 貼身 | 近戰（STR） | [風靈拳套](../wiki/equip/weapon.md#1813) | 黑月 +46%／+59%<br>閃焰 +23%／+22%<br>夜之光 +23%／+22% |
| 3 | [滿月踢](../wiki/skills/star_gladiator.md#star_gladiator-full_moon_kick) | 142 萬（4） | 1,811 萬▲（3） | 5,365 萬（3） | 自身周圍 | 近戰（STR） | [風靈拳套](../wiki/equip/weapon.md#1813) | 閃焰 +21%／+22%<br>夜之光 +21%／+22%<br>星塵 +21%／+22% |
| 4 | [迴旋踢](../wiki/skills/taekwon.md#taekwon-tornado_kick) | 66.7 萬（7） | 2,039 萬（2） | 2,606 萬（6） | 自身周圍 | 近戰（STR） | [風靈拳套](../wiki/equip/weapon.md#1813) | 連擊 +21%／+23%<br>星星的祝福 +21%／+23%<br>閃焰 +18%／+22% |
| 5 | [流星墜落](../wiki/skills/star_gladiator.md#star_gladiator-falling_star) | 82.3 萬（6） | 1,435 萬▲（6） | 15,727 萬（1） | 中距離 | 近戰（STR） | [風靈拳套](../wiki/equip/weapon.md#1813) | 超新星 +48%／+63%<br>閃焰 +20%／+10%<br>夜之光 +20%／+10% |
| 6 | [砸踢](../wiki/skills/taekwon.md#taekwon-heel_drop) | 103 萬（5） | 992 萬▲（7） | 2,289 萬（7） | 貼身 | 近戰（STR） | [風靈拳套](../wiki/equip/weapon.md#1813) | 天之斧 +11%／+104%<br>閃焰 +23%／+23%<br>夜之光 +23%／+23% |
| 7 | [太陽爆發](../wiki/skills/star_gladiator.md#star_gladiator-solar_burst) | 146 萬（3） | 634 萬▲（8） | 2,861 萬（5） | 中距離 | 近戰（STR） | [風靈拳套](../wiki/equip/weapon.md#1813) | 閃焰 +18%／+22%<br>夜之光 +18%／+22%<br>星塵 +18%／+22% |
| 8 | [轉身踢](../wiki/skills/taekwon.md#taekwon-roundhouse) | 50.0 萬（8） | 1,576 萬（5） | 2,003 萬（8） | 自身周圍 | 近戰（STR） | [風靈拳套](../wiki/equip/weapon.md#1813) | 閃焰 +21%／+23%<br>夜之光 +21%／+23%<br>星塵 +21%／+23% |

不造成傷害、不列名次：[還擊踢](../wiki/skills/taekwon.md#taekwon-counter_kick)。

<a id="soul_linker"></a>

## 悟靈士

| 綜合 | 技能 | 單體 DPS | 群體 DPS | 不限血量群體 | 攻擊方式 | 吃的攻擊力 | 最佳武器 | 最有效的天賦（單體／群體） |
|---:|---|---:|---:|---:|---|---|---|---|
| 1 | [艾斯麻](../wiki/skills/soul_linker.md#soul_linker-esma) | 816 萬（1） | 359 萬▲（6） | 6,881 萬（2） | 遠程鎖定 | 魔法（INT） | [波爾多之杖](../wiki/equip/weapon.md#1648) | 雙重艾斯麻 +0%／+69%<br>終極艾斯麻 +11%／+55%<br>共鳴 +22%／+22% |
| 2 | [艾斯提](../wiki/skills/soul_linker.md#soul_linker-estin) | 143 萬（2） | 1,830 萬▲（1） | 7,777 萬（1） | 遠程鎖定 | 魔法（INT） | [言靈魔杖 🏮 燈籠節](../wiki/equip/weapon.md#1612) | 靈魂旋風 +62%／+63%<br>風之切割 +32%／+40%<br>共鳴 +17%／+22% |
| 3 | [艾斯敦](../wiki/skills/soul_linker.md#soul_linker-estun) | 87.0 萬（4） | 956 萬▲（4） | 2,635 萬（3） | 遠程鎖定 | 魔法（INT） | [言靈魔杖 🏮 燈籠節](../wiki/equip/weapon.md#1612) | 拳聖的靈魂 +0%／+98%<br>眾靈之擊 +46%／+20%<br>共鳴 +15%／+23% |
| 4 | [砸踢](../wiki/skills/taekwon.md#taekwon-heel_drop) | 91.8 萬（3） | 894 萬▲（5） | 2,045 萬（5） | 貼身 | 魔法（INT） | [言靈魔杖 🏮 燈籠節](../wiki/equip/weapon.md#1612) | 天之斧 +11%／+98%<br>共鳴 +17%／+22%<br>刺客的靈魂 +17%／+22% |
| 5 | [迴旋踢](../wiki/skills/taekwon.md#taekwon-tornado_kick) | 51.1 萬（5） | 1,439 萬▲（2） | 2,183 萬（4） | 自身周圍 | 魔法（INT） | [言靈魔杖 🏮 燈籠節](../wiki/equip/weapon.md#1612) | 共鳴 +23%／+22%<br>刺客的靈魂 +23%／+22%<br>要害打擊 +11%／+11% |
| 6 | [轉身踢](../wiki/skills/taekwon.md#taekwon-roundhouse) | 46.6 萬（6） | 1,322 萬（3） | 1,808 萬（6） | 自身周圍 | 魔法（INT） | [言靈魔杖 🏮 燈籠節](../wiki/equip/weapon.md#1612) | 共鳴 +23%／+23%<br>刺客的靈魂 +23%／+23%<br>要害打擊 +11%／+11% |

不造成傷害、不列名次：[還擊踢](../wiki/skills/taekwon.md#taekwon-counter_kick)。

<a id="ninja"></a>

## 忍者

| 綜合 | 技能 | 單體 DPS | 群體 DPS | 不限血量群體 | 攻擊方式 | 吃的攻擊力 | 最佳武器 | 最有效的天賦（單體／群體） |
|---:|---|---:|---:|---:|---|---|---|---|
| 1 | [投擲風魔飛鏢](../wiki/skills/ninja.md#ninja-huuma) | 226 萬（1） | 7,322 萬▲（1） | 51,344 萬（1） | 貫穿投射 | 遠程（DEX） | [風魔輪飛鏢](../wiki/equip/weapon.md#13301) | 一閃擊 +13%／+9%<br>致命一擊 +11%／+9%<br>銳利風魔 +8%／+9% |
| 2 | [投擲飛刀](../wiki/skills/ninja.md#ninja-kunai) | 196 萬（2） | 3,002 萬▲（3） | 8,713 萬（3） | 投射 | 遠程（DEX） | [風魔熱火飛鏢](../wiki/equip/weapon.md#13303) | 苦無風暴 +37%／+35%<br>更多苦無 +28%／+27%<br>一閃擊 +13%／+13% |
| 3 | [投擲飛鏢](../wiki/skills/ninja.md#ninja-shuriken) | 122 萬（3） | 3,523 萬▲（2） | 22,279 萬（2） | 投射 | 遠程（DEX） | [風魔輪飛鏢](../wiki/equip/weapon.md#13301) | 烈焰手裡劍 +0%／+49%<br>更多手裡劍 +-2%／+44%<br>擴張 +0%／+30% |
| 4 | [火炎花](../wiki/skills/ninja.md#ninja-flaming_petals) | 65.3 萬（4） | 847 萬▲（4） | 2,550 萬（4） | 指定地面 | 魔法（INT） | [匕首](../wiki/equip/weapon.md#13011) | 更多花瓣 +-11%／+115%<br>擴張 +0%／+51%<br>一閃擊 +13%／+14% |
| 5 | [雷擊碎](../wiki/skills/ninja.md#ninja-lightning_strike) | 52.1 萬（5） | 783 萬▲（5） | 2,210 萬（5） | 自身周圍 | 魔法（INT） | [匕首](../wiki/equip/weapon.md#13011) | 查克拉 +29%／+0%<br>迅捷雷霆 +29%／+0%<br>一閃擊 +13%／+13% |

<a id="gunslinger"></a>

## 神槍手

| 綜合 | 技能 | 單體 DPS | 群體 DPS | 不限血量群體 | 攻擊方式 | 吃的攻擊力 | 最佳武器 | 最有效的天賦（單體／群體） |
|---:|---|---:|---:|---:|---|---|---|---|
| 1 | [三連攻擊](../wiki/skills/gunslinger.md#gunslinger-triple_action) | 120 萬（1） | 2,623 萬▲（1） | 5,097 萬（1） | 投射 | 遠程（DEX） | [破壞者榴彈槍](../wiki/equip/weapon.md#13160) | 全面破壞 +27%／+38%<br>擴充彈匣 +19%／+29%<br>格林狂熱 +11%／+19% |
| 2 | [四面埋伏](../wiki/skills/gunslinger.md#gunslinger-ground_drift) | 49.0 萬（2） | 1,293 萬（4） | 1,009 萬（5） | 指定地面 | 遠程（DEX） | [破壞者榴彈槍](../wiki/equip/weapon.md#13160) | 螺旋射擊 +12%／+12%<br>爆頭 +11%／+11%<br>強力榴彈 +8%／+8% |
| 3 | [五連擊](../wiki/skills/gunslinger.md#gunslinger-rapid_shower) | 38.4 萬（4） | 1,505 萬▲（2） | 2,796 萬（2） | 投射 | 遠程（DEX） | [破壞者榴彈槍](../wiki/equip/weapon.md#13160) | 連鎖衝擊 +30%／+48%<br>格林狂熱 +20%／+52%<br>瞄準之眼 +14%／+39% |
| 4 | [亡命之徒](../wiki/skills/gunslinger.md#gunslinger-desperado) | 35.7 萬（5） | 1,316 萬（3） | 1,381 萬（3） | 自身周圍 | 遠程（DEX） | [破壞者榴彈槍](../wiki/equip/weapon.md#13160) | 更多連射 +24%／+97%<br>快速拔槍 +1%／+57%<br>無盡亡命之徒 +19%／+32% |
| 5 | [百步穿楊](../wiki/skills/gunslinger.md#gunslinger-tracking) | 40.9 萬（3） | 696 萬▲（5） | 1,144 萬（4） | 遠程鎖定 | 遠程（DEX） | [破壞者榴彈槍](../wiki/equip/weapon.md#13160) | 神之鎚 +10%／+92%<br>雙重目標 +0%／+75%<br>螺旋射擊 +13%／+12% |
| 6 | [火力全開](../wiki/skills/gunslinger.md#gunslinger-spread_attack) | 18.0 萬（6） | 619 萬（6） | 728 萬（6） | 自身周圍 | 遠程（DEX） | [破壞者榴彈槍](../wiki/equip/weapon.md#13160) | 螺旋射擊 +13%／+12%<br>爆頭 +12%／+11%<br>鹿彈 +10%／+10% |
