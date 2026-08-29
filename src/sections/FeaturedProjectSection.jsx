import Container from '../components/Container.jsx'
import Button from '../components/Button.jsx'
import TechIcon from '../components/TechIcon.jsx'
import Reveal from '../components/Reveal.jsx'
import { featuredProject } from '../data/projects.js'

export default function FeaturedProjectSection() {
  const p = featuredProject

  return (
    <section id="featured" className="scroll-mt-24 py-16 sm:py-20">
      <Container>
        <Reveal className="relative overflow-hidden rounded-[2.75rem] border border-white/10 bg-white/[0.035] p-7 sm:p-10 ring-glow">
          <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.06] mix-blend-overlay" />
          <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-fuchsia-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-48 -right-48 h-[28rem] w-[28rem] rounded-full bg-cyan-400/15 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_circle_at_30%_10%,rgba(168,85,247,0.18),transparent_55%),radial-gradient(800px_circle_at_70%_90%,rgba(34,211,238,0.14),transparent_50%)]" />

          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-xs font-medium tracking-wide text-zinc-200">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-fuchsia-400 to-cyan-300" />
                Featured Project • DecaLens
              </div>

              <h3 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
                {p.title}
              </h3>
              <p className="mt-3 text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg">
                {p.subtitle}
              </p>

              <div className="mt-6 grid gap-4">
                <Block title="Problem" body={p.problem} />
                <Block title="Solution" body={p.solution} />
                <Block title="Impact" body={p.impact} />
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="motion-smooth inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white/[0.06]"
                  >
                    <TechIcon name={t} className="h-4 w-4 text-zinc-300" />
                    <span>{t}</span>
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-2">
                <Button
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  variant="secondary"
                >
                  GitHub
                </Button>
                <Button href={p.live}>Live Demo</Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02]">
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-fuchsia-500/10 via-violet-500/5 to-cyan-400/10 opacity-0 transition duration-300 group-hover:opacity-100" />
                <img
                  src={p.preview}
                  alt={`${p.title} preview`}
                  loading="lazy"
                  className="motion-smooth aspect-[16/9] w-full object-cover group-hover:scale-[1.02]"
                />
              </div>
              <div className="mt-3 text-xs text-zinc-500">
                Designed like a SaaS product: clear layout, gradient accents, and polished motion.
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

function Block({ title, body }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
      <div className="text-xs font-medium uppercase tracking-wide text-zinc-400">
        {title}
      </div>
      <div className="mt-2 text-sm leading-relaxed text-zinc-200">{body}</div>
    </div>
  )
}

