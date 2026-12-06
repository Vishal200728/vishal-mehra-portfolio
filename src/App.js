import React, { useState } from 'react';
import { Check, Terminal, X } from 'lucide-react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [toast, setToast] = useState('');
  const [copiedField, setCopiedField] = useState('');
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? '' : prev));
    }, 2800);
  };

  const fallbackCopy = (text, onSuccess) => {
    try {
      const el = document.createElement('textarea');
      el.value = text;
      el.setAttribute('readonly', '');
      el.style.position = 'absolute';
      el.style.left = '-9999px';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      onSuccess();
    } catch {
      showToast('Copy unavailable in this browser');
    }
  };

  const handleCopy = (text, label) => {
    const onSuccess = () => {
      setCopiedField(label);
      showToast(`${label} copied to clipboard`);
      setTimeout(() => setCopiedField(''), 2000);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(onSuccess)
        .catch(() => fallbackCopy(text, onSuccess));
    } else {
      fallbackCopy(text, onSuccess);
    }
  };

  const handleNavigate = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-[#F0F9FC] text-[#0A1F44] antialiased selection:bg-[#1579E6] selection:text-white"
    >
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-lg border border-[#C7E6F5] bg-[#0A1F44] px-4 py-2.5 text-sm font-medium text-white shadow-lg"
        >
          <Check className="h-4 w-4 text-[#34DCC7]" />
          <span>{toast}</span>
        </div>
      )}

      <Navigation onNavigate={handleNavigate} />

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <Hero onNavigate={handleNavigate} onOpenResume={() => setResumeModalOpen(true)} />
        <About onCopy={handleCopy} copiedField={copiedField} />
        <Skills />
        <Projects />
        <Contact onCopy={handleCopy} onToast={showToast} />
      </main>

      <Footer onNavigate={handleNavigate} />

      {resumeModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1F44]/50 p-4 backdrop-blur-sm"
          onClick={() => setResumeModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[#C7E6F5] bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-[#EAF6FF] pb-4">
              <div className="flex items-center gap-2.5">
                <Terminal className="h-5 w-5 text-[#00B3A6]" />
                <div>
                  <h3 className="text-lg font-bold text-[#0A1F44]">Vishal Mehra — CV Summary</h3>
                  <p className="text-xs text-[#334E68]">Full Stack Web Developer (MERN)</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setResumeModalOpen(false)}
                className="rounded-lg border border-[#C7E6F5] p-1.5 text-[#0D3E7C] hover:bg-[#EAF6FF]"
                aria-label="Close CV modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-sm text-[#334E68]">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A1F44]">
                  Core Stack
                </h4>
                <p className="mt-1">
                  HTML5, CSS3, JavaScript, React, Tailwind CSS, Node.js, Express, MongoDB, JWT,
                  GitHub, Cloudinary.
                </p>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A1F44]">
                  Certification
                </h4>
                <p className="mt-1">
                  1-Year Full Stack Development — NCITS / Global Sai Education (Jun 2025 – May
                  2026), Grade A (332/400 · 83%), ID: CERT1782800501.
                </p>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A1F44]">
                  Experience & Projects
                </h4>
                <p className="mt-1">
                  3+ Years Experience · 20+ Projects including E-Commerce Platform, Student
                  Management System, Food Recipe App, Weather App, URL Shortener, and Image
                  Converter.
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2 border-t border-[#EAF6FF] pt-4">
              <button
                type="button"
                onClick={() => setResumeModalOpen(false)}
                className="rounded-lg border border-[#C7E6F5] px-4 py-2 text-xs font-semibold text-[#0A1F44] hover:bg-[#F4FAFF]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setResumeModalOpen(false);
                  handleNavigate('contact');
                }}
                className="rounded-lg bg-gradient-to-r from-[#1579E6] to-[#00B3A6] px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
              >
                Request PDF CV
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}