import {useEffect, useMemo, useRef, useState, type CSSProperties} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'framer-motion';
import {ArrowUpRight, Code2} from 'lucide-react';
import {
  Dish,
  Hub,
  Keyboard,
  Phosphor,
  Plot,
  Query,
  Relay,
  Sieve,
  Terminal,
} from '@lucasmarkes/hairline/react';
import {filters, projects, stats, type HairlineName, type Project, type ProjectCategory} from '../data/content';
import {Counter} from './Counter';
import {PointCloud} from './PointCloud';
import {Reveal} from './Reveal';

const figures: Record<HairlineName, typeof Relay> = {
  relay: Relay,
  phosphor: Phosphor,
  sieve: Sieve,
  query: Query,
  plot: Plot,
  terminal: Terminal,
  dish: Dish,
  hub: Hub,
  keyboard: Keyboard,
};

type Filter = 'all' | ProjectCategory;

/** Desktop, roomy and motion-friendly: the work becomes a pinned horizontal rail. */
const RAIL_QUERY = '(min-width: 72rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)';

function ProjectCard({project, reduce, rail}: {project: Project; reduce: boolean | null; rail: boolean}) {
  const Figure = figures[project.figure];
  const isWide = project.layout === 'wide';
  return (
    <motion.article
      layout={!reduce && !rail}
      initial={false}
      exit={reduce ? {opacity: 0} : {opacity: 0, scale: 0.97}}
      transition={{duration: 0.4, ease: [0.22, 1, 0.36, 1]}}
      className={`project ticks project--${project.layout}${project.flip && !rail ? ' project--flip' : ''}${rail ? ' project--rail' : ''}`}
    >
      <div className="project-top">
        <span className="project-index num">{project.index}</span>
        {project.status ? <span className="project-status">{project.status}</span> : null}
      </div>

      <div className="project-figure">
        <div className="figure-box">
          <Figure
            theme="light"
            intensity={isWide ? 0.72 : 0.62}
            play={isWide && !reduce}
            label={project.figureLabel}
            style={isWide && !rail ? {aspectRatio: '16 / 10'} : undefined}
          />
        </div>
      </div>

      <div className="project-body">
        <div className="project-heading">
          <h3 className="project-title">{project.title}</h3>
          <span className="project-cat">{project.category === 'web' ? 'Web' : 'AI & ML'}</span>
        </div>
        <p className="project-blurb">{project.blurb}</p>
        <ul className="project-tech" aria-label="Built with">
          {project.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="project-links">
          {project.live ? (
            <a className="project-link project-link--live" href={project.live} target="_blank" rel="noreferrer">
              Live demo
              <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </a>
          ) : null}
          {project.code ? (
            <a className="project-link" href={project.code} target="_blank" rel="noreferrer">
              <Code2 size={15} strokeWidth={1.75} aria-hidden="true" />
              Source code
            </a>
          ) : !project.live ? (
            <span className="project-note">Source not public yet</span>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}

export function Work() {
  const [filter, setFilter] = useState<Filter>('all');
  const reduce = useReducedMotion();
  const railRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const meterRef = useRef<HTMLSpanElement>(null);
  const [railOn, setRailOn] = useState(() => window.matchMedia(RAIL_QUERY).matches);
  const [range, setRange] = useState(0);
  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  const countFor = (id: Filter) => (id === 'all' ? projects.length : projects.filter((p) => p.category === id).length);

  useEffect(() => {
    const query = window.matchMedia(RAIL_QUERY);
    const sync = () => setRailOn(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  // How far the track travels: its full width minus one viewport of the rail.
  useEffect(() => {
    if (!railOn) {
      setRange(0);
      return;
    }
    const stage = railRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;
    const measure = () => setRange(Math.max(0, Math.round(track.scrollWidth - stage.clientWidth)));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(stage);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [railOn, filter]);

  // One passive scroll listener slides the track right to left and fills the meter.
  // Only two transforms are written per frame, so scrolling stays off React.
  useEffect(() => {
    if (!railOn) return;
    const stage = railRef.current;
    const track = trackRef.current;
    const meter = meterRef.current;
    if (!stage || !track) return;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const travel = stage.offsetHeight - window.innerHeight;
      const top = stage.getBoundingClientRect().top;
      const progress = travel <= 0 ? 0 : Math.min(1, Math.max(0, -top / travel));
      track.style.transform = `translate3d(${(-progress * range).toFixed(2)}px, 0, 0)`;
      if (meter) meter.style.transform = `scaleX(${progress.toFixed(4)})`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener('scroll', schedule, {passive: true});
    window.addEventListener('resize', schedule);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      track.style.transform = '';
      if (meter) meter.style.transform = '';
    };
  }, [railOn, range]);

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="gridlines" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="container">
        <div className="signal">
          <Reveal className="signal-copy">
            <p className="folio">
              <span className="pulse-dot" aria-hidden="true" />
              Live readout
            </p>
            <div className="signal-stats" role="list" aria-label="Key figures">
              {stats.map((s) => (
                <div className="signal-stat" role="listitem" key={s.unit}>
                  <div className="signal-figure">
                    <Counter value={s.value} decimals={s.decimals} pad={s.pad} />
                    <span className="signal-unit">{s.unit}</span>
                  </div>
                  <div className="signal-label">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="signal-visual" delay={0.1}>
            <div className="signal-cloud">
              <PointCloud className="signal-canvas" />
            </div>
            <p className="signal-caption">
              Live point cloud. Move your cursor over it to tilt the scan.
            </p>
          </Reveal>
        </div>

        <div className="work-head">
          <Reveal>
            <p className="folio">02 · Selected work</p>
            <h2 id="work-title" className="display work-title">
              What I’ve <span className="work-mark">built?</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="work-head-side">
            <p className="section-note">
              Nine builds across full-stack products, applied machine learning and the web. Move your cursor over any
              figure to wake it, or open the code.
            </p>
            <div className="work-bar">
              <div className="filters" role="group" aria-label="Filter projects">
                {filters.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className={`filter${filter === f.id ? ' is-active' : ''}`}
                    aria-pressed={filter === f.id}
                    onClick={() => setFilter(f.id)}
                  >
                    {f.label}
                    <span className="filter-count num">{countFor(f.id)}</span>
                  </button>
                ))}
              </div>
              <p className="work-count num" aria-live="polite">
                Showing {visible.length} of {projects.length}
              </p>
            </div>
          </Reveal>
        </div>

        <div
          ref={railRef}
          className={`work-rail${railOn ? ' is-rail' : ''}`}
          style={{'--rail-range': `${range}px`} as CSSProperties}
        >
          {railOn ? (
            <div className="work-rail-viewport">
              <div ref={trackRef} className="work-rail-track">
                {visible.map((project) => (
                  <ProjectCard key={project.id} project={project} reduce={reduce} rail />
                ))}
              </div>
              <div className="work-rail-chrome" aria-hidden="true">
                <span className="work-rail-label">Selected work · scroll</span>
                <span className="work-rail-meter">
                  <span ref={meterRef} className="work-rail-meter-fill" />
                </span>
              </div>
            </div>
          ) : (
            <Reveal className="work-grid" delay={0.1} y={26}>
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map((project) => (
                  <ProjectCard key={project.id} project={project} reduce={reduce} rail={false} />
                ))}
              </AnimatePresence>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
