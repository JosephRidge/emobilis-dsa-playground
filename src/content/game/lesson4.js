// Lesson 4 game content: Data Visualization
const all = (s, list) => list.every((id) => (s.solved[id]?.xp || 0) > 0)

export const CHART_ID = 'l4-game-chart'
export const PROBLEM_ID = 'l4-game-problem'

export const CHART_TYPES = ['Bar chart', 'Line chart', 'Histogram', 'Scatter chart', 'Stacked bar', 'Table']

// Which Chart? rounds: the question a reader has, and the best first choice
export const chartQuestions = [
  { q: 'How did monthly M-Pesa transactions change from 2020 to 2025?', a: 'Line chart' },
  { q: 'Which of 8 counties has the highest maize yield?', a: 'Bar chart' },
  { q: 'How are exam marks for 200 students spread out?', a: 'Histogram' },
  { q: 'Do students who study more hours score higher marks?', a: 'Scatter chart' },
  { q: 'How is each county budget split between health, roads and education?', a: 'Stacked bar' },
  { q: 'A manager needs the exact loan balance of each of 5 branches.', a: 'Table' },
  { q: 'How did the Nairobi fuel price move week by week this year?', a: 'Line chart' },
  { q: 'What does the spread of daily boda earnings look like for 50 riders?', a: 'Histogram' },
  { q: 'Is there a link between rainfall and maize harvest across 47 counties?', a: 'Scatter chart' },
  { q: 'Which mobile network has the most subscribers?', a: 'Bar chart' },
  { q: 'What share of each class passed, failed or was absent?', a: 'Stacked bar' },
  { q: 'An accountant needs to look up the exact fee for each of 12 courses.', a: 'Table' },
]

// Spot the Problem rounds: image + options; images in public/lessons/game/
export const problemRounds = [
  {
    img: '/lessons/game/problem-axis.png',
    alt: 'Two bars for loan rates of 13.2% and 13.6%, with the axis starting at 13',
    options: [
      'The axis does not start at zero, so a tiny difference looks huge',
      'The bars should be different colours',
      'It should be a pie chart',
      'There are too few bars',
    ],
    answer: 'The axis does not start at zero, so a tiny difference looks huge',
    explain: 'Bar length is the value. Cutting the axis at 13 makes B look three times bigger when the rates are almost the same.',
  },
  {
    img: '/lessons/game/problem-window.png',
    alt: 'A line chart of sales showing only four months, all rising',
    options: [
      'Only a short, hand-picked time window is shown',
      'Lines should never be used for sales',
      'The title is too long',
      'The line is the wrong colour',
    ],
    answer: 'Only a short, hand-picked time window is shown',
    explain: 'Over the full two years sales fell. Starting the chart after the dip makes it look like growth.',
  },
  {
    img: '/lessons/game/problem-pie.png',
    alt: 'A pie chart with nine similar-sized slices',
    options: [
      'Too many similar slices: angles are hard to compare',
      'Pie charts must have exactly three slices',
      'The colours are too dark',
      'It needs a 3D effect',
    ],
    answer: 'Too many similar slices: angles are hard to compare',
    explain: 'With nine near-equal slices nobody can rank them. A sorted bar chart shows the order instantly.',
  },
  {
    img: '/lessons/game/problem-dual.png',
    alt: 'Two lines on two different y-axes that appear to move together',
    options: [
      'Two different y-axes make unrelated lines look linked',
      'There should be more gridlines',
      'Line charts cannot show two series',
      'The x-axis should start at zero',
    ],
    answer: 'Two different y-axes make unrelated lines look linked',
    explain: 'Each axis can be stretched until any two lines seem to match. Use two stacked charts instead.',
  },
  {
    img: '/lessons/game/problem-years.png',
    alt: 'Columns for the years 2010, 2015, 2020, 2021 and 2022 drawn at equal spacing',
    options: [
      'The years are unevenly spaced but drawn as equal steps',
      'The columns should be horizontal',
      'The values are too large',
      'There is no legend',
    ],
    answer: 'The years are unevenly spaced but drawn as equal steps',
    explain: 'Five-year gaps and one-year gaps look the same, which makes the recent change look sudden.',
  },
]

