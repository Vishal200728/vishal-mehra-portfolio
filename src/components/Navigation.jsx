import React, { useState } from 'react';

const LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

const THEMES = [
  { key: 'aurora', cls: 'from-pink-500 via-violet-500 to-cyan-400', title: 'Cyber Aurora' },
  { key: 'prism', cls: 'from-rose-500 via-orange-500 to-amber-400', title: 'Solar Prism' },
  { key: 'emerald', cls: 'from-emerald-400 via-cyan-400 to-indigo-500', title: 'Emerald Neon' },
];

export default function Navigation({ theme, setTheme, motionEnabled, setMotionEnabled }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-3 sm:px-6 pt-3">
      <nav className="max-w-7xl mx-auto glass-card rounded-2xl px-4 sm:px-5 py-2.5 flex items-center justify-between gap-3">
        <a href="#home" className="flex items-center gap-2.5 shrink-0">
          <span className="w-9 h-9 rounded-xl btn-3d flex items-center justify-center font-black text-white text-sm">VM</span>
          <span className="font-extrabold text-lg text-white">Vishal<span className="gradient-text">{'.'}dev</span></span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {LINKS.flatMap(({ href, label }) => [(
            <a key={href} href={href} className="px-3.5 py-1.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 transition">
              {label}
            </a>
          )])}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center bg-white/5 border border-white/10 rounded-xl p-1 gap-1">
            {THEMES.flatMap(({ key, cls, title }) => [(
              <button
                key={key}
                type="button"
                title={title}
                onClick={() => setTheme(key)}
                className={`w-6 h-6 rounded-lg bg-gradient-to-br ${cls} transition hover:scale-110 ${theme === key ? 'ring-2 ring-white opacity-100' : 'opacity-65'}`}
              />
            )])}
          </div>

          <button type="button" onClick={setMotionEnabled} className="px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 text-xs font-semibold text-cyan-200 transition">
            {motionEnabled ? '✦ 3D On' : '✦ 3D Off'}
          </button>

          <a href="#contact" className="hidden sm:inline-flex items-center px-4 py-2 rounded-xl text-sm font-bold text-white btn-3d">
            Hire Me ↗
          </a>

          <button type="button" onClick={() => setMenuOpen(!menuOpen)} className="md:hidden px-3 py-1.5 rounded-xl bg-white/10 text-white text-sm font-bold">
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="md:hidden max-w-7xl mx-auto mt-2 glass-card rounded-2xl p-3 flex flex-col gap-1">
          {LINKS.flatMap(({ href, label }) => [(
            <a key={href} href={href} onClick={() => setMenuOpen(false)} className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-white/10">
              {label}
            </a>
          )])}
        </div>
      )}
    </header>
  );
}