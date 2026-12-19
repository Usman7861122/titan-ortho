import { motion, useReducedMotion } from 'motion/react';

// Uses the real Titan logo artwork, split into icon + wordmark so the icon can animate.
// Red-dot positions (percent of icon) were measured from the logo file itself.
const dots = [
  { x: 25.41, y: 24.86 }, { x: 49.38, y: 30.06 }, { x: 83.99, y: 33.44 },
  { x: 50.53, y: 38.35 }, { x: 34.73, y: 39.16 }, { x: 44.64, y: 49.76 },
  { x: 45.97, y: 71.66 }, { x: 33.35, y: 83.69 }, { x: 53.71, y: 88.68 },
];

interface Props {
  tone?: 'light' | 'dark'; // light = white artwork for dark backgrounds
  compact?: boolean;
}

export default function Logo({ tone = 'light', compact = false }: Props) {
  const reduce = useReducedMotion();
  const suffix = tone === 'light' ? 'light' : 'dark';
  const h = compact ? 'h-12' : 'h-16';

  return (
    <motion.a
      href="/"
      aria-label="Titan Orthopedics and Physical Therapy, home"
      className="group relative inline-flex items-center gap-3 rounded-md py-1"
      initial="rest"
      whileHover="hover"
      whileFocus="hover"
      animate="rest"
    >
      {/* Icon: gentle float + pulsing halos on every red joint; spins and glows on hover */}
      <motion.span
        className={`relative block aspect-square ${h} transition-[height] duration-500`}
        variants={{
          rest: { rotate: 0, scale: 1 },
          hover: { rotate: reduce ? 0 : 360, scale: 1.08 },
        }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        {!reduce &&
          dots.map((d, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="pointer-events-none absolute h-[9%] w-[9%] rounded-full bg-crimson/70 blur-[1px]"
              style={{ left: `${d.x}%`, top: `${d.y}%`, translateX: '-50%', translateY: '-50%' }}
              animate={{ scale: [0.8, 3.4], opacity: [0.85, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.24, ease: 'easeOut' }}
            />
          ))}
        <img
          src={`/images/brand/logo-icon-${suffix}.png`}
          alt=""
          width="242"
          height="240"
          className="relative z-10 h-full w-full object-contain transition-[filter] duration-500 group-hover:[filter:drop-shadow(0_0_10px_rgba(212,42,60,.75))]"
        />
      </motion.span>

      <span className="relative block overflow-hidden">
        <motion.img
          src={`/images/brand/logo-wordmark-${suffix}.png`}
          alt="Titan Orthopedics and Physical Therapy"
          width="498"
          height="240"
          className={`${h} w-auto transition-[height] duration-500`}
          variants={{ rest: { x: 0 }, hover: { x: 3 } }}
          transition={{ duration: 0.4 }}
        />
        {/* sweeping underline */}
        <motion.span
          aria-hidden="true"
          className="absolute -bottom-0.5 left-0 h-[2px] w-full origin-left bg-crimson"
          variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }}
          transition={{ duration: 0.45 }}
        />
        {/* light sheen passing over the wordmark */}
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/40 to-transparent"
          variants={{ rest: { x: '-100%', opacity: 0 }, hover: { x: ['-100%', '420%'], opacity: [0, 1, 0] } }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
        />
      </span>
    </motion.a>
  );
}
