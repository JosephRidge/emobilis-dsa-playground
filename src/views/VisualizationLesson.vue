<template>
  <div class="max-w-5xl mx-auto px-4 py-8">
    <nav class="text-sm text-gray-500 pt-4">
      <RouterLink to="/basics" class="hover:text-red-600">Basics</RouterLink>
      <span class="mx-2">/</span>
      <span class="text-gray-800 font-medium">Lesson 4</span>
    </nav>
    <XpBar :lesson="4" />
    <ToastStack />

    <!-- Hero -->
    <section class="py-12">
      <span class="text-red-600 text-sm tracking-wider">LESSON 4 · 1 HOUR 50 MINUTES</span>
      <h2 class="text-4xl lg:text-5xl font-black text-gray-900 leading-tight my-4">
        Data Visualization: <span class="text-red-600">Theory and Practice</span>
      </h2>
      <p class="text-xl text-gray-600 leading-relaxed mb-6">
        20 minutes of Python (functions), then 1.5 hours on planning a chart before coding it,
        picking the right chart for a question, and turning a cluttered default chart into a clear,
        honest one.
      </p>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <a
          v-for="s in agenda"
          :key="s.id"
          :href="'#' + s.id"
          class="rounded-xl border border-gray-200 bg-gray-50 p-4 hover:border-red-400 hover:bg-red-50 transition-all"
        >
          <p class="text-xs text-red-600 font-semibold">{{ s.time }}</p>
          <p class="font-bold text-gray-800">{{ s.title }}</p>
        </a>
      </div>
      <div class="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl mt-6">
        <p class="text-gray-700">
          <strong class="text-red-600">Big idea:</strong> a chart is an argument. Decide what you want
          to say and who you are saying it to, then draw only what supports that.
        </p>
      </div>
      <p class="text-gray-600 text-sm mt-4">
        You need an activated venv with
        <code class="bg-gray-100 px-1 rounded">pip install matplotlib pandas seaborn</code>
      </p>
      <OutcomeList :lesson="4" />
    </section>

    <!-- Python -->
    <section id="python" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">PYTHON · 20 MIN</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">Functions</h3>
      <p class="text-gray-700 mb-4">
        A function is a recipe with a name: write the steps once, then reuse them by calling the name.
        It has four parts:
      </p>
      <ul class="list-disc pl-6 space-y-1 text-gray-700 mb-4">
        <li><code>def</code> and a name: "here is a new recipe"</li>
        <li>parameters in brackets: the ingredients it needs</li>
        <li>an indented body: the steps</li>
        <li><code>return</code>: what it hands back (without it, you get <code>None</code>)</li>
      </ul>
      <CodeBlock :code="fnCode" label="functions.py" />
      <p class="text-gray-700">
        <code>days=5</code> is a <strong>default value</strong>, used when the caller leaves it out.
        Now build the helper we reuse on every chart today:
      </p>
      <CodeBlock :code="cleanChartCode" label="functions.py" />

      <div class="bg-gray-50 rounded-2xl p-5 border border-gray-200">
        <p class="font-bold text-gray-800 mb-1">Practice question (8 min)</p>
        <p class="text-gray-700">
          Write <code>kes_to_usd(amount, rate=129)</code> that converts Kenyan shillings to US dollars,
          rounded to 2 decimal places. Call it on KSh 500, 12,000 and 250,000, then once with a
          different rate. (129 is a placeholder rate for practice.)
        </p>
      </div>
      <div class="mt-10 mb-4">
        <p class="text-xs text-red-600 font-semibold tracking-wider">PYTHON · EARN XP</p>
        <h4 class="text-xl font-bold text-gray-800">Check yourself</h4>
      </div>
      <QuizCheck id="l4-py-call" />
      <QuizCheck id="l4-py-default" />
      <QuizCheck id="l4-py-usd" />
      <QuizCheck id="l4-py-none" />
      <button class="text-sm text-red-600 font-semibold" @click="show.py = !show.py">
        {{ show.py ? 'Hide the full practice code' : 'Show the full practice code' }}
      </button>
      <CodeBlock v-if="show.py" :code="practiceAnswer" label="answer.py" />
    </section>

    <!-- Why visualize -->
    <section id="why" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">LESSON · 10 MIN</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">
        Why visualize: <span class="text-red-600">exploring vs explaining</span>
      </h3>
      <p class="text-gray-700 mb-4">We visualize for two different jobs, and the job decides how much polish a chart needs.</p>
      <SimpleTable :head="['', 'Exploring', 'Explaining']" :rows="exploreRows" />

      <h4 class="text-xl font-bold text-gray-800 mt-8 mb-2">Why not just use the numbers?</h4>
      <p class="text-gray-700 mb-3">
        <strong>Anscombe's quartet</strong> (Francis Anscombe, 1973): four datasets of 11 points
        each. All four have a mean x of 9, a mean y of 7.50, a variance of x of 11, a variance of y
        of about 4.12, and a correlation of about 0.82. Plotted, they tell four different stories.
      </p>
      <img src="/lessons/anscombe.png" alt="Four scatter plots with the same fitted line but very different patterns" class="w-full rounded-xl border border-gray-200" />
      <p class="text-gray-600 text-sm mt-3">
        Teaching move: show the summary numbers first and ask "Are these four datasets the same?"
        Then reveal the plots.
      </p>
      <CodeBlock :code="anscombeCode" label="anscombe.py" />

      <div class="mt-10 mb-4">
        <p class="text-xs text-red-600 font-semibold tracking-wider">EARN XP</p>
        <h4 class="text-xl font-bold text-gray-800">Check yourself</h4>
      </div>
      <QuizCheck id="l4-why-explore" />
      <QuizCheck id="l4-why-anscombe" />
    </section>

    <!-- Planning -->
    <section id="plan" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">LESSON · 15 MIN</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">
        Types of data and <span class="text-red-600">the planning sheet</span>
      </h3>
      <SimpleTable :head="['Data type', 'What it is', 'Example', 'On a chart it becomes']" :rows="dataTypeRows" />
      <ul class="list-disc pl-6 space-y-1 text-gray-700 my-6">
        <li>Time always runs left to right.</li>
        <li>Unordered categories with long names read best as horizontal bars, sorted by value.</li>
        <li>Ordered categories (grades, age bands, days) keep their natural order.</li>
      </ul>

      <h4 class="text-xl font-bold text-gray-800 mb-3">Answer these six questions before writing any code</h4>
      <img src="/lessons/diagrams/l4_planning.png" alt="Six planning questions in order: explore or explain, the one message, kind of question, type of data, audience, where it will be seen, then choose the chart" class="w-full rounded-xl border border-gray-200 bg-white " />

      <div class="bg-gray-50 rounded-2xl p-5 border border-gray-200 mt-6">
        <p class="font-bold text-gray-800 mb-1">Class exercise (5 min)</p>
        <p class="text-gray-700">
          Fill in all six answers, without drawing: "The county health office wants to show the MCA
          committee that clinic visits for malaria rise every long rains season."
        </p>
        <button class="mt-3 text-sm text-red-600 font-semibold" @click="show.plan = !show.plan">
          {{ show.plan ? 'Hide sample answers' : 'Show sample answers' }}
        </button>
        <p v-if="show.plan" class="text-gray-700 text-sm mt-2">
          1. Explaining. 2. "Malaria visits rise sharply during the long rains each year" (you need
          the data to put a number on it). 3. Change over time. 4. Time series, quantitative. 5. A
          non-technical committee approving a budget. 6. A projected slide: big text, thick lines.
        </p>
      </div>
      <QuizCheck id="l4-plan-message" />
      <QuizCheck id="l4-plan-time" />
    </section>

    <!-- Choosing -->
    <section id="choose" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">LESSON · 20 MIN</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">
        Choosing <span class="text-red-600">a chart</span>
      </h3>
      <p class="text-gray-700 mb-4">The question decides the chart. Start from what the reader needs to see.</p>
      <SimpleTable :head="['The question', 'Best first choice', 'Also works', 'matplotlib']" :rows="chartRows" mono-last />

      <div class="grid md:grid-cols-2 gap-4 my-8">
        <div class="rounded-2xl border border-gray-200 bg-gray-50 p-5">
          <p class="font-bold text-gray-800 mb-2">Use a table when readers need</p>
          <ul class="list-disc pl-5 text-sm text-gray-700 space-y-1">
            <li>exact values</li>
            <li>to look up one number</li>
            <li>to compare values in different units</li>
          </ul>
        </div>
        <div class="rounded-2xl border border-gray-200 bg-gray-50 p-5">
          <p class="font-bold text-gray-800 mb-2">Use a chart when readers need</p>
          <ul class="list-disc pl-5 text-sm text-gray-700 space-y-1">
            <li>the pattern or trend</li>
            <li>a comparison at a glance</li>
            <li>to see outliers and shape</li>
          </ul>
        </div>
      </div>

      <h4 class="text-xl font-bold text-gray-800 mb-2">Charts to avoid</h4>
      <SimpleTable :head="['Avoid', 'Why', 'Use instead']" :rows="avoidRows" />
      <p class="text-gray-700 mt-6 mb-3">
        Demo: which brand is third largest? The bar chart answers instantly; the pie chart causes
        arguments. (Made-up market shares.)
      </p>
      <img src="/lessons/pie-vs-bar.png" alt="The same market shares as a pie chart and as a sorted bar chart" class="w-full rounded-xl border border-gray-200" />
      <div class="mt-10 mb-4">
        <p class="text-xs text-red-600 font-semibold tracking-wider">GAME · EARN XP</p>
        <h4 class="text-xl font-bold text-gray-800">Play: Which Chart?</h4>
      </div>
      <WhichChart />
    </section>

    <!-- How we see + design -->
    <section id="design" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">LESSON · 20 MIN</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">
        How we see, and <span class="text-red-600">design</span>
      </h3>

      <h4 class="text-xl font-bold text-gray-800 mb-2">Three kinds of memory</h4>
      <ul class="list-disc pl-6 space-y-1 text-gray-700 mb-3">
        <li><strong>Iconic memory</strong> catches simple features such as colour and size almost instantly.</li>
        <li><strong>Short-term memory</strong> holds only about four chunks. A ten-colour legend overloads it.</li>
        <li><strong>Long-term memory</strong> keeps what is repeated or tied to a story, like a strong title.</li>
      </ul>
      <p class="text-gray-700 mb-6"><strong>Cognitive load</strong> is the mental effort a chart demands. Keep it low.</p>

      <h4 class="text-xl font-bold text-gray-800 mb-2">Preattentive attributes: what the eye sees first</h4>
      <SimpleTable :head="['Group', 'Attributes', 'Use it to']" :rows="preattentiveRows" />
      <p class="text-gray-700 mt-3 mb-6">
        People judge <strong>position on a common scale</strong> and <strong>length</strong> most
        accurately, then angle and area, and colour intensity least. That is why bars beat pies.
      </p>

      <h4 class="text-xl font-bold text-gray-800 mb-2">Gestalt principles: how we group things</h4>
      <SimpleTable :head="['Principle', 'What the brain does', 'Chart example']" :rows="gestaltRows" />

      <h4 class="text-xl font-bold text-gray-800 mt-8 mb-2">Cut the clutter (data-ink ratio)</h4>
      <p class="text-gray-700 mb-3">
        Edward Tufte's idea: of all the ink on a chart, how much shows data? Remove what doesn't help.
      </p>
      <SimpleTable :head="['Remove or soften', 'Why']" :rows="clutterRows" />

      <h4 class="text-xl font-bold text-gray-800 mt-8 mb-2">Draw attention and make it easy to read</h4>
      <ul class="list-disc pl-6 space-y-1 text-gray-700">
        <li>Make everything grey first, then colour only what the message is about.</li>
        <li>Write a <strong>takeaway title</strong>: "Fares on Route 46 rose 25% after the fuel price increase", not "Matatu fares".</li>
        <li>Label lines and bars directly instead of using a legend.</li>
        <li>Keep text horizontal: switch to horizontal bars instead of rotating labels.</li>
        <li>Sort bars by value unless the categories have a natural order.</li>
      </ul>

      <h4 class="text-xl font-bold text-gray-800 mt-8 mb-2">Colour with a job</h4>
      <p class="text-gray-700 mb-3">
        Colour has <strong>hue</strong> (red, blue), <strong>saturation</strong> (intensity) and
        <strong>luminance</strong> (lightness).
      </p>
      <SimpleTable :head="['Scheme', 'Use it for', 'Example']" :rows="colourRows" />
      <ul class="list-disc pl-6 space-y-1 text-gray-700 mt-4">
        <li>Too many colours means nothing stands out.</li>
        <li>Keep each category the same colour on every chart.</li>
        <li>Avoid relying on red versus green; about 1 in 12 men have some colour-vision deficiency. Blue and orange work better.</li>
        <li>Check: view the chart in greyscale. If the message survives, the colours work.</li>
      </ul>

      <div class="mt-10 mb-4">
        <p class="text-xs text-red-600 font-semibold tracking-wider">EARN XP</p>
        <h4 class="text-xl font-bold text-gray-800">Check yourself</h4>
      </div>
      <QuizCheck id="l4-design-focus" />
      <QuizCheck id="l4-design-diverging" />
      <QuizCheck id="l4-design-cvd" />
    </section>

    <!-- Truth -->
    <section id="truth" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">LESSON · 15 MIN</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">
        Telling <span class="text-red-600">the truth</span>
      </h3>
      <p class="text-gray-700 mb-4">A chart can be accurate and still mislead. Make the honest reading the easy reading.</p>
      <SimpleTable :head="['Trap', 'What goes wrong', 'The honest fix']" :rows="truthRows" />
      <p class="text-gray-700 mt-6 mb-3">Demo: ask "Which bank would you avoid?" after the left chart, then show the right one. (Made-up rates.)</p>
      <img src="/lessons/baseline.png" alt="The same two loan rates with a cut-off axis and with a zero baseline" class="w-full rounded-xl border border-gray-200" />
      <CodeBlock :code="baselineCode" label="baseline.py" />
      <div class="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl">
        <p class="text-gray-700">
          If someone who only glances at your chart comes away with the wrong idea, the chart is
          wrong, even if every number on it is correct.
        </p>
      </div>
      <div class="mt-10 mb-4">
        <p class="text-xs text-red-600 font-semibold tracking-wider">GAME · EARN XP</p>
        <h4 class="text-xl font-bold text-gray-800">Play: Spot the Problem</h4>
      </div>
      <SpotTheProblem />
      <QuizCheck id="l4-truth-map" />
    </section>

    <!-- Makeover + activity -->
    <section id="activity" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">LESSON · 8 MIN</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">
        Chart makeover <span class="text-red-600">and activity</span>
      </h3>
      <p class="text-gray-700 mb-3">
        The whole lesson in one exercise: draw the default chart, then fix it principle by principle.
        (Made-up rent figures.)
      </p>
      <div class="max-w-3xl mx-auto mb-4">
        <img src="/lessons/diagrams/l4_workflow.png" alt="Workflow: plan, then draft, then refine" class="w-full rounded-xl border border-gray-200 bg-white " />
      </div>
      <img src="/lessons/rent-makeover.png" alt="Before: rainbow column chart titled Rent. After: sorted grey horizontal bars with Westlands highlighted" class="w-full rounded-xl border border-gray-200" />
      <CodeBlock :code="makeoverCode" label="makeover.py" />
      <SimpleTable :head="['Problem in before', 'Fix in after', 'Principle']" :rows="makeoverRows" />

      <div class="bg-gray-50 rounded-2xl p-5 border border-gray-200 mt-8">
        <p class="font-bold text-gray-800 mb-1">Your turn, in pairs</p>
        <p class="text-gray-700">
          Weekly sales of a kiosk (KSh): Mon 4,200, Tue 3,900, Wed 4,100, Thu 3,800, Fri 6,500,
          Sat 7,900, Sun 5,200. Message: the weekend brings in most of the money. Make a "before"
          and an "after" with a takeaway title, grey bars with Friday to Sunday highlighted, direct
          value labels, a zero baseline, and <code>clean_chart</code>. Keep the days in order.
        </p>
      </div>
      <div class="mt-4">
        <QuizCheck id="l4-act-share" />
      </div>
    </section>

    <!-- Wrap-up -->
    <section id="wrap" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">WRAP-UP · 2 MIN</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">Exit <span class="text-red-600">questions</span></h3>
      <QuizCheck id="l4-exit-axis" />
      <div class="bg-gray-50 rounded-2xl p-5 border border-gray-200 mt-6">
        <p class="font-bold text-gray-800">Homework</p>
        <p class="text-gray-700">
          Take your 7-day spending list from Lesson 1. Make one exploring chart (quick, default) and
          one explaining chart with a takeaway title. Write one sentence on what changed and why.
        </p>
      </div>
      <div class="rounded-2xl border border-gray-200 p-5 mt-6">
        <p class="font-bold text-gray-800 mb-1">Recommended reading</p>
        <p class="text-gray-700 text-sm">
          Camm, Cochran, Fry and Ohlmann, <em>Data Visualization: Exploring and Explaining with
          Data</em> (Cengage). Chapters 1 to 4 and 9 cover this lesson; Chapter 5 links to the MCT and
          MoV lessons.
        </p>
      </div>
      <RouterLink to="/basics" class="inline-block mt-6 px-6 py-3 rounded-full font-bold bg-gray-100 text-gray-700 hover:bg-gray-200">
        Back to Basics
      </RouterLink>
    </section>

    <p class="text-center text-sm text-gray-500 italic pt-6 border-t border-gray-200">
      Prepared by JR (Joseph Ridge Ogada) @ eMobilis Technology Training Institute
    </p>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { RouterLink } from 'vue-router'
