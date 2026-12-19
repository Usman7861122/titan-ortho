import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { testimonials } from '../../lib/data';

export default function Testimonials() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;

  useEffect(() => {
    if (paused || reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 7000);
    return () => clearInterval(t);
  }, [paused, reduce, n]);

  const t = testimonials[i];
  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Patient testimonials"
    >
      <Quote className="absolute -left-2 -top-10 h-24 w-24 text-crimson/30 lg:-left-10" aria-hidden="true" />
      <div className="min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.figure
            key={i}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.5 }}
            aria-live="polite"
          >
            <div className="flex gap-1 text-gold" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, k) => (
                <Star key={k} size={20} fill="currentColor" aria-hidden="true" />
              ))}
            </div>
            <blockquote className="mt-6 font-serif text-2xl leading-snug text-white sm:text-3xl lg:text-[2.1rem]">
              “{t.text}”
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-[10px] bg-crimson font-serif text-xl font-bold text-white">
                {t.name[0]}
              </span>
              <span>
                <span className="block font-semibold text-white">{t.name}</span>
                <span className="text-sm text-white/65">Titan Orthopedics patient</span>
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <div className="flex gap-1" role="tablist" aria-label="Choose testimonial">
          {testimonials.map((_, k) => (
            <button
              key={k}
              role="tab"
              aria-selected={k === i}
              aria-label={`Testimonial ${k + 1}`}
              onClick={() => setI(k)}
              className="flex h-11 w-9 items-center justify-center"
            >
              <span className={`h-[3px] rounded transition-all ${k === i ? 'w-8 bg-crimson' : 'w-5 bg-white/35'}`} />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={() => setI((v) => (v - 1 + n) % n)} aria-label="Previous testimonial" className="flex h-12 w-12 items-center justify-center rounded-md border border-white/35 text-white hover:bg-white hover:text-navy">
            <ChevronLeft size={20} />
          </button>
          <button onClick={() => setI((v) => (v + 1) % n)} aria-label="Next testimonial" className="flex h-12 w-12 items-center justify-center rounded-md border border-white/35 text-white hover:bg-white hover:text-navy">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
