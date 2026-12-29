---
title: 武僧：彈指神通（疾風拳套）
job: monk
build: 疾風彈指
cover: https://unknown-ai-game.github.io/ro-survivors-github-page/assets/stages/tur_dun01.jpg
summary: 用拳套和多顆氣彈清怪、打王，一套天賦與裝備通用單人和世界王。
modes: [單人遠征, 世界王蟻后, 副本王皮里恩]
skills: [彈指神通, 天使之賜福, 爆氣, 浸透勁, 金剛不壞]
version: 2.14.0
updated: 2026-12-29
author: ilove52345234
status: 完成
---

## 重點整理

1. **主力是彈指神通，吃 STR。** 它算近戰攻擊力，點 DEX 幾乎沒用。
2. **武器用鷹爪拳套，天賦走疾風路線。** 模擬中單人最高難度 20/20 通關。
3. **不要點氣指路線打單人。** 同一把拳套換成氣指，單人只剩 4/20 通關。
4. **素質**：STR 96、AGI 80、VIT 41、LUK 29、DEX 12、INT 1。
5. **詞條**：彈指神通傷害、爆擊、STR 優先，再來是 AGI。
6. **五招拿滿後只升彈指神通。** 還沒抽到彈指前，把重抽和放逐留著。
7. **世界王一開場就進場。** 積分有上限，準時進場比多堆傷害重要。

> [!IMPORTANT]
> 適用 Lv 99、JOB 100、裝備 T4 的武僧。數字來自用遊戲程式跑的模擬，不是線上實測。

## 素質

照這個順序點。

| 順序 | 點法 | 花費 | 為什麼 |
|---:|---|---:|---|
| 1 | STR 1 → 40 | 135 | 主力傷害 |
| 2 | AGI 1 → 21 | 50 | 便宜，縮短冷卻也加迴避 |
| 3 | VIT 1 → 21 | 50 | 便宜的血量 |
| 4 | LUK 1 → 29 | 82 | 補爆擊 |
| 5 | STR 40 → 80 | 296 | 到 80 才吃得到巨大白幽靈的 ATK +20 |
| 6 | AGI 21 → 50 | 144 | 冷卻 |
| 7 | VIT 21 → 41 | 90 | 生存 |
| 8 | AGI 50 → 80 | 237 | 冷卻與迴避 |
| 9 | STR 80 → 96 | 164 | 收尾 |
| 10 | DEX 1 → 12 | 23 | 用剩的點數 |

合計 1,271 點，Lv 99 共有 1,273 點。順序是依花費和效果排的，沒有逐級模擬。

## 天賦

共 150 點。照下面的表由上往下點，每一步都能點（已用遊戲規則逐點檢查）。

### 1. 服事 50 點

**第一分支（18 點）**

