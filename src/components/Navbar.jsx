import Container from './Container.jsx'
import Button from './Button.jsx'
import { focusProjects } from '../utils/projectsFocus.js'

const links = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'solver', label: 'Live Demo' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const onViewProjects = (e) => {
    e.preventDefault()
    focusProjects({ filter: 'All' })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-zinc-950/70 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <a
          href="#top"
          className="group inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-zinc-100"
        >
          <span className="relative grid h-8 w-8 place-items-center rounded-xl border border-white/10 bg-white/[0.03]">
            <span className="text-gradient text-base font-bold">T</span>
          </span>
          <span className="hidden sm:block">Tharun Raaj D A</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="rounded-lg px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/[0.06] hover:text-zinc-50"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            href="#projects"
            onClick={onViewProjects}
            variant="secondary"
            className="hidden sm:inline-flex"
          >
            View Projects
          </Button>
          <Button href="#contact">Contact</Button>
        </div>
      </Container>
    </header>
  )
}