import CodeBlock from '@/components/CodeBlock.vue'
import SimpleTable from '@/components/SimpleTable.vue'
import QuizCheck from '@/components/game/QuizCheck.vue'
import XpBar from '@/components/game/XpBar.vue'
import ToastStack from '@/components/game/ToastStack.vue'
import OutcomeList from '@/components/game/OutcomeList.vue'
import WhichChart from '@/components/game/WhichChart.vue'
import SpotTheProblem from '@/components/game/SpotTheProblem.vue'

const show = reactive({ py: false, plan: false })

const agenda = [
  { id: 'python', time: '0:00–0:20 · Python', title: 'Functions + practice question' },
  { id: 'why', time: '0:20–0:30', title: 'Exploring vs explaining' },
  { id: 'plan', time: '0:30–0:45', title: 'Types of data and the planning sheet' },
  { id: 'choose', time: '0:45–1:05', title: 'Choosing a chart' },
  { id: 'design', time: '1:05–1:25', title: 'How we see, and design' },
  { id: 'truth', time: '1:25–1:40', title: 'Telling the truth' },
  { id: 'activity', time: '1:40–1:48', title: 'Chart makeover activity' },
  { id: 'wrap', time: '1:48–1:50', title: 'Exit questions & homework' },
]

const fnCode = `def weekly_fare(fare, trips_per_day, days=5):
    """Return the total matatu fare for a week."""
    return fare * trips_per_day * days

print(weekly_fare(100, 2))      # 1000 (uses the default of 5 days)
print(weekly_fare(80, 2, 6))    # 960`

