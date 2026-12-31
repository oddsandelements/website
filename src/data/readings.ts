// The headline reading: chart pattern (格局) first, then the Day Pillar (日柱).
// DRAFT for Mel's review, 30 Dec 2026. Voice A, "Frank friend": answer first, real life (money, work, friends, love),
// one hard side per reading, no promises.
// Basis: the archetype (十神) of the main hidden stem the Day Master sits on (自坐), then the other hidden stems, read with the
// themes in the glossary of Mel's zh-en-culturalize skill. They are interpretation, not quotes from a classical text.

// Pattern names by API code. Prosperity and Intensity are proposed names; the others follow the glossary.
export const PATTERN: Record<string, { name: string; zh: string; line: string }> = {
  direct_wealth: { name: 'Direct Wealth', zh: '正財格', line: 'You like money you can count on: steady work, a clear budget, a fair price. You’ll put in the hours, and you notice when someone else doesn’t.' },
  indirect_wealth: { name: 'Indirect Wealth', zh: '偏財格', line: 'Business and making money are rarely far from your mind. You see the opportunity first and the risk second.' },
  direct_officer: { name: 'Direct Officer', zh: '正官格', line: 'You care about doing things properly, and people hand you responsibility because of it. Your reputation matters to you more than you admit.' },
  seven_killings: { name: 'Challenger', zh: '七殺格', line: 'Pressure is where you do your best work. You take on what others avoid, and you find it hard to switch off afterward.' },
  direct_resource: { name: 'Direct Resource', zh: '正印格', line: 'You want to understand things properly before you act. Learning comes easily, and so does waiting too long.' },
  indirect_resource: { name: 'Indirect Resource', zh: '偏印格', line: 'You see what other people miss, and you go deep into subjects most people skip. You also spend a lot of time in your own head.' },
  eating_god: { name: 'Artist', zh: '食神格', line: 'You want to enjoy your life and make something good while you’re at it. You have taste, and you don’t like being rushed.' },
  hurting_officer: { name: 'Innovator', zh: '傷官格', line: 'You have your own way of doing things and the talent to back it up. Rules you don’t respect are the ones you break.' },
  jianlu: { name: 'Prosperity', zh: '建祿格', line: 'You build things yourself, and you trust what you earned more than what you were given. Asking for help is the hard part.' },
  yangren: { name: 'Intensity', zh: '陽刃格', line: 'You have a lot of drive, and you play to win. Without a real goal, that energy turns into arguments or spending.' },
};

