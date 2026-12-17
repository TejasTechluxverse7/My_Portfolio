import React, { useEffect, useState } from 'react';
import { ArrowUp, Check, Code2, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';
import { MagneticButton, SectionHeader } from '../ui/MotionPrimitives';
import { labAudio } from '../../utils/sound';

export function ContactAndFooter() {
  const { copyToClipboard, addToast, scrollToSection } = usePortfolio();

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [istClock, setIstClock] = useState('');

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
    addToast('Message formatted. Launch email client or copy address.', 'success');
  };

  const handleCopyEmail = () => {
    copyToClipboard(content.contactEmail, 'Email');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <section id="contact" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 notebook-dots border-t border-[color:var(--border)]">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            index="12"
            eyebrow="Correspondence"
            title="Contact"
            subtitle="Reach out regarding VLC-RF research, Sentaurus TCAD modeling, ML engineering, or internship opportunities."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 lab-card rounded-lg p-6 space-y-5">
              <h3 className="font-display text-2xl font-semibold text-ink">Direct Channels</h3>
              <p className="text-sm text-muted leading-relaxed">
                Available for research collaborations, technical discussions, and 2027 engineering opportunities.
              </p>

              <div className="flex items-center justify-between gap-2 rounded-md border border-[color:var(--border)] bg-surface-alt px-3.5 py-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Mail className="h-4 w-4 text-accent shrink-0" strokeWidth={1.5} />
                  <span className="font-mono text-xs sm:text-sm text-ink truncate">{content.contactEmail}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 rounded-sm border border-accent/40 bg-surface px-2.5 py-1 font-mono text-[11px] text-accent hover:bg-accent hover:text-accent-ink transition-colors"
                >
                  {copied ? <Check className="h-3 w-3" strokeWidth={1.5} /> : <Copy className="h-3 w-3" strokeWidth={1.5} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { icon: Linkedin, label: 'LinkedIn', url: content.socials[0].url },
                  { icon: Github, label: 'GitHub', url: content.socials[1].url },
                  { icon: Code2, label: 'LeetCode', url: content.socials[2].url },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 rounded-sm border border-[color:var(--border)] bg-surface px-3.5 py-1.5 font-mono text-xs text-ink hover:border-accent hover:text-accent"
                    >
                      <Icon className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
                      {item.label}
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              {submitted ? (
                <div className="lab-card rounded-lg p-8 text-center space-y-4">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md border border-accent bg-accent/10 text-accent">
                    <Send className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <h4 className="font-display text-2xl font-semibold text-ink">Draft Prepared</h4>
                  <p className="text-sm text-muted max-w-md mx-auto">
                    Thank you, <span className="text-ink font-medium">{form.name}</span>. Open your mail client below or write to{' '}
                    <code className="text-accent">{content.contactEmail}</code>.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <a
                      href={`mailto:${content.contactEmail}?subject=${encodeURIComponent(form.subject || `Inquiry from ${form.name}`)}&body=${encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)}`}
                      className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2 font-mono text-xs font-medium text-accent-ink"
                    >
                      Open Email Client
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ name: '', email: '', subject: '', message: '' });
                      }}
                      className="rounded-md border border-[color:var(--border-strong)] bg-surface px-5 py-2 font-mono text-xs text-ink"
                    >
                      Reset Form
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="lab-card rounded-lg p-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { id: 'name', label: 'Name', type: 'text' },
                      { id: 'email', label: 'Email', type: 'email' },
                    ].map((field) => (
                      <div key={field.id} className="space-y-1">
                        <label htmlFor={`contact-${field.id}`} className="font-mono text-[11px] uppercase tracking-wider text-muted block">
                          {field.label}
                        </label>
                        <input
                          id={`contact-${field.id}`}
                          type={field.type}
                          value={form[field.id]}
                          onChange={(e) => setForm((f) => ({ ...f, [field.id]: e.target.value }))}
                          className="w-full rounded-md border border-[color:var(--border)] bg-surface-alt/50 px-3.5 py-2 text-sm text-ink focus:border-accent focus:outline-none"
                        />
                        {errors[field.id] && <p className="font-mono text-[11px] text-[color:var(--status-err)]">{errors[field.id]}</p>}
                      </div>
                    ))}
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="contact-subject" className="font-mono text-[11px] uppercase tracking-wider text-muted block">
                      Subject (Optional)
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                      className="w-full rounded-md border border-[color:var(--border)] bg-surface-alt/50 px-3.5 py-2 text-sm text-ink focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="contact-message" className="font-mono text-[11px] uppercase tracking-wider text-muted block">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      className="w-full rounded-md border border-[color:var(--border)] bg-surface-alt/50 px-3.5 py-2 text-sm text-ink focus:border-accent focus:outline-none resize-none"
                    />
                    {errors.message && <p className="font-mono text-[11px] text-[color:var(--status-err)]">{errors.message}</p>}
                  </div>

                  <MagneticButton
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-2.5 font-mono text-xs font-medium text-accent-ink hover:opacity-90"
                  >
                    <Send className="h-3.5 w-3.5" strokeWidth={1.5} />
                    Prepare Message
                  </MagneticButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="relative bg-surface border-t border-[color:var(--border)] py-8 px-4 sm:px-6 lg:px-8 no-print">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="font-display text-base font-semibold text-ink">
              © 2026 {content.name}
            </p>
            <p className="mt-0.5 font-mono text-xs text-muted">
              {content.tagline} · Delhi Time: <span className="text-ink">{istClock}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-xs">
            {['pillars', 'research', 'experience', 'projects', 'lab', 'resume'].map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => scrollToSection(sec)}
                className="uppercase tracking-wider text-muted hover:text-accent editorial-link transition-colors"
              >
                {sec}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-md border border-[color:var(--border)] bg-surface-alt px-3.5 py-1.5 font-mono text-xs text-ink hover:border-accent"
          >
            <ArrowUp className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
            Top
          </button>
        </div>
      </footer>
    </>
  );
}
