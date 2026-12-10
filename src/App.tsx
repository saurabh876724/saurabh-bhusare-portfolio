import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/hero/Hero'
import { About } from './components/about/About'
import { Skills } from './components/skills/Skills'
import { Projects } from './components/projects/Projects'
import { Experience } from './components/experience/Experience'
import { Achievements } from './components/achievements/Achievements'
import { Contact } from './components/contact/Contact'
import { PortfolioAssistant } from './components/PortfolioAssistant'

export default function App() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <PortfolioAssistant />
    </>
  )
}
