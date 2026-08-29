import Container from '../components/Container.jsx'
import Reveal from '../components/Reveal.jsx'
import useInView from '../hooks/useInView.js'
import useCountUp from '../hooks/useCountUp.js'

const stats = [
  { label: 'LeetCode solved', value: 650, suffix: '+' },
  { label: 'Medium solved', value: 200, suffix: '+' },
  { label: 'Hard solved', value: 15, suffix: '+' },
  { label: 'Hackathons', value: 2, suffix: ' finals/podiums' },
]

export default function StatsSection() {
  const { ref, inView } = useInView({ threshold: 0.25 })

  return (
    <section className="py-10 sm:py-12">
      <Container>
        <Reveal>
          <div
            ref={ref}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
          >
            <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.06] mix-blend-overlay" />
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-fuchsia-500/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-28 -right-28 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((s, i) => (
                <StatCard key={s.label} stat={s} inView={inView} delay={i * 70} />
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

function StatCard({ stat, inView, delay }) {
  const v = useCountUp(stat.value, inView, { durationMs: 950 + delay })
  const shown = stat.value >= 10 ? Math.round(v) : Math.round(v * 10) / 10

  return (
    <div className="glass motion-smooth rounded-2xl p-5 hover:-translate-y-0.5">
      <div className="text-xs font-medium uppercase tracking-wide text-zinc-400">
        {stat.label}
      </div>
      <div className="mt-2 text-3xl font-semibold tracking-tight text-zinc-50">
        <span className="text-gradient">{shown}</span>
        <span className="text-zinc-50">{stat.suffix}</span>
      </div>
      <div className="mt-2 text-sm text-zinc-300">
        {stat.label === 'LeetCode solved'
          ? 'Consistency and fundamentals.'
          : stat.label === 'Medium solved'
            ? 'Strong pattern recognition and depth.'
            : stat.label === 'Hard solved'
              ? 'Comfortable with complex constraints.'
              : 'GDG finalist + Runner‑Up results.'}
      </div>
    </div>
  )
}

