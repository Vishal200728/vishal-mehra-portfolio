import React from 'react';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-slate-950/80 backdrop-blur-xl mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-3">
          <div className="font-extrabold text-lg text-white">Vishal<span className="gradient-text">{'.'}dev</span></div>
          <p className="text-xs sm:text-sm text-slate-400">Full Stack Web Developer building dynamic, scalable web applications with React, Node.js, Express, and MongoDB.</p>
        </div>
        <div>
          <h4 className="text-sm font-bold text-white mb-3">Quick Links</h4>
          <div className="flex flex-wrap gap-3 text-sm text-slate-400">
            <a href="#home" className="hover:text-white">Home</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#skills" className="hover:text-white">Skills</a>
            <a href="#projects" className="hover:text-white">Projects</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>
        </div>
        <div className="flex items-center justify-start md:justify-end">
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="px-4 py-2.5 rounded-xl btn-3d text-xs font-bold text-white">
            ↑ Back to Top
          </button>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-500">
        © 2026 Vishal Mehra — Built with React, Tailwind CSS & Three.js.
      </div>
    </footer>
  );
}