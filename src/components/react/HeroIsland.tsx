import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Clock, Phone, ShieldCheck } from 'lucide-react';
import { heroSlides } from '../../lib/data';
import { SITE } from '../../lib/site';

const INTERVAL = 7000;

export default function HeroIsland() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = heroSlides.length;
  const go = useCallback((d: number) => setI((v) => (v + d + n) % n), [n]);

  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => go(1), INTERVAL);
    return () => clearTimeout(t);
  }, [i, paused, reduce, go]);

  const s = heroSlides[i];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured care"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="sync">
        <motion.img
          key={s.image}
          src={s.image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: 0, scale: reduce ? 1 : 1.12 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.2 }, scale: { duration: 9, ease: 'linear' } }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/50" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-40 pt-40 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            aria-live="polite"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <p className="eyebrow eyebrow-light">{s.eyebrow}</p>
            <h1 className="mt-6 text-5xl font-semibold sm:text-6xl lg:text-7xl">{s.title}</h1>
            <p className="mt-6 max-w-xl text-lg text-white/85 sm:text-xl">{s.text}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="/#contact" className="btn btn-primary">
                Book an Appointment <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a href="/#services" className="btn btn-outline-light">
                Our Services
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-28 z-10 mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
        <div className="flex items-center gap-3" role="tablist" aria-label="Choose slide">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              role="tab"
              aria-selected={idx === i}
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setI(idx)}
              className="group flex h-11 w-16 items-center"
            >
              <span className="relative block h-[3px] w-full overflow-hidden rounded bg-white/30">
                {idx === i && (
                  <motion.span
                    key={`${i}-${paused}`}
                    className="absolute inset-y-0 left-0 bg-crimson"
                    initial={{ width: 0 }}
                    animate={{ width: reduce ? '100%' : paused ? '0%' : '100%' }}
                    transition={{ duration: paused ? 0 : INTERVAL / 1000, ease: 'linear' }}
                  />
                )}
              </span>
            </button>
          ))}
          <span className="ml-3 font-serif text-sm tracking-widest text-white/80">
            0{i + 1} / 0{n}
          </span>
        </div>
        <div className="flex gap-2">
          <button onClick={() => go(-1)} aria-label="Previous slide" className="flex h-12 w-12 items-center justify-center rounded-md border border-white/40 hover:bg-white hover:text-navy">
            <ChevronLeft size={20} />
          </button>
          <button onClick={() => go(1)} aria-label="Next slide" className="flex h-12 w-12 items-center justify-center rounded-md border border-white/40 hover:bg-white hover:text-navy">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Info strip */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-white/15 bg-ink/70 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl gap-4 px-6 py-5 text-sm sm:grid-cols-3 lg:px-8">
          <a href={SITE.phoneHref} className="inline-flex items-center gap-3">
            <Phone size={20} className="text-crimson" aria-hidden="true" />
            <span><span className="block text-xs uppercase tracking-widest text-white/60">Call us</span>{SITE.phone}</span>
          </a>
          <span className="inline-flex items-center gap-3">
            <Clock size={20} className="text-crimson" aria-hidden="true" />
            <span><span className="block text-xs uppercase tracking-widest text-white/60">Open</span>{SITE.hours}</span>
          </span>
          <span className="inline-flex items-center gap-3">
            <ShieldCheck size={20} className="text-crimson" aria-hidden="true" />
            <span><span className="block text-xs uppercase tracking-widest text-white/60">Convenient</span>Same-day walk-ins welcome</span>
          </span>
        </div>
      </div>
    </section>
  );
}
