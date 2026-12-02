import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertTriangle, GitMerge, TrendingUp, Cpu } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-obsidian/80 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl glass-panel border border-slate-400/25 bg-surface/95 p-6 sm:p-8 shadow-glass"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close system architecture modal"
              className="absolute right-5 top-5 rounded-xl border border-slate-400/20 bg-obsidian/70 p-2 text-slate-300 transition hover:border-neural/50 hover:text-neural"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="inline-flex items-center gap-2 rounded-full border border-neural/30 bg-neural/10 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-neural">
              {project.category}
            </span>

            <h3
              id="project-modal-title"
              className="mt-4 pr-10 font-display text-2xl sm:text-3xl font-bold text-slate-50 leading-tight"
            >
              {project.title}
            </h3>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              {project.summary}
            </p>

            {/* Problem Statement */}
            <div className="mt-6 rounded-2xl border border-coral/25 bg-coral/5 p-4 sm:p-5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-coral mb-2">
                <AlertTriangle className="h-4 w-4" />
                Operational Bottleneck / Problem
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">{project.problem}</p>
            </div>

            {/* Workflow Pipeline */}
            <div className="mt-6">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neural mb-4">
                <GitMerge className="h-4 w-4" />
                End-to-End Workflow Pipeline
              </div>
              <div className="space-y-3">
                {project.architectureSteps.map((node, index) => (
                  <div
                    key={node.step}
                    className="relative flex items-start gap-4 rounded-2xl border border-slate-400/15 bg-obsidian/70 p-4"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-neural/35 bg-neural/10 font-mono text-xs font-bold text-neural">
                      {node.step}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-display text-sm sm:text-base font-semibold text-slate-100">
                        {node.component}
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {node.detail}
                      </p>
                    </div>
                    {index < project.architectureSteps.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="absolute left-8 -bottom-3 h-3 w-px bg-neural/40"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Business Impact + Tech Stack */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/5 p-4 sm:p-5">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300 mb-3">
                  <TrendingUp className="h-4 w-4" />
                  Business Impact
                </div>
                <ul className="space-y-2">
                  {project.impactMetrics.map((metric) => (
                    <li
                      key={metric}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-200"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                      <span>{metric}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-violet/25 bg-violet/10 p-4 sm:p-5">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-300 mb-3">
                  <Cpu className="h-4 w-4" />
                  Tech Stack &amp; APIs
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-slate-400/20 bg-obsidian/80 px-2.5 py-1 text-xs font-mono text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
