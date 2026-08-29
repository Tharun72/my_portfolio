import { useMemo, useState } from 'react'
import Section from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import { generateCodingInsight, generateDatasetInsight } from '../utils/solverEngine.js'

const starterProblem = `Given an array of integers nums and an integer k, return the maximum sum of a subarray of size k.
Constraints: n up to 2e5, values can be negative.`

const starterCSV = `score,days
12,1
18,2
25,3
22,2
30,5`

export default function LiveProblemSolverSection() {
  const [mode, setMode] = useState('coding')
  const [input, setInput] = useState(starterProblem)
  const [lastRunAt, setLastRunAt] = useState(0)

  const output = useMemo(() => {
    if (!lastRunAt) return null
    return mode === 'dataset' ? generateDatasetInsight(input) : generateCodingInsight(input)
  }, [input, lastRunAt, mode])

  const run = () => setLastRunAt(Date.now())

  return (
    <Section
      id="solver"
      eyebrow="Live Demo"
      title="Live Problem Solver"
      description="An interactive, local “insight engine” that turns a prompt (or dataset sample) into a structured plan instantly — fast, smooth, and hiring-friendly."
    >
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <div className="glass relative overflow-hidden rounded-3xl p-6">
            <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.06] mix-blend-overlay" />
            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-sm font-semibold text-zinc-50">
                  Input
                </div>
                <div className="inline-flex rounded-full border border-white/10 bg-white/[0.02] p-1">
                  <ModeButton
                    active={mode === 'coding'}
                    onClick={() => {
                      setMode('coding')
                      setInput((v) => (v?.trim() ? v : starterProblem))
                    }}
                  >
                    Coding
                  </ModeButton>
                  <ModeButton
                    active={mode === 'dataset'}
                    onClick={() => {
                      setMode('dataset')
                      setInput((v) => (v?.trim() ? v : starterCSV))
                    }}
                  >
                    Dataset
                  </ModeButton>
                </div>
              </div>

              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  mode === 'dataset'
                    ? 'Paste CSV sample here (header + rows)'
                    : 'Paste a coding problem statement here'
                }
                className="motion-smooth mt-4 h-56 w-full resize-none rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm leading-relaxed text-zinc-100 placeholder:text-zinc-500 focus:border-fuchsia-400/40 focus:outline-none focus:ring-2 focus:ring-fuchsia-300/20"
              />

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-zinc-500">
                  Tip: keep it concise — 5–15 lines works best.
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="secondary"
                    as="button"
                    onClick={() => {
                      setInput(mode === 'dataset' ? starterCSV : starterProblem)
                      setLastRunAt(0)
                    }}
                  >
                    Load example
                  </Button>
                  <Button as="button" onClick={run}>
                    Generate insight
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-6" delayMs={90}>
          <div className="card-surface relative overflow-hidden rounded-3xl p-6">
            <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-fuchsia-500/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-28 -left-28 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
            <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.06] mix-blend-overlay" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-zinc-50">Output</div>
                <div className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 text-xs text-zinc-300">
                  Runs locally
                </div>
              </div>

              {!output ? (
                <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-5">
                  <div className="text-sm font-semibold text-zinc-100">
                    Ready when you are
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    Click <span className="text-zinc-100">Generate insight</span> to
                    produce a structured explanation with approach and next steps.
                  </p>
                </div>
              ) : (
                <div className="mt-6">
                  <div className="text-base font-semibold text-zinc-50">
                    {output.title}
                  </div>
                  <div className="mt-4 grid gap-4">
                    {output.sections.map((s) => (
                      <div
                        key={s.heading}
                        className="rounded-2xl border border-white/10 bg-black/20 p-4"
                      >
                        <div className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                          {s.heading}
                        </div>
                        <pre className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-zinc-200">
                          {s.body}
                        </pre>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

function ModeButton({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`motion-smooth rounded-full px-3 py-1.5 text-xs font-semibold ${
        active
          ? 'bg-white/[0.08] text-zinc-50 ring-1 ring-white/10'
          : 'text-zinc-300 hover:bg-white/[0.06] hover:text-zinc-50'
      }`}
    >
      {children}
    </button>
  )
}

