import React from 'react';

const STATS = [
  { value: '3+', label: 'Years Experience', grad: 'from-fuchsia-600/30 via-purple-900/40 to-slate-950/80 border-fuchsia-400/30 text-fuchsia-200' },
  { value: '20+', label: 'Projects Done', grad: 'from-cyan-600/30 via-sky-900/40 to-slate-950/80 border-cyan-400/30 text-cyan-200' },
  { value: '500+', label: 'Hours Coding', grad: 'from-amber-500/30 via-orange-900/40 to-slate-950/80 border-amber-400/30 text-amber-200' },
  { value: '15+', label: 'Happy Clients', grad: 'from-emerald-500/30 via-teal-900/40 to-slate-950/80 border-emerald-400/30 text-emerald-200' },
];

const SERVICES = ['Web Development', 'UI/UX Design', 'API Integration', 'Database Design'];

export default function About({ showToast }) {
  const copyText = (val, label) => {
    navigator.clipboard?.writeText(val);
    showToast(`${label} copied: ${val}`);
  };

  return (
    <section id="about" className="py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-fuchsia-500/15 text-fuchsia-300 border border-fuchsia-400/30 mb-4">About Me</span>
          <h2 className="text-3xl sm:text-5xl font-black text-white">Crafting <span className="gradient-text">Scalable & Vibrant</span> Web Experiences</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 tilt-card glass-card rounded-3xl p-7 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-pink-500 via-violet-500 to-cyan-400 p-[2px]">
                  <div className="w-full h-full rounded-2xl bg-slate-950 flex items-center justify-center text-2xl font-black gradient-text">VM</div>
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold text-white">Vishal Mehra ✓</h3>
                  <p className="text-sm font-semibold text-fuchsia-300">Full Stack Web Developer</p>
                  <p className="text-xs text-slate-400 mt-0.5">India • Mon–Fri 9:00 AM – 6:00 PM IST</p>
                </div>
              </div>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Full Stack Web Developer passionate about building dynamic web applications using React, Node.js, and Express. Experienced in creating scalable solutions from e-commerce platforms to educational dashboards.
              </p>
              <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-fuchsia-500/15 to-cyan-500/15 border border-amber-400/30">
                <div className="text-sm font-extrabold text-white">★ Certified Full Stack Developer</div>
                <div className="text-xs text-amber-200/90 mt-0.5">React • Node.js • Express • MongoDB</div>
              </div>
            </div>
            <div className="pt-4 border-t border-white/10 flex flex-wrap gap-2.5">
              <button type="button" onClick={() => copyText('godedit178@gmail.com', 'Email')} className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 text-xs font-semibold text-slate-200 transition">Copy Email</button>
              <button type="button" onClick={() => copyText('+91 8219376871', 'Phone')} className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 text-xs font-semibold text-slate-200 transition">Copy Phone</button>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              {STATS.flatMap(({ value, label, grad }) => [(
                <div key={label} className={`tilt-card rounded-3xl p-6 bg-gradient-to-br ${grad} border shadow-xl`}>
                  <div className="text-3xl sm:text-4xl font-black text-white">{value}</div>
                  <div className="text-xs sm:text-sm font-semibold mt-1">{label}</div>
                </div>
              )])}
            </div>
            <div className="glass-card rounded-3xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">What I Build</h3>
                <span className="text-xs font-semibold text-emerald-300">100% Client Satisfaction</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {SERVICES.flatMap((srv) => [(
                  <div key={srv} className="p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400/50 transition text-center text-xs font-bold text-white">{srv}</div>
                )])}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}