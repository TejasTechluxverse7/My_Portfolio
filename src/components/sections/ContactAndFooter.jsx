import React, { useEffect, useState } from 'react';
import { AlertCircle, ArrowUp, Check, Code2, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';
import { MagneticButton, SectionHeader } from '../ui/MotionPrimitives';
import { labAudio } from '../../utils/sound';

export function ContactAndFooter() {
  const { copyToClipboard, addToast, scrollToSection } = usePortfolio();

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', _gotcha: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | mailto | error
  const [submitError, setSubmitError] = useState('');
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

  const endpoint = content.contactFormEndpoint?.trim();
  const mailtoUrl = `mailto:${content.contactEmail}?subject=${encodeURIComponent(form.subject || `Inquiry from ${form.name}`)}&body=${encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Honeypot check: silently ignore bots without network call
    if (form._gotcha) {
      setStatus('sent');
      return;
    }

    if (!endpoint) {
      labAudio.playSuccess();
      setStatus('mailto');
      addToast('Opening default email client to deliver message.', 'info');
      window.location.href = mailtoUrl;
      return;
    }

    setStatus('sending');
    setSubmitError('');
    try {
      const payload = {
        name: form.name,
        email: form.email,
        subject: form.subject || `Portfolio inquiry from ${form.name}`,
        message: form.message,
        _gotcha: form._gotcha,
      };
      if (content.contactFormAccessKey?.trim()) {
        payload.access_key = content.contactFormAccessKey.trim();
        payload.botcheck = Boolean(form._gotcha);
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error || errBody.message || `Server responded ${res.status}`);
      }

      labAudio.playSuccess();
      setStatus('sent');
      addToast('Message delivered successfully.', 'success');
    } catch (err) {
      setStatus('error');
      setSubmitError(err?.message || 'Unable to send message right now.');
      addToast('Could not submit form automatically; email fallback available.', 'error');
    }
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
              {status === 'sent' || status === 'mailto' ? (
                <div className="lab-card rounded-lg p-8 text-center space-y-4">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md border border-accent bg-accent/10 text-accent">
                    <Check className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <h4 className="font-display text-2xl font-semibold text-ink">
                    {status === 'sent' ? 'Message Sent' : 'Email Client Opened'}
                  </h4>
                  <p className="text-sm text-muted max-w-md mx-auto">
                    {status === 'sent' ? (
                      <>
                        Thank you, <span className="text-ink font-medium">{form.name}</span>. Your message has been delivered to{' '}
                        <code className="text-accent">{content.contactEmail}</code>.
                      </>
                    ) : (
                      <>
                        Thank you, <span className="text-ink font-medium">{form.name}</span>. If your mail app did not open automatically, click below or email{' '}
                        <code className="text-accent">{content.contactEmail}</code>.
                      </>
                    )}
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    {status === 'mailto' && (
                      <a
                        href={mailtoUrl}
                        className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2 font-mono text-xs font-medium text-accent-ink"
                      >
                        Open Email Client
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('idle');
                        setSubmitError('');
                        setForm({ name: '', email: '', subject: '', message: '', _gotcha: '' });
                      }}
                      className="rounded-md border border-[color:var(--border-strong)] bg-surface px-5 py-2 font-mono text-xs text-ink hover:border-accent"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="lab-card rounded-lg p-6 space-y-4">
                  {/* Honeypot anti-spam field */}
                  <input
                    type="text"
                    name="_gotcha"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={form._gotcha}
                    onChange={(e) => setForm((f) => ({ ...f, _gotcha: e.target.value }))}
                    className="hidden"
                  />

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

                  {status === 'error' && (
                    <div
                      role="alert"
                      className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[color:var(--status-err)]/40 bg-surface-alt px-3.5 py-2.5 text-xs"
                    >
                      <span className="inline-flex items-center gap-2 text-[color:var(--status-err)]">
                        <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                        {submitError}
                      </span>
                      <a href={mailtoUrl} className="font-mono text-accent editorial-link">
                        Send via Email Instead
                      </a>
                    </div>
                  )}

                  <MagneticButton
                    type="submit"
                    disabled={status === 'sending'}
                    className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-2.5 font-mono text-xs font-medium text-accent-ink hover:opacity-90 disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" strokeWidth={1.5} />
                    {status === 'sending' ? 'Sending...' : endpoint ? 'Send Message' : 'Send via Email'}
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
