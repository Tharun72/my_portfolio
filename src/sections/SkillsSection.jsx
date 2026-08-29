import Section from '../components/Section.jsx'

const skills = [
  {
    title: 'Languages',
    items: ['C++', 'Java', 'Python'],
  },
  {
    title: 'Web',
    items: ['React', 'Tailwind CSS', 'Responsive UI', 'UX polish'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express', 'REST APIs', 'Auth-ready patterns'],
  },
  {
    title: 'AI/ML',
    items: ['ML fundamentals', 'Data preprocessing', 'Model iteration'],
  },
  {
    title: 'Tools',
    items: ['Git', 'Docker', 'AWS (basics)'],
  },
]

export default function SkillsSection() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Skills that map to real shipping"
      description="Clean frontend execution, dependable backend fundamentals, and practical AI/ML — organized the way teams actually build."
    >
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => (
          <div
            key={group.title}
            className="card-surface rounded-3xl p-6 transition duration-200 hover:bg-white/[0.05]"
          >
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-zinc-50">
                {group.title}
              </div>
              <div className="h-8 w-8 rounded-2xl bg-gradient-to-br from-fuchsia-500/20 to-cyan-400/10 ring-1 ring-white/10" />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {group.items.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-white/[0.06]"
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="mt-6 h-px w-full bg-white/10" />

            <div className="mt-4 text-sm text-zinc-400">
              {group.title === 'Languages'
                ? 'Solid fundamentals and competitive programming depth.'
                : group.title === 'Web'
                  ? 'Premium UI execution with careful spacing, motion, and responsiveness.'
                  : group.title === 'Backend'
                    ? 'Clean APIs and scalable server patterns.'
                    : group.title === 'AI/ML'
                      ? 'Practical experimentation with measurable outcomes.'
                      : 'Versioning, containers, and cloud basics for deployment.'}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

