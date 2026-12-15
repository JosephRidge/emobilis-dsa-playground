// Lesson 5 game content: Probability
const all = (s, list) => list.every((id) => (s.solved[id]?.xp || 0) > 0)

export const LINE_ID = 'l5-game-line'
export const COIN_ID = 'l5-game-coin'
export const COIN_TARGET = 1000

export const BANDS = [
  { id: 'impossible', name: 'Impossible', range: '0' },
  { id: 'unlikely', name: 'Unlikely', range: 'between 0 and 0.5' },
  { id: 'even', name: 'Even chance', range: '0.5' },
  { id: 'likely', name: 'Likely', range: 'between 0.5 and 1' },
  { id: 'certain', name: 'Certain', range: '1' },
]

export const lineEvents = [
  { text: 'Rolling a 7 on a normal six-sided die', band: 'impossible', why: 'A die only has 1 to 6. P = 0.' },
  { text: 'The sun rising tomorrow morning', band: 'certain', why: 'As close to certain as anything gets. P = 1.' },
  { text: 'A fair coin landing heads', band: 'even', why: 'One of two equally likely outcomes. P = 0.5.' },
  { text: 'Rolling a 6 on a die', band: 'unlikely', why: 'One of six outcomes. P = 1/6, about 0.17.' },
  { text: 'Rolling a number less than 6 on a die', band: 'likely', why: 'Five of six outcomes. P = 5/6, about 0.83.' },
  { text: 'Picking a red ball from a bag of 9 red and 1 blue', band: 'likely', why: 'P = 9/10 = 0.9.' },
  { text: 'Picking the blue ball from that same bag', band: 'unlikely', why: 'P = 1/10 = 0.1.' },
  { text: 'A fair coin landing on its edge... and staying there', band: 'unlikely', why: 'Possible in theory, but tiny. Not impossible, so not 0.' },
]

