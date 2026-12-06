import React, { useState, useEffect } from 'react';
import { Clock, Download, MessageCircle } from 'lucide-react';

const TYPING_ROLES = [
  'Web Developer',
  'Full Stack Developer',
  'React Developer',
  'MERN Stack Engineer',
];

export default function Hero({ onNavigate, onOpenResume }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const currentRole = TYPING_ROLES[roleIndex];
    const speed = isDeleting ? 45 : 85;
    const timeout = setTimeout(() => {
      if (!isDeleting && typedText === currentRole) {
        setTimeout(() => setIsDeleting(true), 1200);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % TYPING_ROLES.length);
      } else {
        setTypedText(
          isDeleting
            ? currentRole.slice(0, typedText.length - 1)
            : currentRole.slice(0, typedText.length + 1)
        );
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, roleIndex]);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime('IST');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-14 sm:py-20">
      <div className="max-w-3xl">
        <div className="mb-5 flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C7E6F5] bg-white px-3.5 py-1 text-xs font-semibold text-[#0D3E7C]">
            <span className="h-2 w-2 rounded-full bg-[#00B3A6]" />
            Available for Work · India
          </span>
          <span className="rounded-full border border-[#C7E6F5] bg-white px-3 py-1 text-xs font-semibold text-[#1579E6]">
            3+ Years Exp
          </span>
          <span className="rounded-full border border-[#C7E6F5] bg-white px-3 py-1 text-xs font-semibold text-[#007E7A]">
            20+ Projects
          </span>
        </div>

        <p className="text-xs font-bold uppercase tracking-widest text-[#008F85]">
          HELLO, I'M
        </p>
        <h1 className="mt-1.5 text-4xl font-extrabold tracking-tight text-[#0A1F44] sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
          Vishal Mehra
        </h1>

        <p className="mt-3 text-xl font-bold text-[#1579E6] sm:text-2xl">
          I'm a{' '}
          <span className="bg-gradient-to-r from-[#1579E6] to-[#00B3A6] bg-clip-text text-transparent">
            {typedText}
          </span>
          <span className="ml-0.5 inline-block h-6 w-0.5 animate-pulse bg-[#00B3A6] align-middle" />
        </p>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#334E68] sm:text-base">
          Full Stack Web Developer passionate about building dynamic web applications using
          React, Node.js, and Express. Experienced in creating scalable solutions from
          e-commerce platforms to educational dashboards.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#1579E6] to-[#00B3A6] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
          >
            Get In Touch →
          </button>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-2 rounded-lg border border-[#C7E6F5] bg-white px-5 py-2.5 text-sm font-semibold text-[#0A1F44] transition-colors hover:border-[#00B3A6] hover:bg-[#F4FAFF]"
          >
            Explore Projects
          </button>
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#C7E6F5] bg-white px-4 py-2.5 text-sm font-semibold text-[#0D3E7C] transition-colors hover:border-[#1579E6] hover:text-[#1579E6]"
          >
            <Download className="h-4 w-4 text-[#00B3A6]" />
            Download CV
          </button>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[#C7E6F5] pt-5">
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/Vishal200728"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C7E6F5] bg-white text-[#0D3E7C] transition-colors hover:border-[#1579E6] hover:text-[#1579E6]"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.08 11.08 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/vishal-mehra-a70407381"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C7E6F5] bg-white text-[#0D3E7C] transition-colors hover:border-[#1579E6] hover:text-[#1579E6]"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.83v1.64h.05c.53-1.01 1.84-2.08 3.79-2.08 4.05 0 4.8 2.67 4.8 6.13V21h-4v-5.58c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94V21h-4V9Z" />
              </svg>
            </a>
            <a
              href="https://x.com/GodEdit173142"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X / Twitter"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C7E6F5] bg-white text-[#0D3E7C] transition-colors hover:border-[#1579E6] hover:text-[#1579E6]"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
              </svg>
            </a>
            <a
              href="https://wa.me/918219376871"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C7E6F5] bg-white text-[#008F85] transition-colors hover:border-[#00B3A6] hover:bg-[#E6F9F7]"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>

          {istTime && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C7E6F5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0D3E7C]">
              <Clock className="h-3.5 w-3.5 text-[#00B3A6]" />
              India (IST): {istTime}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}