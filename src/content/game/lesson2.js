// Lesson 2 game content: Seeing the Centre, Measuring the Spread
const all = (s, list) => list.every((id) => (s.solved[id]?.xp || 0) > 0)

export const GUESS_ID = 'l2-game-guess'
export const SKEW_ID = 'l2-game-skew'

export const checks = {
  // Python: lists and built-ins
  'l2-py-len': {
    type: 'number',
    q: 'marks = [55, 72, 64, 90, 48]. What does len(marks) return?',
    answer: 5,
    hint: 'len counts how many items are in the list.',
    explain: 'There are 5 marks in the list.',
  },
  'l2-py-avg': {
    type: 'number',
    q: 'Same list. What is sum(marks) / len(marks)?',
    answer: 65.8,
    tolerance: 0.01,
    hint: 'sum(marks) is 329.',
    explain: '329 / 5 = 65.8, the mean.',
  },
  'l2-py-range': {
    type: 'number',
    q: 'Nairobi highs: temps = [24, 26, 23, 25, 27, 22, 24]. What is max(temps) - min(temps)?',
    answer: 5,
    hint: 'The hottest day minus the coldest day.',
    explain: '27 - 22 = 5 degrees.',
  },
  'l2-py-avgtemp': {
    type: 'number',
    q: 'Same temps. What is round(sum(temps) / len(temps), 2)?',
    answer: 24.43,
    tolerance: 0.005,
    hint: 'sum(temps) is 171 and there are 7 days.',
    explain: '171 / 7 = 24.428..., rounded to 24.43.',
  },

  // Visualizing the centre
  'l2-viz-salary': {
    type: 'choice',
    q: 'Monthly salaries: mean KSh 34,400, median KSh 25,000, because the boss earns 120,000. What shape is the data?',
    options: ['Right-skewed', 'Left-skewed', 'Symmetric'],
    answer: 'Right-skewed',
    hint: 'Which way does the mean get pulled?',
    explain: 'The mean is pulled right by one large value: a long tail to the right.',
  },
  'l2-viz-rule': {
    type: 'choice',
    q: 'In a left-skewed dataset (most marks high, a few very low), which is usually the smallest?',
    options: ['Mean', 'Median', 'Mode'],
    answer: 'Mean',
    hint: 'The mean is always dragged towards the tail.',
    explain: 'Left-skewed: mean < median < mode. The low scores pull the mean down.',
  },

  // Measures of variation, fares 100, 80, 120, 100, 150
  'l2-var-range': {
    type: 'number',
    q: 'Matatu fares (KSh): 100, 80, 120, 100, 150. What is the range?',
    answer: 70,
    hint: 'Biggest minus smallest.',
    explain: '150 - 80 = 70.',
  },
  'l2-var-iqr': {
    type: 'number',
    q: 'Same fares sorted: 80, 100, 100, 120, 150. Q1 = 100 and Q3 = 120. What is the IQR?',
    answer: 20,
    hint: 'IQR = Q3 - Q1.',
    explain: '120 - 100 = 20: the spread of the middle half.',
  },
  'l2-var-sd': {
    type: 'number',
    q: 'The squared gaps from the mean add up to 2,800 and there are 5 fares. What is the sample standard deviation? (2 decimal places)',
    answer: 26.46,
    tolerance: 0.01,
    hint: 'Variance = 2800 / (5 - 1). Then take the square root.',
    explain: '2800 / 4 = 700, and the square root of 700 is about 26.46.',
  },
  'l2-var-why': {
    type: 'choice',
    q: 'Why do we square the gaps from the mean before averaging them?',
    options: ['Because the gaps always add up to zero', 'To make the numbers bigger', 'Because Python needs it', 'To remove outliers'],
    answer: 'Because the gaps always add up to zero',
    hint: 'Try adding -10, -30, +10, -10 and +40.',
    explain: 'Positive and negative gaps cancel out. Squaring makes them all positive.',
  },
  'l2-var-robust': {
    type: 'choice',
    q: 'Which measure of spread is NOT pulled by an outlier?',
    options: ['Range', 'Standard deviation', 'IQR', 'Variance'],
    answer: 'IQR',
    hint: 'Which one only looks at the middle half of the data?',
    explain: 'The IQR uses only the middle 50%, so extreme values do not affect it.',
  },

  // Why spread matters
  'l2-use-route': {
    type: 'choice',
    q: 'Two matatu routes both average a 10-minute wait. Route A has SD 0.7 minutes, Route B has SD 8.3 minutes. Which should you take to an exam?',
    options: ['Route A', 'Route B', 'It makes no difference'],
    answer: 'Route A',
    hint: 'Small SD means predictable.',
    explain: 'Same average, but Route A is predictable. Route B could make you 20 minutes late.',
  },

  // Activity: two boda riders
  'l2-act-mean': {
    type: 'number',
    q: 'Rider A earned 1000, 1100, 950, 1050, 1000, 1000, 900. What is the mean?',
    answer: 1000,
    hint: 'The week adds up to 7,000.',
    explain: '7,000 / 7 = 1,000. Rider B also averages 1,000.',
  },
  'l2-act-sda': {
    type: 'number',
    q: 'What is Rider A\'s sample standard deviation? Use statistics.stdev. (2 decimal places)',
    answer: 64.55,
    tolerance: 0.05,
    hint: 'import statistics; statistics.stdev([1000, 1100, 950, 1050, 1000, 1000, 900])',
    explain: 'About 64.55: Rider A\'s days are close to the average.',
  },
  'l2-act-sdb': {
    type: 'number',
    q: 'Rider B earned 400, 2000, 600, 1800, 500, 1500, 200. What is the sample standard deviation? (2 decimal places)',
    answer: 741.62,
    tolerance: 0.05,
    hint: 'Same function, different list.',
    explain: 'About 741.62: Rider B\'s income swings a lot.',
  },
  'l2-act-who': {
    type: 'choice',
    q: 'Who has the more predictable income?',
    options: ['Rider A', 'Rider B', 'They are the same, since the means are equal'],
    answer: 'Rider A',
    hint: 'Compare the standard deviations, not the means.',
    explain: 'Rider A\'s SD is about 11 times smaller, so his days are far more predictable.',
  },

  // Exit questions
  'l2-exit-shop': {
    type: 'choice',
    q: 'Two shops both sell an average of 50 loaves a day. Shop A\'s SD is 3, Shop B\'s is 20. Which is easier to stock for?',
    options: ['Shop A', 'Shop B'],
    answer: 'Shop A',
    hint: 'Which one is more predictable?',
    explain: 'Shop A sells close to 50 every day. Shop B could sell 30 one day and 70 the next.',
  },
  'l2-exit-report': {
    type: 'choice',
    q: 'Your data has a big outlier. Which pair should you report?',
    options: ['Mean and standard deviation', 'Median and IQR', 'Mode and range'],
    answer: 'Median and IQR',
    hint: 'Pick the two that ignore extreme values.',
    explain: 'The median and IQR are both robust: outliers do not pull them.',
  },
}

