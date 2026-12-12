import { ArrowDown, ArrowRight } from 'lucide-react'
import Reveal from './Reveal'

function Hero({ profile }) {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-grid">
        <Reveal className="hero-copy">
          <div className="eyebrow">{profile.name} <span>·</span> {profile.role}</div>
          <h1 id="hero-title">{profile.headline}<br />{profile.headlineSecondLine} <em>{profile.headlineAccent}</em></h1>
          <p className="hero-description">{profile.introduction}</p>
          <div className="hero-actions">
            <a className="button-primary" href="#work">Explore my work <ArrowRight size={16} aria-hidden="true" /></a>
            <a className="text-link" href="#about">A bit about me <ArrowDown size={14} aria-hidden="true" /></a>
          </div>
          {profile.stats?.length > 0 && (
            <dl className="hero-stats" aria-label="Professional highlights">
              {profile.stats.map((stat) => (
                <div key={stat.label}>
                  <dt>{stat.value}</dt>
                  <dd>{stat.label}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="scroll-cue">Scroll to explore</div>
        </Reveal>
        <div className="portrait-wrap">
          <img src={profile.image} alt={profile.imageAlt} />
          <div className="portrait-note">{profile.note}</div>
          <div className="portrait-ring portrait-ring-one" aria-hidden="true" />
          <div className="portrait-ring portrait-ring-two" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}

export default Hero