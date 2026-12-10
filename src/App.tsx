import { Navbar } from './components/layout/Navbar'
import { Hero } from './components/hero/Hero'
import { About } from './components/about/About'
import { Skills } from './components/skills/Skills'
import { Projects } from './components/projects/Projects'
import { Section } from './components/ui/Section'

const pending: Record<string, string> = {
  experience: 'Internship, achievements and certifications - coming in Phase 5.',
  contact: 'Contact details and links - coming in Phase 5.',
}

export default function App() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        {Object.entries(pending).map(([id, message]) => (
          <Section key={id} id={id} className="py-16 sm:py-20">
            <div className="rounded-lg border border-dashed border-border-subtle px-6 py-10">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{id}</p>
              <p className="mt-2 max-w-md text-sm text-muted">{message}</p>
            </div>
          </Section>
        ))}
      </main>
    </>
  )
}
