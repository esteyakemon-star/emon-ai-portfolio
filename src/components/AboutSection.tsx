import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, MapPin, Cpu, CheckCircle2 } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { GlassCard } from './ui/GlassCard';
import { SectionHeading } from './ui/SectionHeading';

const FACT_ICONS = [Briefcase, GraduationCap, MapPin, Cpu];

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Engineering Identity"
          title={PROFILE_DATA.about.headline}
          accent="neural"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Main Bio Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <GlassCard accent="neural" className="h-full p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <span className="h-2.5 w-2.5 rounded-full bg-neural shadow-neural-glow" />
                <span className="text-xs font-mono uppercase tracking-widest text-neural">
                  System Profile // Bio &amp; Operational Philosophy
                </span>
              </div>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                {PROFILE_DATA.about.bio}
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-slate-400/15 pt-6">
                {[
                  'Self-Hosted n8n Production',
                  'Multi-Model LLM Routing',
                  'MIS & P&L Intelligence',
                ].map((pillar) => (
                  <div
                    key={pillar}
                    className="flex items-center gap-2 rounded-xl bg-obsidian/55 border border-slate-400/10 px-3.5 py-2.5"
                  >
                    <CheckCircle2 className="h-4 w-4 text-neural shrink-0" />
                    <span className="text-xs font-medium text-slate-200">{pillar}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Quick Facts & Telemetry Grid */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            {PROFILE_DATA.about.quickFacts.map((fact, idx) => {
              const Icon = FACT_ICONS[idx % FACT_ICONS.length];
              return (
                <GlassCard
                  key={fact.label}
                  accent={idx % 2 === 0 ? 'violet' : 'coral'}
                  className="p-4 sm:p-5"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-400/20 bg-obsidian/70 text-neural">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                        {fact.label}
                      </p>
                      <p className="mt-1 font-display text-sm sm:text-base font-semibold text-slate-100">
                        {fact.value}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
