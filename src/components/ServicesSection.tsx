import { motion } from 'framer-motion';
import { Bot, Share2, LineChart, ServerCog, Check } from 'lucide-react';
import { SERVICES_DATA } from '../data/portfolioData';
import { GlassCard } from './ui/GlassCard';
import { SectionHeading } from './ui/SectionHeading';

const SERVICE_ICONS = [Bot, Share2, LineChart, ServerCog];

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Consulting & Solutions"
          title="How I Help Businesses Scale Autonomously"
          subtitle="Structured engineering engagements designed for startups, enterprises, and international agencies ready to eliminate manual bottlenecks."
          accent="violet"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES_DATA.map((service, idx) => {
            const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
            const iconStyle =
              service.accent === 'neural'
                ? 'border-neural/35 bg-neural/10 text-neural'
                : service.accent === 'violet'
                ? 'border-violet/40 bg-violet/15 text-violet-300'
                : 'border-coral/35 bg-coral/10 text-coral';

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <GlassCard accent={service.accent} className="h-full p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${iconStyle}`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="font-mono text-2xl font-bold text-slate-600">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-50 leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-400/15 pt-5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200"
                      >
                        <Check className="h-4 w-4 text-neural shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
