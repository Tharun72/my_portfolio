import Section from '../components/Section.jsx'
import Icon from '../components/Icon.jsx'

const items = [
  {
    icon: 'trophy',
    title: 'GDG Hackathon Finalist',
    description:
      'Finalist at a GDG hackathon — shipped a working prototype with clean UX and strong execution under time constraints.',
  },
  {
    icon: 'graph',
    title: 'CAMRIIdeathon Runner‑Up',
    description:
      'Runner‑Up at CAMRIIdeathon — strong product thinking, clarity of solution, and impactful presentation.',
  },
  {
    icon: 'spark',
    title: 'WCHL National Qualifier',
    description:
      'National Qualifier at WCHL — demonstrating consistent problem-solving ability and competitive performance.',
  },
]

export default function ExperienceSection() {
  return (
    <Section
      id="experience"
      eyebrow="Achievements"
      title="Signals that I can execute"
      description="Competitive results and real delivery under constraints — the kind of proof hiring teams care about."
    >
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
        {items.map((i) => (
          <div
            key={i.title}
            className="group glass motion-smooth relative overflow-hidden rounded-3xl p-6 hover:-translate-y-1"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-fuchsia-500/10 blur-3xl transition duration-300 group-hover:bg-fuchsia-500/20" />
            <div className="pointer-events-none absolute -bottom-28 -left-28 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl transition duration-300 group-hover:bg-cyan-400/20" />
            <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.06] mix-blend-overlay" />

            <div className="relative">
              <div className="flex items-start gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-fuchsia-500/25 to-cyan-400/15 ring-1 ring-white/10">
                  <Icon name={i.icon} className="h-5 w-5 text-zinc-100" />
                </div>
                <div>
                  <div className="text-base font-semibold text-zinc-50">
                    {i.title}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {i.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 h-px w-full bg-white/10" />
              <div className="mt-4 text-xs text-zinc-500">
                High ownership • Clear communication • Strong execution
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

