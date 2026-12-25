import Lenis from 'lenis';

let lenis: Lenis | null = null;
let rafId = 0;

/**
 * Page-wide inertia scrolling. Skipped entirely under prefers-reduced-motion
 * (and torn down live if the preference flips).
 */
export function initSmoothScroll() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  const start = () => {
    if (reduce.matches || lenis) return;
    lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 1.05,
      touchMultiplier: 1.35,
    });
    const frame = (time: number) => {
      lenis?.raf(time);
      rafId = requestAnimationFrame(frame);
    };
    rafId = requestAnimationFrame(frame);
  };

  const stop = () => {
    cancelAnimationFrame(rafId);
    lenis?.destroy();
    lenis = null;
  };

  /** Same-page anchors glide through Lenis; the skip link keeps its native jump. */
  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    const target = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
    if (!target || target.classList.contains('skip-link')) return;
    const href = target.getAttribute('href');
    if (!href || href === '#') return;
    const id = href.slice(1);
    if (id !== 'top' && !document.getElementById(id)) return;
    event.preventDefault();
    scrollToId(href, 1.3);
    history.replaceState(null, '', href);
  };

  start();

  // Deep links (e.g. /#experience) get reset while Lenis boots. Once fonts and layout settle,
  // refresh Lenis' dimensions (the pinned rail grows the page after mount) and land on the target.
  const landOnHash = () => {
    const hash = window.location.hash;
    if (!hash || hash === '#top') return;
    const el = document.getElementById(hash.slice(1));
    if (!el) return;
    if (lenis) {
      lenis.resize();
      lenis.scrollTo(el, {immediate: true});
    } else {
      el.scrollIntoView({block: 'start'});
    }
  };
  const fontsReady = 'fonts' in document ? document.fonts.ready : Promise.resolve();
  void fontsReady.then(() => requestAnimationFrame(() => requestAnimationFrame(landOnHash)));

  document.addEventListener('click', onClick);
  const onChange = () => (reduce.matches ? stop() : start());
  reduce.addEventListener('change', onChange);

  return () => {
    reduce.removeEventListener('change', onChange);
    document.removeEventListener('click', onClick);
    stop();
  };
}

/** Scroll to a hash target through Lenis when it is running, otherwise natively. */
export function scrollToId(hash: string, duration = 1.35) {
  const id = hash.replace(/^#/, '');
  if (id === 'top') {
    if (lenis) lenis.scrollTo(0, {duration});
    else window.scrollTo({top: 0, behavior: 'auto'});
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, {duration});
  else el.scrollIntoView({block: 'start'});
}

/** Hold the page still while the menu overlay is open. */
export function lockScroll(locked: boolean) {
  if (locked) lenis?.stop();
  else lenis?.start();
  document.documentElement.classList.toggle('is-locked', locked);
}