const cleanChartCode = `def clean_chart(ax, title, xlabel="", ylabel=""):
    """Remove clutter from a matplotlib chart and add labels."""
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)
    ax.set_title(title, loc="left", fontsize=13, fontweight="bold")
    ax.set_xlabel(xlabel)
    ax.set_ylabel(ylabel)
    return ax`

const practiceAnswer = `def kes_to_usd(amount, rate=129):
    return round(amount / rate, 2)

for amount in [500, 12000, 250000]:
    print(amount, "KSh =", kes_to_usd(amount), "USD")
# 3.88, 93.02, 1937.98

print(kes_to_usd(500, rate=130))   # 3.85`

const anscombeCode = `import seaborn as sns
import matplotlib.pyplot as plt

df = sns.load_dataset("anscombe")   # needs internet the first time
print(df.groupby("dataset")[["x", "y"]].agg(["mean", "var"]).round(2))

sns.lmplot(data=df, x="x", y="y", col="dataset", col_wrap=2, ci=None, height=3)
plt.show()`

const exploreRows = [
  ['Who it is for', 'You, the analyst', 'Someone else: a manager, client, the public'],
  ['Goal', 'Find patterns, outliers, errors', 'Deliver one clear message'],
  ['How many charts', 'Many, quick, thrown away', 'Few, polished, kept'],
  ['Polish needed', 'Very little', 'A lot: titles, labels, colour'],
  ['Example', 'Twenty quick histograms to check every column', 'One chart in a board report showing sales dropped in Q3'],
]

