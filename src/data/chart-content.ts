// Words for the chart result page. Approved for the MVP (29 Dec 2026).
// The chart API gives the facts; this file only says them in plain, light English.
// Keep claims gentle: no health, money or outcome promises.
//
// Sources. STRENGTH, CYCLE_LABEL and YEAR_NOTE follow the bazi-paipan skill:
//   references/12-wangshuai.md §3 (得令 旺或相 / 得地 / 得势, two of three = strong),
//   references/13-yongshen.md (弱则扶、强则抑; the first favorable element is the 药),
//   references/14-suiyun.md (stem and branch tagged separately, 只标喜忌、不论吉凶; no tags without a birth hour;
//   《渊海子平》「大运看支，岁君看干」).
// BRING_IN is interpretation, which the skill leaves out on purpose (SKILL.md: 性格、事业等解读不在本 skill),
// so it draws on 《素問》 instead; see its note. The headline readings are in readings.ts.

export type Element = 'wood' | 'fire' | 'earth' | 'metal' | 'water';

export const ELEMENT_NAME: Record<Element, string> = {
  wood: 'Wood', fire: 'Fire', earth: 'Earth', metal: 'Metal', water: 'Water',
};

// "Bring in more ..." cards (approved 29 Dec 2026).
// Classical: season = the skill's references/season-table.md (辰未戌丑 counted as earth months);
//   first color and direction = 《素問·金匱真言論》 東方青色、南方赤色、中央黃色、西方白色、北方黑色.
// Modern suggestions, not sourced: the extra shades, places and activities.
export const BRING_IN: Record<Element, { season: string; places: string[]; activities: string[]; colors: string[]; direction: string }> = {
  wood: {
    season: 'spring',
    places: ['forests and parks', 'botanical gardens', 'bookstores'],
    activities: ['gardening', 'walks among trees', 'stretching', 'starting a new project'],
    colors: ['green', 'teal', 'sage'], direction: 'east',
  },
  fire: {
    season: 'summer',
    places: ['sunny places', 'festivals and concerts', 'lively markets'],
    activities: ['dancing', 'cardio', 'hosting friends', 'cooking with spice'],
    colors: ['red', 'orange', 'pink'], direction: 'south',
  },
  earth: {
    season: 'the last month of each season',
    places: ['the countryside', 'farms', 'pottery studios', 'favorite spots close to home'],
    activities: ['pottery', 'baking', 'home routines', 'volunteering'],
    colors: ['yellow', 'beige', 'terracotta'], direction: 'the center, close to home',
  },
  metal: {
    season: 'autumn',
    places: ['museums and galleries', 'striking architecture', 'temples with bells'],
    activities: ['decluttering', 'organizing', 'martial arts', 'playing an instrument'],
    colors: ['white', 'gold', 'silver', 'gray'], direction: 'west',
  },
  water: {
    season: 'winter',
    places: ['the ocean', 'lakes and rivers', 'aquariums', 'spas'],
    activities: ['swimming', 'meditation', 'journaling', 'learning something new'],
    colors: ['black', 'navy', 'deep blue'], direction: 'north',
  },
};

export const BRING_IN_NOTE = 'These are traditional associations, offered for fun and reflection. They aren\u2019t promises.';

// Well-supported or under-supported (身強 / 身弱, house names from the translation glossary), by the rule
// 得令 / 得地 / 得势, two of three = well-supported (12-wangshuai §3). The page shows only the answer.
export const STRENGTH = {
  strong: { title: 'Your Day Master is well-supported', body: '' },
  weak: { title: 'Your Day Master is under-supported', body: '' },
  unknown: {
    title: 'Well-supported or under-supported? It depends on your birth hour',
    body: 'Without a birth time we tried all twelve possible hours, and they don\u2019t agree. Add your time, even a rough one, to see your favorable elements.',
  },
};

