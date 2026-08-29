import Section from '../components/Section.jsx'
import Button from '../components/Button.jsx'
import Icon from '../components/Icon.jsx'

const links = [
  {
    label: 'Email',
    value: 'tharunraajda@gmail.com',
    href: 'mailto:tharunraajda@gmail.com',
    icon: 'mail',
  },
  {
    label: 'GitHub',
    value: 'github.com/TharunRaajDA',
    href: 'https://github.com/TharunRaajDA',
    icon: 'link',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/tharunraajda',
    href: 'https://www.linkedin.com/in/tharunraajda/',
    icon: 'link',
  },
]

export default function ContactSection() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let’s build something great"
      description="If you’re hiring or want to collaborate, I’d love to hear about the role and what success looks like. I respond quickly and clearly."
    >
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-12">
        <div className="glass motion-smooth relative overflow-hidden rounded-3xl p-6 lg:col-span-5">
          <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.06] mix-blend-overlay" />
          <div className="relative">
            <div className="text-sm font-semibold text-zinc-50">
              Reach me directly
            </div>
            <div className="mt-5 space-y-3">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith('http') ? '_blank' : undefined}
                  rel={l.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="motion-smooth group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3 hover:bg-white/[0.06]"
                >
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-fuchsia-500/25 to-cyan-400/15 ring-1 ring-white/10">
                      <Icon name={l.icon} className="h-5 w-5 text-zinc-100" />
                    </div>
                    <div>
                      <div className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                        {l.label}
                      </div>
                      <div className="text-sm font-semibold text-zinc-100">
                        {l.value}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-zinc-500 transition group-hover:text-zinc-300">
                    Open
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="card-surface relative overflow-hidden rounded-3xl p-6 lg:col-span-7">
          <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-fuchsia-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -left-28 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.06] mix-blend-overlay" />

          <form
            className="relative grid gap-4 sm:grid-cols-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="sm:col-span-2">
              <div className="text-sm font-semibold text-zinc-50">
                Send a message
              </div>
              <p className="mt-2 text-sm text-zinc-300">
                This is a simple UI form — use the direct links to reach me
                immediately.
              </p>
            </div>

            <Field label="Name" placeholder="Your name" />
            <Field label="Email" placeholder="you@example.com" type="email" />
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium uppercase tracking-wide text-zinc-400">
                Message
              </label>
              <textarea
                rows={5}
                placeholder="Tell me about the role, project, or collaboration."
                className="motion-smooth mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-fuchsia-400/40 focus:outline-none focus:ring-2 focus:ring-fuchsia-300/20"
              />
            </div>

            <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-zinc-500">
                Prefer email? Use the direct contact links.
              </div>
              <Button as="button" variant="primary" className="px-5">
                Send Message
              </Button>
            </div>
          </form>
        </div>
      </div>
    </Section>
  )
}

function Field({ label, placeholder, type = 'text' }) {
  return (
    <div>
      <label className="block text-xs font-medium uppercase tracking-wide text-zinc-400">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="motion-smooth mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-fuchsia-400/40 focus:outline-none focus:ring-2 focus:ring-fuchsia-300/20"
      />
    </div>
  )
}

