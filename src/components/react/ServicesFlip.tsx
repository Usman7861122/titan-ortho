import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { moreServices, services } from '../../lib/data';

type Service = (typeof services)[number];

function FlipCard({ s, index }: { s: Service; index: number }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
      className="aspect-square [perspective:1400px]"
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onFocus={() => setFlipped(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setFlipped(false);
      }}
      onClick={() => setFlipped((f) => !f)}
    >
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Front */}
        <div className="absolute inset-0 overflow-hidden rounded-[14px] bg-navy shadow-2xl [backface-visibility:hidden]">
          <img src={s.image} alt="" loading="lazy" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-7">
            <h3 className="text-2xl font-semibold text-white">{s.title}</h3>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">Tap or hover to explore</p>
          </div>
        </div>

        {/* Back: image faintly visible under a navy tint */}
        <div className="absolute inset-0 overflow-hidden rounded-[14px] bg-navy text-white shadow-2xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <img src={s.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-br from-navy/90 via-navy/85 to-crimson-dark/70" />
          <div className="relative flex h-full flex-col justify-center p-8">
            <h3 className="text-2xl font-semibold">{s.title}</h3>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-white/90">{s.text}</p>
            <a href={`/services/${s.slug}`} className="btn btn-light mt-6 self-start !min-h-[44px] !px-5" tabIndex={flipped ? 0 : -1}>
              Learn more <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ServicesFlip() {
  return (
    <div>
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <FlipCard key={s.slug} s={s} index={i} />
        ))}
      </div>

      {/* Remaining services: call to action */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative mt-10 overflow-hidden rounded-[14px] border border-white/15 bg-white/5 p-8 backdrop-blur sm:p-10"
      >
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-crimson/30 blur-3xl" aria-hidden="true" />
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h3 className="text-3xl font-semibold text-white">Don't see your condition?</h3>
            <p className="mt-3 max-w-xl text-white/80">We also treat a wide range of bone, joint and muscle problems.</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {moreServices.map((m) => (
                <li key={m} className="rounded-md border border-white/25 px-4 py-2 text-sm font-medium text-white">
                  {m}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-4 lg:justify-end">
            <a href="/services" className="btn btn-primary">
              View All Services <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="/#contact" className="btn btn-outline-light">
              Ask a Question
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
