import {ArrowDown, ArrowUpRight} from 'lucide-react';
import {Reveal} from './Reveal';
import {Ticker} from './Ticker';

const stack = ['React', 'Node.js', 'Python', 'C / C++', 'Java', 'Embedded C', 'AI / ML', 'MySQL', 'Git'];

export function Profile() {
  return (
    <section id="profile" className="profile" aria-labelledby="profile-title">
      <div className="container profile-grid">
        <div className="profile-head">
          <Reveal>
            <p className="folio folio--ink">01 · Profile</p>
            <h2 id="profile-title" className="display display--sm">
              Builder Profile
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="profile-line">
              I build web products, AI tools and embedded systems while finishing my B.Tech in Electronics &amp;
              Computer Science at KIIT.
            </p>
          </Reveal>
        </div>

        <Reveal className="profile-stack" delay={0.1}>
          <ul className="stack-pills" aria-label="Core stack">
            {stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="profile-cta" delay={0.16}>
          <a className="round-icon" href="#work" aria-label="Jump to selected work">
            <ArrowDown size={22} strokeWidth={1.6} aria-hidden="true" />
          </a>
          <div className="profile-cta-text">
            <span className="folio folio--ink">Selected work</span>
            <span className="profile-cta-line">Nine projects to explore</span>
          </div>
          <a className="pill pill--ink" href="#work">
            View projects
            <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
      <Ticker />
    </section>
  );
}
