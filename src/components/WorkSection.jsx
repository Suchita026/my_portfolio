import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'

function WorkSection({ projects }) {
  return (
    <section className="work-section section-shell" id="work" aria-labelledby="work-title">
      <Reveal className="section-heading">
        <div>
          <div className="section-kicker">Selected work</div>
          <h2 id="work-title">A few things I&apos;ve<br /><span>put into the world.</span></h2>
        </div>
        <p>Thoughtful work, useful outcomes, and a little detail worth noticing.</p>
      </Reveal>
      <div className="project-grid">
        {projects.map((project, index) => (
          <Reveal className="project-card" key={project.title}>
            <div className="project-image">
              <img src={project.image} alt={project.imageAlt} loading="lazy" />
            </div>
            <div className="project-info">
              <div>
                <div className="project-type">0{index + 1} · {project.category}</div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <span className="project-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default WorkSection