const ids = (prefix) => Object.keys(checks).filter((k) => k.startsWith(prefix))

export default {
  number: 2,
  checks,
  games: {
    [GUESS_ID]: { name: 'Guess the Mean', max: 10, pass: 7, xpPerPoint: 4 },
    [SKEW_ID]: { name: 'Skew Spotter', max: 10, pass: 8, xpPerPoint: 3 },
  },
  core: ['Critical thinking and problem solving', 'Digital literacy', 'Communication and collaboration'],
  values: ['Accuracy', 'Responsibility'],
  outcomes: [
    { id: 'l2-o1', text: 'I can use len, sum, min, max and sorted to summarise a list in Python.', evidence: ids('l2-py-') },
    { id: 'l2-o2', text: 'I can read the centre and the shape (skew) of data from a chart.', evidence: [GUESS_ID, SKEW_ID, ...ids('l2-viz-')] },
    { id: 'l2-o3', text: 'I can calculate the range, IQR, variance and standard deviation.', evidence: ids('l2-var-') },
    { id: 'l2-o4', text: 'I can use spread to make a real decision and pick robust measures when there are outliers.', evidence: [...ids('l2-use-'), ...ids('l2-act-'), ...ids('l2-exit-')] },
  ],
  badges: [
    { id: 'list-master', name: 'List Master', desc: 'Get every Lesson 2 Python check right.', rule: (s) => all(s, ids('l2-py-')) },
    { id: 'bullseye', name: 'Bullseye', desc: 'Score 9 or more in one round of Guess the Mean.', rule: (s) => (s.games[GUESS_ID]?.best || 0) >= 9 },
    { id: 'skew-spotter', name: 'Skew Spotter', desc: 'Spot all 10 shapes correctly in one round.', rule: (s) => (s.games[SKEW_ID]?.best || 0) >= 10 },
    { id: 'spread-pro', name: 'Spread Pro', desc: 'Get every measure-of-variation check right.', rule: (s) => all(s, ids('l2-var-')) },
  ],
}
