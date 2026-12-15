// Lesson 1 game content: questions, the Data Type Sorter cards, learning outcomes and badges.
// Edit questions here; the page picks them up by id.
//
// A check is either:
//   { id, type: 'choice', q, options: [...], answer: 'exact option text', hint, explain }
//   { id, type: 'number', q, answer: 6, tolerance: 0, hint, explain }
// Base XP: choice 10, number 15 (set xp: to override).

export const checks = {
  // Python segment
  'l1-py-venv': {
    type: 'choice',
    q: 'What does (venv) at the start of the terminal line tell you?',
    options: ['The virtual environment is active', 'Python has crashed', 'The file has been saved', 'You are offline'],
    answer: 'The virtual environment is active',
    hint: 'Think of the lunchbox: (venv) appears after you run the activate command.',
    explain: 'You are inside your lunchbox. Anything you install now stays in this project.',
  },
  'l1-py-type': {
    type: 'choice',
    q: 'height = 1.65. What type of value is in the box?',
    options: ['int', 'float', 'str', 'bool'],
    answer: 'float',
    hint: 'It has a decimal point.',
    explain: 'Decimal numbers are floats. Whole numbers are ints.',
  },
  'l1-py-name': {
    type: 'choice',
    q: 'Which of these is a valid variable name?',
    options: ['2fare', 'matatu fare', 'matatu_fare', 'matatu-fare'],
    answer: 'matatu_fare',
    hint: 'No spaces, no dashes, and it cannot start with a number.',
    explain: 'Letters, numbers and underscores only, and never a number first.',
  },
  'l1-py-weekly': {
    type: 'number',
    q: 'matatu_fare = 100, trips_per_day = 2, days = 5. What is weekly_cost = matatu_fare * trips_per_day * days?',
    answer: 1000,
    hint: 'Multiply all three boxes together.',
    explain: '100 x 2 x 5 = 1,000 shillings a week.',
  },

  // What is statistics?
  'l1-st-cycle': {
    type: 'choice',
    q: 'In the statistics cycle, which step comes straight after Organisation?',
    options: ['Collection', 'Presentation', 'Analysis', 'Interpretation'],
    answer: 'Presentation',
    hint: 'Once the data is in a table, what do we do with it before calculating?',
    explain: 'Collection, Organisation, Presentation, Analysis, Interpretation.',
  },
  'l1-st-secondary': {
    type: 'choice',
    q: 'You download KNBS census tables for your project. What kind of data is that for you?',
    options: ['Primary data', 'Secondary data'],
    answer: 'Secondary data',
    hint: 'Did you collect it yourself?',
    explain: 'Someone else collected it for another purpose, so it is secondary data for you.',
  },
  'l1-st-sampling': {
    type: 'choice',
    q: 'You pick 20 students from each of the 5 courses at eMobilis. Which sampling method is that?',
    options: ['Simple random', 'Stratified', 'Cluster', 'Systematic'],
    answer: 'Stratified',
    hint: 'You split the population into groups first, then sampled from every group.',
    explain: 'Stratified: split into groups (courses), then sample randomly from each one.',
  },
  'l1-st-prob': {
    type: 'number',
    q: 'It rained on 5 of the last 7 days. What is the experimental probability of rain? (2 decimal places)',
    answer: 0.71,
    tolerance: 0.01,
    hint: 'P(E) = number of times it happened / number of trials.',
    explain: '5 / 7 = 0.714..., about 0.71.',
  },

  // Mean, median and mode
  'l1-mct-mean': {
    type: 'number',
    q: 'Find the mean of 4, 8, 6, 10, 2.',
    answer: 6,
    hint: 'Add them up, then divide by how many there are.',
    explain: '30 / 5 = 6.',
  },
  'l1-mct-median': {
    type: 'number',
    q: 'Find the median of 7, 3, 9, 1.',
    answer: 5,
    hint: 'Sort first. With an even count, average the two middle values.',
    explain: 'Sorted: 1, 3, 7, 9. (3 + 7) / 2 = 5.',
  },
  'l1-mct-mode': {
    type: 'choice',
    q: 'Find the mode of: red, blue, red, green, blue, red.',
    options: ['red', 'blue', 'green', 'There is no mode'],
    answer: 'red',
    hint: 'Count how many times each colour appears.',
    explain: 'Red appears 3 times, more than any other colour.',
  },
  'l1-mct-choose': {
    type: 'choice',
    q: 'Six shop workers earn about KSh 20,000 to 30,000, and the owner pays himself KSh 400,000. Which measure best describes a typical worker?',
    options: ['Mean', 'Median', 'Range'],
    answer: 'Median',
    hint: 'One value is extreme. Which measure ignores outliers?',
    explain: 'The owner drags the mean up to KSh 87,000. The median (KSh 25,000) stays typical.',
  },

  // Class activity: boda boda rider
  'l1-act-mean': {
    type: 'number',
    q: 'Boda rider earnings (KSh): 800, 1200, 950, 1200, 600, 1500, 1200. What is the mean? (2 decimal places)',
    answer: 1064.29,
    tolerance: 0.5,
    hint: 'The total is 7,450.',
    explain: '7,450 / 7 = 1,064.29.',
  },
  'l1-act-median': {
    type: 'number',
    q: 'Same rider: what is the median?',
    answer: 1200,
    hint: 'Sort the 7 values and take the 4th one.',
    explain: 'Sorted: 600, 800, 950, 1200, 1200, 1200, 1500. The middle one is 1,200.',
  },
  'l1-act-mode': {
    type: 'number',
    q: 'Same rider: what is the mode?',
    answer: 1200,
    hint: 'Which amount appears most often?',
    explain: '1,200 appears three times.',
  },

  // Exit questions
  'l1-exit-marks': {
    type: 'choice',
    q: 'Marks: 40, 50, 60, 70, 380. Which measure best describes a typical student?',
    options: ['Mean (120)', 'Median (60)', 'Mode'],
    answer: 'Median (60)',
    hint: 'Is there an outlier?',
    explain: '380 is an outlier that pulls the mean up to 120. The median, 60, is typical.',
  },
  'l1-exit-dress': {
    type: 'choice',
    q: 'A boutique wants to know which dress size to stock most. Which measure should it use?',
    options: ['Mean', 'Median', 'Mode'],
    answer: 'Mode',
    hint: 'Sizes are about "most common".',
    explain: 'The mode is the most popular size. A mean size like 11.4 is not a real size.',
  },
}

