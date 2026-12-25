import type {ReactNode} from 'react';
import {motion, useReducedMotion} from 'framer-motion';

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

/** One shared reveal for the whole page: a short fade and rise, once, on scroll. */
export function Reveal({children, className, delay = 0, y = 18}: RevealProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? {opacity: 1} : {opacity: 0, y}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, margin: '0px 0px -8% 0px'}}
      transition={{duration: 0.7, ease: [0.22, 1, 0.36, 1], delay}}
    >
      {children}
    </motion.div>
  );
}
