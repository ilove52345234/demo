---
title: 平衡調整
group: 冒險入門
order: 1
summary: 最新改動與詳細數據
cover: https://unknown-ai-game.github.io/ro-survivors-github-page/assets/stages/glast_heim.jpg
version: 2.14.0
---

<a id="skill-damage"></a>

## 2026-12-28｜二轉與進階二轉技能傷害、拳刃與暈眩

37 招二轉、29 招進階二轉技能的傷害提高了。以調整前的同一擊為基準，原有技能和升級卡加成照算，再乘上表中的倍率。遠征、PvP、決鬥、PK 場與公會戰共用這組倍率，各模式的減傷與傷害上限仍有效。一轉和治療量不變。

標有「單體／群體」的技能會在命中時，計算目標半徑 180 內的其他存活敵人。沒有其他敵人時用單體倍率，4 名以上用群體倍率。每多 1 名就往群體倍率移動 1/4，2 名時取兩者平均。螺旋擊刺只要有 1 名就用群體倍率。

[升級卡與技能傷害](damage.md#skill-upgrades) · [拳刃與爆擊率](news.md#katar) · [公會戰與 PK 場的暈眩](news.md#stun)

## 二轉技能 · 37

| 技能 | 職業 | 技能傷害倍率 |
| --- | --- | --- |
| <a id="factor-brandish_spear"></a>[騎乘攻擊](skills/knight.md#knight-brandish_spear) | 騎士 | **×3.6456** |
| <a id="factor-charge_attack"></a>[衝鋒攻擊](skills/knight.md#knight-charge_attack) | 騎士 | **×1.9924** |
| <a id="factor-pierce"></a>[連刺攻擊](skills/knight.md#knight-pierce) | 騎士 | **單體 ×2.6793 · 群體 ×1.891** |
| <a id="factor-bowling_bash"></a>[怪物互擊](skills/knight.md#knight-bowling_bash) | 騎士 | **單體 ×2.4967 · 群體 ×2.036** 前兩擊使用表中倍率。後方碰撞在原本 60% 的傷害上再乘 1.75，依被撞目標周圍的敵人數計算。 |
| <a id="factor-shield_charge"></a>[盾擊](skills/crusader.md#crusader-shield_charge) | 十字軍 | **×1.8733** |
| <a id="factor-holy_cross"></a>[聖十字攻擊](skills/crusader.md#crusader-holy_cross) | 十字軍 | **單體 ×3.1393 · 群體 ×2.1767** |
| <a id="factor-grand_cross"></a>[聖錘 十字星](skills/crusader.md#crusader-grand_cross) | 十字軍 | **×3.3921** |
| <a id="factor-shield_boomerang"></a>[迴旋盾擊](skills/crusader.md#crusader-shield_boomerang) | 十字軍 | **×1.1874** |
| <a id="factor-meteor_storm"></a>[隕石術](skills/wizard.md#wizard-meteor_storm) | 巫師 | **×2.2851** |
| <a id="factor-fire_pillar"></a>[火柱攻擊](skills/wizard.md#wizard-fire_pillar) | 巫師 | **×1.6368** |
| <a id="factor-storm_gust"></a>[暴風雪](skills/wizard.md#wizard-storm_gust) | 巫師 | **×2.0323** |
| <a id="factor-jupitel_thunder"></a>[雷鳴術](skills/wizard.md#wizard-jupitel_thunder) | 巫師 | **單體 ×2.255 · 群體 ×1.2635** |
| <a id="factor-volcano"></a>[火元素領域](skills/sage.md#sage-volcano) | 賢者 | **×1.9544** |
| <a id="factor-earth_spike"></a>[地震術](skills/sage.md#sage-earth_spike) | 賢者 | **單體 ×1.8813 · 群體 ×1.2732** |
| <a id="factor-heavens_drive"></a>[崩裂術](skills/sage.md#sage-heavens_drive) | 賢者 | **單體 ×3.4271 · 群體 ×3.6589** |
| <a id="factor-blitz_beat"></a>[閃電衝擊](skills/hunter.md#hunter-blitz_beat) | 獵人 | **單體 ×1.5932 · 群體 ×1.4085** |
| <a id="factor-claymore_trap"></a>[爆散陷阱](skills/hunter.md#hunter-claymore_trap) | 獵人 | **×1.9885** |
| <a id="factor-beast_strafing"></a>[動物猛擊](skills/hunter.md#hunter-beast_strafing) | 獵人 | **單體 ×2.3817 · 群體 ×1.8143** |
| <a id="factor-arrow_vulcan"></a>[奧義箭亂舞](skills/bard.md#bard-arrow_vulcan) | 吟遊詩人／舞孃 | **單體 ×4.088 · 群體 ×2.2124** |
| <a id="factor-dissonance"></a>[不諧和音](skills/bard.md#bard-dissonance) | 吟遊詩人／舞孃 | **單體 ×3.7171 · 群體 ×5.1573** |
| <a id="factor-magnus_exorcismus"></a>[十字驅魔攻擊](skills/priest.md#priest-magnus_exorcismus) | 祭司 | **單體 ×11.983 · 群體 ×8.582** |
| <a id="factor-finger_offensive"></a>[彈指神通](skills/monk.md#monk-finger_offensive) | 武僧 | **單體 ×2.2808 · 群體 ×1.7469** |
| <a id="factor-chain_combo"></a>[連環全身掌](skills/monk.md#monk-chain_combo) | 武僧 | **單體 ×4.3731 · 群體 ×2.4015** |
| <a id="factor-combo_finish"></a>[猛龍誇強](skills/monk.md#monk-combo_finish) | 武僧 | **單體 ×3.5129 · 群體 ×9.3635** |
| <a id="factor-sonic_blow"></a>[音速投擲](skills/assassin.md#assassin-sonic_blow) | 刺客 | **單體 ×3.4528 · 群體 ×2.2785** |
| <a id="factor-grimtooth"></a>[無影之牙](skills/assassin.md#assassin-grimtooth) | 刺客 | **單體 ×1.9049 · 群體 ×2.0107** |
| <a id="factor-venom_dust"></a>[病毒散撥](skills/assassin.md#assassin-venom_dust) | 刺客 | **單體 ×1.6695 · 群體 ×2.4061** 施毒時套用一次。後續毒傷與擴散不會重複乘算。 |
| <a id="factor-back_stab"></a>[背刺](skills/rogue.md#rogue-back_stab) | 流氓 | **×1.746** |
| <a id="factor-graffiti"></a>[塗鴉](skills/rogue.md#rogue-graffiti) | 流氓 | **單體 ×2.4116 · 群體 ×3.756** |
| <a id="factor-axe_tornado"></a>[旋風斧](skills/blacksmith.md#blacksmith-axe_tornado) | 鐵匠 | **×2.097** |
| <a id="factor-axe_boomerang"></a>[回力斧](skills/blacksmith.md#blacksmith-axe_boomerang) | 鐵匠 | **單體 ×1.9935 · 群體 ×1.1588** |
| <a id="factor-rush_quake"></a>[衝擊震地](skills/blacksmith.md#blacksmith-rush_quake) | 鐵匠 | **×1.9352** |
| <a id="factor-ore_discovery"></a>[尋找礦石](skills/blacksmith.md#blacksmith-ore_discovery) | 鐵匠 | **×2.1928** |
| <a id="factor-acid_terror"></a>[強酸攻擊](skills/alchemist.md#alchemist-acid_terror) | 鍊金術師 | **單體 ×1.8844 · 群體 ×1.8188** |
| <a id="factor-demonstration"></a>[火煙瓶投擲](skills/alchemist.md#alchemist-demonstration) | 鍊金術師 | **×1.6773** |
| <a id="factor-call_homunculus"></a>[生命體召喚](skills/alchemist.md#alchemist-call_homunculus) | 鍊金術師 | **×1.6723** |
| <a id="factor-summon_flora"></a>[生物調撥](skills/alchemist.md#alchemist-summon_flora) | 鍊金術師 | **×1.6999** |

## 進階二轉技能 · 29

| 技能 | 職業 | 技能傷害倍率 |
| --- | --- | --- |
| <a id="factor-advanced_spiral"></a>[螺旋擊刺](skills/knight.md#knight-advanced_spiral) | 騎士領主 | **單體 ×2.14511 · 群體 ×1.9501** 每一刺分開判定。只要附近有 1 名其他敵人，就改用群體倍率。單體比群體多 10%。 |
| <a id="factor-advanced_pressure"></a>[神之威壓](skills/crusader.md#crusader-advanced_pressure) | 聖殿十字軍 | **×2.3158** |
| <a id="factor-advanced_shield_chain"></a>[連續盾擊](skills/crusader.md#crusader-advanced_shield_chain) | 聖殿十字軍 | **×1.9631** |
| <a id="factor-advanced_gravity"></a>[重力原野](skills/wizard.md#wizard-advanced_gravity) | 超魔導師 | **×1.9218** |
| <a id="factor-advanced_napalm_vulcan"></a>[念力連擊](skills/wizard.md#wizard-advanced_napalm_vulcan) | 超魔導師 | **單體 ×6.0846 · 群體 ×2.995** |
| <a id="factor-advanced_fog"></a>[薄霧牆](skills/sage.md#sage-advanced_fog) | 智者 | **×1.5978** |
| <a id="factor-advanced_spider_web"></a>[易燃之網](skills/sage.md#sage-advanced_spider_web) | 智者 | **×1.5214** |
| <a id="factor-advanced_soul_burn"></a>[精神耗弱術](skills/sage.md#sage-advanced_soul_burn) | 智者 | **單體 ×6.3316 · 群體 ×2.0077** |
| <a id="factor-advanced_falcon_assault"></a>[獵鷹突擊](skills/hunter.md#hunter-advanced_falcon_assault) | 神射手 | **×1.943** |
| <a id="factor-advanced_ankle_snare"></a>[定位陷阱](skills/hunter.md#hunter-advanced_ankle_snare) | 神射手 | **×1.4741** |
| <a id="factor-advanced_freezing_trap"></a>[霜凍陷阱](skills/hunter.md#hunter-advanced_freezing_trap) | 神射手 | **×1.5565** |
| <a id="factor-advanced_sharpshot"></a>[銳利射擊](skills/hunter.md#hunter-advanced_sharpshot) | 神射手 | **主目標 ×1.505 · 貫穿 ×5.6474** 瞄準的目標用主目標倍率，箭穿過的其他敵人用貫穿倍率，與周圍敵人數無關。 |
| <a id="factor-advanced_frost_joke"></a>[冷笑話](skills/bard.md#bard-advanced_frost_joke) | 搞笑藝人 | **×1.6012** |
| <a id="factor-advanced_marionette"></a>[傀儡師的把戲](skills/bard.md#bard-advanced_marionette) | 搞笑藝人／冷豔舞姬 | **×1.2532** |
| <a id="factor-advanced_moonlit"></a>[落花伴著月光下的水車小屋](skills/bard.md#bard-advanced_moonlit) | 搞笑藝人／冷豔舞姬 | **×1.4291** |
| <a id="factor-advanced_tarot"></a>[命運的塔羅牌](skills/bard.md#bard-advanced_tarot) | 搞笑藝人／冷豔舞姬 | **單體 ×3.2311 · 群體 ×1.9702** |
| <a id="factor-advanced_basilica"></a>[神聖殿堂](skills/priest.md#priest-advanced_basilica) | 神官 | **單體 ×6.9249 · 群體 ×4.9884** |
| <a id="factor-advanced_investigate"></a>[浸透勁](skills/monk.md#monk-advanced_investigate) | 武術宗師 | **×1.7401** |
| <a id="factor-advanced_glacier_fist"></a>[伏虎拳](skills/monk.md#monk-advanced_glacier_fist) | 武術宗師 | **單體 ×1.6748 · 群體 ×1.4616** |
| <a id="factor-advanced_chain_crush"></a>[氣絕崩擊](skills/monk.md#monk-advanced_chain_crush) | 武術宗師 | **單體 ×5.9208 · 群體 ×4.5239** 前五擊維持原傷害。只有第六擊在原本 1.8 倍的基礎上再乘表中倍率。 |
| <a id="factor-advanced_palm_strike"></a>[猛虎硬爬山](skills/monk.md#monk-advanced_palm_strike) | 武術宗師 | **單體 ×1.6561 · 群體 ×3.5812** |
| <a id="factor-advanced_create_poison"></a>[毒液製作](skills/assassin.md#assassin-advanced_create_poison) | 十字刺客 | **×1.9159** |
| <a id="factor-advanced_meteor_assault"></a>[黑暗瞬間](skills/assassin.md#assassin-advanced_meteor_assault) | 十字刺客 | **單體 ×4.1791 · 群體 ×2.3021** |
| <a id="factor-advanced_close_confine"></a>[緊密的約束](skills/rogue.md#rogue-advanced_close_confine) | 神行太保 | **×1.519** |
| <a id="factor-advanced_strip_armor"></a>[卸除鎧甲](skills/rogue.md#rogue-advanced_strip_armor) | 神行太保 | **單體 ×5.5743 · 群體 ×3.217** |
| <a id="factor-advanced_cart_termination"></a>[手推車終結技](skills/blacksmith.md#blacksmith-advanced_cart_termination) | 神工匠 | **單體 ×2.7928 · 群體 ×1.887** |
| <a id="factor-advanced_shatter"></a>[野蠻凶砍](skills/blacksmith.md#blacksmith-advanced_shatter) | 神工匠 | **×1.3314** |
| <a id="factor-advanced_hammer_fall"></a>[大地之擊](skills/blacksmith.md#blacksmith-advanced_hammer_fall) | 神工匠 | **×1.4545** |
| <a id="factor-advanced_cultivation"></a>[植物栽培](skills/alchemist.md#alchemist-advanced_cultivation) | 創造者 | **單體 ×5.7437 · 群體 ×2.46** |

## 增傷技能

[致命塗毒](skills/assassin.md#assassin-advanced_deadly_poison)（6 秒）與 [凶砍最大值](skills/blacksmith.md#blacksmith-advanced_overthrust_max)（7 秒）的傷害加成從 +30% 提高至 +40%。

<a id="katar"></a>

## 拳刃與爆擊率

刺客和十字刺客裝備拳刃時，總爆擊率翻倍，上限 100%。角色面板已計入翻倍。戰鬥中的臨時加成也會翻倍，例如 +8 個百分點變成 +16 個百分點。爆擊傷害倍率不變。

<a id="stun"></a>

## 公會戰與 PK 場的暈眩

每 1 點總 VIT 縮短 1% 暈眩時間，100 點免疫，觸發機率不變。公會戰基礎 VIT 為 30，伏虎拳的 1.4 秒會縮短至 0.98 秒。暈眩時不能移動、普攻或施放技能。再次暈眩取較晚的結束時間。

## 2026-12-27｜敵人數量與公會戰

一般遠征的敵人數量上限，單人由 350% 提高至 500%，組隊由 300% 提高至 350%。只調這一項時，350% 的戰利品倍率為 ×1.30，之後每增加 50 個百分點加 0.05，500% 時為 ×1.45。

公會戰加入二轉與進階二轉的升級卡加成和進階技能個別增傷。華麗金屬被擊破時，全員復活等待次數與倒數歸零。

## 2026-12-26｜皮里恩寵物

[皮里恩](pets.md#phreeoni) 中立時爆擊率 +2%、LUK +2。忠誠時爆擊率由 +2% 提高至 +4%，並新增 LUK +4。已孵化的寵物也適用。

## 2026-12-25｜強酸火煙瓶投擲與長矛

[強酸火煙瓶投擲](skills/alchemist.md#alchemist-advanced_acid_bomb) 優先瞄準射程內的頭目，其次是菁英怪。爆炸與三次酸池全中時，對頭目傷害約提高 68%，對其他敵人提高 20%。

[投擲長矛攻擊](skills/knight.md#knight-spear_boomerang) · [連刺攻擊](skills/knight.md#knight-pierce) · 須裝備單手矛或雙手矛。

## 2026-12-24｜跆拳少年、拳聖與悟靈士

| 技能 | 原倍率 | 新倍率 |
| --- | --- | --- |
| [迴旋踢](skills/taekwon.md#taekwon-tornado_kick) [砸踢](skills/taekwon.md#taekwon-heel_drop) [轉身踢](skills/taekwon.md#taekwon-roundhouse) [還擊踢](skills/taekwon.md#taekwon-counter_kick) | ×2.5 | ×6 |
| [太陽的溫暖](skills/star_gladiator.md#star_gladiator-warmth_sun) [新月踢](skills/star_gladiator.md#star_gladiator-new_moon_kick) | ×1 | ×8 |
| [太陽爆發](skills/star_gladiator.md#star_gladiator-solar_burst) [滿月踢](skills/star_gladiator.md#star_gladiator-full_moon_kick) [流星墜落](skills/star_gladiator.md#star_gladiator-falling_star) | ×1 | ×6 |
| [艾斯麻](skills/soul_linker.md#soul_linker-esma) [艾斯敦](skills/soul_linker.md#soul_linker-estun) | ×1 | ×6 |
| [艾斯提](skills/soul_linker.md#soul_linker-estin) | ×3 | ×6 |

## 2026-12-23｜進階二轉技能傷害提高

<a id="advanced-damage"></a>

### 2026-12-23｜歷史數據

當時提高了 31 招進階二轉攻擊技能的基礎傷害，調整為原本的 1.5～3 倍。下表保留當天的數據，未計入後續調整。

[升級卡與技能傷害](damage.md#skill-upgrades) · [技能圖鑑](skills/index.md)

### 2026-12-23｜提高傷害的技能

數字是每一擊的基礎傷害，還沒計入技能等級、角色攻擊力與各種加成。

| 職業 | 技能 | 調整前 | 調整後 | 倍率 |
| --- | --- | --- | --- | --- |
| 騎士領主 | [螺旋擊刺](skills/knight.md#knight-advanced_spiral) | 18 | **45.9** | ×2.55 |
| 聖殿十字軍 | [連續盾擊](skills/crusader.md#crusader-advanced_shield_chain) | 16 | **45.6** | ×2.85 |
| 聖殿十字軍 | [神之威壓](skills/crusader.md#crusader-advanced_pressure) | 83 | **124.5** | ×1.50 |
| 智者 | [精神耗弱術](skills/sage.md#sage-advanced_soul_burn) | 72 | **108** | ×1.50 |
| 智者 | [精神撼動](skills/sage.md#sage-advanced_mind_breaker) | 53 | **95.4** | ×1.80 |
| 智者 | [易燃之網](skills/sage.md#sage-advanced_spider_web) | 30 | **81** | ×2.70 |
| 智者 | [薄霧牆](skills/sage.md#sage-advanced_fog) | 15 | **31.5** | ×2.10 |
| 神射手 | [獵鷹突擊](skills/hunter.md#hunter-advanced_falcon_assault) | 20 | **51** | ×2.55 |
| 神射手 | [銳利射擊](skills/hunter.md#hunter-advanced_sharpshot) | 74 | **210.9** | ×2.85 |
| 神射手 | [定位陷阱](skills/hunter.md#hunter-advanced_ankle_snare) | 28 | **84** | ×3.00 |
| 神射手 | [霜凍陷阱](skills/hunter.md#hunter-advanced_freezing_trap) | 31 | **74.4** | ×2.40 |
| 搞笑藝人／冷豔舞姬 | [傀儡師的把戲](skills/bard.md#bard-advanced_marionette) | 38 | **57** | ×1.50 |
| 搞笑藝人／冷豔舞姬 | [落花伴著月光下的水車小屋](skills/bard.md#bard-advanced_moonlit) | 24 | **36** | ×1.50 |
| 搞笑藝人／冷豔舞姬 | [命運的塔羅牌](skills/bard.md#bard-advanced_tarot) | 59 | **115.1** | ×1.95 |
| 搞笑藝人 | [冷笑話](skills/bard.md#bard-advanced_frost_joke) | 42 | **126** | ×3.00 |
| 冷豔舞姬 | [驚聲尖叫](skills/dancer.md#dancer-advanced_scream) | 42 | **126** | ×3.00 |
| 神官 | [神聖殿堂](skills/priest.md#priest-advanced_basilica) | 24 | **46.8** | ×1.95 |
| 神官 | [天使之怒](skills/priest.md#priest-advanced_lex_aeterna) | 24 | **72** | ×3.00 |
| 武術宗師 | [浸透勁](skills/monk.md#monk-advanced_investigate) | 88 | **250.8** | ×2.85 |
| 武術宗師 | [氣絕崩擊](skills/monk.md#monk-advanced_chain_crush) | 17 | **39.5** | ×2.32 |
| 武術宗師 | [伏虎拳](skills/monk.md#monk-advanced_glacier_fist) | 73 | **109.5** | ×1.50 |
| 武術宗師 | [猛虎硬爬山](skills/monk.md#monk-advanced_palm_strike) | 80 | **120** | ×1.50 |
| 十字刺客 | [毒液製作](skills/assassin.md#assassin-advanced_create_poison) | 21 | **31.5** | ×1.50 |
| 十字刺客 | [黑暗瞬間](skills/assassin.md#assassin-advanced_meteor_assault) | 73 | **109.5** | ×1.50 |
| 神行太保 | [緊密的約束](skills/rogue.md#rogue-advanced_close_confine) | 31 | **83.7** | ×2.70 |
| 神行太保 | [所有卸除](skills/rogue.md#rogue-advanced_full_strip) | 47 | **91.7** | ×1.95 |
| 神行太保 | [卸除鎧甲](skills/rogue.md#rogue-advanced_strip_armor) | 49 | **88.2** | ×1.80 |
| 神工匠 | [手推車終結技](skills/blacksmith.md#blacksmith-advanced_cart_termination) | 68 | **102** | ×1.50 |
| 神工匠 | [野蠻凶砍](skills/blacksmith.md#blacksmith-advanced_shatter) | 76 | **114** | ×1.50 |
| 神工匠 | [大地之擊](skills/blacksmith.md#blacksmith-advanced_hammer_fall) | 48 | **108** | ×2.25 |
| 創造者 | [植物栽培](skills/alchemist.md#alchemist-advanced_cultivation) | 18 | **27** | ×1.50 |

### 2026-12-23｜維持不變的技能

超魔導師的群體傷害原本就很高。其他幾招會隨混合攻擊力、最大 HP 或被複製的技能變強，因此這次不調整。

[咖般塔音](skills/wizard.md#wizard-advanced_ganbantein) · [重力原野](skills/wizard.md#wizard-advanced_gravity) · [念力連擊](skills/wizard.md#wizard-advanced_napalm_vulcan) · [魔擊術](skills/wizard.md#wizard-advanced_magic_crasher) · [吸魂術](skills/wizard.md#wizard-advanced_soul_drain) · [心靈震波](skills/assassin.md#assassin-advanced_soul_rend) · [強酸火煙瓶投擲](skills/alchemist.md#alchemist-advanced_acid_bomb) · [氣泡蟲召喚](skills/alchemist.md#alchemist-advanced_sphere_mine) · [捨命攻擊](skills/crusader.md#crusader-advanced_martyr) · [自由保護](skills/rogue.md#rogue-advanced_preserve)

### 2026-12-23｜進階與二轉的強度比較

同職業「最強的進階技能 ÷ 最強的二轉技能」，大於 1 表示進階較強。測試條件為技能滿級、各選 10 張升級卡，不計裝備、天賦與其他升級效果。

| 職業 | 單體 | 群體（40 隻） |
| --- | --- | --- |
| 騎士 | 1.0 → **2.5** | — |
| 十字軍 | 0.8 → **1.6** | 1.4 → **1.6** |
| 巫師 | 0.2 | 0.2 |
| 賢者 | 0.3 → **0.4** | 0.9 → **1.5** |
| 獵人 | 0.8 → **1.9** | 0.4 → **1.2** |
| 吟遊詩人 | 0.6 → **1.2** | 1.3 → **2.3** |
| 祭司 | 0.6 → **1.2** | 0.6 → **1.2** |
| 武僧 | 0.7 → **1.6** | 1.6 → **2.3** |
| 刺客 | 0.6 → **0.7** | 1.7 → **2.3** |
| 流氓 | 1.4 | 0.8 → **1.6** |
| 鐵匠 | 1.3 → **1.7** | 1.0 → **1.7** |
| 鍊金術師 | 1.5 → **1.6** | 1.7 → **2.4** |

群體數值會因站位有一到兩成誤差。流氓的單體數值是「自由保護」複製施毒的結果。
