import Container from './Container.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="text-sm text-zinc-400">
          © {new Date().getFullYear()} Tharun Raaj D A. Built with React + Tailwind.
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <a
            className="text-zinc-400 transition hover:text-zinc-100"
            href="#top"
          >
            Back to top
          </a>
          <a
            className="text-zinc-400 transition hover:text-zinc-100"
            href="#projects"
          >
            Projects
          </a>
          <a
            className="text-zinc-400 transition hover:text-zinc-100"
            href="#contact"
          >
            Contact
          </a>
        </div>
      </Container>
    </footer>
  )
}

