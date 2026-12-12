import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import Reveal from './Reveal'

function ContactSection({ contact }) {
  return (
    <section className="contact-section section-shell" id="contact" aria-labelledby="contact-title">
      <Reveal className="contact-inner">
        <div className="contact-copy">
          <div className="section-kicker">The next good thing</div>
          <h2 id="contact-title">{contact.heading}<br />{contact.headingSecondLine} <em>{contact.headingAccent}</em></h2>
          <p>{contact.description}</p>
        </div>
        <div className="contact-actions">
          <a className="button-primary" href={`mailto:${contact.email}`}>
            <Mail size={16} aria-hidden="true" /> Say hello <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a className="contact-phone" href={`tel:${contact.phone.replace(/\s/g, '')}`}>
            <Phone size={14} aria-hidden="true" /> {contact.phone}
          </a>
          <div className="social-links" aria-label="Social links">
            {contact.social.map((link) => (
              <a href={link.href} key={link.label} target="_blank" rel="noreferrer">
                {link.label} <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export default ContactSection