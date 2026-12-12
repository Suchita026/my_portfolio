import Reveal from './Reveal'

function AboutSection({ about }) {
  return (
    <section className="about-section section-shell" id="about" aria-labelledby="about-title">
      <div className="about-layout">
        <Reveal>
          <div className="section-kicker">The person behind the work</div>
          <div className="about-heading"><h2 id="about-title">{about.heading} <em>{about.headingAccent}</em></h2></div>
          <p className="about-copy">{about.description}</p>
        </Reveal>
        <Reveal>
          <h3 className="skills-title">Things I bring to the table</h3>
          <ul className="skills-list">
            {about.skills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
          <ol className="timeline">
            {about.experience.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.detail}</span>
              </li>
            ))}
          </ol>
          <h3 className="timeline-title">Education &amp; credentials</h3>
          <ol className="timeline">
            {about.education.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.detail}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
      {about.achievements?.length > 0 && (
        <Reveal className="achievements-section">
          <h3 className="timeline-title">Achievements &amp; certifications</h3>
          <ul className="achievements-list">
            {about.achievements.map((achievement) => (
              <li key={achievement}>{achievement}</li>
            ))}
          </ul>
        </Reveal>
      )}
    </section>
  )
}

export default AboutSection