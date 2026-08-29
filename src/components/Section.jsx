import Container from './Container.jsx'
import Reveal from './Reveal.jsx'

export default function Section({ id, eyebrow, title, description, children }) {
  return (
    <section id={id} className="scroll-mt-24 py-16 sm:py-20">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <div>
            {eyebrow ? (
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-xs font-medium tracking-wide text-zinc-200">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-fuchsia-400 to-cyan-300" />
                <span>{eyebrow}</span>
              </div>
            ) : null}
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
              {title}
            </h2>
            {description ? (
              <p className="mt-4 text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg">
                {description}
              </p>
            ) : null}
          </div>
        </Reveal>

        <div className="mt-10">{children}</div>
      </Container>
    </section>
  )
}

