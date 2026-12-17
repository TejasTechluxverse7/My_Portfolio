import React, { useState } from 'react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';

const QUICK_CMDS = ['help', 'whoami', 'skills', 'projects', 'experience', 'publications', 'contact', 'clear'];

export function TerminalLab() {
  const { toggleTheme } = usePortfolio();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    {
      cmd: 'welcome',
      lines: [
        `TVK Engineering Terminal v2.0 — ${content.name}`,
        `Faculty of Technology, University of Delhi | ECE + AI/ML Minor`,
        `Type 'help' or click a command chip below.`,
      ],
    },
  ]);

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    let lines = [];
    if (cmd === 'help') {
      lines = [
        'Available commands:',
        '  whoami        — Education, CGPA & bio summary',
        '  skills        — Languages, ML, Sentaurus TCAD, Web & Core Areas',
        '  projects      — Verified projects & quantitative outcomes',
        '  experience    — Indian Navy WDB, IIIT-Delhi, Samsung ISWDP',
        '  publications  — IEEE DELCON 2026 & Elsevier submission',
        '  contact       — Email, phone & verified profiles',
        '  theme         — Toggle dark / light lab theme',
        '  clear         — Clear terminal output',
      ];
    } else if (cmd === 'whoami') {
      lines = [
        `${content.name} (${content.graduationYear} Batch)`,
        `${content.degree} | ${content.minor}`,
        `University: ${content.university} (CGPA ${content.cgpa})`,
        `Location: ${content.location}`,
      ];
    } else if (cmd === 'skills') {
      lines = [
        'Languages       : Python, C++, C, MATLAB, SQL',
        'Machine Learning: PyTorch, Scikit-learn, XGBoost, Neural Networks, Ensemble Learning, NLP, PCA',
        'Semiconductor   : Synopsys Sentaurus TCAD, MATLAB',
        'Web & Tools     : HTML, CSS, JavaScript, Flask, Git, VS Code, Jupyter, Google Colab',
        'Core Areas      : Wireless Communication, Signal Processing, Embedded Systems, Predictive Analytics',
      ];
    } else if (cmd === 'projects') {
      lines = content.projects.map(
        (p) => `• [${p.year}] ${p.title} — ${p.subtitle} (${p.githubUrl === '[Add link]' ? 'local/private' : p.githubUrl})`
      );
    } else if (cmd === 'experience') {
      lines = content.experience.map((e) => `• ${e.period} | ${e.role} @ ${e.organization}`);
    } else if (cmd === 'publications') {
      lines = content.publications.map((pub) => `• [${pub.status}] ${pub.title} (${pub.venue})`);
    } else if (cmd === 'contact') {
      lines = [
        `Email   : ${content.contactEmail}`,
        `Phone   : ${content.phone}`,
        ...content.socials.map((s) => `${s.label.padEnd(8, ' ')}: ${s.url}`),
      ];
    } else if (cmd === 'theme') {
      toggleTheme();
      lines = ['Toggled theme via View Transitions API.'];
    } else if (cmd.startsWith('sudo')) {
      lines = ['Permission granted (student-engineer mode). Try Konami code ↑↑↓↓←→←→BA for Matrix rain!'];
    } else {
      lines = [`Command not found: '${cmd}'. Type 'help' to see supported commands.`];
    }

    setHistory((prev) => [...prev.slice(-10), { cmd: raw, lines }]);
  };

  return (
    <div className="rounded-2xl border border-accent/35 bg-[#050a14] text-slate-200 font-mono text-xs overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/10 bg-slate-900/80 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 text-[11px] text-slate-400">tejas@fot-du:~/lab</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_CMDS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => runCommand(c)}
              className="rounded px-2 py-0.5 bg-white/5 hover:bg-accent/20 text-[10px] text-cyan-300 transition-colors"
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="h-64 overflow-y-auto p-4 space-y-3">
        {history.map((entry, idx) => (
          <div key={idx} className="space-y-1">
            <p className="text-emerald-400">
              <span className="text-cyan-400">tejas@fot-du:~$</span> {entry.cmd}
            </p>
            {entry.lines.map((line, i) => (
              <p key={i} className="text-slate-300 whitespace-pre-wrap leading-relaxed pl-2">
                {line}
              </p>
            ))}
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
          setInput('');
        }}
        className="flex items-center gap-2 border-t border-white/10 bg-slate-950 px-4 py-2.5"
      >
        <span className="text-cyan-400 shrink-0">tejas@fot-du:~$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a command (e.g. help, skills, projects)..."
          aria-label="Interactive portfolio terminal input"
          className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none"
        />
      </form>
    </div>
  );
}
