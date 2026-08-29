import Container from '../components/Container.jsx'
import Button from '../components/Button.jsx'
import Reveal from '../components/Reveal.jsx'
import useTypewriter from '../hooks/useTypewriter.js'
import { focusProjects } from '../utils/projectsFocus.js'

export default function HeroSection() {
  const { text: roleText, isTyping } = useTypewriter(
    ['Full Stack Developer', 'AI/ML Engineer'],
    { typeMs: 52, deleteMs: 32, holdMs: 1200 },
  )

  return (
    <section
      id="top"
      className="scroll-mt-24 overflow-hidden pb-8 pt-10 sm:pb-12 sm:pt-16"
    >
      <div className="pointer-events-none absolute left-0 top-0 -z-10 h-[42rem] w-full">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(168,85,247,0.20),rgba(34,211,238,0.14),rgba(99,102,241,0.18))] opacity-80 animated-aurora" />
        <div className="absolute inset-0 bg-[radial-gradient(700px_circle_at_20%_10%,rgba(168,85,247,0.25),transparent_55%),radial-gradient(700px_circle_at_70%_0%,rgba(34,211,238,0.18),transparent_52%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/20 via-zinc-950/55 to-zinc-950" />
      </div>
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-xs font-medium text-zinc-200">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-fuchsia-400 to-cyan-300" />
                Premium product-minded engineering
              </div>

              <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl">
                Tharun Raaj D A
                <span className="mt-2 block text-balance text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
                  <span className="text-gradient">{roleText}</span>
                  <span
                    className={`ml-1 inline-block h-[1.1em] w-[2px] translate-y-[2px] bg-zinc-200/70 ${
                      isTyping ? 'animate-fade-in' : ''
                    }`}
                    style={{ animationDuration: '700ms' }}
                    aria-hidden="true"
                  />
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-zinc-200 sm:text-lg">
                I build fast, reliable web products end‑to‑end — from clean UI
                and robust APIs to deployments that scale.
              </p>
              <p className="mt-3 max-w-2xl text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg">
                Strong DSA foundation, AI/ML curiosity, and a focus on shipping
                work that looks and feels premium.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button href="#featured">Explore Featured</Button>
                <Button
                  href="#projects"
                  variant="secondary"
                  onClick={(e) => {
                    e.preventDefault()
                    focusProjects({ filter: 'All' })
                  }}
                >
                  View Projects
                </Button>
                <Button href="#contact" variant="ghost">
                  Contact
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delayMs={120}>
              <div className="glass relative overflow-hidden rounded-3xl p-6 ring-glow">
              <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
              <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.06] mix-blend-overlay" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-zinc-100">
                    Product-minded engineering
                  </div>
                  <div className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 text-xs font-medium text-zinc-300">
                    Available for opportunities
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <Kpi
                    label="Strength"
                    value="DSA • Full Stack • AI/ML"
                    hint="Strong fundamentals, practical delivery"
                  />
                  <Kpi
                    label="Approach"
                    value="Design → Build → Iterate"
                    hint="Minimal UI, clean code, measurable impact"
                  />
                  <Kpi
                    label="Focus"
                    value="Performance & polish"
                    hint="Responsive, accessible, smooth interactions"
                  />
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span>Recent work style</span>
                    <span className="text-zinc-300">Ship weekly</span>
                  </div>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-400 transition-all" />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
                    <span>Quality</span>
                    <span>Velocity</span>
                  </div>
                </div>
              </div>
            </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}

function Kpi({ label, value, hint }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition duration-200 hover:bg-white/[0.04]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs font-medium uppercase tracking-wide text-zinc-400">
            {label}
          </div>
          <div className="mt-1 text-base font-semibold text-zinc-100">{value}</div>
          <div className="mt-1 text-sm text-zinc-400">{hint}</div>
        </div>
        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-fuchsia-500/30 to-cyan-400/20 ring-1 ring-white/10" />
      </div>
    </div>
  )
}

