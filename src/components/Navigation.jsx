import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export const NAV_ITEMS = [
  { label: 'Home', id: 'top' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

export default function Navigation({ onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (id) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#C7E6F5] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => handleNav('top')}
          className="flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#1579E6] to-[#00B3A6] text-xs font-bold tracking-tight text-white">
            VM
          </span>
          <span className="text-base font-bold tracking-tight text-[#0A1F44]">Vishal.dev</span>
        </button>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="text-sm font-medium text-[#0D3E7C] transition-colors hover:text-[#1579E6]"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#1579E6] to-[#00B3A6] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
          >
            Hire Me
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-[#C7E6F5] bg-white p-2 text-[#0A1F44] md:hidden"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#C7E6F5] bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="rounded-lg px-3 py-2 text-left text-sm font-medium text-[#0D3E7C] hover:bg-[#EAF6FF]"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="mt-2 rounded-lg bg-gradient-to-r from-[#1579E6] to-[#00B3A6] py-2.5 text-sm font-semibold text-white"
            >
              Hire Me ↗
            </button>
          </div>
        </div>
      )}
    </header>
  );
}