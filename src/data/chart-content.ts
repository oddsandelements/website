// Words for the chart result page. Approved for the MVP (29 Dec 2026).
// The chart API gives the facts; this file only says them in plain, light English.
// Keep claims gentle: no health, money or outcome promises.
//
// Sources. STRENGTH, TESTS and YEAR_NOTE follow the bazi-paipan skill:
//   references/12-wangshuai.md §3 (得令 旺或相 / 得地 / 得势, two of three = strong),
//   references/13-yongshen.md (弱则扶、强则抑; the first favorable element is the 药),
//   references/14-suiyun.md (stem and branch tagged separately, 只标喜忌、不论吉凶; no tags without a birth hour;
//   《渊海子平》「大运看支，岁君看干」).
// DAY_MASTER and BRING_IN are interpretation, which the skill leaves out on purpose (SKILL.md: 性格、事业等解读不在本 skill),
// so they draw on 《滴天髓》 and 《素問》 instead; see the notes above each one.

export type Element = 'wood' | 'fire' | 'earth' | 'metal' | 'water';

export const ELEMENT_NAME: Record<Element, string> = {
  wood: 'Wood', fire: 'Fire', earth: 'Earth', metal: 'Metal', water: 'Water',
};

// One line per Day Master, shown under "You are ...". Keyed by the stem character.
// Each image and line follows that stem's verse in 《滴天髓·天干》 (approved 29 Dec 2026), e.g. 甲木參天，脫胎要火;
// 丁火柔中…旺而不烈，衰而不窮; 庚金帶煞…得水而清，得火而銳…輸于乙妹. Verse text: https://blog.udn.com/DejaVu/3068404
export const DAY_MASTER: Record<string, { image: string; line: string }> = {
  '甲': { image: 'a tall tree', line: 'Like a tall tree, you grow steadily upward and want to build things that last. Give yourself warmth, good ground and time.' },
  '乙': { image: 'a climbing vine', line: 'Like a vine, you look gentle but hold on harder than people expect. You find a way around obstacles, and you grow best beside people you trust.' },
  '丙': { image: 'the sun', line: 'Like the sun, you\u2019re bright, warm and hard to discourage, even on a cold day. You bring energy into a room, and you stand firm when it counts.' },
  '丁': { image: 'a lamp flame', line: 'Like a lamp, you give steady, gentle light. You can be strong without burning anyone, and even on low days you never quite go out.' },
  '戊': { image: 'a mountain', line: 'Like a mountain, you\u2019re solid, fair and steady. People lean on you, and a lot grows in your shelter.' },
  '己': { image: 'garden soil', line: 'Like garden soil, you\u2019re humble, practical and quietly capable. You help people and plans grow, and you thrive with a little help too.' },
  '庚': { image: 'raw steel', line: 'Like raw steel, you\u2019re bold, direct and tough. A challenge sharpens you, calm clears your head, and gentleness wins you over faster than force.' },
  '辛': { image: 'a polished jewel', line: 'Like a polished jewel, you\u2019re refined, clear-sighted and quietly helpful. You shine when you have room, not when you\u2019re buried under other people\u2019s demands.' },
  '壬': { image: 'a great river', line: 'Like a great river, you\u2019re big-hearted and always moving. You connect people and ideas, and you hate feeling stuck.' },
  '癸': { image: 'rain and mist', line: 'Like rain, you\u2019re quiet and gentle, yet you reach places others can\u2019t. Your effect builds slowly and shows up everywhere.' },
};

export const DAY_MASTER_SOURCE = 'Images from the Di Tian Sui, a classic Bazi text that gives each Day Master an image from nature.';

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

// Strength in plain words. {dm} = Day Master element, e.g. "Water". Skill: 12-wangshuai §3 and 13-yongshen §2.
export const STRENGTH = {
  strong: {
    title: 'Your chart runs strong',
    body: 'Your {dm} has plenty of backing. Bazi balances a strong Day Master with elements that draw on it: the ones it creates, the ones it controls, and the ones that keep it in check.',
  },
  weak: {
    title: 'Your chart runs light',
    body: 'Your {dm} could use more backing. Bazi balances a light Day Master with elements that support it: the one that creates it, and its own element.',
  },
  unknown: {
    title: 'Strong or light? It depends on your birth hour',
    body: 'Without a birth time we tried all twelve possible hours, and they don\u2019t agree. Add your time, even a rough one, to see your favorable elements.',
  },
};

// The three tests (得令, 得地, 得势). Two of three means strong.
export const TESTS = {
  season: { yes: 'Born when {dm} is in season', no: 'Born when {dm} is out of season' },
  roots: { yes: '{dm} is rooted in your branches', no: '{dm} has few roots in your branches' },
  support: { yes: 'At least two other stems back {dm} up', no: 'Fewer than two other stems back {dm} up' },
};

// This year's note. The skill tags the year's stem and branch separately and never adds them up into
// a good or bad year (14-suiyun S1), so the note says each one on its own.
// {year}, {name} (e.g. "Fire Horse"), {chars}, {stemEl}, {stemTag}, {animal}, {branchEl}, {branchTag}.
export const YEAR_NOTE = {
  known: '{year} is a {name} year ({chars}). For your chart, its stem, {stemEl}, is {stemTag}, and its branch, the {animal} ({branchEl}), is {branchTag}. Traditionally, a year\u2019s stem counts most.',
  unknown: '{year} is a {name} year ({chars}). Add your birth time to see how its elements sit with your chart.',
};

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
