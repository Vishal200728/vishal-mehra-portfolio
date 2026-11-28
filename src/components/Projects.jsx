import React, { useState } from 'react';

const PROJECTS = [
  { key: 'food', title: 'Food Recipe App', category: 'Full Stack', year: '2024', featured: true, likes: 24, api: 'The Meal DB API', tags: ['React', 'API', 'Tailwind CSS', 'Axios'], desc: 'Search any recipe, get ingredients, cooking instructions, and video tutorials using The Meal DB API.', code: 'https://github.com/Vishal200728/vishal-mehra-portfolio', demo: 'https://vishal-mehra-portfolio-4hkb.vercel.app', grad: 'from-orange-500 via-rose-500 to-pink-600' },
  { key: 'weather', title: 'Weather App', category: 'Full Stack', year: '2024', featured: false, likes: 18, api: 'OpenWeatherMap API', tags: ['React', 'API', 'Axios', 'Tailwind CSS'], desc: 'Real-time weather updates, 5-day forecast, temperature, humidity, wind speed, and feels like using OpenWeatherMap API.', code: 'https://github.com/Vishal200728/vishal-mehra-portfolio', demo: 'https://weather-project-woad-three.vercel.app', grad: 'from-sky-400 via-blue-500 to-indigo-600' },
  { key: 'ecom', title: 'E-Commerce Platform', category: 'Full Stack', year: '2024', featured: true, likes: 32, api: null, tags: ['React', 'Node.js', 'Express', 'MongoDB'], desc: 'Full-featured e-commerce website with product listings, shopping cart, user authentication, and secure payment integration.', code: 'https://github.com/Vishal200728/vishal-mehra-portfolio', demo: 'https://ecommerce-siteapp.vercel.app', grad: 'from-fuchsia-500 via-purple-600 to-indigo-600' },
  { key: 'student', title: 'Student Management System', category: 'Full Stack', year: '2024', featured: true, likes: 27, api: null, tags: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'], desc: 'Complete educational platform with role-based login (Student/Teacher/Admin) for checking marks and editing grades.', code: 'https://github.com/Vishal200728/vishal-mehra-portfolio', demo: 'https://vishal-mehra-portfolio-la7g.vercel.app/login', grad: 'from-cyan-500 via-teal-500 to-emerald-600' },
  { key: 'url', title: 'URL Shortener', category: 'Backend', year: '2024', featured: false, likes: 15, api: null, tags: ['React', 'Node.js', 'Express', 'MongoDB'], desc: 'Fast URL shortening service that converts long URLs into short, shareable links with analytics and custom short codes.', code: 'https://github.com/Vishal200728/vishal-mehra-portfolio', demo: 'https://vishal-mehra-portfolio-213u.vercel.app', grad: 'from-violet-500 via-indigo-500 to-blue-600' },
  { key: 'img', title: 'Image Converter', category: 'Full Stack', year: '2024', featured: false, likes: 12, api: null, tags: ['React', 'Vite', 'Tailwind CSS', 'Browser API'], desc: 'Convert images to different formats (PNG, JPG, WEBP). Resize, compress, and preview images before download.', code: 'https://github.com/Vishal200728/vishal-mehra-portfolio', demo: 'https://vishal-mehra-portfolio.vercel.app', grad: 'from-pink-500 via-fuchsia-500 to-amber-500' },
  { key: 'ttt', title: 'Tic Tac Toe Game', category: 'Game', year: '2024', featured: false, likes: 42, api: null, tags: ['React', 'JavaScript', 'Tailwind CSS'], desc: 'Interactive Tic Tac Toe game with smooth animations, winner detection, score tracking, and AI mode.', code: 'https://github.com/Vishal200728/tic-tac-toe', demo: 'https://tic-tac-toe-ten-flax-69.vercel.app', grad: 'from-emerald-400 via-cyan-500 to-blue-600' },
  { key: 'rps', title: 'Rock Paper Scissors', category: 'Game', year: '2024', featured: false, likes: 38, api: null, tags: ['React', 'CSS', 'Tailwind CSS'], desc: 'Classic stone paper scissors game with engaging UI, animations, score tracking, and smart AI logic.', code: 'https://github.com/Vishal200728/rock-paper-scissors', demo: 'https://stone-paper-scissor-bice-nu.vercel.app', grad: 'from-amber-400 via-orange-500 to-rose-600' },
];

export default function Projects() {
  const [cat, setCat] = useState('All');
  const [search, setSearch] = useState('');
  const [liked, setLiked] = useState({});

  const toggleLike = (k) => setLiked((prev) => ({ ...prev, [k]: !prev[k] }));
  const filtered = PROJECTS.filter((p) => {
    const catOk = cat === 'All' || p.category === cat;
    const q = search.trim().toLowerCase();
    return catOk && (!q || p.title.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q)));
  });

  return (
    <section id="projects" className="py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-amber-500/15 text-amber-300 border border-amber-400/30 mb-4">Featured Work</span>
          <h2 className="text-3xl sm:text-5xl font-black text-white">My <span className="gradient-text">Projects Showcase</span></h2>
        </div>

        <div className="glass-card rounded-2xl p-4 mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {['All', 'Full Stack', 'Game', 'Backend'].flatMap((c) => [(
              <button key={c} type="button" onClick={() => setCat(c)} className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${cat === c ? 'btn-3d text-white' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`}>{c}</button>
            )])}
          </div>
          <input type="text" value={search} onChange={(e) => setSearch(e.currentTarget.value)} placeholder="Search projects or tech..." className="px-4 py-2 rounded-xl bg-slate-950/70 border border-white/15 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.flatMap((p) => {
            const isLiked = !!liked[p.key];
            return [(
              <article key={p.key} className="tilt-card glass-card rounded-3xl overflow-hidden flex flex-col">
                <div className={`h-40 bg-gradient-to-br ${p.grad} p-5 flex flex-col justify-between`}>
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-950/45 text-white">{p.category} • {p.year}</span>
                    {p.featured && <span className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold bg-amber-400 text-slate-950">★ Featured</span>}
                  </div>
                  {p.api && <span className="self-end px-2.5 py-1 rounded-lg text-[10px] font-bold bg-slate-950/55 text-cyan-200">{p.api}</span>}
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-extrabold text-white">{p.title}</h3>
                      <button type="button" onClick={() => toggleLike(p.key)} className={`px-2.5 py-1 rounded-xl text-xs font-bold border transition ${isLiked ? 'bg-pink-500/25 border-pink-400 text-pink-200' : 'bg-white/5 border-white/15 text-slate-300'}`}>♥ {p.likes + (isLiked ? 1 : 0)}</button>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{p.desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.flatMap((t) => [(<span key={t} className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/10 text-cyan-200">{t}</span>)])}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-3 border-t border-white/10">
                    <a href={p.code} target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-xl text-xs font-bold bg-white/5 hover:bg-white/15 text-slate-200 border border-white/15">Code</a>
                    <a href={p.demo} target="_blank" rel="noopener noreferrer" className="ml-auto px-4 py-2 rounded-xl text-xs font-bold text-white btn-3d">Demo ↗</a>
                  </div>
                </div>
              </article>
            )];
          })}
        </div>
      </div>
    </section>
  );
}