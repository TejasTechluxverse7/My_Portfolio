import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';
import { labAudio } from '../../utils/sound';

const SUGGESTED_PROMPTS = [
  "Summarize Tejas's internships",
  'Tell me about Smart V2V Link Selection',
  'What ECE & AI/ML skills does he have?',
  'Show publications & hackathon honors',
];

function answerFromContent(query) {
  const q = query.toLowerCase();

  if (q.includes('intern') || q.includes('experience') || q.includes('navy') || q.includes('iiit') || q.includes('samsung') || q.includes('work')) {
    return content.experience
      .map((e) => `• ${e.role} @ ${e.organization} (${e.period}): ${e.bullets[0]}`)
      .join('\n\n');
  }

  if (q.includes('v2v') || q.includes('vlc') || q.includes('project') || q.includes('bill') || q.includes('scent') || q.includes('aadhaar') || q.includes('ship')) {
    const matched = content.projects.filter(
      (p) =>
        q.includes(p.title.toLowerCase().split(' ')[0]) ||
        p.tags.some((t) => q.includes(t.toLowerCase()))
    );
    const list = matched.length > 0 ? matched : content.projects;
    return list
      .map((p) => `• ${p.title} (${p.year}): ${p.results} [Stack: ${p.stack.join(', ')}]`)
      .join('\n\n');
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('tcad') || q.includes('python') || q.includes('ece') || q.includes('tool')) {
    const cats = ['Languages', 'Machine Learning', 'Semiconductor & EDA', 'Core Areas'];
    return cats
      .map((c) => {
        const names = content.skills.filter((s) => s.category === c).map((s) => s.name);
        return `• ${c}: ${names.join(', ')}`;
      })
      .join('\n');
  }

  if (q.includes('paper') || q.includes('pub') || q.includes('research') || q.includes('ieee') || q.includes('hack') || q.includes('achieve') || q.includes('olympiad')) {
    const pubs = content.publications.map((p) => `• [${p.status}] ${p.title} — ${p.venue}`).join('\n');
    const topAch = content.achievements.slice(0, 3).map((a) => `• ${a.title}: ${a.detail}`).join('\n');
    return `Publications:\n${pubs}\n\nHighlights:\n${topAch}`;
  }

  if (q.includes('edu') || q.includes('college') || q.includes('cgpa') || q.includes('delhi') || q.includes('grad')) {
    return `${content.degree} (${content.minor}) at ${content.university}. Graduating ${content.graduationYear} · CGPA: ${content.cgpa}.`;
  }

  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('hire') || q.includes('resume')) {
    return `Reach ${content.shortName} at ${content.contactEmail} or ${content.phone}. Resume PDF is available via the Download Resume button or ⌘K palette.`;
  }

  return `${content.name} is a final-year B.Tech ECE student (AI/ML Minor, Class of ${content.graduationYear}, CGPA ${content.cgpa}) at ${content.university}. Ask me about his internships (Indian Navy WDB, IIIT-Delhi, Samsung ISWDP), publications (IEEE DELCON 2026), projects, or skills!`;
}

export function AskTejasChat() {
  const { chatOpen, setChatOpen } = usePortfolio();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: `Hi! I'm Tejas's portfolio assistant powered directly by content.js. Ask anything about his ECE + AI/ML projects, 2026 internships, or research.`,
    },
  ]);

  const sendMessage = async (text) => {
    const q = text.trim();
    if (!q || loading) return;
    labAudio.playClick(680);
    setMessages((prev) => [...prev, { role: 'user', text: q }]);
    setInput('');

    // Optional external API hook if configured in content.js
    if (content.chatApiEndpoint) {
      setLoading(true);
      try {
        const res = await fetch(content.chatApiEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question: q, context: content }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.reply) {
            setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
            setLoading(false);
            return;
          }
        }
      } catch {
        // Fallback seamlessly to rule-based local engine
      }
      setLoading(false);
    }

    const reply = answerFromContent(q);
    setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
  };

  return (
    <div className="fixed bottom-5 right-4 sm:right-6 z-[95] no-print">
      <AnimatePresence>
        {chatOpen && (
          <motion.aside
            aria-label="Ask Tejas AI Assistant"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-96 rounded-3xl glass-panel-glow overflow-hidden shadow-2xl flex flex-col max-h-[75vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-bg/75 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20 text-accent">
                  <Bot className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-ink">Ask Tejas</p>
                  <p className="font-mono text-[10px] text-accent">Verified Resume Knowledge Base</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close Ask Tejas assistant"
                className="flex h-7 w-7 items-center justify-center rounded-full text-muted hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs sm:text-sm">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`rounded-2xl px-3.5 py-2.5 whitespace-pre-line leading-relaxed ${
                    m.role === 'user'
                      ? 'ml-8 bg-accent text-slate-950 font-medium'
                      : 'mr-6 border border-white/10 bg-surface/80 text-ink'
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {loading && (
                <div className="mr-6 rounded-2xl border border-white/10 bg-surface/80 px-3.5 py-2 font-mono text-xs text-accent">
                  Synthesizing response...
                </div>
              )}
            </div>

            {/* Suggested Prompt Chips */}
            <div className="flex gap-1.5 overflow-x-auto px-3 py-2 border-t border-white/10">
              {SUGGESTED_PROMPTS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendMessage(chip)}
                  className="shrink-0 rounded-full border border-accent/35 bg-accent/10 px-2.5 py-1 font-mono text-[10px] text-ink hover:bg-accent/20"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 border-t border-white/10 bg-bg/75 px-3 py-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, Navy intern..."
                aria-label="Ask Tejas a question"
                className="w-full bg-transparent text-xs text-ink placeholder:text-muted focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-slate-950 hover:brightness-110"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Launcher Button */}
      <button
        type="button"
        onClick={() => {
          labAudio.playClick(740);
          setChatOpen((v) => !v);
        }}
        aria-label="Toggle Ask Tejas AI Assistant"
        className="ml-auto flex items-center gap-2 rounded-full bg-accent px-4 py-3 font-mono text-xs font-semibold text-slate-950 shadow-glow hover:scale-105 transition-transform"
      >
        <Sparkles className="h-4 w-4" />
        <span>{chatOpen ? 'Close AI' : 'Ask Tejas'}</span>
      </button>
    </div>
  );
}
