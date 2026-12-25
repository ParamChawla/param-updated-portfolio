import {useEffect, useState} from 'react';
import {ArrowUp} from 'lucide-react';
import {Mark} from './Mark';
import {profile} from '../data/content';
import {scrollToId} from '../lib/lenis';

function IshTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);
  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(now);
  return (
    <span className="footer-time">
      <span className="num">{time}</span> IST, Bhubaneswar
    </span>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      className={`to-top${show ? '' : ' is-off'}`}
      aria-label="Back to top"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      onClick={() => {
        scrollToId('#top');
        history.replaceState(null, '', '#top');
      }}
    >
      Top
      <ArrowUp size={14} strokeWidth={2} aria-hidden="true" />
    </button>
  );
}

export function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <a className="brand" href="#top" aria-label="Param Chawla, back to top">
                <span className="brand-mono" aria-hidden="true">
                  <Mark size={18} />
                </span>
                <span className="brand-name">Param Chawla</span>
              </a>
              <p>From circuits to shipped software.</p>
            </div>

            <nav className="footer-links" aria-label="Footer">
              <a href="#work">Work</a>
              <a href="#about">About</a>
              <a href="#experience">Experience</a>
              <a href="#contact">Contact</a>
            </nav>

            <div className="footer-mail">
              <span className="folio">Say hello</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
          </div>

          <div className="footer-wordmark" aria-hidden="true" />

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Param Chawla</span>
            <IshTime />
            <span>Built with React, Astryx and Hairline</span>
          </div>
        </div>
      </footer>
      <BackToTop />
    </>
  );
}
