import { personal, socials } from './data/portfolio'
import { Section } from './components/ui/Section'
import { GlassCard } from './components/ui/GlassCard'
import { GradientText } from './components/ui/GradientText'
import { MagneticButton } from './components/ui/MagneticButton'
import { Reveal } from './components/ui/Reveal'

// Phase 2 shell: design-system preview only. Navbar, Hero and page sections arrive in later phases.
export default function App() {
  return (
    <main>
      <Section id="foundation" eyebrow="Phase 2" title={personal.name} description={personal.role}>
        <Reveal>
          <GlassCard className="flex flex-col gap-6 p-8">
            <p className="font-display text-2xl font-semibold tracking-tight">
              Design system ready. <GradientText>AI/ML Engineer</GradientText> · Python Developer
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-muted">
              Inter for body text, Space Grotesk for display headings and JetBrains Mono for technical labels - on a
              charcoal canvas with restrained blue accents.
            </p>
            <div className="flex flex-wrap gap-3">
              <MagneticButton as="a" href={socials[0].href} target="_blank" rel="noreferrer">
                GitHub
              </MagneticButton>
              <MagneticButton as="a" href={socials[2].href} variant="secondary">
                Email
              </MagneticButton>
            </div>
          </GlassCard>
        </Reveal>
      </Section>
    </main>
  )
}
