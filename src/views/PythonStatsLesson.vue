<template>
  <div class="max-w-5xl mx-auto px-4 py-8">
    <nav class="text-sm text-gray-500 pt-4">
      <RouterLink to="/basics" class="hover:text-red-600">Basics</RouterLink>
      <span class="mx-2">/</span>
      <span class="text-gray-800 font-medium">Lesson 1</span>
    </nav>

    <!-- Hero -->
    <section class="py-12">
      <span class="text-red-600 text-sm tracking-wider">LESSON 1 · 1 HOUR 50 MINUTES</span>
      <h2 class="text-4xl lg:text-5xl font-black text-gray-900 leading-tight my-4">
        Python Setup, Variables &amp; <span class="text-red-600">Intro to Statistics</span>
      </h2>
      <p class="text-xl text-gray-600 leading-relaxed mb-6">
        20 minutes of Python (set up a venv, run app.py, learn variables), then 1.5 hours on what
        statistics is, types of data, and the mean, median and mode of real data.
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
          <strong class="text-red-600">Big idea:</strong> a variable is a labelled box; a dataset
          is many boxes in a row; statistics is how we describe what is inside them.
        </p>
      </div>
    </section>

    <!-- Part 1A -->
    <section id="venv" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">PYTHON · PART 1 · 10 MIN</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">
        Your first <span class="text-red-600">Python project</span>
      </h3>

      <div class="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl mb-6">
        <p class="text-gray-700">
          <strong class="text-red-600">The lunchbox story:</strong> Your computer is a big house
          and Python is the kitchen. A <strong>virtual environment (venv)</strong> is your own
          lunchbox. Whatever you pack in it stays in <em>your</em> lunchbox and doesn't mess up
          anyone else's food. Every project gets its own lunchbox.
        </p>
      </div>

      <p class="text-sm text-gray-600 mb-2">Pick your computer:</p>
      <div class="flex gap-2 mb-6">
        <button
          v-for="o in osOptions"
          :key="o"
          class="px-4 py-2 rounded-full text-sm font-medium transition-all"
          :class="os === o ? 'bg-red-600 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
          @click="os = o"
        >
          {{ o }}
        </button>
      </div>

      <ol class="space-y-5">
        <li v-for="(step, i) in steps" :key="i" class="flex gap-4">
          <span
            class="flex-shrink-0 w-9 h-9 rounded-full bg-red-600 text-white font-bold flex items-center justify-center"
            >{{ i + 1 }}</span
          >
          <div class="flex-1">
            <p class="font-bold text-gray-800">{{ step.title }}</p>
            <p class="text-gray-600">{{ step.text }}</p>
            <CodeBlock v-if="step.code" :code="step.code" :label="step.label || 'terminal'" />
            <p v-if="step.tip" class="text-sm text-green-700 bg-green-50 rounded-lg px-3 py-2 mt-2">
              {{ step.tip }}
            </p>
          </div>
        </li>
      </ol>

      <h4 class="text-xl font-bold text-gray-800 mt-10 mb-3">Common problems</h4>
      <div class="overflow-x-auto rounded-xl border border-gray-200">
        <table class="w-full text-sm">
          <thead class="bg-gray-100 text-gray-700">
            <tr>
              <th class="text-left p-3">What you see</th>
              <th class="text-left p-3">What it means</th>
              <th class="text-left p-3">Fix</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in problems" :key="p.see" class="border-t border-gray-200">
              <td class="p-3 font-mono text-xs text-red-700">{{ p.see }}</td>
              <td class="p-3 text-gray-700">{{ p.means }}</td>
              <td class="p-3 text-gray-700">{{ p.fix }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="text-gray-600 mt-4">
        <strong>Leaving the lunchbox:</strong> type <code class="bg-gray-100 px-1 rounded">deactivate</code>.
        Next time you open the project, activate again (step 5).
      </p>
    </section>

    <!-- Part 1B -->
    <section id="variables" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">PYTHON · PART 2 · 10 MIN</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">
        Introduction to <span class="text-red-600">variables</span>
      </h3>
      <p class="text-gray-600 mb-4">
        A variable is a <strong>labelled box</strong>. You write a name on the box and put
        something inside. Later, you call the name and Python hands you what is inside. Replace
        everything in <code class="bg-gray-100 px-1 rounded">app.py</code> with this, save, and
        run <code class="bg-gray-100 px-1 rounded">python app.py</code>.
      </p>
      <CodeBlock :code="variablesCode" label="app.py" />

      <div class="grid md:grid-cols-4 gap-3 my-6">
        <div v-for="t in types" :key="t.name" class="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <p class="font-mono text-red-600 font-bold">{{ t.name }}</p>
          <p class="text-sm text-gray-700">{{ t.desc }}</p>
          <p class="font-mono text-xs text-gray-500 mt-1">{{ t.example }}</p>
        </div>
      </div>

      <h4 class="text-xl font-bold text-gray-800 mb-2">Rules for naming boxes</h4>
      <ul class="list-disc pl-6 space-y-1 text-gray-700 mb-6">
        <li><strong>Allowed:</strong> letters, numbers and underscores: <code>matatu_fare</code></li>
        <li><strong>Not allowed:</strong> starting with a number: <code>2fare</code></li>
        <li><strong>Not allowed:</strong> spaces: <code>matatu fare</code></li>
        <li><strong>Careful:</strong> names are case-sensitive, so <code>Age</code> and <code>age</code> are different boxes</li>
        <li><strong>Tip:</strong> pick names that explain themselves: <code>weekly_cost</code> beats <code>x</code></li>
      </ul>

      <div class="bg-gray-50 rounded-2xl p-5 border border-gray-200">
        <p class="font-bold text-gray-800 mb-1">Quick practice (3 min)</p>
        <p class="text-gray-700">
          Create variables for your favourite food, its price in KSh, and how many times a week
          you eat it. Print the total you spend per week.
        </p>
        <button class="mt-3 text-sm text-red-600 font-semibold" @click="showPractice = !showPractice">
          {{ showPractice ? 'Hide example answer' : 'Show example answer' }}
        </button>
        <CodeBlock v-if="showPractice" :code="practiceCode" label="app.py" />
      </div>

      <h4 class="text-xl font-bold text-gray-800 mt-8 mb-2">From one box to a row of boxes</h4>
      <p class="text-gray-600">One box holds one value. A <strong>list</strong> is a row of boxes under one name.</p>
      <CodeBlock :code="listCode" label="app.py" />
    </section>

    <!-- Transition -->
    <section id="transition" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">LESSON · 5 MIN</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">
        From boxes to <span class="text-red-600">data</span>
      </h3>
      <p class="text-gray-700 mb-3">
        That list of fares is already a <strong>dataset</strong>: many values about the same thing.
      </p>
      <ul class="list-disc pl-6 space-y-2 text-gray-700 mb-4">
        <li>If I showed you 1,000 matatu fares, could you read them all?</li>
        <li>If I asked for <em>one number</em> that describes a typical fare, what would you say?</li>
      </ul>
      <div class="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl">
        <p class="text-gray-700">
          Data scientists describe the whole pile with a few good summary numbers. The tools for
          doing that are called <strong class="text-red-600">statistics</strong>.
        </p>
      </div>
    </section>

    <!-- Part 2A -->
    <section id="statistics" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">LESSON · 22 MIN</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">
        What is <span class="text-red-600">statistics?</span>
      </h3>
      <p class="text-xl text-gray-700 mb-6">
        Statistics is the science of collecting, organising, presenting, analysing and interpreting
        data so we can make decisions.
      </p>

      <div class="grid md:grid-cols-2 gap-4 mb-8">
        <div v-for="e in everyday" :key="e.who" class="rounded-xl border border-gray-200 p-4">
          <p class="font-bold text-gray-800">{{ e.who }}</p>
          <p class="text-gray-600 text-sm">{{ e.what }}</p>
        </div>
      </div>

      <div class="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl mb-8">
        <p class="text-gray-700">
          <strong class="text-red-600">Data</strong> are raw facts and figures, such as
          "100, 80, 120". When we organise them and give them meaning ("the typical fare is
          KSh 100"), they become <strong class="text-red-600">information</strong>.
        </p>
      </div>

      <h4 class="text-xl font-bold text-gray-800 mb-3">The statistics cycle</h4>
      <p class="text-gray-700 mb-4">Every statistics project goes through the same five steps.</p>
      <div class="max-w-2xl mx-auto mb-3">
        <img src="/lessons/diagrams/l1_cycle.png" alt="The statistics cycle: collection, organisation, presentation, analysis, interpretation, then back to collection" class="w-full rounded-xl border border-gray-200 bg-white " />
      </div>
      <p class="text-sm text-gray-500 mb-8">
        Interpretation often raises new questions, which send us back to step 1. That is why it is
        called a cycle.
      </p>

      <h4 class="text-xl font-bold text-gray-800 mb-3">Where data comes from</h4>
      <div class="grid md:grid-cols-2 gap-4 mb-8">
        <div class="rounded-2xl border border-gray-200 bg-gray-50 p-5">
          <p class="text-lg font-black text-red-600">Primary data</p>
          <p class="text-gray-700 text-sm">
            You collect it yourself, for your own question. Example: a survey you run with
            matatu passengers at Kencom. It fits your question exactly, but it is costly and slow.
          </p>
        </div>
        <div class="rounded-2xl border border-gray-200 bg-gray-50 p-5">
          <p class="text-lg font-black text-red-600">Secondary data</p>
          <p class="text-gray-700 text-sm">
            Someone else collected it, for another purpose. Example: KNBS census tables. It is
            cheap and fast, but it may not match your question exactly.
          </p>
        </div>
      </div>

      <h4 class="text-xl font-bold text-gray-800 mb-3">Key words</h4>
      <div class="overflow-x-auto rounded-xl border border-gray-200 mb-8">
        <table class="w-full text-sm">
          <thead class="bg-gray-100 text-gray-700">
            <tr>
              <th class="text-left p-3">Word</th>
              <th class="text-left p-3">Meaning</th>
              <th class="text-left p-3">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="k in keywords" :key="k.word" class="border-t border-gray-200">
              <td class="p-3 font-bold text-red-600">{{ k.word }}</td>
              <td class="p-3 text-gray-700">{{ k.meaning }}</td>
              <td class="p-3 text-gray-700">{{ k.example }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <img src="/lessons/diagrams/l1_population_sample.png" alt="A population circle of grey dots with ten orange dots picked out into a smaller sample circle" class="w-full rounded-xl border border-gray-200 bg-white mb-8" />

      <h4 class="text-xl font-bold text-gray-800 mb-3">Getting a fair sample</h4>
      <p class="text-gray-700 mb-3">
        A sample is only useful if it looks like the population. Sampling methods help us avoid
        <strong>bias</strong> (a sample that leans one way).
      </p>
      <div class="overflow-x-auto rounded-xl border border-gray-200 mb-8">
        <table class="w-full text-sm">
          <thead class="bg-gray-100 text-gray-700">
            <tr>
              <th class="text-left p-3">Method</th>
              <th class="text-left p-3">How it works</th>
              <th class="text-left p-3">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="m in sampling" :key="m.name" class="border-t border-gray-200">
              <td class="p-3 font-bold text-gray-900">{{ m.name }}</td>
              <td class="p-3 text-gray-700">{{ m.how }}</td>
              <td class="p-3 text-gray-700">{{ m.example }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4 class="text-xl font-bold text-gray-800 mb-3">Types of statistics</h4>
      <img src="/lessons/diagrams/l1_types_of_stats.png" alt="Descriptive statistics, then probability, then inferential statistics" class="w-full rounded-xl border border-gray-200 bg-white mb-4" />
      <ul class="list-disc pl-6 space-y-1 text-gray-700">
        <li><strong>Descriptive</strong> (today): "The typical fare our class paid today was KSh 100."</li>
        <li><strong>Probability</strong>: experimental probability P(E) = number of times it happened ÷ number of trials.</li>
        <li><strong>Inferential</strong>: "We surveyed 300 passengers at Kencom, so most Nairobi commuters probably pay about KSh 100."</li>
      </ul>
    </section>

    <!-- Types of data -->
    <section id="types" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">LESSON · 10 MIN</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">
        Types of <span class="text-red-600">data</span>
      </h3>
      <p class="text-gray-700 mb-6">
        Before we summarise data, we need to know what kind it is. The type decides which summary
        numbers make sense.
      </p>
      <img src="/lessons/diagrams/l1_data_types.png" alt="Types of data tree: qualitative splits into nominal and ordinal; quantitative splits into discrete and continuous" class="w-full rounded-xl border border-gray-200 bg-white mb-6" />
      <div class="overflow-x-auto rounded-xl border border-gray-200 mb-6">
        <table class="w-full text-sm">
          <thead class="bg-gray-100 text-gray-700">
            <tr><th class="text-left p-3">Data type</th><th class="text-left p-3">Mean</th><th class="text-left p-3">Median</th><th class="text-left p-3">Mode</th></tr>
          </thead>
          <tbody>
            <tr class="border-t border-gray-200"><td class="p-3 font-bold">Numerical</td><td class="p-3">Yes</td><td class="p-3">Yes</td><td class="p-3">Yes</td></tr>
            <tr class="border-t border-gray-200"><td class="p-3 font-bold">Ordinal</td><td class="p-3 text-red-600">No</td><td class="p-3">Yes</td><td class="p-3">Yes</td></tr>
            <tr class="border-t border-gray-200"><td class="p-3 font-bold">Nominal</td><td class="p-3 text-red-600">No</td><td class="p-3 text-red-600">No</td><td class="p-3">Yes</td></tr>
          </tbody>
        </table>
      </div>
      <div class="bg-gray-50 rounded-2xl p-5 border border-gray-200">
        <p class="font-bold text-gray-800 mb-2">Quick check: classify each one</p>
        <div class="grid sm:grid-cols-2 gap-2">
          <details v-for="d in dataQuiz" :key="d.item" class="rounded-lg bg-white border border-gray-200 p-3">
            <summary class="cursor-pointer text-gray-800">{{ d.item }}</summary>
            <p class="text-sm text-red-600 mt-1">{{ d.answer }}</p>
          </details>
        </div>
      </div>
    </section>

    <!-- Part 2B -->
    <section id="mct" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">LESSON · 43 MIN</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">
        Measures of <span class="text-red-600">central tendency</span>
      </h3>
      <p class="text-xs text-red-600 font-semibold tracking-wider">21 MIN</p>
      <p class="text-gray-700 mb-6">
        One number that represents the <strong>typical</strong> value of a dataset. Running
        dataset: five matatu fares (KSh) <strong>100, 80, 120, 100, 150</strong>.
      </p>

      <div class="grid lg:grid-cols-3 gap-4 mb-8">
        <div v-for="m in measures" :key="m.name" class="rounded-2xl border border-gray-200 bg-gray-50 p-5 shadow-sm">
          <p class="text-2xl font-black text-red-600">{{ m.name }}</p>
          <p class="text-sm italic text-gray-500 mb-2">"{{ m.nick }}"</p>
          <p class="text-gray-700 mb-3">{{ m.how }}</p>
          <p class="font-mono text-sm bg-white rounded-lg p-2 border border-gray-200">{{ m.work }}</p>
          <p class="text-sm text-gray-600 mt-3">{{ m.story }}</p>
        </div>
      </div>

      <div class="bg-gray-50 rounded-2xl p-5 border border-gray-200 mb-8">
        <p class="font-bold text-gray-800 mb-2">Your turn (work it out on paper first)</p>
        <div class="grid md:grid-cols-3 gap-2">
          <details v-for="c in mctChecks" :key="c.q" class="rounded-lg bg-white border border-gray-200 p-3">
            <summary class="cursor-pointer text-gray-800 text-sm">{{ c.q }}</summary>
            <p class="text-sm text-red-600 mt-1">{{ c.a }}</p>
          </details>
        </div>
      </div>

      <p id="outlier" class="text-xs text-red-600 font-semibold tracking-wider scroll-mt-4">12 MIN</p>
      <h4 class="text-xl font-bold text-gray-800 mb-2">Which one should I use? The outlier test</h4>
      <p class="text-gray-700 mb-3">
        A small shop pays six people per month (KSh): 20,000, 22,000, 25,000, 25,000, 30,000, and
        the owner pays himself 400,000.
      </p>
      <div class="overflow-x-auto rounded-xl border border-gray-200 mb-4">
        <table class="w-full text-sm">
          <thead class="bg-gray-100 text-gray-700">
            <tr><th class="text-left p-3">Measure</th><th class="text-left p-3">Value</th><th class="text-left p-3">Typical worker?</th></tr>
          </thead>
          <tbody>
            <tr class="border-t border-gray-200"><td class="p-3 font-bold">Mean</td><td class="p-3">522,000 ÷ 6 = KSh 87,000</td><td class="p-3 text-red-600">No, five of six earn far less</td></tr>
            <tr class="border-t border-gray-200"><td class="p-3 font-bold">Median</td><td class="p-3">(25,000 + 25,000) ÷ 2 = KSh 25,000</td><td class="p-3 text-green-700">Yes</td></tr>
            <tr class="border-t border-gray-200"><td class="p-3 font-bold">Mode</td><td class="p-3">KSh 25,000</td><td class="p-3 text-green-700">Yes</td></tr>
          </tbody>
        </table>
      </div>
      <div class="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl mb-8">
        <p class="text-gray-700">
          One extreme value (an <strong>outlier</strong>) drags the mean towards it. That's why
          reports on salaries and house prices usually quote the <strong>median</strong>.
        </p>
      </div>

      <div class="grid md:grid-cols-3 gap-3 mb-8">
        <div class="rounded-xl bg-gray-900 text-white p-4"><p class="font-bold text-red-400">Mean</p><p class="text-sm">No extreme values: exam marks, daily temperatures</p></div>
        <div class="rounded-xl bg-gray-900 text-white p-4"><p class="font-bold text-red-400">Median</p><p class="text-sm">Outliers or skew: salaries, rent, house prices</p></div>
        <div class="rounded-xl bg-gray-900 text-white p-4"><p class="font-bold text-red-400">Mode</p><p class="text-sm">Categories or "most common": sizes, brands, networks</p></div>
      </div>

      <p id="mct-python" class="text-xs text-red-600 font-semibold tracking-wider">10 MIN</p>
      <h4 class="text-xl font-bold text-gray-800 mb-2">Do it in Python</h4>
      <p class="text-gray-600">Python's built-in <code>statistics</code> module needs no install.</p>
      <CodeBlock :code="statsCode" label="app.py" />

      <!-- Try it -->
      <div class="rounded-2xl shadow-xl/20 border border-gray-200 bg-gray-50 p-6 mt-8">
        <p class="font-bold text-gray-800 mb-1">Try it: type your own numbers</p>
        <p class="text-sm text-gray-600 mb-3">Separate with commas. Add a huge number and watch the mean move.</p>
        <input
          v-model="userInput"
          class="w-full rounded-xl border border-gray-300 px-4 py-3 font-mono focus:outline-none focus:border-red-500"
        />
        <div class="grid grid-cols-3 gap-3 mt-4 text-center">
          <div class="bg-white rounded-xl p-3 border"><p class="text-xs text-gray-500">Mean</p><p class="text-2xl font-black text-red-600">{{ fmt(calc.mean) }}</p></div>
          <div class="bg-white rounded-xl p-3 border"><p class="text-xs text-gray-500">Median</p><p class="text-2xl font-black text-gray-900">{{ fmt(calc.median) }}</p></div>
          <div class="bg-white rounded-xl p-3 border"><p class="text-xs text-gray-500">Mode</p><p class="text-2xl font-black text-gray-900">{{ calc.mode }}</p></div>
        </div>
      </div>

      <div id="activity" class="bg-gray-50 rounded-2xl p-5 border border-gray-200 mt-8">
        <p class="text-xs text-red-600 font-semibold tracking-wider">8 MIN</p>
        <p class="font-bold text-gray-800 mb-1">Class activity</p>
        <p class="text-gray-700">
          A boda boda rider earned this much each day last week (KSh): 800, 1200, 950, 1200, 600,
          1500, 1200. In pairs, find the mean, median and mode by hand, then check in Python.
        </p>
        <button class="mt-3 text-sm text-red-600 font-semibold" @click="showAnswers = !showAnswers">
          {{ showAnswers ? 'Hide answers' : 'Show answers' }}
        </button>
        <p v-if="showAnswers" class="text-sm text-gray-700 mt-2">
          Mean ≈ KSh 1,064.29 (7,450 ÷ 7) · Median KSh 1,200 · Mode KSh 1,200
        </p>
      </div>
    </section>

    <!-- Wrap-up -->
    <section id="wrap" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">WRAP-UP · 2 MIN</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">Exit <span class="text-red-600">questions</span></h3>
      <div class="space-y-3">
        <details v-for="q in exitQs" :key="q.q" class="rounded-xl border border-gray-200 p-4 bg-white">
          <summary class="font-semibold text-gray-800 cursor-pointer">{{ q.q }}</summary>
          <p class="text-gray-600 mt-2">{{ q.a }}</p>
        </details>
      </div>
      <div class="bg-gray-50 rounded-2xl p-5 border border-gray-200 mt-6">
        <p class="font-bold text-gray-800">Homework</p>
        <p class="text-gray-700">
          In a new project folder with its own venv, create <code>stats.py</code>. Record your
          daily spending (KSh) for 7 days in a list, then print the mean, median and mode. Which
          number best describes your typical day, and why?
        </p>
      </div>
      <RouterLink
        to="/basics/visualize-variation"
        class="inline-block mt-6 px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full font-bold hover:from-red-700 hover:to-red-800 shadow-md"
      >
        Next lesson: Visualizing the centre &amp; measuring spread →
      </RouterLink>
    </section>

    <p class="text-center text-sm text-gray-500 italic pt-6 border-t border-gray-200">
      Prepared by JR (Joseph Ridge Ogada) @ eMobilis Technology Training Institute
    </p>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import CodeBlock from '@/components/CodeBlock.vue'

const agenda = [
  { id: 'venv', time: '0:00–0:10 · Python', title: 'Set up a venv & run app.py' },
  { id: 'variables', time: '0:10–0:20 · Python', title: 'Variables + practice question' },
  { id: 'transition', time: '0:20–0:25', title: 'From variables to data' },
  { id: 'statistics', time: '0:25–0:47', title: 'What is statistics? Cycle, sampling, probability' },
  { id: 'types', time: '0:47–0:57', title: 'Types of data' },
  { id: 'mct', time: '0:57–1:18', title: 'Mean, median & mode' },
  { id: 'outlier', time: '1:18–1:30', title: 'Which one? The outlier test' },
  { id: 'mct-python', time: '1:30–1:40', title: 'Mean, median, mode in Python' },
  { id: 'activity', time: '1:40–1:48', title: 'Class activity' },
  { id: 'wrap', time: '1:48–1:50', title: 'Exit questions & homework' },
]

const osOptions = ['Windows', 'Mac / Linux']
const os = ref('Windows')
const isWin = computed(() => os.value === 'Windows')

const steps = computed(() => [
  {
    title: 'Make a home for the project',
    text: 'Create a folder on your Desktop called my_first_project. A folder is a box that holds all the files for this project.',
  },
  {
    title: 'Open it in VS Code',
    text: 'File → Open Folder → choose my_first_project → Open. If asked "Do you trust the authors?", click Yes.',
  },
  {
    title: 'Open the terminal',
    text: 'Terminal → New Terminal (or Ctrl + `). The terminal is a chat window where we type instructions to the computer.',
  },
  {
    title: 'Create the lunchbox (venv)',
    text: 'A new folder called venv appears on the left. Never put your own code inside it.',
    code: isWin.value ? 'python -m venv venv' : 'python3 -m venv venv',
  },
  {
    title: 'Open the lunchbox (activate it)',
    text: isWin.value
      ? 'In PowerShell (VS Code default). In Command Prompt use venv\\Scripts\\activate.bat instead.'
      : 'Run this in the VS Code terminal.',
    code: isWin.value ? 'venv\\Scripts\\activate' : 'source venv/bin/activate',
    tip: 'It worked if (venv) appears at the start of the terminal line.',
  },
  {
    title: 'Tell VS Code to use the lunchbox',
    text: 'Press Ctrl + Shift + P, type "Python: Select Interpreter", and pick the one that shows venv.',
  },
  {
    title: 'Create your first file',
    text: 'Click the New File icon in the left panel and name it app.py. The .py tells the computer "this is Python".',
  },
  {
    title: 'Write your first line, then save (Ctrl + S)',
    text: 'A white dot on the file tab means it is not saved yet.',
    code: 'print("Hello, I am learning Python!")',
    label: 'app.py',
  },
  {
    title: 'Run it',
    text: 'You should see: Hello, I am learning Python!',
    code: isWin.value ? 'python app.py' : 'python3 app.py',
  },
])

const problems = [
  { see: 'running scripts is disabled on this system', means: 'PowerShell is blocking activation (Windows)', fix: 'Run Set-ExecutionPolicy -Scope CurrentUser RemoteSigned, type Y, activate again' },
  { see: 'python: command not found', means: 'Python not installed, or you are on Mac/Linux', fix: 'Use python3, or install Python and tick "Add to PATH"' },
  { see: "can't open file 'app.py'", means: 'Wrong folder, or file not saved', fix: 'Save the file; check the terminal path ends in my_first_project' },
  { see: 'No (venv) in the terminal', means: 'Environment not active', fix: 'Run the activate command again' },
]

const variablesCode = `# A variable is a labelled box: name = value
name = "Wanjiru"          # text (string) goes in quotes
age = 21                  # whole number (int)
height = 1.65             # decimal number (float)
is_student = True         # yes/no (bool)

print(name)
print(age)
print("My name is", name, "and I am", age, "years old")

# What type of thing is in each box?
print(type(name), type(age), type(height), type(is_student))

# Boxes can change what is inside
age = 22
print("Next year I will be", age)

# Boxes can work together
matatu_fare = 100
trips_per_day = 2
days = 5
weekly_cost = matatu_fare * trips_per_day * days
print("Weekly fare: KSh", weekly_cost)`

const types = [
  { name: 'str', desc: 'Text, in quotes', example: 'name = "Wanjiru"' },
  { name: 'int', desc: 'Whole numbers', example: 'age = 21' },
  { name: 'float', desc: 'Decimal numbers', example: 'height = 1.65' },
  { name: 'bool', desc: 'True or False', example: 'is_student = True' },
]

const listCode = `fares = [100, 80, 120, 100, 150]
print(fares)
print(len(fares), "trips recorded")`

const everyday = [
  { who: 'KNBS census', what: 'Counts how many people live in each county so the government can plan schools and hospitals.' },
  { who: 'Supermarket', what: 'Checks which bread sells most each morning so it doesn\'t run out.' },
  { who: 'Kenya Met Department', what: 'Uses past rainfall records to tell farmers when the long rains are likely to start.' },
  { who: 'Football coach', what: 'Checks which player scores most per match before picking the team.' },
]

const sampling = [
  { name: 'Simple random', how: 'Everyone has an equal chance of being picked', example: 'Draw 50 names from the full class list' },
  { name: 'Stratified', how: 'Split the population into groups, then sample randomly from each', example: 'Pick 20 students from each of the 5 courses' },
  { name: 'Cluster', how: 'Pick a few whole groups at random and survey everyone in them', example: 'Choose 3 schools and survey every student there' },
  { name: 'Systematic', how: 'Pick every k-th item from a list', example: 'Every 10th customer through the door' },
]

const keywords = [
  { word: 'Population', meaning: 'The whole group we want to study', example: 'Everyone living in Kenya' },
  { word: 'Census', meaning: 'Collecting data from the entire population', example: 'The 2019 Kenya Population and Housing Census' },
  { word: 'Sample', meaning: 'A smaller part of the population that we actually measure', example: '300 passengers asked at Kencom' },
  { word: 'Bias', meaning: 'When a sample leans one way and does not represent the population', example: 'Asking only first-class passengers about fares' },
]

const measures = [
  {
    name: 'Mean',
    nick: 'share it equally',
    how: 'Add everything up, then divide by how many there are.',
    work: '550 ÷ 5 = KSh 110',
    story: 'Five friends pool their fare money (550 bob) and share it equally. Each gets 110.',
  },
  {
    name: 'Median',
    nick: 'the one in the middle of the line',
    how: 'Sort smallest to largest, pick the middle. Even count? Average the two middle values.',
    work: '80, 100, [100], 120, 150 → KSh 100',
    story: 'Line up five students by height. The median is the one standing in the middle.',
  },
  {
    name: 'Mode',
    nick: 'the most popular',
    how: 'The value that appears most often. Works for categories too.',
    work: '100 appears twice → KSh 100',
    story: 'A Gikomba shoe seller sells sizes 40, 42, 41, 42, 43, 42, 40. The mode (42) tells her what to restock; nobody wears size 41.43.',
  },
]

const statsCode = `import statistics

fares = [100, 80, 120, 100, 150]
print("Mean:", statistics.mean(fares))      # 110
print("Median:", statistics.median(fares))  # 100
print("Mode:", statistics.mode(fares))      # 100

salaries = [20000, 22000, 25000, 25000, 30000, 400000]
print("Salary mean:", statistics.mean(salaries))      # 87000
print("Salary median:", statistics.median(salaries))  # 25000.0

networks = ["Safaricom", "Airtel", "Safaricom", "Telkom", "Safaricom"]
print("Most common network:", statistics.mode(networks))`

const userInput = ref('100, 80, 120, 100, 150')
const showAnswers = ref(false)
const showPractice = ref(false)

const practiceCode = `food = "chapati"
price = 20            # KSh
times_per_week = 5

weekly_spend = price * times_per_week
print("I spend KSh", weekly_spend, "a week on", food)`

const dataQuiz = [
  { item: 'Number of siblings', answer: 'Numerical, discrete' },
  { item: 'Weight in kg', answer: 'Numerical, continuous' },
  { item: 'County you live in', answer: 'Categorical, nominal' },
  { item: 'KCSE grade (A to E)', answer: 'Categorical, ordinal' },
  { item: 'Boda rides per day', answer: 'Numerical, discrete' },
  { item: 'Customer rating, 1 to 5 stars', answer: 'Categorical, ordinal' },
]

const mctChecks = [
  { q: 'Mean of 4, 8, 6, 10, 2', a: '30 ÷ 5 = 6' },
  { q: 'Median of 7, 3, 9, 1', a: 'Sorted 1, 3, 7, 9 → (3 + 7) ÷ 2 = 5' },
  { q: 'Mode of red, blue, red, green, blue, red', a: 'Red (appears 3 times)' },
]

const calc = computed(() => {
  const nums = userInput.value
    .split(',')
    .map((s) => parseFloat(s.trim()))
    .filter((n) => !Number.isNaN(n))
  if (!nums.length) return { mean: NaN, median: NaN, mode: '–' }
  const sorted = [...nums].sort((a, b) => a - b)
  const n = sorted.length
  const mean = nums.reduce((a, b) => a + b, 0) / n
  const median = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2
  const counts = {}
  nums.forEach((x) => (counts[x] = (counts[x] || 0) + 1))
  const max = Math.max(...Object.values(counts))
  const modes = Object.keys(counts).filter((k) => counts[k] === max)
  const mode = max === 1 ? 'none' : modes.join(', ')
  return { mean, median, mode }
})

function fmt(x) {
  return Number.isNaN(x) ? '–' : Number(x.toFixed(2)).toLocaleString()
}

const exitQs = [
  { q: 'What does (venv) at the start of the terminal tell you?', a: 'The virtual environment is active.' },
  { q: 'Marks: 40, 50, 60, 70, 380. Which measure best describes a typical student?', a: 'Median = 60. 380 is an outlier that pulls the mean up to 120.' },
  { q: 'Which measure would a boutique use to decide which dress size to stock most?', a: 'Mode.' },
]
</script>
