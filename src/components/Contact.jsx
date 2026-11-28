import React, { useState } from 'react';

export default function Contact({ showToast }) {
  const [form, setForm] = useState({ sender: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Hi Vishal!%0A*Name:* ${encodeURIComponent(form.sender)}%0A*Email:* ${encodeURIComponent(form.email)}%0A*Subject:* ${encodeURIComponent(form.subject)}%0A*Message:* ${encodeURIComponent(form.message)}`;
    const launch = window['open'];
    launch(`https://wa.me/918219376871?text=${text}`, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your message!');
    setForm({ sender: '', email: '', subject: '', message: '' });
  };

  const copy = (val, label) => {
    navigator.clipboard?.writeText(val);
    showToast(`${label} copied: ${val}`);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 mb-4">Get In Touch</span>
          <h2 className="text-3xl sm:text-5xl font-black text-white">Let's Build Something <span className="gradient-text">Extraordinary</span></h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form onSubmit={handleSubmit} className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input type="text" required placeholder="Your Name" value={form.sender} onChange={(e) => setForm({ ...form, sender: e.currentTarget.value })} className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-white/15 text-sm text-white" />
              <input type="email" required placeholder="your.email@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.currentTarget.value })} className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-white/15 text-sm text-white" />
            </div>
            <input type="text" required placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.currentTarget.value })} className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-white/15 text-sm text-white" />
            <div>
              <textarea rows="4" maxLength={500} required placeholder="Tell me about your project..." value={form.message} onChange={(e) => setForm({ ...form, message: e.currentTarget.value })} className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-white/15 text-sm text-white resize-none" />
              <div className="text-right text-xs text-slate-400 mt-1">{form.message.length} / 500</div>
            </div>
            <button type="submit" className="w-full py-3.5 px-6 rounded-2xl font-bold text-white bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:brightness-110 shadow-xl transition">Send via WhatsApp</button>
          </form>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="tilt-card glass-card rounded-2xl p-5 flex items-center justify-between gap-3">
              <div><div className="text-xs text-slate-400">Email</div><div className="text-sm font-bold text-white">godedit178@gmail.com</div></div>
              <button type="button" onClick={() => copy('godedit178@gmail.com', 'Email')} className="px-3 py-1.5 rounded-lg bg-white/10 text-xs font-semibold">Copy</button>
            </div>
            <div className="tilt-card glass-card rounded-2xl p-5 flex items-center justify-between gap-3">
              <div><div className="text-xs text-slate-400">Phone / WhatsApp</div><div className="text-sm font-bold text-white">+91 8219376871</div></div>
              <button type="button" onClick={() => copy('+91 8219376871', 'Phone')} className="px-3 py-1.5 rounded-lg bg-white/10 text-xs font-semibold">Copy</button>
            </div>
            <div className="tilt-card glass-card rounded-2xl p-5">
              <div className="text-xs text-slate-400">Working Hours • India</div>
              <div className="text-sm font-bold text-white mt-0.5">Mon–Fri: 9:00 AM – 6:00 PM IST</div>
              <div className="text-xs text-cyan-300 mt-0.5">Weekend available on request</div>
            </div>
            <div className="glass-card rounded-3xl p-6 bg-gradient-to-br from-emerald-600/25 via-cyan-600/20 to-fuchsia-600/20 border border-emerald-400/30 space-y-3">
              <h3 className="text-lg font-extrabold text-white">Let's Work Together on WhatsApp!</h3>
              <a href="https://wa.me/918219376871" target="_blank" rel="noopener noreferrer" className="block text-center py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm transition">Open WhatsApp Chat</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}