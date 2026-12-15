// Lesson 3 game content: MCTs and MoVs on real census data
const all = (s, list) => list.every((id) => (s.solved[id]?.xp || 0) > 0)

export const HUNTER_ID = 'l3-game-hunter'

export const checks = {
  // Python: pandas and CSV
  'l3-py-rows': {
    type: 'number',
    q: 'gender = load("gender"). gender.shape is (48, 5). How many rows does the table have?',
    answer: 48,
    hint: 'shape gives (rows, columns).',
    explain: '48 rows: 47 counties plus one total row.',
  },
  'l3-py-col': {
    type: 'choice',
    q: 'How do you select just the Female column from the gender DataFrame?',
    options: ['gender["Female"]', 'gender.Female()', 'select Female from gender', 'gender[Female]'],
    answer: 'gender["Female"]',
    hint: 'Square brackets with the column name in quotes.',
    explain: 'df["Column"] gives you one column as a Series.',
  },

  // Meet and clean the data
  'l3-clean-why': {
    type: 'choice',
    q: 'Before cleaning, the mean county population was about 2.0 million. After cleaning, about 1.0 million. Why?',
    options: ['The first row was the national total, not a county', 'Nairobi was counted twice', 'pandas rounds numbers', 'Some counties had missing values'],
    answer: 'The first row was the national total, not a county',
    hint: 'Look at the first row of the table.',
    explain: 'The "Kenya" row is the sum of all 47 counties, so it dragged the mean up.',
  },
  'l3-clean-strip': {
    type: 'choice',
    q: 'What does households["County"].str.strip() fix?',
    options: ['Hidden spaces before and after the county names', 'Spelling mistakes', 'Missing counties', 'Duplicate rows'],
    answer: 'Hidden spaces before and after the county names',
    hint: 'Remember "Mombasa   ".',
    explain: 'strip() removes spaces at the start and end, so "Mombasa   " becomes "Mombasa".',
  },

  // MCTs in pandas
  'l3-mct-above': {
    type: 'number',
    q: 'How many of the 47 counties have a population above the mean? Use (pop > pop.mean()).sum()',
    answer: 18,
    hint: 'Run the line in your notebook.',
    explain: 'Only 18 of 47. The big counties pull the mean above most of them.',
  },
  'l3-mct-shape': {
    type: 'choice',
    q: 'Mean county population is 1,004,538 and the median is 886,856. What shape is the data?',
    options: ['Right-skewed', 'Left-skewed', 'Symmetric'],
    answer: 'Right-skewed',
    hint: 'The mean is above the median.',
    explain: 'A few very large counties (Nairobi, Kiambu, Nakuru) pull the mean to the right.',
  },

  // MoVs and outliers
  'l3-mov-fence': {
    type: 'choice',
    q: 'By the IQR rule, a value is a high outlier if it is above...',
    options: ['Q3 + 1.5 x IQR', 'Q3 + IQR', 'the mean + 1.5', 'the maximum'],
    answer: 'Q3 + 1.5 x IQR',
    hint: 'The fence is one and a half box-lengths past the box.',
    explain: 'Upper fence = Q3 + 1.5 x IQR; lower fence = Q1 - 1.5 x IQR.',
  },
  'l3-mov-cv': {
    type: 'choice',
    q: 'CV of county population is about 68%. CV of household size is about 21%. What does that tell you?',
    options: [
      'Counties differ much more in population than in household size',
      'Household size varies more than population',
      'You cannot compare them',
      'Population has more outliers, so the CV is wrong',
    ],
    answer: 'Counties differ much more in population than in household size',
    hint: 'The CV is spread as a percentage of the mean, so different units can be compared.',
    explain: 'A larger CV means more variation relative to the average.',
  },

  // groupby
  'l3-grp-largest': {
    type: 'choice',
    q: 'Grouped by former province, which region has the largest average household size?',
    options: ['North Eastern', 'Nairobi', 'Central', 'Western'],
    answer: 'North Eastern',
    hint: 'Look at the bottom of the sorted groupby table.',
    explain: 'North Eastern averages 6.3 people per household; Nairobi and Central are around 3.',
  },
  'l3-grp-nan': {
    type: 'choice',
    q: 'Why is the standard deviation for the Nairobi group NaN?',
    options: ['The group has only one county', 'Nairobi has missing data', 'pandas cannot handle large numbers', 'Nairobi is an outlier'],
    answer: 'The group has only one county',
    hint: 'How much spread can one value have?',
    explain: 'Sample SD divides by n - 1. With one value that is 0, so the answer is undefined.',
  },

  // What the numbers mean
  'l3-mean-plan': {
    type: 'choice',
    q: 'A ministry wants to plan for "a typical county". Which number should it use?',
    options: ['The median population', 'The mean population', 'The largest county', 'The total population / 47'],
    answer: 'The median population',
    hint: 'The data is right-skewed.',
    explain: 'The mean is pulled up by three outlier counties; 29 of 47 counties are below it.',
  },
  'l3-mean-house': {
    type: 'choice',
    q: 'A programme designs one standard house for "the average household of about 4 people". Who does it serve worst?',
    options: [
      'Families in North Eastern, who average over 6 people',
      'Nobody, 4 is the average',
      'Only Nairobi families',
      'Only families with exactly 4 people',
    ],
    answer: 'Families in North Eastern, who average over 6 people',
    hint: 'Look at the spread between regions, not just the national mean.',
    explain: 'One mean hides big regional differences: about 3 in Central and Nairobi, over 6 in North Eastern.',
  },

  // Activity: sex ratio
  'l3-act-mean': {
    type: 'number',
    q: 'Sex ratio = Male / Female * 100. What is the mean sex ratio across the 47 counties? (1 decimal place)',
    answer: 99.2,
    tolerance: 0.06,
    hint: 'g["SexRatio"].mean()',
    explain: 'About 99.2: on average slightly fewer males than females.',
  },
  'l3-act-median': {
    type: 'number',
    q: 'What is the median sex ratio? (1 decimal place)',
    answer: 98.7,
    tolerance: 0.06,
    hint: 'g["SexRatio"].median()',
    explain: 'About 98.7.',
  },
  'l3-act-count': {
    type: 'number',
    q: 'How many counties are sex-ratio outliers by the IQR rule?',
    answer: 5,
    hint: 'len(iqr_outliers(g, "SexRatio"))',
    explain: 'Five: Lamu, Garissa, Wajir, Marsabit and Isiolo.',
  },
  'l3-act-side': {
    type: 'choice',
    q: 'What do the sex-ratio outliers have in common?',
    options: ['They are all above 100: more males than females', 'They are all below 100', 'They are all in Western', 'They are the largest counties'],
    answer: 'They are all above 100: more males than females',
    hint: 'Look at the values, not the names.',
    explain: 'All five are above the upper fence. Ask why, for example work migration or pastoralist livelihoods, rather than guessing.',
  },
}