const dataTypeRows = [
  ['Quantitative', 'Numbers you can do maths on', 'Rent in KSh, rainfall in mm', 'A length or position'],
  ['Categorical', 'Labels or groups', 'County, phone network', 'Separate bars, colours or panels'],
  ['Cross-sectional', 'Many things at one point in time', 'Rent in 10 estates this month', 'Bars side by side'],
  ['Time series', 'One thing over many points in time', 'Monthly rent in Kilimani since 2020', 'A line, time left to right'],
]

const chartRows = [
  ['How do categories compare?', 'Bar chart, sorted', 'Column chart, dot plot', 'ax.barh()'],
  ['How did it change over time?', 'Line chart', 'Column chart for few periods', 'ax.plot()'],
  ['How is it spread out?', 'Histogram', 'Box plot, strip plot, violin', 'ax.hist(), ax.boxplot()'],
  ['Are two numbers related?', 'Scatter chart', 'Bubble chart for a third number', 'ax.scatter()'],
  ['What is it made of?', 'Stacked bar', 'Treemap; pie only for 2 to 3 parts', 'ax.bar(..., bottom=)'],
  ['How did we get from A to B?', 'Waterfall chart', '', 'built from ax.bar()'],
  ['Where do people drop off?', 'Funnel chart', 'Sorted bar chart', 'ax.barh()'],
  ['Where is it happening?', 'Map (choropleth)', 'Sorted bar by region', 'geopandas'],
]

