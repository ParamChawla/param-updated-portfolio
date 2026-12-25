import {about, profile} from '../data/content';
import {Reveal} from './Reveal';

const facts = [
  {
    label: 'Studying',
    body: 'B.Tech in Electronics & Computer Science Engineering at KIIT, Bhubaneswar, with a CGPA of 9.01.',
  },
  {
    label: 'Building',
    body: 'Nine projects across full-stack web, applied machine learning and embedded systems.',
  },
  {
    label: 'Coordinating',
    body: 'NSS Event Coordinator at Bali Jatra, leading a team of 15 volunteers on waste management operations.',
  },
];

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="gridlines" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="container">
        <div className="about-head">
          <Reveal>
            <p className="folio folio--ink">03 · Hardware &amp; software</p>
            <h2 id="about-title" className="display about-title">
              I work where hardware meets software<span className="accent-dot accent-dot--ink">.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="about-head-side">
            <p className="section-note section-note--ink">
              Electronics engineer by degree, full-stack developer by practice. My work moves between the factory floor
              and the browser.
            </p>
          </Reveal>
        </div>

        <div className="about-grid">
          <div className="about-narrative">
            <Reveal>
              <div className="about-paragraphs">
                {about.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="about-readout">
                <div className="readout-figure">
                  <span className="num">{profile.cgpa}</span>
                  <span className="readout-unit">CGPA</span>
                </div>
                <div className="readout-meta">
                  <span>{profile.degree}</span>
                  <span>{profile.college}</span>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="about-side">
            <div className="about-cards">
              {facts.map((f, i) => (
                <Reveal key={f.label} delay={i * 0.05}>
                  <article className="fact-card">
                    <h3 className="fact-title">{f.label}</h3>
                    <p>{f.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <div className="skills">
                <p className="folio folio--ink">Toolkit</p>
                <div className="skills-grid">
                  {about.skillGroups.map((g) => (
                    <div className="skill-group" key={g.name}>
                      <h3 className="skill-name">{g.name}</h3>
                      <p className="skill-list">{g.items.join(' · ')}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