| 順序 | 天賦 | 點數 | 效果 | 為什麼點 |
|---:|---|---:|---|---|
| 1 | [天使之護（護甲）](../wiki/talents/acolyte.md#acolyte-acolyte-0-angelus) | 5 | 護甲 +1.5 | 解鎖下一層，順便耐打 |
| 2 | [神聖治療](../wiki/talents/acolyte.md#acolyte-acolyte-0-heal_dmg) | 2 | 治癒術傷害 +30% | **沒有作用**，只為解鎖下一層 |
| 3 | [天使之護（減傷）](../wiki/talents/acolyte.md#acolyte-acolyte-0-divine_protection) | 5 | 最大 HP +20、受到傷害 −2.5% | 解鎖下一層，順便耐打 |
| 4 | [持久賜福](../wiki/talents/acolyte.md#acolyte-acolyte-0-bless_dur) | 3 | 賜福持續時間 +45% | 共享賜福的前置 |
| 5 | [冥想術](../wiki/talents/acolyte.md#acolyte-acolyte-0-meditatio) | 2 | 每秒回 0.6 HP | 補滿門檻 |
| 6 | [共享賜福](../wiki/talents/acolyte.md#acolyte-acolyte-0-bless_haste) | 1 | 賜福期間冷卻縮減 +15 | **重點**，彈指丟得更快 |

**第二分支（5 點）**

| 順序 | 天賦 | 點數 | 效果 | 為什麼點 |
|---:|---|---:|---|---|
| 1 | [天使之擊](../wiki/talents/acolyte.md#acolyte-acolyte-1-demon_bane) | 5 | 對頭目與不死族傷害 +15% | **重點**，打王 |

**第三分支（27 點）**

| 順序 | 天賦 | 點數 | 效果 | 為什麼點 |
|---:|---|---:|---|---|
| 1 | [權杖使用熟練度](../wiki/talents/acolyte.md#acolyte-acolyte-2-mace_mastery) | 5 | 普攻傷害 +30% | 解鎖下一層，拳套也適用 |
| 2 | [加速術](../wiki/talents/acolyte.md#acolyte-acolyte-2-increase_agi) | 5 | 冷卻縮減 +5、移動速度 +7.5% | 加快彈指，方便走位 |
| 3 | [瞬間賜福](../wiki/talents/acolyte.md#acolyte-acolyte-2-bless_proc) | 2 | 普攻 4% 機率觸發賜福 | 解鎖下一層 |
| 4 | [鐵沙掌](../wiki/talents/acolyte.md#acolyte-acolyte-2-iron_hand) | 5 | 爆擊 +5% | 補爆擊 |
| 5 | [六合拳](../wiki/talents/acolyte.md#acolyte-acolyte-2-triple_attack) | 5 | 雙重詠唱 +5% | 彈指有機會多放一次 |
| 6 | [浸透勁](../wiki/talents/acolyte.md#acolyte-acolyte-2-investigate) | 3 | 對菁英怪與頭目傷害 +12% | 打王 |
| 7 | [信仰之力](../wiki/talents/acolyte.md#acolyte-acolyte-2-faith_power) | 2 | 近戰 ATK +12% | **重點**，2 點效益很高 |

### 2. 武僧前段 50 點

**氣彈分支（16 點）**

| 順序 | 天賦 | 點數 | 效果 | 為什麼點 |
|---:|---|---:|---|---|
| 1 | [鐵拳](../wiki/talents/monk.md#monk-monk-0-p0) | 5 | 傷害 +15% | **限拳套**，拿聖錘完全無效 |
| 2 | [寧靜心智](../wiki/talents/monk.md#monk-monk-0-p1) | 5 | 每秒回 0.75 HP | 解鎖下一層 |
| 3 | [氣](../wiki/talents/monk.md#monk-monk-0-p2) | 5 | 爆擊 +5% | 補爆擊 |
| 4 | [彈指神通](../wiki/talents/monk.md#monk-monk-0-s2) | 1 | 學會主力技能 | **必點** |

**爆氣分支（34 點）**

| 順序 | 天賦 | 點數 | 效果 | 為什麼點 |
|---:|---|---:|---|---|
| 1 | [爆氣](../wiki/talents/monk.md#monk-monk-2-s1) | 1 | 學會爆氣：爆擊 +10%、冷卻縮減 +10 | **必點** |
| 2 | [壓抑之怒](../wiki/talents/monk.md#monk-monk-2-p0) | 5 | 低 HP 時傷害 +25% | 解鎖下一層，平常沒作用 |
| 3 | [解放之魂](../wiki/talents/monk.md#monk-monk-2-s1b1) | 3 | 爆氣多給 6% 爆擊 | **重點** |
| 4 | [鋼鐵之軀](../wiki/talents/monk.md#monk-monk-2-p1) | 5 | 最大 HP +10% | 生存 |
| 5 | [隱藏一擊](../wiki/talents/monk.md#monk-monk-2-p2) | 5 | 對頭目與不死族傷害 +15% | **重點**，打王 |
| 6 | [狂怒](../wiki/talents/monk.md#monk-monk-2-s1b2) | 3 | 放爆氣後 8 秒傷害 +9% | **重點** |
| 7 | [呼吸](../wiki/talents/monk.md#monk-monk-2-p3) | 5 | 站著不動每秒回 1.5 HP | 價值最低，但沒有更好的去處 |
| 8 | [殺手本能](../wiki/talents/monk.md#monk-monk-2-p4) | 5 | 對菁英怪與頭目傷害 +15% | **重點** |
| 9 | [阿修羅之足](../wiki/talents/monk.md#monk-monk-2-s1b3) | 2 | 放爆氣後 8 秒速度 +8% | 走位 |

### 3. 進階 10 點

專精選能學浸透勁與金剛不壞的兩條。這 10 點也會幫忙解鎖後面的天賦，所以要先點。

| 順序 | 天賦 | 點數 | 效果 | 為什麼點 |
|---:|---|---:|---|---|
| 1 | [浸透勁精通](../wiki/talents/monk.md#monk-advanced_investigate-mastery) | 5 | 浸透勁傷害 +40%、冷卻加速 +15 | 解鎖並強化五招之一 |
| 2 | [金剛不壞精通](../wiki/talents/monk.md#monk-advanced_steel_body-mastery) | 5 | 持續時間 +50%、冷卻加速 +15 | 解鎖並強化保命技能 |

### 4. 武僧後段 40 點

**氣彈分支（29 點）**

| 順序 | 天賦 | 點數 | 效果 | 為什麼點 |
|---:|---|---:|---|---|
| 1 | [氣彈彈幕](../wiki/talents/monk.md#monk-monk-0-s2a1) | 2 | 彈指神通 +2 顆氣彈 | **核心**，清怪與傷害都靠它 |
| 2 | [移花接木](../wiki/talents/monk.md#monk-monk-0-p3) | 5 | 迴避 +5% | 生存 |
| 3 | [氣之專注](../wiki/talents/monk.md#monk-monk-0-p4) | 5 | 爆擊傷害 +40% | **重點** |
| 4 | [貫穿氣彈](../wiki/talents/monk.md#monk-monk-0-s2a2) | 3 | 彈指神通貫穿機率 +20% | **重點**，打穿前排小怪 |
| 5 | [吸收](../wiki/talents/monk.md#monk-monk-0-p5) | 5 | 最大 HP +30 | 生存 |
| 6 | [快速指彈](../wiki/talents/monk.md#monk-monk-0-s2a3) | 3 | 彈指神通冷卻縮減 +18 | **重點** |
| 7 | [輕盈步伐](../wiki/talents/monk.md#monk-monk-0-p6) | 5 | 移動速度 +7.5% | 躲預警圈 |
| 8 | [反射指彈](../wiki/talents/monk.md#monk-monk-0-s2af) | 1 | 普攻 12% 機率免費放一次彈指，傷害 60% | **核心**，要靠近敵人才觸發 |

**爆氣分支（11 點）**

| 順序 | 天賦 | 點數 | 效果 | 為什麼點 |
|---:|---|---:|---|---|
| 1 | [門檻](../wiki/talents/monk.md#monk-monk-2-p5) | 5 | 爆擊傷害 +40% | **重點** |
| 2 | [冷靜](../wiki/talents/monk.md#monk-monk-2-p6) | 5 | 迴避 +5% | 生存 |
| 3 | [恆常爆氣](../wiki/talents/monk.md#monk-monk-2-s1bf) | 1 | 爆氣充能加快 37.5% | 前期接得更順 |

### 為什麼不走氣指

氣指路線的「死亡之指」讓彈指傷害 +150%，但沒有多的氣彈，也沒有貫穿。

| 比較（都用鷹爪拳套） | 疾風 | 氣指 |
|---|---:|---:|
| 單人最高難度通關 | **20/20** | 4/20 |
| 單人前 60 秒累計傷害（中位數） | **5,198 萬** | 2,779 萬 |
| 皮里恩積分 | 70,343 | 68,754 |
| 蟻后積分 | 74,497 | 72,946 |

氣指失敗的場次都倒在開場 45～76 秒。它打單一頭目的傷害較高，但世界王積分有上限，多出來的傷害換不到分數。

## 技能與選卡

| 技能 | 作用 | 怎麼升 |
|---|---|---|
| [彈指神通](../wiki/skills/monk.md#monk-finger_offensive) | 主力，佔總傷害約 91～97% | **一直升** |
| [浸透勁](../wiki/skills/monk.md#monk-advanced_investigate) | 單體重擊，對頭目傷害再 +25% | 拿到就好 |
| [爆氣](../wiki/skills/monk.md#monk-fury) | 爆擊與冷卻 | 拿到就好 |
| [天使之賜福](../wiki/skills/acolyte.md#acolyte-blessing) | 增傷，搭配共享賜福縮短冷卻 | 拿到就好 |
| [金剛不壞](../wiki/skills/monk.md#monk-advanced_steel_body) | 保命 | 拿到就好 |

### 局內順序

1. **先湊滿五招**，最後一格一定留給彈指神通。
2. **專注**：彈指神通、傷害祝福、爆擊傷害秘藥。
3. **放逐**：把占欄位的其他技能放逐掉。
4. **之後只升彈指神通**：傷害和氣彈數優先，其次冷卻。
5. **神祇**：每次都選彈指神通。

> [!WARNING]
> 前四格滿了還沒抽到彈指時，不要用沒用的技能填第五格。先重抽，再放逐。模擬中少數極低分的場次，就是第五格被別的技能佔走。

### 寶箱

| 格位 | 拿 |
|---|---|
| 藥水 | ![](https://unknown-ai-game.github.io/ro-survivors-github-page/assets/runitems/p_dmg.png) 傷害藥水 |
| 秘藥 | ![](https://unknown-ai-game.github.io/ro-survivors-github-page/assets/runitems/e_critdmg.png) 爆擊傷害秘藥 |
| 祝福 | ![](https://unknown-ai-game.github.io/ro-survivors-github-page/assets/runitems/b_dmg.png) 傷害祝福 |
| 料理 | STR 料理 |
| 神器 | 戰爭、處刑、折磨都可以 |

## 裝備、卡片與寶石

目標是全身 T4、精煉 +4。+5 以上失敗會連卡片和寶石一起消失。

| 部位 | 裝備 | 卡片 | 寶石 ×2 |
|---|---|---|---|
| 武器 | [鷹爪拳套](../wiki/equip/weapon.md#1812) | [深淵騎士](../wiki/cards/weapon.md#4140) ×3＋[米洛斯](../wiki/cards/weapon.md#4126) | STR ![祖母綠](https://unknown-ai-game.github.io/ro-survivors-github-page/assets/icons/jewel_g.png) 祖母綠 |
| 盾牌 | [鏡盾](../wiki/equip/shield.md#2107) | [獸人戰士](../wiki/cards/shield.md#4066)＋[黃金蟲](../wiki/cards/shield.md#4128) | STR ![祖母綠](https://unknown-ai-game.github.io/ro-survivors-github-page/assets/icons/jewel_g.png) 祖母綠 |
| 頭上 | [小惡魔帽](../wiki/equip/head_top.md#5038) | [馬爾杜克](../wiki/cards/headgear.md#4112)＋[樹精](../wiki/cards/headgear.md#4010) | 爆擊傷害 ![黃玉](https://unknown-ai-game.github.io/ro-survivors-github-page/assets/icons/jewel_o.png) 黃玉 |
| 頭中 | [哥布靈首領面具](../wiki/equip/head_mid.md#5090) | [馬爾杜克](../wiki/cards/headgear.md#4112)＋[樹精](../wiki/cards/headgear.md#4010) | 爆擊傷害 ![黃玉](https://unknown-ai-game.github.io/ro-survivors-github-page/assets/icons/jewel_o.png) 黃玉 |
| 頭下 | [煙斗](../wiki/equip/head_low.md#2268) | [馬爾杜克](../wiki/cards/headgear.md#4112)＋[樹精](../wiki/cards/headgear.md#4010) | 爆擊傷害 ![黃玉](https://unknown-ai-game.github.io/ro-survivors-github-page/assets/icons/jewel_o.png) 黃玉 |
| 盔甲 | [剪裁服裝](../wiki/equip/armor.md#2367) | [天使波利](../wiki/cards/armor.md#4054) ×2 | STR ![祖母綠](https://unknown-ai-game.github.io/ro-survivors-github-page/assets/icons/jewel_g.png) 祖母綠 |
| 披風 | [伯爵斗篷](../wiki/equip/garment.md#2507) | [巨大白幽靈](../wiki/cards/garment.md#4303) ×2 | STR ![祖母綠](https://unknown-ai-game.github.io/ro-survivors-github-page/assets/icons/jewel_g.png) 祖母綠 |
| 鞋子 | [迪塔樂長靴](../wiki/equip/shoes.md#2418) | [邪骸戰士長](../wiki/cards/shoes.md#4221) ×2 | STR ![祖母綠](https://unknown-ai-game.github.io/ro-survivors-github-page/assets/icons/jewel_g.png) 祖母綠 |
| 飾品 ×2 | [共鳴戒指](../wiki/equip/acc.md#2679) | [俄塞里斯](../wiki/cards/accessory.md#4144) ×2 | 彈指神通冷卻 ![黃水晶](https://unknown-ai-game.github.io/ro-survivors-github-page/assets/icons/jewel_y.png) 黃水晶 |

寵物用[哥布靈首領](../wiki/monsters.md#goblin_leader)，配件用漂亮徽章。

### 詞條優先順序

| 詞條 | 優先度 |
|---|---|
| 彈指神通傷害 | 最高 |
| 爆擊、STR | 高 |
| AGI、冷卻 | 中 |
| 生命、護甲、迴避 | 傷害詞條相同時再比 |
| INT、DEX | 不要 |

### 可以替換的卡

| 替換 | 結果 |
|---|---|
| 鞋子改 [哥布靈王](../wiki/cards/shoes.md#300297) ×2 | 傷害 +10% 對小怪也有效。用聖錘測時，單人前 2 分鐘傷害 +24%，20/20 通關 |
| 盔甲改 [雪熊](../wiki/cards/armor.md#4216) ×2 | 和天使波利測不出差別，但它是一般怪掉的，**哪種先拿到就用哪種** |
| 武器和盾的寶石改彈指傷害（紅寶石） | 世界王積分測不出差別，沒有祖母綠時很適合 |
| 飾品改 [火焰龜](../wiki/cards/accessory.md#4331)＋[劍魚](../wiki/cards/accessory.md#4077) | 傷害較高。用聖錘測單人同樣 19/20，所以俄塞里斯是保險，不是必插 |

以上替換卡一起用（哥布靈王、雪熊、紅寶石）也測過，配疾風拳套單人 20/20。

## 取得順序

### 1. 先用過渡卡

這些都是一般怪掉的，不用打頭目。過渡卡配俄塞里斯 ×4，用聖錘測單人也有 19/20。

| 部位 | 過渡卡 | 去哪裡 |
|---|---|---|
| 武器 | [邪骸獸人](../wiki/cards/weapon.md#4085) ×4 | [獸人村](../wiki/stages.md#orc_village) |
| 盾牌 | [獸人戰士](../wiki/cards/shield.md#4066) ×2 | [獸人村](../wiki/stages.md#orc_village) |
| 頭飾 | [馬爾杜克](../wiki/cards/headgear.md#4112)＋[樹精](../wiki/cards/headgear.md#4010) | [人面獅身像地下 5 樓](../wiki/stages.md#in_sphinx5)、[斐揚森林](../wiki/stages.md#payon) |
| 盔甲 | [黃諾博斯](../wiki/cards/armor.md#4382) ×2 | [深淵湖地下洞穴](../wiki/stages.md#abyss_03) |
| 披風 | [烏賊](../wiki/cards/garment.md#4095) ×2 | [柏伊亞嵐島](../wiki/stages.md#byalan) |
| 鞋子 | [鬼女](../wiki/cards/shoes.md#4100) ×2 | [斐揚洞穴](../wiki/stages.md#payon_cave) |

### 2. 再換畢業卡

| 卡片 | 打誰 | 去哪裡 | 出現時間 |
|---|---|---|---|
| **最優先**：[深淵騎士](../wiki/cards/weapon.md#4140) ×3 | [深淵騎士](../wiki/monsters.md#abysmal_knight) | [克雷斯特漢姆古城](../wiki/stages.md#glast_heim) | 6:00 |
| [邪骸戰士長](../wiki/cards/shoes.md#4221) ×2 | [邪骸戰士長](../wiki/monsters.md#skeleton_general) | [克雷斯特漢姆古城](../wiki/stages.md#glast_heim)<br>[斐揚洞穴](../wiki/stages.md#payon_cave) | 3:00 |
| [哥布靈王](../wiki/cards/shoes.md#300297) ×2 | [哥布靈王](../wiki/monsters.md#goblin_king) | [哥布靈王座](../wiki/stages.md#goblin_throne) | 開場就出現 |
| [巨大白幽靈](../wiki/cards/garment.md#4303) ×2 | [巨大白幽靈](../wiki/monsters.md#whisper_boss) | [古城騎士團 1 樓](../wiki/stages.md#gl_knt01) | 3:00 |
| [俄塞里斯](../wiki/cards/accessory.md#4144) ×4 | [俄塞里斯](../wiki/monsters.md#osiris) | [夢羅克金字塔](../wiki/stages.md#pyramid) | 9:00 |

古城一趟能同時刷邪骸戰士長和深淵騎士。

### 3. T4 裝備

| 地圖 | 能拿到 |
|---|---|
| [烏龜島](../wiki/stages.md#tur_dun01) | [鷹爪拳套](../wiki/equip/weapon.md#1812)（6:00 風靈龜） |
| [活體實驗研究所地下 1 樓](../wiki/stages.md#biolab_b1) | [鷹爪拳套](../wiki/equip/weapon.md#1812)（6:00 闇●祭司）、[剪裁服裝](../wiki/equip/armor.md#2367)、[伯爵斗篷](../wiki/equip/garment.md#2507)、[迪塔樂長靴](../wiki/equip/shoes.md#2418)、[共鳴戒指](../wiki/equip/acc.md#2679) |
| [古城騎士團 1 樓](../wiki/stages.md#gl_knt01) | [剪裁服裝](../wiki/equip/armor.md#2367)、[伯爵斗篷](../wiki/equip/garment.md#2507)、[迪塔樂長靴](../wiki/equip/shoes.md#2418)、[共鳴戒指](../wiki/equip/acc.md#2679) |

祖母綠由 T3 以上地圖的小頭目與 MVP 掉落，其他寶石可以找珠寶商做。

## 打法

### 單人

- **安全時貼近頭目打。** 反射指彈要普攻打得到才會觸發，拳套的普攻距離約 102。這是依機制推論的，單人模擬是站在約 170 的距離通關，所以**有危險就拉開，不用硬貼**。
- **開場 30 秒不要衝進怪堆。** 這時氣彈少，清怪最慢。
- **先殺薩滿施法者。** 牠會不停對你施放技能。
- **紫色預警圈一定要離開。**

### 世界王

適用 [蟻后](../wiki/monsters.md#maya) 與 [皮里恩](../wiki/monsters.md#phreeoni)。

- **一開場就進場。** 積分按時間累積且有上限，晚進場的分數補不回來。
- **選卡要快。** 打蟻后時，選卡不會暫停戰鬥。
- **皮里恩的石化圓圈 4 秒後生效**，走出去就沒事。
- **皮里恩張口時不要站在紅色範圍裡**，咬下來的傷害很高。

## 實測數據

模擬直接執行 2.14.0 版的遊戲程式，走位用「一般玩家」設定，會有反應延遲。不同配置用同一批種子比較。

### 單人：烏龜島最高難度，各 20 場

| 配置 | 通關 |
|---|---:|
| **拳套＋疾風（本攻略）** | **20/20** |
| 本攻略＋哥布靈王、雪熊、紅寶石 | 20/20 |
| 拳套＋舊天賦 | 20/20 |
| 聖錘＋疾風 | 19/20 |
| 聖錘＋舊天賦 | 19/20 |
| 聖錘＋氣指 | 8/20 |
| 拳套＋氣指 | 4/20 |

「舊天賦」是含蓄氣的舊配點，聖錘用它時有 31 點沒有作用。20/20 和 19/20 只差一場，不能當成有高下。

### 世界王積分：各 10 場平均

| 配置 | 皮里恩 | 蟻后 |
|---|---:|---:|
| **拳套＋疾風（本攻略）** | 70,343 | 74,497 |
| 本攻略＋哥布靈王、雪熊、紅寶石 | 70,992 | 74,342 |
| 過渡卡＋聖錘＋舊天賦 | 71,431 | 74,063 |
| 聖錘＋舊天賦 | 70,768 | 72,956 |
| 拳套＋氣指 | 68,754 | 72,946 |

相差約 1,500 分以內大多分不出高下。連過渡卡的分數都和畢業卡差不多，所以**只打世界王的話，不用急著刷畢業卡**。

## 已知限制

- 沒有線上實測，通關率會因操作而不同。
- 「可以替換的卡」多半是用聖錘測的，搭配拳套時提升幅度可能不同。
- 表中的煙斗，模擬時用的是效果相近的 Gangster Mask，影響只有約 1% 減傷。
- 每件裝備假設有三條好詞條，寶石用中等品質，卡普拉強化全滿。
- 模擬站位：單人與皮里恩約 170，蟻后約 90。沒有比較拳套在不同距離的差別。
- 蟻后是自己一張地圖測的，沒有模擬多人共用地圖。
- 單人只測了烏龜島，其他地圖沒有測。

## 更新紀錄

- 2026-12-29：補上圖示，畢業卡加上要打的頭目。
- 2026-12-29：第一版。改用拳套與疾風天賦，並用 2.14.0 版重新模擬。
