import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Mail,
  Linkedin,
  Github,
  MessageCircle,
  Copy,
  Check,
  Send,
  Sparkles,
} from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { GlassCard } from './ui/GlassCard';
import { MagneticButton } from './ui/MagneticButton';
import { SectionHeading } from './ui/SectionHeading';

const PROJECT_TYPES = [
  'Custom n8n AI Agent & Workflow Automation',
  'Multi-API & Bitrix24 / WhatsApp / Meta Integration',
  'Automated MIS Dashboards & P&L Tracking',
  'Self-Hosted n8n & Docker VPS Deployment',
  'Full-Time / Advisory AI Engineering Role',
];

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    projectType: PROJECT_TYPES[0],
    message: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormState({
      name: '',
      email: '',
      projectType: PROJECT_TYPES[0],
      message: '',
    });
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Start a Project"
          title="Architect Your Next Autonomous System"
          subtitle="Available for international AI automation consulting, self-hosted n8n deployments, and high-impact AI engineering opportunities."
          accent="neural"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Direct Channels & Placeholders */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            <GlassCard accent="neural" className="p-6 sm:p-7 h-full flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-neural/30 bg-neural/10 px-3 py-1 text-[11px] font-mono text-neural mb-4">
                  <Sparkles className="h-3.5 w-3.5" />
                  Direct Contact &amp; Socials
                </div>
                <h3 className="font-display text-2xl font-bold text-slate-50">
                  Let&apos;s Connect Directly
                </h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  Reach out for technical architecture reviews, n8n workflow audits, or custom AI agent builds.
                </p>

                <div className="mt-6 space-y-3.5">
                  {/* Location */}
                  <div className="flex items-center gap-3.5 rounded-xl border border-slate-400/15 bg-obsidian/70 p-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neural/10 text-neural border border-neural/25">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                        Location
                      </p>
                      <p className="text-sm font-medium text-slate-100">
                        {PROFILE_DATA.contact.location}
                      </p>
                    </div>
                  </div>

                  {/* Email with One-Click Copy */}
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-400/15 bg-obsidian/70 p-3.5 transition hover:border-neural/45">
                    <a
                      href={`mailto:${PROFILE_DATA.contact.email}`}
                      className="flex items-center gap-3.5 min-w-0 flex-1"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-coral/10 text-coral border border-coral/25">
                        <Mail className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                          Email
                        </p>
                        <p className="text-sm font-mono text-slate-100 truncate">
                          {PROFILE_DATA.contact.email}
                        </p>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 bg-surface px-3 py-1.5 text-xs font-mono text-slate-200 transition hover:border-neural/50 hover:text-neural"
                      aria-label="Copy email address"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  {/* LinkedIn */}
                  <a
                    href={PROFILE_DATA.contact.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3.5 rounded-xl border border-slate-400/15 bg-obsidian/70 p-3.5 transition hover:border-neural/45"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet/15 text-violet-300 border border-violet/30">
                      <Linkedin className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                        LinkedIn
                      </p>
                      <p className="text-sm font-mono text-slate-200 truncate">
                        linkedin.com/in/esteyak-emon
                      </p>
                    </div>
                  </a>

                  {/* GitHub */}
                  <a
                    href={PROFILE_DATA.contact.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3.5 rounded-xl border border-slate-400/15 bg-obsidian/70 p-3.5 transition hover:border-neural/45"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-slate-200 border border-slate-400/20">
                      <Github className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                        GitHub
                      </p>
                      <p className="text-sm font-mono text-slate-200 truncate">
                        github.com/esteyakemon-star
                      </p>
                    </div>
                  </a>

                  {/* Contact & WhatsApp */}
                  <a
                    href={PROFILE_DATA.contact.whatsappOrFiverr}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3.5 rounded-xl border border-slate-400/15 bg-obsidian/70 p-3.5 transition hover:border-neural/45"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                      <MessageCircle className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                        Contact &amp; WhatsApp
                      </p>
                      <p className="text-sm font-mono text-slate-200 truncate">
                        {PROFILE_DATA.contact.phoneDisplay}
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <GlassCard accent="violet" enableTilt={false} className="p-6 sm:p-8 h-full">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300 shadow-neural-glow mb-5">
                    <Check className="h-8 w-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-50">
                    Webhook Payload Dispatched!
                  </h3>
                  <p className="mt-3 max-w-md text-sm sm:text-base text-slate-300 leading-relaxed">
                    Thank you, <span className="text-neural font-semibold">{formState.name}</span>. Your brief for{' '}
                    <span className="text-slate-100 font-medium">{formState.projectType}</span> has been captured in the UI preview. Connect this form to your n8n Webhook URL to trigger instant Telegram/CRM alerts.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 rounded-xl border border-slate-400/25 bg-obsidian/80 px-5 py-2.5 text-xs font-mono text-slate-200 transition hover:border-neural/50 hover:text-neural"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-400/15 pb-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-50">
                        Book a Consultation
                      </h3>
                      <p className="text-xs font-mono text-slate-400 mt-0.5">
                        POST /webhook/portfolio-consultation
                      </p>
                    </div>
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-mono text-emerald-300">
                      Ready
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-slate-400/20 bg-obsidian/80 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:border-neural focus:outline-none focus:ring-1 focus:ring-neural"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-slate-400/20 bg-obsidian/80 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:border-neural focus:outline-none focus:ring-1 focus:ring-neural"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-project-type"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Project Type
                    </label>
                    <select
                      id="contact-project-type"
                      value={formState.projectType}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          projectType: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-slate-400/20 bg-obsidian/90 px-4 py-3 text-sm text-slate-100 focus:border-neural focus:outline-none focus:ring-1 focus:ring-neural"
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type} className="bg-surface text-slate-100">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Project Scope / Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder="Describe the workflow, APIs, CRM, or MIS system you want to automate..."
                      className="w-full rounded-xl border border-slate-400/20 bg-obsidian/80 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:border-neural focus:outline-none focus:ring-1 focus:ring-neural resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <MagneticButton type="submit" variant="primary" className="w-full sm:w-auto">
                      <Send className="h-4 w-4" />
                      Send Project Brief
                    </MagneticButton>
                  </div>
                </form>
              )}
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
