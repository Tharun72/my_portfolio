function toLines(s) {
  return String(s ?? '')
    .replace(/\r/g, '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
}

function guessTopics(text) {
  const t = text.toLowerCase()
  const topics = []
  const add = (k) => {
    if (!topics.includes(k)) topics.push(k)
  }

  if (/\barray|subarray|prefix\b/.test(t)) add('Arrays / Prefix sums')
  if (/\bstring|substring|palindrome\b/.test(t)) add('Strings')
  if (/\bgraph|node|edge|bfs|dfs|dijkstra\b/.test(t)) add('Graphs')
  if (/\btree|binary tree|bst|traversal\b/.test(t)) add('Trees')
  if (/\bdp|dynamic programming\b/.test(t)) add('Dynamic Programming')
  if (/\binterval|schedule|meeting\b/.test(t)) add('Intervals / Greedy')
  if (/\bsort|sorted\b/.test(t)) add('Sorting')
  if (/\bheap|priority queue\b/.test(t)) add('Heap / PQ')
  if (/\bhash|map|dictionary|set\b/.test(t)) add('Hashing')
  if (/\btwo pointers|sliding window\b/.test(t)) add('Two pointers / Sliding window')

  if (!topics.length) add('General problem solving')
  return topics
}

function suggestApproach(text) {
  const t = text.toLowerCase()
  if (/\bsliding window|longest|minimum window|subarray\b/.test(t)) {
    return {
      name: 'Sliding window + frequency map',
      complexity: 'Time: O(n), Space: O(k)',
      steps: [
        'Maintain a window [l..r] and update counts as r expands.',
        'When constraints are violated, move l forward and fix counts.',
        'Track best answer while maintaining validity.',
      ],
      edgeCases: [
        'Empty / minimal input',
        'All elements identical',
        'Multiple optimal answers',
      ],
    }
  }
  if (/\bgraph|bfs|dfs|shortest\b/.test(t)) {
    return {
      name: 'Graph traversal (BFS/DFS) or shortest path',
      complexity: 'Time: O(V+E) (BFS/DFS), Space: O(V)',
      steps: [
        'Build adjacency representation.',
        'Pick BFS for shortest unweighted paths; DFS for exploration/cycles.',
        'Use visited set to prevent repeats; collect answer along the way.',
      ],
      edgeCases: ['Disconnected nodes', 'Self-loops / cycles', 'Large input sizes'],
    }
  }
  if (/\bdp|dynamic programming|ways|count\b/.test(t)) {
    return {
      name: 'DP with states + transitions',
      complexity: 'Typically O(n·state), Space: O(state) with optimization',
      steps: [
        'Define dp[state] meaning “best/ways up to i”.',
        'Write transition based on previous states.',
        'Optimize space by keeping only previous row when possible.',
      ],
      edgeCases: ['Base cases', 'Overflow / mod', 'Invalid states'],
    }
  }
  if (/\bsort|interval|schedule|greedy\b/.test(t)) {
    return {
      name: 'Sort + greedy selection',
      complexity: 'Time: O(n log n), Space: O(1) or O(n)',
      steps: [
        'Sort by the key that makes greedy valid (end time, start time, etc.).',
        'Scan once and choose locally optimal decisions.',
        'Prove with exchange argument / invariant.',
      ],
      edgeCases: ['Equal keys', 'Overlapping intervals', 'Empty input'],
    }
  }
  return {
    name: 'Clarify constraints → choose data structure',
    complexity: 'Depends on constraints; aim for O(n log n) or better',
    steps: [
      'Extract input/output formats and constraints.',
      'Choose the simplest structure that matches constraints.',
      'Implement and test with boundary cases.',
    ],
    edgeCases: ['Null/empty', 'Large values', 'Duplicate handling'],
  }
}

function parseCSV(sample) {
  const lines = toLines(sample)
  if (lines.length < 2) return null
  const header = lines[0].split(',').map((s) => s.trim())
  const rows = lines.slice(1).map((l) => l.split(',').map((s) => s.trim()))
  if (!header.length || rows.some((r) => r.length !== header.length)) return null

  const cols = header.map((name, i) => ({
    name,
    values: rows.map((r) => r[i]),
  }))

  const numericCols = cols
    .map((c) => {
      const nums = c.values
        .map((v) => (v === '' ? NaN : Number(v)))
        .filter((n) => Number.isFinite(n))
      return { name: c.name, nums, total: c.values.length }
    })
    .filter((c) => c.nums.length >= Math.max(3, Math.floor(c.total * 0.6)))

  return { header, rows, numericCols }
}

function basicStats(nums) {
  const n = nums.length
  const sorted = [...nums].sort((a, b) => a - b)
  const sum = nums.reduce((a, b) => a + b, 0)
  const mean = sum / n
  const median = sorted[Math.floor(n / 2)]
  const min = sorted[0]
  const max = sorted[n - 1]
  const variance =
    nums.reduce((acc, x) => acc + (x - mean) * (x - mean), 0) / Math.max(1, n - 1)
  const std = Math.sqrt(variance)
  return { n, mean, median, min, max, std }
}

export function generateCodingInsight(input) {
  const text = String(input ?? '').trim()
  const topics = guessTopics(text)
  const approach = suggestApproach(text)

  const problemLines = toLines(text).slice(0, 6)
  const summary =
    problemLines.length > 0
      ? `Key signals from your prompt:\n- ${problemLines.join('\n- ')}`
      : 'Paste a problem statement to get an approach.'

  return {
    title: 'Structured solution plan',
    sections: [
      { heading: 'What I think this is', body: topics.join(' • ') },
      { heading: 'Recommended approach', body: approach.name },
      { heading: 'Complexity', body: approach.complexity },
      { heading: 'Step-by-step', body: approach.steps.map((s) => `- ${s}`).join('\n') },
      { heading: 'Edge cases', body: approach.edgeCases.map((s) => `- ${s}`).join('\n') },
      { heading: 'Notes', body: summary },
    ],
  }
}

export function generateDatasetInsight(input) {
  const text = String(input ?? '').trim()
  const parsed = parseCSV(text)

  if (!parsed) {
    return {
      title: 'Dataset insight (local)',
      sections: [
        {
          heading: 'How to use this',
          body:
            'Paste a small CSV sample (header + a few rows). I’ll infer numeric columns and compute quick insights (counts, ranges, outliers hints).',
        },
        {
          heading: 'Example input',
          body:
            'score,days\n12,1\n18,2\n25,3\n22,2\n30,5\n',
        },
      ],
    }
  }

  const { rows, numericCols } = parsed
  const insights = []

  insights.push({
    heading: 'Quick snapshot',
    body: `Rows: ${rows.length}\nNumeric columns detected: ${numericCols.length || 0}`,
  })

  for (const c of numericCols.slice(0, 4)) {
    const s = basicStats(c.nums)
    const outlierHint =
      s.std > 0 ? `Outlier hint: values beyond ~[${(s.mean - 2 * s.std).toFixed(2)}, ${(s.mean + 2 * s.std).toFixed(2)}]` : 'Outlier hint: low variance'
    insights.push({
      heading: `Column: ${c.name}`,
      body:
        `n=${s.n}\n` +
        `min=${s.min}\nmedian=${s.median}\nmean=${s.mean.toFixed(2)}\nmax=${s.max}\nstd=${s.std.toFixed(2)}\n` +
        outlierHint,
    })
  }

  insights.push({
    heading: 'Next actions',
    body:
      '- Define what “success” means (target variable / KPI).\n' +
      '- Validate missing values and data types.\n' +
      '- Plot distributions for numeric columns (hist/box).\n' +
      '- Start with a simple baseline model or rule and iterate.',
  })

  return { title: 'Dataset insight (local)', sections: insights }
}