export const checks = {
  // Python: functions
  'l4-py-call': {
    type: 'number',
    q: 'def weekly_fare(fare, trips_per_day, days=5): return fare * trips_per_day * days. What does weekly_fare(100, 2) return?',
    answer: 1000,
    hint: 'days uses its default value of 5.',
    explain: '100 x 2 x 5 = 1,000.',
  },
  'l4-py-default': {
    type: 'number',
    q: 'Same function. What does weekly_fare(80, 2, 6) return?',
    answer: 960,
    hint: 'This time days is given, so the default is not used.',
    explain: '80 x 2 x 6 = 960.',
  },
  'l4-py-usd': {
    type: 'number',
    q: 'def kes_to_usd(amount, rate=129): return round(amount / rate, 2). What is kes_to_usd(12000)?',
    answer: 93.02,
    tolerance: 0.005,
    hint: '12000 / 129, rounded to 2 decimal places.',
    explain: '12,000 / 129 = 93.023..., which rounds to 93.02.',
  },
  'l4-py-none': {
    type: 'choice',
    q: 'What does a function give back if it has no return line?',
    options: ['None', '0', 'An error', 'The last line printed'],
    answer: 'None',
    hint: 'Python has a special value meaning "nothing".',
    explain: 'Without return, a function hands back None.',
  },

  // Why visualize
  'l4-why-explore': {
    type: 'choice',
    q: 'You make twenty quick histograms to check every column for strange values. Is that exploring or explaining?',
    options: ['Exploring', 'Explaining'],
    answer: 'Exploring',
    hint: 'Who are the charts for?',
    explain: 'They are quick charts for you, the analyst, to find problems: exploring.',
  },
  'l4-why-anscombe': {
    type: 'choice',
    q: 'What does Anscombe\'s quartet teach us?',
    options: [
      'Datasets with the same summary numbers can look completely different, so always plot',
      'The mean is always the best summary',
      'Scatter charts are misleading',
      'Four datasets are needed for any analysis',
    ],
    answer: 'Datasets with the same summary numbers can look completely different, so always plot',
    hint: 'Same mean, variance and correlation, but what about the pictures?',
    explain: 'Same numbers, four different stories. Summary numbers can hide the pattern.',
  },

  // Planning
  'l4-plan-message': {
    type: 'choice',
    q: 'Which of these is a real chart message?',
    options: ['Kilimani rents rose 12% while wages stayed flat', 'Rent data', 'Chart of rents', 'Rent by estate 2020-2025'],
    answer: 'Kilimani rents rose 12% while wages stayed flat',
    hint: 'A message is a full sentence with a finding and a number.',
    explain: 'The others are topics. A message tells the reader what to notice.',
  },
  'l4-plan-time': {
    type: 'choice',
    q: 'Where should time go on a chart?',
    options: ['Along the horizontal axis, left to right', 'Along the vertical axis, top to bottom', 'In the legend', 'Anywhere, it does not matter'],
    answer: 'Along the horizontal axis, left to right',
    hint: 'How do we read a timeline?',
    explain: 'Readers expect time to run left to right.',
  },

  // Design and colour
  'l4-design-focus': {
    type: 'choice',
    q: 'You want readers to notice Westlands in a bar chart of 7 estates. What is the best design?',
    options: [
      'Make every bar grey and Westlands red',
      'Give every bar a different bright colour',
      'Make the Westlands bar 3D',
      'Add a thick border around the whole chart',
    ],
    answer: 'Make every bar grey and Westlands red',
    hint: 'Preattentive attributes: one colour that stands out.',
    explain: 'Grey everything, then colour only the message. The eye finds it instantly.',
  },
  'l4-design-diverging': {
    type: 'choice',
    q: 'You are mapping rainfall above and below the long-term average. Which colour scheme fits?',
    options: ['Diverging', 'Sequential', 'Categorical', 'Rainbow'],
    answer: 'Diverging',
    hint: 'There is a meaningful midpoint: the average.',
    explain: 'Diverging: two hues meeting at a neutral colour for "average".',
  },
  'l4-design-cvd': {
    type: 'choice',
    q: 'Which colour pair is safest for colour-blind readers?',
    options: ['Blue and orange', 'Red and green', 'Green and brown', 'Red and brown'],
    answer: 'Blue and orange',
    hint: 'The most common colour-vision deficiency mixes up red and green.',
    explain: 'Blue and orange stay distinct for most colour-blind readers.',
  },

  // Truth
  'l4-truth-map': {
    type: 'choice',
    q: 'A county map coloured by the raw number of malaria cases mostly shows...',
    options: ['Where most people live', 'Where malaria risk is highest', 'Where clinics are best', 'Nothing useful'],
    answer: 'Where most people live',
    hint: 'Big populations have more of everything.',
    explain: 'Show rates per 1,000 people instead, so counties of different sizes can be compared.',
  },

  // Activity and exit
  'l4-act-share': {
    type: 'number',
    q: 'Kiosk sales: Mon 4,200, Tue 3,900, Wed 4,100, Thu 3,800, Fri 6,500, Sat 7,900, Sun 5,200. What percentage of the week\'s sales came Friday to Sunday? (nearest whole number)',
    answer: 55,
    tolerance: 0.5,
    hint: 'Friday to Sunday is 19,600. The week is 35,600.',
    explain: '19,600 / 35,600 = 55%, so a fair title is "Friday to Sunday brings in over half of weekly sales".',
  },
  'l4-exit-axis': {
    type: 'choice',
    q: 'A bar chart\'s axis starts at 95. What is wrong?',
    options: [
      'Bar length no longer matches the value, so small differences look huge',
      'Nothing, it zooms in on the detail',
      'It should start at 100',
      'Bars should be horizontal',
    ],
    answer: 'Bar length no longer matches the value, so small differences look huge',
    hint: 'What does a bar\'s length stand for?',
    explain: 'Bars must start at zero. Line charts can start elsewhere if the axis is clearly labelled.',
  },
}

