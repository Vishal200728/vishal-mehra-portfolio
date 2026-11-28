import React, { useState } from 'react';

const SKILLS = [
  { key: 'html5', title: 'HTML5', level: 95, category: 'Frontend', desc: 'Standard markup language', grad: 'from-orange-500 to-red-500', stroke: '#f97316' },
  { key: 'css3', title: 'CSS3', level: 92, category: 'Frontend', desc: 'Styling and animations', grad: 'from-sky-400 to-blue-600', stroke: '#38bdf8' },
  { key: 'react', title: 'React', level: 90, category: 'Frontend', desc: 'Frontend Library for building user interfaces', grad: 'from-cyan-400 to-sky-500', stroke: '#22d3ee' },
  { key: 'tailwind', title: 'Tailwind CSS', level: 90, category: 'Frontend', desc: 'Utility-first CSS framework', grad: 'from-teal-400 to-cyan-500', stroke: '#2dd4bf' },
  { key: 'js', title: 'JavaScript', level: 88, category: 'Frontend', desc: 'Programming language for web development', grad: 'from-amber-400 to-yellow-500', stroke: '#facc15' },
  { key: 'node', title: 'Node.js', level: 85, category: 'Backend', desc: 'JavaScript runtime for server-side development', grad: 'from-emerald-400 to-green-600', stroke: '#34d399' },
  { key: 'express', title: 'Express', level: 85, category: 'Backend', desc: 'Web framework for Node.js', grad: 'from-violet-400 to-indigo-600', stroke: '#a78bfa' },
  { key: 'github', title: 'GitHub', level: 85, category: 'Tools', desc: 'Version control and collaboration', grad: 'from-fuchsia-500 to-purple-600', stroke: '#e879f9' },
  { key: 'mongo', title: 'MongoDB', level: 80, category: 'Backend', desc: 'NoSQL database for modern applications', grad: 'from-green-400 to-emerald-600', stroke: '#4ade80' },
  { key: 'cloud', title: 'Cloudinary', level: 75, category: 'Tools', desc: 'Cloud-based image management', grad: 'from-blue-400 to-indigo-500', stroke: '#60a5fa' },
];

export default function Skills() {
  const [cat, setCat] = useState('All');
  const [selected, setSelected] = useState(null);
  const filtered = cat === 'All' ? SKILLS : SKILLS.filter((s) => s.category === cat);
  const r = 34, circ = 2 * Math.PI * r;

  return (
    <section id="skills" className="py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-cyan-500/15 text-cyan-300 border border-cyan-400/30 mb-4">My Skills</span>
            <h2 className="text-3xl sm:text-5xl font-black text-white">Technologies & <span className="gradient-text">3D Skill Matrix</span></h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {['All', 'Frontend', 'Backend', 'Tools'].flatMap((c) => [(
              <button key={c} type="button" onClick={() => setCat(c)} className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${cat === c ? 'btn-3d text-white' : 'glass-card text-slate-300 hover:text-white'}`}>{c}</button>
            )])}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {filtered.flatMap((s) => {
            const offset = circ - (s.level / 100) * circ;
            return [(
              <button key={s.key} type="button" onClick={() => setSelected(s)} className="tilt-card glass-card rounded-3xl p-5 flex flex-col items-center gap-4 text-center cursor-pointer">
                <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase bg-white/10 text-slate-300 self-start">{s.category}</span>
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <svg className="w-24 h-24 -rotate-90" viewBox="0 0 84 84">
                    <circle cx="42" cy="42" r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="7" />
                    <circle cx="42" cy="42" r={r} fill="none" stroke={s.stroke} strokeWidth="7" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset} />
                  </svg>
                  <span className="absolute text-lg font-black text-white">{s.level}%</span>
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-white">{s.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">{s.desc}</p>
                </div>
              </button>
            )];
          })}
        </div>

        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md" onClick={() => setSelected(null)}>
            <div className="glass-card rounded-3xl max-w-md w-full p-6 space-y-4" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-black text-white">{selected.title}</h3>
                <button type="button" onClick={() => setSelected(null)} className="px-3 py-1 rounded-lg bg-white/10 text-white">✕</button>
              </div>
              <p className="text-sm text-slate-300">{selected.desc}</p>
              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5"><span>Proficiency</span><span>{selected.level}%</span></div>
                <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden">
                  <div className={`h-full rounded-full bg-gradient-to-r ${selected.grad}`} style={{ width: `${selected.level}%` }} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}