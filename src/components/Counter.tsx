import {useEffect, useRef, useState} from 'react';
import {useInView, useReducedMotion} from 'framer-motion';

type CounterProps = {
  value: number;
  decimals?: number;
  pad?: number;
  duration?: number;
};

/** A measured figure that counts up once when it first enters the viewport. */
export function Counter({value, decimals = 0, pad = 0, duration = 1400}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, {once: true, margin: '0px 0px -10% 0px'});
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration, reduce]);

  const text = decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString().padStart(pad, '0');
  return (
    <span ref={ref} className="num">
      {text}
    </span>
  );
}
