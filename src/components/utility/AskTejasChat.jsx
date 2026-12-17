import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquare, Send, X } from 'lucide-react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';
import { labAudio } from '../../utils/sound';

const SUGGESTED_PROMPTS = [
  'Summarize his three pillars',
  'Tell me about Smart V2V & IEEE DELCON',
  'Samsung TCAD & Indian Navy experience',
  'Show GitHub projects & contact email',
];

function answerFromContent(query) {
  const q = query.toLowerCase();

  if (q.includes('pillar') || q.includes('three') || q.includes('focus')) {
    return content.pillars.map((p) => `• ${p.title}: ${p.summary}`).join('\n\n');
  }
  if (q.includes('intern') || q.includes('experience') || q.includes('navy') || q.includes('iiit') || q.includes('samsung') || q.includes('tcad')) {
    return content.experience.map((e) => `• ${e.role} @ ${e.organization} (${e.period}): ${e.bullets[0]}`).join('\n\n');
  }
  if (q.includes('paper') || q.includes('pub') || q.includes('research') || q.includes('ieee') || q.includes('elsevier') || q.includes('delcon')) {
    return content.publications.map((p) => `• [${p.status}] ${p.title} — ${p.venue} (${p.date})`).join('\n\n');
  }
  if (q.includes('v2v') || q.includes('vlc') || q.includes('project') || q.includes('qliwi') || q.includes('syntra') || q.includes('bill') || q.includes('scent') || q.includes('aadhaar') || q.includes('ship')) {
    const matched = content.projects.filter(
      (p) => q.includes(p.title.toLowerCase().split(' ')[0]) || p.tags.some((t) => q.includes(t.toLowerCase()))
    );
    const list = matched.length > 0 ? matched : content.projects.slice(0, 6);
    return list.map((p) => `• ${p.title} (${p.year}): ${p.subtitle}`).join('\n\n');
  }
  if (q.includes('skill') || q.includes('stack') || q.includes('python') || q.includes('course')) {
    return content.skillGroups.map((g) => `• ${g.title}: ${g.items.map((i) => i.name).join(', ')}`).join('\n');
  }
  if (q.includes('edu') || q.includes('college') || q.includes('contact') || q.includes('email') || q.includes('resume')) {
    return `${content.degree} (${content.minor}) at ${content.university}, expected ${content.graduationYear}. Email: ${content.contactEmail} · LinkedIn: ${content.linkedinUrl}`;
  }

  return `${content.name} — "${content.tagline}" Final-year B.Tech ECE (AI/ML Minor) at ${content.university}. Ask about his three pillars, publications, internships, or GitHub projects.`;
}

export function AskTejasChat() {
  const { chatOpen, setChatOpen } = usePortfolio();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: `Rule-based index grounded in content.js. Ask about Tejas's three pillars, IEEE/Elsevier papers, internships, or GitHub repositories.`,
    },
  ]);

  const sendMessage = (text) => {
    const q = text.trim();
    if (!q) return;
    labAudio.playClick(640);
    setMessages((prev) => [...prev, { role: 'user', text: q }, { role: 'assistant', text: answerFromContent(q) }]);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 right-4 sm:right-6 z-[95] no-print">
      <AnimatePresence>
        {chatOpen && (
          <motion.aside
            aria-label="Ask Tejas Index Assistant"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-96 lab-card rounded-lg overflow-hidden flex flex-col max-h-[72vh]"
          >
            <div className="flex items-center justify-between border-b border-[color:var(--border)] bg-surface-alt px-4 py-3">
              <div>
                <p className="font-display text-sm font-semibold text-ink">Ask Tejas</p>
                <p className="font-mono text-[10px] text-accent">Indexed from content.js</p>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close Ask Tejas assistant"
                className="flex h-7 w-7 items-center justify-center rounded-sm text-muted hover:text-ink"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs sm:text-sm bg-surface">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`rounded-md px-3.5 py-2.5 whitespace-pre-line leading-relaxed ${
                    m.role === 'user'
                      ? 'ml-8 bg-accent text-accent-ink font-medium'
                      : 'mr-6 border border-[color:var(--border)] bg-surface-alt text-ink'
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>

            <div className="flex gap-1.5 overflow-x-auto px-3 py-2 border-t border-[color:var(--border)] bg-surface-alt">
              {SUGGESTED_PROMPTS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendMessage(chip)}
                  className="shrink-0 rounded-sm border border-[color:var(--border)] bg-surface px-2.5 py-1 font-mono text-[10px] text-ink hover:border-accent"
                >
                  {chip}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 border-t border-[color:var(--border)] bg-surface px-3 py-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about AI/ML, VLC-RF, TCAD, GitHub..."
                aria-label="Ask Tejas a question"
                className="w-full bg-transparent text-xs text-ink placeholder:text-muted focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent text-accent-ink"
              >
                <Send className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => {
          labAudio.playClick(680);
          setChatOpen((v) => !v);
        }}
        aria-label="Toggle Ask Tejas Assistant"
        className="ml-auto flex items-center gap-2 rounded-md border border-[color:var(--border-strong)] bg-accent px-4 py-2.5 font-mono text-xs font-medium text-accent-ink shadow-paper-md hover:opacity-95 transition-opacity"
      >
        <MessageSquare className="h-3.5 w-3.5" strokeWidth={1.5} />
        <span>{chatOpen ? 'Close' : 'Ask Tejas'}</span>
      </button>
    </div>
  );
}
