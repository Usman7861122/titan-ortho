import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { ArrowRight, Check, Phone } from 'lucide-react';
import { allAreas as bodyAreas, type Area } from '../../lib/bodymap';
import { SITE } from '../../lib/site';

export default function BodyMap() {
  const [activeId, setActiveId] = useState<string>('knee');
  const reduce = useReducedMotion();
  const active = bodyAreas.find((a) => a.id === activeId) as Area;
  const stage = useRef<HTMLDivElement>(null);

  // 3D tilt following the pointer
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 70, damping: 22, mass: 1.2 });
  const sy = useSpring(my, { stiffness: 70, damping: 22, mass: 1.2 });
  const rotY = useTransform(sx, [-0.5, 0.5], [-9, 3]);
  const rotX = useTransform(sy, [-0.5, 0.5], [4, -4]);
  const glowX = useTransform(sx, [-0.5, 0.5], ['30%', '70%']);

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType === 'touch' || !stage.current) return;
    // Level the photo over a pin so the pin never slides away from the cursor
    if ((e.target as HTMLElement).closest('button')) return;
    const r = stage.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
  };
  const onLeave = () => { mx.set(0); };

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      {/* ---------- 3D body ---------- */}
      <div className="relative mx-auto w-full max-w-[430px]" style={{ perspective: 1400 }} ref={stage}>
        <div aria-hidden className="pointer-events-none absolute -inset-10 rounded-full bg-crimson/20 blur-3xl" />
        <motion.div style={{ transformStyle: 'preserve-3d' }} className="relative">
          {/* image card */}
          <div className="relative overflow-hidden rounded-[14px] border border-white/10 shadow-[0_40px_90px_-30px_rgba(0,0,0,.9)]" style={{ transform: 'translateZ(0)' }}>
            <img src="/images/real/body-map.webp" alt="Glowing X-ray illustration of the human skeleton with highlighted joints" width={900} height={1284} loading="lazy" className="block h-auto w-full" />
            <motion.div aria-hidden className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={{ background: 'linear-gradient(115deg, transparent 35%, rgba(255,255,255,.35) 50%, transparent 65%)', backgroundSize: '200% 100%', backgroundPositionX: glowX }} />
            <div aria-hidden className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
          </div>

          {/* pins float above the card in 3D */}
          {bodyAreas.map((a) => {
            const on = a.id === activeId;
            return (
              <button
                key={a.id}
                type="button"
                aria-label={`${a.name} treatments`}
                aria-pressed={on}
                onMouseEnter={() => setActiveId(a.id)}
                onFocus={() => setActiveId(a.id)}
                onClick={() => setActiveId(a.id)}
                className="group absolute z-10 grid h-14 w-14 place-items-center rounded-full focus-visible:outline-2"
                style={{ left: `${a.x}%`, top: `${a.y}%`, transform: 'translate(-50%,-50%) translateZ(14px)' }}
              >
                <span aria-hidden className={`absolute inset-0 rounded-full border-2 border-crimson ${on ? 'animate-ping' : 'opacity-0'}`} style={{ animationDuration: '1.8s' }} />
                <span aria-hidden className={`absolute inset-1.5 rounded-full border transition-all duration-500 ${on ? 'border-white/90 bg-crimson/30 scale-100' : 'border-white/40 scale-75 group-hover:scale-100'}`} />
                <span aria-hidden className={`relative h-3.5 w-3.5 rounded-full bg-white shadow-[0_0_18px_6px_rgba(212,42,60,.85)] transition-transform duration-300 ${on ? 'scale-125' : 'group-hover:scale-125'}`} />
                <span className={`pointer-events-none absolute left-full ml-2 whitespace-nowrap rounded-md bg-ink/90 px-3 py-1.5 text-xs font-semibold tracking-wider text-white shadow-lg ring-1 ring-white/15 backdrop-blur transition-all duration-300 ${on ? 'translate-x-0 opacity-100' : '-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'}`} style={a.x > 50 ? undefined : { left: 'auto', right: '100%', marginRight: '0.5rem', marginLeft: 0 }}>
                  {a.name}
                </span>
              </button>
            );
          })}
        </motion.div>
      </div>

      {/* ---------- treatments panel ---------- */}
      <div>
        <div role="tablist" aria-label="Body areas" className="flex flex-wrap gap-2">
          {bodyAreas.map((a) => (
            <button
              key={a.id}
              role="tab"
              aria-selected={a.id === activeId}
              onMouseEnter={() => setActiveId(a.id)}
              onClick={() => setActiveId(a.id)}
              className={`min-h-11 rounded-md border px-6 text-sm font-semibold tracking-wide transition-all duration-300 ${a.id === activeId ? 'border-crimson bg-crimson text-white shadow-[0_10px_30px_-10px_rgba(212,42,60,.9)]' : 'border-white/20 text-white/80 hover:border-white/50 hover:text-white'}`}
            >
              {a.name}
            </button>
          ))}
        </div>

        <div className="relative mt-6 overflow-hidden rounded-[14px] border border-white/15 bg-white/[0.06] p-7 shadow-[0_30px_80px_-30px_rgba(0,0,0,.8)] backdrop-blur-md sm:p-9">
          <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              role="tabpanel"
            >
              <p className="eyebrow eyebrow-light">Treatments we offer</p>
              <h3 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">{active.name} care</h3>
              <p className="mt-3 max-w-xl text-white/75">{active.tagline}</p>

              <div className="body-scroll mt-7 max-h-[22rem] space-y-6 overflow-y-auto pr-3">
                {active.groups.map((g) => (
                  <div key={g.title}>
                    <h4 className="text-xs font-bold uppercase tracking-[.22em] text-gold">{g.title}</h4>
                    <ul className="mt-3 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                      {g.items.map((it) => (
                        <li key={it} className="flex items-start gap-2.5 text-[0.95rem] leading-snug text-white/90">
                          <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-crimson" strokeWidth={3} />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-7">
                <a href={active.href} className="btn btn-primary">Explore {active.name.toLowerCase()} care <ArrowRight aria-hidden className="h-4 w-4" /></a>
                <a href={SITE.phoneHref} className="btn btn-outline-light"><Phone aria-hidden className="h-4 w-4" /> {SITE.phone}</a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
