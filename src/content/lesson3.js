// Lesson 3 content: edit this file to change what the page says.
//
// Each section has:
//   id     - used for the agenda links (letters and dashes only)
//   time   - shown on the agenda card
//   label  - the small red line above the heading
//   title  - the heading; the part in `highlight` is shown in red
//   blocks - the content, in order. Block types:
//     { type: 'heading', text: '...' }                 a sub-heading inside a section
//     { type: 'p', text: '...' }                       a paragraph
//     { type: 'steps', items: [{ title, text }, ...] } a numbered list with red number circles
//     { type: 'list', items: ['...', '...'] }          a bullet list
//     { type: 'note', text: '...' }                    a red callout box
//     { type: 'code', label: 'file.py', code: `...` }  a code box with a Copy button
//     { type: 'table', head: [...], rows: [[...], ...] }
//     { type: 'image', src: '/lessons/...', alt: '...' }
//     { type: 'task', title: '...', text: '...', answer: '...' }  practice box; answer is hidden until clicked
//     { type: 'answerCode', label: '...', code: `...` } code shown only after clicking "Show answer"

export const lesson = {
  number: 3,
  title: 'MCTs and MoVs',
  highlight: 'on Real Data',
  duration: '1 HOUR 50 MINUTES',
  intro:
    '20 minutes of Python (pandas and CSV files), then 1.5 hours finding the centre and spread of real data: the 2019 Kenya census for all 47 counties.',
  downloads: [
    { label: 'Class notebook (.ipynb)', href: '/lessons/lesson3/Lesson3_MCTs_MoVs_Real_Data.ipynb' },
    { label: 'households.csv', href: '/lessons/lesson3/households.csv' },
    { label: 'gender.csv', href: '/lessons/lesson3/gender.csv' },
    { label: 'crops.csv', href: '/lessons/lesson3/crops.csv' },
  ],
  downloadsNote: 'Put the CSV files in a folder called data next to the notebook to work offline.',
  source:
    'Data: Kenya National Bureau of Statistics, 2019 Kenya Population and Housing Census, via the TidyTuesday project (github.com/rfordatascience/tidytuesday, 2021-01-19).',
}

