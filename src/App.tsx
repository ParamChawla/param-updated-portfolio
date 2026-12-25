import {useEffect} from 'react';
import {Theme} from '@astryxdesign/core/theme';
import {vantageTheme} from './theme/vantage';
import {initSmoothScroll} from './lib/lenis';
import {Nav} from './components/Nav';
import {Hero} from './components/Hero';
import {Profile} from './components/Profile';
import {Work} from './components/Work';
import {About} from './components/About';
import {Experience} from './components/Experience';
import {Contact} from './components/Contact';
import {Footer} from './components/Footer';

export default function App() {
  useEffect(() => initSmoothScroll(), []);

  return (
    <Theme theme={vantageTheme} mode="dark">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Profile />
        <Work />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </Theme>
  );
}
