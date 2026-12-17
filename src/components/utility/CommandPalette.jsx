import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, Copy, Download, Keyboard, Layers, MessageSquare, Moon, Navigation, Search, X } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { content } from '../../data/content';

export function CommandPalette({ onTrigger404 }) {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    scrollToSection,
    toggleTheme,
    selectPillar,
    copyToClipboard,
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
      { id: 'hero', label: 'Jump to Overview' },
      { id: 'highlights', label: 'Jump to Credentials Index' },
      { id: 'about', label: 'Jump to About' },
      { id: 'pillars', label: 'Jump to Three Pillars' },
      { id: 'research', label: 'Jump to Research & Publications' },
      { id: 'experience', label: 'Jump to Experience' },
      { id: 'projects', label: 'Jump to Projects' },
      { id: 'skills', label: 'Jump to Skills' },
      { id: 'lab', label: 'Jump to The Lab' },
      { id: 'achievements', label: 'Jump to Certificates & Honors' },
      { id: 'github', label: 'Jump to GitHub Activity' },
      { id: 'education', label: 'Jump to Education' },
      { id: 'resume', label: 'Jump to Resume' },
      { id: 'contact', label: 'Jump to Contact' },
    ].map((s) => ({
      id: `sec-${s.id}`,
      group: 'Section',
      label: s.label,
      icon: Navigation,
      run: () => scrollToSection(s.id),
    }));

    const pillars = [
      { id: 'All', label: 'Pillar Filter → All Disciplines' },
      { id: 'AI-ML', label: 'Pillar Filter → AI / Machine Learning' },
      { id: 'Wireless', label: 'Pillar Filter → Wireless & Vehicular' },
      { id: 'Semiconductors', label: 'Pillar Filter → Semiconductors & TCAD' },
    ].map((p) => ({
      id: `pil-${p.id}`,
      group: 'Pillar',
      label: p.label,
      icon: Layers,
      run: () => selectPillar(p.id, false),
    }));

    const actions = [
      { id: 'act-theme', group: 'Theme', label: 'Toggle Light / Dark Theme (T)', icon: Moon, run: toggleTheme },
      { id: 'act-email', group: 'Contact', label: `Copy Email (${content.contactEmail})`, icon: Copy, run: () => copyToClipboard(content.contactEmail, 'Email') },
      {
        id: 'act-resume',
        group: 'Resume',
        label: 'Download Resume PDF',
        icon: Download,
        run: () => {
          const link = document.createElement('a');
          link.href = content.resumeUrl;
          link.download = 'Tejas_Vilas_Kondhalkar_Resume.pdf';
          link.click();
        },
      },
      { id: 'act-ai', group: 'Assistant', label: 'Open Ask Tejas Assistant', icon: MessageSquare, run: () => setChatOpen(true) },
      { id: 'act-keys', group: 'Help', label: 'Keyboard Shortcuts (?)', icon: Keyboard, run: () => setShortcutsOpen(true) },
      { id: 'act-404', group: 'System', label: 'Preview 404 Page', icon: Command, run: () => onTrigger404?.() },
    ];

    const projects = content.projects.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Project',
      label: `Abstract: ${p.title}`,
      icon: Command,
      run: () => {
        scrollToSection('projects');
        setTimeout(() => setSelectedProjectId(p.id), 220);
      },
    }));

    return [...pillars, ...sections, ...actions, ...projects];
  }, [scrollToSection, toggleTheme, selectPillar, copyToClipboard, setChatOpen, setShortcutsOpen, setSelectedProjectId, onTrigger404]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands.slice(0, 14);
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
          className="fixed inset-0 z-[115] flex items-start justify-center bg-black/50 pt-20 px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl lab-card rounded-lg overflow-hidden"
          >
            <div className="flex items-center gap-3 border-b border-[color:var(--border)] bg-surface-alt px-4 py-3">
              <Search className="h-4 w-4 text-accent shrink-0" strokeWidth={1.5} />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, pillar, project, or action..."
                aria-label="Search index commands"
                className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setCommandPaletteOpen(false)}
                aria-label="Close command palette"
                className="rounded-sm p-1 text-muted hover:text-ink"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-0.5 bg-surface">
              {filtered.length === 0 ? (
                <p className="py-8 text-center font-mono text-xs text-muted">No matching entry.</p>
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
                      className="w-full flex items-center justify-between gap-3 rounded-md px-3 py-2 text-left hover:bg-surface-alt transition-colors"
                    >
                      <span className="flex items-center gap-2.5 text-xs sm:text-sm text-ink">
                        <Icon className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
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
