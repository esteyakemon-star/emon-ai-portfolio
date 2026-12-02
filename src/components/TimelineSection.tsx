import { motion } from 'framer-motion';
import { Briefcase, Globe, BarChart2, GraduationCap, MapPin } from 'lucide-react';
import { TIMELINE_DATA } from '../data/portfolioData';
import { GlassCard } from './ui/GlassCard';
import { SectionHeading } from './ui/SectionHeading';

const TIMELINE_ICONS = [Briefcase, Globe, BarChart2, GraduationCap];

export function TimelineSection() {
  return (
    <section id="timeline" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & Education"
          title="Engineering Career & Academic Timeline"
          subtitle="Combining formal Computer Science & Data Science training with hands-on production automation, enterprise CRM architecture, and corporate AI enablement."
          accent="coral"
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Vertical Glowing Spine */}
          <div
            aria-hidden="true"
            className="absolute left-5 sm:left-8 top-2 bottom-2 w-0.5 bg-gradient-to-b from-neural via-violet to-coral opacity-60"
          />

          <div className="space-y-8">
            {TIMELINE_DATA.map((entry, idx) => {
              const Icon = TIMELINE_ICONS[idx % TIMELINE_ICONS.length];
              const nodeColor =
                entry.accent === 'neural'
                  ? 'border-neural bg-obsidian text-neural shadow-neural-glow'
                  : entry.accent === 'coral'
                  ? 'border-coral bg-obsidian text-coral shadow-coral-glow'
                  : 'border-violet bg-obsidian text-violet-300 shadow-violet-glow';

              const badgeColor =
                entry.accent === 'neural'
                  ? 'text-neural border-neural/30 bg-neural/10'
                  : entry.accent === 'coral'
                  ? 'text-coral border-coral/30 bg-coral/10'
                  : 'text-violet-300 border-violet/35 bg-violet/15';

              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-70px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="relative pl-14 sm:pl-20"
                >
                  {/* Glowing 3D-style Node Marker */}
                  <div
                    className={`absolute left-1 sm:left-3.5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border-2 ${nodeColor}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>

                  <GlassCard accent={entry.accent} className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-0.5 text-[11px] font-mono uppercase tracking-wider ${badgeColor}`}
                      >
                        {entry.badge}
                      </span>
                      <span className="rounded-lg border border-slate-400/20 bg-obsidian/70 px-2.5 py-1 text-xs font-mono text-slate-200">
                        {entry.period}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-50">
                      {entry.role}
                    </h3>

                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-300">
                      <span className="font-medium text-neural">{entry.organization}</span>
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <MapPin className="h-3.5 w-3.5" />
                        {entry.location}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2.5 border-t border-slate-400/15 pt-4">
                      {entry.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                        >
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-neural shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