const avoidRows = [
  ['Pie chart with many slices', 'People judge angles and areas poorly', 'Sorted horizontal bar chart'],
  ['3D charts', 'Perspective distorts sizes and hides values', 'The flat 2D version'],
  ['Dual-axis charts', 'Two scales can make any two lines look related', 'Two charts stacked, sharing the time axis'],
  ['Rainbow colours on ordered data', 'No natural order in a rainbow', 'One colour from light to dark'],
]

const preattentiveRows = [
  ['Colour', 'Hue, saturation, luminance', 'Highlight one bar among grey ones'],
  ['Form', 'Length, width, size, shape, orientation', 'Show quantity (length is most accurate)'],
  ['Position', 'Where something sits in 2D space', 'Compare values on a shared axis'],
]

const gestaltRows = [
  ['Similarity', 'Groups items that look alike', 'One brand in one colour across charts'],
  ['Proximity', 'Groups items that are close together', 'Bars for the same year side by side'],
  ['Enclosure', 'Groups items inside a shared boundary', 'A shaded band for the long rains months'],
  ['Connection', 'Groups items joined by a line', 'A line joins monthly values into one trend'],
]

const clutterRows = [
  ['Top and right borders', 'They frame nothing'],
  ['Heavy gridlines', 'Make them light grey, or remove them if bars are labelled'],
  ['Background shading', 'Adds ink, no information'],
  ['A legend you could replace with direct labels', 'Saves eye travel'],
  ['3D effects, shadows, gradients', 'Distort and distract'],
  ['Decimal places nobody needs', '12.3% reads faster than 12.3456%'],
]

