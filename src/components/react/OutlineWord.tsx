import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

/** Big outlined word. A red glow of the outline travels along the letters as the page scrolls. */
export default function OutlineWord({ word = 'Titan' }: { word?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const pos = useTransform(scrollYProgress, [0, 1], ['62% 0', '14% 0']);

  const base = 'select-none font-serif text-[16rem] font-bold uppercase leading-none text-transparent';
  const grad = 'linear-gradient(90deg, transparent 42%, #000 50%, transparent 58%)';

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none relative inline-block">
      <span className={`${base} [-webkit-text-stroke:1.5px_rgba(11,42,64,.10)]`}>{word}</span>
      <motion.span
        className={`${base} absolute inset-0 [-webkit-text-stroke:2.5px_#d42a3c] drop-shadow-[0_0_6px_rgba(212,42,60,.45)]`}
        style={{
          WebkitMaskImage: grad,
          maskImage: grad,
          WebkitMaskSize: '500% 100%',
          maskSize: '500% 100%',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: reduce ? '37% 0' : pos,
          maskPosition: reduce ? '37% 0' : pos,
        }}
      >
        {word}
      </motion.span>
    </div>
  );
}
