import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal, FileDown } from 'lucide-react';

interface NavbarProps {
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Pipeline', href: '#pipeline' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#timeline' },
  { label: 'Services', href: '#services' },
];

export function Navbar({ onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-obsidian/80 backdrop-blur-xl border-b border-slate-400/15 py-3 shadow-glass'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="group flex items-center gap-2.5 text-slate-100 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-neural/40 bg-neural/10 text-neural shadow-neural-glow transition-transform duration-300 group-hover:scale-105">
            <Terminal className="h-4 w-4" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm sm:text-base font-bold tracking-tight">
              ESTEYAK<span className="text-neural">.AI</span>
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
              n8n &amp; AI Architect
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1 rounded-full border border-slate-400/15 bg-surface/65 px-2 py-1.5 backdrop-blur-xl">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-neural"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-400/20 bg-surface/70 px-3.5 py-2 text-xs font-mono text-slate-200 transition hover:border-neural/50 hover:text-neural"
          >
            <FileDown className="h-3.5 w-3.5" />
            Resume
          </button>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-neural to-emerald-300 px-4 py-2 text-xs font-semibold text-obsidian shadow-neural-glow transition hover:brightness-110"
          >
            Book Consultation
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden rounded-xl border border-slate-400/20 bg-surface/80 p-2 text-slate-200 hover:border-neural/40 hover:text-neural"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mx-4 mt-3 rounded-2xl glass-panel border border-slate-400/20 p-4 shadow-glass"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-neural"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-4 flex flex-col gap-2 border-t border-slate-400/15 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-400/20 bg-surface/80 px-4 py-2.5 text-sm font-mono text-slate-200"
              >
                <FileDown className="h-4 w-4" />
                Download Resume
              </button>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center rounded-xl bg-neural px-4 py-2.5 text-sm font-semibold text-obsidian"
              >
                Book Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
