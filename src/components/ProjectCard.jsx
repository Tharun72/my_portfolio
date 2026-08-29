import Button from './Button.jsx'
import TechIcon from './TechIcon.jsx'

export default function ProjectCard({ project }) {
  return (
    <div className="group relative">
      <div className="pointer-events-none absolute -inset-[1px] rounded-3xl bg-gradient-to-r from-fuchsia-500/35 via-violet-500/25 to-cyan-400/30 opacity-0 blur-sm transition duration-300 group-hover:opacity-100" />
      <div className="card-surface motion-smooth relative overflow-hidden rounded-3xl p-0 group-hover:-translate-y-1 group-hover:scale-[1.01] group-hover:bg-white/[0.06] group-hover:shadow-glow">
        <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-fuchsia-500/10 blur-3xl transition duration-300 group-hover:bg-fuchsia-500/25" />
        <div className="pointer-events-none absolute -bottom-28 -left-28 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl transition duration-300 group-hover:bg-cyan-400/25" />
        <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.06] mix-blend-overlay" />
        <div className="pointer-events-none absolute -left-1/2 top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-white/0 via-white/10 to-white/0 opacity-0 transition duration-500 group-hover:translate-x-[260%] group-hover:opacity-100" />

        <div className="relative">
          <div className="overflow-hidden rounded-t-3xl border-b border-white/10 bg-black/20">
            <img
              src={project.preview}
              alt={`${project.title} preview`}
              loading="lazy"
              className="motion-smooth aspect-[16/9] w-full object-cover group-hover:scale-[1.04]"
            />
          </div>

          <div className="p-6">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-pretty text-lg font-semibold tracking-tight text-zinc-50">
                {project.title}
              </h3>
              <div className="motion-smooth h-10 w-10 rounded-2xl bg-gradient-to-br from-fuchsia-500/25 to-cyan-400/15 ring-1 ring-white/10 group-hover:from-fuchsia-500/40 group-hover:to-cyan-400/30" />
            </div>

            <p className="mt-3 text-pretty text-sm leading-relaxed text-zinc-300">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="motion-smooth inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white/[0.06]"
                >
                  <TechIcon name={t} className="h-4 w-4 text-zinc-300" />
                  <span>{t}</span>
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-zinc-500">
                Premium UI • Responsive • Smooth motion
              </div>
              <div className="flex items-center gap-2">
                <Button
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  variant="secondary"
                >
                  GitHub
                </Button>
                <Button href={project.live} variant="primary">
                  Live Demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

