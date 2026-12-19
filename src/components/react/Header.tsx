import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Clock, MapPin, Menu, Phone, X } from 'lucide-react';
import Logo from './Logo';
import MobileMenu from './MobileMenu';
import { SITE } from '../../lib/site';

export default function Header({ solid = false }: { solid?: boolean }) {
  const [scrolledY, setScrolledY] = useState(false);
  const scrolled = scrolledY || solid;
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolledY(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {/* Utility bar */}
        <motion.div
          animate={{ height: scrolled ? 0 : 'auto', opacity: scrolled ? 0 : 1 }}
          className="hidden overflow-hidden bg-ink/90 text-xs text-white/80 lg:block"
        >
          <div className="mx-auto flex max-w-[88rem] items-center justify-between px-8 py-2">
            <div className="flex items-center gap-6">
              <span className="inline-flex items-center gap-2">
                <MapPin size={14} className="text-crimson" aria-hidden="true" />
                {SITE.address.street}, {SITE.address.city}, {SITE.address.state} {SITE.address.zip}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock size={14} className="text-crimson" aria-hidden="true" /> {SITE.hours}
              </span>
            </div>
            <a href="/#contact" className="font-semibold tracking-wide text-white hover:text-crimson">
              Patient Portal
            </a>
          </div>
        </motion.div>

        {/* Main bar */}
        <div
          className={`transition-all duration-500 ${
            scrolled
              ? 'bg-ink/95 shadow-[0_10px_40px_-15px_rgba(0,0,0,.6)] backdrop-blur-md'
              : 'bg-gradient-to-b from-ink/85 via-ink/55 to-transparent'
          }`}
        >
          <div className="mx-auto flex max-w-[88rem] items-center justify-between gap-6 px-6 py-3 lg:px-8">
            <Logo compact={scrolled} />

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {SITE.nav.map((item) => (
                  <li
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => item.children && setSub(true)}
                    onMouseLeave={() => item.children && setSub(false)}
                  >
                    <a
                      href={item.href}
                      className="group relative inline-flex items-center gap-1 whitespace-nowrap px-2.5 py-3 text-[0.74rem] font-semibold uppercase tracking-[0.12em] text-white xl:px-3"
                    >
                      {item.label}
                      {item.children && <ChevronDown size={14} aria-hidden="true" />}
                      <span className="absolute inset-x-3 bottom-2 h-[2px] origin-left scale-x-0 bg-crimson transition-transform duration-300 group-hover:scale-x-100" />
                    </a>
                    <AnimatePresence>
                      {item.children && sub && (
                        <motion.ul
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.2 }}
                          className="absolute left-0 top-full w-64 rounded-[10px] border border-white/10 bg-ink p-2 shadow-2xl"
                        >
                          {item.children.map((c) => (
                            <li key={c.label}>
                              <a
                                href={c.href}
                                className="block rounded-md px-4 py-3 text-sm text-white/90 hover:bg-white/10 hover:text-white"
                              >
                                {c.label}
                              </a>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="hidden shrink-0 items-center gap-5 lg:flex">
              <a href={SITE.phoneHref} className="hidden items-center gap-2 whitespace-nowrap text-sm font-semibold text-white xl:inline-flex">
                <Phone size={16} className="text-crimson" aria-hidden="true" /> {SITE.phone}
              </a>
              <a href="/#contact" className="btn btn-primary !min-h-[44px] !px-5 whitespace-nowrap">
                Same Day Walk-In
              </a>
            </div>

            <button
              type="button"
              className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-white/30 text-white lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