const colourRows = [
  ['Categorical', 'Unordered groups; a handful of distinct hues', 'Different mobile networks'],
  ['Sequential', 'Low to high values; one hue, light to dark', 'Population by county'],
  ['Diverging', 'Above or below a midpoint; two hues meeting at neutral', 'Rainfall above or below average'],
]

const truthRows = [
  ['Bar chart not starting at zero', 'A 3% gap can look like 300%', 'Bars always start at zero'],
  ['Stretched or squashed axes', 'The same trend looks dramatic or flat', 'Fit the range to the data and label it'],
  ['Dual axes', 'Scales tuned to make lines look linked', 'Two stacked charts'],
  ['Cherry-picked time window', 'Starting after a dip fakes growth', 'Show the full period or explain the start'],
  ['Money not adjusted for inflation', 'KSh 50,000 in 2010 is not KSh 50,000 today', 'Adjust with the consumer price index'],
  ['Maps of raw counts', 'Big populations look like big problems', 'Show rates per 1,000 people'],
  ['Hidden missing data or biased samples', 'Readers assume the data is complete', 'State what is missing and who is not included'],
]

const baselineCode = `import matplotlib.pyplot as plt

banks = ["Bank A", "Bank B"]
rates = [13.2, 13.6]   # made-up loan rates, %

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9, 3.5))
ax1.bar(banks, rates, color="grey")
ax1.set_ylim(13, 13.7)
ax1.set_title("Misleading: B looks 3x higher")

ax2.bar(banks, rates, color="grey")
ax2.set_ylim(0, 15)
ax2.set_title("Honest: almost the same")
plt.tight_layout()
plt.show()`

