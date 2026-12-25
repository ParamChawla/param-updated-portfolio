import {useEffect, useState, type MouseEvent} from 'react';
import {AnimatePresence, motion, useScroll, useSpring} from 'framer-motion';
import {ArrowUpRight} from 'lucide-react';
import {Mark} from './Mark';
import {profile} from '../data/content';
import {lockScroll, scrollToId} from '../lib/lenis';

const links = [
  {id: 'work', label: 'Work', index: '01'},
  {id: 'about', label: 'About', index: '02'},
  {id: 'experience', label: 'Experience', index: '03'},
  {id: 'contact', label: 'Contact', index: '04'},
];

export function Nav() {
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState('top');
  const [open, setOpen] = useState(false);
  const {scrollYProgress} = useScroll();
  const progress = useSpring(scrollYProgress, {stiffness: 150, damping: 28, mass: 0.4});

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 160);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      {rootMargin: '-42% 0px -52% 0px', threshold: 0},
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 62rem)');
    const onDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onDesktop);
    return () => {
      document.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onDesktop);
      lockScroll(false);
    };
  }, [open]);

  const jump = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setOpen(false);
    lockScroll(false);
    window.requestAnimationFrame(() => {
      scrollToId(`#${id}`);
      history.replaceState(null, '', `#${id}`);
    });
  };

  return (
    <>
      <motion.div className="progress" style={{scaleX: progress}} aria-hidden="true" />

      <header className={`site-nav${compact ? ' is-compact' : ''}${open ? ' is-open' : ''}`}>
        <div className="container nav-wrap">
          <div className="pill-nav">
            <a className="brand" href="#top" aria-label="Param Chawla, back to top">
              <span className="brand-mono" aria-hidden="true">
                <Mark size={18} />
              </span>
              <span className="brand-name">Param Chawla</span>
            </a>

            <nav className="nav-links" aria-label="Primary">
              {links.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  className={`nav-link${active === l.id ? ' is-active' : ''}`}
                  aria-current={active === l.id ? 'true' : undefined}
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <div className="nav-actions">
              <a className="nav-cta" href="#contact">
                Let’s talk
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              </a>
              <button
                type="button"
                className="menu-btn menu-btn--mobile"
                aria-expanded={open}
                aria-controls="menu"
                onClick={() => setOpen((v) => !v)}
              >
                {open ? 'Close' : 'Menu'}
                <span className="menu-dot" aria-hidden="true" />
              </button>
            </div>
          </div>

          <button
            type="button"
            className="menu-btn menu-btn--float"
            aria-expanded={open}
            aria-controls="menu"
            tabIndex={compact || open ? 0 : -1}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'Close' : 'Menu'}
            <span className="menu-dot" aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="menu"
            className="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{opacity: 0, clipPath: 'inset(0 0 100% 0)'}}
            animate={{opacity: 1, clipPath: 'inset(0 0 0% 0)'}}
            exit={{opacity: 0, clipPath: 'inset(0 0 100% 0)', transition: {duration: 0.4, ease: [0.76, 0, 0.24, 1]}}}
            transition={{duration: 0.6, ease: [0.76, 0, 0.24, 1]}}
          >
            <div className="gridlines" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="container menu-inner">
              <nav className="menu-links" aria-label="Menu">
                {links.map((l, i) => (
                  <motion.a
                    key={l.id}
                    href={`#${l.id}`}
                    className="menu-link"
                    initial={{y: 70, opacity: 0}}
                    animate={{y: 0, opacity: 1}}
                    exit={{y: 0, opacity: 0, transition: {duration: 0.2, delay: 0, ease: 'easeIn'}}}
                    transition={{delay: 0.14 + i * 0.06, duration: 0.65, ease: [0.22, 1, 0.36, 1]}}
                    onClick={jump(l.id)}
                  >
                    <span className="menu-index">{l.index}</span>
                    <span className="menu-word">{l.label}</span>
                    <ArrowUpRight className="menu-arrow" size={44} strokeWidth={1.25} aria-hidden="true" />
                  </motion.a>
                ))}
              </nav>

              <motion.aside
                className="menu-aside"
                initial={{opacity: 0, y: 24}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, transition: {duration: 0.2, delay: 0, ease: 'easeIn'}}}
                transition={{delay: 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1]}}
              >
                <div className="menu-block">
                  <span className="folio">Email</span>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </div>
                <div className="menu-block">
                  <span className="folio">Based in</span>
                  <p>{profile.location}</p>
                </div>
                <div className="menu-block">
                  <span className="folio">Elsewhere</span>
                  <p className="menu-socials">
                    <a href={profile.github} target="_blank" rel="noreferrer">
                      GitHub ↗
                    </a>
                    <a href={profile.linkedin} target="_blank" rel="noreferrer">
                      LinkedIn ↗
                    </a>
                    <a href={profile.instagram} target="_blank" rel="noreferrer">
                      Instagram ↗
                    </a>
                  </p>
                </div>
              </motion.aside>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