export const DAY_PILLAR: Record<string, string> = {
  // 甲 Yang Wood
  '甲子': 'You learn fast, and you like to know the reasons before you commit. Friends come to you for advice, and older people often look out for you. At work you’re trusted, but you wait for the perfect moment and sometimes miss the good one.',
  '甲寅': 'You’re independent, honest and very hard to push around. You’d rather run your own thing than report to someone you don’t respect. You’re loyal to friends and generous with them, but you don’t like sharing control, at work or in love.',
  '甲辰': 'You have a practical eye for money, and you can turn an idea into something real. You get along with all kinds of people and often end up managing the shared plan. Your weak spot is too many projects at once, with none of them finished.',
  '甲午': 'You’re quick, expressive and not shy about your opinions. You work hard when you can see the result, and your talent is often what pays you. You say the sharp thing before you think, and that costs you with bosses and partners.',
  '甲申': 'You move fast when everyone else freezes. New cities, new jobs and big changes keep turning up in your story, and you handle them. You’re hard on yourself and slow to relax, so the people who love you may not know when you’re struggling.',
  '甲戌': 'You’re good with real things: money, property, projects, people. You follow rules once you’ve decided they make sense, and not before. You worry about security, and you usually keep that to yourself until it comes out as a bad mood.',
  // 乙 Yin Wood
  '乙丑': 'You’re careful with money, and you build slowly toward things that last. You handle more than people notice, because you don’t complain. That’s also the problem: you expect the worst, say nothing, and end up carrying it alone.',
  '乙卯': 'You look soft, and you know exactly what you want. You have good taste, you make friends easily, and you work best when nobody hovers. Once you’ve decided, you don’t move, and you compare yourself with your friends more than you’d admit.',
  '乙巳': 'You’re quick, charming and good at reading what people want. You do well in work that needs ideas, talking and a good finish. You get bored fast, and when you’re bored you say too much, especially to people in charge.',
  '乙未': 'You like good food, nice things and a comfortable life, and you know how to get them without overspending. People relax around you and tell you their problems. You avoid hard talks, in love and at work, until they get harder.',
  '乙酉': 'You’re sharp, polished and tougher than you look. You hold yourself to a high standard and do your best work when a lot is riding on it. You also hear criticism that nobody said, and you can stay too long with people who are hard to please.',
  '乙亥': 'You’re kind, curious and quick to pick things up. People like looking after you, and you look after them back. You drift when nobody sets a direction, and other people’s moods become your moods.',
  // 丙 Yang Fire
  '丙寅': 'You’re warm, hopeful and always starting something. People remember your energy, and you learn best by jumping in. Finishing is another matter: once it stops being new, you want the next thing.',
  '丙辰': 'You’re generous, easygoing and good at explaining things so people enjoy them. You can be creative and responsible at the same time, so work tends to land on your desk. You say yes too easily, and comfort slows you down.',
  '丙午': 'People notice when you walk in. You’re direct, brave and competitive, and you decide fast. Your temper and your spending run just as hot, so money and friendships can take a hit from one bad evening.',
  '丙申': 'You spot a chance before other people see it, and you can keep several things going at once. You meet people and money by moving around: travel, new projects, new circles. Your income and your energy both go up and down.',
  '丙戌': 'You’re warm and loyal, with a private side most people never see. You like good work, good food and a small group you trust. When you’re hurt you go quiet instead of saying so, and you remember it for years.',
  '丙子': 'You’re bright and friendly, and you take your duties seriously. People see you as fair, so responsibility finds you early. You care a lot about how you look to others, and you hide your doubts behind a smile.',
  // 丁 Yin Fire
  '丁丑': 'You’re quiet, capable and good at making things. You save up skill and money over time, and you’re more ambitious than you let on. You wait for people to notice your work instead of showing them, and then you feel overlooked.',
  '丁卯': 'You have strong instincts and an unusual way of seeing things. You pick up special skills well, and people come to you for your read on a situation. You overthink, and when it gets to be too much you disappear on people.',
  '丁巳': 'You read a room in seconds, and you want to win. You help your friends without counting the cost, and you work hard for real results. Money leaves as fast as it comes in, and you take competition personally, even with people you like.',
  '丁未': 'You make people feel at home. You’re creative, a good host and a natural teacher, and friends come to you when life gets messy. You give advice nobody asked for, and you hold a grudge longer than you admit.',
  '丁酉': 'You’re generous and smooth with people, you like making friends, and you have plenty of them. People are drawn to you. At work you can keep several things moving at once, but your income goes up and down more than you’d like.',
  '丁亥': 'You’re gentle, principled and easy to trust. You like a clear role, and people in charge tend to notice you for the right reasons. You wait for approval you don’t need, and you find it hard to disappoint anyone, partners included.',
  // 戊 Yang Earth
  '戊子': 'You’re steady with money and serious about looking after your people. You’d take a reliable plan over a quick win. You show love by doing things and forget to say it, and you can be so careful that a good chance passes by.',
  '戊寅': 'You take the hard job and you keep your word. People respect you more the longer they know you, because you hold up when things get rough. You’re tough on yourself, and you ask for help only when you’re already worn out.',
  '戊辰': 'You’re solid, confident and hard to shake. In a crisis, people look at you first. You’re also slow to change your mind and slow to share your plans, and partners can feel shut out by both.',
  '戊午': 'You have strong beliefs and a warm heart, and you stand up for your people. When you believe in something, you give it everything. You’re impatient, and you step in to help before anyone has asked you to.',
  '戊申': 'You’re easygoing and good at what you do. You like making things, eating well and trying something new, and you’d like to be paid for what you enjoy. You lose interest once the fun part is over, and other people end up with the last ten percent.',
  '戊戌': 'You’re loyal, firm and completely your own person. You say what you think, even when it’s unpopular. You’d rather be right than close sometimes, and that keeps people at a distance you didn’t mean.',
  // 己 Yin Earth
  '己丑': 'You’re patient, modest and more determined than people expect. You’re careful with money, and you improve things a bit at a time. You take on work that isn’t yours, say nothing, and quietly resent it.',
  '己卯': 'You notice what people want before they say it. You adapt fast and get a lot done under pressure, so work keeps coming to you. You say yes because you’re worried about the no, at work and in love.',
  '己巳': 'You’re warm, clever and always learning something. You take in what you hear and explain it better than the person who told you. You’re proud of your ideas and don’t take correction well, and you change direction just as you’re getting good.',
  '己未': 'You’re sincere, hardworking and stubborn in a quiet way. You stand by your people, and you hate owing anyone. You expect others to know what you feel without being told, and a small slight can last you a month.',
  '己酉': 'You have skill, taste and a good eye for detail. You show who you are through what you make, how you talk and how you look after people. You’re picky, with yourself most of all, and you hold work back because it isn’t perfect yet.',
  '己亥': 'You’re practical, gentle and good at running a life: money, home, details. You’re fair with partners and coworkers, and they rely on it. You give up what you want to keep things calm, and then wonder why you’re unhappy.',
  // 庚 Yang Metal
  '庚子': 'You’re sharp, funny and quick to see through a weak argument. You do well where you can talk, perform or solve a problem your own way. You correct people who didn’t ask, and you have little patience for a boss who’s slower than you.',
  '庚寅': 'You go after things. You like movement, risk and a challenge, and you’re not scared of a bold bet with money. You start too much at once, and you can spend as fast as you earn.',
  '庚辰': 'You’re capable, strong-willed and a deeper thinker than people assume. You work things out alone, and you end up in charge even when you didn’t plan to. You don’t explain yourself, so people decide you’re cold when you’re only thinking.',
  '庚午': 'You’re upright, polished and serious about doing a good job. Clear rules and real responsibility suit you, and people in charge trust you. You worry about how you look to others, and that pressure follows you home.',
  '庚申': 'You’re direct, independent and quick to act. You keep your promises, and you’d rather settle a problem than talk around it. You’re blunt with the people closest to you, and you turn down help because of pride.',
  '庚戌': 'You’re tough, loyal and protective of your own. You last longer than most people when things get hard, and you don’t break a commitment easily. You see people as in or out, and it takes a lot to get back in.',
  // 辛 Yin Metal
  '辛丑': 'You’re quiet, careful and very good at focused work. You catch the mistakes everyone else missed. You pull away when you’re upset and go over the same worry ten times before you tell anyone.',
  '辛卯': 'You have taste, and you’re good at finding value in things and people. Chances come through who you know, and you know a lot of people. Your money and your attention scatter easily, so the thing that matters gets what’s left.',
  '辛巳': 'You’re poised and responsible, and you protect your good name. You rise to a role when people are counting on you. You’re often torn between what you should do and what you want, and in love you can be hard to read.',
  '辛未': 'You’re sensitive, thoughtful and more ambitious than you look. You learn special skills well, and you keep going when it gets hard. You brace for criticism before it comes, and you take a stressful job home with you.',
  '辛酉': 'You’re precise, proud and clear about what you like. Your standards are high and your work shows it. You don’t need a crowd, which is good, because you notice faults quickly and people feel it.',
  '辛亥': 'You’re clever, expressive and hard to box in. You have a way with words or images, and you can turn an idea into paid work. You dislike being told what to do, and you change your mind after other people have made plans.',
  // 壬 Yang Water
  '壬子': 'You have big energy, a fast mind and a real need for freedom. You make friends everywhere, and competition doesn’t scare you. You’re hard to pin down in love, and you’re generous with money you haven’t counted.',
  '壬寅': 'You’re open, generous and full of ideas. You share what you know, and people bring you chances because of it. You trust too quickly, and you have more things started than finished.',
  '壬辰': 'You’re ambitious, resourceful and calm when things go wrong. You think several steps ahead, and you do well where there’s real pressure. You keep your feelings to yourself and try to control what you can’t, which is tiring for you and your partner.',
  '壬午': 'You’re smart, charming and realistic about money. You want the career and the warm home, and you’ll work for both. You swing between careful and impulsive, and you wear yourself out keeping everyone happy.',
  '壬申': 'You’re bright, independent and always learning. You connect ideas from different places, and you settle into new groups fast. You live in your head, and you move on just as people start to feel close to you.',
  '壬戌': 'You can carry real responsibility: money, people, pressure, all of it. You stay cool when it counts, so others lean on you. You put your feelings aside to get the job done, and you forget to pick them up again.',
  // 癸 Yin Water
  '癸丑': 'You’re patient, private and much tougher than you seem. You work through hard things steadily, and you don’t drop a goal. You expect trouble, you hold on to old hurts, and you rarely tell anyone about either.',
  '癸卯': 'You’re gentle, creative and easy to be around. You have a good ear for words and for how people feel, and you help without making a show of it. You avoid conflict and wait for things to fix themselves, and they usually don’t.',
  '癸巳': 'You’re sensible, graceful and good at building a stable life. Money, learning and duty all matter to you, and people see you as dependable. You feel pulled between work and home, and you worry that you’re failing one of them.',
  '癸未': 'You’re sensitive and practical at the same time, which is rarer than it sounds. You see what people need, and you can turn a mess into a plan. You carry pressure quietly, and people find out only when you’ve had enough.',
  '癸酉': 'You’re quiet, perceptive and drawn to what’s under the surface. You learn in your own way, and you can get very good at something few people know. You drift into your own world, and then feel that nobody understands you.',
  '癸亥': 'You look calm, and there’s a lot going on underneath. You’re imaginative, strong-willed and generous with the people you love. You give everything or you vanish, and your partner and friends never know which one is coming.',
};
