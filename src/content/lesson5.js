// Lesson 5 content: Probability. Edit this file to change what the page says.
// Block types are the same as in lesson3.js. Graded questions live in src/content/game/lesson5.js.

export const lesson = {
  number: 5,
  title: 'Probability:',
  highlight: 'the Language of Chance',
  duration: '1 HOUR 50 MINUTES',
  intro:
    '20 minutes of Python (random and for loops), then 1.5 hours on how likely things are: the 0 to 1 scale, sample spaces, calculating probability, types of events, the basic rules, and a first look at distributions.',
  bigIdea:
    'Probability turns "maybe" into a number between 0 and 1, so we can compare chances and make better decisions under uncertainty.',
  downloads: [],
}

export const sections = [
  {
    id: 'python',
    time: '0:00–0:20 · Python',
    label: 'PYTHON · 20 MIN',
    title: 'Simulating chance with',
    highlight: 'random and for loops',
    blocks: [
      { type: 'p', text: 'Python can flip coins and roll dice for us. The random module makes random choices, and a for loop repeats an action as many times as we like. Together they let us run thousands of experiments in a second.' },
      {
        type: 'table',
        head: ['Tool', 'What it does', 'Example'],
        rows: [
          ['import random', 'Brings in the random module (built in, no install)', 'import random'],
          ['random.choice(list)', 'Picks one item from a list', 'random.choice(["H", "T"])'],
          ['random.randint(a, b)', 'A whole number from a to b, both included', 'random.randint(1, 6)'],
          ['for i in range(n):', 'Repeats the indented lines n times', 'for i in range(10):'],
          ['count += 1', 'Adds one to a counter', 'heads += 1'],
        ],
      },
      {
        type: 'code',
        label: 'chance.py',
        code: `import random

# Flip a coin 10 times and count the heads
heads = 0
for i in range(10):
    flip = random.choice(["H", "T"])
    print(flip, end=" ")
    if flip == "H":
        heads += 1

print("\\nHeads:", heads, "out of 10")
print("Experimental P(heads):", heads / 10)`,
      },
      { type: 'note', text: 'Run it three times. You get a different answer each time. That is randomness: no single run is "wrong".' },
      {
        type: 'code',
        label: 'chance.py',
        code: `# Practice (8 min): roll a die 600 times and count the sixes
sixes = 0
for i in range(600):
    if random.randint(1, 6) == 6:
        sixes += 1

print("Sixes:", sixes)              # close to 100, rarely exactly
print("P(six):", sixes / 600)       # close to 1/6 = 0.167`,
      },
      { type: 'check', id: 'l5-py-loop' },
      { type: 'check', id: 'l5-py-randint' },
      { type: 'check', id: 'l5-py-count' },
      { type: 'check', id: 'l5-py-expect' },
    ],
  },
  {
    id: 'story',
    time: '0:20–0:32',
    label: 'LESSON · 12 MIN',
    title: 'Chance is everywhere:',
    highlight: 'the 0 to 1 scale',
    blocks: [
      {
        type: 'game',
        name: 'StoryStrip',
        props: {
          title: "Baraka's morning",
          steps: [
            { mood: 'happy', prop: 'sun', text: 'Habari! I am Baraka. Every morning before class I ask myself questions about chance.' },
            { mood: 'thinking', prop: 'cloud', text: 'Will it rain today? The sky is grey and the long rains have started. I would say rain is likely.' },
            { mood: 'happy', prop: 'matatu', text: 'Will a matatu come in the next 5 minutes? At rush hour on my route, very likely. On a Sunday night, unlikely.' },
            { mood: 'surprised', prop: 'die', text: 'Will I roll a 7 on this die? Impossible! A normal die only has the numbers 1 to 6.' },
            { mood: 'explaining', prop: 'scale', text: 'Probability puts all of these on one scale: 0 means impossible, 1 means certain, and 0.5 means an even chance.' },
          ],
        },
      },
      {
        type: 'table',
        head: ['Probability', 'In words', 'Example'],
        rows: [
          ['0', 'Impossible', 'Rolling a 7 on a normal die'],
          ['Between 0 and 0.5', 'Unlikely', 'Rolling a 6 (1/6, about 0.17)'],
          ['0.5', 'Even chance', 'A fair coin landing heads'],
          ['Between 0.5 and 1', 'Likely', 'Rolling less than 6 (5/6, about 0.83)'],
          ['1', 'Certain', 'The sun rising tomorrow'],
        ],
      },
      { type: 'note', text: 'A probability can never be below 0 or above 1. "110% sure" is a figure of speech, not a probability.' },
      { type: 'game', name: 'ProbabilityLine' },
    ],
  },
  {
    id: 'sample',
    time: '0:32–0:45',
    label: 'LESSON · 13 MIN',
    title: 'Sample space, outcomes',
    highlight: 'and events',
    blocks: [
      { type: 'p', text: 'Before we can count chances, we need three words. Think of rolling a die.' },
      {
        type: 'table',
        head: ['Word', 'Meaning', 'Die example', 'Coin example'],
        rows: [
          ['Experiment', 'Something with an uncertain result', 'Roll a die', 'Toss a coin'],
          ['Outcome', 'One possible result', '5', 'H'],
          ['Sample space (S)', 'The list of ALL possible outcomes', 'S = {1, 2, 3, 4, 5, 6}', 'S = {H, T}'],
          ['Event (A)', 'The outcomes we care about: part of the sample space', 'Even number: A = {2, 4, 6}', 'Heads: A = {H}'],
        ],
      },
      { type: 'p', text: 'Two coins? List every combination carefully: S = {HH, HT, TH, TT}. HT and TH are different outcomes, because the first coin and the second coin are different coins.' },
      { type: 'check', id: 'l5-ss-two' },
      { type: 'check', id: 'l5-ss-event' },
      { type: 'check', id: 'l5-ss-words' },
    ],
  },
  {
    id: 'calculate',
    time: '0:45–1:05',
    label: 'LESSON · 20 MIN',
    title: 'Calculating',
    highlight: 'probability',
    blocks: [
      { type: 'p', text: 'When every outcome is equally likely, probability is simple counting:' },
      { type: 'note', text: 'P(A) = number of favourable outcomes ÷ total number of possible outcomes' },
      {
        type: 'list',
        items: [
          'P(even) on a die = 3 favourable {2, 4, 6} ÷ 6 possible = 0.5',
          'P(a 6) = 1 ÷ 6, about 0.17',
          'P(NOT a 6) = 1 - 1/6 = 5/6, about 0.83. The chance something does not happen is 1 minus the chance it does.',
        ],
      },
      { type: 'p', text: 'That is theoretical probability: worked out by reasoning. Experimental probability comes from doing the experiment and counting: P(E) = number of times it happened ÷ number of trials. With few trials they can be far apart. With many trials they get close. This is called the law of large numbers. See it for yourself:' },
      { type: 'game', name: 'CoinLab' },
      { type: 'check', id: 'l5-calc-even' },
      { type: 'check', id: 'l5-calc-bag' },
      { type: 'check', id: 'l5-calc-not' },
      { type: 'check', id: 'l5-calc-exp' },
      { type: 'check', id: 'l5-calc-why' },
    ],
  },
  {
    id: 'events',
    time: '1:05–1:20',
    label: 'LESSON · 15 MIN',
    title: 'Types of',
    highlight: 'events',
    blocks: [
      {
        type: 'table',
        head: ['Type', 'Meaning', 'Example'],
        rows: [
          ['Independent', 'One event does not change the chance of the other', 'Tossing a coin and rolling a die'],
          ['Dependent', 'The first event changes the chance of the second', 'Picking two sweets without putting the first back'],
          ['Mutually exclusive', 'They cannot happen at the same time', 'Getting a 3 and a 5 on one roll'],
        ],
      },
      { type: 'p', text: 'The bag has 3 red and 2 blue sweets. Pick without putting back and watch P(red) change. Then tick the box to put each sweet back, and see that it stops changing.' },
      { type: 'game', name: 'SweetBag' },
      { type: 'check', id: 'l5-type-indep' },
      { type: 'check', id: 'l5-type-dep' },
      { type: 'check', id: 'l5-type-excl' },
    ],
  },
  {
    id: 'rules',
    time: '1:20–1:35',
    label: 'LESSON · 15 MIN',
    title: 'The probability',
    highlight: 'rules',
    blocks: [
      {
        type: 'table',
        head: ['Rule', 'When', 'Formula', 'Example'],
        rows: [
          ['Addition (OR)', 'Mutually exclusive events', 'P(A or B) = P(A) + P(B)', 'P(1 or 2) on a die = 1/6 + 1/6 = 1/3'],
          ['Addition (OR)', 'Events that can overlap', 'P(A or B) = P(A) + P(B) - P(A and B)', 'Football or chess, without counting "both" twice'],
          ['Multiplication (AND)', 'Independent events', 'P(A and B) = P(A) × P(B)', 'P(heads and a 6) = 1/2 × 1/6 = 1/12'],
          ['Multiplication (AND)', 'Dependent events', 'P(A and B) = P(A) × P(B | A)', 'Two red sweets: 3/5 × 2/4 = 0.3'],
        ],
      },
      { type: 'p', text: 'Conditional probability, P(B | A), reads "the probability of B given A". "Given" means we already know A happened, so we only look at that group.' },
      { type: 'note', text: 'P(B | A) = P(A and B) ÷ P(A). In a table, it is simply: count of both ÷ count of the group we are given.' },
      {
        type: 'table',
        head: ['', 'Passed', 'Did not pass', 'Total'],
        rows: [
          ['Data Science', '30', '10', '40'],
          ['Web Development', '42', '18', '60'],
          ['Total', '72', '28', '100'],
        ],
      },
      { type: 'p', text: 'P(passed) for everyone is 72/100 = 0.72. But P(passed | Web Development) = 42/60 = 0.70: knowing the course changes the probability. (Made-up numbers for teaching.)' },
      { type: 'check', id: 'l5-rule-or' },
      { type: 'check', id: 'l5-rule-and' },
      { type: 'check', id: 'l5-rule-dep' },
      { type: 'check', id: 'l5-rule-cond' },
      { type: 'p', text: 'Later in the course: Bayes\' theorem uses these same ideas to update a probability when new evidence arrives, for example how likely a person is to have a disease given a positive test.' },
    ],
  },
  {
    id: 'distributions',
    time: '1:35–1:43',
    label: 'LESSON · 8 MIN',
    title: 'A first look at',
    highlight: 'distributions',
    blocks: [
      { type: 'p', text: 'A probability distribution lists every possible outcome and how likely each one is. Its purpose: it describes the whole pattern of chance in one picture, so we can predict what usually happens, spot what is unusual, and later test ideas with data.' },
      { type: 'game', name: 'DiceLab' },
      {
        type: 'table',
        head: ['Distribution', 'What it describes', 'Everyday example'],
        rows: [
          ['Uniform', 'Every outcome equally likely', 'One roll of a fair die'],
          ['Binomial', 'Number of successes in a fixed number of yes/no tries', 'Heads in 10 coin flips'],
          ['Poisson', 'Number of events in a time period', 'Customers arriving at a kiosk in an hour'],
          ['Normal', 'A bell shape around the mean', 'Heights, exam marks, measurement errors'],
        ],
      },
      { type: 'note', text: 'Just recognise the names for now. We will use them properly when we get to hypothesis testing.' },
      { type: 'check', id: 'l5-dist-seven' },
      { type: 'check', id: 'l5-dist-uniform' },
      { type: 'check', id: 'l5-dist-bell' },
    ],
  },
  {
    id: 'activity',
    time: '1:43–1:48',
    label: 'LESSON · 5 MIN',
    title: 'Class activity:',
    highlight: 'simulate lucky seven',
    blocks: [
      { type: 'p', text: 'In pairs: roll two dice 10,000 times in Python and find the experimental probability that they add up to 7. Then work out the theoretical probability by counting the ways to make 7 out of 36 possible pairs. Are they close?' },
      {
        type: 'answerCode',
        label: 'lucky_seven.py',
        code: `import random

sevens = 0
for i in range(10_000):
    total = random.randint(1, 6) + random.randint(1, 6)
    if total == 7:
        sevens += 1

print("Experimental P(7):", sevens / 10_000)   # about 0.167
print("Theoretical P(7):", 6 / 36)             # 0.1667`,
      },
      { type: 'check', id: 'l5-act-seven' },
    ],
  },
  {
    id: 'wrap',
    time: '1:48–1:50',
    label: 'WRAP-UP · 2 MIN',
    title: 'Exit',
    highlight: 'questions',
    blocks: [
      { type: 'check', id: 'l5-exit-range' },
      { type: 'check', id: 'l5-exit-fallacy' },
      { type: 'note', text: 'Homework: for one week, write down whether your matatu or bus arrived within 5 minutes each morning. Work out the experimental probability, and say how you could make your estimate more reliable.' },
    ],
  },
]
