import {useRef} from 'react';
import {motion, useScroll, useSpring} from 'framer-motion';
import {experience} from '../data/content';
import {Reveal} from './Reveal';

export function Experience() {
  const trackRef = useRef<HTMLDivElement>(null);
  const {scrollYProgress} = useScroll({target: trackRef, offset: ['start 82%', 'end 62%']});
  const fill = useSpring(scrollYProgress, {stiffness: 90, damping: 26, mass: 0.4});

  return (
    <section id="experience" className="section xp" aria-labelledby="experience-title">
      <div className="gridlines" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="container">
        <div className="xp-head">
          <Reveal>
            <p className="folio folio--ink">04 · Experience</p>
            <h2 id="experience-title" className="display xp-title">
              Where I’ve worked
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="section-note section-note--ink">
              Three engineering internships across full-stack development and live industrial systems, plus a
              year-round volunteering role helping organise one of Asia’s largest open trade fairs.
            </p>
          </Reveal>
        </div>

        <div className="timeline" ref={trackRef}>
          <div className="timeline-rail" aria-hidden="true">
            <motion.span className="timeline-fill" style={{scaleY: fill}} />
          </div>

          {experience.map((x, i) => (
            <Reveal key={x.org} className={`xp-row${i % 2 === 1 ? ' xp-row--flip' : ''}`} y={26}>
              <article className="xp-card">
                <div className="xp-card-top">
                  <span className="xp-period">{x.period}</span>
                  <span className="xp-kind">{x.kind}</span>
                </div>
                <h3 className="xp-org">{x.org}</h3>
                <p className="xp-role">{x.role}</p>
                {x.points.length > 0 ? (
                  <ul className="xp-points">
                    {x.points.map((point) => (
                      <li key={point.slice(0, 28)}>{point}</li>
                    ))}
                  </ul>
                ) : null}
              </article>

              <div className="xp-mid" aria-hidden="true">
                <span className="xp-node" />
              </div>

              <div className="xp-ghost" aria-hidden="true">
                <span className="xp-ghost-num">{x.index}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