// Plain-word helpers for the pillars, bars, details and cycles.
export const PILLARS_KEY = 'Each pillar has a stem on top and a branch below it. The small characters under a branch are its hidden stems.';
export const BARS_NOTE = 'This counts the four stems and the hidden stems inside each branch. A short bar isn\u2019t always what you need.';
export const DETAILS_NOTE = 'Each archetype (十神, also called the Ten Gods) shows how a character relates to your Day Master. Some have older names you may see elsewhere: Challenger is Seven Killings, Innovator is Hurting Officer, Artist is Eating God, Companion is Friend and Competitor is Rob Wealth.';
// 10-Year Cycles: one plain label per cycle. The skill tags stem and branch separately (14-suiyun S1), so "mixed" = they differ.
export const CYCLE_LABEL = { favorable: 'Favorable', mixed: 'Mixed', unfavorable: 'Unfavorable' };
export const CYCLE_NOTE = 'Favorable means both elements of that cycle help your chart, mixed means one of them does, and unfavorable means neither does.';

// The Ten Archetypes (十神): glossary names from Mel's zh-en-culturalize skill, keyed by API code.
export const ARCHETYPE: Record<string, { name: string; zh: string }> = {
  day_master: { name: 'Day Master', zh: '日主' },
  friend: { name: 'Companion', zh: '比肩' }, rob_wealth: { name: 'Competitor', zh: '劫財' },
  eating_god: { name: 'Artist', zh: '食神' }, hurting_officer: { name: 'Innovator', zh: '傷官' },
  indirect_wealth: { name: 'Indirect Wealth', zh: '偏財' }, direct_wealth: { name: 'Direct Wealth', zh: '正財' },
  seven_killings: { name: 'Challenger', zh: '七殺' }, direct_officer: { name: 'Direct Officer', zh: '正官' },
  indirect_resource: { name: 'Indirect Resource', zh: '偏印' }, direct_resource: { name: 'Direct Resource', zh: '正印' },
};
// Branch polarity by position (陽支 子寅辰午申戌, 陰支 丑卯巳未酉亥), the common chart convention.
export const YANG_BRANCHES = '子寅辰午申戌';

// This year's note. The skill tags the year's stem and branch separately and never adds them up into
// a good or bad year (14-suiyun S1), so the note says each one on its own.
// {year}, {name} (e.g. "Fire Horse"), {chars}, {stemEl}, {stemTag}, {animal}, {branchEl}, {branchTag}.
export const YEAR_NOTE = {
  same: '{year} is a {name} year ({chars}). For your chart, its stem, {stemEl}, and its branch, the {animal} ({branchEl}), are both {stemTag}.',
  split: '{year} is a {name} year ({chars}). For your chart, its stem, {stemEl}, is {stemTag}, and its branch, the {animal} ({branchEl}), is {branchTag}. Traditionally, a year\u2019s stem counts most.',
  unknown: '{year} is a {name} year ({chars}). Add your birth time to see how its elements sit with your chart.',
};
export const YEAR_MEANING = 'Favorable means the year brings an element that helps balance your chart. Unfavorable means it brings one that doesn\u2019t. Neither one says you will have a good or bad year.';
export const YEAR_NOT_YET = 'The Bazi year changes in early February, so until then you are still in {year}.';

export const TAG_WORD: Record<string, string> = { favorable: 'favorable', unfavorable: 'unfavorable', neutral: 'neutral' };

export const ANIMAL: Record<string, string> = {
  rat: 'Rat', ox: 'Ox', tiger: 'Tiger', rabbit: 'Rabbit', dragon: 'Dragon', snake: 'Snake',
  horse: 'Horse', goat: 'Goat', monkey: 'Monkey', rooster: 'Rooster', dog: 'Dog', pig: 'Pig',
};

export const SOLAR_TERM: Record<string, string> = {
  '立春': 'Start of Spring', '惊蛰': 'Awakening of Insects', '清明': 'Pure Brightness', '立夏': 'Start of Summer',
  '芒种': 'Grain in Ear', '小暑': 'Minor Heat', '立秋': 'Start of Autumn', '白露': 'White Dew',
  '寒露': 'Cold Dew', '立冬': 'Start of Winter', '大雪': 'Major Snow', '小寒': 'Minor Cold',
};
