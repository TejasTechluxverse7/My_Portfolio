import React, { useState } from 'react';

export function LogicGateLab() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(0);

  const gates = [
    { name: 'AND', expr: 'A · B', out: a & b, desc: 'High only when both inputs are 1' },
    { name: 'OR', expr: 'A + B', out: a | b, desc: 'High when at least one input is 1' },
    { name: 'NOT (A)', expr: 'Ā', out: a ? 0 : 1, desc: 'Inverts Input A logic state' },
    { name: 'XOR', expr: 'A ⊕ B', out: a ^ b, desc: 'High when inputs differ' },
  ];

  const halfSum = a ^ b;
  const halfCarry = a & b;

  return (
    <div className="space-y-6">
      {/* Input Toggle Switches */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-surface/65 p-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">Digital Input Bus</p>
          <p className="text-xs text-muted">Click A and B switches to drive all gates and the Half-Adder live.</p>
        </div>
        <div className="flex items-center gap-3">
          {[
            { label: 'Input A', val: a, toggle: () => setA((v) => (v ? 0 : 1)) },
            { label: 'Input B', val: b, toggle: () => setB((v) => (v ? 0 : 1)) },
          ].map((inp) => (
            <button
              key={inp.label}
              type="button"
              onClick={inp.toggle}
              className={`flex items-center gap-3 rounded-xl border px-4 py-2 font-mono text-sm transition-all ${
                inp.val
                  ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-300 shadow-glow-sm'
                  : 'border-white/15 bg-bg/70 text-muted'
              }`}
            >
              <span>{inp.label}</span>
              <span
                className={`inline-flex h-6 w-11 items-center rounded-full p-0.5 transition-colors ${
                  inp.val ? 'bg-emerald-400 justify-end' : 'bg-slate-700 justify-start'
                }`}
              >
                <span className="h-5 w-5 rounded-full bg-slate-950 font-bold text-[11px] flex items-center justify-center text-white">
                  {inp.val}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 4 Core Logic Gates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {gates.map((g) => (
          <div
            key={g.name}
            className={`rounded-2xl border p-4 transition-all ${
              g.out ? 'border-accent/60 bg-accent/10 shadow-glow-sm' : 'border-white/10 bg-surface/60'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-display font-bold text-base text-ink">{g.name}</span>
              <span
                className={`h-3.5 w-3.5 rounded-full transition-all ${
                  g.out ? 'bg-emerald-400 shadow-[0_0_12px_#34d399]' : 'bg-slate-700'
                }`}
              />
            </div>
            <p className="font-mono text-xs text-accent">Y = {g.expr}</p>
            <p className="text-[11px] text-muted mt-1">{g.desc}</p>
            <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between font-mono text-xs">
              <span className="text-muted">Output</span>
              <span className={`font-bold ${g.out ? 'text-emerald-400' : 'text-slate-400'}`}>
                {g.out ? 'HIGH (1)' : 'LOW (0)'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Mini Half-Adder Schematic + Truth Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 rounded-2xl border border-white/10 bg-surface/65 p-5">
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-display font-bold text-base text-ink">Mini Half-Adder Combinational Circuit</h4>
            <span className="font-mono text-xs text-accent">Sum = A⊕B · Carry = A·B</span>
          </div>
          <svg viewBox="0 0 420 150" className="w-full h-36 rounded-xl bg-bg/75 border border-white/10 p-2">
            {/* Wires A & B */}
            <path d="M 20 40 H 190" stroke={a ? '#34d399' : '#475569'} strokeWidth="2.5" fill="none" />
            <path d="M 20 110 H 190" stroke={b ? '#34d399' : '#475569'} strokeWidth="2.5" fill="none" />
            {/* Branch to AND */}
            <path d="M 100 40 V 96 H 190" stroke={a ? '#34d399' : '#475569'} strokeWidth="2" fill="none" />
            <path d="M 130 110 V 58 H 190" stroke={b ? '#34d399' : '#475569'} strokeWidth="2" fill="none" />

            {/* XOR Gate Box */}
            <rect x="190" y="25" width="84" height="44" rx="10" fill="#0f172a" stroke="#22d3ee" strokeWidth="2" />
            <text x="232" y="51" textAnchor="middle" fill="#eef4ff" fontSize="12" fontFamily="monospace">XOR</text>

            {/* AND Gate Box */}
            <rect x="190" y="85" width="84" height="44" rx="10" fill="#0f172a" stroke="#a855f7" strokeWidth="2" />
            <text x="232" y="111" textAnchor="middle" fill="#eef4ff" fontSize="12" fontFamily="monospace">AND</text>

            {/* Output Lines & LEDs */}
            <line x1="274" y1="47" x2="360" y2="47" stroke={halfSum ? '#34d399' : '#475569'} strokeWidth="2.5" />
            <circle cx="372" cy="47" r="9" fill={halfSum ? '#34d399' : '#334155'} />
            <text x="372" y="29" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">SUM={halfSum}</text>

            <line x1="274" y1="107" x2="360" y2="107" stroke={halfCarry ? '#34d399' : '#475569'} strokeWidth="2.5" />
            <circle cx="372" cy="107" r="9" fill={halfCarry ? '#f59e0b' : '#334155'} />
            <text x="372" y="136" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">CARRY={halfCarry}</text>

            <text x="16" y="30" fill="#94a3b8" fontSize="11" fontFamily="monospace">A={a}</text>
            <text x="16" y="100" fill="#94a3b8" fontSize="11" fontFamily="monospace">B={b}</text>
          </svg>
        </div>

        {/* Truth Table */}
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-wider text-muted mb-2">Half-Adder Truth Table</p>
          <table className="w-full text-center font-mono text-xs border-collapse rounded-xl overflow-hidden border border-white/10">
            <thead className="bg-bg/80 text-accent">
              <tr>
                <th className="py-2">A</th>
                <th className="py-2">B</th>
                <th className="py-2">SUM</th>
                <th className="py-2">CARRY</th>
              </tr>
            </thead>
            <tbody>
              {[
                [0, 0, 0, 0],
                [0, 1, 1, 0],
                [1, 0, 1, 0],
                [1, 1, 0, 1],
              ].map(([ta, tb, ts, tc]) => {
                const match = ta === a && tb === b;
                return (
                  <tr
                    key={`${ta}${tb}`}
                    className={match ? 'bg-accent/20 text-ink font-bold' : 'border-t border-white/10 text-muted'}
                  >
                    <td className="py-2">{ta}</td>
                    <td className="py-2">{tb}</td>
                    <td className="py-2">{ts}</td>
                    <td className="py-2">{tc}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
