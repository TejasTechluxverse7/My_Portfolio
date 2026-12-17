import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bot,
  Command,
  Copy,
  Download,
  Keyboard,
  Layers,
  Moon,
  Navigation,
  Palette,
  Search,
  Volume2,
  X,
} from 'lucide-react';
import { ACCENTS, usePortfolio } from '../../context/PortfolioContext';
import { content } from '../../data/content';

export function CommandPalette({ onTrigger404 }) {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    scrollToSection,
    toggleTheme,
    setAccent,
    selectPillar,
    copyToClipboard,
    toggleSound,
    setChatOpen,
    setShortcutsOpen,
    setSelectedProjectId,
  } = usePortfolio();

  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!commandPaletteOpen) setQuery('');
  }, [commandPaletteOpen]);

  const commands = useMemo(() => {
    const sections = [
      { id: 'hero', label: 'Jump to Hero' },
      { id: 'highlights', label: 'Jump to Highlights Strip' },
      { id: 'about', label: 'Jump to About' },
      { id: 'pillars', label: 'Jump to Three Pillars' },
      { id: 'research', label: 'Jump to Research & Publications' },
      { id: 'experience', label: 'Jump to Experience Timeline' },
      { id: 'projects', label: 'Jump to Projects Coverflow' },
      { id: 'skills', label: 'Jump to Skills & 3D Globe' },
      { id: 'lab', label: 'Jump to The Lab (Wireless · Silicon · AI/ML)' },
      { id: 'achievements', label: 'Jump to Achievements & Certifications' },
      { id: 'github', label: 'Jump to GitHub Activity' },
      { id: 'education', label: 'Jump to Education' },
      { id: 'resume', label: 'Jump to Resume' },
      { id: 'contact', label: 'Jump to Contact' },
    ].map((s) => ({
      id: `sec-${s.id}`,
      group: 'Navigation',
      label: s.label,
      icon: Navigation,
      run: () => scrollToSection(s.id),
    }));

    const pillars = [
      { id: 'All', label: 'Pillar Filter → All Three Pillars' },
      { id: 'AI-ML', label: 'Pillar Filter → AI / Machine Learning (Violet)' },
      { id: 'Wireless', label: 'Pillar Filter → Wireless & Vehicular (Cyan)' },
      { id: 'Semiconductors', label: 'Pillar Filter → Semiconductors & TCAD (Amber)' },
    ].map((p) => ({
      id: `pil-${p.id}`,
      group: 'Pillar Mode',
      label: p.label,
      icon: Layers,
      run: () => selectPillar(p.id, false),
    }));

    const actions = [
      { id: 'act-theme', group: 'Actions', label: 'Toggle Dark / Light Theme (T)', icon: Moon, run: toggleTheme },
      ...ACCENTS.map((a) => ({
        id: `acc-${a.id}`,
        group: 'Accent',
        label: `Switch Accent → ${a.label}`,
        icon: Palette,
        run: () => setAccent(a.id),
      })),
      { id: 'act-email', group: 'Actions', label: `Copy Email (${content.contactEmail})`, icon: Copy, run: () => copyToClipboard(content.contactEmail, 'Email') },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Download Updated Resume PDF',
        icon: Download,
        run: () => {
          const link = document.createElement('a');
          link.href = content.resumeUrl;
          link.download = 'Tejas_Vilas_Kondhalkar_Resume.pdf';
          link.click();
        },
      },
      { id: 'act-sound', group: 'Actions', label: 'Toggle Lab Audio', icon: Volume2, run: toggleSound },
      { id: 'act-ai', group: 'Actions', label: 'Open Ask Tejas AI Assistant', icon: Bot, run: () => setChatOpen(true) },
      { id: 'act-keys', group: 'Actions', label: 'Keyboard Shortcuts (?)', icon: Keyboard, run: () => setShortcutsOpen(true) },
      { id: 'act-404', group: 'System', label: 'Preview Custom 404 Signal-Lost Screen', icon: Command, run: () => onTrigger404?.() },
    ];

    const projects = content.projects.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: `Case Study: ${p.title}`,
      icon: Command,
      run: () => {
        scrollToSection('projects');
        setTimeout(() => setSelectedProjectId(p.id), 250);
      },
    }));

    return [...pillars, ...sections, ...actions, ...projects];
  }, [
    scrollToSection,
    toggleTheme,
    setAccent,
    selectPillar,
    copyToClipboard,
    toggleSound,
    setChatOpen,
    setShortcutsOpen,
    setSelectedProjectId,
    onTrigger404,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands.slice(0, 15);
    return commands.filter((c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q));
  }, [commands, query]);

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setCommandPaletteOpen(false)}
          className="fixed inset-0 z-[115] flex items-start justify-center bg-black/70 backdrop-blur-md pt-20 px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl glass-panel-glow overflow-hidden shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-accent shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to pillar, research, lab, project, or action..."
                aria-label="Search commands"
                className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setCommandPaletteOpen(false)}
                aria-label="Close command palette"
                className="rounded-lg p-1 text-muted hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <p className="py-8 text-center font-mono text-xs text-muted">No matching command found.</p>
              ) : (
                filtered.map((cmd) => {
                  const Icon = cmd.icon;
                  return (
                    <button
                      key={cmd.id}
                      type="button"
                      onClick={() => {
                        setCommandPaletteOpen(false);
                        cmd.run();
                      }}
                      className="w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left hover:bg-accent/15 transition-colors group"
                    >
                      <span className="flex items-center gap-2.5 text-xs sm:text-sm text-ink group-hover:text-accent">
                        <Icon className="h-4 w-4 text-accent" />
                        {cmd.label}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted">{cmd.group}</span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
