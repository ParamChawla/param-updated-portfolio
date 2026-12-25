import {useRef} from 'react';
import {motion, useReducedMotion, useScroll, useTransform} from 'framer-motion';
import {ArrowUpRight, MapPin} from 'lucide-react';
import portrait from '../assets/param.jpg';
import {profile} from '../data/content';
import {scrollToId} from '../lib/lenis';

const RING_WORDS = 'FULL-STACK DEVELOPER · ELECTRONICS ENGINEER · FROM CIRCUITS TO SOFTWARE · BUILDER · ';

function Contours() {
  const lines = [];
  for (let i = 0; i < 17; i++) {
    const y = 24 + i * 44;
    const amp = 16 + (i % 5) * 7;
    lines.push(
      <path
        key={i}
        d={`M -60 ${y} C 150 ${y - amp} 280 ${y + amp} 440 ${y - amp * 0.55} S 780 ${y + amp * 0.85} 1100 ${y - amp * 0.35}`}
      />,
    );
  }
  return (
    <svg viewBox="0 0 1040 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {lines}
    </svg>
  );
}

const rise = {duration: 0.75, ease: [0.22, 1, 0.36, 1] as const};

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const {scrollYProgress} = useScroll({target: ref, offset: ['start start', 'end start']});
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 160]);
  const copyFade = useTransform(scrollYProgress, [0, 0.9], [1, reduce ? 1 : 0.3]);

  return (
    <section ref={ref} className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-contours" aria-hidden="true">
        <Contours />
      </div>
      <div className="gridlines" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="container intro-grid">
        <motion.div className="intro-copy" style={{y: copyY, opacity: copyFade}}>
          <motion.p
            className="hero-eyebrow"
            initial={reduce ? false : {opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{...rise, duration: 0.6}}
          >
            <span className="pulse-dot" aria-hidden="true" />
            Hello, I’m
          </motion.p>

          <h1 id="hero-title" className="hero-title">
            <span className="hero-line">
              <motion.span
                className="hero-line-inner"
                initial={reduce ? false : {y: '106%'}}
                animate={{y: '0%'}}
                transition={{duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0.08}}
              >
                Param
              </motion.span>
            </span>
            <span className="hero-line">
              <motion.span
                className="hero-line-inner"
                initial={reduce ? false : {y: '106%'}}
                animate={{y: '0%'}}
                transition={{duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0.18}}
              >
                Chawla<span className="hero-dot">.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero-sub"
            initial={reduce ? false : {opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{...rise, delay: 0.34}}
          >
            Developer. Engineer. Builder.
          </motion.p>

          <motion.p
            className="hero-lede"
            initial={reduce ? false : {opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{...rise, delay: 0.42}}
          >
            {profile.lede}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={reduce ? false : {opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{...rise, delay: 0.5}}
          >
            <a
              className="pill pill--primary"
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                scrollToId('#work');
                history.replaceState(null, '', '#work');
              }}
            >
              View my work
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </a>
            <a
              className="pill pill--ghost"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToId('#contact');
                history.replaceState(null, '', '#contact');
              }}
            >
              Get in touch
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.ul
            className="hero-meta"
            initial={reduce ? false : {opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{...rise, delay: 0.6}}
          >
            <li>
              <MapPin size={15} strokeWidth={1.8} aria-hidden="true" />
              Based in Bhubaneswar, India
            </li>
            <li>
              <span className="pulse-dot" aria-hidden="true" />
              Open to internships &amp; full-time roles
            </li>
          </motion.ul>
        </motion.div>

        <motion.div
          className="hero-visual"
          style={{y: visualY}}
          initial={reduce ? false : {opacity: 0, scale: 0.93}}
          animate={{opacity: 1, scale: 1}}
          transition={{duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2}}
        >
          <div className="hero-ring" aria-hidden="true">
            <svg viewBox="0 0 200 200">
              <defs>
                <path id="hero-ring-path" d="M 100,100 m -87,0 a 87,87 0 1,1 174,0 a 87,87 0 1,1 -174,0" />
              </defs>
              <text>
                <textPath href="#hero-ring-path">{RING_WORDS}</textPath>
              </text>
            </svg>
          </div>
          <div className="hero-portrait">
            <img
              src={portrait}
              alt="Param Chawla taking a mirror selfie in a denim jacket"
              width="1000"
              height="1000"
              fetchPriority="high"
            />
          </div>
          <p className="hero-visual-tag" aria-hidden="true">
            <span className="hero-visual-rule" />
            From circuits to software
          </p>
        </motion.div>
      </div>

      <motion.button
        type="button"
        className="hero-scroll"
        onClick={() => {
          scrollToId('#profile');
          history.replaceState(null, '', '#profile');
        }}
        initial={reduce ? false : {opacity: 0}}
        animate={{opacity: 1}}
        transition={{delay: 0.9, duration: 0.7}}
      >
        <span className="hero-scroll-label">Scroll to explore</span>
        <span className="hero-scroll-track" aria-hidden="true">
          <span className="hero-scroll-dot" />
        </span>
      </motion.button>
    </section>
  );
}