export const SORTER_ID = 'l1-game-sorter'
export const SORTER_XP_PER_POINT = 5
export const sorterBins = [
  { id: 'nominal', name: 'Nominal', hint: 'categories, no order' },
  { id: 'ordinal', name: 'Ordinal', hint: 'categories with an order' },
  { id: 'discrete', name: 'Discrete', hint: 'counted' },
  { id: 'continuous', name: 'Continuous', hint: 'measured' },
]
export const sorterCards = [
  { text: 'County you live in', bin: 'nominal' },
  { text: 'Phone network', bin: 'nominal' },
  { text: 'Favourite football club', bin: 'nominal' },
  { text: 'KCSE grade (A to E)', bin: 'ordinal' },
  { text: 'Customer rating, 1 to 5 stars', bin: 'ordinal' },
  { text: 'Form 1 to Form 4', bin: 'ordinal' },
  { text: 'Number of siblings', bin: 'discrete' },
  { text: 'Boda rides per day', bin: 'discrete' },
  { text: 'Matatus at a stage', bin: 'discrete' },
  { text: 'Weight in kg', bin: 'continuous' },
  { text: 'Rainfall in mm', bin: 'continuous' },
  { text: 'Temperature in degrees', bin: 'continuous' },
]

const ids = (prefix) => Object.keys(checks).filter((k) => k.startsWith(prefix))

export default {
  number: 1,
  checks,
  games: {
    [SORTER_ID]: { name: 'Data Type Sorter', max: sorterCards.length, pass: 10 },
  },
  core: ['Digital literacy', 'Critical thinking and problem solving', 'Learning to learn'],
  values: ['Curiosity', 'Accuracy'],
  outcomes: [
    { id: 'l1-o1', text: 'I can set up a Python virtual environment and run a Python file.', evidence: ['l1-py-venv'] },
    { id: 'l1-o2', text: 'I can store values in variables and recognise their data types.', evidence: ['l1-py-type', 'l1-py-name', 'l1-py-weekly'] },
    { id: 'l1-o3', text: 'I can explain what statistics is, the statistics cycle, and population vs sample.', evidence: ids('l1-st-') },
    { id: 'l1-o4', text: 'I can classify data as nominal, ordinal, discrete or continuous.', evidence: [SORTER_ID] },
    { id: 'l1-o5', text: 'I can calculate the mean, median and mode, and choose the right one.', evidence: [...ids('l1-mct-'), ...ids('l1-act-'), ...ids('l1-exit-')] },
  ],
  badges: [
    { id: 'first-steps', name: 'First Steps', desc: 'Answer your first question correctly.', rule: (s) => Object.values(s.solved).some((v) => v.xp > 0) },
    { id: 'python-starter', name: 'Python Starter', desc: 'Get every Lesson 1 Python check right.', rule: (s) => all(s, ids('l1-py-')) },
    { id: 'stats-thinker', name: 'Stats Thinker', desc: 'Get every "What is statistics?" check right.', rule: (s) => all(s, ids('l1-st-')) },
    { id: 'data-sorter', name: 'Data Sorter', desc: 'Sort all 12 cards correctly on the first try in one round.', rule: (s) => (s.games[SORTER_ID]?.best || 0) >= sorterCards.length },
    { id: 'centre-finder', name: 'Centre Finder', desc: 'Get every mean, median and mode check right, including the boda activity.', rule: (s) => all(s, [...ids('l1-mct-'), ...ids('l1-act-')]) },
  ],
}

// true when every id was solved and earned XP (a revealed answer does not count)
function all(s, list) {
  return list.every((id) => (s.solved[id]?.xp || 0) > 0)
}