const ids = (prefix) => Object.keys(checks).filter((k) => k.startsWith(prefix))

export default {
  number: 3,
  checks,
  games: {
    [HUNTER_ID]: { name: 'Outlier Hunter', max: 9, pass: 7, xpPerPoint: 4 },
  },
  core: ['Digital literacy', 'Critical thinking and problem solving', 'Citizenship'],
  values: ['Integrity', 'Responsibility'],
  outcomes: [
    { id: 'l3-o1', text: 'I can load a CSV file with pandas and inspect it.', evidence: ids('l3-py-') },
    { id: 'l3-o2', text: 'I can spot and fix problems in real data before summarising it.', evidence: ids('l3-clean-') },
    { id: 'l3-o3', text: 'I can find the centre, spread and outliers of real data in pandas.', evidence: [...ids('l3-mct-'), ...ids('l3-mov-'), HUNTER_ID] },
    { id: 'l3-o4', text: 'I can compare groups with groupby and explain what the numbers mean for real decisions.', evidence: [...ids('l3-grp-'), ...ids('l3-mean-'), ...ids('l3-act-')] },
  ],
  badges: [
    { id: 'data-cleaner', name: 'Data Cleaner', desc: 'Catch the total row and the hidden spaces.', rule: (s) => all(s, ids('l3-clean-')) },
    { id: 'outlier-hunter', name: 'Outlier Hunter', desc: 'Find all 9 census outliers with no wrong picks.', rule: (s) => (s.games[HUNTER_ID]?.best || 0) >= 9 },
    { id: 'county-analyst', name: 'County Analyst', desc: 'Get every groupby and interpretation check right.', rule: (s) => all(s, [...ids('l3-grp-'), ...ids('l3-mean-')]) },
  ],
}
