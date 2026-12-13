// Words for the chart result page. DRAFT for the owner to edit (12 Dec 2026).
// The chart API gives the facts; this file only says them in plain, light English.
// Keep claims gentle: no health, money or outcome promises.
//
// Sources. STRENGTH, TESTS and YEAR_NOTE follow the bazi-paipan skill:
//   references/12-wangshuai.md §3 (得令 旺或相 / 得地 / 得势, two of three = strong),
//   references/13-yongshen.md (弱则扶、强则抑; the first favorable element is the 药),
//   references/14-suiyun.md (stem and branch tagged separately, 只标喜忌、不论吉凶; no tags without a birth hour;
//   《渊海子平》「大运看支，岁君看干」).
// DAY_MASTER and BRING_IN are interpretation, which the skill leaves out on purpose (SKILL.md: 性格、事业等解读不在本 skill).
// They are placeholders from the site plan (30 Nov) until the owner's own interpretation sources replace them.

export type Element = 'wood' | 'fire' | 'earth' | 'metal' | 'water';

export const ELEMENT_NAME: Record<Element, string> = {
  wood: 'Wood', fire: 'Fire', earth: 'Earth', metal: 'Metal', water: 'Water',
};

// One line per Day Master, shown under "You are ...". Keyed by the stem character.
export const DAY_MASTER: Record<string, { image: string; line: string }> = {
  '甲': { image: 'a tall tree', line: 'Upright and growing. You aim high and like to build things that last.' },
  '乙': { image: 'a climbing vine', line: 'Flexible and resourceful. Like a vine, you find a way around whatever is in the way.' },
  '丙': { image: 'the sun', line: 'Warm and generous. You light up a room and like to share what you have.' },
  '丁': { image: 'a candle flame', line: 'Thoughtful and quietly bright. You keep people company and help them see.' },
  '戊': { image: 'a mountain', line: 'Steady and dependable. People lean on you, and you don’t move easily.' },
  '己': { image: 'garden soil', line: 'Nurturing and practical. You help things and people grow.' },
  '庚': { image: 'raw metal, like an axe', line: 'Direct and resolute. You cut through to what matters.' },
  '辛': { image: 'a jewel', line: 'Refined and perceptive. You notice the details others miss.' },
  '壬': { image: 'a river', line: 'Curious and free-flowing. You think big and like to keep moving.' },
  '癸': { image: 'rain and mist', line: 'Intuitive and adaptable. Quiet, but persistent, like rain.' },
};

// "Bring in more ..." cards. From the site plan's starter table (30 Nov); check against the skill's references.
export const BRING_IN: Record<Element, { places: string[]; activities: string[]; colors: string[]; direction: string }> = {
  wood: {
    places: ['forests and parks', 'botanical gardens', 'bookstores'],
    activities: ['gardening', 'hiking among trees', 'yoga and stretching', 'starting a new project'],
    colors: ['green', 'teal'], direction: 'east',
  },
  fire: {
    places: ['sunny, warm places', 'festivals and concerts', 'lively markets'],
    activities: ['dancing', 'cardio', 'hosting friends', 'cooking with spice'],
    colors: ['red', 'orange', 'pink'], direction: 'south',
  },
  earth: {
    places: ['the countryside', 'farms', 'pottery studios', 'favorite spots close to home'],
    activities: ['pottery', 'baking', 'home routines', 'volunteering'],
    colors: ['yellow', 'beige', 'terracotta'], direction: 'the center, close to home',
  },
  metal: {
    places: ['museums and galleries', 'cities with striking architecture', 'temples with bells'],
    activities: ['decluttering', 'organizing', 'martial arts', 'playing an instrument'],
    colors: ['white', 'gold', 'silver', 'gray'], direction: 'west',
  },
  water: {
    places: ['the ocean', 'lakes and rivers', 'aquariums', 'spas'],
    activities: ['swimming', 'meditation', 'journaling', 'learning something new'],
    colors: ['black', 'navy', 'deep blue'], direction: 'north',
  },
};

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