const ids = (prefix) => Object.keys(checks).filter((k) => k.startsWith(prefix))

export default {
  number: 4,
  checks,
  games: {
    [CHART_ID]: { name: 'Which Chart?', max: chartQuestions.length, pass: 10, xpPerPoint: 3 },
    [PROBLEM_ID]: { name: 'Spot the Problem', max: problemRounds.length, pass: 4, xpPerPoint: 6 },
  },
  core: ['Communication and collaboration', 'Creativity and imagination', 'Digital literacy'],
  values: ['Integrity', 'Respect for the audience'],
  outcomes: [
    { id: 'l4-o1', text: 'I can write and call a Python function with parameters, defaults and return.', evidence: ids('l4-py-') },
    { id: 'l4-o2', text: 'I can tell exploring from explaining and plan a chart before coding it.', evidence: [...ids('l4-why-'), ...ids('l4-plan-')] },
    { id: 'l4-o3', text: 'I can choose the right chart for a question, or a table when exact values matter.', evidence: [CHART_ID] },
    { id: 'l4-o4', text: 'I can design a clear chart with purposeful colour and a takeaway title.', evidence: [...ids('l4-design-'), 'l4-act-share'] },
    { id: 'l4-o5', text: 'I can spot and fix misleading charts.', evidence: [PROBLEM_ID, 'l4-truth-map', 'l4-exit-axis'] },
  ],
  badges: [
    { id: 'function-builder', name: 'Function Builder', desc: 'Get every Lesson 4 Python check right.', rule: (s) => all(s, ids('l4-py-')) },
    { id: 'chart-chooser', name: 'Chart Chooser', desc: 'Score 12 out of 12 in Which Chart?', rule: (s) => (s.games[CHART_ID]?.best || 0) >= chartQuestions.length },
    { id: 'truth-teller', name: 'Truth Teller', desc: 'Spot every problem in one round of Spot the Problem.', rule: (s) => (s.games[PROBLEM_ID]?.best || 0) >= problemRounds.length },
    { id: 'chart-doctor', name: 'Chart Doctor', desc: 'Get every design check right.', rule: (s) => all(s, ids('l4-design-')) },
  ],
}
