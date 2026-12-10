import { Navbar } from './components/layout/Navbar'
import { Hero } from './components/hero/Hero'
import { Section } from './components/ui/Section'
import { navigation } from './data/portfolio'

const upcoming: Record<string, string> = {
  about: 'Profile, focus areas and education - arriving in the next phase.',
  skills: 'Grouped technical stack - arriving in the next phase.',
  projects: 'Featured project showcase - arriving in the next phase.',
  experience: 'Internship, achievements and certifications - arriving in the next phase.',
  contact: 'Contact details and links - arriving in the next phase.',
}

export default function App() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        {navigation.map((item) => (
          <Section key={item.id} id={item.id} className="py-16 sm:py-20">
            <div className="rounded-lg border border-dashed border-border-subtle px-6 py-10">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{item.label}</p>
              <p className="mt-2 max-w-md text-sm text-muted">{upcoming[item.id]}</p>
            </div>
          </Section>
        ))}
      </main>
    </>
  )
}
