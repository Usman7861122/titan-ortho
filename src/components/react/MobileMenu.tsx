import { AnimatePresence, motion } from 'motion/react';
import { Phone } from 'lucide-react';
import { SITE } from '../../lib/site';

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({ open, onClose }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          className="fixed inset-0 top-0 z-40 overflow-y-auto bg-ink px-6 pb-10 pt-28 lg:hidden"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3 }}
        >
          <nav aria-label="Mobile">
            <ul className="space-y-1">
              {SITE.nav.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={onClose}
                    className="block border-b border-white/10 py-4 font-serif text-2xl text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-8 grid gap-3">
            <a href={SITE.phoneHref} className="btn btn-outline-light">
              <Phone size={18} aria-hidden="true" /> {SITE.phone}
            </a>
            <a href="/#contact" onClick={onClose} className="btn btn-primary">
              Same Day Walk-In
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
