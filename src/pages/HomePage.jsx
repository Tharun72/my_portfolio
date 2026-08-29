import Navbar from '../components/Navbar.jsx'
import HeroSection from '../sections/HeroSection.jsx'
import StatsSection from '../sections/StatsSection.jsx'
import AboutSection from '../sections/AboutSection.jsx'
import SkillsSection from '../sections/SkillsSection.jsx'
import LiveProblemSolverSection from '../sections/LiveProblemSolverSection.jsx'
import FeaturedProjectSection from '../sections/FeaturedProjectSection.jsx'
import ProjectsSection from '../sections/ProjectsSection.jsx'
import ExperienceSection from '../sections/ExperienceSection.jsx'
import ContactSection from '../sections/ContactSection.jsx'
import Footer from '../components/Footer.jsx'

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-zinc-950">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-grid opacity-[0.14]" />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(700px_circle_at_20%_10%,rgba(168,85,247,0.22),transparent_55%),radial-gradient(600px_circle_at_80%_0%,rgba(34,211,238,0.14),transparent_50%),radial-gradient(500px_circle_at_50%_90%,rgba(99,102,241,0.14),transparent_55%)]" />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-noise opacity-[0.06] mix-blend-overlay" />

      <Navbar />

      <main className="pt-16">
        <HeroSection />
        <StatsSection />
        <AboutSection />
        <SkillsSection />
        <LiveProblemSolverSection />
        <FeaturedProjectSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}

