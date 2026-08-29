import Section from '../components/Section.jsx'
import Icon from '../components/Icon.jsx'

const highlights = [
  {
    icon: 'code',
    title: '650+ problems solved',
    description:
      'Consistent problem solving on LeetCode with strong fundamentals in data structures and algorithms.',
  },
  {
    icon: 'spark',
    title: 'AI/ML curiosity + practicality',
    description:
      'I like building features that learn, rank, recommend, or automate — and validating them with data.',
  },
  {
    icon: 'graph',
    title: 'Full stack delivery',
    description:
      'I ship complete experiences: polished UI, clean APIs, reliable deployments, and measurable performance.',
  },
]

export default function AboutSection() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Building products with strong fundamentals"
      description="I’m Tharun — a full stack developer who loves clean systems and crisp interfaces. I care about performance, UX details, and code that stays easy to maintain as the product grows."
    >
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-12">
        <div className="card-surface rounded-3xl p-6 lg:col-span-5">
          <div className="text-sm font-semibold text-zinc-100">My story</div>
          <p className="mt-4 text-pretty text-sm leading-relaxed text-zinc-300 sm:text-base">
            I’m driven by the intersection of engineering and product thinking.
            I enjoy breaking down ambiguous requirements, designing a clean UI,
            and building reliable backends that feel invisible to users — fast,
            secure, and predictable.
          </p>
          <p className="mt-4 text-pretty text-sm leading-relaxed text-zinc-300 sm:text-base">
            My edge is consistency: I’ve put in deep reps with DSA, I’m
            comfortable across the stack, and I’m always experimenting with AI/ML
            to learn what’s useful in real products.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Stat label="LeetCode" value="650+ solved" />
            <Stat label="Core strengths" value="DSA • AI/ML • Full Stack" />
          </div>
        </div>

        <div className="grid gap-6 lg:col-span-7 sm:grid-cols-3 lg:grid-cols-1">
          {highlights.map((h) => (
            <div
              key={h.title}
              className="card-surface group rounded-3xl p-6 transition duration-200 hover:bg-white/[0.05]"
            >
              <div className="flex items-start gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-fuchsia-500/20 to-cyan-400/10 ring-1 ring-white/10 transition duration-200 group-hover:from-fuchsia-500/30 group-hover:to-cyan-400/20">
                  <Icon name={h.icon} className="h-5 w-5 text-zinc-100" />
                </div>
                <div>
                  <div className="text-base font-semibold text-zinc-50">
                    {h.title}
                  </div>
                  <div className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {h.description}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
      <div className="text-xs font-medium uppercase tracking-wide text-zinc-400">
        {label}
      </div>
      <div className="mt-1 text-sm font-semibold text-zinc-100">{value}</div>
    </div>
  )
}