const makeoverCode = `import matplotlib.pyplot as plt
# uses clean_chart() from the Python segment above

estates = ["Kilimani", "Westlands", "Kileleshwa", "South B", "Rongai", "Kasarani", "Embakasi"]
rent = [45, 55, 42, 22, 12, 15, 14]   # average 1-bedroom rent, KSh '000 (made up)

# BEFORE: the default habits
fig, ax = plt.subplots(figsize=(8, 4))
ax.bar(estates, rent, color=["red", "orange", "yellow", "green", "blue", "purple", "brown"])
ax.grid(True)
ax.set_title("Rent")
plt.xticks(rotation=45)
plt.tight_layout()
plt.show()

# AFTER: sorted, horizontal, grey + one highlight, direct labels, takeaway title
pairs = sorted(zip(rent, estates))
values = [p[0] for p in pairs]
names = [p[1] for p in pairs]
colours = ["#c0392b" if n == "Westlands" else "#bbbbbb" for n in names]

fig, ax = plt.subplots(figsize=(8, 4))
bars = ax.barh(names, values, color=colours)
clean_chart(ax, "Westlands is the most expensive estate: about 4x Rongai")
ax.spines["bottom"].set_visible(False)
ax.set_xticks([])
for bar, v in zip(bars, values):
    ax.text(v + 0.8, bar.get_y() + bar.get_height() / 2, f"KSh {v}k", va="center")
plt.tight_layout()
plt.show()`

const makeoverRows = [
  ['Title "Rent" says nothing', 'Title states the finding', 'Make it easy to read'],
  ['Seven rainbow colours', 'Grey, with one red bar for the message', 'Draw attention; colour with a job'],
  ['Bars in random order', 'Sorted by value', 'Choosing the chart'],
  ['Rotated labels', 'Horizontal bars, labels read flat', 'Make it easy to read'],
  ['Heavy grid and box', 'Removed; values written on the bars', 'Cut the clutter'],
  ['No units', 'KSh and thousands shown', 'Tell the truth'],
]

</script>