export const checks = {
  // Python: random and for loops
  'l5-py-loop': {
    type: 'number',
    q: 'How many times does the body of "for i in range(10):" run?',
    answer: 10,
    hint: 'range(10) gives 0, 1, 2, ... up to 9.',
    explain: 'Ten times: i takes the values 0 to 9.',
  },
  'l5-py-randint': {
    type: 'choice',
    q: 'Which numbers can random.randint(1, 6) give you?',
    options: ['1, 2, 3, 4, 5 and 6', '1 to 5 only', '0 to 6', 'Any decimal between 1 and 6'],
    answer: '1, 2, 3, 4, 5 and 6',
    hint: 'randint includes both ends, just like a die.',
    explain: 'randint(a, b) includes both a and b, so it behaves like a die.',
  },
  'l5-py-count': {
    type: 'choice',
    q: 'Inside the loop: if flip == "H": heads += 1. What does heads += 1 do?',
    options: ['Adds one to heads', 'Sets heads to 1', 'Checks if heads is 1', 'Flips the coin again'],
    answer: 'Adds one to heads',
    hint: 'It is a short way of writing heads = heads + 1.',
    explain: 'It counts: every time we see "H", the heads box goes up by one.',
  },
  'l5-py-expect': {
    type: 'number',
    q: 'You simulate 600 rolls of a fair die. Roughly how many sixes do you expect?',
    answer: 100,
    hint: 'One in every six rolls.',
    explain: '600 x 1/6 = 100. Your simulation will be close to 100, rarely exactly.',
  },

  // Sample space, outcomes, events
  'l5-ss-two': {
    type: 'number',
    q: 'You toss two coins. How many outcomes are in the sample space?',
    answer: 4,
    hint: 'List them: HH, HT, ...',
    explain: 'S = {HH, HT, TH, TT}: four outcomes.',
  },
  'l5-ss-event': {
    type: 'choice',
    q: 'You roll a die. Which set is the event "a number greater than 4"?',
    options: ['{5, 6}', '{4, 5, 6}', '{1, 2, 3, 4}', '{6}'],
    answer: '{5, 6}',
    hint: 'Greater than 4 does not include 4.',
    explain: 'Only 5 and 6 are greater than 4.',
  },
  'l5-ss-words': {
    type: 'choice',
    q: 'You roll a die and get 5. What is "5" called?',
    options: ['An outcome', 'The sample space', 'A probability', 'A distribution'],
    answer: 'An outcome',
    hint: 'One single result of the experiment.',
    explain: 'An outcome is one result. The sample space is the list of all of them.',
  },

  // Calculating probability
  'l5-calc-even': {
    type: 'number',
    q: 'P(rolling an even number) on a fair die. Give a decimal.',
    answer: 0.5,
    tolerance: 0.001,
    hint: 'Favourable outcomes {2, 4, 6} out of 6.',
    explain: '3 / 6 = 0.5.',
  },
  'l5-calc-bag': {
    type: 'number',
    q: 'A bag has 3 red, 2 blue and 5 green sweets. What is P(green)? Give a decimal.',
    answer: 0.5,
    tolerance: 0.001,
    hint: 'Green sweets / all sweets.',
    explain: '5 / 10 = 0.5.',
  },
  'l5-calc-not': {
    type: 'number',
    q: 'P(NOT rolling a 6) on a fair die. Give your answer to 2 decimal places.',
    answer: 0.83,
    tolerance: 0.005,
    hint: 'P(not A) = 1 - P(A).',
    explain: '1 - 1/6 = 5/6, about 0.83.',
  },
  'l5-calc-exp': {
    type: 'number',
    q: 'You flip a coin 10 times and get 7 heads. What is the experimental probability of heads?',
    answer: 0.7,
    tolerance: 0.001,
    hint: 'Times it happened / number of trials.',
    explain: '7 / 10 = 0.7. The theoretical probability is still 0.5.',
  },
  'l5-calc-why': {
    type: 'choice',
    q: 'Why does the experimental probability of heads get closer to 0.5 as you flip more coins?',
    options: [
      'With more trials, random luck evens out (the law of large numbers)',
      'The coin learns to be fair',
      'Python changes the coin',
      'It does not: it always stays far from 0.5',
    ],
    answer: 'With more trials, random luck evens out (the law of large numbers)',
    hint: 'Watch the Coin Lab line as the flips grow.',
    explain: 'In 10 flips luck matters a lot; in 1,000 it mostly cancels out.',
  },

  // Types of events
  'l5-type-indep': {
    type: 'choice',
    q: 'You toss a coin and roll a die. Are these events independent, dependent or mutually exclusive?',
    options: ['Independent', 'Dependent', 'Mutually exclusive'],
    answer: 'Independent',
    hint: 'Does the coin change the die?',
    explain: 'One does not affect the other: independent.',
  },
  'l5-type-dep': {
    type: 'choice',
    q: 'You pick two sweets from a bag without putting the first one back. The two picks are...',
    options: ['Dependent', 'Independent', 'Mutually exclusive'],
    answer: 'Dependent',
    hint: 'After the first pick, is the bag the same?',
    explain: 'The first pick changes what is left in the bag, so the second pick depends on it.',
  },
  'l5-type-excl': {
    type: 'choice',
    q: 'On one roll of a die: "getting a 3" and "getting a 5". These events are...',
    options: ['Mutually exclusive', 'Independent', 'Dependent'],
    answer: 'Mutually exclusive',
    hint: 'Can both happen on the same roll?',
    explain: 'They cannot happen together, so P(3 and 5) = 0.',
  },

  // Rules
  'l5-rule-or': {
    type: 'number',
    q: 'In a class of 30: 12 play football, 10 play chess, 4 play both. What is P(football OR chess)? Give a decimal.',
    answer: 0.6,
    tolerance: 0.001,
    hint: 'P(A or B) = P(A) + P(B) - P(A and B). Do not count the 4 twice.',
    explain: '(12 + 10 - 4) / 30 = 18 / 30 = 0.6.',
  },
  'l5-rule-and': {
    type: 'number',
    q: 'P(heads AND a 6) when you toss a coin and roll a die. Give 3 decimal places.',
    answer: 0.083,
    tolerance: 0.0006,
    hint: 'Independent events: multiply.',
    explain: '1/2 x 1/6 = 1/12, about 0.083.',
  },
  'l5-rule-dep': {
    type: 'number',
    q: 'A bag has 3 red and 2 blue sweets. You pick two without replacing. What is P(both red)? Give a decimal.',
    answer: 0.3,
    tolerance: 0.001,
    hint: 'First red: 3/5. Second red, with one red gone: 2/4.',
    explain: '3/5 x 2/4 = 6/20 = 0.3.',
  },
  'l5-rule-cond': {
    type: 'number',
    q: 'Of 40 Data Science students, 30 passed. What is P(passed | Data Science)? Give a decimal.',
    answer: 0.75,
    tolerance: 0.001,
    hint: 'Given Data Science means we only look at those 40 students.',
    explain: '30 / 40 = 0.75. The "given" shrinks the group we look at.',
  },

  // Distributions (light touch)
  'l5-dist-seven': {
    type: 'number',
    q: 'You roll two dice and add them. Which total is most likely?',
    answer: 7,
    hint: 'Watch the two-dice chart in the Dice Lab.',
    explain: 'Seven can be made 6 ways (1+6, 2+5, 3+4, 4+3, 5+2, 6+1), more than any other total.',
  },
  'l5-dist-uniform': {
    type: 'choice',
    q: 'One fair die: every face has probability 1/6. What do we call this distribution?',
    options: ['Uniform', 'Normal', 'Skewed', 'Binomial'],
    answer: 'Uniform',
    hint: 'Every outcome is equally likely, so the bars are all the same height.',
    explain: 'A uniform distribution gives every outcome the same probability.',
  },
  'l5-dist-bell': {
    type: 'choice',
    q: 'Add up many dice again and again. What shape does the chart of totals become?',
    options: ['A bell shape (normal distribution)', 'A flat line', 'A straight line going up', 'Random every time'],
    answer: 'A bell shape (normal distribution)',
    hint: 'Try 5 dice in the Dice Lab.',
    explain: 'Middle totals have many ways to happen, extremes very few: a bell curve.',
  },

  // Activity and exit
  'l5-act-seven': {
    type: 'number',
    q: 'What is the theoretical probability that two dice add up to 7? (2 decimal places)',
    answer: 0.17,
    tolerance: 0.005,
    hint: '6 favourable outcomes out of 36.',
    explain: '6 / 36 = 1/6, about 0.17. Your 10,000-roll simulation should land close to this.',
  },
  'l5-exit-range': {
    type: 'choice',
    q: 'A friend says "the probability of rain today is 1.2". What is wrong?',
    options: ['Probabilities must be between 0 and 1', 'Nothing, it will definitely rain', 'It should be written as 12', 'Rain cannot have a probability'],
    answer: 'Probabilities must be between 0 and 1',
    hint: 'What does 1 mean?',
    explain: '1 already means certain. Nothing can be more than certain.',
  },
  'l5-exit-fallacy': {
    type: 'choice',
    q: 'A fair coin has landed heads 5 times in a row. What is P(heads) on the next flip?',
    options: ['0.5', 'Less than 0.5, tails is "due"', 'More than 0.5, heads is "hot"', '0'],
    answer: '0.5',
    hint: 'Does a coin remember?',
    explain: 'Each flip is independent. Believing tails is "due" is called the gambler\'s fallacy.',
  },
}

