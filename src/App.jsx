import { ArrowUpRight } from 'lucide-react'
import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'
import Hero from './components/Hero'
import SiteHeader from './components/SiteHeader'
import WorkSection from './components/WorkSection'
import { portfolio } from './data/portfolio'
import './App.css'

function App() {
  const initials = portfolio.name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()

  return (
    <>
      <SiteHeader name={portfolio.name} />
      <main>
        <Hero profile={portfolio.profile} />
        <WorkSection projects={portfolio.projects} />
        <AboutSection about={portfolio.about} />
        <ContactSection contact={portfolio.contact} />
      </main>
      <footer className="site-footer">
        <a className="footer-mark" href="#home" aria-label="Back to top">
          {initials}
        </a>
        <p>Designed with intention. Built for what&apos;s next.</p>
        <a className="back-to-top" href="#home">
          Back to top <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </footer>
    </>
  )
}

export default App
