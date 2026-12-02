import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Sparkles } from 'lucide-react';
import {
  PROFILE_DATA,
  EXPERTISE_CATEGORIES,
  PROJECTS_DATA,
  TIMELINE_DATA,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-obsidian/85 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl glass-panel border border-slate-400/25 bg-surface/95 p-6 sm:p-8 shadow-glass"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-400/15 pb-4 mb-6">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neural">
                <Sparkles className="h-4 w-4" />
                Curriculum Vitae // Print-Ready PDF
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrintPdf}
                  className="inline-flex items-center gap-2 rounded-xl bg-neural px-4 py-2 text-xs font-semibold text-obsidian transition hover:brightness-110"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Save / Print as PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="rounded-xl border border-slate-400/20 bg-obsidian/70 p-2 text-slate-300 hover:text-neural"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              id="printable-resume"
              className="rounded-2xl bg-white text-slate-900 p-6 sm:p-10 shadow-inner space-y-6"
            >
              <header className="border-b border-slate-200 pb-4">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  {PROFILE_DATA.fullName}
                </h2>
                <p className="mt-1 text-sm font-semibold text-teal-700">
                  AI &amp; Workflow Automation Engineer &bull; n8n &amp; API Integration Specialist &bull; Data Science &amp; MIS Analyst
                </p>
                <p className="mt-2 text-xs text-slate-600">
                  {PROFILE_DATA.contact.location} &bull; Phone/WhatsApp: {PROFILE_DATA.contact.phoneDisplay} &bull; Email: {PROFILE_DATA.contact.email} &bull; LinkedIn: {PROFILE_DATA.contact.linkedin} &bull; GitHub: {PROFILE_DATA.contact.github}
                </p>
              </header>

              <section>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Profile Summary
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {PROFILE_DATA.about.bio}
                </p>
              </section>

              <section>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Experience &amp; Education
                </h3>
                <div className="space-y-3">
                  {TIMELINE_DATA.map((item) => (
                    <div key={item.id} className="border-l-2 border-teal-600 pl-3">
                      <div className="flex flex-wrap justify-between gap-2">
                        <h4 className="text-sm font-bold text-slate-900">
                          {item.role} — {item.organization}
                        </h4>
                        <span className="text-xs font-mono text-slate-500">{item.period}</span>
                      </div>
                      <ul className="mt-1 list-disc list-inside text-xs text-slate-700 space-y-0.5">
                        {item.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Key Production Systems
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {PROJECTS_DATA.map((proj) => (
                    <div
                      key={proj.id}
                      className="rounded-lg border border-slate-200 p-2.5"
                    >
                      <p className="text-xs font-bold text-slate-900">{proj.title}</p>
                      <p className="mt-0.5 text-[11px] text-slate-600">{proj.summary}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Core Technical Stack
                </h3>
                <div className="space-y-1.5">
                  {EXPERTISE_CATEGORIES.map((cat) => (
                    <p key={cat.id} className="text-xs text-slate-700">
                      <span className="font-semibold text-slate-900">{cat.label}:</span>{' '}
                      {cat.badges.join(', ')}
                    </p>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