const ids = (prefix) => Object.keys(checks).filter((k) => k.startsWith(prefix))

export default {
  number: 5,
  checks,
  games: {
    [LINE_ID]: { name: 'Probability Line', max: lineEvents.length, pass: 6, xpPerPoint: 3 },
    [COIN_ID]: { name: 'Coin Lab', max: 1, pass: 1, xpPerPoint: 10 },
  },
  core: ['Critical thinking and problem solving', 'Digital literacy', 'Learning to learn'],
  values: ['Honesty', 'Patience'],
  outcomes: [
    { id: 'l5-o1', text: 'I can use random and for loops to simulate chance in Python.', evidence: ids('l5-py-') },
    { id: 'l5-o2', text: 'I can describe how likely an event is on the scale from 0 to 1.', evidence: [LINE_ID, 'l5-exit-range'] },
    { id: 'l5-o3', text: 'I can list a sample space and identify outcomes and events.', evidence: ids('l5-ss-') },
    { id: 'l5-o4', text: 'I can calculate theoretical and experimental probability.', evidence: [...ids('l5-calc-'), COIN_ID] },
    { id: 'l5-o5', text: 'I can tell independent, dependent and mutually exclusive events apart and use the probability rules.', evidence: [...ids('l5-type-'), ...ids('l5-rule-'), 'l5-exit-fallacy'] },
    { id: 'l5-o6', text: 'I can explain what a probability distribution is and why it is useful.', evidence: [...ids('l5-dist-'), 'l5-act-seven'] },
  ],
  badges: [
    { id: 'chance-coder', name: 'Chance Coder', desc: 'Get every Lesson 5 Python check right.', rule: (s) => all(s, ids('l5-py-')) },
    { id: 'line-master', name: 'Line Master', desc: 'Place all 8 events correctly in one round of Probability Line.', rule: (s) => (s.games[LINE_ID]?.best || 0) >= lineEvents.length },
    { id: 'coin-scientist', name: 'Coin Scientist', desc: `Flip ${COIN_TARGET.toLocaleString()} coins in the Coin Lab.`, rule: (s) => (s.games[COIN_ID]?.best || 0) >= 1 },
    { id: 'rule-master', name: 'Rule Master', desc: 'Get every probability rule check right.', rule: (s) => all(s, ids('l5-rule-')) },
    { id: 'fallacy-proof', name: 'Fallacy Proof', desc: 'Beat the gambler\'s fallacy on the first try.', rule: (s) => (s.solved['l5-exit-fallacy']?.xp || 0) >= 10 },
  ],
}
