import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Check, Code2, Copy, Github, Linkedin, Mail, Phone, Rocket, Send } from 'lucide-react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';
import { MagneticButton, SectionHeader } from '../ui/MotionPrimitives';
import { Contact3DBackground } from '../three/Contact3DBackground';
import { labAudio } from '../../utils/sound';

export function ContactAndFooter() {
  const { copyToClipboard, addToast, scrollToSection } = usePortfolio();

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [istClock, setIstClock] = useState('');
  const [rocketLaunching, setRocketLaunching] = useState(false);

  // Live IST Clock in Footer
  useEffect(() => {
    const updateClock = () => {
      try {
        const str = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setIstClock(`${str} IST`);
      } catch {
        setIstClock('IST');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Valid email required';
    if (form.message.trim().length < 10) errs.message = 'Please write at least 10 characters';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    labAudio.playSuccess();
    setSubmitted(true);
    addToast('Transmission queued! Opening mail draft fallback if needed.', 'success');
  };

  const handleCopyEmail = () => {
    copyToClipboard(content.contactEmail, 'Email');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLaunchTop = () => {
    setRocketLaunching(true);
    scrollToSection('hero');
    setTimeout(() => setRocketLaunching(false), 900);
  };

  const confettiDots = [
    { x: -65, y: -48, color: '#22d3ee' },
    { x: 68, y: -52, color: '#a855f7' },
    { x: -42, y: -74, color: '#84cc16' },
    { x: 46, y: -72, color: '#f59e0b' },
    { x: 0, y: -82, color: '#22d3ee' },
  ];

  return (
    <>
      <section id="contact" className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            index="11"
            eyebrow="Get In Touch"
            title="Let's Build Something Real"
            subtitle="Open to ECE / AI-ML internships, research collaborations, and 2027 engineering opportunities."
          />

          <div className="relative rounded-3xl glass-panel-glow p-6 sm:p-10 overflow-hidden">
            <Contact3DBackground />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Info & Quick Actions */}
              <div className="lg:col-span-5 space-y-5">
                <h3 className="font-display text-2xl font-bold text-ink">Direct Channels</h3>
                <p className="text-sm text-muted leading-relaxed">
                  Reach out for hybrid RF–VLC research discussions, embedded or semiconductor projects, or engineering internships.
                </p>

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 rounded-2xl glass-panel px-4 py-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <Mail className="h-4 w-4 text-accent shrink-0" />
                      <span className="font-mono text-xs sm:text-sm text-ink truncate">{content.contactEmail}</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1 rounded-full bg-accent/15 border border-accent/40 px-3 py-1 font-mono text-[11px] text-accent hover:bg-accent hover:text-slate-950 transition-colors"
                    >
                      {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  <a
                    href={`tel:${content.phone.replace(/[^+\d]/g, '')}`}
                    className="flex items-center gap-3 rounded-2xl glass-panel px-4 py-3 font-mono text-xs sm:text-sm text-ink hover:border-accent/50 transition-colors"
                  >
                    <Phone className="h-4 w-4 text-accent shrink-0" />
                    <span>{content.phone}</span>
                  </a>

                  {content.bookingUrl !== '[Add link]' ? (
                    <a
                      href={content.bookingUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex items-center justify-between rounded-2xl glass-panel px-4 py-3 font-mono text-xs sm:text-sm text-ink hover:border-accent/50"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Calendar className="h-4 w-4 text-accent" />
                        Book a Call
                      </span>
                      <span className="text-accent">Schedule →</span>
                    </a>
                  ) : (
                    <a
                      href={`mailto:${content.contactEmail}?subject=Call%20Request%20with%20Tejas`}
                      onClick={() => addToast('Booking URL placeholder in content.js — opened email invite draft.', 'info')}
                      className="flex items-center justify-between rounded-2xl glass-panel px-4 py-3 font-mono text-xs sm:text-sm text-ink hover:border-accent/50"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Calendar className="h-4 w-4 text-accent" />
                        Book a Call
                      </span>
                      <span className="text-muted text-[11px]">[Add link] · Email Draft</span>
                    </a>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {[
                    { icon: Github, label: 'GitHub', url: content.socials[0].url },
                    { icon: Linkedin, label: 'LinkedIn', url: content.socials[1].url },
                    { icon: Code2, label: 'LeetCode', url: content.socials[2].url },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 rounded-full glass-panel px-3.5 py-2 font-mono text-xs text-ink hover:text-accent hover:border-accent/50"
                      >
                        <Icon className="h-3.5 w-3.5 text-accent" />
                        {item.label}
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Right: Glass Form with Floating Labels & Confetti/Paper-Plane Success */}
              <div className="lg:col-span-7">
                {submitted ? (
                  <div className="relative rounded-3xl glass-panel p-8 sm:p-10 text-center space-y-4 overflow-hidden">
                    <div className="relative inline-flex items-center justify-center">
                      {confettiDots.map((dot, idx) => (
                        <motion.span
                          key={idx}
                          initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
                          animate={{ x: dot.x, y: dot.y, opacity: 0, scale: 1.4 }}
                          transition={{ duration: 0.9, ease: 'easeOut' }}
                          className="absolute h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: dot.color }}
                        />
                      ))}
                      <motion.div
                        initial={{ x: -24, y: 20, scale: 0.8 }}
                        animate={{ x: 0, y: 0, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                        className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/20 border border-accent text-accent shadow-glow"
                      >
                        <Send className="h-7 w-7" />
                      </motion.div>
                    </div>

                    <h4 className="font-display text-2xl font-bold text-ink">Message Prepared!</h4>
                    <p className="text-sm text-muted max-w-md mx-auto">
                      Thanks, <span className="text-ink font-medium">{form.name}</span>. Send directly via your email client or copy{' '}
                      <code className="text-accent">{content.contactEmail}</code>.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                      <a
                        href={`mailto:${content.contactEmail}?subject=${encodeURIComponent(form.subject || `Portfolio Inquiry from ${form.name}`)}&body=${encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)}`}
                        className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-xs font-semibold text-slate-950"
                      >
                        Open Email App
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setForm({ name: '', email: '', subject: '', message: '' });
                        }}
                        className="rounded-full border border-white/15 px-5 py-2.5 font-mono text-xs text-ink"
                      >
                        Send Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4 rounded-3xl glass-panel p-5 sm:p-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { id: 'name', label: 'Your Name', type: 'text' },
                        { id: 'email', label: 'Email Address', type: 'email' },
                      ].map((field) => (
                        <div key={field.id} className="relative">
                          <input
                            id={`contact-${field.id}`}
                            type={field.type}
                            placeholder=" "
                            value={form[field.id]}
                            onChange={(e) => setForm((f) => ({ ...f, [field.id]: e.target.value }))}
                            className="peer w-full rounded-xl border border-white/15 bg-bg/65 px-4 pt-5 pb-2 text-sm text-ink focus:border-accent focus:outline-none"
                          />
                          <label
                            htmlFor={`contact-${field.id}`}
                            className="pointer-events-none absolute left-4 top-2 font-mono text-[10px] uppercase tracking-wider text-accent transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-xs peer-placeholder-shown:text-muted peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-accent"
                          >
                            {field.label}
                          </label>
                          {errors[field.id] && <p className="mt-1 font-mono text-[11px] text-rose-400">{errors[field.id]}</p>}
                        </div>
                      ))}
                    </div>

                    <div className="relative">
                      <input
                        id="contact-subject"
                        type="text"
                        placeholder=" "
                        value={form.subject}
                        onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                        className="peer w-full rounded-xl border border-white/15 bg-bg/65 px-4 pt-5 pb-2 text-sm text-ink focus:border-accent focus:outline-none"
                      />
                      <label
                        htmlFor="contact-subject"
                        className="pointer-events-none absolute left-4 top-2 font-mono text-[10px] uppercase tracking-wider text-accent transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-xs peer-placeholder-shown:text-muted peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-accent"
                      >
                        Subject (Optional)
                      </label>
                    </div>

                    <div className="relative">
                      <textarea
                        id="contact-message"
                        rows={4}
                        placeholder=" "
                        value={form.message}
                        onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                        className="peer w-full rounded-xl border border-white/15 bg-bg/65 px-4 pt-6 pb-2 text-sm text-ink focus:border-accent focus:outline-none resize-none"
                      />
                      <label
                        htmlFor="contact-message"
                        className="pointer-events-none absolute left-4 top-2 font-mono text-[10px] uppercase tracking-wider text-accent transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:text-muted peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-accent"
                      >
                        Message
                      </label>
                      {errors.message && <p className="mt-1 font-mono text-[11px] text-rose-400">{errors.message}</p>}
                    </div>

                    <MagneticButton
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 font-mono text-xs sm:text-sm font-semibold text-slate-950 shadow-glow hover:brightness-110 transition-all"
                    >
                      <Send className="h-4 w-4" />
                      Send Message
                    </MagneticButton>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/10 bg-bg/80 backdrop-blur-lg py-10 px-4 sm:px-6 lg:px-8 no-print">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-display font-bold text-ink">
              Designed &amp; built by <span className="text-accent">{content.name}</span>
            </p>
            <p className="mt-1 font-mono text-xs text-muted">
              © 2026 · {content.university} · Live Delhi Time: <span className="text-ink">{istClock}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-xs">
            {['about', 'skills', 'projects', 'lab', 'experience', 'resume'].map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => scrollToSection(sec)}
                className="uppercase tracking-wider text-muted hover:text-accent lab-underline transition-colors"
              >
                {sec}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleLaunchTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 rounded-full glass-panel-glow px-4 py-2 font-mono text-xs text-ink hover:text-accent"
          >
            <Rocket
              className={`h-4 w-4 text-accent transition-transform duration-500 ${
                rocketLaunching ? '-translate-y-4 rotate-12 scale-125' : 'group-hover:-translate-y-1'
              }`}
            />
            <span>Top</span>
          </button>
        </div>
      </footer>
    </>
  );
}
