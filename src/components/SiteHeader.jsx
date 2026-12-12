import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
]

function SiteHeader({ name }) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .concat(document.querySelector('#contact'))
      .filter(Boolean)

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

      if (visible) setActiveSection(visible.target.id)
    }, { rootMargin: '-20% 0px -55%', threshold: [0.05, 0.25, 0.5] })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label={`${name}, home`}>
        {name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()}
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isOpen}
        aria-controls="primary-navigation"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav aria-label="Main navigation">
        <ul className={`nav-links ${isOpen ? 'is-open' : ''}`} id="primary-navigation">
          {links.map((link) => (
            <li key={link.href}>
              <a
                className={activeSection === link.href.slice(1) ? 'is-active' : ''}
                href={link.href}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a className="nav-contact" href="#contact" onClick={() => setIsOpen(false)}>
              Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default SiteHeader