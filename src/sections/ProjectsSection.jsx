import Section from '../components/Section.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import Reveal from '../components/Reveal.jsx'
import { useEffect, useMemo, useState } from 'react'
import { projects } from '../data/projects.js'
import { PROJECTS_FOCUS_EVENT } from '../utils/projectsFocus.js'

export default function ProjectsSection() {
  const filters = useMemo(() => ['All', 'AI', 'Web', 'Systems'], [])
  const [active, setActive] = useState('All')
  const [pulseTs, setPulseTs] = useState(0)

  const visible = useMemo(() => {
    if (active === 'All') return projects
    return projects.filter((p) => (p.category ?? 'Web') === active)
  }, [active])

  const counts = useMemo(() => {
    const c = { All: projects.length, AI: 0, Web: 0, Systems: 0 }
    for (const p of projects) c[p.category ?? 'Web'] = (c[p.category ?? 'Web'] ?? 0) + 1
    return c
  }, [])

  useEffect(() => {
    const onFocus = (e) => {
      const next = e?.detail?.filter ?? 'All'
      setActive(filters.includes(next) ? next : 'All')
      setPulseTs(e?.detail?.ts ?? Date.now())
    }

    window.addEventListener(PROJECTS_FOCUS_EVENT, onFocus)
    return () => window.removeEventListener(PROJECTS_FOCUS_EVENT, onFocus)
  }, [filters])

  return (
    <section id="projects" className="scroll-mt-24 py-20 sm:py-24">
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(900px_circle_at_20%_10%,rgba(168,85,247,0.16),transparent_55%),radial-gradient(900px_circle_at_80%_20%,rgba(34,211,238,0.12),transparent_55%)]" />
      </div>

      <Section
        id="projects-inner"
        eyebrow="Projects"
        title="The highlight reel"
        description="Visually dominant by design: previews, polished motion, and clear CTAs. These are built to feel like a premium SaaS product."
      >
        <Reveal>
          <div className="mx-auto mb-8 flex max-w-6xl flex-wrap items-center justify-center gap-2">
            {filters.map((f) => {
              const isActive = f === active
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => {
                    setActive(f)
                    setPulseTs(Date.now())
                  }}
                  className={`motion-smooth inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${
                    isActive
                      ? 'border-fuchsia-300/30 bg-white/[0.06] text-zinc-50 ring-1 ring-fuchsia-300/20'
                      : 'border-white/10 bg-white/[0.02] text-zinc-300 hover:bg-white/[0.06] hover:text-zinc-50'
                  }`}
                >
                  <span>{f}</span>
                  <span className="rounded-full border border-white/10 bg-black/20 px-2 py-0.5 text-xs text-zinc-300">
                    {counts[f] ?? 0}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          {visible.map((p, idx) => (
            <Reveal key={`${p.title}-${active}`} delayMs={idx * 60}>
              <div className={pulseTs ? 'pulse-glow' : ''} key={pulseTs}>
                <ProjectCard project={p} />
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </section>
  )
}