export const sections = [
  {
    id: 'python',
    time: '0:00–0:20 · Python',
    label: 'PYTHON · 20 MIN',
    title: 'Reading a CSV with',
    highlight: 'pandas',
    blocks: [
      { type: 'p', text: 'So far we typed data into lists by hand. Real data lives in files. A CSV (comma-separated values) file is a table saved as plain text: one row per line, columns separated by commas.' },
      { type: 'p', text: 'pandas is a library: code someone else wrote that we can use. We bring it in with import and, by convention, shorten it to pd. A table in pandas is a DataFrame; one column of it is a Series.' },
      { type: 'note', text: 'Install once, inside your activated venv: pip install pandas matplotlib jupyter' },
      {
        type: 'code',
        label: 'lesson3.py',
        code: `import pandas as pd

URL = "https://raw.githubusercontent.com/rfordatascience/tidytuesday/main/data/2021/2021-01-19/"

def load(name):
    """Read a census CSV from the local data folder if present, otherwise from the internet."""
    try:
        return pd.read_csv(f"data/{name}.csv")
    except FileNotFoundError:
        return pd.read_csv(URL + f"{name}.csv")

households = load("households")
print(households.head())`,
      },
      {
        type: 'table',
        head: ['Command', 'What it tells you'],
        rows: [
          ['df.head()', 'The first 5 rows'],
          ['df.shape', '(number of rows, number of columns)'],
          ['df.columns', 'The column names'],
          ['df.dtypes', 'The type of each column'],
          ['df["Column"]', 'One column, as a Series'],
        ],
      },
      {
        type: 'code',
        label: 'lesson3.py',
        code: `print("Shape:", households.shape)
print("Columns:", list(households.columns))

pop = households["Population"]
print("Largest:", pop.max())     # notice anything odd? We come back to this
print("Smallest:", pop.min())`,
      },
      {
        type: 'task',
        title: 'Practice question (8 min)',
        text: 'Load the gender table with load("gender"). Print how many rows and columns it has, its column names, and the largest value in the Female column.',
        answer: '(48, 5): 47 counties plus a total row. Columns: County, Male, Female, Intersex, Total. The largest Female value is 24,014,716, which is the national total row, not a county. Watch for it in the next part.',
      },
      {
        type: 'answerCode',
        label: 'answer.py',
        code: `gender = load("gender")
print(gender.shape)
print(list(gender.columns))
print(gender["Female"].max())`,
      },
    ],
  },
  {
    id: 'clean',
    time: '0:20–0:30',
    label: 'LESSON · 10 MIN',
    title: 'Meet the data,',
    highlight: 'and clean it',
    blocks: [
      { type: 'p', text: 'Each row is one of Kenya\'s 47 counties, with its population, number of households and average household size. Look closely and you find two problems.' },
      {
        type: 'list',
        items: [
          'A total row: the first row is all of Kenya, not a county. Leave it in and every statistic is wrong.',
          'Hidden spaces after the county names ("Mombasa   "). They make households["County"] == "Mombasa" fail.',
        ],
      },
      {
        type: 'code',
        label: 'lesson3.py',
        code: `print("Mean WITH the total row:   ", round(households["Population"].mean()))     # 1967220
print("Mean WITHOUT the total row:", round(households["Population"].iloc[1:].mean()))  # 1004538`,
      },
      { type: 'note', text: 'One row nearly doubles the mean, from about 1.0 million to about 2.0 million. Always look at your data before you summarise it.' },
      {
        type: 'code',
        label: 'lesson3.py',
        code: `households["County"] = households["County"].str.strip()         # remove hidden spaces
counties = households[households["County"] != "Kenya"].copy()   # drop the total row
print(counties.shape)   # (47, 4)`,
      },
      { type: 'p', text: 'This table counts people living in households (47.2 million), slightly fewer than the census headline of 47.6 million. People in institutions, travellers and people without a home on census night are not included. Always check what a table counts before comparing it with another.' },
    ],
  },
  {
    id: 'mct',
    time: '0:30–0:50',
    label: 'LESSON · 20 MIN',
    title: 'Measures of central tendency',
    highlight: 'in pandas',
    blocks: [
      {
        type: 'table',
        head: ['Measure', 'pandas', 'statistics module'],
        rows: [
          ['Mean', 's.mean()', 'statistics.mean(x)'],
          ['Median', 's.median()', 'statistics.median(x)'],
          ['Mode', 's.mode() (returns all modes)', 'statistics.mode(x)'],
        ],
      },
      {
        type: 'code',
        label: 'lesson3.py',
        code: `pop = counties["Population"]
print("Mean:  ", round(pop.mean()))    # 1004538
print("Median:", pop.median())         # 886856.0

print(counties.sort_values("Population", ascending=False).head(5)[["County", "Population"]])
print((pop > pop.mean()).sum(), "of 47 counties are above the mean")   # 18
print("Skewness:", round(pop.skew(), 2))                               # 2.77`,
      },
      { type: 'note', text: 'The mean is about 118,000 higher than the median, so county population is right-skewed. Nairobi (4.3 million), Kiambu and Nakuru pull the mean up, and only 18 of 47 counties are above the "average". For a typical county, use the median.' },
      {
        type: 'code',
        label: 'lesson3.py',
        code: `size = counties["AverageHouseholdSize"]
print("Mean:  ", round(size.mean(), 2))   # 4.23
print("Median:", size.median())           # 4.3
print("Mode:  ", size.mode().tolist())    # [3.5]

smallest = counties.loc[size.idxmin()]
largest = counties.loc[size.idxmax()]
print("Smallest:", smallest["County"], smallest["AverageHouseholdSize"])   # NairobiCity 2.9
print("Largest: ", largest["County"], largest["AverageHouseholdSize"])     # Mandera 6.9`,
      },
      { type: 'p', text: 'Household size has a mean of 4.23 and a median of 4.3, so it is roughly symmetric. With decimal data like this, the mode is rarely the most useful summary.' },
    ],
  },
  {
    id: 'mov',
    time: '0:50–1:15',
    label: 'LESSON · 25 MIN',
    title: 'Measures of variation',
    highlight: 'and outliers',
    blocks: [
      {
        type: 'table',
        head: ['Measure', 'pandas'],
        rows: [
          ['Range', 's.max() - s.min()'],
          ['Variance (sample, n - 1)', 's.var()'],
          ['Standard deviation (sample)', 's.std()'],
          ['Quartiles', 's.quantile([0.25, 0.5, 0.75])'],
          ['IQR', 's.quantile(0.75) - s.quantile(0.25)'],
          ['Everything at once', 's.describe()'],
        ],
      },
      {
        type: 'code',
        label: 'lesson3.py',
        code: `print("Range:", pop.max() - pop.min())     # 4195171
print("SD:", round(pop.std()))              # 685504
q1, q3 = pop.quantile([0.25, 0.75])
print("IQR:", q3 - q1)                      # 541878.5

print(counties[["Population", "NumberOfHouseholds", "AverageHouseholdSize"]].describe().round(2))`,
      },
      { type: 'p', text: 'The IQR rule: a value is an outlier if it lies more than 1.5 x IQR below Q1 or above Q3.' },
      {
        type: 'code',
        label: 'lesson3.py',
        code: `def iqr_outliers(df, column):
    """Return the rows whose value in column is outside the 1.5 x IQR fences."""
    q1, q3 = df[column].quantile([0.25, 0.75])
    iqr = q3 - q1
    low, high = q1 - 1.5 * iqr, q3 + 1.5 * iqr
    return df[(df[column] < low) | (df[column] > high)][["County", column]]

print(iqr_outliers(counties, "Population"))            # Kiambu, Nakuru, NairobiCity
print(iqr_outliers(counties, "AverageHouseholdSize"))  # Mandera`,
      },
      { type: 'image', src: '/lessons/diagrams/l3_fences.png', alt: 'Box plot of average household size with the IQR fences at 1.78 and 6.38 and Mandera at 6.9 marked as an outlier' },
      { type: 'p', text: 'Which varies more: population (SD about 685,000 people) or household size (SD about 0.88 people)? We cannot compare them directly because the units and scales differ. The coefficient of variation (CV) is the SD as a percentage of the mean, so it has no units.' },
      {
        type: 'code',
        label: 'lesson3.py',
        code: `def cv(s):
    """Coefficient of variation, as a percentage."""
    return s.std() / s.mean() * 100

print("CV of population:    ", round(cv(pop), 1), "%")    # 68.2
print("CV of household size:", round(cv(size), 1), "%")   # 20.9`,
      },
      { type: 'note', text: 'Counties differ hugely in how many people they have (CV about 68%), but much less in how those people live together (CV about 21%).' },
      { type: 'image', src: '/lessons/lesson3/spread.png', alt: 'Histogram of county population with the mean right of the median, and a box plot of household size with Mandera as an outlier' },
      {
        type: 'code',
        label: 'lesson3.py',
        code: `import matplotlib.pyplot as plt

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(11, 3.5))
ax1.hist(pop / 1_000_000, bins=15, color="#9ca3af", edgecolor="white")
ax1.axvline(pop.mean() / 1_000_000, color="#dc2626", lw=2, label="mean")
ax1.axvline(pop.median() / 1_000_000, color="#2563eb", lw=2, ls="--", label="median")
ax1.set_title("County population is right-skewed", loc="left", fontweight="bold")
ax1.set_xlabel("Population (millions)")
ax1.legend(frameon=False)

ax2.boxplot(size)
ax2.set_title("Household size: one outlier (Mandera)", loc="left", fontweight="bold")
ax2.set_ylabel("Average household size (people)")
ax2.set_xticks([])

for ax in (ax1, ax2):
    ax.spines[["top", "right"]].set_visible(False)
plt.tight_layout()
plt.show()`,
      },
    ],
  },
  {
    id: 'groups',
    time: '1:15–1:30',
    label: 'LESSON · 15 MIN',
    title: 'Comparing groups with',
    highlight: 'groupby',
    blocks: [
      { type: 'p', text: 'Do some parts of Kenya have bigger households? We group counties by former province. These are no longer official units since the 2010 constitution, but they are a familiar way to group nearby counties. The rows are in county-code order (1 Mombasa to 47 Nairobi), and each province is a block of codes.' },
      {
        type: 'code',
        label: 'lesson3.py',
        code: `region_sizes = {
    "Coast": 6, "North Eastern": 3, "Eastern": 8, "Central": 5,
    "Rift Valley": 14, "Western": 4, "Nyanza": 6, "Nairobi": 1,
}
counties["Region"] = [region for region, n in region_sizes.items() for _ in range(n)]

by_region = (
    counties.groupby("Region")["AverageHouseholdSize"]
    .agg(["count", "mean", "median", "std", "min", "max"])
    .round(2)
    .sort_values("mean")
)
print(by_region)`,
      },
      {
        type: 'table',
        head: ['Region', 'Counties', 'Mean', 'Median', 'SD', 'Min', 'Max'],
        rows: [
          ['Nairobi', '1', '2.90', '2.90', 'NaN', '2.9', '2.9'],
          ['Central', '5', '3.16', '3.00', '0.23', '3.0', '3.5'],
          ['Eastern', '8', '4.09', '3.80', '0.82', '3.3', '5.8'],
          ['Coast', '6', '4.12', '4.15', '0.78', '3.1', '5.0'],
          ['Nyanza', '6', '4.12', '4.05', '0.29', '3.8', '4.6'],
          ['Western', '4', '4.38', '4.40', '0.22', '4.1', '4.6'],
          ['Rift Valley', '14', '4.41', '4.45', '0.66', '3.4', '5.6'],
          ['North Eastern', '3', '6.30', '6.10', '0.53', '5.9', '6.9'],
        ],
      },
      {
        type: 'list',
        items: [
          'North Eastern (Garissa, Wajir, Mandera) has by far the largest households: a mean of 6.3 people.',
          'Central and Nairobi have the smallest, around 3 people.',
          'Eastern has the biggest spread (SD 0.82): it mixes Embu (3.3) with Marsabit (5.8). One mean hides very different counties.',
          'Nairobi\'s SD is NaN (not a number): a group with one county has no spread to measure. Sample SD needs at least two values.',
        ],
      },
    ],
  },
  {
    id: 'meaning',
    time: '1:30–1:40',
    label: 'LESSON · 10 MIN',
    title: 'What the numbers',
    highlight: 'mean',
    blocks: [
      { type: 'p', text: 'Discuss in pairs, then share.' },
      {
        type: 'task',
        title: 'A ministry plans school and clinic capacity using "the average county population". Why is that risky?',
        text: '',
        answer: 'The mean is pulled up by Nairobi, Kiambu and Nakuru, and 29 of 47 counties are below it. Use the median for a typical county, and plan the three outliers separately.',
      },
      {
        type: 'task',
        title: 'A housing programme designs one standard house for "the average household of about 4 people". Who does that fail?',
        text: '',
        answer: 'North Eastern households average over 6 people; Nairobi and Central under 3.5. Check the spread by region, not just the national mean.',
      },
      {
        type: 'task',
        title: 'Why did we need the CV to compare population and household size?',
        text: '',
        answer: 'They are in different units and on very different scales; the CV puts both on a percentage scale.',
      },
    ],
  },
  {
    id: 'activity',
    time: '1:40–1:48',
    label: 'LESSON · 8 MIN',
    title: 'Class activity:',
    highlight: 'sex ratio by county',
    blocks: [
      { type: 'p', text: 'The sex ratio is the number of males per 100 females. 100 means equal numbers; above 100 means more males.' },
      {
        type: 'list',
        items: [
          'Load the gender table, strip spaces from County and drop the Total row.',
          'Create a SexRatio column: Male / Female * 100.',
          'Find the mean, median, SD and IQR of SexRatio.',
          'Use iqr_outliers to find the outlier counties. What do most of them have in common?',
        ],
      },
      {
        type: 'task',
        title: 'Answer check',
        text: '',
        answer: 'Mean 99.2, median 98.7, SD 6.2, IQR 4.9: most counties have slightly more females than males. The outliers are Garissa (about 120), Wajir, Marsabit, Lamu and Isiolo, all above 100 and mostly arid and semi-arid northern and coastal counties. Possible reasons to discuss as questions, not conclusions: male migration for work, pastoralist livelihoods, security deployments.',
      },
      {
        type: 'answerCode',
        label: 'answer.py',
        code: `gender = load("gender")
gender["County"] = gender["County"].str.strip()
g = gender[gender["County"] != "Total"].copy()
g["SexRatio"] = g["Male"] / g["Female"] * 100

r = g["SexRatio"]
q1, q3 = r.quantile([0.25, 0.75])
print(round(r.mean(), 1), round(r.median(), 1), round(r.std(), 1), round(q3 - q1, 1))
print(iqr_outliers(g, "SexRatio").round(1))`,
      },
    ],
  },
  {
    id: 'wrap',
    time: '1:48–1:50',
    label: 'WRAP-UP · 2 MIN',
    title: 'Exit',
    highlight: 'questions',
    blocks: [
      { type: 'task', title: 'Why did the mean population almost double before we cleaned the data?', text: '', answer: 'The first row was the national total, the sum of all 47 counties, which dragged the mean up.' },
      { type: 'task', title: 'The mean county population is higher than the median. What does that tell you?', text: '', answer: 'The data is right-skewed: a few very large counties pull the mean above the middle.' },
      { type: 'task', title: 'Why can\'t we compare the SD of population with the SD of household size directly?', text: '', answer: 'They are in different units and on very different scales. Use the coefficient of variation.' },
      { type: 'note', text: 'Homework: load the crops table, pick one crop, drop the total row and the missing values (dropna). Find the mean, median, SD and IQR of farming households growing it, and list the outlier counties. Write two sentences on what you found.' },
    ],
  },
]
